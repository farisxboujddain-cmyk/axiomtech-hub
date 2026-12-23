# AXIOMTECH — Self-hosted production Docker image
# Build: docker build -t axiomtech-hub .
# Run:   docker run -p 3000:3000 --env-file .env -v axiomtech-data:/data axiomtech-hub

FROM node:22-alpine

WORKDIR /app

# Install all dependencies (dev deps required for Next.js build: TypeScript, Tailwind)
COPY package.json package-lock.json ./
RUN npm ci && npm cache clean --force

# Copy application source (excluding data directory via .dockerignore)
COPY . .

# Production build
RUN npm run build

# Prune dev dependencies after build to keep the image lean
RUN npm prune --omit=dev && npm cache clean --force

# Data directory for SQLite + secrets (persisted via volume at runtime)
ENV AXIOMTECH_DATA_DIR=/data
ENV NODE_ENV=production

RUN mkdir -p /data && chown -R node:node /data /app

USER node

EXPOSE 3000

CMD ["npm", "start"]
