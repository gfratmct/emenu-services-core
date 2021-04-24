FROM node:latest

WORKDIR /usr/src/app

COPY package.json ./
RUN npm install

ADD . ./

EXPOSE 5000
CMD [ "npm", "start" ]