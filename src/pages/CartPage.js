import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, removeItem, clearCart } from '../redux/cartSlice';

export default function CartPage(){
  const items = useSelector(s=>s.cart.items);
  const dispatch = useDispatch();
  const entries = Object.values(items);
  const totalItems = entries.reduce((a,b)=>a+b.qty,0);
  const totalCost = entries.reduce((a,b)=>a + b.qty * b.product.price, 0);

  return (
    <div className="container cart-list">
      <h2>Shopping Cart</h2>
      <p>Total items: {totalItems}</p>
      <p>Total cost: ₹{totalCost}</p>

      {entries.length === 0 && <p>Your cart is empty. <a href="/products">Continue shopping</a></p>}

      {entries.map(e => (
        <div key={e.product.id} style={{display:'flex', gap:12, alignItems:'center', borderBottom:'1px solid #eee', padding:'12px 0'}}>
          <img src={e.product.img} alt={e.product.name} style={{width:80, height:60, objectFit:'cover'}} />
          <div style={{flex:1}}>
            <strong>{e.product.name}</strong>
            <div>Unit price: ₹{e.product.price}</div>
          </div>
          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <button className="button" onClick={()=>dispatch(increase(e.product.id))}>+</button>
            <div>{e.qty}</div>
            <button className="button" onClick={()=>dispatch(decrease(e.product.id))}>-</button>
            <button className="button" onClick={()=>dispatch(removeItem(e.product.id))}>Delete</button>
          </div>
        </div>
      ))}

      {entries.length>0 && (
        <div style={{marginTop:20}}>
          <button className="button" onClick={()=>alert('Coming Soon')}>Checkout</button>
          <button className="button" style={{marginLeft:12}} onClick={()=>window.location.href='/products'}>Continue Shopping</button>
          <button className="button" style={{marginLeft:12}} onClick={()=>dispatch(clearCart())}>Clear Cart</button>
        </div>
      )}
    </div>
  );
}
