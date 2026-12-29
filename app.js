const $ = s => document.querySelector(s)
const icons = {
  triangle:'M12 3L2 20H22ZM7 12H17L12 20Z',
  architecture:'M2 9L12 3 22 9H2ZM5 11V18M10 11V18M14 11V18M19 11V18M2 21H22',
  portrait:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7Z',
  city:'M2 21h20M4 21V4h10v17M14 10h6v11M7 8h.5m3 0h.5M7 12h.5m3 0h.5M7 16h.5m3 0h.5',
  help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3q-1 .5-1 2 M12 17v.1',
  reset:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
  settings:'M3 7h3m4 0h11M3 17h11m4 0h3 M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  grid:'M3 3h18v18H3z M9 3v18M15 3v18M3 9h18M3 15h18',
  focus:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  time:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4M12 6V2M18 8l2-2M12 14l3-4',
  mount:'M2 19l8-15 5 9 3-5 5 11zM7 10l3 2 3-2'
}
for(const i of document.querySelectorAll('i')) i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i.dataset.icon]+'"/></svg>'
const fmt = (n,d=2)=>n.toLocaleString('sk-SK',{maximumFractionDigits:d})
const meters = n=>isFinite(n)?fmt(n)+' m':'∞'
const values = {}
const controls = []
for(const [id,title,min,max,start,unit,step] of [
  ['f','Ohnisková vzdialenosť',10,2400,50,'mm',1],
  ['a','Clona',1,32,2.8,'f/',0.1],
  ['d','Vzdialenosť objektu',0.7,500,6,'m',0.01],
  ['h','Výška objektu',0.01,25,1.8,'m',0.01]
]){
  const block = document.createElement('div')
  const label = n=>id==='a'?'f/'+fmt(n):fmt(n)+' '+unit
  block.innerHTML = `<div class="row"><label for="${id}">${title}</label><span class="field">${id==='a'?unit:''}<input id="${id}" type="number" step="${step}" min="${min}" max="${max}" value="${start}">${id==='a'?'':unit}</span></div>
  <input type="range" min="0" max="1000" aria-label="${title}">
  <div class="row ends"><span>${label(min)}</span><span>${label(max)}</span></div>`
  if(id==='a'){
    for(const input of block.querySelectorAll('input'))input.setAttribute('form','settings')
    $('#aperture').append(block)
  }else $('#sliders').append(block)
  const [num,range] = block.querySelectorAll('input')
  function sync(n){
    values[id] = n
    range.value = 1000*Math.log(n/min)/Math.log(max/min)
    range.style.setProperty('--progress',range.value/10+'%')
    range.setAttribute('aria-valuetext',label(n))
  }
  controls.push(()=>sync(start))
  sync(start)
  range.oninput = ()=>{
    num.value = +(Math.round(min*(max/min)**(range.value/1000)/step)*step).toFixed(2)
    sync(+num.value)
    update()
  }
  num.oninput = ()=>{if(num.validity.valid && num.value){sync(+num.value);update()}}
  num.onblur = ()=>{num.value = values[id]}
  num.onkeydown = e=>{if(e.key==='Enter'){e.preventDefault();num.blur()}}
}
const speeds = [1,2,3,4,5,6,8,10,13,15,20,25,30,40,50,60,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000]
const times = [...speeds].reverse().map(n=>1/n).concat([1.3,1.6,2,2.5,3.2,4,5,6,8,10,13,15,20,25,30])
function setupExposure(id,options,initial,format){
  const field=$('#'+id),slider=$('#'+id+'Range')
  options.forEach(n=>field.add(new Option(format(n),n,n===initial,n===initial)))
  slider.max=options.length-1
  slider.oninput=()=>{
    field.selectedIndex=+slider.value
    update()
  }
  return ()=>{
    slider.value=field.selectedIndex
    slider.style.setProperty('--progress',100*slider.value/slider.max+'%')
    slider.setAttribute('aria-valuetext',field.selectedOptions[0].text)
  }
}
const syncTime=setupExposure('shutter',times,1/125,t=>t<1?'1/'+Math.round(1/t)+' s':fmt(t)+' s')
const syncIso=setupExposure('iso',[50,64,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600,32000,40000,51200,64000,80000,102400],100,n=>fmt(n))
function targetTime(){
  return values.a**2*100/(+$('#iso').value*2**Number($('#light').value))
}
$('#balance').onclick=()=>{
  const desired=targetTime()
  const error=t=>Math.abs(Math.log2(t/desired))
  $('#shutter').value=times.reduce((a,b)=>error(a)<error(b)?a:b)
  update()
}
function expose(speed){
  syncTime()
  syncIso()
  const time=+$('#shutter').value
  const delta=Math.log2(time/targetTime())
  const stops=Math.round(delta*10)/10
  $('#ev').textContent=(stops>0?'+':'')+fmt(stops,1)+' EV'
  $('.track b').style.left=(50+Math.max(-3,Math.min(3,stops))*50/3)+'%'
  // Approximate display gamma while keeping the viewfinder overlay readable.
  $('canvas').style.filter='brightness('+2**(delta/2.2)+')'
  if(Number.isFinite(speed) && time>1/speed){
    $('#reason').textContent='Riziko rozmazania'
    $('#reason').classList.add('warn')
  }else $('#reason').classList.remove('warn')
}
function calculate({f,a,d,h},crop,motion,steady){
  const c = .03/crop, s = d*1000, magnification = f/(s-f)
  const k = f*f/(a*c), hyper = k+f
  const near = s*k/(k+s-f)/1000
  const far = s>=hyper?Infinity:s*k/(hyper-s)/1000
  const shake = f*crop/(steady?8:1)
  const movement = motion*1000*magnification/c
  const limit = Math.max(shake,movement)
  const speed = speeds.find(x=>x>=limit) || Math.ceil(limit/1000)*1000
  const frameHeight = sensorHeight(crop)
  return {near,far,hyper:hyper/1000,speed,moving:movement>shake,ratio:h*1000*magnification/frameHeight,blur:f*magnification/a/frameHeight}
}
function sensorHeight(crop){
  return crop===2?13:24/crop
}
function update(){
  const invalid=values.d*1000<=values.f
  $('#notice').hidden=!invalid
  $('.scale').style.visibility=invalid?'hidden':'visible'
  if(invalid){
    $('#notice').textContent='Pri ohnisku '+values.f+' mm musí byť vzdialenosť väčšia ako '+fmt(values.f/1000,3)+' m.'
    for(const id of ['depth','limits','speed','reason','hyper','near','far','center','lens','fill'])$('#'+id).textContent='—'
    expose(Infinity)
    return
  }
  const {f,a,d} = values
  const {near,far,hyper,speed,moving,ratio,blur} = calculate(values,+$('#sensor').value,+$('#motion').value,$('#steady').checked)
  const depth = far-near
  const distance = n=>n<.01?fmt(n*1000,3)+' mm':n<1?fmt(n*100)+' cm':meters(n)
  const bound = n=>depth<.1?fmt(n,depth<.001?6:4)+' m':meters(n)
  $('#depth').innerHTML = distance(depth).replace(/ (mm|cm|m)$/,' <span>$1</span>')
  $('#limits').textContent = bound(near)+' – '+bound(far)
  $('#speed').innerHTML = '1/'+speed+' <span>s</span>'
  $('#reason').textContent = moving?'Pohyb objektu':$('#steady').checked?'So stabilizáciou':'Fotenie z ruky'
  expose(speed)
  $('#hyper').innerHTML = fmt(hyper)+' <span>m</span>'
  $('#near').textContent = bound(near)
  $('#far').textContent = bound(far)
  $('#center').textContent = meters(d)
  const span = Math.min(far-near,5*(d-near))
  const left = Math.max(0,near-span*.4), width = near+span*1.4-left
  const pos = n=>100*(n-left)/width+'%'
  $('.band').style.left = pos(near)
  $('.band').style.right = Math.max(0,100*(left+width-far)/width)+'%'
  $('.pin').style.left = pos(d)
  $('#lens').textContent = f+' mm　·　f/'+fmt(a)+'　·　'+meters(d)
  $('#fill').textContent = (ratio<.005?'< 1':fmt(100*ratio,0))+' % výšky záberu'
  draw(ratio,blur,$('#grid').getAttribute('aria-pressed')==='true',activeScene,$('#subject').value)
}
for(const el of document.querySelectorAll('select,#steady')) el.onchange=update
$('#subject').onchange=()=>{
  $('#h').value=$('#subject').selectedOptions[0].dataset.height
  $('#h').oninput()
}
$('#fit').onclick=()=>{
  const {f,h}=values
  const fraction=$('#subject').value==='car' ? .4 : .72
  const distance=f/1000+f*h/(fraction*sensorHeight(+$('#sensor').value))
  $('#d').value=Math.min(500,Math.max(.7,distance)).toFixed(2)
  $('#d').oninput()
}
$('#grid').onclick = e=>{
  const btn = e.currentTarget
  btn.setAttribute('aria-pressed',btn.getAttribute('aria-pressed')!=='true')
  update()
}
let activeScene='nature'
const distances={nature:6,portrait:1.5,city:6,architecture:7}
function selectScene(name){
  activeScene=name
  for(const button of document.querySelectorAll('[data-scene]')){
    button.setAttribute('aria-pressed',button.dataset.scene===name)
  }
  $('#d').value=distances[name]
  $('#d').oninput()
}
for(const button of document.querySelectorAll('[data-scene]')){
  button.onclick=()=>{
    distances[activeScene]=values.d
    selectScene(button.dataset.scene)
  }
}
$('form').onreset = ()=>requestAnimationFrame(()=>{
  controls.forEach(reset=>reset())
  Object.assign(distances,{nature:6,portrait:1.5,city:6,architecture:7})
  selectScene('nature')
  $('#grid').setAttribute('aria-pressed','false')
  update()
})
$('#help').onclick = ()=>$('dialog').showModal()
$('#close').onclick = ()=>$('dialog').close()
// Use the same render path for the first preview and scene buttons.
selectScene(document.querySelector('[data-scene][aria-pressed="true"]')?.dataset.scene || 'nature')
function refreshPreview(){
  const view=$('#scene canvas')
  if(view.clientWidth && view.clientHeight &&
    (view.width!==view.clientWidth*2 || view.height!==view.clientHeight*2)) update()
}
if(typeof ResizeObserver==='function'){
  new ResizeObserver(refreshPreview).observe($('#scene'))
}else{
  window.addEventListener('resize',refreshPreview)
}
window.addEventListener('pageshow',()=>requestAnimationFrame(update))
