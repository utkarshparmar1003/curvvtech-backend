import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'inactive' },
  last_active_at: { type: Date, default: null },
  owner_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

deviceSchema.index({ owner_id: 1, type: 1, status: 1 });

export const Device = mongoose.model('Device', deviceSchema);
