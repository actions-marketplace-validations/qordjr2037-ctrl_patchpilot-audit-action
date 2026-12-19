FROM node:20-alpine
WORKDIR /app
COPY mcp/ /app/
ENTRYPOINT ["node", "/app/index.js"]
