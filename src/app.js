const express = require ('express');
const cors = require ('cors');
const morgan = require ('morgan');
const routers = require ('./routers/index');

const app = express ();
app.use (cors ());
app.use (morgan ('dev'));
app.use (express.json ());
app.use ('/', routers);

module.exports = app;