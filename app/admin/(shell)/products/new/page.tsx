import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/product-editor";

export const metadata: Metadata = {
  title: "Tạo sản phẩm | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function NewProductPage() {
  return <ProductEditor />;
}
