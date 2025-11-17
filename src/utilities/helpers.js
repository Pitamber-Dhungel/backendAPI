const fs = require('fs');

const deleteFile=async (filePath)=>{
    if (fs.existsSync(filePath)) {
        return fs.unlinkSync(filePath);
    }
    return false; 
}

const randomStringGenerate=(length=100)=>{
    const chars="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const len=chars.length;
    let randomStr="";
    for (let i = 1; i <= length; i++) {
        const posn=Math.ceil(Math.random() * (len-1));
        randomStr += chars[posn];
    }
    return randomStr;
}

module.exports = {
    deleteFile,
    randomStringGenerate
};
