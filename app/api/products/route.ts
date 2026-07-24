import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { parseBoolean, parsePagination, slugify } from "@/src/server/api/query";
import { createProduct, listProducts } from "@/src/server/repositories/products";
import { productInputSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const pagination = parsePagination(url.searchParams);
    const includeUnpublished = parseBoolean(url.searchParams.get("includeUnpublished")) ?? false;
    if (includeUnpublished) await requireAdmin(request);
    const result = await listProducts({
      ...pagination,
      query: url.searchParams.get("q")?.trim() || undefined,
      categorySlug: url.searchParams.get("category")?.trim() || undefined,
      featured: parseBoolean(url.searchParams.get("featured")),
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
    const input = productInputSchema.parse(await request.json());
    const slug = slugify(input.slug || input.name);
    if (!slug) throw new ApiError(400, "Không thể tạo slug từ tên sản phẩm.");
    const product = await createProduct({ ...input, slug });
    revalidatePath("/menu");
    revalidatePath("/");
    return Response.json({ data: product }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
