FROM node:latest

WORKDIR /usr/src/app

COPY package.json ./
RUN npm install

ADD . ./

EXPOSE 4005
CMD [ "npm", "start" ]