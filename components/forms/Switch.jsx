import React from 'react';
export function Switch({checked,onChange,label}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:10,fontFamily:'var(--font-body)',fontSize:14,cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(!checked),style:{width:38,height:20,background:checked?'var(--color-black)':'var(--color-stone)',position:'relative',transition:'background var(--duration-fast) var(--ease-standard)'}},
React.createElement('span',{style:{position:'absolute',top:2,left:checked?20:2,width:16,height:16,background:'var(--color-cream)',transition:'left var(--duration-fast) var(--ease-standard)'}})),
label);
}
