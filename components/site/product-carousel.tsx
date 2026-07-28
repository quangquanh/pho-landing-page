"use client";

import { useRef } from "react";
import { t, type Locale } from "@/src/i18n/dictionary";

type CarouselProduct = {
  slug: string;
  name: string;
  imageUrl: string;
  price?: number;
  description?: string;
};

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)}đ`;
}

export default function ProductCarousel({
  products,
  locale = "vi",
}: {
  products: CarouselProduct[];
  locale?: Locale;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".tb-carousel-card");
    const step = (card?.offsetWidth ?? 210) + 14;
    track.scrollBy({ left: step * 2 * direction, behavior: "smooth" });
  };

  return (
    <div className="tb-carousel-wrap">
      <button
        type="button"
        className="tb-carousel-nav is-prev"
        aria-label={locale === "vi" ? "Xem món trước" : "Previous dishes"}
        onClick={() => scrollByCard(-1)}
      >
        ‹
      </button>
      <div className="tb-carousel" ref={trackRef}>
        {products.map((product) => (
          <div className="tb-carousel-card" key={product.slug}>
            <figure>
              <a href={`/san-pham/${product.slug}/`}>
                <img src={product.imageUrl} alt={product.name} />
              </a>
            </figure>
            <div className="tb-carousel-body">
              <h3>
                <a href={`/san-pham/${product.slug}/`}>{product.name}</a>
              </h3>
              <p>{product.description}</p>
              <div className="tb-carousel-foot">
                <span className="tb-price">{formatPrice(product.price ?? 0)}</span>
                <button
                  type="button"
                  className="tb-add-cart add_to_cart_button"
                  data-product-slug={product.slug}
                >
                  {t(locale, "addToCart")}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="tb-carousel-nav is-next"
        aria-label={locale === "vi" ? "Xem thêm món" : "More dishes"}
        onClick={() => scrollByCard(1)}
      >
        ›
      </button>
      <p className="tb-carousel-hint">
        {t(locale, "carouselHint", { count: products.length })}
      </p>
    </div>
  );
}
