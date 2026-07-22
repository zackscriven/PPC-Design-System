import React from 'react';
export function FoundingRibbon({children='Founding Member',style}){
return <span style={{display:'inline-block',background:'var(--pillar-offer)',color:'#fff',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'12px',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',padding:'6px 16px',borderRadius:'var(--radius-sm)',boxShadow:'var(--shadow-sm)',...style}}>{children}</span>;
}
