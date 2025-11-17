const mongoose = require('mongoose');
const { UserRoles, Gender, Status } = require('../../config/constant');

const UserSchema = new mongoose.Schema({
    //property definitation
    name:{
        type:String,
        required:true,
        min:2,
        max:50,
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:Object.values(UserRoles),
        default:UserRoles.CUSTOMER
    },
    gender:{
        type:String,
        enum:Object.values(Gender)
    },
    address:String,
    phone:String,
    dob:Date,
    status:{
        type:String,
        enum:Object.values(Status)
    },
    activationToken:String,
    expiryTime:Date,
    image:{
        publicId:String,
        url:String,
        thumbUrl:String
    }
},{
   timestamps:true,  //createdAt, updatedAt
   autoCreate:true,
   autoIndex:true
})

const UserModel=mongoose.model('User',UserSchema)
module.exports = UserModel;
// Exporting the UserModel to be used in other parts of the application