# Install MongoDB Locally on macOS

## Method 1: Using Homebrew (Recommended)

### Step 1: Install Homebrew
Open Terminal and run:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Follow the prompts and enter your password when asked.

### Step 2: Add Homebrew to PATH (if needed)
If you see instructions after installation, run the commands shown (usually something like):
```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zshrc
eval "$(/opt/homebrew/bin/brew shellenv)"
```

### Step 3: Install MongoDB
```bash
brew tap mongodb/brew
brew install mongodb-community
```

### Step 4: Start MongoDB
```bash
brew services start mongodb-community
```

### Step 5: Verify MongoDB is running
```bash
brew services list | grep mongodb
```

You should see `mongodb-community started` in green.

---

## Method 2: Official MongoDB Installer (Alternative)

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: macOS, tgz package
   - Download the latest version

2. **Extract and Install:**
   ```bash
   cd ~/Downloads
   tar -xzf mongodb-macos-*.tgz
   sudo mv mongodb-macos-* /usr/local/mongodb
   ```

3. **Create Data Directory:**
   ```bash
   sudo mkdir -p /usr/local/var/mongodb
   sudo mkdir -p /usr/local/var/log/mongodb
   sudo chown $(whoami) /usr/local/var/mongodb
   sudo chown $(whoami) /usr/local/var/log/mongodb
   ```

4. **Add to PATH:**
   ```bash
   echo 'export PATH="/usr/local/mongodb/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

5. **Start MongoDB:**
   ```bash
   mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork
   ```

---

## After Installation

Once MongoDB is installed and running, create the `.env` file in the `backend` folder:

```bash
cd backend
npm run setup
```

Choose option 2 (Local MongoDB) when prompted.

Or manually create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urlshortener
FRONTEND_URL=http://localhost:3000
```

Then start the backend:
```bash
npm run dev
```

---

## Quick Test

To verify MongoDB is working:
```bash
mongosh
```

You should see the MongoDB shell. Type `exit` to leave.

