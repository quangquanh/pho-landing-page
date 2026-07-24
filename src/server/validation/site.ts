import { z } from "zod";

export const branchInputSchema = z
  .object({
    slug: z.string().trim().min(1).max(160),
    name: z.string().trim().min(2).max(240),
    address: z.string().trim().min(5).max(500),
    phone: z.string().trim().max(30).default(""),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    mapZoom: z.number().int().min(1).max(21).default(16),
    published: z.boolean().default(true),
    sortOrder: z.number().int().default(0),
    capacity: z.number().int().min(1).max(1000).default(60),
    slotMinutes: z.number().int().min(15).max(180).default(30),
    openingTime: z.string().regex(/^\d{2}:\d{2}$/).default("10:00"),
    closingTime: z.string().regex(/^\d{2}:\d{2}$/).default("22:00"),
  })
  .strict();

export const branchPatchSchema = branchInputSchema.partial().strict();

export const navigationInputSchema = z
  .object({
    label: z.string().trim().min(1).max(160),
    href: z.string().trim().min(1).max(1000),
    placement: z.enum(["primary", "footer"]).default("primary"),
    sortOrder: z.number().int().default(0),
    newTab: z.boolean().default(false),
    published: z.boolean().default(true),
  })
  .strict();

export const navigationPatchSchema = navigationInputSchema.partial().strict();

export const settingsPatchSchema = z
  .record(z.string().min(1).max(160), z.string().max(5000))
  .refine((value) => Object.keys(value).length > 0, "Không có cấu hình để cập nhật.");
