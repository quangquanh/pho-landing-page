import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { getSiteSettings } from "@/src/server/repositories/site";
import { settingsPatchSchema } from "@/src/server/validation/site";

export async function GET() {
  try {
    return Response.json({ data: await getSiteSettings() });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireAdmin(request);
    const input = settingsPatchSchema.parse(await request.json());
    await prisma.$transaction(
      Object.entries(input).map(([key, value]) =>
        prisma.siteSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value, group: "general" },
        }),
      ),
    );
    revalidatePath("/", "layout");
    return Response.json({ data: await getSiteSettings() });
  } catch (error) {
    return errorResponse(error);
  }
}
