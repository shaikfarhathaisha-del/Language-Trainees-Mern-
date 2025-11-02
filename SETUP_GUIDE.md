# 🚀 Quick Setup Guide - Learnova

This guide will help you set up the Learnova language learning application with MongoDB authentication in under 10 minutes!

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

```bash
cd Language-learner-main
npm install
```

### Step 2: Set Up MongoDB

**Option A: MongoDB Atlas (Recommended - Free Cloud Database)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)

**Option B: Local MongoDB**

1. Download and install [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Start MongoDB:
   - Windows: `net start MongoDB`
   - Mac/Linux: `sudo systemctl start mongod`

### Step 3: Configure Environment

Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your settings:

```env
# For MongoDB Atlas (replace with your connection string):
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/learnova?retryWrites=true&w=majority

# For Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/learnova

# JWT Secret (use any random string):
JWT_SECRET=my-super-secret-key-12345

# Port (default 3000):
PORT=3000
```

### Step 4: Start the Server

```bash
npm start
```

Open your browser to: **http://localhost:3000**

## ✅ Verification

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:3000
```

## 🎯 First Time Usage

1. Click **"Sign Up"**
2. Create your account:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
3. Start learning! 🌸

## 🔧 Troubleshooting

### MongoDB Connection Error

**Problem**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
- For Atlas: Check your connection string and network access settings
- For Local: Make sure MongoDB service is running

### Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**: Change the PORT in `.env` file to a different number (e.g., 3001)

### Module Not Found

**Problem**: `Error: Cannot find module 'express'`

**Solution**: Run `npm install` again

## 📝 Development Mode

For auto-restart on file changes:

```bash
npm run dev
```

This uses nodemon to automatically restart the server when you make changes.

## 🗄️ Database Management

### View Your Data

**Using MongoDB Compass (GUI)**:
1. Download [MongoDB Compass](https://www.mongodb.com/try/download/compass)
2. Connect using your MongoDB URI
3. Browse the `learnova` database

**Using MongoDB Shell**:
```bash
mongosh
use learnova
db.users.find().pretty()
```

### Reset Database

To clear all data and start fresh:

```javascript
// In MongoDB Shell
use learnova
db.users.deleteMany({})
```

## 🌐 Access from Other Devices

To access from other devices on your network:

1. Find your local IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`

2. Update your `.env`:
   ```env
   HOST=0.0.0.0
   ```

3. Access from other devices:
   ```
   http://YOUR_LOCAL_IP:3000
   ```

## 📦 Production Deployment

See the main README.md for deployment instructions to:
- Heroku
- Railway
- Render
- Vercel

## 🆘 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Open an issue on GitHub
- Check MongoDB Atlas documentation for database issues

---

**Happy Learning! 🌸**
