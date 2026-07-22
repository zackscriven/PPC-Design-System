import React from 'react';
import {Logo} from '../brand/Logo.jsx';
export function Footer({brand='collective',style}){
return <footer style={{background:'var(--deep-plum)',color:'#fff',padding:'var(--space-7) var(--space-6) var(--space-5)',...style}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:'var(--space-6)',flexWrap:'wrap'}}>
<div>
<Logo brand={brand} tone="dark" height={40} style={{marginBottom:'var(--space-4)'}}/>
<div style={{fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',color:'var(--text-on-dark-soft)',maxWidth:'380px',lineHeight:'var(--leading-body)'}}>A calmer way to run the front office of your practice.</div>
</div>
<div style={{display:'flex',gap:'var(--space-8)'}}>
{[['Company',['About','Services','Contact']],['Resources',['Free workshop','Privacy Policy','Terms & Conditions']]].map(([h,items])=><div key={h}>
<div style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'12px',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:'var(--peach)',marginBottom:'var(--space-3)'}}>{h}</div>
<div style={{display:'flex',flexDirection:'column',gap:'var(--space-2)'}}>{items.map((t,i)=><a key={i} href="#" onClick={e=>e.preventDefault()} style={{fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',color:'var(--text-on-dark-soft)',textDecoration:'none'}}>{t}</a>)}</div>
</div>)}
</div>
</div>
<div style={{borderTop:'1px solid rgba(255,255,255,.14)',marginTop:'var(--space-6)',paddingTop:'var(--space-4)',fontFamily:'var(--font-body)',fontSize:'var(--text-xs)',color:'var(--text-on-dark-soft)'}}>
© 2026 Private Practice Collective LLC · 250 East 200 South, Suite 1521, Salt Lake City, UT 84111 · contact@privatepracticecollective.co
</div>
</footer>;
}
