import React from 'react';
// Live renderer mirroring the canonical brand SVGs in assets/logos/ (which use <text> + webfonts and fall back to Georgia inside <img>). Keep geometry in sync with those files.
export function Logo({brand='collective',tone='light',kind='full',height=44,style}){
const dark=tone==='dark';
const main=dark?'#FFF8F2':'#241B29',sub=dark?'#EFCB9D':'#7C666B';
const crm=brand==='crm';
const name=crm?'Private Practice CRM':'Private Practice Collective';
if(brand==='practiceos'){
const inkText=dark?'#F2EDF7':'#241B29',tag=dark?'#A78BC8':'#7C666B';
const OsMark=({x=0,y=0})=><g transform={`translate(${x} ${y})`}>
<rect width="124" height="124" rx="24" fill={dark?'#241B2E':'#1C1523'}/>
<rect x="12" y="12" width="100" height="100" rx="18" fill="none" stroke="#EFCB9D" strokeWidth="2.5"/>
<rect x="34" y="74" width="56" height="12" rx="6" fill="#554861"/>
<rect x="34" y="56" width="56" height="12" rx="6" fill="#A78BC8"/>
<rect x="34" y="38" width="56" height="12" rx="6" fill="#EFCB9D"/>
</g>;
if(kind==='mark')return <svg viewBox="0 0 124 124" style={{height,display:'block',...style}} role="img" aria-label="PracticeOS layer mark"><OsMark/></svg>;
return <svg viewBox="0 0 780 200" style={{height,display:'block',...style}} role="img" aria-label="PracticeOS">
<OsMark x={36} y={38}/>
<text x="196" y="94" fontFamily="var(--font-body)" fontSize="48" fontWeight="800" fill={inkText}>Practice</text>
<g transform="translate(400 54)"><rect width="86" height="52" rx="12" fill="#554861"/><rect x="4" y="4" width="78" height="44" rx="9" fill="none" stroke="#EFCB9D" strokeWidth="1.5"/><text x="43" y="36" fontFamily="var(--font-mono)" fontSize="28" fontWeight="700" letterSpacing="2" textAnchor="middle" fill="#FFFFFF">OS</text></g>
<text x="199" y="131" fontFamily="var(--font-mono)" fontSize="13" fontWeight="600" letterSpacing="4" fill={tag}>THE OPERATING LAYER</text>
</svg>;
}
const Mark=({x=0,y=0})=><g transform={`translate(${x} ${y})`}>
<rect width="124" height="124" rx="24" fill="#554861"/>
<rect x="12" y="12" width="100" height="100" rx="18" fill="none" stroke="#EFCB9D" strokeWidth="2.5"/>
<text x="62" y="87" fontFamily="var(--font-display)" fontSize="78" fontWeight="500" textAnchor="middle" fill="#FFF8F2">P</text>
</g>;
const Tag=({x,y,anchor})=>crm
?<text x={x} y={y} textAnchor={anchor} fontFamily="var(--font-body)" fontSize="14" fontWeight="700" letterSpacing="4" fill={sub}>PRACTICEOS</text>
:<text x={x} y={y} textAnchor={anchor} fontFamily="var(--font-body)" fontSize="17" fontWeight="700" fill={sub}>Business systems for private practices</text>;
if(kind==='mark')return <svg viewBox="0 0 124 124" style={{height,display:'block',...style}} role="img" aria-label="Framed P mark"><Mark/></svg>;
if(kind==='stacked')return <svg viewBox="0 0 620 360" style={{height,display:'block',...style}} role="img" aria-label={name}>
<Mark x={248} y={43}/>
<text x="310" y="232" textAnchor="middle" fontFamily="var(--font-display)" fontSize="48" fontWeight="500" fill={main}>{name}</text>
<Tag x={310} y={270} anchor="middle"/>
</svg>;
return <svg viewBox={crm?'0 0 760 200':'0 0 920 200'} style={{height,display:'block',...style}} role="img" aria-label={name}>
<Mark x={36} y={38}/>
<text x="196" y="94" fontFamily="var(--font-display)" fontSize="48" fontWeight="500" fill={main}>{name}</text>
<Tag x={199} y={131}/>
</svg>;
}
