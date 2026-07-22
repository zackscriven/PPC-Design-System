import React from 'react';
export function QuoteBlock({quote,name,role,tone='light',style}){
const dark=tone==='dark';
return <figure style={{margin:0,background:dark?'var(--deep-plum)':'var(--soft-blush)',borderRadius:'var(--radius-lg)',padding:'var(--space-7) var(--space-7)',position:'relative',...style}}>
<div style={{fontFamily:'var(--font-display)',fontSize:'var(--text-2xl)',fontStyle:'italic',fontWeight:500,lineHeight:'var(--leading-snug)',color:dark?'#fff':'var(--deep-text)'}}>&ldquo;{quote}&rdquo;</div>
{(name||role)&&<figcaption style={{marginTop:'var(--space-5)',fontFamily:'var(--font-body)',fontSize:'var(--text-sm)'}}>
<span style={{fontWeight:700,color:dark?'var(--peach)':'var(--plum)'}}>{name}</span>
{role&&<span style={{color:dark?'var(--text-on-dark-soft)':'var(--mauve)'}}> · {role}</span>}
</figcaption>}
</figure>;
}
