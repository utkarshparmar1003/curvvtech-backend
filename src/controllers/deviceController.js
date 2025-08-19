import * as deviceService from '../services/deviceService.js';
import { getDeviceById } from '../services/deviceService.js';

export async function registerDevice(req, res, next) {
  try {
    const dev = await deviceService.createDevice({ ownerId: req.user.id, ...req.body });
    return res.status(201).json({
      success: true,
      device: {
        id: dev._id,
        name: dev.name,
        type: dev.type,
        status: dev.status,
        last_active_at: dev.last_active_at,
        owner_id: dev.owner_id
      }
    });
  } catch (e) { next(e); }
}

export async function listDevices(req, res, next) {
  try {
    const { type, status, page, limit } = req.query;
    const result = await deviceService.listDevices({
      ownerId: req.user.id,
      type, status, page: Number(page), limit: Number(limit),
      isAdmin: req.user.role === 'admin'
    });
    return res.json({ success: true, ...result });
  } catch (e) { next(e); }
}

export async function updateDevice(req, res, next) {
  try {
    const device = await getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const updated = await deviceService.updateDevice(req.params.id, req.body);
    return res.json({ success: true, device: updated });
  } catch (e) { next(e); }
}

export async function deleteDevice(req, res, next) {
  try {
    const device = await getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    await deviceService.deleteDevice(req.params.id);
    return res.json({ success: true, message: 'Device removed' });
  } catch (e) { next(e); }
}

export async function heartbeat(req, res, next) {
  try {
    const device = await getDeviceById(req.params.id);
    if (!device) return res.status(404).json({ success: false, message: 'Device not found' });
    if (req.user.role !== 'admin' && String(device.owner_id) !== req.user.id)
      return res.status(403).json({ success: false, message: 'Forbidden' });

    const updated = await deviceService.heartbeat(req.params.id, req.body.status || 'active');
    return res.json({
      success: true,
      message: 'Device heartbeat recorded',
      last_active_at: updated.last_active_at
    });
  } catch (e) { next(e); }
}
