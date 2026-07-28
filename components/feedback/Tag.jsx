import React from 'react';
export function Tag({children,onRemove}){
return React.createElement('span',{style:{display:'inline-flex',alignItems:'center',gap:6,padding:'6px 12px',fontFamily:'var(--font-body)',fontSize:13,borderRadius:'var(--radius-full)',boxShadow:'inset 0 0 0 1px var(--border-default)',background:'var(--surface-card)'}},
children,onRemove&&React.createElement('span',{onClick:onRemove,style:{cursor:'pointer',fontWeight:900,color:'var(--text-secondary)'}},'×'));
}
