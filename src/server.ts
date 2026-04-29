import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./lib/env";
import { connectDB } from "./lib/mongodb";
import { registerSocketHandlers } from "./socket/handlers";

import healthRouter from "./routes/health";
import authRouter   from "./routes/auth";

async function bootstrap() {
  // ── Connect to MongoDB first ─────────────────────────────────────────────
  await connectDB();

  // ── Express app ──────────────────────────────────────────────────────────
  const app = express();

  app.use(helmet());
  app.use(cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  }));
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

  // ── Routes ───────────────────────────────────────────────────────────────
  app.use("/api/health", healthRouter);
  app.use("/api/auth",   authRouter);

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({ ok: false, error: "Not found" });
  });

  // Global error handler
  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error("❌ Unhandled error:", err);
    res.status(500).json({ ok: false, error: "Internal server error" });
  });

  // ── HTTP + Socket.IO server ───────────────────────────────────────────────
  const httpServer = createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST"],
      credentials: true,
    },
    transports: ["websocket", "polling"],
  });

  registerSocketHandlers(io);

  // ── Start ─────────────────────────────────────────────────────────────────
  const port = parseInt(env.PORT, 10);
  httpServer.listen(port, () => {
    console.log(`\n🚕 Taxi Connect API`);
    console.log(`   REST   → http://localhost:${port}/api`);
    console.log(`   Health → http://localhost:${port}/api/health`);
    console.log(`   WS     → ws://localhost:${port}`);
    console.log(`   Env    → ${env.NODE_ENV}\n`);
  });
}

bootstrap().catch((err) => {
  console.error("Fatal startup error:", err);
  process.exit(1);
});
