import Joi from 'joi';

export const createDeviceSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(2).max(200).required(),
    type: Joi.string().min(2).max(100).required(),
    status: Joi.string().valid('active','inactive').default('inactive')
  })
});

export const listDevicesSchema = Joi.object({
  query: Joi.object({
    type: Joi.string().optional(),
    status: Joi.string().valid('active','inactive').optional(),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20)
  })
});

export const updateDeviceSchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }),
  body: Joi.object({
    name: Joi.string().min(2).max(200).optional(),
    type: Joi.string().min(2).max(100).optional(),
    status: Joi.string().valid('active','inactive').optional()
  }).min(1)
});

export const deviceIdParamSchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  })
});

export const heartbeatSchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }),
  body: Joi.object({
    status: Joi.string().valid('active','inactive').default('active')
  })
});
