import React from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Stylish Shirt", price: 599, image: "/assets/product1.jpg" },
    { id: 2, name: "Trendy Bag", price: 999, image: "/assets/product2.jpg" },
    { id: 3, name: "Cool Sneakers", price: 1499, image: "/assets/product3.jpg" },
    { id: 4, name: "Elegant Watch", price: 1999, image: "/assets/product4.jpg" },
  ];

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Filters />
        <div className="product-list">
          {products.map((p) => (
            <ProductCard key={p.id} name={p.name} price={p.price} image={p.image} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
