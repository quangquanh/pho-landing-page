/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type {
  Article,
  JobPosting,
  Product,
} from "@/src/generated/prisma/client";
import { sanitizeRichHtml } from "@/src/server/content/sanitize-rich-html";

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
      <div className="single_content">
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

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="page_cate_shop">
      <div className="container">
        <main id="main" className="site-main">
          <article className="product type-product status-publish instock product-type-simple">
            <div className="row">
              <div className="col-sm-6">
                <figure className="mark_img img_feauter_product">
                  <img
                    src={product.imageUrl}
                    className="img-fluid zoom wp-post-image"
                    alt={product.name}
                  />
                </figure>
              </div>
              <div className="summary entry-summary col-sm-6">
                <h1 className="product_title entry-title">{product.name}</h1>
                <div>*****</div>
                {textParagraphs(product.content, product.description)}
                <div>*****</div>
                <p className="price">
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
                      name="quantity"
                      inputMode="numeric"
                    />
                  </div>
                  <button
                    type="submit"
                    className="single_add_to_cart_button button alt"
                    data-product-id={product.id}
                    data-product-slug={product.slug}
                  >
                    Đặt món ngay
                  </button>
                </form>
                <div className="product_meta">
                  <span className="posted_in">
                    Danh mục: <Link href="/menu">{product.category || "Món ngon nhà Đậu"}</Link>
                  </span>
                </div>
              </div>
            </div>
          </article>
        </main>
      </div>
    </div>
  );
}

export function JobDetail({ job }: { job: JobPosting }) {
  return (
    <>
      <div className="space-top" />
      <div className="single_content">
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
                  {textParagraphs(job.content, job.description)}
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
