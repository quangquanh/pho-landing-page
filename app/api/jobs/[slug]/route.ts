import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { slugify } from "@/src/server/api/query";
import { deleteJob, getJob, updateJob } from "@/src/server/repositories/jobs";
import { jobPatchSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  try {
    const { slug } = await params;
    const job = await getJob(slug);
    const includeUnpublished = new URL(request.url).searchParams.get("includeUnpublished") === "true";
    if (includeUnpublished) await requireAdmin(request);
    if (!job || (!job.published && !includeUnpublished)) {
      throw new ApiError(404, "Không tìm thấy tin tuyển dụng.");
    }
    return Response.json({ data: job });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    const input = jobPatchSchema.parse(await request.json());
    const patch = input.slug ? { ...input, slug: slugify(input.slug) } : input;
    const job = await updateJob(slug, patch);
    if (!job) throw new ApiError(404, "Không tìm thấy tin tuyển dụng.");
    revalidatePath("/tuyen-dung");
    revalidatePath(`/tuyen-dung/${slug}`);
    return Response.json({ data: job });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    if (!(await deleteJob(slug))) throw new ApiError(404, "Không tìm thấy tin tuyển dụng.");
    revalidatePath("/tuyen-dung");
    revalidatePath(`/tuyen-dung/${slug}`);
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
