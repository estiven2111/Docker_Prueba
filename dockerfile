FROM node:22.16.0-alpine
# Create app directory
WORKDIR /app-node

COPY package*.json ./

# Install app dependencies

RUN npm install

COPY . .
EXPOSE 3000

CMD [ "npm", "start" ]

