FROM node:22-alpine AS base
WORKDIR /app

COPY package.json ./
COPY tsconfig.base.json ./
COPY backend ./backend
COPY shared ./shared

RUN npm install

ARG SERVICE_PATH
WORKDIR /app/${SERVICE_PATH}
RUN npm run build

CMD ["npm", "start"]
