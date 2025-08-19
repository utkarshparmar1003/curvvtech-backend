import * as deviceService from '../services/deviceService.js';
import * as logService from '../services/logService.js';

export async function createLog(req, res, next) {
  try {
    const device = await deviceService.getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const log = await logService.createLog({
      deviceId: req.params.id,
      ownerId: device.owner_id,
      ...req.body
    });
    return res.status(201).json({ success: true, log });
  } catch (e) { next(e); }
}

export async function listLogs(req, res, next) {
  try {
    const device = await deviceService.getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const logs = await logService.listLogs({ deviceId: req.params.id, limit: Number(req.query.limit || 10) });
    return res.json({ success: true, logs });
  } catch (e) { next(e); }
}

export async function usage(req, res, next) {
  try {
    const device = await deviceService.getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const { total, since } = await logService.aggregateUsage({ deviceId: req.params.id, range: req.query.range || '24h' });
    return res.json({ success: true, device_id: device._id, total_units_last_24h: total, since });
  } catch (e) { next(e); }
}
