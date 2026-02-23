#!/bin/bash

echo "Starting FertiTerra with LocalTunnel (No Auth Required)"
echo "========================================================"
echo ""

# Start Expo in background
echo "Starting Expo..."
npx expo start --port 8081 &
EXPO_PID=$!

# Wait for Expo to start
echo "Waiting for Expo to start..."
sleep 10

# Start localtunnel
echo ""
echo "Creating tunnel..."
echo "Your app URL will appear below:"
echo ""
npx localtunnel --port 8081

# Cleanup on exit
trap "kill $EXPO_PID" EXIT
