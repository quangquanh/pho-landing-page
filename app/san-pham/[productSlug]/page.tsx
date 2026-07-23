import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/backend-detail";
import SitePage from "@/components/site/site-page";
import { productComponents } from "@/src/generated/content";
import {
  isProductSlug,
  productDetails,
} from "@/src/lib/detail-repository";
import {
  getProduct,
  listProducts,
} from "@/src/server/repositories/products";

export async function generateStaticParams() {
  const { items } = await listProducts({ limit: 100, offset: 0, published: true });
  return items.map(({ slug: productSlug }) => ({ productSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}): Promise<Metadata> {
  const { productSlug } = await params;
  const product = await getProduct(productSlug);
  return product?.published
    ? { title: product.name, description: product.description }
    : {};
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  const product = await getProduct(productSlug);
  if (!product?.published) notFound();
  const isSnapshotProduct = isProductSlug(productSlug);
  const bodyClass = isSnapshotProduct
    ? productDetails[productSlug].bodyClass
    : "single-product wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce woocommerce-page woocommerce-js woocommerce-active";

  return (
    <SitePage bodyClass={bodyClass}>
      {isSnapshotProduct ? (() => {
        const Content = productComponents[productSlug];
        return <Content />;
      })() : <ProductDetail product={product} />}
    </SitePage>
  );
}
