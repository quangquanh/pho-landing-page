/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type {
  Article,
  JobPosting,
  Product,
  ProductCategory,
} from "@/src/generated/prisma/client";
import { sanitizeRichHtml } from "@/src/server/content/sanitize-rich-html";
import { ProductGallery } from "@/components/commerce/product-gallery";

function textParagraphs(content: string, fallback: string) {
  return (content || fallback)
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>);
}

export function ArticleDetail({ article }: { article: Article }) {
  const date = article.publishedAt ?? article.createdAt;
  const richContent = sanitizeRichHtml(article.content);

  return (
    <>
      <div className="space-top" />
      <div className="single_content clone-detail">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-8">
              <article className="border_gray">
                <div className="border_line" />
                <div className="wrap_title">
                  <div className="time_box">
                    {String(date.getDate()).padStart(2, "0")} <span>Tháng</span>{" "}
                    {String(date.getMonth() + 1).padStart(2, "0")}
                  </div>
                  <div className="title_red">
                    <span>Tin tức</span>
                    <h1>{article.title}</h1>
                  </div>
                </div>
                <div className="content_post">
                  {!richContent && article.imageUrl && (
                    <p>
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="img-fluid zoom"
                      />
                    </p>
                  )}
                  {richContent ? (
                    <div
                      className="article_rich_content"
                      dangerouslySetInnerHTML={{ __html: richContent }}
                    />
                  ) : (
                    textParagraphs(article.excerpt, "")
                  )}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

type ProductWithCategory = Product & {
  categoryRecord: ProductCategory | null;
};

export function productImages(product: Product) {
  const gallery = Array.isArray(product.images)
    ? product.images.filter(
        (image): image is string => typeof image === "string" && image.length > 0,
      )
    : [];
  return [...new Set([product.imageUrl, ...gallery].filter(Boolean))];
}

function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="related products product-related-section">
      <h2>
        <span>Cũng có thể</span> Bạn cũng thích
      </h2>
      <div className="row">
        {products.map((item) => {
          const inStock = !item.trackInventory || item.stock > 0;
          return (
            <div className="col-sm-4" key={item.id}>
              <article className="wrap_product product-related-card">
                <figure className="mark_img">
                  <Link href={`/san-pham/${item.slug}/`}>
                    <img
                      src={item.imageUrl}
                      className="img-fluid zoom wp-post-image"
                      alt={item.name}
                    />
                  </Link>
                </figure>
                <div className="meta_product">
                  <div className="price_product">
                    Giá
                    <div>{new Intl.NumberFormat("vi-VN").format(item.price)}</div>
                    VNĐ
                  </div>
                  <Link href={`/san-pham/${item.slug}/`}>
                    <span className="title_red">{item.name}</span>
                  </Link>
                  <div>*****</div>
                  <p>{item.description}</p>
                  <form className="cart">
                    <div className="quantity">
                      <label className="screen-reader-text" htmlFor={`related_quantity_${item.id}`}>
                        Số lượng {item.name}
                      </label>
                      <input
                        id={`related_quantity_${item.id}`}
                        type="number"
                        className="input-text qty text"
                        defaultValue="1"
                        min="1"
                        max={item.trackInventory ? item.stock : undefined}
                        name="quantity"
                        inputMode="numeric"
                        disabled={!inStock}
                      />
                    </div>
                    <button
                      type="submit"
                      className="single_add_to_cart_button button alt"
                      data-product-id={item.id}
                      data-product-slug={item.slug}
                      disabled={!inStock}
                    >
                      {inStock ? "Đặt món ngay" : "Tạm hết món"}
                    </button>
                  </form>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ProductDetail({
  product,
  relatedProducts = [],
}: {
  product: ProductWithCategory;
  relatedProducts?: Product[];
}) {
  const inStock = !product.trackInventory || product.stock > 0;
  const categorySlug = product.categoryRecord?.slug;
  const categoryName =
    product.categoryRecord?.name || product.category || "Món ngon nhà Đậu";

  return (
    <div className="page_cate_shop">
      <div className="container">
        <main id="main" className="site-main">
          <article className="product type-product status-publish instock product-type-simple">
            <div className="row">
              <div className="col-sm-6">
                <ProductGallery
                  images={productImages(product)}
                  productName={product.name}
                />
              </div>
              <div className="summary entry-summary col-sm-6">
                <h1 className="product_title entry-title">{product.name}</h1>
                <div>*****</div>
                {textParagraphs(product.content, product.description)}
                <div>*****</div>
                <p className="price">
                  {product.comparePrice && product.comparePrice > product.price ? (
                    <del>
                      {new Intl.NumberFormat("vi-VN").format(product.comparePrice)} ₫
                    </del>
                  ) : null}{" "}
                  <span className="woocommerce-Price-amount amount">
                    {new Intl.NumberFormat("vi-VN").format(product.price)}{" "}
                    <span className="woocommerce-Price-currencySymbol">₫</span>
                  </span>
                </p>
                <form className="cart">
                  <div className="quantity">
                    <label className="screen-reader-text" htmlFor={`quantity_${product.id}`}>
                      Số lượng
                    </label>
                    <input
                      id={`quantity_${product.id}`}
                      type="number"
                      className="input-text qty text"
                      defaultValue="1"
                      min="1"
                      max={product.trackInventory ? product.stock : undefined}
                      name="quantity"
                      inputMode="numeric"
                      disabled={!inStock}
                    />
                  </div>
                  <button
                    type="submit"
                    className="single_add_to_cart_button button alt"
                    data-product-id={product.id}
                    data-product-slug={product.slug}
                    disabled={!inStock}
                  >
                    {inStock ? "Đặt món ngay" : "Tạm hết món"}
                  </button>
                </form>
                <p className={`product-stock-state ${inStock ? "is-in-stock" : "is-out-of-stock"}`}>
                  {inStock
                    ? product.trackInventory
                      ? `Còn ${product.stock} phần`
                      : "Đang phục vụ"
                    : "Món hiện đang tạm hết"}
                </p>
                <div className="product_meta">
                  <span className="posted_in">
                    Danh mục:{" "}
                    <Link
                      href={
                        categorySlug
                          ? `/menu?category=${encodeURIComponent(categorySlug)}`
                          : "/menu"
                      }
                    >
                      {categoryName}
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </article>
          <RelatedProducts products={relatedProducts} />
        </main>
      </div>
    </div>
  );
}

export function JobDetail({ job }: { job: JobPosting }) {
  const richContent = sanitizeRichHtml(job.content);
  return (
    <>
      <div className="space-top" />
      <div className="single_content clone-detail">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-sm-8">
              <article className="border_gray">
                <div className="border_line" />
                <div className="wrap_title">
                  <div className="title_red">
                    <span>Tuyển dụng</span>
                    <h1>{job.title}</h1>
                  </div>
                </div>
                <div className="content_post">
                  {job.imageUrl && (
                    <p>
                      <img src={job.imageUrl} alt={job.title} className="img-fluid" />
                    </p>
                  )}
                  {job.location && <p><strong>Địa điểm:</strong> {job.location}</p>}
                  {job.department && <p><strong>Bộ phận:</strong> {job.department}</p>}
                  {richContent ? (
                    <div
                      className="article_rich_content"
                      dangerouslySetInnerHTML={{ __html: richContent }}
                    />
                  ) : (
                    textParagraphs(job.description, "")
                  )}
                  <p>
                    <Link href="/tuyen-dung" className="btn btn-style-site">
                      Xem các vị trí khác
                    </Link>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
