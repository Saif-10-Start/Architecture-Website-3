import React from 'react';
export function Dialog({open,title,children,onClose}){
if(!open)return null;
return React.createElement('div',{style:{position:'fixed',inset:0,background:'rgba(20,19,16,0.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100}},
React.createElement('div',{style:{background:'var(--surface-card)',width:420,maxWidth:'90vw',padding:28,boxShadow:'var(--shadow-raised)',fontFamily:'var(--font-body)'}},
React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}},
React.createElement('span',{style:{fontFamily:'var(--font-display)',fontWeight:900,fontSize:20}},title),
React.createElement('span',{onClick:onClose,style:{cursor:'pointer',fontSize:20}},'×')),
children));
}
