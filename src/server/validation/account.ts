import { z } from "zod";

const email = z.string().trim().toLowerCase().email().max(254);
const password = z.string().min(8).max(128);
const phone = z
  .string()
  .trim()
  .max(30)
  .refine((value) => value === "" || value.length >= 8, "Số điện thoại không hợp lệ.");

export const registerSchema = z
  .object({
    email,
    password,
    fullName: z.string().trim().min(2).max(160),
    phone: phone.default(""),
  })
  .strict();

export const loginSchema = z
  .object({
    email,
    password: z.string().min(1).max(128),
  })
  .strict();

export const forgotPasswordSchema = z.object({ email }).strict();

export const resetPasswordSchema = z
  .object({
    token: z.string().min(20).max(200),
    password,
  })
  .strict();

export const profileSchema = z
  .object({
    fullName: z.string().trim().min(2).max(160),
    phone,
  })
  .strict();
