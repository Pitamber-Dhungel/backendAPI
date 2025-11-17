const fileUploadSvc = require('../../service/fileupload.service');
const { randomStringGenerate } = require('../../utilities/helpers');
const bcrypt = require('bcryptjs'); 
const { Status } = require('../../config/constant.js');
const UserModel = require('./user.modal.js');

class UserService{
    async transformUserRegister(req){
        try{
             const data = req.body;
            if(req.file) {
            data.image = await fileUploadSvc.uploadFile(req.file.path,'/users'); //single image
            }
            // const files = req.files; //multiple images

            data.password=bcrypt.hashSync(data.password, 12); //hashing password
            data.activationToken=randomStringGenerate(150)//generate random token for activation
            data.expiryTime =new Date(Date.now() + 3600000); //token expiry in 24 hours
            data.status=Status.ACTIVE; //default status active
            return data;
        }catch(exception){
            console.error("Error in transformUserRegister:", exception);
            throw exception;
        }
    }
    async userRegister(data){
        try{
    const user=new UserModel(data)
      return await user.save()
        }catch(exception){
            throw exception
        }
    }

    async getSingleRowByFilter(filter){
        try{
            const userDetail=await UserModel.findOne(filter)
            return userDetail;
        }catch(exception){
            console.error("Error in getSingleRowByFilter:", exception);
            throw exception;
        }
    }


    getUserProfile(user){
        return{
            _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                gender: user.gender,
                address: user.address,
                phone: user.phone,
                dob: user.dob,
                status: user.status,
                image: user?.image?.thumbUrl
        }
    }
}
const userSvc=new UserService();
module.exports=userSvc;