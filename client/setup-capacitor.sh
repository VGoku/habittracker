#!/bin/bash

# Remove existing node_modules and lock files
rm -rf node_modules package-lock.json

# Install dependencies
npm install

# Install Capacitor dependencies
npm install @capacitor/core @capacitor/cli @capacitor/android --save-dev

# Initialize Capacitor
npx cap init HabitFlow com.habitflow.app --web-dir=dist

# Add Android platform
npx cap add android

# Copy web assets
npm run build
npx cap sync
