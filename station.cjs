const fs = require('node:fs')
const ink='#100e35', mint='#79fff2', gold='#ffbc78', pink='#ff7795'
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(cls,content)=>`<g class="${cls}">${content}</g>`
function save(name,title,h,content){
 const sky=repeat(84,i=>box(i*173%416,i*i*31%29,1,1,i%3?'#8375bb':'#ffe4c4'))
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="${3*h}" viewBox="0 0 416 ${h}" shape-rendering="crispEdges">
<title>${title}</title>
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#100e35"/><stop offset=".65" stop-color="#562e82"/><stop offset="1" stop-color="#f56987"/></linearGradient></defs>
<style>
@media (prefers-reduced-motion:no-preference){
.scan{animation:scan 6s linear infinite alternate}
@keyframes scan{to{transform:translateX(342px)}}
.car{animation:ride 14s ease-in-out infinite alternate}
@keyframes ride{to{transform:translate(288px,-18px)}}
.glow{animation:glow 3s ease-in-out infinite alternate}
@keyframes glow{to{opacity:.3}}
.cloud{animation:drift 12s ease-in-out infinite alternate}
@keyframes drift{to{transform:translateX(42px)}}
}
</style>
${box(0,0,416,h,'url(#sky)')}${sky}
${content}
</svg>\n`
 fs.writeFileSync('assets/'+name+'.svg',svg)
}
function peaks(y,color,offset){
 return repeat(208,i=>{
   const x=i+offset
   const top=Math.round(y+Math.abs(x%38-19)*.9+Math.sin(x*.32)*4+Math.sin(x*3)*2)
   return box(i*2,top,2,100,color)
 })
}
function projects(){
 const waves=repeat(116,i=>{
   const a=Math.round(1+Math.abs(Math.sin(i*.34)*Math.cos(i*.12))*12)
   return box(35+i*3,20-a,2,a*2,i%29<14?mint:pink)
 })
 const leds=repeat(7,i=>box(9,7+i*4,5,2,i<3?gold:mint)+box(402,7+i*4,5,2,i<3?pink:mint))
 save('language','Language lab — scanning a two-colour waveform',40,
 box(22,3,372,34,'#8375bb')+box(24,5,368,30,ink)+leds+
 repeat(18,i=>box(36+i*20,5,1,30,'#302759'))+waves+
 group('scan',box(35,5,1,30,'white')+box(32,5,7,2,gold)+box(32,33,7,2,gold)))
 const car=box(53,21,2,6,ink)+box(44,26,20,12,ink)+box(45,27,18,9,pink)+box(47,28,6,5,'#fff2cd')+box(55,28,6,5,'#fff2cd')
 save('scout','JobScout — a cable car crosses the valley',48,
 peaks(12,'#754587',11)+peaks(23,'#392564',0)+peaks(35,ink,9)+
 path('M0 24L416 -2v1L0 25Z',ink)+group('car',car)+
 repeat(2,i=>box(24+355*i,0,4,48,ink)+box(18+355*i,1,16,3,ink)))
 const dome=path('M177 34v-9h3v-6h4v-5h6v-4h9V7h18v3h9v4h6v5h4v6h3v9Z',ink)
 save('lab','Digital Lab — mountain research station at twilight',48,
 '<circle cx="310" cy="18" r="12" fill="#ffdc98"/>'+
 group('cloud',box(271,20,55,2,pink)+box(282,17,26,3,pink))+
 peaks(14,'#734287',0)+peaks(25,'#362557',13)+peaks(35,ink,17)+
 dome+box(202,7,8,24,'#684487')+box(149,31,118,17,ink)+
 group('glow',repeat(14,i=>box(154+8*i,34,5,4,i%3?gold:mint))+box(207,4,2,3,pink)))
}
projects()

function village(html){
 const days = [...html.matchAll(/<td\b[^>]*>/g)].map(([tag])=>[
   tag.match(/data-date="([\d-]+)"/)?.[1],
   Number(tag.match(/data-level="([0-4])"/)?.[1])
 ]).filter(([date])=>date).sort(([a],[b])=>a.localeCompare(b)).slice(-364)
 if(days.length!==364 || days.some(([date,level],i)=>
   !Number.isInteger(level)||Date.parse(date)!==Date.parse(days[0][0])+86400000*i))
   throw Error('Expected 364 consecutive contribution days')
 const colors=['#3a3460','#98629b','#ee7089','#ffad62','#fff3a4']
 const houses=repeat(52,i=>{
   const x=8*i, y=Math.round(40+7*Math.sin(i*.31)+4*Math.cos(i*.48))
   const windows=repeat(7,j=>{
     const [date,level]=days[i*7+j]
     return `<g><title>${date} · level ${level}</title>${box(x+2,y+j*4,4,3,colors[level])}</g>`
   })
   return box(x,y-2,8,60,ink)+box(x,y-2,1,32,'#30214b')+box(x,y-3,8,1,'#ef8190')+box(x+1,y-4,6,1,'#c46085')+
     box(x+2,y-5,4,1,'#c46085')+box(x+3,y-7,2,2,ink)+windows
 })
 const range=days[0][0]+' to '+days.at(-1)[0]
 const active=days.filter(([,v])=>v).length
 const label=`${range}   /   ${active} active days`
 save('village','GitHub contributions from '+range+', '+active+' active days',98,
   '<circle cx="348" cy="15" r="8" fill="#fff2cd"/>'+
   group('glow',repeat(9,i=>box(15+i*43,3+i*7%10,3,1,gold)+box(16+i*43,2+i*7%10,1,3,gold)))+group('cloud',box(308,17,35,1,pink)+box(319,15,17,2,pink))+
   peaks(10,'#643c87',3)+peaks(19,'#35255d',17)+houses+
   box(0,80,416,18,ink)+
   `<text x="8" y="92" font-size="7" font-family="monospace" fill="#fff2cd">${label}</text>`+
   repeat(5,i=>box(350+i*12,86,9,6,colors[i])))
 console.log(label)
}
if(process.argv[2]) village(fs.readFileSync(process.argv[2],'utf8'))
