import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { parseBoolean, parsePagination, slugify } from "@/src/server/api/query";
import { createJob, listJobs } from "@/src/server/repositories/jobs";
import { jobInputSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const pagination = parsePagination(url.searchParams);
    const includeUnpublished = parseBoolean(url.searchParams.get("includeUnpublished")) ?? false;
    if (includeUnpublished) await requireAdmin(request);
    const result = await listJobs({
      ...pagination,
      query: url.searchParams.get("q")?.trim() || undefined,
      published: includeUnpublished ? undefined : true,
    });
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
  try {
    await requireAdmin(request);
    const input = jobInputSchema.parse(await request.json());
    const slug = slugify(input.slug || input.title);
    if (!slug) throw new ApiError(400, "Không thể tạo slug từ tiêu đề tuyển dụng.");
    const job = await createJob({ ...input, slug });
    revalidatePath("/tuyen-dung");
    return Response.json({ data: job }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
