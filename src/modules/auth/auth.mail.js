const { AppConfig } = require('../../config/config');
const EmailService = require('../../service/mail.service');

class AuthMailService {
    svc;
    constructor() {
        this.svc = new EmailService();
    }
    notifyUserRegistration = async (user) => {
        try {
            const activationLink = `${AppConfig.feURL}/activate/${user.activationToken}`;

            const htmlMessage = `
                <div style="background-color:#064420;padding:40px 0;">
                    <div style="max-width:600px;margin:0 auto;background:#1FAB89;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.1);padding:32px 24px;">
                        <h2 style="color:#064420;text-align:center;margin-bottom:16px;font-family:sans-serif;">Welcome to Our Digital E-Commerce Platform!</h2>
                        <p style="color:#fff;font-size:16px;line-height:1.6;font-family:sans-serif;">
                            Congratulations on taking your first step into a world of limitless possibilities!<br>
                            <strong>Unlock exclusive deals</strong>, enjoy <strong>seamless shopping</strong>, and experience the <strong>future of digital commerce</strong> with us.<br>
                            Your journey towards smarter, faster, and more secure transactions starts now.<br>
                            <strong>Empower your business and lifestyle</strong> with our innovative platform.<br>
                            <br>
                            To activate your account, please click the button below:
                        </p>
                        <div style="text-align:center;margin:32px 0;">
                            <a href="${activationLink}" style="background:#16C79A;color:#064420;text-decoration:none;padding:14px 32px;border-radius:6px;font-size:18px;font-weight:bold;display:inline-block;font-family:sans-serif;">
                                Activate My Account
                            </a>
                        </div>
                        <p style="color:#fff;font-size:14px;font-family:sans-serif;">
                            <em>This is a system-generated email. Please do not reply to this message.</em>
                        </p>
                        <p style="color:#B8F1B0;font-size:13px;font-family:sans-serif;text-align:center;margin-top:24px;">
                            Please consider the environment before printing this email.
                        </p>
                    </div>
                </div>
            `;

            return await this.svc.sendEmail({
                to: user.email,
                sub: "Activate your account",
                message: htmlMessage
            });
            console.log('Registration email sent successfully');
        } catch (exception) {
            throw exception; // Re-throw the error for further handling
        }
    };
    notifyActivationSuccess = async (user) => {
        try {  
            const loginLink = `${AppConfig.feURL}/login`;
            const htmlMessage = `
                <div style="background-color:#064420;padding:40px 0;">
                    <div style="max-width:600px;margin:0 auto;background:#1FAB89;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.1);padding:32px 24px;">
                        <h2 style="color:#064420;text-align:center;margin-bottom:16px;font-family:sans-serif;">Account Activation Successful!</h2>
                        <p style="color:#fff;font-size:16px;line-height:1.6;font-family:sans-serif;">
                            Your account has been successfully activated!<br>
                            You can now enjoy all the features and benefits of our platform.<br>
                            Thank you for joining us!
                        </p>
                        <div style="text-align:center;margin:32px 0;">
                            <a href="${loginLink}" style="background:#16C79A;color:#064420;text-decoration:none;padding:14px 32px;border-radius:6px;font-size:18px;font-weight:bold;display:inline-block;font-family:sans-serif;">
                                Log In to Your Account
                            </a>
                        </div>
                        <p style="color:#fff;font-size:14px;font-family:sans-serif;">
                            <em>This is a system-generated email. Please do not reply to this message.</em>
                        </p>
                        <p style="color:#B8F1B0;font-size:13px;font-family:sans-serif;text-align:center;margin-top:24px;">
                            Please consider the environment before printing this email.
                        </p>
                    </div>
                </div>
            `;

            return await this.svc.sendEmail({
                to: user.email,
                sub: "Account Activation Successful",
                message: htmlMessage
            });
            console.log('Activation success email sent successfully');
        } catch (exception) {
            throw exception; // Re-throw the error for further handling
        }
    }
}

const authMailSvc = new AuthMailService();
module.exports = authMailSvc;