const Joi= require('joi');

const strongPasswordPattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[\W_])[A-Za-z\d\W_]{8,25}$/;
const RegisterUserDTO=Joi.object({
    name:Joi.string().min(2).max(50).required(),
    email:Joi.string().email().required(),
    password:Joi.string().regex(strongPasswordPattern).required(),
    confirmPassword:Joi.ref('password'),
    role:Joi.string().allow('customer','seller').optional().default('customer'),
    address:Joi.string().allow(null,'').optional().default(null),
    phone:Joi.string().allow(null,'').optional().default(null),
    gender:Joi.string().allow('male','female').required(),
    dob:Joi.date().less('now').optional(),
    image:Joi.string().allow(null,'').optional().default(null),
})

const LoginDTO=Joi.object({
    email:Joi.string().email().required(),
    password:Joi.string().required(),
})

module.exports={RegisterUserDTO,
    LoginDTO,
};