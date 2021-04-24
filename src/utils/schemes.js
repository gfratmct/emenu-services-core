const Joi = require('joi');

const schemes = {
  user: Joi.object({
    name: Joi.string().required(),
    surname: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  }),

  product: Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required(),
    categoryId: Joi.string().required(),
    cons: Joi.boolean().default(false).required(),
    others: Joi.array().required()
  }),

  order: Joi.object({
    products: Joi.array().required(),
    method: Joi.string().required(), 
    nDesk: Joi.string().required(), 
    access_code: Joi.string().required(), 
    amount: Joi.number().required(),
  }),

	table: Joi.object({
		name: Joi.string().required(),
		access_code: Joi.string().required()
	})
}

module.exports = schemes;