import React from 'react';
export function Input({label,placeholder,type='text',value,onChange,error}){
return React.createElement('label',{style:{display:'flex',flexDirection:'column',gap:6,fontFamily:'var(--font-body)',width:'100%'}},
label&&React.createElement('span',{style:{fontSize:11,fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--text-secondary)'}},label),
React.createElement('input',{type,placeholder,value,onChange,style:{fontFamily:'var(--font-body)',fontSize:15,padding:'12px 14px',border:'none',borderRadius:'var(--radius-none)',boxShadow:error?'inset 0 0 0 1.5px var(--color-coral)':'inset 0 0 0 1px var(--border-default)',background:'var(--surface-card)',outline:'none'}}),
error&&React.createElement('span',{style:{fontSize:12,color:'var(--color-coral)'}},error)
);
}
