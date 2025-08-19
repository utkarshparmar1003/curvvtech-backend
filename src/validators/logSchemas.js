import Joi from 'joi';

export const createLogSchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }),
  body: Joi.object({
    event: Joi.string().min(1).max(100).required(),
    value: Joi.number().optional()
  })
});

export const listLogsSchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }),
  query: Joi.object({
    limit: Joi.number().integer().min(1).max(100).default(10)
  })
});

export const usageQuerySchema = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }),
  query: Joi.object({
    range: Joi.string().default('24h') // e.g., 24h, 7d
  })
});
