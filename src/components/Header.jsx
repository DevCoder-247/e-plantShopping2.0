// src/components/Header.jsx
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './Header.css'; // Create this CSS file for styling

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="app-header">
      <nav>
        <Link to="/products">Product Listing</Link>
        <Link to="/cart" className="cart-link">
          🛒 <span className="cart-count">{totalItemsInCart}</span>
        </Link>
      </nav>
    </header>
  );
};
export default Header;