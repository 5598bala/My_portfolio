// Orbiting lights projected around the portrait.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
const motion=document.querySelector('#motion'), reduce=matchMedia('(prefers-reduced-motion: reduce)')
let seed=21, rand=()=> (seed=seed*16807%2147483647)/2147483647
const tau=2*Math.PI, sin=Math.sin,cos=Math.cos
const art=canvas.parentElement
let yaw=0,aim=0
const dust=Array.from({length:610},()=>[rand()*700-350,rand()*610-305,rand(),rand()])
let angle=.2, tilt=0,target=0, paused=reduce.matches,visible=true,frame,last=0
function halo(x,y,r,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,'rgba(0,75,255,0)')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function dot(x,y,r,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
}
function render(){
 const c=ctx, unit=canvas.width/720
 c.setTransform(unit,0,0,unit,canvas.width/2,canvas.width/2)
 c.clearRect(-360,-360,720,720)
 c.globalCompositeOperation='lighter'
 halo(0,0,302,'#00398faa')
 for(const [x,y,r,s] of dust){
 c.globalAlpha=(.55+.35*sin(s*90+angle*7))*Math.max(0,1-(x*x+y*y)/135000)
 dot(x,y,r**4*1.6+.4,'#499aff')
 if(r>.93)halo(x,y,8,'#085cff')
 }
 c.globalAlpha=1
 art.style.setProperty('--rx',(-tilt*11)+'deg')
 art.style.setProperty('--ry',(yaw*14)+'deg')
 art.style.setProperty('--angle',(yaw*25)+'deg')
 ;[[-.5,293,138],[.64,270,163],[-1.16,259,202]].forEach(([rot,w,h],i)=>{
 c.save();c.rotate(rot+tilt*.27+.09*sin(angle*1.6+i))
 const a=angle*(i%2?2.2:-1.8)+i*2.3
 h+=15*sin(angle+i)+yaw*20
 for(let j=0;j<2;j++){
 c.lineWidth=j?.7:1.45
 c.strokeStyle=j?'#2e77ff70':'#3a92ffcf'
 c.beginPath();c.ellipse(0,0,w-j*5,h+j*5,0,0,tau);c.stroke()
 }
 for(let j=0;j<4;j++){
 const t=a+j*tau/4,x=w*cos(t),y=h*sin(t),depth=1+.36*sin(t)
 for(let k=1;k<24;k++){
 const b=t+k*.012*(i%2?-1:1)
 dot(w*cos(b),h*sin(b),depth*2*(1-k/24),'#2484ff')
 }
 halo(x,y,26*depth,'#006cff');halo(x,y,10*depth,'#41aaff');dot(x,y,3.5*depth,'white')
 }
 c.restore()
 })
}
function loop(now){
 if(paused||!visible)return
 if(now-last>=32){
 angle+=Math.min(60,now-last)*.00014;last=now;yaw+=(aim-yaw)*.1;tilt+=(target-tilt)*.06;render()
 }
 frame=requestAnimationFrame(loop)
}
function update(){
 cancelAnimationFrame(frame)
 document.body.classList.toggle('paused',paused||!visible)
 motion.title=paused?'Play animation':'Pause animation'
 motion.setAttribute('aria-label',motion.title)
 motion.querySelector('path').setAttribute('d',paused?'M6 4L19 12 6 20Z':'M8 5v14M16 5v14')
 if(visible&&!paused)frame=requestAnimationFrame(loop)
}
new ResizeObserver(()=>{
 canvas.width=canvas.height=Math.min(1440,canvas.clientWidth*Math.min(2,devicePixelRatio));render()
}).observe(canvas)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
art.onpointermove=e=>{
 if(paused)return
 const box=art.getBoundingClientRect()
 target=(e.clientY-box.top)/box.height-.5
 aim=(e.clientX-box.left)/box.width-.5
}
art.onpointerleave=()=>{target=aim=0}
motion.onclick=()=>{paused=!paused;update()}
reduce.onchange=()=>{paused=reduce.matches;update()}
update()
