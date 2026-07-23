import { z } from "zod";

const localOrRemoteUrl = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (value) => value === "" || value.startsWith("/") || /^https?:\/\//i.test(value),
    "URL ảnh phải là đường dẫn local hoặc HTTP(S).",
  );

export const productInputSchema = z
  .object({
    slug: z.string().trim().min(1).max(160).optional(),
    name: z.string().trim().min(1).max(240),
    description: z.string().trim().max(2000).default(""),
    content: z.string().max(100_000).default(""),
    price: z.number().int().min(0),
    comparePrice: z.number().int().min(0).nullable().default(null),
    currency: z.string().trim().min(3).max(3).default("VND"),
    category: z.string().trim().max(160).default(""),
    categorySlug: z.string().trim().max(160).optional(),
    sku: z.string().trim().max(120).default(""),
    imageUrl: localOrRemoteUrl.default(""),
    images: z.array(localOrRemoteUrl).max(20).default([]),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
    sortOrder: z.number().int().default(0),
  })
  .strict();

export const productPatchSchema = productInputSchema.partial().strict();

export const productCategoryInputSchema = z
  .object({
    slug: z.string().trim().min(1).max(160).optional(),
    name: z.string().trim().min(1).max(160),
    description: z.string().trim().max(2000).default(""),
    sortOrder: z.number().int().default(0),
    published: z.boolean().default(true),
  })
  .strict();

export const productCategoryPatchSchema = productCategoryInputSchema.partial().strict();

export const articleInputSchema = z
  .object({
    slug: z.string().trim().min(1).max(160).optional(),
    title: z.string().trim().min(1).max(300),
    excerpt: z.string().trim().max(2000).default(""),
    content: z.string().max(500_000).default(""),
    imageUrl: localOrRemoteUrl.default(""),
    seoTitle: z.string().trim().max(300).default(""),
    seoDescription: z.string().trim().max(500).default(""),
    canonicalUrl: localOrRemoteUrl.default(""),
    ogImageUrl: localOrRemoteUrl.default(""),
    noIndex: z.boolean().default(false),
    published: z.boolean().default(true),
    publishedAt: z.string().datetime({ offset: true }).nullable().default(null),
  })
  .strict();

export const articlePatchSchema = articleInputSchema.partial().strict();

export const jobInputSchema = z
  .object({
    slug: z.string().trim().min(1).max(160).optional(),
    title: z.string().trim().min(1).max(300),
    description: z.string().trim().max(4000).default(""),
    content: z.string().max(200_000).default(""),
    location: z.string().trim().max(240).default(""),
    department: z.string().trim().max(160).default(""),
    employmentType: z.string().trim().max(80).default("full-time"),
    imageUrl: localOrRemoteUrl.default(""),
    published: z.boolean().default(true),
    closesAt: z.string().datetime({ offset: true }).nullable().default(null),
  })
  .strict();

export const jobPatchSchema = jobInputSchema.partial().strict();

export const reservationInputSchema = z
  .object({
    fullName: z.string().trim().min(2).max(160),
    phone: z.string().trim().min(8).max(30),
    branch: z.string().trim().min(2).max(240),
    guestCount: z.number().int().min(1).max(100),
    reservationDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    reservationTime: z.string().regex(/^\d{2}:\d{2}$/),
    note: z.string().trim().max(2000).default(""),
  })
  .strict();

export const reservationStatusValueSchema = z.enum([
  "pending",
  "confirmed",
  "cancelled",
  "completed",
]);

export const reservationStatusSchema = z
  .object({
    status: reservationStatusValueSchema,
  })
  .strict();

export const puppetBookingInputSchema = z
  .object({
    fullName: z.string().trim().min(2).max(160),
    phone: z.string().trim().min(8).max(30),
    branch: z.string().trim().min(2).max(240),
    guestCount: z.number().int().min(1).max(100),
    visitDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .strict();

export const bookingStatusValueSchema = z.enum([
  "pending",
  "confirmed",
  "cancelled",
  "completed",
]);

export const bookingStatusSchema = z
  .object({ status: bookingStatusValueSchema })
  .strict();

export const cartItemInputSchema = z
  .object({
    productSlug: z.string().trim().min(1).max(160),
    quantity: z.number().int().min(1).max(100).default(1),
  })
  .strict();

export const cartItemPatchSchema = z
  .object({ quantity: z.number().int().min(1).max(100) })
  .strict();

export const orderInputSchema = z
  .object({
    fullName: z.string().trim().min(2).max(160),
    phone: z.string().trim().min(8).max(30),
    address: z.string().trim().min(5).max(500),
    note: z.string().trim().max(2000).default(""),
  })
  .strict();

export const orderStatusValueSchema = z.enum([
  "pending",
  "confirmed",
  "preparing",
  "completed",
  "cancelled",
]);

export const orderStatusSchema = z
  .object({ status: orderStatusValueSchema })
  .strict();
