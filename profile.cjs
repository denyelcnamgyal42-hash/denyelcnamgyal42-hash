const fs = require('node:fs')
const root = 'https://github.com/denyelcnamgyal42-hash'
const bg = '#100e35', cyan = '#63f6ec', pink = '#ff85ba', white = '#faf5ff', muted = '#c2bfdf'
const mono = 'Consolas,monospace'
const text = (x,y,s,size=18,color=white,weight=400,font=mono) =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}" font-weight="${weight}">${s}</text>`
const line = (d,c,w=1) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
function panel(id,width,height,body,alt,url){
  const file = `assets/profile/${id}.svg`
  fs.writeFileSync(file,`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<title>${alt}</title><rect width="100%" height="100%" fill="${bg}"/>
${body}
</svg>\n`)
  const img = `<img src="./${file}" width="${Math.round(width/8.8)}%" align="top" alt="${alt}">`
  return url ? `<a href="${url}">${img}</a>` : img
}
fs.mkdirSync('assets/profile',{recursive:true})
function terrain(){
  let art = `<defs><linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffcb86"/><stop offset="1" stop-color="#fc4b99"/></linearGradient></defs>
  <circle cx="732" cy="129" r="74" fill="url(#sun)"/>`
  for(let i=0;i<9;i++) art+=line('M656 '+(115+i*10)+'h152',bg,1+i*.55)
  const point=(i,j)=>{
    const x=456+i*12+j*2
    const peak=(center,h)=>Math.max(0,h-Math.abs(x-center)*.91)
    const y=212+j*4-(1-j/17)*(Math.max(peak(638+j*3,111),peak(827-j*2,82),peak(547,55))+6*Math.sin(i*1.6+j*.4))
    return [x,Math.round(y)]
  }
  for(let j=0;j<16;j++){
    const points=Array.from({length:37},(_,i)=>point(i,j))
    const d='M'+points.join('L')
    art+=`<path d="${d}V260H456Z" fill="${bg}"/>`+line(d,j===0?cyan:'#6656b6',j===0?2:1)
    if(j) art+=points.map((p,i)=>line('M'+point(i,j-1)+'L'+p,'#56468d')).join('')
  }
  return art
}
const intro = 'Denyel Chokey Namgyal. Computer science student in Bhutan. I build Python tools and study how people mix Dzongkha and English online.'
const header=panel('header',880,248,terrain()+
  text(32,43,'~/denyel',20,cyan,700)+text(160,43,'Bhutan',18,muted)+
  text(30,105,'Denyel Chokey Namgyal',43,white,700,'Arial,sans-serif')+
  text(32,148,'Computer science student',21,pink)+
  text(32,187,'I build Python tools and study how people',18,muted)+
  text(32,214,'mix Dzongkha and English online.',18,muted)+
  `<style>@media(prefers-reduced-motion:no-preference){#cursor{animation:pulse 3s ease-in-out infinite alternate}@keyframes pulse{to{opacity:.2}}}</style>
  <rect id="cursor" x="136" y="26" width="10" height="20" fill="${cyan}"/>`,intro)
const links=[['linkedin','LinkedIn','https://www.linkedin.com/in/denyelcnamgyal'],['repos','All repositories',root+'?tab=repositories']].map(([id,label,url])=>
  panel(id,440,58,`<rect x="18" y="4" width="404" height="50" rx="7" fill="#211c4b" stroke="#514980"/>`+
  text(38,36,label,21,cyan,700)+line('M382 36l15-15m-14 0h14v14',cyan,2),label,url)).join('')
function section(id,label){
  return panel(id,880,80,text(30,51,'~/'+label,25,white,700)+line('M265 43H850','#514980'),label)
}
const projects=[
 ['JobScout-AI','JobScout AI','Search jobs from Lever and Ashby','and rank them by your preferences.','Python · FastAPI · PostgreSQL','M3 8h26v18H3zM11 8V4h10v4M3 16h26M15 14v5'],
 ['denyelPortfolio','Digital Lab','Explore my portfolio as a 3D','research lab in the Himalayas.','3D graphics · HTML','M2 24L13 7l6 10 5-7 7 14ZM9 13l4 2 3-3'],
 ['DevTrack','DevTrack','Track your work and follow your','progress as a developer.','Developer productivity','M4 26V16h5v10ZM14 26V9h5v17ZM24 26V3h5v23Z'],
 ['snake_game_reinforcement_learning','Snake','Train an agent to play Snake','by learning from each game.','Reinforcement learning','M3 25h21v-9H7V6h13M26 4h3v3h-3Z']
]
const cards=projects.map(([repo,name,a,b,tech,icon],i)=>{
 const c=[cyan,pink,'#ffbb81','#b99cff'][i]
 return panel(repo,440,185,`<rect x="18" y="5" width="404" height="175" rx="10" fill="#1c1941" stroke="#463f75"/>
 <g transform="translate(36 23)">${line(icon,c,2.4)}</g>`+
 text(82,48,name,25,white,700,'Arial,sans-serif')+line('M382 46l15-15m-14 0h14v14',c,2)+
 text(38,91,a,20,muted,400,'Arial,sans-serif')+text(38,117,b,20,muted,400,'Arial,sans-serif')+
 text(38,156,tech,16,c),name+' — '+a+' '+b+' '+tech,root+'/'+repo)
})
const footer=panel('contact',880,92,text(30,35,'Open to internships, graduate roles and research projects.',19,white)+
 text(30,67,'Get in touch on LinkedIn ↗',19,cyan,700),'Open to internships, graduate roles and research projects. Contact me on LinkedIn.', 'https://www.linkedin.com/in/denyelcnamgyal')
const rows=[header,links,section('projects','projects'),cards[0]+cards[1],cards[2]+cards[3],section('activity','activity'),
 '<img src="./assets/village.svg" width="100%" align="top" alt="GitHub activity over 52 weeks. Each house represents a week. Brighter windows mean more contributions.">',footer]
const list=projects.map(([repo,name,a,b])=>`- [${name}](${root}/${repo}) — ${a} ${b}`).join('\n')
const plain=`<details>
<summary>Project links and research in plain text</summary>

${list}

**DzonglishNLP** is my research on how people mix Dzongkha and English online. I study how different spellings of the same word affect a model’s ability to tell the two languages apart.

[All repositories](${root}?tab=repositories) · [LinkedIn](https://www.linkedin.com/in/denyelcnamgyal)

</details>`
fs.writeFileSync('README.md','<p align="center">\n'+rows.join('\n')+'\n</p>\n\n'+plain+'\n')