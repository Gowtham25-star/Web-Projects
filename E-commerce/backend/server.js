const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  },

  {
    id: 2,
    name: "Mobile",
    price: 25000,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },

  {
    id: 3,
    name: "Headphones",
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});