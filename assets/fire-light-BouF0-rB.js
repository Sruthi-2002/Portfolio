import{C as e,n as f}from"./three.core-BhWT7_M0.js";const w={fwP:{value:new f(0,200,0)},fwC:{value:new e(0,0,0)}},n=`uniform vec3 fwP,fwC;vec3 fireAt(vec3 w,vec3 n){if(fwC.r+fwC.g+fwC.b<=0.)return vec3(0.);vec3 l=fwP-w;float d=length(l);return fwC*(.42+.58*max(dot(n,l)/d,0.))/(1.+d*d/32000.);}
`;export{n as F,w as f};
