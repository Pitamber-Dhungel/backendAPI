const CloudinaryService = require("./cloudinary.service");

class FileUploadService{
    uploadSvc;
    constructor(cloudinarySvc) {
        this.uploadSvc = cloudinarySvc;
    }
    async uploadFile(filepath,dir='/') {
        try{
            return await this.uploadSvc.fileupload(filepath, dir);
        }catch(exception){
            throw exception;
        }
    }
}

const fileUploadService = new FileUploadService(
    new CloudinaryService()
);
module.exports = fileUploadService;
// This service handles file uploads using Cloudinary.