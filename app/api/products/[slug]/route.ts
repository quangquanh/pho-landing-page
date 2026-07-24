import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { slugify } from "@/src/server/api/query";
import {
  deleteProduct,
  getProduct,
  updateProduct,
} from "@/src/server/repositories/products";
import { productPatchSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  try {
    const { slug } = await params;
    const product = await getProduct(slug);
    const includeUnpublished = new URL(request.url).searchParams.get("includeUnpublished") === "true";
    if (includeUnpublished) await requireAdmin(request);
    if (!product || (!product.published && !includeUnpublished)) {
      throw new ApiError(404, "Không tìm thấy sản phẩm.");
    }
    return Response.json({ data: product });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    const input = productPatchSchema.parse(await request.json());
    const patch = input.slug ? { ...input, slug: slugify(input.slug) } : input;
    const product = await updateProduct(slug, patch);
    if (!product) throw new ApiError(404, "Không tìm thấy sản phẩm.");
    revalidatePath("/menu");
    revalidatePath("/");
    revalidatePath(`/san-pham/${slug}`);
    return Response.json({ data: product });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    if (!(await deleteProduct(slug))) throw new ApiError(404, "Không tìm thấy sản phẩm.");
    revalidatePath("/menu");
    revalidatePath("/");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
