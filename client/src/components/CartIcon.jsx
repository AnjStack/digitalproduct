import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useContext } from 'react';
import AppContext from '../context/AppContext';

const CartIcon = () => {
  const { cart } = useContext(AppContext);

  // Calculate total quantity in cart
  const totalItems = cart?.reduce((sum, item) => sum + item.qty, 0) || 0;

  return (
    <Link
      to="/cart"
      className="cart-btn position-relative d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: '#111',
        color: '#fff',
        padding: '10px 14px',
        borderRadius: '50%',
        border: 'none',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textDecoration: 'none',
      }}
    >
      <FaShoppingCart size={22} style={{ color: '#fff' }} />

      {totalItems > 0 && (
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '12px', padding: '4px 6px' }}>
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;
