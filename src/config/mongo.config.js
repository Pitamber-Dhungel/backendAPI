const mongoose = require('mongoose');
const { mongoConfig } = require('./config');

(async ()=>{
    try {
    await mongoose.connect(mongoConfig.url, {
    dbName: mongoConfig.dbName,
    autoCreate: true,
    autoIndex: true,
})
console.log("*****Connected to MongoDB successfully****");
    }catch(exception){
        console.error("Error connecting to MongoDB:");
        console.log(exception);
    }
})()