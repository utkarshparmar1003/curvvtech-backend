import { Device } from '../models/Device.js';

export async function createDevice({ ownerId, name, type, status }) {
  const device = await Device.create({
    name, type, status: status || 'inactive', owner_id: ownerId, last_active_at: null
  });
  return device.toObject();
}

export async function listDevices({ ownerId, type, status, page=1, limit=20, isAdmin=false }) {
  const query = {};
  if (!isAdmin) query.owner_id = ownerId;
  if (type) query.type = type;
  if (status) query.status = status;
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Device.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Device.countDocuments(query)
  ]);
  return { items, total, page, limit };
}

export async function getDeviceById(id) {
  return Device.findById(id);
}

export async function updateDevice(id, updates) {
  const device = await Device.findByIdAndUpdate(id, updates, { new: true });
  return device;
}

export async function deleteDevice(id) {
  await Device.findByIdAndDelete(id);
  return true;
}

export async function heartbeat(id, status='active') {
  const device = await Device.findByIdAndUpdate(
    id,
    { last_active_at: new Date(), status },
    { new: true }
  );
  return device;
}
