// src/components/ProductCard.jsx
import React from "react";

const ProductCard = ({ name, price, isAvailable }) => {
  // Format harga ke format Rp 1.000.000
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <>
      <h3>{name}</h3>
      {isAvailable ? (
        <p>{formattedPrice}</p>
      ) : (
        <p style={{ color: "gray" }}>Stok Habis</p>
      )}
    </>
  );
};

export default ProductCard;
