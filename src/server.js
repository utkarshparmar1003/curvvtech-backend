import { config } from "./config.js";
import { connectDB } from "./db.js";
import app from "./app.js";
import { startAutoDeactivateJob } from "./jobs/deviceAutoDeactivate.js";

const start = async () => {
  try {
    await connectDB();
    app.listen(config.port, () => {
      console.log(`API listening on http://localhost:${config.port}`);
    });
    startAutoDeactivateJob();
  } catch (e) {
    console.error("Failed to start server:", e);
    process.exit(1);
  }
};

start();
