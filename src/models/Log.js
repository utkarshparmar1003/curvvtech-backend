import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  device_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true, index: true },
  owner_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  event: { type: String, required: true },
  value: { type: Number, default: null },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

logSchema.index({ device_id: 1, timestamp: -1 });

export const Log = mongoose.model('Log', logSchema);
