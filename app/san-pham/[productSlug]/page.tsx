import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail, productImages } from "@/components/backend-detail";
import SitePage from "@/components/site/site-page";
import {
  getProduct,
  listRelatedProducts,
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
  if (!product?.published) return {};
  const canonicalUrl = `/san-pham/${product.slug}/`;

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      url: canonicalUrl,
      images: product.imageUrl ? [{ url: product.imageUrl, alt: product.name }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  const product = await getProduct(productSlug);
  if (!product?.published) notFound();
  const relatedProducts = await listRelatedProducts({
    productId: product.id,
    categoryId: product.categoryId,
    category: product.category,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku || undefined,
    image: productImages(product),
    category: product.category || undefined,
    offers: {
      "@type": "Offer",
      url: `/san-pham/${product.slug}/`,
      priceCurrency: product.currency,
      price: product.price,
      availability:
        product.trackInventory && product.stock <= 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: "/" },
      { "@type": "ListItem", position: 2, name: "Menu", item: "/menu/" },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `/san-pham/${product.slug}/`,
      },
    ],
  };

  return (
    <SitePage bodyClass="single-product wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce woocommerce-page woocommerce-js woocommerce-active">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetail product={product} relatedProducts={relatedProducts} />
    </SitePage>
  );
}
