import { Server, Socket } from "socket.io";
import { jwtVerify } from "jose";
import { env } from "../lib/env";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export function registerSocketHandlers(io: Server): void {
  // Authenticate every socket connection via JWT in handshake
  io.use(async (socket: Socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) {
      next(new Error("No token"));
      return;
    }
    try {
      const { payload } = await jwtVerify(token, secret);
      // Attach user info to socket data for use in handlers
      socket.data.userId = payload.userId as string;
      socket.data.role   = payload.role as string;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket: Socket) => {
    const { userId, role } = socket.data as { userId: string; role: string };
    console.log(`🔌 Socket connected: ${userId} (${role})`);

    // Join a personal room so we can target this user directly
    void socket.join(`user:${userId}`);

    // ── Trip room ─────────────────────────────────────────────────────────────
    // Client emits "join:trip" with { tripId } to subscribe to trip events
    socket.on("join:trip", ({ tripId }: { tripId: string }) => {
      void socket.join(`trip:${tripId}`);
      console.log(`  ↳ ${userId} joined trip room: ${tripId}`);
    });

    socket.on("leave:trip", ({ tripId }: { tripId: string }) => {
      void socket.leave(`trip:${tripId}`);
    });

    // ── Placeholders — filled in Steps 3-6 ───────────────────────────────────
    // socket.on("driver:location", ...)   — Step 6
    // socket.on("chat:message", ...)      — Step 5
    // socket.on("fare:propose", ...)      — Step 5
    // socket.on("fare:accept", ...)       — Step 5

    socket.on("disconnect", () => {
      console.log(`🔌 Socket disconnected: ${userId}`);
    });
  });
}
