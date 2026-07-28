// Bản dịch tiếng Anh cho nội dung lấy từ CSDL (sản phẩm, danh mục, bài viết,
// tuyển dụng, chi nhánh). Áp dụng làm lớp phủ hiển thị cho các route /en/*,
// KHÔNG đổi dữ liệu gốc trong CSDL (vẫn là tiếng Việt, dùng cho các route
// tiếng Việt và làm nguồn dữ liệu chính thức).
import type { Locale } from "./dictionary";

type ProductTranslation = { name: string; description: string };
type CategoryTranslation = { name: string };
type ArticleTranslation = { title: string; excerpt: string; content: string };
type JobTranslation = { title: string; description: string };
type BranchTranslation = { name: string; address: string };

const productTranslations: Record<string, ProductTranslation> = {
  "bun-nuoc-mam-nuoc-tuong": {
    name: "Bún with fish sauce / soy sauce",
    description: "Plain bún served with sweet-and-sour fish sauce or soy sauce.",
  },
  "bun-mam-nem-thit-luoc": {
    name: "Bún with fermented shrimp sauce & boiled pork",
    description: "Bold fermented shrimp sauce bún topped with thin-sliced boiled pork.",
  },
  "bun-mam-nem-tai-chua": {
    name: "Bún with fermented shrimp sauce & pickled pig's ear",
    description: "Fermented shrimp sauce bún with crisp, tangy pickled pig's ear.",
  },
  "bun-mam-nem-thap-cam": {
    name: "Bún with fermented shrimp sauce, combo",
    description: "Fermented shrimp sauce bún loaded with a full combo of toppings.",
  },
  "bun-gio-heo": {
    name: "Bún with pork knuckle",
    description: "Broth-based bún with slow-braised, tender pork knuckle.",
  },
  "bun-xuong": {
    name: "Bún with pork bone broth",
    description: "Bún in a naturally sweet broth simmered from pork bones.",
  },
  "bun-suon-heo": {
    name: "Bún with pork ribs",
    description: "Broth-based bún served with tender pork ribs.",
  },
  "bun-tai": {
    name: "Bún with rare beef",
    description: "Broth-based bún topped with tender rare beef slices.",
  },
  "bun-tai-nam": {
    name: "Bún with rare beef & beef flank",
    description: "Broth-based bún with both rare beef and beef flank.",
  },
  "bun-bap-bo": {
    name: "Bún with beef shank",
    description: "Broth-based bún topped with sliced beef shank.",
  },
  "bun-dac-biet": {
    name: "Bún special",
    description: "Our fully loaded broth-based bún, the house specialty.",
  },
  "bun-tai-bap-hoa": {
    name: "Bún with rare beef & premium beef shank",
    description: "Broth-based bún with rare beef and premium beef shank.",
  },
  "banh-trang-cuon-thit-heo-luoc": {
    name: "Rice paper rolls with boiled pork",
    description: "Fresh herbs and rice paper rolled with boiled pork.",
  },
  "banh-trang-cuon-thit-dam-chua": {
    name: "Rice paper rolls with tangy minced pork",
    description: "Fresh herbs and rice paper rolled with tangy minced pork.",
  },
  "goi-tai-heo": {
    name: "Pig's ear salad",
    description: "Crisp pig's ear tossed in a sweet-and-sour dressing.",
  },
};

const categoryTranslations: Record<string, CategoryTranslation> = {
  "bun-mam": { name: "Fermented Shrimp Sauce Bún" },
  "bun-nuoc-leo": { name: "Broth-based Bún" },
  "banh-trang-cuon-goi": { name: "Rice Paper Rolls & Salads" },
};

