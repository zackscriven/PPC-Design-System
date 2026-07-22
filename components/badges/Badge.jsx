import React from 'react';
const PILLARS={
'case-studies':{label:'CASE STUDIES & PROOF',hex:'var(--pillar-case-studies)'},
'news':{label:'COMPANY & PRODUCT NEWS',hex:'var(--pillar-news)'},
'education':{label:'PRACTICE GROWTH EDUCATION',hex:'var(--pillar-education)'},
'offer':{label:'FOUNDING MEMBER',hex:'var(--pillar-offer)'},
'workshops':{label:'WORKSHOPS & EVENTS',hex:'var(--pillar-workshops)'}
};
export function Badge({pillar,tone='outline',children,style}){
const color=pillar?PILLARS[pillar].hex:'var(--plum)';
const text=children??(pillar?PILLARS[pillar].label:'');
const s=tone==='solid'
?{background:color,color:'#fff',border:'1px solid transparent'}
:{background:'transparent',color:color,border:`1.5px solid ${color}`};
return <span style={{fontFamily:'var(--font-body)',fontWeight:700,fontSize:'12px',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',padding:'5px 14px',borderRadius:'var(--radius-pill)',display:'inline-block',lineHeight:1.4,...s,...style}}>{text}</span>;
}
export const PILLAR_KEYS=Object.keys(PILLARS);
