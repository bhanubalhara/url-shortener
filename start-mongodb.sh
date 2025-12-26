#!/bin/bash

cd "$(dirname "$0")"

MONGODB_BIN="./mongodb-local/mongodb-macos-x86_64-7.0.5/bin/mongod"
DATA_DIR="./data/db"
LOG_FILE="./data/log/mongod.log"

if [ ! -f "$MONGODB_BIN" ]; then
    echo "❌ MongoDB binary not found at $MONGODB_BIN"
    exit 1
fi

# Check if MongoDB is already running
if pgrep -f "mongod.*data/db" > /dev/null; then
    echo "✅ MongoDB is already running"
    exit 0
fi

# Create directories if they don't exist
mkdir -p "$(dirname "$DATA_DIR")"
mkdir -p "$(dirname "$LOG_FILE")"

# Start MongoDB
echo "🚀 Starting MongoDB..."
"$MONGODB_BIN" --dbpath "$DATA_DIR" --logpath "$LOG_FILE" --fork

sleep 2

if pgrep -f "mongod.*data/db" > /dev/null; then
    echo "✅ MongoDB started successfully!"
    echo "   Data directory: $DATA_DIR"
    echo "   Log file: $LOG_FILE"
else
    echo "❌ Failed to start MongoDB. Check the log: $LOG_FILE"
    exit 1
fi

