import React from "react";
import { useTheme } from "../context/ThemeContext";
import ProductList from "../components/ProductList";
import UserProfile from "../components/UserProfile";
import Cart from "../components/Cart";

const Home = () => {
  const { theme } = useTheme();

  return (
    <div className={`home-page ${theme}`}>
      <div className="container">
        <div className="main-content">
          <ProductList />
        </div>
        <div className="sidebar">
          <UserProfile />
          <Cart />
        </div>
      </div>
    </div>
  );
};

export default Home;
