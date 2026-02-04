FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json ./
# Use npm ci for reproducible, faster installs when lockfile exists
RUN npm ci --only=production
COPY . .
EXPOSE 4000
CMD ["node", "index.js"]
