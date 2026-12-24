// Draws the engraved balloon of the Skills section and saves it as transparent layers in public/images/skills.
// Everything is generated: change a number, then run `node scripts/draw-balloon.mjs`.
// components/skills/scene.ts places the layers; keep LAYERS there in step with the boxes here.
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
const N=n=>Array.from({length:n},(_,i)=>i), f=v=>v.toFixed(2), cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
// a line whose thickness carries the light, like a burin cut: pts = [x, y, thickness]
const cut=(pts)=>{let o='',run=[];const flush=()=>{if(run.length>1){const a=[],b=[];run.forEach(([x,y,t],i)=>{const p=run[Math.max(0,i-1)],q=run[Math.min(run.length-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*t/2,ny=dx/l*t/2;a.push(`${f(x+nx)} ${f(y+ny)}`);b.push(`${f(x-nx)} ${f(y-ny)}`)});o+=`M${a.join('L')}L${b.reverse().join('L')}Z`}run=[]}
  for(const p of pts){if(p[2]>.02)run.push(p);else flush()}flush();return o}
const ink=(d,c='#fff',o=1)=>`<path d="${d}" fill="${c}" fill-opacity="${o}"/>`
const line=(d,w=1,o=1,c='#fff',fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}"/>`
const mask=d=>`<path d="${d}" fill="#000"/>`
const bez=(a,b,c,d,t)=>{const u=1-t;return [0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])}

// ---------------------------------------------------------------- envelope (centre 0,0)
const prof=[...N(60).map(i=>bez([0,-300],[172,-300],[300,-156],[300,16],i/60)),...N(71).map(i=>bez([300,16],[300,178],[128,300],[46,400],i/70))]
const outline=()=>'M'+[...prof.map(([r,y])=>`${f(r)} ${f(y)}`),...prof.slice().reverse().map(([r,y])=>`${f(-r)} ${f(y)}`)].join('L')+'Z'
const envelope=(warm=1)=>{
  // walk down the profile in even steps
  const rows=[];let acc=0;for(let i=1;i<prof.length;i++){const [r0,y0]=prof[i-1],[r1,y1]=prof[i],l=Math.hypot(r1-r0,y1-y0);let d=0;while(acc+l-d>=5.6){const s=5.6-acc;d+=s;acc=0;const t=d/l;rows.push([r0+(r1-r0)*t,y0+(y1-y0)*t,Math.atan2(-(r1-r0),(y1-y0))])}acc+=l-d}
  const light=[-.5,.5,.707];let o=mask(outline()),glow=''
  for(const [r,y,slope] of rows){const pts=[],hot=[]
    for(let a=-90;a<=90;a+=1.25){const th=a*Math.PI/180,gore=(a+90)/15,g=(gore%1)*2-1,k=Math.floor(gore)
      const puff=th+g*.42,up=Math.sin(-slope)*-1,c=Math.cos(slope)
      let I=Math.max(0,Math.sin(puff)*c*light[0]+ -up*light[1]*-1*-1+Math.cos(puff)*c*light[2])
      let tone=k%2?1:.42
      const belt=y>-34&&y<46
      if(belt){tone=k%2?.16:1}
      if(Math.abs(y+34)<3.2||Math.abs(y-46)<3.2||Math.abs(y+44)<3||Math.abs(y-56)<3)tone=.95
      const seam=Math.min(1,(1-Math.abs(g))*13)
      const t=(.3+4.3*Math.pow(I,1.3)*tone)*seam*cl(Math.abs(Math.cos(slope))*1.05+.08,.12,1)
      const p=[r*Math.sin(th),y-.1*r*Math.cos(th),t];pts.push(p)
      const w=warm*cl((y-215)/185)*Math.exp(-(th*th)/.6);if(w>.03)hot.push([p[0],p[1],t*.4+w*3.2*seam])}
    o+=ink(cut(pts));if(hot.length)glow+=cut(hot)}
  o+=`<g opacity=".8">${ink(glow,'#ffb454')}</g>`
  // crown ring, skirt and mouth
  o+=line(outline(),1.6)
  const sk='M-46 398C-47 414 -44 426 -40 436Q0 428 40 436C44 426 47 414 46 398Q0 388 -46 398Z'
  o+=mask(sk)+line(sk,1.3)+N(15).map(i=>{const u=(i-7)/7.4;return ink(cut([[46*u,390+8*u*u,.4],[45*u,412+4*u*u,1.5*(1-u*.6)],[40*u,429+6*u*u,.4]]),i%2?'#fff':'#ffb454')}).join('')
  return o}

// ---------------------------------------------------------------- basket
const TOP=560,BOT=650,HW=y=>63-(y-TOP)/90*7
/** part: 'stakes' | 'weave' | 'finish', or everything */
const basket=(lw=1,part)=>{
  let o='';const all=!part;const rows=20,stakes=30,h=(BOT-TOP-6)/rows
  if(all||part==='weave')o+=mask(`M-63 ${TOP}L63 ${TOP}L56 ${BOT}L-56 ${BOT}Z`)
  const X=(i,y)=>HW(y)*Math.sin((i/stakes-.5)*2.5)/Math.sin(1.25)
  if(part==='stakes')for(const i of N(stakes+1)){const lean=(rnd()-.5)*3,tall=10+rnd()*14;o+=ink(cut([[X(i,BOT-4),BOT-4,1.3],[X(i,TOP)+lean*.4,TOP+4,1.1],[X(i,TOP)*1.05+lean,TOP-tall,.5]]))}
  if(all||part==='weave')for(let r=0;r<rows;r++){const y=TOP+3+r*h+h/2
    for(let i=-(r%2);i<stakes;i+=2){const a=cl(i,0,stakes),b=cl(i+2,0,stakes);if(b<=a)continue
      const x0=X(a,y),x1=X(b,y),u=(x0+x1)/2/60,I=.35+.65*cl(1-Math.pow((u+.35)/1.15,2))
      o+=ink(cut(N(7).map(j=>{const t=j/6;return [x0+(x1-x0)*t,y+1.2*(u*u)*-1-Math.sin(t*Math.PI)*.5,.35+Math.sin(t*Math.PI)*h*.74*I]})))}}
  const plait=(y,w,s,hh)=>N(s).map(i=>{const x=-w+(i+.5)*2*w/s,u=x/w,I=.45+.55*cl(1-Math.pow(u+.3,2));return ink(cut([[x-2.6,y+hh/2,.3],[x-.9,y+hh*.12,2.3*I],[x+.9,y-hh*.12,2.3*I],[x+2.6,y-hh/2,.3]]))}).join('')
  if(all||part==='finish'){o+=mask(`M-67 ${TOP-5}L67 ${TOP-5}L67 ${TOP+4}L-67 ${TOP+4}Z`)+line(`M-65 ${TOP-5}L65 ${TOP-5}Q69 ${TOP-.5} 65 ${TOP+4}L-65 ${TOP+4}Q-69 ${TOP-.5} -65 ${TOP-5}Z`,.7*lw)+plait(TOP-.5,64,38,8)}
  if(all||part==='weave')o+=mask(`M-60 ${BOT-4}L60 ${BOT-4}L59 ${BOT+5}L-59 ${BOT+5}Z`)+line(`M-59 ${BOT-4}L59 ${BOT-4}L58 ${BOT+5}L-58 ${BOT+5}Z`,.8*lw)+plait(BOT+.5,57,34,7)
  if(all||part==='finish')for(const x of [-30,30]){const s=x*.93;o+=mask(`M${x-3.4} ${TOP+4}L${x+3.4} ${TOP+4}L${s+3.4} ${BOT-4}L${s-3.4} ${BOT-4}Z`)+line(`M${x-3.4} ${TOP+4}L${s-3.4} ${BOT-4}M${x+3.4} ${TOP+4}L${s+3.4} ${BOT-4}`,.7*lw)+line(`M${x-2.2} ${TOP+5}L${s-2.2} ${BOT-5}M${x+2.2} ${TOP+5}L${s+2.2} ${BOT-5}`,.35*lw,.8,'#fff')+`<rect x="${x-5}" y="${TOP+26}" width="9.4" height="8" rx="1.4" fill="#000" stroke="#fff" stroke-width="${.8*lw}"/>`+line(`M${x-.3} ${TOP+26}L${x-.3} ${TOP+31}`,.7*lw)}
  return o}
const bags=(lw)=>[-1,1].map(s=>[0,1].map(j=>{const x=s*(68+j*1.5-(j?3:0)),y=TOP+14+j*34;const d=`M${x-3} ${y}C${x-9} ${y+5} ${x-9} ${y+22} ${x-5} ${y+25}L${x+5} ${y+25}C${x+9} ${y+22} ${x+9} ${y+5} ${x+3} ${y}Z`
  return line(`M${s*62} ${y-9}Q${x} ${y-12} ${x} ${y}`,.7*lw)+mask(d)+line(d,.8*lw)+line(`M${x-3.6} ${y+1.6}L${x+3.6} ${y+1.6}`,1.1*lw)+N(6).map(i=>ink(cut([[x-6+i*1.7,y+7+Math.abs(i-2)*.6,.1],[x-6.4+i*1.7,y+15,.95-i*.12],[x-5.6+i*1.5,y+23,.1]]))).join('')}).join('')).join('')

// ---------------------------------------------------------------- burner and frame
const FR=480
const coil=(x,lw)=>{let o=`<rect x="${x-10}" y="${FR-27}" width="20" height="26" fill="#000"/>`
  for(const i of N(8)){const y=FR-25+i*3.1;o+=ink(cut(N(13).map(j=>{const a=Math.PI*(j/12),u=-Math.cos(a);return [x+u*(8.6+i*.22),y+Math.sin(a)*1.9,.35+1.6*cl(1-Math.pow((u+.35)/1.1,2))]})))}
  o+=`<ellipse cx="${x}" cy="${FR-25.5}" rx="8.6" ry="2" fill="#000" stroke="#fff" stroke-width="${.7*lw}"/>`
  return o+line(`M${x-7} ${FR-1}L${x-5} ${FR+7}L${x+5} ${FR+7}L${x+7} ${FR-1}`,.8*lw,1,'#fff','#000')+line(`M${x} ${FR+7}L${x} ${FR+12}M${x-4} ${FR+12}L${x+4} ${FR+12}`,1.1*lw)}
const posts=(lw)=>[-1,1].map(s=>{const a=[s*58,TOP-3],b=[s*50,FR+2];const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  let o=line(`M${a}L${b}`,5*lw)+line(`M${a}L${b}`,3.6*lw,1,'#000');for(const i of N(26)){const [x,y]=at((i+.5)/26);o+=line(`M${f(x-1.9)} ${f(y+1)}L${f(x+1.9)} ${f(y-1)}`,.55*lw,s<0?.95:.6)}
  return o}).join('')
const frame=(lw)=>{let o=posts(lw)
  // hoses to the burner
  o+=line(`M-55 ${TOP-6}C-40 ${FR+42} -30 ${FR+22} -15 ${FR+12}M55 ${TOP-6}C40 ${FR+42} 30 ${FR+22} 15 ${FR+12}`,1.5*lw)
  o+=`<rect x="-54" y="${FR-3}" width="108" height="6" rx="3" fill="#000" stroke="#fff" stroke-width="${.9*lw}"/>`+ink(cut([[-51,FR-1,.3],[-20,FR-1,1.3*lw],[20,FR-1,.7*lw],[51,FR-1,.2]]))
  for(const x of [-52,-28,28,52])o+=`<circle cx="${x}" cy="${FR}" r="3.4" fill="#000" stroke="#fff" stroke-width="${.8*lw}"/><circle cx="${x}" cy="${FR}" r="1.1" fill="#fff"/>`
  return o+coil(-15,lw)+coil(15,lw)+`<circle cx="0" cy="${FR+11}" r="4.6" fill="#000" stroke="#fff" stroke-width="${.8*lw}"/>`+line(`M0 ${FR+11}L2.4 ${FR+8.6}M0 ${FR+3}L0 ${FR+6.4}`,.7*lw)}
// each billow is a disc of concentric cuts, lit from the upper left and dissolving downwards
const billow=(x,y,r,step=5)=>{let d='';const n=Math.floor(r*.92/step),tilt=rnd()*.25
  for(const j of N(n)){const q=r-j*step-1,fade=Math.pow(1-j/n,.9),pts=[];const a0=168-j*1.2,a1=372+j*.8
    for(let a=a0;a<=a1;a+=Math.max(2.5,150/q)){const t=a*Math.PI/180,u=(a-a0)/(a1-a0),lit=cl(Math.cos(t-(232+tilt*60)*Math.PI/180)*.62+.4),wob=1+.012*Math.sin(t*9+j)
      pts.push([x+Math.cos(t)*q*wob,y+Math.sin(t)*q*wob,(.2+step*.74*Math.pow(lit,1.5)*fade)*Math.min(1,u*5,(1-u)*5)])}
    d+=cut(pts)}
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#000"/>`+ink(d)}
const cloud=(cx,cy,puffs,step,o=1)=>`<g opacity="${o}">${puffs.map(([x,y,r])=>billow(cx+x,cy+y,r,step)).join('')}</g>`
const bank=(y,x0,x1,r0,r1,step,o)=>{let p=[];for(let x=x0;x<x1;){const r=r0+rnd()*(r1-r0);p.push([x,y+rnd()*r0*.5,r]);x+=r*(.75+rnd()*.35)}p.sort((a,b)=>b[2]-a[2]);p=[...p,...p.filter((_,i)=>i%2).map(([x,yy,r])=>[x+r*.7,yy+r*.55,r*.62])];return cloud(0,0,p,step,o)}
const moon=(x,y,r)=>{let d='';for(let yy=-r;yy<=r;yy+=3.1)d+=cut(N(41).map(i=>{const u=i/20-1,px=u*r,g=(a,b,s)=>Math.exp(-(((px/r-a)**2+(yy/r-b)**2)/s));return [x+px,y+yy,.3+2.6*cl(1.02-Math.pow(cl(px/r+.45,0,2)/1.35,2.2))*(1-.6*g(-.25,-.3,.05)-.55*g(.12,.12,.07)-.5*g(-.4,.35,.03)-.4*g(.3,-.35,.03))]}))
  return `<clipPath id="moon"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r+14}" fill="#000"/><g clip-path="url(#moon)">${ink(d)}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="1.1"/>`}
const ridge=(base,amp,x0,x1,seedling,step,o)=>{const keep=seed;seed=seedling
  // peaks by midpoint displacement, shaded on the side away from the light
  let h=[.35,.8,.3,.95,.42,.7,.2,.6,.3];for(const lv of N(5)){const nx=[];h.forEach((v,i)=>{nx.push(v);if(i<h.length-1)nx.push((v+h[i+1])/2+(rnd()-.5)*.34/Math.pow(1.9,lv))});h=nx}
  const H=x=>{const u=(x-x0)/(x1-x0)*(h.length-1),i=Math.min(h.length-2,Math.max(0,Math.floor(u)));return amp*Math.max(.04,h[i]+(h[i+1]-h[i])*(u-i))};let top=[],d=''
  for(let x=x0;x<=x1;x+=step/2)top.push([x,base-H(x)])
  const w=(x1-x0)/60;for(let x=x0;x<=x1;x+=step){const y=base-H(x),fall=cl((H(x-w)-H(x+w))/(w*1.6)),l=H(x)*(.18+.62*fall);d+=cut([[x,y,(.1+.42*fall)*step],[x+l*.16,y+l*.45,(.08+.4*fall)*step],[x+l*.42,y+l,.03]])}
  seed=keep;const p='M'+top.map(a=>a.map(f)).join('L');return `<g opacity="${o}">`+mask(p+`L${x1} ${base}L${x0} ${base}Z`)+line(p,step*.2)+ink(d)+'</g>'}
const ground=(x0,x1,lw)=>{const y0=655;let d='';for(const i of N(17)){const y=y0+i*i*.42+i*2.2;let x=x0;while(x<x1){const l=30+rnd()*150,g=8+rnd()*(20+i*8);const mid=x+l/2,shadow=Math.abs(mid-6)<95&&i<5;if(!shadow)d+=cut([[x,y,.05],[mid,y,(.5+i*.07)*lw],[x+l,y,.05]]);x+=l+g}}
  let grass='';for(let i=0;i<34;i++){const x=x0+rnd()*(x1-x0),y=y0+rnd()*36;if(Math.abs(x)<110)continue;grass+=N(4).map(j=>cut([[x+j*1.4,y,.7*lw],[x+j*1.4+(j-1.5)*1.2,y-4,.5*lw],[x+j*1.4+(j-1.5)*3,y-7-rnd()*4,.05]])).join('')}
  return `<rect x="${x0}" y="${y0}" width="${x1-x0}" height="400" fill="#000"/>`+ink(d,'#fff',.85)+ink(grass,'#fff',.9)}

const rope=(lw)=>{let o=''
  o+=N(7).map(i=>`<ellipse cx="-104" cy="${653-i*2.5}" rx="${16-i*.3}" ry="4.4" fill="#000" stroke="#fff" stroke-width="${.75*lw}"/>`+N(9).map(k=>{const a=(20+k*17.5)*Math.PI/180,x=-104-Math.cos(a)*(16-i*.3),y=653-i*2.5+Math.sin(a)*4.4;return line(`M${f(x-.5)} ${f(y+.6)}l1.1 -1.5`,.45*lw,.9)}).join('')).join('')+`<ellipse cx="-104" cy="637.6" rx="8" ry="2" fill="#000" stroke="#fff" stroke-width="${.7*lw}"/>`+line('M-90 654C-82 660 -78 652 -70 658',1.7*lw)
  return o}

// name: [x, y, width, height, pixels per unit, artwork]. Coordinates: envelope centred on 0,0, ground at 655.
const LAYERS = {
  'near-ground': [-330, 585, 660, 205, 3.6, () => { seed = 11; return ridge(655, 46, -330, 330, 77, 1.5, .6) + ground(-330, 330, .8) }],
  'far-ground': [-1100, 385, 2200, 400, 1.6, () => { seed = 5; return ridge(655, 250, -1100, 1100, 31, 4.4, .42) + ridge(655, 120, -1100, 1100, 1234, 3.6, .8) + ground(-1100, 1100, 1.7) }],
  rope: [-124, 630, 60, 34, 6, () => rope(.8)],
  stakes: [-76, 530, 152, 120, 6, () => { seed = 11; return basket(.7, 'stakes') }],
  weave: [-70, 550, 140, 110, 6, () => basket(.7, 'weave')],
  finish: [-86, 550, 172, 110, 6, () => basket(.7, 'finish') + bags(.8)],
  frame: [-66, 448, 132, 112, 6, () => frame(.8)],
  rig: [-86, 448, 172, 212, 2.6, () => frame(1.1) + basket(1.1) + bags(1.1)],
  envelope: [-306, -306, 612, 750, 2, () => envelope(1)],
  moon: [-90, -90, 180, 180, 2, () => moon(0, 0, 78)],
  'cloud-a': [-125, -80, 250, 150, 2, () => { seed = 9; return cloud(0, 0, [[-70, 6, 40], [70, 8, 44], [0, -8, 60], [-34, 22, 34], [40, 26, 36]], 4.6) }],
  'cloud-b': [-105, -70, 210, 130, 2, () => { seed = 21; return cloud(0, 0, [[-58, 8, 34], [58, 6, 30], [4, -6, 48], [-24, 20, 28], [34, 20, 26]], 4.4) }],
  'bank-back': [-1100, 600, 2200, 220, 1.4, () => { seed = 3; return bank(700, -1160, 1160, 44, 84, 4.8, .5) }],
  'bank-front': [-1100, 660, 2200, 260, 1.4, () => { seed = 4; return bank(800, -1180, 1180, 70, 128, 5.4, 1) }],
}
const dir = new URL('../public/images/skills/', import.meta.url)
await mkdir(dir, { recursive: true })
await Promise.all(Object.entries(LAYERS).map(async ([name, [x, y, w, h, k, art]]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w * k}" height="${h * k}" stroke-linecap="round" stroke-linejoin="round">${art()}</svg>`
  const { size } = await sharp(Buffer.from(svg), { unlimited: true }).webp({ quality: 72, alphaQuality: 80, effort: 5 }).toFile(new URL(`${name}.webp`, dir).pathname)
  console.log(name.padEnd(12), `${Math.round(size / 1024)} KB`)
}))
