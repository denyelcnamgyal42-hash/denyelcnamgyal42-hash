const fs = require('node:fs')
let seed = 42
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 400 140" role="img" aria-labelledby="title">
<title id="title">Denyel — Himalayan radio observatory at twilight</title>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#100e35"/><stop offset=".43" stop-color="#472777"/><stop offset=".7" stop-color="#ee637f"/><stop offset=".88" stop-color="#ffbc78"/></linearGradient>
<style>
@media (prefers-reduced-motion:no-preference){
.star{animation:blink 3s infinite alternate}
.wave{animation:signal 4s infinite}
.meteor{animation:fly 9s infinite}
@keyframes blink{to{opacity:.15}}
@keyframes signal{0%,58%,100%{opacity:0}20%{opacity:1}}
@keyframes fly{0%{opacity:0;transform:translate(55px,-22px)}6%{opacity:1}14%,100%{opacity:0;transform:translate(-45px,18px)}}
}
</style></defs>
<rect width="400" height="140" fill="url(#sky)"/>
<g shape-rendering="crispEdges">\n`
function rect(x,y,w,h,c,attr=''){
  svg += `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}Z" ${attr}/>\n`
}
for(let i=0;i<150;i++){
  const x=Math.floor(random()*400), y=Math.floor(random()*70)
  if(x<202 && y>17) continue
  svg+=`<g class="star" style="animation-delay:-${i%31/10}s">`
  rect(x,y,1,1,'#feeef6')
  if(i%12===0){rect(x-1,y,3,1,'#fff');rect(x,y-1,1,3,'#fff')}
  svg+='</g>'
}
svg+='<path class="meteor" opacity="0" stroke="#fff" d="M213 37l15 -6"/>'
for(let y=-25;y<=25;y++){
  if(y>4 && y%5===0) continue
  const r=Math.round(Math.sqrt(650-y*y))
  rect(252-r,81+y,r*2,1,'#fff7b3')
}
for(let i=0;i<45;i++)rect(Math.floor(random()*400),85+Math.floor(random()*14),Math.floor(random()*42)+4,1,'#ffb299','opacity=".45"')
const ink='#0c0b26'
function ridge(points,base,light){
  let d='M0 140', snow='',j=1,noise=0
  for(let x=0;x<400;x++){
    if(x>points[j][0])j++
    const [a,b]=points[j-1], [c,e]=points[j]
    noise=noise*.76+random()*3-1.5
    const y=Math.round(b+(e-b)*(x-a)/(c-a)+noise)
    d+=`H${x}V${y}`
    if(light && e<b) snow+=`M${x} ${y}h1v${Math.floor(random()*5+1+(x-a)*.13)}h-1Z`
  }
  svg+=`<path fill="${base}" d="${d}H400V140Z"/><path fill="${light}" d="${snow}"/>`
}
ridge([[0,91],[32,106],[82,86],[120,105],[172,89],[189,96],[221,68],[237,86],[249,79],[281,104],[340,71],[360,83],[400,62]],'#733d87','#ff9e97')
ridge([[0,105],[43,93],[108,120],[157,102],[180,108],[209,94],[241,115],[282,89],[305,105],[400,84]],'#392564','#985189')
ridge([[0,114],[96,129],[165,118],[202,128],[288,103],[353,105],[400,95]],'#201842',null)
for(let i=0;i<115;i++)rect(Math.floor(random()*260),124+Math.floor(random()*14),1,1,'#ffae71','class="star"')
ridge([[0,120],[100,143],[193,149],[270,118],[290,115],[365,113],[400,104]],ink,null)
function pine(x,y,h){
  rect(x,y,1,h,ink)
  for(let i=1;i<5;i++){
    const w=Math.ceil(i*h/24),t=Math.round(y+i*h/5)
    svg+=`<path fill="${ink}" d="M${x} ${t-h/5}l${w} ${h/3}h-${2*w}Z"/>`
  }
}
for(let i=0;i<32;i++)pine(i*3,93+i*1.6+random()*14,36)
for(let i=0;i<11;i++)pine(367+i*3,85+random()*17-i,36)
rect(282,108,75,12,ink)
rect(287,102,25,8,ink)
for(let i=0;i<9;i++)rect(288+i*7,111,4,2,i%3?'#ffb061':'#fd647a')
svg+=`</g>
<g fill="${ink}">
<path d="M307 109l14-36h6l13 36h-8l-9-26-9 26z"/>
<path d="M292 79Q350 100 348 34Z"/>
<path fill="#fd98ac" d="M291 78l57-45-54 47z"/>
<path fill="none" stroke="${ink}" stroke-width="1.8" d="M298 72l2-39 40 9M300 33l21 25"/>
<circle cx="300" cy="33" r="4"/>
<circle cx="299" cy="32" r="2" fill="#ffcd88" class="star"/>
</g>
<g fill="none" stroke="#79fff2" stroke-width="1.6" stroke-linecap="round">`
for(let i=1;i<=3;i++){
  const r=i*8
  svg+=`<path opacity=".65" class="wave" style="animation-delay:${i*.35}s" d="M${300-r} 33a${r} ${r} 0 0 1 ${r} -${r}"/>`
}
svg+='</g>'
const letters={D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],N:[17,25,25,21,19,19,17],Y:[17,17,10,4,4,4,4],L:[16,16,16,16,16,16,31]}
for(const [dy,color] of [[3,'#bc4275'],[0,'#fff2cd']]){
  let d=''
  Array.from('DENYEL').forEach((letter,k)=>letters[letter].forEach((row,y)=>{
    for(let x=0;x<5;x++)if(row & (16>>x)) d+=`M${24+k*30+x*5} ${30+y*5+dy}h5v5h-5Z`
  }))
  svg+=`<path fill="${color}" d="${d}"/>`
}
svg+='<text x="25" y="81" fill="white" font-family="monospace" font-weight="bold" font-size="7" letter-spacing="1.6">SIGNALS FROM BHUTAN</text></svg>'
fs.writeFileSync('assets/observatory.svg', svg+'\n')
