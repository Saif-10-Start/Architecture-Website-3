import React from 'react';
export function IconButton({icon,size=36,variant='ghost',onClick,'aria-label':ariaLabel}){
const variants={ghost:{background:'transparent',color:'var(--color-black)'},filled:{background:'var(--color-black)',color:'var(--color-cream)'},outline:{background:'transparent',color:'var(--color-black)',boxShadow:'inset 0 0 0 1px var(--border-strong)'}};
return React.createElement('button',{onClick,'aria-label':ariaLabel,style:{width:size,height:size,display:'inline-flex',alignItems:'center',justifyContent:'center',border:'none',borderRadius:'var(--radius-none)',cursor:'pointer',...variants[variant]}},icon);
}
