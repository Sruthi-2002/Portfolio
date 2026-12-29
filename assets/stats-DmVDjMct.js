import{T as c}from"./tier-BW4wZsri.js";function h({R:e,W:s,G:f}){const t=document.createElement("pre");t.id="stats",t.setAttribute("aria-hidden","true"),document.body.append(t);const l=e.getContext().getExtension("WEBGL_debug_renderer_info"),$=String(e.getContext().getParameter(l?l.UNMASKED_RENDERER_WEBGL:e.getContext().RENDERER)).slice(0,44);let n=0,a=0,o=0,m=0,d=0;return e.info.autoReset=!1,i=>{const r=e.info,u=r.render.triangles,E=r.render.calls;r.reset(),n+=i,a++,o=Math.max(o,i),i>.036&&m++,d++,!(n<.5)&&(t.textContent=`${c.name}${c.pick?"":" (by itself)"}
${Math.round(a/n)} frames a second
slowest frame ${Math.round(o*1e3)} ms, slow ${m} of ${d}
${u.toLocaleString("en")} triangles
${E} draw calls, ${r.programs.length} shaders${s.memory?`
${Math.round(s.memory.bytes/1e6)} MB of pictures`:""}
${e.domElement.width} x ${e.domElement.height}, step ${s.quality}
${$}`,n=a=o=0)}}export{h as makeStats};
