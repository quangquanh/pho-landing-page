"use client";

import { useRef } from "react";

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
}: {
  products: CarouselProduct[];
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
        aria-label="Xem món trước"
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
                  Thêm vào giỏ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="tb-carousel-nav is-next"
        aria-label="Xem thêm món"
        onClick={() => scrollByCard(1)}
      >
        ›
      </button>
      <p className="tb-carousel-hint">
        Vuốt hoặc bấm mũi tên để xem hết {products.length} món &rarr;
      </p>
    </div>
  );
}
