FROM node:20-alpine
WORKDIR /app
# Copy root and package manifests for selective install
COPY package.json ./package.json
COPY packages/server/package.json packages/server/package.json
COPY packages/shared/package.json packages/shared/package.json
# Install only needed workspaces (no dev deps)
RUN npm i --omit=dev --workspace=@app/shared --workspace=@app/server
# Copy source
COPY packages/shared packages/shared
COPY packages/server packages/server
WORKDIR /app/packages/server
EXPOSE 3000
CMD ["node","src/index.js"]


