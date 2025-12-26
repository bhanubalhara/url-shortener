#!/usr/bin/env node
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function checkMongoDB() {
  console.log('🔍 Checking MongoDB status...\n');

  try {
    // Check if mongod process is running
    const { stdout } = await execAsync('pgrep -x mongod');
    if (stdout.trim()) {
      console.log('✅ MongoDB is running (PID: ' + stdout.trim() + ')');
      
      // Try to connect
      try {
        await execAsync('mongosh --eval "db.adminCommand(\'ping\')" --quiet');
        console.log('✅ MongoDB connection successful!');
        console.log('\n🎉 You can now start the backend with: npm run dev\n');
        return true;
      } catch (error) {
        console.log('⚠️  MongoDB process found but connection failed');
        console.log('   Make sure MongoDB is fully started');
        return false;
      }
    } else {
      console.log('❌ MongoDB is not running');
      console.log('\nTo start MongoDB:');
      console.log('  - If installed via Homebrew: brew services start mongodb-community');
      console.log('  - If installed manually: mongod --dbpath /usr/local/var/mongodb\n');
      return false;
    }
  } catch (error) {
    console.log('❌ MongoDB is not running');
    console.log('\nInstallation options:');
    console.log('  1. See INSTALL_MONGODB.md for detailed instructions');
    console.log('  2. Quick install with Homebrew:');
    console.log('     brew tap mongodb/brew');
    console.log('     brew install mongodb-community');
    console.log('     brew services start mongodb-community\n');
    return false;
  }
}

checkMongoDB();

