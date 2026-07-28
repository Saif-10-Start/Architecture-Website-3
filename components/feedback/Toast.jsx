import React from 'react';
export function Toast({message,variant='default',onClose}){
const variants={default:{background:'var(--color-black)',color:'var(--color-cream)'},accent:{background:'var(--color-orange)',color:'var(--color-black)'}};
return React.createElement('div',{style:{display:'flex',alignItems:'center',gap:14,padding:'14px 18px',fontFamily:'var(--font-body)',fontSize:14,boxShadow:'var(--shadow-raised)',...variants[variant]}},
React.createElement('span',{style:{fontFamily:'var(--font-display)',fontWeight:900}},'+'),
React.createElement('span',{style:{flex:1}},message),
onClose&&React.createElement('span',{onClick:onClose,style:{cursor:'pointer',opacity:0.7}},'×'));
}
