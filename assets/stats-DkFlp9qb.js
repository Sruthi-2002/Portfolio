import{T as c}from"./tier-BW4wZsri.js";function u({R:e,W:r,G:E}){const t=document.createElement("pre");t.id="stats",t.setAttribute("aria-hidden","true"),document.body.append(t);const m=e.getContext().getExtension("WEBGL_debug_renderer_info"),$=String(e.getContext().getParameter(m?m.UNMASKED_RENDERER_WEBGL:e.getContext().RENDERER)).slice(0,44);let n=0,s=0,o=0,d=0,l=0;return a=>{if(n+=a,s++,o=Math.max(o,a),a>.036&&d++,l++,n<.5)return;const i=e.info;t.textContent=`${c.name}${c.pick?"":" (by itself)"}
${Math.round(s/n)} frames a second
slowest frame ${Math.round(o*1e3)} ms, slow ${d} of ${l}
${i.render.triangles.toLocaleString("en")} triangles
${i.render.calls} draw calls, ${i.programs.length} shaders${r.memory?`
${Math.round(r.memory.bytes/1e6)} MB of pictures`:""}
${e.domElement.width} x ${e.domElement.height}, step ${r.quality}
${$}`,n=s=o=0}}export{u as makeStats};
