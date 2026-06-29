function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>₹{item.price.toLocaleString("en-IN")}</p>

        <div className="quantity-controls" aria-label={`Quantity controls for ${item.name}`}>
          <button type="button" onClick={() => onDecrease(item.id)}>
            -
          </button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => onIncrease(item.id)}>
            +
          </button>
        </div>
      </div>

      <button type="button" className="remove-button" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </article>
  );
}

export default CartItem;
