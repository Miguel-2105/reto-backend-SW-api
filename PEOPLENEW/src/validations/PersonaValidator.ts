import Joi from 'joi';

export const personaSchema = Joi.object({
  nombre: Joi.string().min(2).max(50).required(),
  edad: Joi.number().integer().min(0).max(120).required(),
  pais: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
});