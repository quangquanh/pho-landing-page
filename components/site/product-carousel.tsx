"use client";

import { useEffect, useRef } from "react";
import { t, type Locale } from "@/src/i18n/dictionary";

type CarouselProduct = {
  slug: string;
  name: string;
  imageUrl: string;
  price?: number;
  description?: string;
};

const AUTOPLAY_INTERVAL_MS = 2000;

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
  const pausedRef = useRef(false);

  const cardStep = () => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".tb-carousel-card");
    return (card?.offsetWidth ?? 210) + 14;
  };

  const scrollByCard = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: cardStep() * 2 * direction, behavior: "smooth" });
  };

  useEffect(() => {
    if (products.length < 2) return;
    const track = trackRef.current;
    if (!track) return;

    const tick = () => {
      if (pausedRef.current) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: "instant" });
      } else {
        track.scrollBy({ left: cardStep(), behavior: "smooth" });
      }
    };

    const id = window.setInterval(tick, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [products.length]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <div
      className="tb-carousel-wrap"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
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
