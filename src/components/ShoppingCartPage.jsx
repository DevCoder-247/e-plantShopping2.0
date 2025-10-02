// src/components/ShoppingCartPage.jsx
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { incrementQuantity, decrementQuantity, removeItem } from '../features/cart/cartSlice';
import Header from './Header';
import './ShoppingCartPage.css'; // Create this CSS file

const ShoppingCartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
const totalPrice = cartItems
  .reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0)
  .toFixed(2);
  const handleIncrease = (id) => dispatch(incrementQuantity(id));
  const handleDecrease = (id) => dispatch(decrementQuantity(id));
  const handleRemove = (id) => dispatch(removeItem(id));

  return (
    <div>
      <Header />
      <main className="shopping-cart-page">
        <h2>Shopping Cart</h2>
        <p>Total plants in cart: **{totalItems}**</p>
        <p>Total cost: **${totalPrice}**</p>
        {cartItems.length > 0 ? (
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <button onClick={() => handleDecrease(item.id)}>-</button>
                  <button onClick={() => handleIncrease(item.id)}>+</button>
                  <button onClick={() => handleRemove(item.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}
        <div className="cart-buttons">
          <Link to="/products">
            <button>Continue Shopping</button>
          </Link>
          <button onClick={() => alert("Coming Soon!")}>Checkout</button>
        </div>
      </main>
    </div>
  );
};
export default ShoppingCartPage;