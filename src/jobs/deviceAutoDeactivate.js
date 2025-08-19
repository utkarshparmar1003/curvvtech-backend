import cron from 'node-cron';
import { Device } from '../models/Device.js';

export function startAutoDeactivateJob() {
  // Every 15 minutes
  cron.schedule('*/15 * * * *', async () => {
    const threshold = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const res = await Device.updateMany(
        { last_active_at: { $lt: threshold }, status: { $ne: 'inactive' } },
        { $set: { status: 'inactive' } }
      );
      if (res.modifiedCount) {
        console.log(`[AutoDeactivate] Deactivated ${res.modifiedCount} devices (inactive > 24h)`);
      }
    } catch (e) {
      console.error('[AutoDeactivate] Error:', e.message);
    }
  });
}
