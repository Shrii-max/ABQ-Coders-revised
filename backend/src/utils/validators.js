const Joi = require('joi');

const signupSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(50).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const validateSignup = (data) => signupSchema.validate(data);
const validateLogin = (data) => loginSchema.validate(data);

module.exports = { validateSignup, validateLogin };