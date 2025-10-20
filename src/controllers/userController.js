import pool from '../config/db.js';
import cloudinary from '../config/cloudinary.js';
import streamifier from 'streamifier';

// ==================== GET USERS ====================
export const getUsers = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, username, email, role, avatar_url, updated_at FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data user', error: err.message });
  }
};

// ==================== UPLOAD AVATAR ====================
export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Tidak ada file yang diupload' });

    const uploadStream = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: 'avatars' }, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const result = await uploadStream();
    const { id } = req.user;

    await pool.query('UPDATE users SET avatar_url = $1, updated_at = NOW() WHERE id = $2', [result.secure_url, id]);

    res.json({ message: 'Avatar berhasil diupload', url: result.secure_url });
  } catch (err) {
    res.status(500).json({ message: 'Upload gagal', error: err.message });
  }
};

// ==================== UPDATE PROFILE (Sendiri) ====================
export const updateProfile = async (req, res) => {
  try {
    const { username, email } = req.body;
    const { id } = req.user; // dari JWT token

    // Validasi email
    if (!email.includes('@')) {
      return res.status(400).json({ message: 'Format email tidak valid' });
    }

    const query = `
      UPDATE users
      SET username = $1, email = $2, updated_at = NOW()
      WHERE id = $3
      RETURNING id, username, email, role, avatar_url, updated_at;
    `;
    const values = [username, email, id];
    const { rows } = await pool.query(query, values);

    res.json({ message: 'Profil berhasil diperbarui', user: rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Gagal update profil', error: err.message });
  }
};
