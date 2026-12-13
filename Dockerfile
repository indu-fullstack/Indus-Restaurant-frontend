
# 1. Use Node.js environment
FROM node:22-alpine

# 2. Create working directory
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install project dependencies
RUN npm install

# 5. Copy all project files
COPY . .

# 6. Build React application
RUN npm run build

# 7. Install static file server
RUN npm install -g serve

# 8. Expose application port
EXPOSE 5173

# 9. Start React application
CMD ["serve", "-s", "dist", "-l", "5173"]
