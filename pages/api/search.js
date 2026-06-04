const { pool } = require('../../lib/db');

// CWE-89: SQL injection — user input concatenated directly into query
export default async function handler(req, res) {
  const { username } = req.query;

  const query = "SELECT id, email, role FROM users WHERE username = '" + username + "'";

  try {
    const result = await pool.query(query);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
