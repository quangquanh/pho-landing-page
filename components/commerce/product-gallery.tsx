"use client";

import { useState } from "react";

export function ProductGallery({
  images,
  productName,
}: {
  images: string[];
  productName: string;
}) {
  const [activeImage, setActiveImage] = useState(images[0] ?? "");

  if (!activeImage) {
    return (
      <div className="product-gallery-empty" role="img" aria-label={`Chưa có ảnh ${productName}`}>
        ĐẬU
      </div>
    );
  }

  return (
    <div className="product-gallery">
      <figure className="mark_img img_feauter_product product-gallery-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeImage}
          className="img-fluid zoom wp-post-image"
          alt={productName}
        />
      </figure>
      {images.length > 1 ? (
        <div className="product-gallery-thumbs" aria-label={`Ảnh của ${productName}`}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className={image === activeImage ? "is-active" : ""}
              onClick={() => setActiveImage(image)}
              aria-label={`Xem ảnh ${index + 1} của ${productName}`}
              aria-pressed={image === activeImage}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
