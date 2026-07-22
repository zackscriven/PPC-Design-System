import React from 'react';
import {Button} from '../buttons/Button.jsx';
import {FoundingRibbon} from './FoundingRibbon.jsx';
export function PricingCard({name,price,period='/mo',blurb,features=[],cta='Get started',featured=false,founding=false,onCta,style}){
return <div style={{background:'var(--surface-panel)',border:featured?'2px solid var(--plum)':'1px solid var(--border-hairline)',borderRadius:'var(--radius-lg)',boxShadow:featured?'var(--shadow-md)':'var(--shadow-sm)',padding:'var(--space-6)',position:'relative',display:'flex',flexDirection:'column',gap:'var(--space-4)',...style}}>
{founding&&<FoundingRibbon style={{position:'absolute',top:'-14px',left:'var(--space-6)'}}/>}
<div style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-sm)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:'var(--mauve)'}}>{name}</div>
<div><span style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'var(--text-3xl)',color:'var(--deep-text)'}}>{price}</span><span style={{fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',color:'var(--mauve)'}}>{period}</span>
<div style={{fontFamily:'var(--font-body)',fontSize:'11px',fontStyle:'italic',color:'var(--mauve)',marginTop:'2px'}}>Placeholder figure — final pricing not set</div></div>
{blurb&&<div style={{fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',color:'var(--mauve)',lineHeight:'var(--leading-body)'}}>{blurb}</div>}
{features.length>0&&<ul style={{margin:0,padding:0,listStyle:'none',display:'flex',flexDirection:'column',gap:'var(--space-2)'}}>{features.map((f,i)=><li key={i} style={{fontFamily:'var(--font-body)',fontSize:'var(--text-sm)',color:'var(--deep-text)',paddingLeft:'18px',position:'relative'}}><span style={{position:'absolute',left:0,color:'var(--peach)'}}>—</span>{f}</li>)}</ul>}
<Button variant={featured?'primary':'secondary'} onClick={onCta} style={{marginTop:'auto',justifyContent:'center'}}>{cta}</Button>
</div>;
}
