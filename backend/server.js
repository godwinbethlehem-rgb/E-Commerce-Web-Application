const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = 5000;

// Allow the Vite frontend to request data from this backend.
app.use(cors());

// Parse incoming JSON request bodies.
app.use(express.json());

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "E-Commerce Web Application API is running"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
