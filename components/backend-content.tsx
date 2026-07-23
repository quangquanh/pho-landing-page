/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type {
  Article,
  JobPosting,
  Product,
  ProductCategory,
} from "@/src/generated/prisma/client";

function productHref(product: Product) {
  return `/san-pham/${product.slug}/`;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price);
}

function formatArticleDate(value: Date | null) {
  if (!value) return "";
  return new Intl.DateTimeFormat("vi-VN", {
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

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="col-sm-8">
      <div className="row">
        {products.map((product) => (
          <div className="col-sm-6" key={product.id}>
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
                  Giá<div>{formatPrice(product.price)}</div> VNĐ
                </div>
                <Link href={productHref(product)}>
                  <span className="title_red">{product.name}</span>
                </Link>
                <div>*****</div>
                <p>{product.description}</p>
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
                    Đặt món ngay
                  </a>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductCategoryNav({
  categories,
  activeCategory,
}: {
  categories: ProductCategory[];
  activeCategory?: string;
}) {
  return (
    <div className="col-sm-4">
      <div id="menu_cat_product">
        <div className="border_gray product_list">
          <div className="title_red">Món ngon tại đậu homemade</div>
          <ul className="list-unstyled">
            {categories.map((category) => (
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
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function FeaturedArticle({ article }: { article?: Article }) {
  if (!article) return null;
  const date = article.publishedAt ?? article.createdAt;
  return (
    <div className="post_featured">
      <div className="border_gray">
        <div className="border_line" />
        <div className="title_box">
          <div className="row">
            <div className="col-sm-5">
              <img src="/apps/themes/bundau/img/news.png" className="img-fluid" alt="Tin tức" />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-5">
            <div className="time_box">
              {String(date.getDate()).padStart(2, "0")} <span>Tháng</span>{" "}
              {String(date.getMonth() + 1).padStart(2, "0")}
            </div>
            <div className="title_red">
              <span>Tin tức</span> {article.title}
            </div>
            <div>*****</div>
            <p>{article.excerpt}</p>
            <Link href={articleHref(article)} className="btn btn-style-site">
              Tìm hiểu thêm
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

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div className="list_post">
      <div className="row">
        {articles.map((article) => (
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
              <div className="date_info">{formatArticleDate(article.publishedAt ?? article.createdAt)}</div>
              <div className="title_post title_gray">
                <Link href={articleHref(article)}>{article.title}</Link>
              </div>
              <p>{article.excerpt}</p>
              <Link href={articleHref(article)} className="read_more">
                ĐỌC TIẾP
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JobList({ jobs }: { jobs: JobPosting[] }) {
  return (
    <div className="post_list">
      {jobs.map((job) => (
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
                Tìm hiểu thêm
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
