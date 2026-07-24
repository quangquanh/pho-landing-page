import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { parseBoolean, slugify } from "@/src/server/api/query";
import {
  createProductCategory,
  listProductCategories,
} from "@/src/server/repositories/product-categories";
import { productCategoryInputSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const includeUnpublished =
      parseBoolean(new URL(request.url).searchParams.get("includeUnpublished")) ?? false;
    if (includeUnpublished) await requireAdmin(request);
    const categories = await listProductCategories({
      published: includeUnpublished ? undefined : true,
    });
    return Response.json({ data: categories });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const input = productCategoryInputSchema.parse(await request.json());
    const slug = slugify(input.slug || input.name);
    if (!slug) throw new ApiError(400, "Không thể tạo slug từ tên danh mục.");
    const category = await createProductCategory({ ...input, slug });
    revalidatePath("/menu");
    return Response.json({ data: category }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
