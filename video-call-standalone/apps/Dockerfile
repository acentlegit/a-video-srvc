FROM node:22-alpine AS build
WORKDIR /app

COPY package.json ./
COPY tsconfig.base.json ./
COPY apps ./apps
COPY shared ./shared

RUN npm install

ARG WIDGET_PATH
WORKDIR /app/${WIDGET_PATH}
RUN npm run build

FROM nginx:1.29-alpine
COPY --from=build /app/${WIDGET_PATH}/dist /usr/share/nginx/html
