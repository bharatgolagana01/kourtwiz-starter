# ---------- Build stage ----------
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Create production build
RUN npm run build

# ---------- Runtime stage ----------
FROM nginx:1.27-alpine
# Nginx config for SPA (React Router fallback)
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy built assets
COPY --from=build /app/dist /usr/share/nginx/html
# Optional: static health endpoint
RUN mkdir -p /usr/share/nginx/html/health && \
    printf 'OK' > /usr/share/nginx/html/health/index.html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://localhost/health/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
