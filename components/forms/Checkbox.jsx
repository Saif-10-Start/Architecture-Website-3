import React from 'react';
export function Checkbox({label,checked,onChange}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:10,fontFamily:'var(--font-body)',fontSize:14,cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(!checked),style:{width:18,height:18,boxShadow:'inset 0 0 0 1.5px var(--color-black)',background:checked?'var(--color-black)':'transparent',display:'inline-flex',alignItems:'center',justifyContent:'center',color:'var(--color-cream)',fontSize:12,fontWeight:900}},checked?'+':''),
label);
}
