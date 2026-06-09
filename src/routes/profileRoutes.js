const express = require('express');
const axios = require('axios');
const pool = require('../config/db');

const router = express.Router();

// Helper function to insert or update profile in DB
const upsertProfile = async (profileData) => {
  const { login, name, bio, public_repos, followers, following, avatar_url, html_url } = profileData;
  const connection = await pool.getConnection();
  try {
    const query = `
      INSERT INTO profiles (username, name, bio, public_repos, followers, following, avatar_url, profile_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        name = VALUES(name), 
        bio = VALUES(bio), 
        public_repos = VALUES(public_repos), 
        followers = VALUES(followers), 
        following = VALUES(following), 
        avatar_url = VALUES(avatar_url),
        profile_url = VALUES(profile_url)
    `;
    const values = [login, name, bio, public_repos, followers, following, avatar_url, html_url];
    await connection.execute(query, values);
    
    // Fetch and return the updated record
    const [rows] = await connection.execute('SELECT * FROM profiles WHERE username = ?', [login]);
    return rows[0];
  } finally {
    connection.release();
  }
};

// POST /api/profiles/:username - Fetch from GitHub and save to DB
router.post('/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    // Fetch from GitHub API
    const response = await axios.get(`https://api.github.com/users/${username}`, {
      headers: {
        'User-Agent': 'GitHub-Profile-Analyzer'
      }
    });

    const profileData = response.data;
    
    // Save to Database
    const savedProfile = await upsertProfile(profileData);
    
    res.status(201).json({
      message: 'Profile analyzed and saved successfully',
      data: savedProfile
    });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: 'GitHub user not found' });
    }
    console.error('Error analyzing profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/profiles - Fetch all stored profiles
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM profiles ORDER BY created_at DESC');
    res.status(200).json({
      message: 'Profiles retrieved successfully',
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/profiles/:username - Fetch a single stored profile
router.get('/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const [rows] = await pool.execute('SELECT * FROM profiles WHERE username = ?', [username]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found in database. Try POST /api/profiles/:username first.' });
    }
    
    res.status(200).json({
      message: 'Profile retrieved successfully',
      data: rows[0]
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
