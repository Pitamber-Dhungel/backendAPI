
const { Status } = require('../../config/constant.js');
const { randomStringGenerate } = require('../../utilities/helpers.js');
const userSvc = require('../user/user.service.js');
const authMailSvc = require('./auth.mail.js'); // Assuming this service handles email notifications
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // For password hashing
const { AppConfig } = require('../../config/config.js');
const authSvc = require('./auth.service.js');



class AuthController{
    register=async (req, res, next)=> {
        // Logic for user registration
        try{
           const data= await userSvc.transformUserRegister(req); // Transform user data for registration
            const user=await userSvc.userRegister(data);

            //smtp server
        await authMailSvc.notifyUserRegistration(user)
        res.json({
            data: userSvc.getUserProfile(user),
            message: 'User registered successfully',
            status: 'ok',
            options: null
        });
    }catch (exception) {
            next(exception);
        }
    }
    activateUserProfile=async (req, res, next)=> {
        try{
            let token=req.params.token;
            const userDetails= await userSvc.getSingleRowByFilter({activationToken:token});
            if(!userDetails){
                throw {
                    code:422,
                    message:"User not found",
                    status:"User_does_not_exist"
                }
            }
            //expiry time check
            let expiryTime = userDetails.expiryTime.getTime();
            let todayTime= Date.now();
            if(todayTime > expiryTime){
                userDetails.activationToken = randomStringGenerate(150); 
                userDetails.expiryTime = new Date(Date.now() + 60*60*3*1000); // Reset token and expiry time
                await userDetails.save();
                await authMailSvc.notifyUserRegistration(userDetails)
                res.json({
                    data: null,
                    message: 'Activation link expired, new activation link sent to your email',
                    status: 'Resend_verification_link',
                    options: null
                });
            }
            else{
                userDetails.activationToken = null; // Clear activation token
                userDetails.expiryTime = null; // Clear expiry time
                userDetails.status = Status.ACTIVE; // Set status to active
                await userDetails.save();
                await authMailSvc.notifyActivationSuccess(userDetails); // Notify user of successful activation
                res.json({
                    data: null,
                    message: 'Your account have been activated successfully',
                    status: 'ok',
                    options: null
                });
            }
        }catch(exception){
            next(exception);
        }
    }
    loggedin=async(req, res, next)=> {
        try{
            const { email, password } = req.body; // Extract email and password from request body
            if (!email || !password) {
                throw {
                    code: 422,
                    message: "Email and password are required",
                    status: "Validation_failed_err"
                };
            }
            const userInfo = await userSvc.getSingleRowByFilter({ email: email });
            if (!userInfo) {
                throw {
                    code: 422,
                    message: "User not register yet",
                    status: "User_not_registered"
                };
            }
            // Here you would typically check the password using bcrypt or similar
            if(!bcrypt.compareSync(password, userInfo.password)){
                throw {
                    code: 422,
                    message: "Credentials do not match",
                    status: "credentials_mismatch"
                };
            }
            if(userInfo.status !== Status.ACTIVE || userInfo.activationToken!== null){
                throw {
                    code: 422,
                    message: "User account is not active or not verified",
                    status: "User_not_active"
                };
            }
            
//jwt token
            const accessToken= jwt.sign({
                sub: userInfo._id,
                type:"Bearer"
            }, AppConfig.jwtSecret, {
                expiresIn: '1h' // Token expires in 1 hour
            });

            const refreshToken= jwt.sign({
                sub: userInfo._id,
                type:"refresh"
            }, AppConfig.jwtSecret, {
                expiresIn: '7d'
            });
            

            let sessionData={
                user: userInfo._id,
                token: {
                    access: accessToken,
                    refresh: refreshToken
                },
                accessDevice: "web",
                ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress
            }
            await authSvc.storeSession(sessionData); // Store session in the database


            res.json({
                data: {
                    accessToken: accessToken,
                    refreshToken: refreshToken
                },
                message: 'User logged in successfully',
                status: 'login success',
                options: null
            });
            
        }catch(exception){
            next(exception);
        }
    }

    updateUserById=(req, res, next)=> {
        // Logic for updating user profile
        try{
        res.json({
            data: {},
            message: 'Your Profile no no no',
            status: 'ok',
            options: null
        });
    }
        catch (error) {
            next({});
        }
    }
    getLoggedInUserProfile=(req, res, next)=> {
        // Logic for checking if user is logged in
        try{
        res.json({
            data: req.loggedInUser, // Assuming req.loggedInUser contains the user profile
            message: 'Your Profile',
            status: 'ok',
            options: null
        });
    }
        catch (error) {
            next({});
        }
    }
    logout=async (req, res, next)=> {
        try{
            const loggedInUser = req.loggedInUser; // Get the logged-in user from the request
            let filter={}
            if(req.query.logoutFromAll){
                filter = { user: loggedInUser._id }; // If logging out from all devices, filter by user ID
            }
            else{
            const token = req.headers['authorization'].replace("Bearer ", ""); // Get the token from the request headers
            filter={
                ...filter,
                "token.access": token // If logging out from a specific device, filter by the token
            }
        }
        await authSvc.deleteMultipleSessiondata(filter); // Delete the session data from the database
            res.json({
                data: null,
                message: 'User logged out successfully',
                status: 'ok',
                options: null
            });
        }catch(exception){
            next(exception);
        }
    }

}


const authController = new AuthController();
module.exports = authController;