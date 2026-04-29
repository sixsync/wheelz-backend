import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  PORT:              z.string().default("4000"),
  NODE_ENV:          z.enum(["development", "production", "test"]).default("development"),
  MONGODB_URI:       z.string().url(),
  JWT_SECRET:        z.string().min(32),
  JWT_EXPIRES_IN:    z.string().default("7d"),
  CORS_ORIGIN:       z.string().default("http://localhost:3000"),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY:    z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  TWILIO_ACCOUNT_SID:    z.string().optional(),
  TWILIO_AUTH_TOKEN:     z.string().optional(),
  TWILIO_PHONE_NUMBER:   z.string().optional(),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("❌ Invalid environment variables:");
  console.error(result.error.format());
  process.exit(1);
}

export const env = result.data;
