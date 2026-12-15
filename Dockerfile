# Node 24 runs the TypeScript as it is. No packages.
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY server.ts ./
COPY web ./web
USER node
CMD ["node", "server.ts"]
