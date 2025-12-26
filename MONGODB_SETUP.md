# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Recommended - Free Cloud Database)

1. **Create a free MongoDB Atlas account:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a Cluster:**
   - After signing up, create a free M0 cluster (Free tier)
   - Choose a cloud provider and region (closest to you)
   - Wait for the cluster to be created (takes 3-5 minutes)

3. **Set up Database Access:**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set user privileges to "Read and write to any database"
   - Click "Add User"

4. **Set up Network Access:**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your IP
   - Click "Confirm"

5. **Get your Connection String:**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
   - Replace `<password>` with your actual password
   - Replace `<dbname>` with `urlshortener` or leave it

6. **Update your .env file:**
   - In the `backend` folder, create a `.env` file
   - Add your MongoDB Atlas connection string:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string_here
   FRONTEND_URL=http://localhost:3000
   ```

## Option 2: Install MongoDB Locally

### macOS (with Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### macOS (without Homebrew):
Download and install from: https://www.mongodb.com/try/download/community

### After Installation:
Create a `.env` file in the `backend` folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urlshortener
FRONTEND_URL=http://localhost:3000
```

## After Setup:

Once MongoDB is configured, restart the backend:
```bash
cd backend
npm run dev
```

The backend should now connect to MongoDB and start successfully!

