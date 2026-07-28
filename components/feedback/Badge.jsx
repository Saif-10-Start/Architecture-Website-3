import React from 'react';
export function Badge({children,color='black'}){
const map={black:{background:'var(--color-black)',color:'var(--color-cream)'},coral:{background:'var(--color-coral)',color:'var(--color-black)'},orange:{background:'var(--color-orange)',color:'var(--color-black)'},sage:{background:'var(--color-sage)',color:'var(--color-black)'}};
return React.createElement('span',{style:{display:'inline-flex',alignItems:'center',padding:'3px 8px',fontFamily:'var(--font-body)',fontSize:11,fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',borderRadius:'var(--radius-sm)',...map[color]}},children);
}
