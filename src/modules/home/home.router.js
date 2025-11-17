const homeRouter = require('express').Router(); 
const homeController = require('./home.controller.js');

homeRouter.get('/home', homeController.homepage);

module.exports = homeRouter;