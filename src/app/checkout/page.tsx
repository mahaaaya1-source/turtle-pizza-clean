'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState, AppDispatch } from '@/store/store';
import { removeFromCart, clearCart } from '@/store/cart/cartSlice';
import { createOrder } from '@/store/orders/ordersThunks';

const CheckoutPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const cartItems = useSelector((s: RootState) => Object.values(s.cart.items));

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const delivery = cartItems.length > 0 ? 150 : 0;
  const grandTotal = total + delivery;

  const handleOrder = () => {
    if (cartItems.length === 0) return;

    const orderPayload: Record<string, number> = cartItems.reduce((acc, item) => {
      acc[item.id] = item.quantity;
      return acc;
    }, {} as Record<string, number>);

    dispatch(createOrder(orderPayload));
    dispatch(clearCart());
    alert('Заказ оформлен!');
  };

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Checkout</h2>
        <Link className="btn btn-outline-secondary" href="/">
          Back
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <div>
                    <strong>{item.title}</strong>
                  </div>
                  <small>
                    {item.price} KGS × {item.quantity}
                  </small>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <span>{item.price * item.quantity} KGS</span>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mb-2">Products: <strong>{total} KGS</strong></div>
          <div className="mb-2">Delivery: <strong>{delivery} KGS</strong></div>
          <div className="mb-3">Total: <strong>{grandTotal} KGS</strong></div>

          <button className="btn btn-success" onClick={handleOrder}>
            Order
          </button>
        </>
      )}
    </main>
  );
};

export default CheckoutPage;
