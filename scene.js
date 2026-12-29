const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const background = document.createElement('canvas')
const bg = background.getContext('2d')
let seed
function random(){
  seed = seed*16807%2147483647
  return seed/2147483647
}
function shape(g,color,path){
  g.fillStyle=color
  g.fill(new Path2D(path))
}
function gradient(g,y,end,...colors){
  const grad=g.createLinearGradient(0,y,0,end)
  colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c))
  return grad
}
function pine(x,y,h,color){
  bg.save()
  bg.translate(x,y)
  bg.scale(h/100,h/100)
  shape(bg,color,'M-1.6 1L0 -100 1.6 1Z')
  for(let i=0;i<50;i++){
    const side=i%2?1:-1
    const top=-100+i*1.56, w=side*(1+i*.36)*(.5+random()*.65)
    const p=new Path2D()
    p.moveTo(0,top)
    for(let j=1;j<=6;j++)p.lineTo(w*j/6,top+j*(.85+i*.026)+random()*3)
    for(let j=6;j>=0;j--)p.lineTo(w*j/6,top+6+i*.15+random()*5+j*.7)
    bg.fillStyle=color
    bg.fill(p)
  }
  bg.restore()
}
function landscape(w,h){
  seed=2375
  background.width=w
  background.height=h
  bg.setTransform(w/1000,0,0,h/480,0,0)
  bg.fillStyle=gradient(bg,0,310,'#93b7c1','#ffdab2','#ffbc78')
  bg.fillRect(0,0,1000,480)
  bg.save()
  bg.scale(1000*h/(480*w),1)
  const x=290*w*480/(1000*h)
  const glow=bg.createRadialGradient(x,146,25,x,146,253)
  glow.addColorStop(0,'#ffecb9')
  glow.addColorStop(1,'#ffba7000')
  bg.fillStyle=glow
  bg.fillRect(0,0,2*w,480)
  bg.fillStyle='#fffae0'
  bg.beginPath()
  bg.arc(x,146,34,0,7)
  bg.fill()
  bg.restore()
  for(let i=0;i<60;i++){
    const x=random()*1000,y=36+random()*135
    bg.fillStyle='#fff0ce36'
    bg.beginPath()
    bg.ellipse(x,y,random()*100,random()*3,-.03,0,7)
    bg.fill()
  }
  function ridge(points,color,rough,trees=0){
    const p=new Path2D()
    p.moveTo(-10,490)
    let noise=0
    for(let i=2;i<points.length;i+=2){
      const [x0,y0,x1,y1]=points.slice(i-2,i+2)
      for(let x=x0;x<x1;x+=2){
        noise=.87*noise+(random()-.5)*rough
        const y=y0+(y1-y0)*(x-x0)/(x1-x0)+noise
        p.lineTo(x,y)
        if(trees && random()<.45)pine(x,y+5,trees*(.25+random()),color)
      }
    }
    p.lineTo(1010,490)
    bg.fillStyle=color
    bg.fill(p)
  }
  ridge([-10,125,115,176,160,161,250,211,353,190,424,133,458,155,490,138,593,200,689,117,738,151,820,85,1010,161],gradient(bg,120,255,'#c09885','#ffe0ac'),7)
  ridge([-10,175,70,152,188,222,238,213,330,256,480,214,550,221,626,169,666,184,766,94,827,145,857,132,1010,227],gradient(bg,104,300,'#716f78','#edb78e'),6)
  shape(bg,'#ffe0b199','M595 204L629 168 656 180 620 182ZM670 179L764 94 738 136 727 135 708 163 715 142ZM773 107L823 145 798 136 800 144Z')
  ridge([-10,128,95,203,144,210,220,261,380,302,556,265,695,228,850,176,1010,125],gradient(bg,135,325,'#526776','#ecb38a'),4)
  ridge([-10,211,120,242,292,315,426,345,569,312,735,273,900,197,1010,160],gradient(bg,205,365,'#384f5c','#b9a092'),3,12)
  ridge([-10,210,120,290,300,355,470,386,710,318,1010,224],gradient(bg,245,425,'#213e48','#76827d'),2,24)
  ridge([-10,276,150,347,380,431,660,398,870,325,1010,287],'#223d41',3,53)
  for(const [x,y,h] of [[36,390,326],[90,395,247],[127,390,182],[192,405,156],[780,428,157],[885,414,266],[935,371,188],[985,383,345]])pine(x,y,h,'#142d31')
  for(let i=0;i<7;i++){
    bg.save()
    bg.translate(534+random()*132,58+random()*60)
    const size=.32+random()*.54
    bg.scale(size,size)
    shape(bg,'#404a47','M-12 -4Q-4 -4 0 0Q5 -6 13 -7Q5 -3 0 4Q-4 -1 -12 -4')
    bg.restore()
  }
  // Paint a subtle grain without reading canvas pixels (blocked by some browsers).
  const grain=document.createElement('canvas')
  grain.width=grain.height=128
  const g=grain.getContext('2d')
  const pixels=g.createImageData(128,128)
  for(let i=0;i<pixels.data.length;i+=4){
    const value=random()<.5?0:255
    pixels.data.fill(value,i,i+3)
    pixels.data[i+3]=random()*9
  }
  g.putImageData(pixels,0,0)
  bg.save()
  bg.resetTransform()
  bg.fillStyle=bg.createPattern(grain,'repeat')
  bg.fillRect(0,0,w,h)
  bg.restore()
}
function hiker(){
  const paint=(color,path)=>shape(ctx,color,path)
  const dark='#172329'
  paint(dark,'M-18 105L-20 142 -16 184 -25 194 -24 199 -7 199 -5 182 -6 153 0 125 6 153 9 196 26 196 26 191 20 186 21 148 18 105Z')
  paint('#364045','M-18 116L-10 144 -14 157 -11 181 -16 174 -20 144ZM2 119L16 116 11 123 15 146 9 161Z')
  paint('#302e2a','M-11 20Q-11 1 1 1Q14 1 11 21L8 30H-9Z')
  paint('#b73b13','M-12 15Q-14 0 0 0Q13 0 12 16Z')
  paint('#f6671f','M-12 12L12 11 13 18 -13 18Z')
  paint(dark,'M-23 95L-25 112 -32 111 -32 93ZM24 96L26 111 33 109 33 93Z')
  paint('#be3d11','M-14 30L-25 39 -33 72 -34 99 -23 101 -20 73 -21 111Q0 118 22 110L20 72 24 99 35 97 33 68 25 38 14 31Z')
  paint('#ff681b','M-14 30L-26 39 -34 70 -30 75 -34 84 -34 96 -29 97 -26 76 -19 55 -15 76 -21 105 0 110 17 106 14 55 25 77 30 95 35 94 31 79 34 71 24 38 11 31Z')
  paint('#ff9b36','M-27 41L-12 30 -21 46 -31 69ZM-33 79L-26 74 -33 91Z')
  paint(dark,'M-18 42Q-23 29 -15 26L14 26Q22 30 17 43L20 89Q16 101 -18 94Z')
  paint('#ef5315','M-17 26Q0 17 17 27L13 43 -2 48 -17 40Z')
  paint('#ff8524','M-17 26Q0 16 17 27L8 29 -12 32 -14 39Z')
  paint('#283334','M-16 51Q-15 41 0 42Q15 41 16 53L17 88Q0 94 -17 88Z')
  paint('#454845','M-13 51Q0 45 13 51L12 61 -12 61Z')
  paint(dark,'M-12 67H12V86H-12Z')
  paint('#bc8353','M-4 53H4V58H-4Z')
}

