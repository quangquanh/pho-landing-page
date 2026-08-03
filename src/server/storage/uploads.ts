import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Nơi lưu ảnh upload có hai chế độ:
 *
 * - "blob": đẩy lên Vercel Blob. Bắt buộc dùng khi chạy trên Vercel vì
 *   filesystem của serverless function là read-only (chỉ /tmp ghi được, mà
 *   /tmp lại bị xoá sau mỗi invocation nên ảnh không tồn tại lâu).
 * - "local": ghi vào public/uploads như trước, tiện cho môi trường dev.
 *
 * Chọn theo env: có BLOB_READ_WRITE_TOKEN thì dùng "blob", không thì "local".
 */
export type UploadStorageMode = "blob" | "local";

export type StoredUpload = {
  url: string;
  /** Chỉ có ở chế độ local: đường dẫn tuyệt đối để dọn khi rollback. */
  localPath?: string;
};

function has(value: string | undefined) {
  return typeof value === "string" && value.trim() !== "";
}

export function uploadStorageMode(): UploadStorageMode {
  return has(process.env.BLOB_READ_WRITE_TOKEN) ? "blob" : "local";
}

/** uploads/YYYY/MM — giữ nguyên cách phân thư mục theo tháng như bản cũ. */
function relativeDirectory(now: Date) {
  return path.posix.join(
    "uploads",
    String(now.getUTCFullYear()),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
  );
}

export async function storeUpload(
  file: File,
  extension: string,
): Promise<StoredUpload> {
  const filename = `${randomUUID()}.${extension}`;
  const directory = relativeDirectory(new Date());
  const key = `${directory}/${filename}`;
  const body = Buffer.from(await file.arrayBuffer());

  if (uploadStorageMode() === "blob") {
    const { put } = await import("@vercel/blob");
    // addRandomSuffix: false vì tên file đã là UUID, giữ URL khớp filename.
    const blob = await put(key, body, {
      access: "public",
      contentType: file.type || undefined,
      addRandomSuffix: false,
    });
    return { url: blob.url };
  }

  const uploadDirectory = path.join(process.cwd(), "public", directory);
  await mkdir(uploadDirectory, { recursive: true });
  const localPath = path.join(uploadDirectory, filename);
  await writeFile(localPath, body, { flag: "wx" });
  return { url: `/${key}`, localPath };
}

/** Dọn file vừa ghi khi các bước sau đó thất bại. */
export async function removeStoredUpload(stored: StoredUpload) {
  if (stored.localPath) {
    await unlink(stored.localPath).catch(() => undefined);
    return;
  }
  if (uploadStorageMode() === "blob") {
    const { del } = await import("@vercel/blob");
    await del(stored.url).catch(() => undefined);
  }
}

export function filenameFromUrl(url: string) {
  const withoutQuery = url.split("?")[0] ?? url;
  return withoutQuery.split("/").pop() ?? withoutQuery;
}
