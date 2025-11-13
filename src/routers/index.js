const {Router} = require("express");
const RouterUsers = require("./users/RouterUsers");

const routers = Router();

routers.use("/users", RouterUsers);

module.exports = routers;
