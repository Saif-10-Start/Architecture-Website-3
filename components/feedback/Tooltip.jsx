import React from 'react';
export function Tooltip({label,children}){
const [show,setShow]=React.useState(false);
return React.createElement('span',{style:{position:'relative',display:'inline-flex'},onMouseEnter:()=>setShow(true),onMouseLeave:()=>setShow(false)},
children,
show&&React.createElement('span',{style:{position:'absolute',bottom:'120%',left:'50%',transform:'translateX(-50%)',background:'var(--color-black)',color:'var(--color-cream)',fontFamily:'var(--font-body)',fontSize:12,padding:'6px 10px',whiteSpace:'nowrap',zIndex:10}},label));
}
