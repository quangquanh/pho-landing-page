import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { slugify } from "@/src/server/api/query";
import {
  deleteProductCategory,
  getProductCategory,
  updateProductCategory,
} from "@/src/server/repositories/product-categories";
import { productCategoryPatchSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  try {
    const { slug } = await params;
    const category = await getProductCategory(slug);
    const includeUnpublished =
      new URL(request.url).searchParams.get("includeUnpublished") === "true";
    if (includeUnpublished) await requireAdmin(request);
    if (!category || (!category.published && !includeUnpublished)) {
      throw new ApiError(404, "Không tìm thấy danh mục món.");
    }
    return Response.json({ data: category });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    const input = productCategoryPatchSchema.parse(await request.json());
    const patch = input.slug ? { ...input, slug: slugify(input.slug) } : input;
    const category = await updateProductCategory(slug, patch);
    if (!category) throw new ApiError(404, "Không tìm thấy danh mục món.");
    revalidatePath("/menu");
    return Response.json({ data: category });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    if (!(await deleteProductCategory(slug))) {
      throw new ApiError(404, "Không tìm thấy danh mục món.");
    }
    revalidatePath("/menu");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
