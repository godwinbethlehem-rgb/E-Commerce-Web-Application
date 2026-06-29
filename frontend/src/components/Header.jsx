function Header({ cartCount }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="logo">
          ShopEase
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#cart" className="cart-link" aria-label={`Cart with ${cartCount} items`}>
            <span className="cart-icon" aria-hidden="true">
              &#128722;
            </span>
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
