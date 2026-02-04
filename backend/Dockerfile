FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json ./
# Use npm ci for reproducible, faster installs when lockfile exists
RUN npm ci --omit=dev --prefer-offline --no-audit --no-fund
COPY . .
EXPOSE 4000
CMD ["node", "index.js"]
