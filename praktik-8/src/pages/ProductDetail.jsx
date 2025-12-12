import React from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  const products = [
    {
      id: "1",
      name: "Laptop",
      price: 12000000,
      category: "Electronics",
      desc: "High-performance laptop for professionals.",
    },
    {
      id: "2",
      name: "Smartphone",
      price: 5000000,
      category: "Electronics",
      desc: "Latest smartphone with advanced camera.",
    },
    {
      id: "3",
      name: "Headphones",
      price: 800000,
      category: "Electronics",
      desc: "Wireless noise-cancelling headphones.",
    },
    {
      id: "4",
      name: "Book",
      price: 150000,
      category: "Education",
      desc: "Comprehensive guide to modern web development.",
    },
    {
      id: "5",
      name: "Desk Lamp",
      price: 300000,
      category: "Home",
      desc: "Adjustable LED lamp for work and study.",
    },
  ];

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="page not-found-page">
        <div className="not-found-content">
          <h1>404</h1>
          <h2>Product Not Found</h2>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page product-detail-page">
      <h1>🔍 Product Detail</h1>
      <div className="product-detail">
        <h2>{product.name}</h2>
        <p className="price">Rp {product.price.toLocaleString("id-ID")}</p>
        <p className="category">Category: {product.category}</p>
        <div className="product-info">
          <h3>Description</h3>
          <p>{product.desc}</p>
        </div>
        <div className="product-actions">
          <button className="btn btn-success">Add to Cart</button>
          <Link to="/products" className="btn btn-secondary">
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
