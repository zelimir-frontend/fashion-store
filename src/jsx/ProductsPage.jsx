import { useEffect, useState } from "react";
import { apiRequest } from "../api/apiClient";
import ProductCard from "./ProductCard";
import "../css/Products.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("Učitavanje podataka o proizvodima...");
    setLoading(true);
    setError("");

    apiRequest("/products")
      .then((data) => {
        console.log("Products:", data);
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch((err) => {
        console.error("Error:", err);
        setError("Neuspešno učitavanje proizvoda.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // loading stanje
  if (loading) {
    return <p>Loading product...</p>;
  }

  // error stanje
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="products-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default ProductsPage;