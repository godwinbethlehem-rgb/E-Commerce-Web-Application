import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import Footer from "./components/Footer.jsx";

const PRODUCTS_API = "http://localhost:5000/products";
const ORDERS_API = "http://localhost:5000/orders";

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(PRODUCTS_API);

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Could not connect to the backend. Please start the server.");
    } finally {
      setLoading(false);
    }
  }

  function addToCart(product) {
    setSuccessMessage("");

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  function increaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  const cartSummary = useMemo(() => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return {
      totalItems,
      subtotal
    };
  }, [cartItems]);

  async function checkout() {
    if (cartItems.length === 0) {
      return;
    }

    try {
      setError("");
      setSuccessMessage("");

      const response = await fetch(ORDERS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: cartItems,
          totalAmount: cartSummary.subtotal,
          totalItems: cartSummary.totalItems
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order");
      }

      setSuccessMessage("Order Placed Successfully!");
      setCartItems([]);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <Header cartCount={cartSummary.totalItems} />

      <main className="main-content" id="home">
        <section className="hero-section">
          <div>
            <p className="eyebrow">Simple Online Store</p>
            <h1>Basic E-Commerce Web Application</h1>
            <p>
              A clean shopping interface built with React, Vite, Node.js, and Express.
            </p>
          </div>
        </section>

        {error && <p className="alert error-alert">{error}</p>}
        {successMessage && <p className="alert success-alert">{successMessage}</p>}

        <div className="shop-layout">
          <ProductList products={products} loading={loading} onAddToCart={addToCart} />
          <Cart
            cartItems={cartItems}
            subtotal={cartSummary.subtotal}
            totalItems={cartSummary.totalItems}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            onCheckout={checkout}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
