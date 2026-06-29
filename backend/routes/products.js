const express = require("express");

const router = express.Router();

// Sample products are stored in memory for this beginner-friendly project.
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    category: "Electronics",
    image: "https://via.placeholder.com/300",
    description: "Comfortable wireless headphones with clear sound and long battery life."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3999,
    category: "Electronics",
    image: "https://via.placeholder.com/300",
    description: "A stylish smart watch for fitness tracking, calls, and daily updates."
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 1299,
    category: "Accessories",
    image: "https://via.placeholder.com/300",
    description: "Durable backpack with laptop space and multiple useful compartments."
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 1799,
    category: "Electronics",
    image: "https://via.placeholder.com/300",
    description: "Portable speaker with strong bass, compact design, and easy pairing."
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 2199,
    category: "Fashion",
    image: "https://via.placeholder.com/300",
    description: "Lightweight running shoes designed for comfort and everyday training."
  },
  {
    id: 6,
    name: "Desk Lamp",
    price: 899,
    category: "Home",
    image: "https://via.placeholder.com/300",
    description: "Modern LED desk lamp with adjustable brightness for study and work."
  },
  {
    id: 7,
    name: "Cotton T-Shirt",
    price: 599,
    category: "Fashion",
    image: "https://via.placeholder.com/300",
    description: "Soft cotton t-shirt with a clean fit for casual daily wear."
  },
  {
    id: 8,
    name: "Water Bottle",
    price: 399,
    category: "Lifestyle",
    image: "https://via.placeholder.com/300",
    description: "Reusable water bottle with a leak-proof lid and lightweight body."
  }
];

// GET /products - Return every product.
router.get("/", (req, res) => {
  res.status(200).json(products);
});

// GET /products/:id - Return one product by id.
router.get("/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  return res.status(200).json(product);
});

module.exports = router;
