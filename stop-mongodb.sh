#!/bin/bash

echo "🛑 Stopping MongoDB..."

if pgrep -f "mongod.*data/db" > /dev/null; then
    pkill -f "mongod.*data/db"
    sleep 1
    if pgrep -f "mongod.*data/db" > /dev/null; then
        echo "⚠️  MongoDB is still running. Force stopping..."
        pkill -9 -f "mongod.*data/db"
    fi
    echo "✅ MongoDB stopped"
else
    echo "ℹ️  MongoDB is not running"
fi

