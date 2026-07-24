import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { slugify } from "@/src/server/api/query";
import {
  deleteArticle,
  getArticle,
  updateArticle,
} from "@/src/server/repositories/articles";
import { articlePatchSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  try {
    const { slug } = await params;
    const article = await getArticle(slug);
    const includeUnpublished = new URL(request.url).searchParams.get("includeUnpublished") === "true";
    if (includeUnpublished) await requireAdmin(request);
    if (!article || (!article.published && !includeUnpublished)) {
      throw new ApiError(404, "Không tìm thấy bài viết.");
    }
    return Response.json({ data: article });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    const input = articlePatchSchema.parse(await request.json());
    const patch = input.slug ? { ...input, slug: slugify(input.slug) } : input;
    const article = await updateArticle(slug, patch);
    if (!article) throw new ApiError(404, "Không tìm thấy bài viết.");
    revalidatePath("/tin-tuc");
    revalidatePath("/");
    revalidatePath(`/${slug}`);
    return Response.json({ data: article });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    if (!(await deleteArticle(slug))) throw new ApiError(404, "Không tìm thấy bài viết.");
    revalidatePath("/tin-tuc");
    revalidatePath("/");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
