# Use an official Node.js runtime as the base image
FROM node:20

# Set the working directory in the container
WORKDIR /azolla-cms-frontend

# Copy the package.json and package-lock.json files
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the entire project to the container
COPY . .

# Expose the port that the application will run on
EXPOSE 8083

# Define the entrypoint script
COPY entrypoint.sh /azolla-cms-frontend/entrypoint.sh
RUN chmod +x /azolla-cms-frontend/entrypoint.sh

ENTRYPOINT [ "/azolla-cms-frontend/entrypoint.sh" ]
