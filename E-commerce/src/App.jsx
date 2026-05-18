import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("all");

  // Fetch products from API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  // Filter products
  const filterProducts = (cat) => {
    setCategory(cat);
    if (cat === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter(p => p.category === cat));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mini E-Commerce</h1>

      {/* Filters */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => filterProducts("all")}>All</button>
        <button onClick={() => filterProducts("men's clothing")}>Men</button>
        <button onClick={() => filterProducts("women's clothing")}>Women</button>
        <button onClick={() => filterProducts("electronics")}>Electronics</button>
      </div>

      {/* Product Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filtered.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ccc",
            padding: "10px",
            width: "200px"
          }}>
            <img src={product.image} alt="" style={{ width: "100px", height: "100px" }} />
            <h4>{product.title.slice(0, 20)}...</h4>
            <p>₹ {product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;