import { unlink } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { deleteMedia, getMedia } from "@/src/server/repositories/media";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = Number((await params).id);
    if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(400, "ID không hợp lệ.");
    const media = await getMedia(id);
    if (!media) throw new ApiError(404, "Không tìm thấy ảnh.");
    if (!(await deleteMedia(id))) throw new ApiError(404, "Không tìm thấy ảnh.");

    if (media.url.startsWith("/uploads/")) {
      const uploadsRoot = path.resolve(process.cwd(), "public/uploads");
      const filePath = path.resolve(process.cwd(), "public", `.${media.url}`);
      if (filePath.startsWith(`${uploadsRoot}${path.sep}`)) {
        await unlink(filePath).catch((error: NodeJS.ErrnoException) => {
          if (error.code !== "ENOENT") throw error;
        });
      }
    } else if (/^https?:\/\//.test(media.url)) {
      // Ảnh nằm trên Vercel Blob: xoá luôn để không để lại rác trên store.
      // Bản ghi DB đã xoá ở trên nên lỗi ở đây không nên làm hỏng request.
      const { del } = await import("@vercel/blob");
      await del(media.url).catch(() => undefined);
    }

    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
