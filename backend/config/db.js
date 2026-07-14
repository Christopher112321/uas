// =========================================================
// Database connection configuration (MySQL)
// Uses mysql2/promise so we can use async/await everywhere
// =========================================================
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'expense_tracker',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true // return DATE columns as 'YYYY-MM-DD' strings
});

// Quick sanity check on startup so errors are easy to spot
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL connected successfully to database:', process.env.DB_NAME || 'expense_tracker');
    connection.release();
  } catch (err) {
    console.error('❌ Failed to connect to MySQL:', err.message);
    console.error('   Please check your .env configuration and make sure MySQL is running.');
  }
})();

module.exports = pool;
