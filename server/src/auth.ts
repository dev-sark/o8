import jwt from "jsonwebtoken";
import { timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";

function secret(): string {
  return process.env.JWT_SECRET || "dev-insecure-secret-change-me";
}

/** Admin features require a configured owner password. */
export function adminEnabled(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

/** Constant-time comparison against the configured owner password. */
export function passwordMatches(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected || typeof input !== "string") return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/** Issue a 7-day owner session token. */
export function signToken(): string {
  return jwt.sign({ role: "owner" }, secret(), { expiresIn: "7d" });
}

/** Express middleware: require a valid owner token in the Authorization header. */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  try {
    jwt.verify(token, secret());
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
}
