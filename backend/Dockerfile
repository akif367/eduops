# --- Development Stage ---
FROM node:20-alpine AS development

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Generate the app name as an argument
ARG APP_NAME=api-gateway
ENV APP_NAME=${APP_NAME}

RUN npm run build ${APP_NAME}

# --- Production Builder Stage ---
FROM node:20-alpine AS build

WORKDIR /usr/src/app

COPY package*.json ./
# Clean install only production dependencies
RUN npm ci --only=production && npm cache clean --force

FROM node:20-alpine AS production

ARG APP_NAME=api-gateway
ENV NODE_ENV=production
ENV APP_MAIN_FILE=dist/apps/${APP_NAME}/apps/${APP_NAME}/src/main.js

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

COPY --from=development /usr/src/app/dist ./dist

# Add a non-root user for security
RUN adduser -D eduops
USER eduops

# Expose standard gateway port if needed (Microservices communicate via RMQ, no expose needed except Gateway)
EXPOSE 3000

CMD ["sh", "-c", "node ${APP_MAIN_FILE}"]
