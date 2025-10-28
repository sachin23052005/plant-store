import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage(){
  const navigate = useNavigate();
  return (
    <div className="landing" style={{backgroundImage:'linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.3)), url(/images/green-bg.svg)'}}>
      <h1 style={{fontSize:42}}>GreenLeaf Nursery</h1>
      <p style={{maxWidth:700, textAlign:'center'}}>GreenLeaf brings nature to your home with carefully curated indoor plants that purify air and brighten spaces. We ship healthy plants with care instructions.</p>
      <button className="button" onClick={()=>navigate('/products')} style={{marginTop:20}}>Get Started</button>
    </div>
  );
}