function city(w,h){
  seed=192
  background.width=w
  background.height=h
  bg.setTransform(w/1000,0,0,h/480,0,0)
  bg.fillStyle=gradient(bg,0,330,'#25375d','#986987','#ffb27b')
  bg.fillRect(0,0,1000,480)
  for(let i=0;i<80;i++){
    bg.fillStyle='#ffcee622'
    bg.fillRect(random()*1000,random()*200,random()*130,random()*3)
  }
  bg.fillStyle='#ffedcd'
  bg.beginPath()
  bg.arc(680,102,28,0,7)
  bg.fill()
  for(let layer=0;layer<3;layer++){
    const dx=26+layer*16
    for(let x=-15;x<1000;x+=dx){
      const y=110+layer*50+random()*108-Math.abs(500-x)*.14
      const color=['#785a75','#433f5e','#222e44'][layer]
      bg.fillStyle=color
      bg.fillRect(x,y,dx-2,355-y)
      bg.fillRect(x+4,y-8,dx*.42,9)
      if(random()>.6)bg.fillRect(x+12,y-32,2,33)
      bg.fillStyle='#191f3a55'
      bg.fillRect(x,y,dx*.28,355-y)
      for(let j=x+5;j<x+dx-5;j+=9){
        for(let k=y+8;k<344;k+=11){
          bg.fillStyle=random()>.64?(random()>.5?'#ffcf97':'#e19d74'):'#c8c0e120'
          bg.fillRect(j,k,5,4)
        }
      }
    }
  }
  bg.fillStyle=gradient(bg,350,480,'#554b65','#1a2636')
  bg.fillRect(0,350,1000,130)
  for(let i=0;i<1500;i++){
    bg.fillStyle=random()>.6?'#faba8259':'#171f3b73'
    bg.fillRect(random()*1000,350+random()*130,random()*32,1.8)
  }
  for(const x of [165,835]){
    bg.fillStyle='#151e2a'
    bg.fillRect(x-4,164,8,316)
    bg.fillRect(x-21,156,42,6)
    bg.fillRect(x-12,112,24,44)
    bg.fillStyle='#ffe1a3'
    bg.fillRect(x-9,116,18,35)
    const light=bg.createRadialGradient(x,135,0,x,135,93)
    light.addColorStop(0,'#ffd58fbb')
    light.addColorStop(1,'#ffb77800')
    bg.fillStyle=light
    bg.fillRect(x-93,42,186,186)
  }
  bg.fillStyle='#111b28'
  bg.fillRect(0,313,1000,9)
  for(let x=0;x<1000;x+=38)bg.fillRect(x,320,4,160)
}
function studio(w,h){
  seed=297
  background.width=w
  background.height=h
  bg.fillStyle=gradient(bg,0,h,'#233e38','#70816a','#213b39')
  bg.fillRect(0,0,w,h)
  for(let i=0;i<155;i++){
    const x=random()*w,y=random()*h,r=(.01+random()*.07)*h
    bg.fillStyle=['#ffd49955','#fff9bd66','#15362f55','#8eb07f38'][i%4]
    bg.beginPath()
    bg.arc(x,y,r,0,7)
    bg.fill()
  }
}
function model(){
  const p=(c,d)=>shape(ctx,c,d)
  const hair='#372228',skin='#de936c'
  p('#18222b','M-19 97L-15 194H-5L0 123 7 194H17L19 97Z')
  p('#141820','M-16 191L-23 199H-4V191ZM7 191V199H25L16 191Z')
  p(hair,'M-12 13Q-13 0 0 0Q15 -1 13 18L19 50H-19Z')
  p(skin,'M-31 94L-29 110 -24 111 -25 94ZM24 94L26 111 31 109 31 93Z')
  p('#d6ab72','M-6 28L-22 35Q-29 38 -31 67L-33 97H-23L-19 64 -21 110H22L19 61 24 97H34L29 47Q28 35 18 34L6 28Z')
  p('#f3e5c7','M-9 30L0 72 10 30 0 28Z')
  p('#bd8657','M-10 29L-16 43 -11 46 -15 49 1 77ZM10 29L16 43 12 46 16 49 0 77Z')
  p(skin,'M-5 19L-5 28 -9 30Q0 42 9 30L5 28V18Z')
  p('#aa5746','M-5 19L5 19 5 26Q1 32 -5 25Z')
  p('#f0ad83','M-10 11Q-8 3 0 3Q10 3 10 13L9 19Q4 26 0 26Q-5 26 -9 19Z')
  p(skin,'M0 4Q13 3 9 19Q5 25 0 26Q6 21 6 14L3 10Z')
  p(hair,'M-11 20Q-17 1 -1 0Q16 -1 12 20Q10 9 -3 6Q-10 12 -11 20Z')
  p('#613738','M-14 32Q-16 4 -5 2Q-13 10 -11 22Q-10 30 -14 32ZM-3 3Q11 3 13 22Q10 10 -3 3Z')
  for(const side of [-1,1]){
    ctx.save()
    ctx.scale(side,1)
    p('#5e3530','M1.6 12Q4 9.5 7.6 12Q4 11 1.6 12.6Z')
    p('#fff4df','M2 14Q4 12 6.7 13.8Q5 15.6 2 14Z')
    p(hair,'M2 14Q4 11.6 7.4 13Q6.6 14 5.2 13.5A1 1 0 1 1 3.3 13.6Z')
    p('#ffd98a','M9 18H10V22H9Z')
    ctx.restore()
  }
  p('#b96c51','M0 14L-1.6 18Q0 19 1.6 18L-.5 17.6Z')
  p('#a74343','M-3.5 20Q-1 19.5 0 20Q1 19.5 3.5 20Q0 24 -3.5 20Z')
}

