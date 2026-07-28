import React from 'react';
function PrimaryButton({size,disabled,children,onClick,style}){
const ref=React.useRef(null);
const [filled,setFilled]=React.useState(false);
const [edge,setEdge]=React.useState({fx:'0%',fy:'-100%'});
const sizes={sm:{padding:'8px 14px',fontSize:13},md:{padding:'12px 20px',fontSize:15},lg:{padding:'16px 28px',fontSize:17}};
const computeEdge=e=>{
const rect=ref.current.getBoundingClientRect();
const top=(e.clientY-rect.top)<rect.height/2;
return top?{fx:'0%',fy:'-100%'}:{fx:'0%',fy:'100%'};
};
const onEnter=e=>{if(disabled)return;setEdge(computeEdge(e));requestAnimationFrame(()=>setFilled(true))};
const onLeave=e=>{if(disabled)return;setEdge(computeEdge(e));setFilled(false)};
return React.createElement('button',{ref,disabled,onClick,onMouseEnter:onEnter,onMouseLeave:onLeave,style:{position:'relative',overflow:'hidden',fontFamily:'var(--font-display)',fontWeight:700,letterSpacing:'0.02em',background:'transparent',border:'2px solid var(--accent-primary)',color:filled?'var(--color-cream)':'var(--accent-primary)',cursor:disabled?'default':'pointer',borderRadius:filled?'inherit':'2px',boxShadow:'none',transition:'color 0.35s ease 0.05s, border-radius 0.4s cubic-bezier(0.22,1,0.36,1)',display:'inline-flex',alignItems:'center',gap:8,opacity:disabled?0.4:1,...sizes[size],...style}},
React.createElement('span',{style:{position:'absolute',inset:'-2px',background:'var(--accent-primary)',transform:`translate(${filled?'0%':edge.fx}, ${filled?'0%':edge.fy})`,transition:'transform 0.4s cubic-bezier(0.22,1,0.36,1)',zIndex:0}}),
React.createElement('span',{style:{position:'relative',zIndex:1,display:'inline-flex',alignItems:'center',gap:8}},children));
}
export function Button({variant='primary',size='md',disabled=false,children,onClick,style}){
if(variant==='primary')return React.createElement(PrimaryButton,{size,disabled,children,onClick,style});
const base={fontFamily:'var(--font-display)',fontWeight:700,letterSpacing:'0.02em',border:'none',borderRadius:'var(--radius-none)',cursor:disabled?'default':'pointer',transition:'transform var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard)',opacity:disabled?0.4:1,display:'inline-flex',alignItems:'center',gap:8};
const sizes={sm:{padding:'8px 14px',fontSize:13},md:{padding:'12px 20px',fontSize:15},lg:{padding:'16px 28px',fontSize:17}};
const variants={
accent:{background:'var(--accent-primary)',color:'var(--color-cream)',boxShadow:'inset 0 0 0 2px var(--color-cream)'},
secondary:{background:'transparent',color:'var(--color-black)',boxShadow:'inset 0 0 0 2px var(--color-black)'},
ghost:{background:'transparent',color:'var(--color-black)'}
};
return React.createElement('button',{disabled,onClick,style:{...base,...sizes[size],...variants[variant],...style},
onMouseDown:e=>{if(!disabled)e.currentTarget.style.transform='scale(0.98)'},
onMouseUp:e=>{e.currentTarget.style.transform='scale(1)'},
onMouseLeave:e=>{e.currentTarget.style.transform='scale(1)'}
},children);
}
