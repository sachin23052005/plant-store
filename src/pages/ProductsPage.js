import React from 'react';
import products from '../data/products';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function ProductsPage(){
  const dispatch = useDispatch();
  const items = useSelector(s=>s.cart.items);
  const isAdded = (id) => !!items[id];

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button className="button" disabled={isAdded(p.id)} onClick={()=>dispatch(addToCart(p))}>
              {isAdded(p.id) ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
