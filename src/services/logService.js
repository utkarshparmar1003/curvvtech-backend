import { Log } from '../models/Log.js';

export async function createLog({ deviceId, ownerId, event, value }) {
  const log = await Log.create({ device_id: deviceId, owner_id: ownerId, event, value });
  return log.toObject();
}

export async function listLogs({ deviceId, limit=10 }) {
  const logs = await Log.find({ device_id: deviceId })
    .sort({ timestamp: -1 })
    .limit(limit)
    .lean();
  return logs;
}

export async function aggregateUsage({ deviceId, range='24h' }) {
  // Parse range like "24h" or "7d"
  const match = /^([0-9]+)([hd])$/.exec(range) || [null, '24', 'h'];
  const amount = parseInt(match[1] || '24', 10);
  const unit = match[2] || 'h';
  const ms = unit === 'h' ? amount * 3600 * 1000 : amount * 24 * 3600 * 1000;
  const since = new Date(Date.now() - ms);

  const pipeline = [
    { $match: { device_id: Log.db.castObjectId(deviceId), timestamp: { $gte: since }, event: 'units_consumed' } },
    { $group: { _id: null, total: { $sum: { $ifNull: ['$value', 0] } } } }
  ];

  const res = await Log.aggregate(pipeline);
  const total = res.length ? res[0].total : 0;
  return { total, since };
}
