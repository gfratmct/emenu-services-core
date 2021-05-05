FROM node:latest

WORKDIR /usr/src/app

ENV MONGO_URL=mongodb+srv://digital-menu-db-admin:8rN2uOKQf4QPa2Wg@digital-menu-db.1vhs4.mongodb.net/digital-menu-db

COPY package.json ./
RUN npm install

ADD . ./

EXPOSE 5000
CMD [ "node", "src/app.js" ]