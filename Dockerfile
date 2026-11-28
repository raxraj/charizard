# syntax=docker/dockerfile:1.7
#
# Production image for the Charizard Strapi 5 backend.
# Target platforms: linux/amd64 and linux/arm64 (both published to GHCR).
#
# Strapi does not publish an official image; this follows the production
# multi-stage pattern from https://docs.strapi.io/cms/installation/docker
# with Sharp's own prebuilt libvips binaries (required on arm64, harmless on
# amd64).

# ---------------------------------------------------------------------------
# Build stage: install ALL dependencies (devDependencies are required to
# compile TypeScript and build the admin panel), then build for production.
# ---------------------------------------------------------------------------
FROM node:22-bookworm-slim AS build

# Sharp must use its own prebuilt libvips binaries. Debian slim (glibc) is
# used rather than Alpine (musl) because the lockfile ships linux-x64-gnu and
# linux-arm64-gnu prebuilds for sharp, swc, rollup, lightningcss and
# tailwindcss-oxide.
ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1

WORKDIR /opt
COPY package.json package-lock.json ./

# Important: NODE_ENV is deliberately not production yet. Setting it before
# npm ci would skip devDependencies and break the admin panel build.
RUN npm config set fetch-retry-maxtimeout 600000 \
 && npm config set fetch-retry-maxtimeout 600000 -g \
 && npm ci

WORKDIR /opt/app
COPY . .

ENV PATH=/opt/node_modules/.bin:$PATH
ENV NODE_ENV=production
RUN npm run build \
 && rm -f /opt/app/.strapi-updater.json

# ---------------------------------------------------------------------------
# Runtime stage: production dependencies only, plus the compiled app output.
# ---------------------------------------------------------------------------
FROM node:22-bookworm-slim

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=1337
ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1
ENV PATH=/opt/node_modules/.bin:$PATH

WORKDIR /opt
COPY package.json package-lock.json ./
RUN npm ci --omit=dev \
 && npm cache clean --force

WORKDIR /opt/app
# The build stage's app directory contains dist/ (compiled server + admin
# panel) and the source/config files Strapi reads at runtime. It contains no
# node_modules because .dockerignore excludes them from the build context.
COPY --from=build /opt/app ./

# Local media uses the default Strapi upload provider; the directory must be
# writable by the unprivileged runtime user and persisted with a volume.
RUN mkdir -p /opt/app/public/uploads \
 && chown -R node:node /opt/app

USER node

EXPOSE 1337
# No VOLUME declaration: production persistence is an explicit bind mount from
# the Oracle block volume, configured in docker-compose.prod.yml.

# Strapi exposes GET /_health with HTTP 204 when ready (no extra packages).
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD node -e "const http=require('http');const r=http.get('http://127.0.0.1:1337/_health',res=>process.exit(res.statusCode===204?0:1));r.on('error',()=>process.exit(1));r.setTimeout(8000,()=>{r.destroy();process.exit(1)});"

CMD ["npm", "run", "start"]
