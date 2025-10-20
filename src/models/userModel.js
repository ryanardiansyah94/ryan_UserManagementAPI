import pool from '../config/db.js';

// Create new user
export const createUser = async (username, email, hashedPassword) => {
  const query = `
    INSERT INTO users (username, email, password)
    VALUES ($1, $2, $3)
    RETURNING id, username, email;
  `;
  const values = [username, email, hashedPassword];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

// Get user by email
export const getUserByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const { rows } = await pool.query(query, [email]);
  return rows[0];
};

// Get all users
export const getAllUsers = async () => {
  const query = 'SELECT id, username, email, role, avatar_url FROM users';
  const { rows } = await pool.query(query);
  return rows;
};

// Update user profile
export const updateUserProfile = async (id, username, email) => {
  const query = `
    UPDATE users
    SET username = $1, email = $2, updated_at = NOW()
    WHERE id = $3
    RETURNING id, username, email, role, avatar_url;
  `;
  const values = [username, email, id];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

// Delete user
export const deleteUser = async (id) => {
  const query = 'DELETE FROM users WHERE id = $1';
  await pool.query(query, [id]);
};
