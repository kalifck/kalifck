// One window for each day in GitHub's rolling contribution calendar.
// gh api graphql -f query=... -f user=... | node .github/skyline.mjs > after-hours.svg
import {readFileSync} from 'node:fs'

const calendar = JSON.parse(readFileSync(0, 'utf8')).data?.user?.contributionsCollection?.contributionCalendar
const weeks = calendar?.weeks
if (!Array.isArray(weeks) || weeks.length < 52 || weeks.length > 54) throw Error('Missing calendar weeks')
const days = weeks.flatMap(week => week.contributionDays)
if (days.length < 360 || !days.every(d => Number.isInteger(d.contributionCount) && /^\d{4}-\d\d-\d\d$/.test(d.date))) {
  throw Error('Bad contribution data')
}

const width = 640
// A fixed seed keeps details still when the calendar changes.
let seed = 2026
const rand = n => Math.floor((seed = seed * 16807 % 2147483647) / 2147483647 * n)
const box = (x,y,w,h,c,props='') => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z" ${props}/>`
const group = (x,y,body,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
const path = (d,c) => `<path d="${d}" fill="${c}"/>`
const star = (x,y,size,delay) => group(x,y,`<g class="star" style="animation-delay:-${delay}s">`+
  path('M0 -3h1v2h1v1h2v1H2v1H1v2H0V2h-1V1h-2V0h2v-1h1z','#ffe5a8')+'</g>',size)
const drawPalm = (x,y,s,color) => group(x,y,path(
  'M-2 0h5v-11H2v-14H1v-10H0v-8h-1v-4h-2v11h1v14h1v9h-1Z' +
  'M-1 -44h-6v1h-4v2h-3v3h-2v4h-2v-6h1v-3h2v-2h3v-2h7v1h4z' +
  'M-1 -44h-2v2h-3v3h-1v3h-2v5h-1v-10h1v-3h4v-2h4z' +
  'M-1 -45h5v1h3v2h3v3h1v5h2v-6h-1v-3h-2v-2H7v-2H0z' +
  'M-3 -46h-2v-3h-3v-2h-4v-1h-3v-1h10v2h3v3h1v3z' +
  'M-1 -46v-5h2v-2h3v-2h5v1H7v2H5v2H3v3H1v2z' +
  'M0 -46h2v-2h3v-2h8v1h3v2h2v3h-2v-1h-3v-1H5v1H0z',color),s)

let sky = ''
for(let i=0;i<70;i++){
  let x=rand(638), y=rand(57)
  if (x<268 && y<60) continue
  sky += box(x,y,1+(i%3===0?1:0),1,['#feb7a0','#9584d8','#fff2c8'][i%3])
}
sky += star(283,27,1.4,1.2)+star(478,37,1.2,0)+star(368,17,1,2.6)+star(572,10,1,3.2)
sky += '<circle cx="515" cy="29" r="37" fill="url(#haze)"/>'
sky += group(516,29,path('M-6 -14h5v1h-3v2h-2v2h-2v4h-1v6h1v3h2v3h3v2h3v1h5V9h3V7h3V5h2V3h1v4h-2v3h-2v2H7v2H4v1h-9v-1h-3v-2h-3v-2h-2V7h-2V3h-1v-6h1v-4h2v-3h2v-2h3v-1h2z','#ffefbe'))
for (let i=0;i<15;i++){
  const x=260+rand(370), y=38+rand(32), w=15+rand(49)
  sky+=box(x,y,w,2,'#fb8a93','opacity=".47"')+box(x+w/3|0,y-2,w/3|0,2,'#fa879d','opacity=".33"')
}
sky += '<path class="meteor" d="M415 4l-34 14h4l30-12Z" fill="url(#trail)"/>'
let city=''
for(const [base,wall,lit] of [[77,'#7a4181','#fc9e88'],[84,'#432c69','#ffd384'],[92,'#251d4a','#ee8393']]){
  let x=0
  while(x<width){
    const w=6+rand(22),y=base-rand(22)
    city+=box(x,y,w,106-y,wall)
    if(rand(3)===0)city+=box(x+3,y-4,5,5,wall)+box(x+4,y-8,1,7,wall)
    for(let j=0;j<rand(6);j++)city+=box(x+1+rand(w-3),y+3+rand(11),2,3,lit)
    x+=w
  }
}
city+=drawPalm(314,94,.87,'#281a52')+drawPalm(593,97,1.34,'#1b163f')+drawPalm(627,90,.78,'#241942')
const ink='#171332'
city+=group(551,88,
  box(-10,-42,20,54,ink)+box(-12,-45,24,5,ink)+box(-7,-48,14,3,ink)+
  box(-5,-59,10,14,ink)+box(-6,-60,12,2,ink)+box(-4,-62,8,2,ink)+box(-3,-64,6,2,ink)+
  box(-1,-73,2,11,ink)+box(-2,-69,4,3,ink)+box(2,-40,7,49,'#30204d')+
  box(-3,-56,2,6,'#fe9a57')+box(1,-56,2,6,'#ffc25f')+box(-7,-34,3,7,'#ff9c61')+
  box(-2,-34,2,7,'#ffbf7e')+box(-8,-23,8,1,'#77436b')+box(-8,-21,8,1,'#77436b'))
// Front row of apartments. The first partial week is aligned to Sunday in UTC.
const dates=[], blocks=[5,3,4,4,5,4,4,3,5,4,4,4,5]
const levels=['#2d2953','#9f5276','#ee6d66','#ffa85d','#ffec95']
const quartiles=['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const pitch=11, gap=4, left=(width-weeks.length*pitch-gap*(blocks.length-1))/2
let buildings=box(0,119,640,41,'#0b0a22')
let week=0, catX, catY
for (const [b,count] of blocks.entries()){
  const x=left+week*pitch+b*gap, y=[86,78,89,83,73,81,86,77,84,70,81,86,78][b]
  const w=Math.min(count,weeks.length-week)*pitch
  buildings+=box(x-2,y,w+4,160-y,'#0b0a22')+box(x-2,y,w+4,2,'#241836')+box(x,y,w,1,'#b05478')
  if(b%3===1)buildings+=box(x+4,y-6,13,6,'#100d2a')+box(x+7,y-8,7,3,'#100d2a')
  if(b===5 || b===10)buildings+=box(x+4,y-17,1,17,ink)+box(x,y-15,13,1,ink)+box(x-1,y-12,10,1,ink)
  if(b===9){catX=x+16;catY=y}
  for(let index=0;index<count && week<weeks.length;index++,week++){
    for(const day of weeks[week].contributionDays){
      const level=quartiles.indexOf(day.contributionLevel)
      const row=new Date(day.date+'T00:00:00Z').getUTCDay()
      const px=x+index*pitch+2, py=y+7+row*8
      const color=levels[level] || levels[Math.min(day.contributionCount,4)]
      dates.push({x:px,y:py,count:day.contributionCount})
      buildings+=`<g><title>${day.date} · ${day.contributionCount}</title>`+box(px,py,7,5,color)+'</g>'
    }
  }
}
if (dates.length!==days.length) throw Error('Incomplete skyline')
const cat = group(catX,catY,
  path('M-4 0v-2h-2v-6h1v-4h1v-2h-2v-2h-1v-10h2v2h2v2h6v-2h2v-2h2v10H6v2H4v2h1v3h1v8H5v1Z','#08081f')+
  box(-5,-18,3,2,'#fff999','class="blink"')+box(2,-18,3,2,'#fff999','class="blink"')+
  box(-4,-13,8,2,'#f76155')+box(0,-12,2,2,'#ffda72')+
  path('M4 -1h7v-1h3v-2h2v-6h-2v-1h-2v3h1v3h-2v1H5Z','#08081f'))
// A luminous snake travels from active day to active day without covering the colors at rest.
const active=dates.filter(d=>d.count>0)
const stops=[{x:-20,y:110}, ...active, {x:666,y:110}]
let route=[],last=stops[0],distance=0
for(const stop of stops){
  for(const next of [{x:stop.x,y:last.y},stop]){
    const length=Math.abs(last.x-next.x)+Math.abs(last.y-next.y)
    if(length>0||route.length===0){
      distance+=length
      route.push({ distance,...next })
    }
    last=next
  }
}
const frames=route.map(p=>`${(100*p.distance/distance).toFixed(3)}%{transform:translate(${p.x}px,${p.y}px)}`).join('')
const snake=Array.from({length:6},(_,i)=>box(0,0,7,5,
  ['#b2fff9','#62f6e1','#49d5d5','#47a9c6','#5c70a5','#51437d'][i],
  `class="snake" style="animation-delay:${(i*.135-6.25).toFixed(3)}s"/>`)).reverse().join('')
const first=days[0].date, end=days.at(-1).date
console.log(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="320" viewBox="0 0 640 160" role="img" aria-labelledby="t d">
<title id="t">A year in lights · ${first} to ${end}</title>
<desc id="d">${days.length} windows, one per day on GitHub. Brighter windows mark more activity. A mint snake follows the lit windows below Misha.</desc>
<defs>
<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#0c0928"/><stop offset=".21" stop-color="#35226b"/><stop offset=".37" stop-color="#a33f88"/><stop offset=".51" stop-color="#ff9063"/><stop offset="1" stop-color="#ffcb76"/></linearGradient>
<linearGradient id="trail"><stop stop-color="#fff5b9"/><stop offset="1" stop-color="#ffe8c5" stop-opacity="0"/></linearGradient>
<radialGradient id="haze"><stop stop-color="#ffc66d" stop-opacity=".5"/><stop offset="1" stop-color="#ffa7a8" stop-opacity="0"/></radialGradient>
<clipPath id="round"><rect width="640" height="160" rx="10"/></clipPath></defs>
<style>
@keyframes trail{${frames}}
@keyframes shimmer{0%,80%,100%{opacity:.3}40%{opacity:1}}
@keyframes blink{0%,50%,53%,100%{opacity:1}51%,52%{opacity:0}}
@keyframes meteor{0%,83%{opacity:0;transform:translate(52px,-18px)}88%{opacity:1}97%,100%{opacity:0;transform:translate(-66px,27px)}}
.star{animation:shimmer 4s steps(6) infinite}
.meteor{animation:meteor 11s linear infinite}
.blink{animation:blink 6s steps(1) infinite}
.snake{animation:trail ${Math.max(13,Math.round(distance/72))}s linear infinite}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.snake,.meteor{display:none}}
</style>
<g clip-path="url(#round)">
<rect width="640" height="160" fill="url(#dusk)"/>
<g shape-rendering="crispEdges">${sky}${city}${buildings}${cat}${snake}</g>
<text x="19" y="29" fill="#fff2ce" font-family="Consolas,monospace" font-weight="bold" font-size="15" letter-spacing="2">A YEAR IN LIGHTS</text>
<text x="19" y="48" fill="#fff1ec" font-family="Arial,sans-serif" font-size="13">One window for each day on GitHub.</text>
</g></svg>`)
