// Add a GitHub profile URL to display it alongside LinkedIn and email.
const contact={GitHub:"",LinkedIn:"https://www.linkedin.com/in/balaji-perumal-357a2a384",Email:"2244balaji@gmail.com"}
const projects=[
 ["Autocraft","I built a Django platform for on-demand fuel delivery and roadside assistance. Drivers can request help, and verified providers can manage requests from their own dashboard.",["Python","Django","React.js","Node.js","MongoDB","AI/ML"],"#498cff",
 '<g stroke="#173760" stroke-width="8"><path d="M48 72L258 156M96 46L309 121M55 143L298 60M114 163L164 44M226 164L276 44"/></g><path d="M82 128L153 104L197 120L266 91" stroke="#56e1ff" stroke-linejoin="round" stroke-width="5"/><circle cx="82" cy="128" r="8" fill="#78eeff"/><path d="M266 92Q232 59 266 53Q300 59 266 92" fill="#428aff"/><circle cx="266" cy="68" r="6" fill="white"/>'],
 ["Python Full Stack Web Application","I connected a web interface to Python and MySQL through an API. The app validates input and lets users create, read, update, and delete records.",["Python","HTML","CSS","JavaScript","MySQL"],"#956afa",
 '<rect x="55" y="51" width="124" height="99" rx="8" fill="#362a69"/><g stroke="#cbafff" stroke-width="5"><path d="M72 74h64M85 91h71M85 108h46M72 125h40"/></g><path stroke="#a59fff" stroke-dasharray="4 5" stroke-width="3" d="M179 100h43"/><g fill="#5043a0" stroke="#bca8ff" stroke-width="2"><path d="M222 71v58a36 12 0 0 0 72 0V71"/><ellipse cx="258" cy="71" rx="36" ry="12"/><path d="M222 90a36 12 0 0 0 72 0M222 110a36 12 0 0 0 72 0"/></g>']
]
const $=s=>document.querySelector(s)
const nav=$('nav'),menu=$('#menu'),dialog=$('dialog'),content=$('#content')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
function current(){
 const id=[...document.querySelectorAll('section')].filter(s=>s.getBoundingClientRect().top<=innerHeight*.34).pop()?.id
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
}
addEventListener('scroll',current,{passive:true});current()
$('#close').onclick=()=>dialog.close()
function show(title,html){
 content.innerHTML='<h3>'+title+'</h3>'+html;dialog.showModal()
}
document.querySelectorAll('.social').forEach(row=>{
 Object.entries(contact).forEach(([key,value],i)=>{
 if(!value)return
 const link=document.createElement('a')
 link.title=key
 link.setAttribute('aria-label',link.title)
 link.href=i===2?'mailto:'+value:value
 link.innerHTML='<svg><use href="#'+['git','linkedin','mail'][i]+'"/></svg>'
 if(!value)link.onclick=e=>{e.preventDefault();show(key,'<p>This '+(i===2?'address':'profile')+' hasn’t been added yet.</p><a class="btn" href="#contact" onclick="this.closest(\'dialog\').close()">Contact form</a>')}
 row.append(link)
 })
})
$('form').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target),body=f.get('message')+'\n\n'+f.get('sender')+'\n'+f.get('email')
 $('form p').textContent='Send the draft from your email app.'
 location.href='mailto:'+contact.Email+'?subject='+encodeURIComponent('Portfolio inquiry from '+f.get('sender'))+'&body='+encodeURIComponent(body)
}
$('#cards').innerHTML=projects.map(([title,desc,tags,color,art],i)=>`
 <article><svg class="cover" role="img" aria-label="${title} illustration" viewBox="0 0 360 200">
 <defs><linearGradient id="shade${i}" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#07102b"/></linearGradient></defs>
 <rect width="360" height="200" fill="url(#shade${i})"/><rect x="27" y="21" width="306" height="158" rx="12" fill="#070e24" opacity=".84"/>
 <g fill="${color}"><circle cx="42" cy="34" r="3"/><circle cx="52" cy="34" r="3"/><circle cx="62" cy="34" r="3"/></g>${art}</svg>
 <h3>${title}</h3><p>${desc}</p><div class="tags">${tags.map(t=>'<span>'+t+'</span>').join('')}</div><button class="btn" onclick="demo(${i})">Try demo</button></article>`).join('')
function demo(i){
 if(i===0){
 show('Autocraft demo','<p>Simulate a request. No service will be dispatched.</p><div class="choices"><button class="btn">Fuel delivery</button><button class="btn">Roadside assistance</button></div><p role="status"></p>')
 const status=content.querySelector('[role=status]')
 const choices=content.querySelector('.choices')
 choices.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
 const service=btn.textContent
 status.textContent=service+' requested. A verified provider can now accept the request.'
 choices.innerHTML='<button class="btn primary">Accept as provider</button>'
 const action=choices.firstChild
 action.onclick=()=>{
 status.textContent='Request accepted. The driver can see the updated status.'
 action.textContent='Complete request'
 action.onclick=()=>{status.textContent=service+' complete.';action.textContent='Start again';action.onclick=()=>demo(0)}
 }
 })
 return
 }
 show('Record editor demo','<p>Changes last until you close this demo.</p><label>Record name<input maxlength="60" required></label><button class="btn primary">Add record</button><div class="records"></div><p role="status"></p>')
 const field=content.querySelector('input'),save=content.querySelector('button'),box=content.querySelector('.records'),status=content.querySelector('[role=status]')
 const list=['First record']
 let editing=-1
 function draw(){
 box.replaceChildren()
 list.forEach((name,index)=>{
 const row=document.createElement('div'),label=document.createElement('span'),edit=document.createElement('button'),remove=document.createElement('button')
 label.textContent=name;edit.textContent='Edit';remove.textContent='Delete'
 edit.onclick=()=>{editing=index;field.value=name;save.textContent='Save changes';field.focus()}
 remove.onclick=()=>{list.splice(index,1);reset();status.textContent='Record removed.'}
 row.append(label,edit,remove);box.append(row)
 })
 }
 function reset(){editing=-1;field.value='';save.textContent='Add record';draw()}
 save.onclick=()=>{
 const value=field.value.trim()
 if(!value){status.textContent='Enter a record name.';field.focus();return}
 if(editing===-1) list.push(value)
 else list[editing]=value
 status.textContent='Record saved.';reset()
 }
 field.onkeydown=e=>{if(e.key==='Enter')save.click()}
 draw()
}
