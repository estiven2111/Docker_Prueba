const {Router} = require('express');

const { UserMiddlewares } = require('../../middlewares');

const RouterUsers = Router();

RouterUsers.get('/', UserMiddlewares);

module.exports = RouterUsers;