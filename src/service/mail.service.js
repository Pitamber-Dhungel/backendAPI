const nodemailer = require('nodemailer');
const { SMTPConfig } = require('../config/config');

class EmailService{
    #transport;
    constructor() {
        try{
            this.#transport=nodemailer.createTransport({
                host:SMTPConfig.host,
                port:SMTPConfig.port,
                service:SMTPConfig.provider,
                auth:{
                    user:SMTPConfig.user,
                    pass:SMTPConfig.password
                }
            });
            console.log("smtp server connected successfully")
        }catch(exception){
            console.log("error connecting smtp server")
            throw{
                code:500,
                message:"smtp server connection error",
                status:"Email Service Error"
            }
        }
    }
    sendEmail=async ({to,sub,message,attachments=null,cc=null,bcc=null})=>{
        try{
            let emailBody={
                to:to,
                from:SMTPConfig.fromAddress,
                subject: sub,
                html: message,
            };
            if (cc) {
                emailBody['cc']= cc;
            }
            if (bcc) {
                emailBody['bcc'] = bcc;
            }
            if (attachments) {
                emailBody['attachments'] = attachments;
            }
            return await this.#transport.sendMail(emailBody);
        }catch(exception){
        }
    };
}

module.exports = EmailService;