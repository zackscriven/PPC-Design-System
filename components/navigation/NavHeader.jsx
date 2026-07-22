import React from 'react';
import {Logo} from '../brand/Logo.jsx';
export function NavHeader({brand='collective',links=['Home','About','Services','Contact'],cta='Book a free call',onCta,style}){
return <header style={{background:'#fff',borderBottom:'1px solid var(--border-hairline)',padding:'0 var(--space-6)',display:'flex',alignItems:'center',justifyContent:'space-between',height:'76px',gap:'var(--space-5)',...style}}>
<Logo brand={brand} height={44}/>
<nav style={{display:'flex',alignItems:'center',gap:'var(--space-5)'}}>
{links.map((t,i)=><a key={i} href="#" onClick={e=>e.preventDefault()} style={{fontFamily:'var(--font-body)',fontWeight:600,fontSize:'15px',color:'var(--deep-text)',textDecoration:'none'}}>{t}</a>)}
<button onClick={onCta} style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'15px',background:'var(--plum)',color:'#fff',border:'none',borderRadius:'var(--radius-md)',padding:'9px 20px',cursor:'pointer'}}>{cta}</button>
</nav>
</header>;
}
