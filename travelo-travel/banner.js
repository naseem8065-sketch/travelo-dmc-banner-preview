// Travelo Travel homepage banner. Self-contained: everything lives in this closure and inside .tt-banner.
(()=>{
const root=document.querySelector('.tt-banner')
if(!root)return
const data=[
 ['Agra','Taj Mahal, India','Explore the Golden Triangle','package/package-golden-triangle-standard-5n6d-tour-package-from-sri-lanka/'],
 ['Bali','Ulun Danu Beratan, Indonesia','Explore Bali holidays','bali-tour-packages/'],
 ['Dubai','Dubai, UAE','Explore Dubai holidays','dubai-tour-packages/'],['Malaysia','Sunway Lagoon, Malaysia','Explore the 6-day family trip','package/premium-kuala-lumpur-tour-package-sri-lanka/']
]
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
const track=root,stage=$('main'),scenes=all('.scene'),lenses=all('.lens'),tabs=all('.strip button'),bars=all('.strip i')
const cta=$('.cta'),copy=$('.copy'),pin=$('.pin'),hint=$('.hint'),prev=$('.prev'),next=$('.next')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const net=navigator.connection||{}
const lite=!!net.saveData||/(^|-)2g$/.test(net.effectiveType||'')
const rocks=$('.rocks'),left=$('.bank.left'),right=$('.bank.right'),mist=$('.mist'),fog=$('.fog')
const cap=x=>Math.max(0,Math.min(1,x))
function smooth(a,b,x){const u=cap((x-a)/(b-a));return u*u*(3-2*u)}
const move=(e,x,y,z)=>{e.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+z+')'}
let density=1,rest=1,lastInput=-1000
const random=i=>{const k=Math.sin(i*73.2471+61)*8726.6;return k-Math.floor(k)}
const clips=all('.shot')
const cues=[2.04,2.72,3.23,3.75,4.53]
const dissolve=[0,.09,.065,.09,.11]
// Two independent, silent clips. Decode only a small interval around the scroll cursor.
function sceneFilm(canvas,info){
 const ctx=canvas.getContext('2d',{alpha:false})
 const limit=info.sizes.length-1, frames=new Map(), pending=new Set()
 const offsets=[info.offset]
 for(const len of info.sizes)offsets.push(offsets.at(-1)+len)
 let decoder=null,bytes=null,native=null,failed=false,wanted=0,lastDrawn=-1,dir=1,active=false
 function clear(){
   if(decoder&&decoder.state!=='closed')decoder.close()
   decoder=null
   for(const v of frames.values())v.close()
   frames.clear();pending.clear()
 }
 function step(){
   if(!active||!native||native.seeking||native.readyState<2||failed)return
   const t=wanted/info.rate
   if(Math.abs(t-native.currentTime)>.48/info.rate){native.currentTime=t;return}
   ctx.drawImage(native,0,0,canvas.width,canvas.height)
   lastDrawn=wanted;update()
 }
 function fallback(){
   clear()
   if(native||!active)return
   const v=native=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto'
   v.addEventListener('loadeddata',step)
   v.addEventListener('seeked',step)
   v.addEventListener('error',()=>{failed=true})
   v.src=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))
   v.load()
 }
 // Load the original silent MP4 separately so the first scene can appear immediately.
 let loading=false
 function warm(){
   if(loading||bytes||failed||reduce.matches||lite)return
   loading=true
   fetch(info.url).then(response=>{
     if(!response.ok)throw new Error('Video unavailable')
     return response.arrayBuffer()
   }).then(buffer=>{
     if(buffer.byteLength!==offsets.at(-1))throw new Error('Video incomplete')
     bytes=new Uint8Array(buffer)
   }).catch(()=>{failed=true}).finally(()=>{loading=false;if(active)update()})
 }
 function fill(){
   if(!bytes){warm();return}
   if(!window.VideoDecoder){fallback();return}
   try{
     if(!decoder){
       decoder=new VideoDecoder({
         output(frame){
           const n=Math.round(frame.timestamp*info.rate/1e6)
           pending.delete(n)
           if(!active||Math.abs(n-wanted)>16){frame.close();return}
           frames.get(n)?.close();frames.set(n,frame)
           if(n===wanted||decoder.decodeQueueSize===0)update()
         },error:fallback
       })
       decoder.configure({codec:info.codec,codedWidth:1280,codedHeight:720,
         description:bytes.slice(info.cfg,info.end),optimizeForLatency:true,hardwareAcceleration:'prefer-software'})
     }
     const start=Math.floor(wanted/5)*5
     for(const [n,frame] of frames){
       if(n<start-10||n>=start+15){frame.close();frames.delete(n)}
     }
     for(const off of [0,dir,-dir,dir*2,-dir*2]){
       const group=start+off*5
       if(group<0||group>limit||decoder.decodeQueueSize>10)continue
       let ready=true
       const stop=Math.min(limit+1,group+5)
       for(let k=group;k<stop;k++)if(!frames.has(k)&&!pending.has(k))ready=false
       if(ready)continue
       for(let k=group;k<stop;k++){
         pending.add(k)
         decoder.decode(new EncodedVideoChunk({type:k===group?'key':'delta',
           timestamp:Math.round(k*1e6/info.rate),duration:Math.round(1e6/info.rate),
           data:bytes.subarray(offsets[k],offsets[k+1])}))
       }
     }
   }catch{fallback()}
 }
 function show(t){
   active=true
   const n=Math.round(cap(t)*limit)
   if(n!==wanted)dir=n>wanted?1:-1
   wanted=n
   if(failed)return false
   if(native){if(!native.seeking&&native.readyState>=2&&n!==lastDrawn)step()}
   else{
     fill()
     if(n!==lastDrawn&&frames.has(n)){
       try{ctx.drawImage(frames.get(n),0,0);lastDrawn=n}catch{fallback()}
     }
   }
   return lastDrawn>=0
 }
 function sleep(){
   if(!active)return
   active=false;clear()
   if(native){URL.revokeObjectURL(native.src);native.removeAttribute('src');native=null}
   lastDrawn=-1
 }
 return {warm,show,sleep,get drawn(){return lastDrawn},get target(){return wanted}}
}
const camel=sceneFilm($('#camelFilm'),{"rate":24,"sizes":[60046,7299,8611,7780,9535,77713,4730,4760,7848,6013,76342,5193,8494,8017,8069,75999,8106,8172,6436,6925,75947,9315,6067,8972,7024,79942,6114,5898,7672,8463,82493,4977,4846,8015,5273,79997,5572,11433,6729,5843,81145,7417,6143,5892,5883,78906,6535,7128,5601,8664,79762,4887,6978,8162,5438,79816,5303,8461,6182,4650,68565,26418,8248,8779,7706,78874,5778,7468,5103,10310,79833,4757,5459,10494,9334,82045,5667,7951,7112,5859,79787,7503,5773,6933,5614,80327,6800,5339,5130,9489,80647,7512,6852,9079,6481,80037,5516,11452,6125,5821,80438,7113,5962,5668,5665,72611,3672,2398],"cfg":564,"end":613,"offset":1425,"codec":"avc1.64001f","url":"assets/camel.mp4"})
const slide=sceneFilm($('#slideFilm'),{"rate":25,"sizes":[76688,25921,29445,27174,31930,91089,26595,27379,31166,27512,98599,23794,28906,25337,29433,95332,26646,25376,28819,26042,101217,22771,27911,25074,30640,97984,27144,26917,30096,26243,101476,24524,30394,26486,31444,98707,26983,25936,33133,27781,102479,25985,33122,28074,32114,96940,29763,29293,34210,30388,104419,26550,32582,28579,33297,98993,31893,28553,32626,31093,110335,29051,35057,30292,34126,100894,29757,29437,33441,30554,103257,27896,33080,30528,34083,91104,27825,23721],"cfg":551,"end":601,"offset":1301,"codec":"avc1.64001f","url":"assets/slide.mp4"})
const plane=$('.plane'),gate=$('.gates')
const swarm=$('#swarm'),birds=swarm.getContext('2d')
function flightSetup(){
 const width=Math.max(w*1.04,h*.97)
 gate.style.width=width+'px';gate.style.height=width*1.3335+'px'
 gate.style.left=(w-width)*.5+'px';gate.style.top=(h*.57-width*.55)+'px'
 swarm.width=Math.ceil(w*density);swarm.height=Math.ceil(h*density);birds.scale(density,density)
}
function fly(p,flat){
 if(flat||p>1.75){
   plane.style.display=gate.style.display=swarm.style.display='none'
   return
 }
 const g=cap((p-.89)/.71)
 gate.style.display=p>.84&&p<1.66?'block':'none'
 gate.style.opacity=smooth(.84,1.05,p)*(1-smooth(1.34,1.56,p))
 gate.style.transform='scale('+(1/(1-.84*g*g))+')'
 swarm.style.display=p<.75?'block':'none'
 if(p<.75){
   birds.clearRect(0,0,w,h)
   for(let i=0;i<14;i++){
     const q=p*1.68-random(i+15)*.42
     const x=w*(.24+q*.95+.24*random(i*4)),y=h*(.17+.105*random(i+3)-q*.25+.035*Math.sin(5*q+i))
     const len=Math.min(w,h)*(.006+random(i)*.012)*(1+Math.max(0,q))
     const flap=Math.sin(p*29+i*33)
     birds.save();birds.translate(x,y);birds.rotate(-.24+.25*Math.sin(p*9+i))
     birds.scale(len,len);birds.beginPath();birds.moveTo(-1,-flap*.67)
     birds.quadraticCurveTo(-.43,-.25-flap*.48,0,0)
     birds.quadraticCurveTo(.43,-.27-flap*.54,1,-flap*.67)
     birds.quadraticCurveTo(.37,-.10-flap*.28,0,.17)
     birds.quadraticCurveTo(-.42,-.14-flap*.4,-1,-flap*.67)
     birds.fillStyle='rgba(16,31,40,'+(.63+.32*random(i))+')';birds.fill();birds.restore()
   }
 }
 const t=cap((p-.44)/.65)
 plane.style.display=t>0&&t<1?'block':'none'
 if(t>0&&t<1){
   const x=w*(-.21+.73*t+1.53*t**5)
   const y=h*(.61-.12*t-.39*t**3)
   const z=(.16+.88*t*t+.68*t**8)
   plane.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+(6-14*t)+'deg) scale('+z+')'
   plane.style.opacity=smooth(0,.21,t)*(1-smooth(.91,1,t))
 }
}
function camera(i,p,flat){
 const shot=clips[i],el=shot.querySelector('img,canvas')
 const a=cues[i]-dissolve[i],b=(cues[i+1]||endAt)+(dissolve[i+1]||0)
 const t=flat?.45:cap((p-a)/(b-a))
 const narrow=w/h<.91
 let x=50,y=50,z=1,ox=50,oy=50
 switch(i+4){
 case 4:x=46;y=8;ox=47;oy=20;z=1+.18*t;break
 case 5:x=88;y=w/h>2?59:65;z=flat?1:rideZoom(p);ox=narrow?50:84;oy=narrow?42:50;break
 case 6:x=50;break
 case 7:x=47;y=80;ox=46;oy=38;z=1+.11*t;break
 case 8:x=49;y=45;ox=49;oy=32;z=1.13-.13*t;break
 }
 el.style.objectPosition=x+'% '+y+'%'
 el.style.transformOrigin=ox+'% '+oy+'%'
 el.style.transform='scale('+z+')'
}

