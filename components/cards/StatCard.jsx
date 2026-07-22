import React from 'react';
export function StatCard({value,label,note,placeholder=false,style}){
return <div style={{background:'var(--surface-panel)',border:'1px solid var(--border-hairline)',borderRadius:'var(--radius-lg)',boxShadow:'var(--shadow-sm)',padding:'var(--space-5) var(--space-6)',textAlign:'center',...style}}>
<div style={{fontFamily:'var(--font-display)',fontWeight:500,fontSize:'var(--text-3xl)',color:'var(--plum)',lineHeight:1.1}}>{value}</div>
<div style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-sm)',color:'var(--deep-text)',marginTop:'var(--space-2)'}}>{label}</div>
{note&&<div style={{fontFamily:'var(--font-body)',fontSize:'var(--text-xs)',color:'var(--mauve)',marginTop:'4px'}}>{note}</div>}
{placeholder&&<div style={{fontFamily:'var(--font-body)',fontSize:'11px',fontStyle:'italic',color:'var(--mauve)',marginTop:'6px'}}>Placeholder — not a real figure</div>}
</div>;
}
