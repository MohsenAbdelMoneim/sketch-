FROM node:22-slim

WORKDIR /app

ENV NODE_ENV=development
COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY . .
RUN npm run build

ENV NODE_ENV=production
CMD ["node", "dist/index.js"]