const camelLayer=$('.camelLayer'),slideLayer=$('.slideLayer'),camelCanvas=$('#camelFilm'),slideCanvas=$('#slideFilm')
// Gentle push-ins. Narrow screens already crop tight, so they move less.
const rideZoom=p=>1+(w/h<.91?.06:.14)*smooth(2.5,3.75,p)
const slideZoom=t=>1+(w/h<.91?.07:.12)*(1-smooth(.28,.92,t))
function destinations(p,flat){
 const inDubai=p>2.04&&p<3.85,swimming=p>3.65
 const rideT=cap((p-2.64)/1.075),slideT=cap((p-4.46)/.88)
 const motion=!flat&&!document.hidden
 const riding=motion&&p>=2.30&&inDubai&&camel.show(rideT)
 const splash=motion&&p>=4.0&&swimming&&slide.show(slideT)
 if(!motion||p<2.28||p>3.86)camel.sleep()
 if(!motion||p<3.99)slide.sleep()
 // Preserve the Adventure layout's skyline, family raft, clouds and scroll distance.
 function fade(at,half){
   return rest*Number(p>=at)+(1-rest)*smooth(at-half,at+half,p)
 }
 const rideFade=flat?Number(p>=2.72):fade(2.72,.09)
 const slideFade=flat?Number(p>=4.53):fade(4.53,.11)
 const visible=[inDubai&&rideFade<1,inDubai&&rideFade>0&&!riding,false,swimming&&slideFade<1,swimming&&slideFade>0&&!splash]
 clips.forEach((s,i)=>{
   s.style.visibility=visible[i]?'visible':'hidden'
   if(visible[i]){s.style.opacity=i===1?rideFade:i===4?slideFade:1;camera(i,p,flat)}
 })
 camelLayer.style.visibility=riding&&rideFade>0?'visible':'hidden'
 slideLayer.style.visibility=splash&&slideFade>0?'visible':'hidden'
 if(riding){
   camelLayer.style.opacity=rideFade
   const narrow=w/h<.91
   // Portrait: hold the lead camel and rider in frame instead of drifting past them.
   const follow=narrow?1-.14*rideT:cap(1-.22*rideT)
   camelCanvas.style.objectPosition=(100*follow)+(w/h>2?'% 59%':'% 65%')
   camelCanvas.style.transformOrigin=narrow?'50% 42%':'84% 50%'
   camelCanvas.style.transform='scale('+rideZoom(p)+')'
 }
 if(splash){
   // Malaysia: start close on the tube as the rider comes down, open out for the splash.
   slideLayer.style.opacity=slideFade
   slideCanvas.style.transformOrigin=w/h<.91?'46% 40%':'46% 22%'
   slideCanvas.style.transform='scale('+slideZoom(slideT)+')'
 }
 if(index===2||index===3){
   const where=index===2?(p<2.72?'Burj Khalifa, UAE':'Camel ride · Dubai Desert, UAE'):
    p>=4.53&&splash?'Water slide · Illustrative footage':'Sunway Lagoon, Malaysia'
   if($('.pin span').textContent!==where)$('.pin span').textContent=where
 }
}
document.addEventListener('visibilitychange',()=>update(true))
let span=0,w=0,h=0,raf=0,last=0,position=0,index=-1,atEnd=false
const endAt=5.34,anchors=[0,1.41,3.12,endAt],cuts=[.87,2.13,3.75]
let lastWidth=0
function measure(e){
 const widthChanged=stage.clientWidth!==lastWidth
 lastWidth=stage.clientWidth
 w=stage.clientWidth; h=stage.clientHeight
 span=Math.max(1,track.offsetHeight-h)
 const ratios=[2000/1333,1.6,2000/1333,800/600]
 const aim=[.38,.50,.46,.456]
 lenses.forEach((lens,i)=>{
   const width=Math.max(w,h*ratios[i]*(i===3?.75:1)),height=width/ratios[i]
   if(i===3)lens.style.top=(.211*h-.414*height)+'px'
   lens.style.width=width+'px';lens.style.height=height+'px'
   lens.style.left=-(width-w)*aim[i]+'px'
   lens.style.transformOrigin=['38% 17%','50% 7%','47% 19%','45.6% 41.4%'][i]
 })
 density=Math.min(devicePixelRatio||1,2,2200/w,2200/h)
 flightSetup()
 update(widthChanged||!e||e.type!=='resize')
}
function caption(id){
 index=id
 const [city,feature,action,path]=data[id]
 $('h2').textContent=city;$('.pin span').textContent=feature;$('#num').textContent='0'+(id+1)
 cta.href='https://travelotravel.lk/'+path;$('.cta span').textContent=action
 tabs.forEach((t,n)=>t.setAttribute('aria-current',String(n===id)))
}
function render(p){
 const flat=reduce.matches
 const id=cuts.reduce((n,k)=>n+Number(p>=k),0)
 if(id!==index)caption(id)
 const cut=p<1.5?cuts[0]:p<2.94?cuts[1]:cuts[2],d=p-cut
 const m=Math.abs(d)
 // More distant planes travel less than the rock shelf beneath the viewer.
 const a=cap(p/1.08),b=cap((p-.64)/1.71),c=cap((p-1.89)/2.01),kl=cap((p-3.56)/1.09)
 const shots=[1,...cuts.map((cut,i)=>flat?Number(id>i):smooth(cut-.09,cut+.09,p))]
 scenes.forEach((scene,i)=>{
   scene.style.opacity=shots[i]
   scene.style.visibility=shots[i]===0||shots[i+1]===1?'hidden':'visible'
 })
 move(lenses[0],flat?0:Math.min(w,h)*.043*a,0,flat?1:1+.31*a)
 move(rocks,flat?0:-.046*w*a,flat?0:.125*h*a,flat?1:1+.39*a)
 // Pull back from the temple roof, then advance along Dubai's skyline.
 move(lenses[1],0,0,flat?1:1+.16*b)
 if(!flat){if(p>1.05)camel.warm();if(p>3.05)slide.warm()}
 destinations(p,flat)
 fly(p,flat)

 // Two Travelo cloud banks approach the camera and pass on either side.
 const t=cap((d+.43)/.86),cover=flat?0:1-smooth(.01,.4,m)
 mist.style.opacity=cover
 if(cover>0){
   const near=cap((t-.42)/.58)
   const side=Math.min(w,h)
   move(left,-side*(.08+near*1.11),h*Math.max(0,.90-1.80*t),.85+t*.69)
   move(right,side*(.06+near*1.34),h*Math.max(0,1.15-2.11*t),.86+t*.61)
   fog.style.opacity=1*(1-smooth(.01,.22,m))
 }
 const visibility=flat?1:smooth(.008,.21,m)
 copy.style.opacity=visibility
 pin.style.opacity=visibility
 copy.style.transform='translate3d(0,'+(flat?0:(d<0?-1:1)*(1-visibility)*32)+'px,0)'
 cta.style.pointerEvents=visibility<.3?'none':'auto'
 prev.disabled=p<.003;next.disabled=p>endAt-.003
 const end=p>endAt-.07
 if(end!==atEnd){
   atEnd=end;$('.hint span').textContent=end?'Back to the start':'Scroll to explore'
   $('.hint svg').style.transform=end?'rotate(180deg)':''
 }
 bars.forEach((bar,i)=>{
   const start=i?cuts[i-1]:0,finish=cuts[i]||endAt
   bar.style.transform='scaleX('+(i<id?1:i>id?0:.13+.87*cap((p-start)/(finish-start)))+')'
 })
}
function frame(now){
 raf=0
 const target=endAt*cap(scrollY/span)
 const dt=Math.min(50,Math.max(1,now-last))
 last=now
 // Same frame-rate independent settling as the DMC camera, with native page scroll.
 position+=(target-position)*(reduce.matches?1:1-Math.exp(-dt/92))
 if(Math.abs(target-position)<.00012)position=target
 if(position<2.2||reduce.matches)rest=1
 else if(now-lastInput>140&&Math.abs(target-position)<.012)rest=Math.min(1,rest+dt/195)
 else rest=Math.max(0,rest-dt/125)
 render(position)
 if(position!==target||rest<1)update()
}
function update(snap=false){
 if(snap===true){
   position=endAt*cap(scrollY/span)
   render(position)
 }
 if(!raf)raf=requestAnimationFrame(frame)
}
function go(id){
 const target=anchors[Math.min(3,Math.max(0,id))]
 window.scrollTo({top:Math.round(span*target/endAt),behavior:reduce.matches?'instant':'smooth'})
}
prev.onclick=()=>go(index===0?0:index-1)
next.onclick=()=>go(index===3?3:index+1)
hint.onclick=()=>atEnd?go(0):next.click()
tabs.forEach((t,i)=>t.onclick=()=>go(i))
let touch
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1&&!e.target.closest('a,button')?e.touches[0]:null},{passive:true})
stage.addEventListener('touchend',e=>{
 if(!touch)return
 const x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.7)go(index+(x<0?1:-1))
 touch=null
},{passive:true})
stage.addEventListener('touchcancel',()=>touch=null)
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
 const r=track.getBoundingClientRect()
 if(r.top>1||r.bottom<innerHeight-1)return
 if(e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]'))return
 if(e.key==='ArrowRight')next.click()
 if(e.key==='ArrowLeft')prev.click()
})
window.addEventListener('scroll',()=>{lastInput=performance.now();update()},{passive:true})
window.addEventListener('resize',measure)
window.addEventListener('pageshow',measure)
reduce.addEventListener('change',measure)
measure()

function jump(){
 const cue={'#dubai':2.50,'#ride':2.89,'#camel':3.12,'#splash':4.72,'#sunway':4.24,'#bali':.38}[location.hash]
 if(cue!==undefined){
   window.scrollTo({top:Math.round(span*cue/endAt),behavior:'instant'})
   update(true)
 }
}
window.addEventListener('load',jump,{once:true})
window.addEventListener('hashchange',jump)
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))window.__banner={render,go,camel,slide,endAt,
 get span(){return span},get position(){return position},set position(v){position=v},settle(v){rest=v}}
})()
