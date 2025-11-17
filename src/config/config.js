const { mongo } = require('mongoose');

require('dotenv').config();

const CloudinaryConfig={
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
};

const SMTPConfig={
    provider: process.env.SMTP_PROVIDER,
    host:process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
    password:process.env.SMTP_PASSWORD,
    fromAddress:process.env.SMTP_FORM_ADDRESS,
}

const AppConfig={
    feURL: process.FRONTEND_URL || 'http://localhost:5173',
    jwtSecret: process.env.JWT_SECRET
}

const mongoConfig={
    url:process.env.MONGODB_URL,
    dbName: process.env.MONGODB_NAME
}

const sqlConfig={
    dialect:process.env.SQL_DIALECT,
    host:process.env.SQL_HOST,
    port:process.env.SQL_PORT,
    user:process.env.SQL_USER,
    password:process.env.SQL_PASSWORD,
    dbname:process.env.SQL_DBNAME
}

module.exports = {
    CloudinaryConfig,
    SMTPConfig,
    AppConfig,
    mongoConfig,
    sqlConfig
};

