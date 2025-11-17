const { AppConfig } = require("../config/config");
const { UserRoles } = require("../config/constant");
const authSvc = require("../modules/auth/auth.service");
const jwt = require("jsonwebtoken");
const userSvc = require("../modules/user/user.service");


const checklogin=(allowedRoles=null)=>{
    return async (req, res, next) => {
    try{
        let token= req.headers['authorization'] || null;
        if(!token){
            throw {
                code: 401,
                message: "Unauthorized",
                status: "Unauthorized"
            }
        }
        token=token.replace("Bearer ", "");
        const sessionData=await authSvc.getSingleRowByFilter({
            "token.access": token
        })
        if(!sessionData){
            throw {
                code: 401,
                message: "Session not found or expired",
                status: "Session_not_found"
            }
        }

        //token
        const payload=jwt.verify(token,AppConfig.jwtSecret);
        
        //rbac
        if(payload.type!== "Bearer"){
            throw {
                code: 401,
                message: "Invalid token type",
                status: "Invalid_token_type"
            }
        }

        const userDetails = await userSvc.getSingleRowByFilter({
            _id: payload.sub
        });
        if(!userDetails){
            throw {
                code: 403,
                message: "User was already deleted or doesnot exits anymore",
                status: "User_not_found"
            }
        }

    req.loggedInUser = userSvc.getUserProfile(userDetails);

    if(userDetails.role===UserRoles.ADMIN || !allowedRoles || allowedRoles.includes(userDetails.role)){
        next();
     } // Proceed to the next middleware or route handler
     else {
        throw {
            code: 403,
            message: "You are not allowed to access this resource",
            status: "Forbidden"
        }
     }


    }catch(exception){
        let error=exception;
        if(exception instanceof jwt.TokenExpiredError){
            error['code']=401;
            error['status']="Token expired";
        }else if(exception instanceof jwt.JsonWebTokenError){
            error['code']=401;
            error['status']="Invalid token";
        }
       next(error) 
    }
    }
}
module.exports = checklogin;