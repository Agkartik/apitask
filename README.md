# GitHub Profile Analyzer API

A Node.js backend service that analyzes a GitHub user profile using the GitHub public API and stores useful insights in a MySQL database.

## Tech Stack
- Node.js
- Express.js
- MySQL (mysql2)
- Axios

## Features
- **Fetch Profile**: Fetch public profile data from GitHub using a username.
- **Store Insights**: Save metrics like public repositories, followers, following, and basic info to a MySQL database.
- **Retrieve All**: API to fetch a list of all stored, analyzed profiles.
- **Retrieve Single**: API to fetch the stored data of a specific profile.

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MySQL Server installed and running

### 2. Database Setup
1. Create a MySQL database (e.g., `github_analyzer`).
2. Run the provided `schema.sql` file in your MySQL database to create the required `profiles` table.

### 3. Environment Configuration
1. Rename `.env.example` to `.env`.
2. Update the `.env` file with your MySQL credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=github_analyzer
   ```

### 4. Install Dependencies
```bash
npm install
```

### 5. Run the Server
```bash
npm start
# or for development (if nodemon is installed globally)
npx nodemon src/server.js
```

## API Endpoints

### 1. Analyze and Store Profile
- **Endpoint:** `POST /api/profiles/:username`
- **Description:** Fetches data from GitHub API and stores it in the database.

### 2. Get All Stored Profiles
- **Endpoint:** `GET /api/profiles`
- **Description:** Returns all profiles currently saved in the database.

### 3. Get Single Stored Profile
- **Endpoint:** `GET /api/profiles/:username`
- **Description:** Returns the data for a specific username from the database.

## Postman Collection
A `postman_collection.json` file is included in the root directory. You can import this directly into Postman to test all available endpoints.
