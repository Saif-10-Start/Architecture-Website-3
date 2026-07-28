import React from 'react';
export function Tabs({tabs=[],active,onChange}){
const refs=React.useRef({});
const [indicator,setIndicator]=React.useState({left:0,width:0});
React.useEffect(()=>{
const el=refs.current[active];
if(el)setIndicator({left:el.offsetLeft,width:el.offsetWidth});
},[active,tabs]);
return React.createElement('div',{style:{position:'relative',display:'flex',gap:0,borderBottom:'1px solid var(--border-default)',fontFamily:'var(--font-body)'}},
tabs.map(t=>React.createElement('button',{key:t,ref:el=>refs.current[t]=el,onClick:()=>onChange&&onChange(t),style:{background:'none',border:'none',cursor:'pointer',padding:'12px 18px',fontSize:13,fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',color:active===t?'var(--color-black)':'var(--text-secondary)',transition:'color var(--duration-normal) var(--ease-standard)'}},t)),
React.createElement('div',{style:{position:'absolute',bottom:-1,left:indicator.left,width:indicator.width,height:2,background:'var(--color-black)',transition:'left var(--duration-normal) var(--ease-standard), width var(--duration-normal) var(--ease-standard)'}}));
}
