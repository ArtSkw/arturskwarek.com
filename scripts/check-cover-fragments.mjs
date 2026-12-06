// Gate for docs/MOTION.md (Framing: no fragments): finds a layer of another shot showing as a thin
// strip at a cover card's edge while a shot rests (≥ 400 ms in a row), for every animated cover.
// Needs the dev server (npm run dev, :4321) and a Chromium with remote debugging, e.g.
//   chrome-headless-shell --remote-debugging-port=9333 about:blank
// then: node scripts/check-cover-fragments.mjs ws://localhost:9333/devtools/page/<id> 1440   (and 390)
// A new cover: add [name, root selector, layer selector] to `covers`.
const [cdpUrl, W='1440'] = process.argv.slice(2);
const ws = new WebSocket(cdpUrl); let id=0;
const send=(m,p={})=>new Promise(r=>{const my=++id;const hh=e=>{const x=JSON.parse(e.data);if(x.id!==my)return;ws.removeEventListener("message",hh);r(x.result??x.error)};ws.addEventListener("message",hh);ws.send(JSON.stringify({id:my,method:m,params:p}))});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
await new Promise(r=>ws.addEventListener("open",r,{once:true}));
const w=+W, m=w<500;
await send("Emulation.setDeviceMetricsOverride",{width:w,height:m?844:1000,deviceScaleFactor:1,mobile:m});
// a phone is a touch screen: no hover; on phones the card has no caption bar (the cover fills it)
await send("Emulation.setEmulatedMedia",{features:[{name:'hover',value:m?'none':'hover'},{name:'pointer',value:m?'coarse':'fine'}]});
await send("Emulation.setTouchEmulationEnabled",{enabled:m,maxTouchPoints:m?5:1});
await send("Page.navigate",{url:'http://localhost:4321/'}); await wait(5000);
const covers=[['Docplanner','[data-dwc]','.fr'],['Twisto','.cv',':scope > .el'],['Schneider','[data-scv]',":scope .el:not([data-k^='b-wipe'])"],['Cash','[data-cv]',':scope .cv-o, :scope .cv-deck > .kd'],['Payments','[data-dpc]',":scope > [data-k='desk'], :scope > [data-k='ph'], :scope > [data-k='mob'] > [data-k='D'], :scope > [data-k='mob'] > [data-k='avD'], :scope > [data-k='pmob'] > [data-k='avP']"]];
for (const [name,rootSel,laySel] of covers) {
  const r=await send("Runtime.evaluate",{returnByValue:true,expression:`(()=>{
    const R=document.querySelector(${JSON.stringify(rootSel)}); const rc=R.getBoundingClientRect();
    const anims=document.getAnimations().filter(a=>R.contains(a.effect.target)); if(!anims.length) return 'no anims';
    const D=anims[0].effect.getTiming().duration; const lays=[...R.querySelectorAll(${JSON.stringify(laySel)})];
    const op=e=>{let o=1,n=e;while(n&&n!==R){o*=+getComputedStyle(n).opacity;n=n.parentElement}return o};
    const runs={}; const out=[];
    for(let t=0;t<D;t+=100){ anims.forEach(a=>{a.pause();a.currentTime=t});
      for(const L of lays){ const k=L.dataset.e||L.dataset.k; const b=L.getBoundingClientRect();
        const iw=Math.min(b.right,rc.right)-Math.max(b.left,rc.left), ih=Math.min(b.bottom,rc.bottom)-Math.max(b.top,rc.top);
        const sliver = op(L)>0.02 && iw>0.5 && ih>0.5 && (iw<0.15*rc.width || ih<0.15*rc.height);
        if(sliver){ (runs[k] ||= []).push(t) } else if(runs[k]){ if(runs[k].length>=4) out.push(k+' '+runs[k][0]+'–'+runs[k].at(-1)+' ms'); delete runs[k]; } } }
    for(const k in runs) if(runs[k].length>=4) out.push(k+' '+runs[k][0]+'–'+runs[k].at(-1)+' ms');
    return out.length? out.join('; ') : 'clean';
  })()`});
  console.log(W, name, r.result?.value ?? JSON.stringify(r).slice(0,300));
}
ws.close();
