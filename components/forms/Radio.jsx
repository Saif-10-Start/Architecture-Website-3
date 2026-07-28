import React from 'react';
export function Radio({label,checked,onChange}){
return React.createElement('label',{style:{display:'inline-flex',alignItems:'center',gap:10,fontFamily:'var(--font-body)',fontSize:14,cursor:'pointer'}},
React.createElement('span',{onClick:()=>onChange&&onChange(),style:{width:18,height:18,borderRadius:'999px',boxShadow:'inset 0 0 0 1.5px var(--color-black)',display:'inline-flex',alignItems:'center',justifyContent:'center'}},checked&&React.createElement('span',{style:{width:9,height:9,borderRadius:'999px',background:'var(--color-black)'}})),
label);
}
