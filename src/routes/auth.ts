import { Router } from "express";

const router = Router();

// POST /api/auth/signup  — Step 2
router.post("/signup", (_req, res) => {
  res.json({ ok: true, data: { message: "Auth coming in Step 2" } });
});

// POST /api/auth/signin  — Step 2
router.post("/signin", (_req, res) => {
  res.json({ ok: true, data: { message: "Auth coming in Step 2" } });
});

// GET /api/auth/me  — Step 2
router.get("/me", (_req, res) => {
  res.json({ ok: true, data: { message: "Auth coming in Step 2" } });
});

export default router;
