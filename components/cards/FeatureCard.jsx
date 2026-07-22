import React from 'react';
export function FeatureCard({kicker,title,children,accent=false,style}){
return <div style={{background:'var(--surface-panel)',border:'1px solid var(--border-hairline)',borderTop:accent?'3px solid var(--peach)':'1px solid var(--border-hairline)',borderRadius:'var(--radius-lg)',boxShadow:'var(--shadow-sm)',padding:'var(--space-6)',...style}}>
{kicker&&<div style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'12px',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:'var(--mauve)',marginBottom:'var(--space-3)'}}>{kicker}</div>}
<div style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'var(--text-xl)',color:'var(--deep-text)',lineHeight:'var(--leading-snug)',marginBottom:'var(--space-3)'}}>{title}</div>
<div style={{fontFamily:'var(--font-body)',fontSize:'var(--text-base)',color:'var(--mauve)',lineHeight:'var(--leading-body)'}}>{children}</div>
</div>;
}
