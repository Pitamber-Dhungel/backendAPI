const cloudinary = require('cloudinary').v2;
const { CloudinaryConfig } = require('../config/config.js');
const { deleteFile } = require('../utilities/helpers.js');
class CloudinaryService{
    //configuring cloudinary
    constructor() {
        cloudinary.config({
            cloud_name: CloudinaryConfig.cloud_name,
            api_key: CloudinaryConfig.api_key,
            api_secret: CloudinaryConfig.api_secret,
        });
    }

    //file upload method
    fileupload= async (filepath,dir='/')=>{
        try{
            const {public_id, sercure_url}= await cloudinary.uploader.upload(filepath, {
                unique_filename: true,
                folder:"/api-46"+dir,
            });
            const response=cloudinary.url(public_id, {
                transformation: [
                    { responsive:true, width:1024, crop:'scale'},
                ]
            });
            await deleteFile(filepath)
         //delete the file from local storage after upload

         //returning the response
            return{
                public_id: public_id,
                url: sercure_url,
                thumbUrl: response,
            };
        }catch(exception){
            console.error(exception);
            throw{
                code:500,
                message:"File upload error",
                status:"Cloudinary Error"
            }
        }
    }
        
}

module.exports=CloudinaryService