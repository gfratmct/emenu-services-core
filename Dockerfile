FROM node:18.18.0

RUN npm install -g yarn

ADD package.json .
RUN yarn install

ADD . .

ENV NODE_ENV=production
ENV PORT=5000
ENV MONGO_URL=mongodb://root:example@127.0.0.1:27017/emnue-core-services

EXPOSE 5000
CMD [ "yarn", "run", "start" ]