function architecture(w,h){
  background.width=w
  background.height=h
  bg.setTransform(w/1000,0,0,h/480,0,0)
  bg.fillStyle=gradient(bg,0,350,'#609ac0','#cce3e1','#ffe4bd')
  bg.fillRect(0,0,1000,480)
  seed=738
  for(let i=0;i<36;i++){
    bg.fillStyle='#fffee84d'
    bg.beginPath()
    bg.ellipse(random()*1000,60+random()*150,15+random()*86,3+random()*8,-.05,0,7)
    bg.fill()
  }
  function rect(x,y,width,height,color){
    bg.fillStyle=color
    bg.fillRect(x,y,width,height)
  }
  for(let x=0;x<1000;x+=65){
    const y=225+random()*54
    rect(x,y,66,170,['#ca8461','#f6d2a3','#e6a566'][Math.floor(random()*3)])
    rect(x-3,y-6,70,8,'#94584c')
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)rect(x+12+j*29,y+14+i*36,13,22,'#745a56')
  }
  rect(0,349,1000,135,'#dcc1a7')
  for(let i=0;i<8;i++)rect(0,350+i*i*3,1000,1.3,'#b49784')
  for(const side of [-1,1]){
    bg.save()
    bg.translate(500,0)
    bg.scale(side,1)
    for(let i=0;i<6;i++){
      const x=104*1.31**i,s=x/430
      bg.save()
      bg.translate(x,320)
      bg.scale(s,s)
      const lit=side<0
      rect(0,-420,145,535,lit?'#f7ce98':'#b17f68')
      rect(0,-423,145,24,'#784946')
      rect(0,-407,145,9,lit?'#ffdfb1':'#d99a77')
      rect(0,-210,145,10,'#915f4d')
      rect(0,-215,145,9,'#ffdeaf')
      shape(bg,'#493f46','M12 114V-87a54 54 0 0 1 108 0V114Z')
      shape(bg,'#806052','M12 114V-87a54 54 0 0 1 85 -44Q36 -143 34 -76V114Z')
      rect(38,-337,54,91,'#384a49')
      rect(33,-342,64,7,'#fce0b1')
      rect(27,-249,76,10,'#fce0b1')
      for(let j=0;j<10;j++)rect(38,-333+8*j,54,2,'#536861')
      rect(63,-336,4,91,'#a08668')
      rect(-6,-86,24,202,lit?'#ffe6b7':'#dfa37d')
      rect(-10,-94,32,12,'#f4cb9a')
      rect(-10,97,32,22,'#d7a780')
      bg.restore()
    }
    bg.restore()
  }
}
function disk(x,y,r,color){
  ctx.fillStyle=color
  ctx.beginPath()
  ctx.arc(x,y,r,0,Math.PI*2)
  ctx.fill()
}
function ball(){
  const shade=ctx.createRadialGradient(-39,53,10,0,100,103)
  shade.addColorStop(0,'#fff')
  shade.addColorStop(.7,'#e1e4e6')
  shade.addColorStop(1,'#89969f')
  disk(0,100,100,shade)
  ctx.translate(0,100)
  ctx.clip()
  for(let i=0;i<5;i++){
    ctx.rotate(2*Math.PI/5)
    shape(ctx,'#1c2633','M-16 -23L0 -33 17 -23 0 2Z M-1 -30H1V-65H-1Z M0 -62L-27 -77 -20 -99 16 -102 28 -78Z M27 -79L68 -67 68 -64 25 -77Z')
  }
}
function bird(){
  const p=(c,d)=>shape(ctx,c,d)
  p('#362d2b','M-15 148L-23 194 -43 200H-16L-9 148ZM18 146L28 194 12 199H40L24 144Z')
  p('#344660','M-41 95L-138 155 -132 164 -18 144Z')
  p('#527799','M-101 127Q-54 93 -27 37Q-8 -20 48 11Q84 36 61 74Q83 190 -35 150Z')
  p('#f5b04c','M54 51Q88 83 48 140Q0 184 -50 134Q25 123 16 70Z')
  p('#fff4ce','M-3 52Q6 17 58 32L62 47Q31 54 13 83Z')
  p('#253341','M-20 27L60 32 92 43 57 47 28 40Z')
  p('#38516b','M18 86Q-13 62 -87 133Q-12 155 18 86Z')
  p('#a4cfea','M-58 123L-7 91 -14 103Z')
  disk(36,35,8,'#101722')
  disk(39,32,2.4,'white')
}
function car(){
  const p=(c,d)=>shape(ctx,c,d)
  p('#142229','M-253 142H248V172H-253Z')
  p('#d64628','M-265 156L-253 61 -160 48 -69 1H80L161 66Q263 70 274 116L271 162H-263Z')
  p('#fb7841','M-254 82L161 66Q266 70 273 120L-260 108Z')
  p('#233444','M-137 54L-64 9H-10V57ZM0 9H75L143 62 0 57Z')
  p('#6490a2','M-120 51L-61 13 -24 13 -88 52ZM10 13H64L127 57Z')
  p('#fff6c1','M211 83L257 92 267 111 226 106Z')
  p('#7d2c2d','M-255 77H-219L-234 99H-259Z')
  for(const x of [-172,172]){
    disk(x,151,49,'#19212b')
    disk(x,151,31,'#b4bcc4')
    disk(x,151,24,'#465461')
    disk(x,151,9,'#d2dbe3')
  }
}
function tree(){
  shape(ctx,'#634337','M-12 200L-5 119 -39 78 -5 102 0 55 7 110 43 68 8 128 13 200Z')
  seed=122
  for(let i=0;i<55;i++){
    const angle=i*2.4,r=55*Math.sqrt(random())
    const x=Math.cos(angle)*r*1.35,y=69+Math.sin(angle)*r
    disk(x,y,Math.min(y,18+random()*16),['#244e3b','#3e7041','#649044','#91ac4e'][Math.max(0,Math.min(3,Math.floor(1.7-(x+y-69)/39+random())))])
  }
  disk(0,17,17,'#839c42')
}
function tower(){
  const p=(c,d)=>shape(ctx,c,d)
  p('#be7444','M-36 200L-30 47H30L36 200Z')
  p('#efb86d','M-36 200L-30 47H15L20 200Z')
  p('#234650','M-37 52L0 0 37 52Z')
  p('#408085','M-37 52L0 0 16 52Z')
  for(const y of [51,110,184]){
    ctx.fillStyle='#ffe2a1'
    ctx.fillRect(-37,y,74,5)
  }
  disk(-7,82,21,'#513834')
  disk(-7,82,18,'#fff1c8')
  p('#283137','M-8 83V67H-6V81L5 87 4 89Z')
  for(const x of [-19,0,23]){
    ctx.fillStyle='#4b3935'
    ctx.fillRect(x-4,134,8,35)
    disk(x,134,4,'#4b3935')
  }
}
let cachedScene
function draw(ratio,blur,grid,scene,subject){

  const w=Math.round(canvas.clientWidth*2),h=Math.round(canvas.clientHeight*2)
  if(!w||!h)return
  if(background.width!==w||background.height!==h||cachedScene!==scene){
    const render={nature:landscape,portrait:studio,architecture,city}[scene]
    render(w,h)
    cachedScene=scene
  }
  canvas.width=w
  canvas.height=h
  ctx.filter='blur('+Math.min(30,blur*h*.35)+'px)'
  ctx.drawImage(background,-20,-20,w+40,h+40)
  ctx.filter='none'
  ctx.save()
  ctx.translate(w/2,h*(.5+ratio/2))
  ctx.scale(w/1000,h/480)
  if(scene==='nature'){
  shape(ctx,'#192a2d','M-520 14L-358 30 -236 53 -125 25 -91 22 -61 5 -11 -3 30 0 55 9 92 14 133 32 243 38 450 4 520 -12V300H-520Z')
  shape(ctx,'#56534a','M-166 41L-64 4 -14 -3 30 0 60 10 -16 6 -51 17 -71 15Z')
  shape(ctx,'#353b38','M-152 53L-50 17 -25 13 41 14 -33 23 -65 41ZM22 7L97 15 160 44 77 29Z')
  }else{
    ctx.fillStyle=scene==='architecture'?'#d0b498':scene==='city'?'#19202e':'#334439'
    ctx.fillRect(-500,0,1000,300)
  }
  ctx.restore()
  ctx.save()
  const face=scene==='portrait' && subject==='person'
  const offset=face?Math.max(0,Math.min(.43*ratio,.5*ratio-.41)):0
  const eyePosition=.5+offset-.43*ratio
  document.querySelector('.target').style.top=face?Math.max(.15,eyePosition)*100+'%':'50%'
  ctx.translate(w/2,h*(.5+offset))
  ctx.scale(ratio*h/200,ratio*h/200)
  ctx.translate(0,-100)
  const renderSubject={person:scene==='nature'?hiker:model,bird,ball,car,tree,tower}[subject]
  renderSubject()
  ctx.restore()
  canvas.parentElement.classList.toggle('show-grid',grid)
}
