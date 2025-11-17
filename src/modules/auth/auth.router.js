const authRouter = require('express').Router(); 
const authController = require('./auth.controller.js');
const checklogin = require('../../middleware/auth.middleware.js');
const uploader = require('../../middleware/uploader.middleware.js');
const bodyvalidator = require('../../middleware/validator.middleware.js');
const {RegisterUserDTO, LoginDTO} = require('./auth.validator.js');

authRouter.post('/register',
    //uploader().none(),//if content type is multipart/ form data but doesnot havea file upload
    uploader().single('image'), // if your data has image as a file type and is able to select only 1 image at a time.
    //uploader().array('image'), // if your data has image as a file type and is able to select any number of image at a time.
    //uploader().fields([{name:"image", maxCount:1},{name:"gallery",maxCount:10}]),// if your data has image as a file type and is able to select any number of image at a time.
    bodyvalidator(RegisterUserDTO),
    authController.register);
authRouter.get('/activate/:token', authController.activateUserProfile);
authRouter.post('/login', bodyvalidator(LoginDTO), authController.loggedin);
authRouter.get("/me",checklogin(), authController.getLoggedInUserProfile);
authRouter.patch("/logout",checklogin(), authController.logout);


authRouter.put('/:userid',checklogin(), authController.updateUserById);


module.exports = authRouter;


