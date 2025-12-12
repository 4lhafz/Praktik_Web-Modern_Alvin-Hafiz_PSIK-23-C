// src/App.jsx
import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h1>Daftar Produk</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "4px",
        }}
      >
        <ProductCard name="Laptop Gaming" price={15000000} isAvailable={true} />
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "4px",
        }}
      >
        <ProductCard name="Mouse Wireless" price={250000} isAvailable={false} />
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "4px",
        }}
      >
        <ProductCard
          name="Keyboard Mechanical"
          price={850000}
          isAvailable={true}
        />
      </div>
    </div>
  );
}

export default App;
