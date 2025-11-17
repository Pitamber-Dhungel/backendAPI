const express = require('express');
require('./mongo.config.js')
const app = express();
const cors = require('cors');
const router=require('./router.config.js');
const helmet = require('helmet');
const rateLimit = require("express-rate-limit");

app.use(cors(
    {
        origin: '*',
        // methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        // allowedHeaders: ['Content-Type', 'Authorization']
    }
));

app.use(rateLimit({
    windowMs: 30000,
    max: 60, 
    standardHeaders: 'draft-8', 
    legacyHeaders: false, 
}));

app.use(helmet());
//parser body
//json
app.use(express.json());
// x-www-form-urlencoded
// app.use(express.urlencoded());
// fom-data
//mounting or loading the router


//static middleware
app.use('/assets', express.static('./public/uploads/'));

app.use('/api/v1', router);

app.use((req, res, next) => {
    // res.status(404).json({
    //     error:null,
    //     message: 'Resource not found',
    //     status: 'Not Found Error',
    //     options: null
    // });
    next({
        code: 404,
        message: 'Resource not found',
        status: 'Not Found Error',
})
});

//error handling middleware
app.use((error, req, res, next) => {
    console.log("garbage collector", error);
    let statusCode = error.code || 500;
    let details = error.details || null;
    let errorMessage = error.message || 'Internal Server Error';
    let status = error.status || ' Server Error';

    //mangodb unique failed case
    if((error.name==="MongoServerError")){
        statusCode=400;
        msg="DB error";
        status:"DB error",
        details={};

        if(+error.code===11000){
            Object.keys(error.keyPattern).map((field)=>{
                details[field]=`${field} should be unique.`
            })
        }
    }



//runtime error handling
    res.status(statusCode).json({
        error: details,
        message: errorMessage,
        status: status,
        options: null
    });
});
module.exports =app;