import React from 'react';
export function Card({title,meta,children,image,style}){
return React.createElement('div',{style:{background:'var(--surface-card)',boxShadow:'var(--shadow-card)',border:'1px solid var(--border-default)',display:'flex',flexDirection:'column',fontFamily:'var(--font-body)',...style}},
image&&React.createElement('img',{src:image,style:{width:'100%',height:180,objectFit:'cover'}}),
React.createElement('div',{style:{padding:18,display:'flex',flexDirection:'column',gap:8}},
meta&&React.createElement('span',{style:{fontSize:11,fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase',color:'var(--text-secondary)'}},meta),
title&&React.createElement('span',{style:{fontFamily:'var(--font-display)',fontWeight:900,fontSize:18,letterSpacing:'-0.01em'}},title),
children));
}
