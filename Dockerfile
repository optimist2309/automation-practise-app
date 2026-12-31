FROM node:24-alpine

WORKDIR /app

# Installed before the source is copied, so code changes don't trigger a reinstall.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY index.js ./
COPY src ./src
COPY views ./views
COPY public ./public

# The app runs as the unprivileged "node" user and only needs to write to these two folders.
RUN mkdir -p data uploads && chown node:node data uploads
USER node

ENV PORT=3000
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT).then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]

CMD ["node", "index.js"]
