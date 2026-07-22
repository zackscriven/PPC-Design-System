import React from 'react';
export function Button({variant='primary',size='md',children,style,...rest}){
const pad={sm:'6px 14px',md:'10px 22px',lg:'14px 30px'}[size];
const fs={sm:'14px',md:'16px',lg:'17px'}[size];
const base={fontFamily:'var(--font-body)',fontWeight:700,fontSize:fs,padding:pad,borderRadius:'var(--radius-md)',cursor:'pointer',transition:'background .18s ease,color .18s ease,border-color .18s ease',lineHeight:1.2,display:'inline-flex',alignItems:'center',gap:'8px'};
const variants={
primary:{background:'var(--plum)',color:'#fff',border:'1px solid var(--plum)'},
secondary:{background:'transparent',color:'var(--plum)',border:'1.5px solid var(--plum)'},
ghost:{background:'transparent',color:'var(--plum)',border:'1px solid transparent',textDecoration:'underline',textUnderlineOffset:'3px'}
};
const hover={primary:{background:'var(--deep-plum)',borderColor:'var(--deep-plum)'},secondary:{background:'var(--soft-blush)'},ghost:{color:'var(--deep-plum)'}};
const [h,setH]=React.useState(false);
const dis=rest.disabled?{opacity:.45,cursor:'not-allowed'}:null;
return <button {...rest} onMouseEnter={e=>{setH(true);rest.onMouseEnter&&rest.onMouseEnter(e);}} onMouseLeave={e=>{setH(false);rest.onMouseLeave&&rest.onMouseLeave(e);}} style={{...base,...variants[variant],...(h&&!rest.disabled?hover[variant]:null),...dis,...style}}>{children}</button>;
}
