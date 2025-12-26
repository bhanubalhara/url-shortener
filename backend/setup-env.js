#!/usr/bin/env node
import fs from 'fs';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('\n🔧 MongoDB Connection Setup\n');
  console.log('Choose an option:');
  console.log('1. MongoDB Atlas (Cloud - Recommended)');
  console.log('2. Local MongoDB (mongodb://localhost:27017/urlshortener)');
  
  const choice = await question('\nEnter choice (1 or 2): ');
  
  let mongoUri;
  
  if (choice === '1') {
    console.log('\n📋 Please provide your MongoDB Atlas connection string:');
    console.log('   (Format: mongodb+srv://username:password@cluster.mongodb.net/urlshortener)');
    mongoUri = await question('MongoDB URI: ');
  } else {
    mongoUri = 'mongodb://localhost:27017/urlshortener';
  }
  
  const port = await question('Backend Port (default: 5000): ') || '5000';
  const frontendUrl = await question('Frontend URL (default: http://localhost:3000): ') || 'http://localhost:3000';
  
  const envContent = `PORT=${port}
MONGODB_URI=${mongoUri}
FRONTEND_URL=${frontendUrl}
`;
  
  fs.writeFileSync('.env', envContent);
  console.log('\n✅ .env file created successfully!');
  console.log('\nYou can now start the backend with: npm run dev\n');
  
  rl.close();
}

setup().catch(console.error);

