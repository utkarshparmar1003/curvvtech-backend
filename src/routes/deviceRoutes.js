import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { apiLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { 
  createDeviceSchema, listDevicesSchema, updateDeviceSchema, heartbeatSchema, deviceIdParamSchema 
} from '../validators/deviceSchemas.js';
import { registerDevice, listDevices, updateDevice, deleteDevice, heartbeat } from '../controllers/deviceController.js';
import { createLog, listLogs, usage } from '../controllers/logController.js';
import { createLogSchema, listLogsSchema, usageQuerySchema } from '../validators/logSchemas.js';

const router = Router();

router.use(authRequired, apiLimiter);

// Device CRUD
router.post('/', validate(createDeviceSchema), registerDevice);
router.get('/', validate(listDevicesSchema), listDevices);
router.patch('/:id', validate(updateDeviceSchema), updateDevice);
router.delete('/:id', validate(deviceIdParamSchema), deleteDevice);

// Heartbeat
router.post('/:id/heartbeat', validate(heartbeatSchema), heartbeat);

// Logs
router.post('/:id/logs', validate(createLogSchema), createLog);
router.get('/:id/logs', validate(listLogsSchema), listLogs);
router.get('/:id/usage', validate(usageQuerySchema), usage);

export default router;
