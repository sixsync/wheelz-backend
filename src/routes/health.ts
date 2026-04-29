import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = dbState === 1 ? "connected" : "disconnected";

  res.status(dbState === 1 ? 200 : 503).json({
    ok: dbState === 1,
    data: {
      status: "ok",
      db: dbStatus,
      ts: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
    },
  });
});

export default router;
