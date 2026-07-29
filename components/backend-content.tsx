/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type {
  Article,
  JobPosting,
  Product,
  ProductCategory,
} from "@/src/generated/prisma/client";
import { t, type Locale } from "@/src/i18n/dictionary";
import { translateArticle, translateCategory, translateJob, translateProduct } from "@/src/i18n/en-content";

function productHref(product: Product) {
  return `/san-pham/${product.slug}/`;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price);
}

function formatArticleDate(value: Date | null, locale: Locale) {
  if (!value) return "";
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(value);
}

function articleHref(article: Article) {
  return `/${article.slug}/`;
}

export function ProductGrid({
  products,
  locale = "vi",
}: {
  products: Product[];
  locale?: Locale;
}) {
  return (
    <div className="col-sm-8">
      <div className="row">
        {products.map((productVi) => {
          const product = translateProduct(productVi, locale);
          return (
            <div className="col-sm-6 product-grid-col" key={product.id}>
              <div className="wrap_product">
                <figure className="mark_img">
                  <Link href={productHref(product)}>
                    <img
                      width="400"
                      height="270"
                      src={product.imageUrl}
                      className="img-fluid zoom wp-post-image"
                      alt={product.name}
                      decoding="async"
                      loading="lazy"
                    />
                  </Link>
                </figure>
                <div className="meta_product">
                  <div className="price_product">
                    {locale === "vi" ? (
                      <>
                        Giá<div>{formatPrice(product.price)}</div> VNĐ
                      </>
                    ) : (
                      <>
                        Price<div>{formatPrice(product.price)}</div> VND
                      </>
                    )}
                  </div>
                  <Link href={productHref(product)}>
                    <h3 className="title_red">{product.name}</h3>
                  </Link>
                  <div>*****</div>
                  <p>{product.description}</p>
                  <form className="cart">
                    <div className="quantity">
                      <label className="screen-reader-text" htmlFor={`quantity_${product.id}`}>
                        {locale === "vi" ? "Số lượng" : "Quantity"}
                      </label>
                      <input
                        id={`quantity_${product.id}`}
                        type="number"
                        className="input-text qty text"
                        defaultValue="1"
                        min="1"
                        max=""
                        step="1"
                        name="quantity"
                        title="Qty"
                        size={4}
                        pattern="[0-9]*"
                        inputMode="numeric"
                        aria-label={`${product.name} quantity`}
                      />
                    </div>
                    <a
                      rel="nofollow"
                      href={`/menu/?add-to-cart=${product.id}`}
                      data-quantity="1"
                      data-product_id={product.id}
                      data-product-slug={product.slug}
                      data-product_sku={product.sku}
                      className="button product_type_simple add_to_cart_button ajax_add_to_cart"
                    >
                      {locale === "vi" ? "Đặt món ngay" : "Order now"}
                    </a>
                  </form>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProductCategoryNav({
  categories,
  activeCategory,
  locale = "vi",
}: {
  categories: ProductCategory[];
  activeCategory?: string;
  locale?: Locale;
}) {
  return (
    <div className="col-sm-4">
      <div id="menu_cat_product">
        <div className="border_gray product_list">
          <h1 className="title_red">{t(locale, "menuHeading")}</h1>
          <ul className="list-unstyled">
            {categories.map((categoryVi) => {
              const category = translateCategory(categoryVi, locale);
              return (
                <li
                  key={category.id}
                  className={category.slug === activeCategory ? "current-cat" : undefined}
                >
                  <Link
                    href={`/menu?category=${encodeURIComponent(category.slug)}`}
                    aria-current={category.slug === activeCategory ? "page" : undefined}
                  >
                    {category.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function FeaturedArticle({
  article: articleVi,
  locale = "vi",
}: {
  article?: Article;
  locale?: Locale;
}) {
  if (!articleVi) return null;
  const article = translateArticle(articleVi, locale);
  const date = article.publishedAt ?? article.createdAt;
  return (
    <div className="post_featured">
      <div className="border_gray">
        <div className="border_line" />
        <div className="title_box">
          <div className="row">
            <div className="col-sm-5">
              <div className="tb-news-banner">
                {t(locale, "newsKicker").toUpperCase()}
                <br />
                BÚN QUÊ CÔ NGA
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-5">
            <div className="time_box">
              {String(date.getDate()).padStart(2, "0")}{" "}
              <span>{locale === "vi" ? "Tháng" : "Month"}</span>{" "}
              {String(date.getMonth() + 1).padStart(2, "0")}
            </div>
            <h2 className="title_red">
              <span>{t(locale, "newsKicker")}</span> {article.title}
            </h2>
            <div>*****</div>
            <p>{article.excerpt}</p>
            <Link href={articleHref(article)} className="btn btn-style-site">
              {t(locale, "findOutMore")}
            </Link>
          </div>
          <div className="col-sm-7">
            <figure className="h-100 d-flex justify-content-center flex-column">
              <img src={article.imageUrl} className="attachment-full size-full wp-post-image" alt={article.title} />
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArticleList({
  articles,
  locale = "vi",
}: {
  articles: Article[];
  locale?: Locale;
}) {
  return (
    <div className="list_post">
      <div className="row">
        {articles.map((articleVi) => {
          const article = translateArticle(articleVi, locale);
          return (
            <div className="col-sm-4" key={article.id}>
              <div className="post_item">
                <figure className="mark_img">
                  <img
                    width="400"
                    height="270"
                    src={article.imageUrl}
                    className="img-fluid zoom wp-post-image"
                    alt={article.title}
                    decoding="async"
                    loading="lazy"
                  />
                </figure>
                <div className="date_info">
                  {formatArticleDate(article.publishedAt ?? article.createdAt, locale)}
                </div>
                <h3 className="title_post title_gray">
                  <Link href={articleHref(article)}>{article.title}</Link>
                </h3>
                <p>{article.excerpt}</p>
                <Link href={articleHref(article)} className="read_more">
                  {t(locale, "readMore")}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function JobList({ jobs, locale = "vi" }: { jobs: JobPosting[]; locale?: Locale }) {
  return (
    <div className="post_list">
      {jobs.map((jobVi) => {
        const job = translateJob(jobVi, locale);
        return (
          <div className="post_item" key={job.id}>
            <div className="row">
              <div className="col-md-5">
                <Link href={`/tuyen-dung/${job.slug}/`}>
                  <figure className="mark_img">
                    <img
                      width="400"
                      height="270"
                      src={job.imageUrl}
                      className="img-fluid zoom wp-post-image"
                      alt={job.title}
                      decoding="async"
                      loading="lazy"
                    />
                  </figure>
                </Link>
              </div>
              <div className="col-md-7">
                <Link href={`/tuyen-dung/${job.slug}/`}>
                  <div className="title_light">{job.title}</div>
                </Link>
                <div className="description">
                  <p>{job.description}</p>
                </div>
                <Link href={`/tuyen-dung/${job.slug}/`} className="btn btn-style-site">
                  {t(locale, "findOutMore")}
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
