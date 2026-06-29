import CartItem from "./CartItem.jsx";

function Cart({
  cartItems,
  subtotal,
  totalItems,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout
}) {
  return (
    <aside className="cart-panel" id="cart" aria-labelledby="cart-title">
      <div className="cart-header">
        <div>
          <p className="eyebrow">Your Cart</p>
          <h2 id="cart-title">Shopping Cart</h2>
        </div>
        <span>{totalItems} items</span>
      </div>

      {cartItems.length === 0 ? (
        <p className="state-message">Your cart is empty. Add products to checkout.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}

      <div className="cart-summary">
        <div>
          <span>Total Items</span>
          <strong>{totalItems}</strong>
        </div>
        <div>
          <span>Subtotal</span>
          <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
        </div>
      </div>

      <button
        type="button"
        className="checkout-button"
        onClick={onCheckout}
        disabled={cartItems.length === 0}
      >
        Checkout
      </button>
    </aside>
  );
}

export default Cart;
