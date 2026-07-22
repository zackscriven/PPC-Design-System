import React from 'react';
export function Input({label,hint,type='text',as='input',options=[],placeholder,optional=false,style,...rest}){
const field={fontFamily:'var(--font-body)',fontSize:'var(--text-base)',color:'var(--deep-text)',background:'#fff',border:'1.5px solid var(--border-hairline)',borderRadius:'var(--radius-md)',padding:'11px 14px',width:'100%',boxSizing:'border-box',outline:'none',transition:'border-color .15s ease,box-shadow .15s ease'};
const [f,setF]=React.useState(false);
const fs=f?{borderColor:'var(--plum)',boxShadow:'0 0 0 3px var(--focus-ring)'}:null;
const common={...field,...fs,placeholder,onFocus:()=>setF(true),onBlur:()=>setF(false),...rest};
let el;
if(as==='textarea')el=<textarea {...common} style={{...common.style,...field,...fs,minHeight:'110px',resize:'vertical'}}/>;
else if(as==='select')el=<select {...common} style={{...field,...fs}}>{options.map((o,i)=><option key={i}>{o}</option>)}</select>;
else el=<input type={type} {...common} style={{...field,...fs}}/>;
return <label style={{display:'block',...style}}>
{label&&<span style={{display:'block',fontFamily:'var(--font-body)',fontWeight:700,fontSize:'var(--text-sm)',color:'var(--deep-text)',marginBottom:'6px'}}>{label}{optional&&<span style={{fontWeight:400,color:'var(--mauve)'}}> (optional)</span>}</span>}
{el}
{hint&&<span style={{display:'block',fontFamily:'var(--font-body)',fontSize:'var(--text-xs)',color:'var(--mauve)',marginTop:'5px'}}>{hint}</span>}
</label>;
}
export function ConsentCheckbox({children,style,...rest}){
return <label style={{display:'flex',gap:'10px',alignItems:'flex-start',fontFamily:'var(--font-body)',fontSize:'var(--text-xs)',color:'var(--mauve)',lineHeight:1.55,cursor:'pointer',...style}}>
<input type="checkbox" {...rest} style={{marginTop:'2px',accentColor:'var(--plum)',width:'16px',height:'16px',flexShrink:0}}/>
<span>{children}</span>
</label>;
}
