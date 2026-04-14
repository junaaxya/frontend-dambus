# ============================================================
# Dockerfile — Frontend (React + Vite → Nginx)
# ============================================================
# Stage 1: Build React app
# Stage 2: Serve with Nginx
# ============================================================

# ── Stage 1: Build ──────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies terlebih dahulu (cache layer)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code & build
COPY . .

# Set API URL untuk production (akan di-proxy oleh Nginx)
ENV VITE_API_URL=/api

RUN npm run build

# ── Stage 2: Serve ──────────────────────────────────────────
FROM nginx:1.27-alpine

# Hapus default config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build result dari stage 1
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
