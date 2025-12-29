#!/bin/bash                                                                     
export NODE_ENV=production
echo "Installing dependencies"
npm install
echo "Copying the project"
cp -r . /azolla-cms-frontend
echo "Building the React application"
npm run build
echo "Starting the application"
npm run start

