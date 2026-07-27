import type { Metadata } from "next";
import { ProductsListClient } from "@/components/admin/products-list-client";

export const metadata: Metadata = {
  title: "Sản phẩm | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminProductsPage() {
  return <ProductsListClient />;
}
