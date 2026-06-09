const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });
    
    console.log('Successfully connected to MySQL server!');
    
    await connection.query('CREATE DATABASE IF NOT EXISTS ' + process.env.DB_NAME);
    console.log('Database ' + process.env.DB_NAME + ' verified/created.');
    
    await connection.query('USE ' + process.env.DB_NAME);
    
    const schema = `
      CREATE TABLE IF NOT EXISTS profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        name VARCHAR(255),
        bio TEXT,
        public_repos INT DEFAULT 0,
        followers INT DEFAULT 0,
        following INT DEFAULT 0,
        avatar_url VARCHAR(500),
        profile_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    await connection.query(schema);
    console.log('Table profiles verified/created.');
    
    await connection.end();
    console.log('All good!');
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
}
initDB();
