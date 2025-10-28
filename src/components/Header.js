import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header(){
  const items = useSelector(s => s.cart.items);
  const totalCount = Object.values(items).reduce((a,b)=>a+(b.qty||0),0);
  return (
    <header>
      <div><Link to="/" style={{color:'white', textDecoration:'none'}}><strong>GreenLeaf</strong></Link></div>
      <div className="header-nav">
        <Link to="/products">Shop</Link>
        <Link to="/cart">🛒 {totalCount}</Link>
      </div>
    </header>
  );
}
