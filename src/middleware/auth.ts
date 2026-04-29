import { Request, Response, NextFunction } from "express";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { env } from "../lib/env";

export interface AuthPayload extends JWTPayload {
  userId: string;
  role:   string;
  phone:  string;
}

// Extend Express Request to carry the decoded token
declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

const secret = new TextEncoder().encode(env.JWT_SECRET);

/** Sign a JWT for a user */
export async function signToken(payload: Omit<AuthPayload, keyof JWTPayload>): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(env.JWT_EXPIRES_IN)
    .sign(secret);
}

/** Express middleware — attaches req.user or returns 401 */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token  = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    res.status(401).json({ ok: false, error: "No token provided" });
    return;
  }

  try {
    const { payload } = await jwtVerify(token, secret);
    req.user = payload as AuthPayload;
    next();
  } catch {
    res.status(401).json({ ok: false, error: "Invalid or expired token" });
  }
}

/** Middleware that allows requests through even without a token (optional auth) */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token  = header?.startsWith("Bearer ") ? header.slice(7) : null;
  if (token) {
    try {
      const { payload } = await jwtVerify(token, secret);
      req.user = payload as AuthPayload;
    } catch {
      // silently ignore invalid token for optional routes
    }
  }
  next();
}
