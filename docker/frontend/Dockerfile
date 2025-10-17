FROM node:20-bullseye AS build

WORKDIR /app

COPY frontend/package*.json ./
RUN npm ci --no-optional
RUN npm install @rollup/rollup-linux-x64-gnu --save-dev

COPY frontend/ ./
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /var/www/frontend/dist
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]