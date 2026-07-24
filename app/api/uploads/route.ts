import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { parsePagination } from "@/src/server/api/query";
import { createMedia, listMedia } from "@/src/server/repositories/media";

export const runtime = "nodejs";

const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"],
]);
const allowedExtensions = new Map([
  [".jpg", "jpg"],
  [".jpeg", "jpg"],
  [".png", "png"],
  [".webp", "webp"],
  [".gif", "gif"],
  [".avif", "avif"],
]);
const maxUploadSize = 8 * 1024 * 1024;

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const pagination = parsePagination(new URL(request.url).searchParams);
    const result = await listMedia(pagination.limit, pagination.offset);
    return Response.json({
      data: result.items,
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total: result.total,
        totalPages: Math.ceil(result.total / pagination.limit),
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  let savedPath: string | undefined;
  try {
    await requireAdmin(request);
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = String(formData.get("altText") ?? "").trim().slice(0, 500);
    if (!(file instanceof File)) throw new ApiError(400, "Thiếu trường file.");
    const nameExtension = path.extname(file.name).toLowerCase();
    const extension = allowedTypes.get(file.type) ?? allowedExtensions.get(nameExtension);
    if (!extension) {
      if (nameExtension === ".heic" || nameExtension === ".heif" || file.type === "image/heic" || file.type === "image/heif") {
        throw new ApiError(
          415,
          "Ảnh định dạng HEIC/HEIF (mặc định của iPhone) chưa được hỗ trợ. Vui lòng đổi sang JPEG/PNG trước khi tải lên (trên iPhone: Cài đặt > Máy ảnh > Định dạng > Tương thích tối đa).",
        );
      }
      throw new ApiError(415, "Chỉ hỗ trợ JPEG, PNG, WebP, GIF hoặc AVIF.");
    }
    if (file.size <= 0 || file.size > maxUploadSize) {
      throw new ApiError(413, "Ảnh phải có dung lượng từ 1 byte đến 8 MB.");
    }

    const now = new Date();
    const relativeDirectory = path.join(
      "uploads",
      String(now.getUTCFullYear()),
      String(now.getUTCMonth() + 1).padStart(2, "0"),
    );
    const uploadDirectory = path.join(process.cwd(), "public", relativeDirectory);
    await mkdir(uploadDirectory, { recursive: true });
    const filename = `${randomUUID()}.${extension}`;
    savedPath = path.join(uploadDirectory, filename);
    await writeFile(savedPath, Buffer.from(await file.arrayBuffer()), { flag: "wx" });
    const url = `/${relativeDirectory.split(path.sep).join("/")}/${filename}`;
    const media = await createMedia({
      filename,
      originalName: path.basename(file.name).slice(0, 255),
      mimeType: file.type,
      size: file.size,
      url,
      altText,
    });
    return Response.json({ data: media }, { status: 201 });
  } catch (error) {
    if (savedPath) await unlink(savedPath).catch(() => undefined);
    return errorResponse(error);
  }
}
