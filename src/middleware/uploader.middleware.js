const multer=require('multer');
const fs=require('fs');

const uploader=(type='image')=>{
    const mystorage=multer.diskStorage({
        destination: (req, file, cb) => {
            let dirPath="./public/uploads";
            if(!fs.existsSync(dirPath)){
                fs.mkdirSync(dirPath, { recursive: true });
            }
            cb(null, dirPath);
        },
        filename: (req, file, cb) => {
            const fileName = Date.now() + '-' + file.originalname;
            cb(null, fileName);
        }
    });
    let allowedFileTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'jfif'];
    let maxfileSize = 1024 * 1024 * 5; // 5 MB  
    if(type==='doc'){
        allowedFileTypes=['pdf', 'doc', 'docx', 'txt', 'xls', 'xlsx', 'ppt', 'pptx'];
    }
    const validateFile=(req, file, cb) => {
        const fileExt= file.originalname.split('.').pop();
        if(allowedFileTypes.includes(fileExt.toLowerCase())) {
            cb(null, true);
        }else{
            cb({
                code:422,
                message:"file format not supported",
                status:"Unprocessable Entity",
            })
        }
    }
    return multer({
        storage: mystorage,
        fileFilter: validateFile,
        limits:{
            fileSize: maxfileSize
        }
    });
}

module.exports=uploader;