const articleTranslations: Record<string, ArticleTranslation> = {
  "khai-truong-bun-que-co-nga-bau-cat-6": {
    title: "GRAND OPENING: BÚN QUÊ CÔ NGA AT BÀU CÁT 6, TÂN BÌNH",
    excerpt:
      "Now open at Lot 006, Bàu Cát 1 Apartments, Bàu Cát 6 street, Tân Bình.",
    content:
      "Bún Quê Cô Nga is committed to \"clean food every day, a safe day every day\" — no additives, no preservatives, open from 06:00 to 19:00 every day.",
  },
  "bi-quyet-chon-gao-lam-bun-ngon": {
    title: "THE SECRET TO CHOOSING RICE FOR GREAT BÚN",
    excerpt: "Not every type of rice produces bún that's white, chewy, and fragrant.",
    content:
      "Aged plain rice, thoroughly cleaned and soaked long enough, is the first step that determines the quality of the noodles at Bún Quê Cô Nga.",
  },
  "banh-trang-cuon-mon-an-kem-khong-the-thieu": {
    title: "RICE PAPER ROLLS — THE ESSENTIAL SIDE DISH",
    excerpt:
      "Fresh herbs, tender boiled pork, and chewy rice paper make a refreshing roll.",
    content:
      "Rice paper rolls with boiled pork or tangy minced pork are a light option, equally good as a side or on their own.",
  },
  "bun-nuoc-leo-to-bun-day-vi": {
    title: "BROTH-BASED BÚN — A BOWL FULL OF FLAVOR TO START YOUR DAY",
    excerpt:
      "A light, naturally sweet bone broth, served with pork knuckle, ribs, or beef shank.",
    content:
      "From the simple bún with pork bone broth to the fully loaded special bowl, guests can pick the portion that suits them.",
  },
  "bun-mam-huong-vi-mien-trung-giua-sai-gon": {
    title: "FERMENTED SHRIMP SAUCE BÚN — A TASTE OF CENTRAL VIETNAM IN SAIGON",
    excerpt:
      "A bold bowl of fermented shrimp sauce bún bringing central Vietnam's flavor to Saigon.",
    content:
      "Bún Quê Cô Nga's fermented shrimp sauce is made to its own recipe, served with boiled pork, pickled pig's ear, or a full combo to taste.",
  },
  "quy-trinh-lam-bun-tuoi-moi-ngay": {
    title: "HOW WE MAKE FRESH BÚN EVERY DAY AT BÚN QUÊ CÔ NGA",
    excerpt:
      "From plain rice grains to white, chewy noodles — every batch is made fresh each morning.",
    content:
      "Our bún is made fresh daily through selecting the rice, milling, kneading, shaping, and boiling — keeping its natural aroma and just the right chew.",
  },
};

const jobTranslations: Record<string, JobTranslation> = {
  "ke-toan-quan-2": {
    title: "[DISTRICT 2] BÚN QUÊ CÔ NGA HIRING ACCOUNTANT",
    description:
      "Experience in manufacturing or restaurants; able to cost products and manage documentation.",
  },
  "content-team-leader": {
    title: "HIRING CONTENT TEAM LEADER",
    description:
      "Plan content across media channels and coordinate production of brand materials.",
  },
  "nhan-vien-bao-tri": {
    title: "[NO LONGER HIRING] — MAINTENANCE STAFF",
    description:
      "Handle technical issues, warranty work, and maintenance across the restaurant chain.",
  },
  "media-executive": {
    title: "BÚN QUÊ CÔ NGA IS HIRING — MEDIA EXECUTIVE",
    description:
      "Responsible for producing food photography and content for the restaurant chain's activities.",
  },
  "graphic-designer": {
    title: "CÔ NGA IS HIRING A GRAPHIC DESIGNER — APPLY NOW",
    description: "Plan and design brand identity materials for Cô Nga's house.",
  },
  "phuc-vu-da-nang": {
    title: "CÔ NGA IS LOOKING FOR TEAM MEMBERS — MULTI-TASK SERVER",
    description:
      "Looking for teammates for general service roles across Bún Quê Cô Nga branches.",
  },
  "bep-trung-tam-phu-bep": {
    title: "CÔ NGA IS LOOKING FOR TEAM MEMBERS — CENTRAL KITCHEN & KITCHEN ASSISTANT",
    description: "Looking for teammates for the central kitchen and kitchen assistant roles.",
  },
  "gia-dinh-dau-homemade-tim-nguoi-nha": {
    title: "THE BÚN QUÊ CÔ NGA FAMILY IS HIRING",
    description:
      "We're looking for colleagues who share a passion for Vietnamese food culture.",
  },
};

const branchTranslations: Record<string, BranchTranslation> = {
  "bau-cat-6": {
    name: "BÚN QUÊ CÔ NGA - BÀU CÁT 6",
    address: "Lot 006, Bàu Cát 1 Apartments, Bàu Cát 6 street, Tân Bình Ward, Ho Chi Minh City",
  },
};

function pick<T extends Record<string, unknown>, O extends Record<string, unknown>>(
  locale: Locale,
  slug: string,
  table: Record<string, O>,
  base: T,
): T {
  if (locale === "vi") return base;
  const translation = table[slug];
  return translation ? { ...base, ...translation } : base;
}

export function translateProduct<T extends { slug: string; name: string; description?: string }>(
  product: T,
  locale: Locale,
): T {
  return pick(locale, product.slug, productTranslations, product);
}

export function translateCategory<T extends { slug: string; name: string }>(
  category: T,
  locale: Locale,
): T {
  return pick(locale, category.slug, categoryTranslations, category);
}

export function translateArticle<
  T extends { slug: string; title: string; excerpt: string },
>(article: T, locale: Locale): T {
  return pick(locale, article.slug, articleTranslations, article);
}

export function translateJob<T extends { slug: string; title: string; description: string }>(
  job: T,
  locale: Locale,
): T {
  return pick(locale, job.slug, jobTranslations, job);
}

export function translateBranch<T extends { slug: string; name: string; address: string }>(
  branch: T,
  locale: Locale,
): T {
  return pick(locale, branch.slug, branchTranslations, branch);
}
