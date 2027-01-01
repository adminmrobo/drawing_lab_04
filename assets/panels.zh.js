/* 구조 먼저 그리기 연구실 04 · 디테일 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'实验画作：'+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','实验画作：'+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
/* ===================== 디테일 그리기 도구 (SVG) ===================== */
var FC={ink:'#2a2230',skin:'#F8E3D3',skin2:'#EFCDB8',guide:'#e0337f',guide2:'#9aa5b1',iris:'#5b3f6e',hot:'#e8731a',hairP:'#E9A3C0',hairB:'#1E1B22',hairA:'#D8C09A'};
var UID=0;function uid(p){UID++;return (p||'u')+UID;}
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||FC.ink,'stroke-width':a.w||2.2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function hline(s,x1,x2,y,lab,col,right){el('line',{x1:x1,y1:y,x2:x2,y2:y,stroke:col||FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);if(lab)ktxt(s,right?x2+6:x1-6,y+4,lab,{size:12.5,fill:col||FC.guide,anchor:right?'start':'end',weight:'bold'});}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function deg(r){return r*180/Math.PI;}
function rgbA(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function avg3(a){return (a[0]+a[1]+a[2])/3;}

/* 눈 하나. cx,cy: 눈 가운데(눈머리·눈꼬리 높이의 기준), w: 눈 너비. o.side 1이면 눈머리가 왼쪽.
   o.inY/o.outY: 눈머리·눈꼬리 높이(눈 너비를 10으로 볼 때, 위가 +). o.open: 뜬 정도(1 기본) */
function eyeGeo(cx,cy,w,o){var side=o.side||1,u=w/10,inX=cx-side*w/2,outX=cx+side*w/2,yI=cy-(o.inY||0)*u,yO=cy-(o.outY==null?0.6:o.outY)*u,h=w*0.66*(o.open==null?1:o.open);
  function at(t,dy){return [lerp(inX,outX,t),lerp(yI,yO,t)+dy];}
  return {side:side,u:u,I:[inX,yI],O:[outX,yO],T1:at(0.27,-h*0.6),T2:at(0.7,-h*0.62),B2:at(0.7,h*0.4),B1:at(0.3,h*0.4),h:h,cx:(inX+outX)/2,cy:(yI+yO)/2};}
function hexD(g){return 'M'+P2(g.I[0],g.I[1])+' L'+P2(g.T1[0],g.T1[1])+' L'+P2(g.T2[0],g.T2[1])+' L'+P2(g.O[0],g.O[1])+' L'+P2(g.B2[0],g.B2[1])+' L'+P2(g.B1[0],g.B1[1])+'Z';}
function eyeD(g){/* 눈 윤곽(부드러운 육각형) */
  return 'M'+P2(g.I[0],g.I[1])+' Q'+P2(g.T1[0],g.T1[1]-g.h*0.05)+' '+P2((g.T1[0]+g.T2[0])/2,(g.T1[1]+g.T2[1])/2-g.h*0.02)+' Q'+P2(g.T2[0],g.T2[1]+g.h*0.02)+' '+P2(g.O[0],g.O[1])+
    ' Q'+P2(g.B2[0],g.B2[1]+g.h*0.02)+' '+P2((g.B1[0]+g.B2[0])/2,(g.B1[1]+g.B2[1])/2+g.h*0.03)+' Q'+P2(g.B1[0],g.B1[1])+' '+P2(g.I[0],g.I[1])+'Z';}
function eyeDraw(s,cx,cy,w,o){o=o||{};var g=eyeGeo(cx,cy,w,o),G=el('g',{},s),side=g.side;
  if(g.h<w*0.08){/* 거의 감은 눈 — 웃는 호 */
    pth(G,'M'+P2(g.I[0],g.I[1])+' Q'+P2(g.cx,g.cy-w*0.28)+' '+P2(g.O[0],g.O[1]),{w:Math.max(2.4,w*0.07)});return g;}
  var id=uid('ec');var cp=el('clipPath',{id:id},G);el('path',{d:eyeD(g)},cp);
  var scl=o.sclera||'#f6f2ef';el('path',{d:eyeD(g),fill:scl},G);
  var ix=g.cx+(o.look||0)*w*0.1,iy=g.cy-g.h*0.02,rx=w*0.26*(o.irisK||1),ry=Math.max(g.h*0.62,w*0.3);var ic=o.iris||FC.iris;
  var ig=el('g',{'clip-path':'url(#'+id+')'},G);
  if(o.paint){var gid=uid('ig');var df=el('defs',{},G);var lg=el('linearGradient',{id:gid,x1:0,y1:0,x2:0,y2:1},df);
    el('stop',{offset:'0','stop-color':o.paint.top},lg);el('stop',{offset:'0.48','stop-color':o.paint.mid},lg);el('stop',{offset:'1','stop-color':o.paint.bot},lg);
    el('ellipse',{cx:ix,cy:iy,rx:rx,ry:ry,fill:'url(#'+gid+')'},ig);
    if(o.paint.shadeLid)el('path',{d:'M'+P2(g.I[0]-5,g.I[1]-g.h)+' L'+P2(g.O[0]+5,g.O[1]-g.h)+' L'+P2(g.O[0]+5,g.O[1]-g.h*0.05)+' Q'+P2(g.cx,g.cy-g.h*0.25)+' '+P2(g.I[0]-5,g.I[1]-g.h*0.05)+'Z',fill:o.paint.shadeLid,opacity:o.paint.shadeOp==null?.35:o.paint.shadeOp},ig);}
  else el('ellipse',{cx:ix,cy:iy,rx:rx,ry:ry,fill:ic},ig);
  el('ellipse',{cx:ix,cy:iy,rx:rx,ry:ry,fill:'none',stroke:shade(ic.charAt(0)==='#'?ic:FC.iris,0.55),'stroke-width':1.4},ig);
  var pr=o.pupil==='slit'?[w*0.04,ry*0.55]:[rx*0.42,ry*0.42];el('ellipse',{cx:ix,cy:iy+ry*0.05,rx:pr[0],ry:pr[1],fill:o.pupilCol||'#1d1622'},ig);
  if(o.irisLines){for(var k=0;k<o.irisLines;k++){var a=-Math.PI*0.95+Math.PI*1.9*k/Math.max(1,o.irisLines-1);var r1=rx*0.48,r2=rx*0.92;el('line',{x1:ix+Math.cos(a)*r1,y1:iy+Math.sin(a)*r1*ry/rx,x2:ix+Math.cos(a)*r2,y2:iy+Math.sin(a)*r2*ry/rx,stroke:'rgba(20,10,25,.55)','stroke-width':1.1},ig);}}
  if(o.sparkle){var sx=ix,sy=iy;el('path',{d:'M'+P2(sx,sy-ry*0.7)+' Q'+P2(sx,sy)+' '+P2(sx+rx*0.7,sy)+' Q'+P2(sx,sy)+' '+P2(sx,sy+ry*0.7)+' Q'+P2(sx,sy)+' '+P2(sx-rx*0.7,sy)+' Q'+P2(sx,sy)+' '+P2(sx,sy-ry*0.7)+'Z',fill:'#fff'},ig);}
  var hl=o.hl==null?1:o.hl;if(hl>0){el('ellipse',{cx:ix-side*rx*0.38,cy:iy-ry*0.42,rx:rx*0.2*hl,ry:rx*0.16*hl,fill:'#fff'},ig);el('circle',{cx:ix+side*rx*0.42,cy:iy+ry*0.35,r:rx*0.08*hl,fill:'#fff',opacity:.9},ig);}
  if(o.tear){el('path',{d:'M'+P2(g.B1[0],g.B1[1]-2)+' Q'+P2(g.cx,g.B1[1]+g.h*0.05)+' '+P2(g.B2[0],g.B2[1]-2),stroke:'#9fd0f0','stroke-width':4,fill:'none',opacity:.9},G);el('path',{d:'M'+P2(g.B1[0]+3,g.B1[1])+' q -3,10 0,16 q 4,-4 0,-16',fill:'#bfe2f7',stroke:'#7fb7dc','stroke-width':1},G);}
  var lc=o.lineCol||FC.ink;
  /* 위 눈꺼풀(굵게)과 속눈썹 */
  var up='M'+P2(g.I[0],g.I[1])+' Q'+P2(g.T1[0],g.T1[1]-g.h*0.05)+' '+P2((g.T1[0]+g.T2[0])/2,(g.T1[1]+g.T2[1])/2-g.h*0.02)+' Q'+P2(g.T2[0],g.T2[1]+g.h*0.02)+' '+P2(g.O[0],g.O[1]);
  pth(G,up,{w:Math.max(3,w*0.075),stroke:lc});
  pth(G,'M'+P2(g.O[0],g.O[1])+' l'+P2(side*w*0.1,-w*0.07),{w:Math.max(2.4,w*0.05),stroke:lc});
  if(o.lash){for(var j=0;j<o.lash;j++){var t=0.12+0.82*j/Math.max(1,o.lash-1);var p=quadPt(g,t);el('line',{x1:p[0],y1:p[1],x2:p[0]+side*w*0.02,y2:p[1]-w*0.065,stroke:lc,'stroke-width':1},G);}}
  pth(G,'M'+P2(g.O[0],g.O[1])+' Q'+P2(g.B2[0],g.B2[1]+g.h*0.02)+' '+P2((g.B1[0]+g.B2[0])/2,(g.B1[1]+g.B2[1])/2+g.h*0.03)+' Q'+P2(g.B1[0],g.B1[1])+' '+P2(g.I[0],g.I[1]),{w:1.5,stroke:lc,op:.75});
  if(o.hex)el('path',{d:hexD(g),fill:'none',stroke:FC.guide,'stroke-width':1.8,'stroke-dasharray':'5 3'},s);
  g.ix=ix;g.iy=iy;g.rx=rx;g.ry=ry;g.G=G;return g;}
function quadPt(g,t){var a=g.I,b=[(g.T1[0]+g.T2[0])/2,(g.T1[1]+g.T2[1])/2-g.h*0.06],c=g.O;var m=1-t;return [m*m*a[0]+2*m*t*b[0]+t*t*c[0],m*m*a[1]+2*m*t*b[1]+t*t*c[1]];}
/* 눈썹: ang(+면 눈썹 끝이 올라감), arc(+면 위로 볼록) */
function browDraw(s,x,y,w,side,ang,arc,thick){var a=rad(ang||0),hx=w/2;var ix=x-side*hx,ox=x+side*hx;var iy=y+Math.tan(a)*hx,oy=y-Math.tan(a)*hx;var mx=(ix+ox)/2,my=(iy+oy)/2-(arc==null?4:arc*6);
  return pth(s,'M'+P2(ix,iy)+' Q'+P2(mx,my)+' '+P2(ox,oy),{w:thick||3.2});}
/* 코: 정보량 1~5 */
function noseDraw(s,x,y,sz,lv,side){side=side||1;var g=el('g',{},s);
  if(lv<=1){el('ellipse',{cx:x,cy:y,rx:sz*0.06,ry:sz*0.05,fill:FC.ink},g);}
  else if(lv===2){el('path',{d:'M'+P2(x+side*sz*0.04,y-sz*0.6)+' L'+P2(x+side*sz*0.2,y-sz*0.05)+' Q'+P2(x,y+sz*0.12)+' '+P2(x-side*sz*0.16,y)+' L'+P2(x-side*sz*0.02,y-sz*0.55)+'Z',fill:'rgba(120,90,90,.22)'},g);}
  else if(lv===3){pth(g,'M'+P2(x+side*sz*0.05,y-sz*0.55)+' L'+P2(x+side*sz*0.12,y-sz*0.3),{w:1.4,op:.8});pth(g,'M'+P2(x-side*sz*0.12,y-sz*0.02)+' L'+P2(x+side*sz*0.02,y+sz*0.03),{w:2});}
  else if(lv===4){for(var i=0;i<5;i++)el('line',{x1:x+side*(sz*0.02+i*2.2),y1:y-sz*0.62,x2:x+side*(sz*0.02+i*2.2),y2:y-sz*0.32,stroke:FC.ink,'stroke-width':1},g);pth(g,'M'+P2(x+side*sz*0.08,y-sz*0.3)+' Q'+P2(x+side*sz*0.18,y-sz*0.05)+' '+P2(x,y+sz*0.04)+' M'+P2(x-side*sz*0.14,y)+' l'+P2(side*sz*0.06,sz*0.02),{w:1.8});}
  else{pth(g,'M'+P2(x+side*sz*0.02,y-sz*0.75)+' L'+P2(x+side*sz*0.08,y-sz*0.2)+' Q'+P2(x+side*sz*0.22,y-sz*0.02)+' '+P2(x+side*sz*0.12,y+sz*0.05),{w:2});pth(g,'M'+P2(x-side*sz*0.22,y-sz*0.02)+' q '+P2(side*sz*0.04,sz*0.06)+' '+P2(side*sz*0.1,sz*0.03)+' M'+P2(x+side*sz*0.02,y+sz*0.04)+' q '+P2(side*sz*0.05,sz*0.02)+' '+P2(side*sz*0.1,-sz*0.01),{w:1.6});}
  return g;}
/* 입 모양 */
var MOUTHS={smile:'笑着的嘴',open:'张开的嘴',closed:'闭合的嘴',wide:'大张的嘴',half:'半张的嘴',grin:'坏笑的嘴'};
function mouthDraw(s,x,y,w,type){var g=el('g',{},s),hw=w/2;
  if(type==='smile')pth(g,'M'+P2(x-hw,y)+' Q'+P2(x,y+w*0.32)+' '+P2(x+hw,y),{w:2.4});
  else if(type==='closed')pth(g,'M'+P2(x-hw*0.6,y+w*0.06)+' Q'+P2(x,y-w*0.1)+' '+P2(x+hw*0.6,y+w*0.06),{w:2.4});
  else if(type==='half'){el('path',{d:'M'+P2(x-hw*0.6,y)+' L'+P2(x+hw*0.6,y)+' L'+P2(x+hw*0.5,y+w*0.1)+' L'+P2(x-hw*0.5,y+w*0.1)+'Z',fill:'#5a2a35',stroke:FC.ink,'stroke-width':1.8},g);}
  else if(type==='open'){el('path',{d:'M'+P2(x-hw*0.6,y)+' Q'+P2(x,y-w*0.06)+' '+P2(x+hw*0.6,y)+' Q'+P2(x+hw*0.55,y+w*0.55)+' '+P2(x,y+w*0.6)+' Q'+P2(x-hw*0.55,y+w*0.55)+' '+P2(x-hw*0.6,y)+'Z',fill:'#5a2a35',stroke:FC.ink,'stroke-width':2},g);el('ellipse',{cx:x,cy:y+w*0.45,rx:hw*0.35,ry:w*0.1,fill:'#d9707f'},g);}
  else if(type==='wide'){el('path',{d:'M'+P2(x-hw,y-w*0.02)+' L'+P2(x+hw,y-w*0.02)+' Q'+P2(x+hw*0.85,y+w*0.75)+' '+P2(x,y+w*0.8)+' Q'+P2(x-hw*0.85,y+w*0.75)+' '+P2(x-hw,y-w*0.02)+'Z',fill:'#5a2a35',stroke:FC.ink,'stroke-width':2.2},g);el('rect',{x:x-hw*0.85,y:y-w*0.02,width:hw*1.7,height:w*0.12,fill:'#fff',stroke:FC.ink,'stroke-width':1},g);el('ellipse',{cx:x,cy:y+w*0.6,rx:hw*0.45,ry:w*0.12,fill:'#d9707f'},g);}
  else if(type==='grin'){el('path',{d:'M'+P2(x-hw,y-w*0.05)+' Q'+P2(x,y+w*0.18)+' '+P2(x+hw,y-w*0.05)+' Q'+P2(x,y+w*0.42)+' '+P2(x-hw,y-w*0.05)+'Z',fill:'#fff',stroke:FC.ink,'stroke-width':2},g);var zz='M'+P2(x-hw*0.8,y+w*0.05);for(var i=1;i<=8;i++)zz+=' L'+P2(x-hw*0.8+hw*1.6*i/8,y+w*(i%2?0.14:0.07));pth(g,zz,{w:1.2});}
  return g;}
/* 앞에서 본 머리(표정용). o: hair, brow(기울기°), arc, open, eye(normal|sparkle|tear|tired|angry), mouth, nose */
function headF(s,cx,top,H,o){o=o||{};var R=H*0.47,cy=top+R,chin=top+H,ey=top+H*0.5,ew=R*0.38,gap=ew*1.1,g=el('g',{},s);
  var hc=o.hair||FC.hairP;
  if(!o.noHair)el('path',{d:'M'+P2(cx-R*1.12,ey+H*0.32)+' Q'+P2(cx-R*1.28,top-H*0.07)+' '+P2(cx,top-H*0.07)+' Q'+P2(cx+R*1.28,top-H*0.07)+' '+P2(cx+R*1.12,ey+H*0.32)+'Z',fill:hc,stroke:FC.ink,'stroke-width':2},g);
  [-1,1].forEach(function(d){var ex=cx+d*R*0.86;pth(g,'M'+P2(ex,ey+ew*0.2)+' C'+P2(ex+d*H*0.1,ey)+' '+P2(ex+d*H*0.1,ey+H*0.16)+' '+P2(ex,ey+H*0.15),{fill:FC.skin,w:2});});
  el('path',{d:'M'+P2(cx,top)+' C'+P2(cx-R*0.56,top)+' '+P2(cx-R*0.88,cy-R*0.62)+' '+P2(cx-R*0.88,cy)+' C'+P2(cx-R*0.88,cy+R*0.55)+' '+P2(cx-R*0.36,chin-R*0.1)+' '+P2(cx,chin)+' C'+P2(cx+R*0.36,chin-R*0.1)+' '+P2(cx+R*0.88,cy+R*0.55)+' '+P2(cx+R*0.88,cy)+' C'+P2(cx+R*0.88,cy-R*0.62)+' '+P2(cx+R*0.56,top)+' '+P2(cx,top)+'Z',fill:FC.skin,stroke:FC.ink,'stroke-width':2.4},g);
  if(o.blush)[-1,1].forEach(function(d){el('ellipse',{cx:cx+d*(gap/2+ew/2),cy:ey+ew*0.85,rx:ew*0.36,ry:ew*0.14,fill:'rgba(240,120,140,.35)'},g);});
  var et=o.eye||'normal',op=o.open==null?1:o.open;var ang=o.brow||0;if(et==='angry'&&o.brow==null)ang=14;if(et==='tear'&&o.brow==null)ang=-14;
  var outY=0.6,inY=0;if(et==='tired'){op=Math.min(op,0.45);}
  [-1,1].forEach(function(d){var x=cx+d*(gap/2+ew/2);eyeDraw(g,x,ey+ew*0.2,ew,{side:d,open:op,inY:inY+(et==='angry'?0.6:0),outY:outY+(et==='angry'?0.8:et==='tear'?-0.6:0),sparkle:et==='sparkle',tear:et==='tear',hl:et==='tired'?0:1,iris:o.iris,look:0});
    browDraw(g,x+d*ew*0.05,ey-ew*(0.62+(et==='tired'?0:0.05))-(op-1)*ew*0.25,ew*1.05,d,ang,o.arc,2.8);});
  if(o.nose!==false)noseDraw(g,cx,ey+H*0.2,H*0.12,o.nose||1);
  mouthDraw(g,cx,chin-H*0.14,H*0.14,o.mouth||'smile');
  /* 앞머리 */
  if(o.noHair)return {g:g,R:R,ey:ey,ew:ew,chin:chin,top:top,cx:cx};
  var bd='M'+P2(cx-R*1.02,ey-ew*0.1)+' Q'+P2(cx-R*1.05,top-H*0.05)+' '+P2(cx,top-H*0.06)+' Q'+P2(cx+R*1.05,top-H*0.05)+' '+P2(cx+R*1.02,ey-ew*0.1);var n=9;
  var prev=[cx+R*1.02,ey-ew*0.1];for(var i=0;i<=n;i++){var x=cx+R*(1.0-2*i/n);var tip=i%2===1;var tipy=tip?ey-ew*(1.0+0.1*((i*7)%3)):top+H*(0.2+0.03*Math.abs(i-n/2)/n*4);if(i===0||i===n)tipy=ey-ew*0.1;
    var cxp=tip?(prev[0]*0.25+x*0.75):(prev[0]*0.75+x*0.25),cyp=tip?(prev[1]*0.35+tipy*0.65):(prev[1]*0.65+tipy*0.35);bd+=' Q'+P2(cxp,cyp)+' '+P2(x,tipy);prev=[x,tipy];}
  el('path',{d:bd+'Z',fill:hc,stroke:FC.ink,'stroke-width':2,'stroke-linejoin':'round'},g);
  if(o.buns)[-1,1].forEach(function(d){el('circle',{cx:cx+d*R*0.55,cy:top-H*0.02,r:R*0.28,fill:hc,stroke:FC.ink,'stroke-width':2},g);});
  return {g:g,R:R,ey:ey,ew:ew,chin:chin,top:top,cx:cx};}

/* ===================== 1부 눈의 모양(모아) ===================== */
P.p1_hex=function(h){var W=520,H=330;
  function draw(){var a=rv(h,'inY')/10,b=rv(h,'outY')/10;var s=svgOf(h,W,H);bg(s,W,H);
    var g=eyeDraw(s,260,190,300,{inY:a,outY:b,hex:true,iris:'#8a5a2b',lash:0});
    el('line',{x1:g.I[0],y1:g.I[1],x2:g.O[0],y2:g.O[1],stroke:C.blue,'stroke-width':2.2,'stroke-dasharray':'7 4'},s);
    el('circle',{cx:g.I[0],cy:g.I[1],r:7,fill:C.blue},s);el('circle',{cx:g.O[0],cy:g.O[1],r:7,fill:C.blue},s);
    ktxt(s,g.I[0],g.I[1]+28,'内眼角',{size:13,anchor:'middle',fill:C.blue,weight:'bold'});ktxt(s,g.O[0],g.O[1]+28,'外眼角',{size:13,anchor:'middle',fill:C.blue,weight:'bold'});
    hline(s,90,430,190,'',FC.guide2);
    var ang=deg(Math.atan((b-a)/10));var lab=ang>=8?'上扬的眼睛——锐利而有气势的印象':ang>=0?'基础眼睛——外眼角略微上扬':'下垂的眼睛——柔和温顺的印象';
    out(h).innerHTML='若将眼宽视为 10，则外眼角比内眼角 <b>'+num(b-a,1)+'</b> 更高 → 倾斜度 '+num(b-a,1)+' ÷ 10 = <b>'+num((b-a)/10,2)+'</b>，角度约 <b>'+num(ang,1)+'°</b> → <b>'+lab+'</b>. '+
      (a<0&&ang>=8?'延伸至内眼角，显得更加锐利。':'')+' <span class="hint">眼珠和睫毛保持不变，只移动了两个顶点。</span>';}
  allIn(h,draw);draw();};
P.p1_cornea=function(h){var W=520,H=340;
  function draw(){var v=rv(h,'pupil');var s=svgOf(h,W,H);bg(s,W,H);var cx=300,cy=170,r=110;
    el('path',{d:'M'+P2(cx-60,cy-150)+' Q'+P2(cx-180,cy-150)+' '+P2(cx-190,cy-40)+' L'+P2(cx-150,cy+10)+' L'+P2(cx-180,cy+150)+' L'+P2(cx-60,cy+160)+'Z',fill:'#cfe3f4',opacity:.6},s);
    ktxt(s,cx-205,cy-120,'眼眶·鼻侧（侧脸视角）',{size:11.5,fill:C.muted});
    el('circle',{cx:cx,cy:cy,r:r,fill:'#fbf6f2',stroke:FC.ink,'stroke-width':2},s);
    var ix=cx-r*0.82,ih=r*0.56;
    var corn='M'+P2(ix,cy-ih)+' Q'+P2(ix-r*0.42,cy)+' '+P2(ix,cy+ih);el('path',{d:corn+' Z',fill:'rgba(160,210,240,.35)'},s);pth(s,corn,{stroke:C.blue,w:2.4});
    el('line',{x1:ix,y1:cy-ih,x2:ix,y2:cy+ih,stroke:'#8a5a2b','stroke-width':6},s);
    var px=ix-v*r*0.025;el('ellipse',{cx:px,cy:cy,rx:5,ry:ih*0.38,fill:'#1d1622'},s);
    ktxt(s,ix-r*0.5,cy-ih-10,'角膜（透明膜）',{size:12.5,fill:C.blue,weight:'bold',anchor:'middle'});ktxt(s,ix+14,cy+ih+20,'虹膜',{size:12.5,fill:'#8a5a2b',weight:'bold'});ktxt(s,px-14,cy+ih*0.55,'瞳孔',{size:12.5,fill:C.ink,weight:'bold',anchor:'end'});
    var surf=ix-r*0.21;var st=v<=2?0:(px>surf+3?1:2);var txt=['瞳孔位于角膜内侧（虹膜面之上）——结构正确','瞳孔紧贴在角膜表面','瞳孔突出于角膜之外'];
    out(h).innerHTML='瞳孔位置 <b>'+v+'</b>（0 = 虹膜面）。直到角膜表面 <b>'+f2(Math.max(0,px-surf),0)+'px</b>. '+verdict(st===0,txt[st])+'. <span class="hint">顺序由外向内依次为角膜 → 虹膜 → 瞳孔（虹膜中央的孔）。</span>';}
  allIn(h,draw);draw();};
P.p1_sphere=function(h){var W=520,H=380;
  function draw(){var th=rv(h,'turn'),k=rv(h,'far')/100;var s=svgOf(h,W,H);bg(s,W,H);var cx=260,cy=190,R=150,al=25;
    el('circle',{cx:cx,cy:cy,r:R,fill:FC.skin,stroke:FC.ink,'stroke-width':2.2},s);
    if(th===0)el('line',{x1:cx,y1:cy-R,x2:cx,y2:cy+R,stroke:FC.guide,'stroke-width':1.8,'stroke-dasharray':'6 4'},s);
    else{el('path',{d:'M'+P2(cx,cy-R)+' A'+R*Math.sin(rad(th))+','+R+' 0 0 0 '+P2(cx,cy+R),fill:'none',stroke:FC.guide,'stroke-width':1.8,'stroke-dasharray':'6 4'},s);}
    hline(s,cx-R,cx+R,cy-8,'',FC.guide2);
    var near=Math.cos(rad(th-al)),far=Math.cos(rad(th+al)),ratio=far/near,ew=R*0.42;
    var xN=cx+R*Math.sin(rad(al-th)),xF=cx-R*Math.sin(rad(al+th));
    eyeDraw(s,xN,cy,ew*near/0.906,{side:1,iris:'#3d6fb0',hex:true});eyeDraw(s,xF,cy,ew*near/0.906*k,{side:-1,iris:'#3d6fb0',hex:true});
    ktxt(s,xN,cy+ew*0.7,'前方的眼睛',{size:12,anchor:'middle',fill:C.ink});ktxt(s,xF,cy+ew*0.7,'内眼',{size:12,anchor:'middle',fill:C.ink});
    var ok=Math.abs(k-ratio)<=0.08;
    out(h).innerHTML='头部 <b>'+th+'°</b> 时，球面上的两只眼睛（距中心 ±'+al+'°)的宽度为 cos('+(th-al)+'°) = <b>'+f2(near,3)+'</b>, cos('+(th+al)+'°) = <b>'+f2(far,3)+'</b> 看起来 → 内眼相当于前方眼睛的 <b>'+f2(ratio*100,0)+'%</b>。当前内眼距为 <b>'+f2(k*100,0)+'%</b>. '+
      verdict(ok,ok?'顺着球面恰当地收窄了':k>ratio?'内眼距过宽，脸部看起来像是正对前方，显得不协调':'内眼收得太窄了');}
  allIn(h,draw);draw();};
P.p1_hatch=function(h){var W=520,H=320;
  function draw(){var L=rv(h,'lash'),I=rv(h,'iris');var s=svgOf(h,W,H);bg(s,W,H);eyeDraw(s,260,180,300,{lash:L,irisLines:I,iris:'#c7c0cc',pupilCol:'#5a4a62',hl:1});
    var ok=I>0&&I<=L*0.7,flat=I===0;
    out(h).innerHTML='睫毛线 <b>'+L+'</b> 个，虹膜线条 <b>'+I+'</b> 个 → 虹膜 ÷ 睫毛 = <b>'+f2(L?I/L:0,2)+'</b>. '+
      (flat?verdict(L<=10,L<=10?'没有虹膜线条的简约眼睛——适合变形画风':'只有睫毛很深，虹膜显得空洞'):verdict(ok,ok?'虹膜线条比睫毛稀疏——瞳孔显得清澈':'虹膜线条与睫毛一样密集，使瞳孔显得浑浊'))+
      ' <span class="hint">线条方向：睫毛沿眼睑走向，虹膜从瞳孔向外辐射。</span>';}
  allIn(h,draw);draw();};

/* ===================== 2부 눈 칠하기와 표정(하루) ===================== */
var SKIN=[247,224,206];
P.p2_sclera=function(h){var W=520,H=300,tint='warm';seg2(h,function(v){tint=v;draw();});
  function draw(){var L=rv(h,'light');var T={white:[1,1,1],warm:[1,0.965,0.945],cool:[0.955,0.97,1]}[tint];var sc=[L*T[0],L*T[1],L*T[2]].map(function(v){return Math.min(255,v);});
    var s=svgOf(h,W,H);bg(s,W,H);el('rect',{x:20,y:20,width:480,height:260,rx:14,fill:rgbA(SKIN)},s);eyeDraw(s,260,165,300,{sclera:rgbA(sc),iris:'#4a6fb5',lash:6});
    var a=avg3(sc),k=avg3(SKIN);var pure=sc[0]>=254&&sc[1]>=254&&sc[2]>=254;var ok=!pure&&a>k+2&&a<=246;
    out(h).innerHTML='眼白 RGB <b>'+sc.map(function(v){return Math.round(v);}).join(', ')+'</b> · 亮度（三值平均）<b>'+f2(a,1)+'</b> · 肤色亮度 <b>'+f2(k,1)+'</b>. '+
      (pure?verdict(false,'纯白——看起来像剪纸贴上去的，只有眼睛显得突出'):a<=k+2?verdict(false,'眼白与皮肤一样暗，使眼睛显得浑浊'):a>246?verdict(false,'几乎纯白——请再稍微调低一些'):verdict(true,'比皮肤稍亮但并非纯白——与脸部自然融合'))+(tint==='warm'?' · 偏暖色的眼白与肤色很协调。':'');}
  allIn(h,draw);draw();};
var IRIS=[170,45,70],GLOW=[230,150,70];
P.p2_layers=function(h){var W=520,H=320;
  function draw(){var m=rv(h,'mult'),op=rv(h,'add')/100;var top=IRIS.map(function(v){return v*m/255;}),bot=IRIS.map(function(v,i){return Math.min(255,v+GLOW[i]*op);});
    var s=svgOf(h,W,H);bg(s,W,H);el('rect',{x:20,y:20,width:480,height:220,rx:14,fill:rgbA(SKIN)},s);
    eyeDraw(s,190,140,250,{sclera:'rgb(238,230,226)',paint:{top:rgbA(top),mid:rgbA(IRIS),bot:rgbA(bot),shadeLid:m<250?'rgb(70,40,70)':null,shadeOp:(255-m)/255*0.7},lash:6});
    [['底色',IRIS],['相乘后（上方）',top],['相加后（下方）',bot]].forEach(function(q,i){el('rect',{x:360,y:40+i*62,width:44,height:44,rx:8,fill:rgbA(q[1]),stroke:'#d0d6de'},s);ktxt(s,412,58+i*62,q[0],{size:12,fill:C.ink,weight:'bold'});ktxt(s,412,76+i*62,q[1].map(function(v){return Math.round(v);}).join(','),{size:11.5});});
    var okM=m>=130&&m<=205,okA=op>=0.4&&op<=0.7,blown=bot.some(function(v){return v>=255;});
    out(h).innerHTML='相乘：红 '+IRIS[0]+' × '+m+' ÷ 255 = <b>'+f2(top[0],1)+'</b>（变暗）· 相加：红 '+IRIS[0]+' + '+GLOW[0]+' × '+f2(op,2)+' = <b>'+f2(IRIS[0]+GLOW[0]*op,1)+'</b>'+(IRIS[0]+GLOW[0]*op>255?' → 停在 255':'')+'. '+
      verdict(okM,okM?'上方阴影合适':m>205?'相乘颜色太亮，几乎看不出阴影':'相乘颜色太暗，瞳孔上方一片漆黑')+' · '+verdict(okA&&!blown,okA&&!blown?'下方光线适中':blown?'光线泛白过曝——请降低不透明度':op<0.4?'光线过弱，瞳孔显得平板':'光线过强，瞳孔闪闪发亮');}
  allIn(h,draw);draw();};
var EMO=[['安静的喜悦','joy','low'],['兴奋的喜悦','joy','high'],['压抑的怒火','anger','low'],['爆发的怒火','anger','high'],['忍住的悲伤','sad','low'],['涌上心头的悲伤','sad','high']];
function readEmo(ang,open){var kind=ang>=8?'anger':ang<=-8?'sad':'joy';var high=kind==='sad'?open<0.7:open>1.0;var mid=kind==='sad'?open>=0.7&&open<0.95:open>=0.7&&open<=1.0;return {kind:kind,high:high,mid:mid};}
function emoName(r){var K={joy:['安静的喜悦','兴奋的喜悦'],anger:['压抑的怒火','爆发的怒火'],sad:['忍住的悲伤','涌上心头的悲伤']}[r.kind];return r.mid?K[0].replace('安静的','普通的').replace('忍耐的','普通的')+'（中等）':K[r.high?1:0];}
P.p2_brow=function(h){var W=520,H=380;
  function draw(){var ang=rv(h,'brow'),op=rv(h,'open')/100,tg=+rv(h,'target');var s=svgOf(h,W,H);bg(s,W,H);
    var r=readEmo(ang,op);var et=r.kind==='anger'?'normal':r.kind==='sad'?'normal':(op<0.45?'normal':'sparkle');
    headF(s,260,40,320,{brow:ang,open:op,eye:et,mouth:'closed',hair:FC.hairP,buns:true,arc:r.kind==='joy'?1:0.3});
    var T=EMO[tg],got=!r.mid&&r.kind===T[1]&&(T[2]==='high')===r.high;
    out(h).innerHTML='眉梢倾斜度 <b>'+num(ang,0)+'°</b>（+ 表示末端上翘）· 睁眼程度 <b>'+f2(op*100,0)+'%</b> → 读取到的表情：<b>'+emoName(r)+'</b>。目标 <b>'+T[0]+'</b>: '+verdict(got,got?'答对了':'还不一样')+
      '. <span class="hint">嘴保持闭合不变——用眉毛的方向选择情绪的种类，用睁眼的程度选择强度。悲伤则相反，眯眼越细，情绪看起来越汹涌。</span>';}
  allIn(h,draw);draw();};
var EYES={sparkle:['闪亮的眼睛','期待·喜悦'],angry:['愤怒的眼睛','愤怒'],tear:['含泪的眼睛','悲伤'],tired:['疲惫的眼睛','无精打采']};
var READ={sparkle:{smile:'喜悦与期待感强烈',open:'惊讶并赞叹',closed:'强压心动',wide:'欢呼',half:'呆呆出神',grin:'心怀兴奋的算盘'},
 angry:{smile:'笑着压抑怒火（令人害怕）',open:'质问并提高嗓门',closed:'小小的不悦',wide:'怒火爆发了',half:'无语得说不出话',grin:'心怀不轨'},
 tear:{smile:'因安心而哭',open:'抽泣',closed:'强忍着哭（也可能被读成撒娇）',wide:'放声大哭',half:'呆呆地流着泪',grin:'边哭边强颜欢笑'},
 tired:{smile:'虽然疲惫，但仍笑着',open:'像打哈欠一样无精打采',closed:'默默忍耐',wide:'累得大喊',half:'毫无想法',grin:'疲惫却诡异地笑着'}};
P.p2_mouth=function(h){var W=520,H=380,eye='sparkle',mouth='smile';
  ctl(h).querySelectorAll('button[data-e]').forEach(function(b){b.addEventListener('click',function(){ctl(h).querySelectorAll('button[data-e]').forEach(function(x){x.classList.remove('on');});b.classList.add('on');eye=b.dataset.e;draw();});});
  ctl(h).querySelectorAll('button[data-m]').forEach(function(b){b.addEventListener('click',function(){ctl(h).querySelectorAll('button[data-m]').forEach(function(x){x.classList.remove('on');});b.classList.add('on');mouth=b.dataset.m;draw();});});
  function draw(){var s=svgOf(h,W,H);bg(s,W,H);headF(s,260,40,320,{eye:eye,mouth:mouth,hair:FC.hairP,buns:true,open:eye==='angry'?0.85:1});
    out(h).innerHTML='<b>'+EYES[eye][0]+'</b> + <b>'+MOUTHS[mouth]+'</b> → <b>'+READ[eye][mouth]+'</b>。<span class="hint">保持眼睛不变，只改变嘴巴试试看。用眼睛选择情绪的底色，用嘴巴选择将这种情绪表达出来的程度。</span>';}
  draw();};

/* ===================== 3부 코·귀·입(시아·박사) ===================== */
var NLV=['','鼻尖一点','仅阴影','鼻尖 + 少许鼻梁','鼻梁上的斜线','鼻梁与鼻翼清晰'];
P.p3_nose=function(h){var W=540,H=330;
  function draw(){var n=rv(h,'nose'),f=rv(h,'face');var s=svgOf(h,W,H);bg(s,W,H);
    [140,400].forEach(function(cx,i){var lvN=i?n:3;el('rect',{x:cx-110,y:20,width:220,height:290,rx:16,fill:i?'#fff':'#f5f7fa',stroke:'#e3e8ee'},s);
      var lash=[0,2,4,8,14,20][f];[-1,1].forEach(function(d){eyeDraw(s,cx+d*52,110,74,{side:d,lash:i?lash:6,irisLines:i?Math.round(lash*0.5):3,iris:'#3a3a44',open:0.9});});
      noseDraw(s,cx,190,90,lvN);mouthDraw(s,cx,240,40,'closed');ktxt(s,cx,300,i?'当前选择的鼻子':'对比：中等（3）',{size:12,anchor:'middle',fill:C.muted});});
    var d=Math.abs(n-f),ok=d<=1;
    out(h).innerHTML='鼻子信息量 <b>'+n+'</b>('+NLV[n]+') · 眼部信息量 <b>'+f+'</b> · 差值 <b>'+d+'</b>. '+verdict(ok,ok?'鼻子与眼睛的绘制量相匹配':n>f?'只有鼻子逼真且颜色较深，在脸上显得很突兀':'眼睛很细致，但鼻子过于简单，脸部中央显得空洞')+
      ' <span class="hint">真实的鼻子 → 只保留轮廓线 → 从中挑选几条。选的线越少，鼻子就越简约（变形风格）。</span>';}
  allIn(h,draw);draw();};
P.p3_ear=function(h){var W=540,H=360;
  function draw(){var ey=rv(h,'ear')/100,th=rv(h,'view');var s=svgOf(h,W,H);bg(s,W,H);var cx=210,cy=170,r=120,top=cy-r,chin=cy+r*0.82,HH=chin-top,eyeY=top+HH*0.5,noseY=top+HH*0.72;
    var d='M'+P2(cx+r*0.15,chin+r*0.55)+' L'+P2(cx+r*0.18,chin-r*0.05)+' C'+P2(cx+r*0.95,cy+r*0.4)+' '+P2(cx+r*1.05,cy-r*0.2)+' '+P2(cx+r*0.7,cy-r*0.75)+' C'+P2(cx+r*0.3,top-r*0.05)+' '+P2(cx-r*0.6,top)+' '+P2(cx-r*0.92,cy-r*0.4)+' L'+P2(cx-r*0.95,eyeY-r*0.1)+' L'+P2(cx-r*1.12,noseY)+' L'+P2(cx-r*0.94,noseY+r*0.08)+' L'+P2(cx-r*0.97,noseY+r*0.24)+' L'+P2(cx-r*0.9,noseY+r*0.32)+' L'+P2(cx-r*0.86,chin-r*0.04)+' Q'+P2(cx-r*0.7,chin+r*0.03)+' '+P2(cx-r*0.35,chin-r*0.12)+' L'+P2(cx-r*0.2,chin+r*0.55);
    el('path',{d:d,fill:FC.skin,stroke:FC.ink,'stroke-width':2.4},s);
    el('path',{d:'M'+P2(cx-r*0.88,eyeY-r*0.02)+' l '+P2(r*0.14,-r*0.05)+' l '+P2(-r*0.06,r*0.16)+'Z',fill:'#3a3a44'},s);
    hline(s,cx-r*1.25,cx+r*1.02,eyeY,'眼睛',FC.guide,true);hline(s,cx-r*1.25,cx+r*1.02,noseY,'鼻尖',FC.guide,true);
    var eh=HH*0.24,ecy=top+HH*ey,ex=cx+r*0.12;el('path',{d:'M'+P2(ex,ecy-eh/2)+' C'+P2(ex+eh*0.55,ecy-eh*0.62)+' '+P2(ex+eh*0.5,ecy+eh*0.35)+' '+P2(ex+eh*0.05,ecy+eh/2)+' Q'+P2(ex-eh*0.1,ecy)+' '+P2(ex,ecy-eh/2)+'Z',fill:'#f2c9bd',stroke:FC.ink,'stroke-width':2},s);
    pth(s,'M'+P2(ex+eh*0.08,ecy-eh*0.3)+' Q'+P2(ex+eh*0.32,ecy-eh*0.28)+' '+P2(ex+eh*0.28,ecy+eh*0.1),{w:1.5});
    var midT=(eyeY+noseY)/2;var ok=Math.abs(ecy-midT)<=HH*0.035;
    /* 보는 각도에 따른 귀 너비 */
    var ox=450,oy=60,w=10*Math.abs(Math.sin(rad(th)))+1.5;el('rect',{x:ox-70,y:oy-30,width:140,height:250,rx:12,fill:'#fff',stroke:'#e3e8ee'},s);
    el('ellipse',{cx:ox,cy:oy+90,rx:w*4.5,ry:62,fill:'#f2c9bd',stroke:FC.ink,'stroke-width':2},s);ktxt(s,ox,oy+180,(th<30?'正面':th<=150?(th>60&&th<120?'侧面':'倾斜'):'后')+' '+th+'°',{size:12.5,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,ox,oy+200,'耳宽 '+f2(w,1),{size:12.5,anchor:'middle',fill:C.teal,weight:'bold'});
    out(h).innerHTML='耳朵中部高度 <b>'+f2(ey*100,0)+'%</b>（以头部高度为准）· 眼睛与鼻尖之间的中点为 <b>'+f2((0.5+0.72)/2*100,0)+'%</b>. '+verdict(ok,ok?'耳朵位于眼睛与鼻尖之间——位置恰当':ecy<midT?'耳朵偏高，看起来脸像是朝上':'耳朵偏低，看起来脸像是朝下')+
      ' · 观看角度 <b>'+th+'°</b>：耳宽 = 10 × |sin '+th+'°| + 厚度 1.5 = <b>'+f2(w,1)+'</b>.';}
  allIn(h,draw);draw();};
P.p3_open=function(h){var W=520,H=360;
  function draw(){var a=rv(h,'jaw'),wrong=rv(h,'wrong');var s=svgOf(h,W,H);bg(s,W,H);var cx=260,y0=120,D=60,dep=D*Math.sin(rad(a)),drop=a*3.2;
    el('path',{d:'M'+P2(cx-170,40)+' L'+P2(cx-165,y0+40+drop*0.6)+' Q'+P2(cx-110,y0+150+drop)+' '+P2(cx,y0+175+drop)+' Q'+P2(cx+110,y0+150+drop)+' '+P2(cx+165,y0+40+drop*0.6)+' L'+P2(cx+170,40)+'Z',fill:FC.skin,stroke:FC.ink,'stroke-width':2.2},s);
    var mw=130,top=y0,bot=y0+18+drop;el('path',{d:'M'+P2(cx-mw,top)+' Q'+P2(cx,top-10)+' '+P2(cx+mw,top)+' Q'+P2(cx+mw*0.85,bot+12)+' '+P2(cx,bot+18)+' Q'+P2(cx-mw*0.85,bot+12)+' '+P2(cx-mw,top)+'Z',fill:'#5a2a35',stroke:FC.ink,'stroke-width':2.2},s);
    el('rect',{x:cx-mw*0.72,y:top-2,width:mw*1.44,height:16,rx:3,fill:'#fff',stroke:FC.ink,'stroke-width':1.4},s);for(var i=1;i<8;i++)el('line',{x1:cx-mw*0.72+mw*1.44*i/8,y1:top-1,x2:cx-mw*0.72+mw*1.44*i/8,y2:top+13,stroke:'#b9b1b8','stroke-width':1},s);
    var ly=bot+6;if(wrong){el('rect',{x:cx-mw*0.7,y:ly-14,width:mw*1.4,height:14,rx:3,fill:'#fff',stroke:FC.ink,'stroke-width':1.4},s);}
    else{var uw=mw*0.7,ud=dep;var dd='M'+P2(cx-uw,ly-ud-6)+' Q'+P2(cx-uw,ly+4)+' '+P2(cx,ly+4)+' Q'+P2(cx+uw,ly+4)+' '+P2(cx+uw,ly-ud-6);
      el('path',{d:dd,fill:'none',stroke:'#fff','stroke-width':14,'stroke-linecap':'round'},s);pth(s,dd,{w:1.2,stroke:'#8d8590'});}
    el('ellipse',{cx:cx,cy:ly-dep*0.5-2,rx:mw*0.38,ry:Math.max(4,dep*0.45),fill:'#d9707f'},s);
    ktxt(s,cx+mw+18,top+10,'上牙列——一字形',{size:12.5,fill:C.ink,weight:'bold'});ktxt(s,cx+mw+18,ly,'下方线条 — '+(wrong?'一（错误答案）':'U'),{size:12.5,fill:wrong?C.red:C.teal,weight:'bold'});
    out(h).innerHTML='下颌 <b>'+a+'°</b> 张开 → 下方那条线（深度 10）可见的深度 = 10 × sin '+a+'° = <b>'+f2(dep/6,1)+'</b>. '+(wrong?verdict(false,'下齿也画成一字形，口腔看起来像扁平的板子'):verdict(a>=8,a>=8?'上齿为一字形，下齿为U字形——俯视角度下可见圆弧形的牙列':'嘴还几乎闭合——张得越大，U形越深'))+'. <span class="hint">上颌与头部相连、不会移动，只有下颌以耳前为轴转动。</span>';}
  allIn(h,draw);draw();};
P.p3_molar=function(h){var W=540,H=340;
  function draw(){var t=rv(h,'conv')/100;var s=svgOf(h,W,H);bg(s,W,H);var A=[150,140],B=[150,215],V=[420,178];
    el('path',{d:'M'+P2(110,130)+' Q'+P2(270,95)+' '+P2(430,160)+' Q'+P2(300,250)+' '+P2(110,230)+' Q'+P2(90,180)+' '+P2(110,130)+'Z',fill:'#5a2a35',stroke:FC.ink,'stroke-width':2.2},s);
    function dir(P0){var v=[lerp(1,V[0]-P0[0],t),lerp(0,V[1]-P0[1],t)];var L=Math.hypot(v[0],v[1]);return [v[0]/L,v[1]/L];}
    var du=dir(A),dl=dir(B);[[A,du,-1],[B,dl,1]].forEach(function(q){var P0=q[0],d=q[1];for(var i=0;i<6;i++){var x=P0[0]+d[0]*i*42,y=P0[1]+d[1]*i*42;var sz=22*(1-i*0.11);el('rect',{x:x-sz/2,y:y-(q[2]<0?0:sz*0.8),width:sz,height:sz*0.8,rx:3,fill:'#fff',stroke:FC.ink,'stroke-width':1.2,transform:'rotate('+deg(Math.atan2(d[1],d[0])).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+')'},s);}
      el('line',{x1:P0[0],y1:P0[1],x2:P0[0]+d[0]*420,y2:P0[1]+d[1]*420,stroke:FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);});
    var den=du[0]*dl[1]-du[1]*dl[0];var meet=null;if(Math.abs(den)>1e-4){var tt=((B[0]-A[0])*dl[1]-(B[1]-A[1])*dl[0])/den;if(tt>0)meet=[A[0]+du[0]*tt,A[1]+du[1]*tt];}
    el('circle',{cx:V[0],cy:V[1],r:8,fill:'none',stroke:C.teal,'stroke-width':2.4},s);ktxt(s,V[0]+12,V[1]-10,'下颌铰链一侧',{size:12,fill:C.teal,weight:'bold'});
    if(meet&&meet[0]<W)el('circle',{cx:meet[0],cy:meet[1],r:6,fill:FC.guide},s);
    var dist=meet?Math.hypot(meet[0]-V[0],meet[1]-V[1]):Infinity;var ok=t>=0.75;
    out(h).innerHTML='聚拢程度 <b>'+f2(t*100,0)+'%</b> · 上下臼齿线延长后交汇点的距离 <b>'+(isFinite(dist)?f2(dist,0)+'px':'不相交（平行）')+'</b>. '+
      verdict(ok,ok?'两条线在内侧汇聚成一点——可以看到口腔的深度':t<0.3?'臼齿正对正面——忽略了看不见的内侧方向':'虽然有所聚拢，但交汇点太远')+'. <span class="hint">把看不见的那条线也连起来画，上下两条线会像胡桃夹子一样并排张开，并在内侧汇聚成一点。</span>';}
  allIn(h,draw);draw();};

/* ===================== 4부 머리카락(하루·시아·모아) ===================== */
function bobHair(s,cx,top,H,k,col,blocks,lv){var R=H*0.47*k,hc=col;var g=el('g',{},s);var ey=top+H*0.5;
  var outer='M'+P2(cx-R*1.02,ey+H*0.36)+' Q'+P2(cx-R*1.18,top+H*0.47-R*1.05)+' '+P2(cx,top+H*0.47-R*1.06)+' Q'+P2(cx+R*1.18,top+H*0.47-R*1.05)+' '+P2(cx+R*1.02,ey+H*0.36)+'Z';
  el('path',{d:outer,fill:hc,stroke:FC.ink,'stroke-width':2.2},g);
  if(blocks){var cid=uid('hb');var cpp=el('clipPath',{id:cid},g);el('path',{d:outer},cpp);var bg2=el('g',{'clip-path':'url(#'+cid+')'},g);var cols=['#f2a7c3','#9db8f0','#a8dca0','#f5d08a','#c9a7f0','#9fe0dc','#f2b39d','#e7c0a0'];var cyw=top+H*0.47-R*1.0,yb=ey+H*0.4;
    for(var i=0;i<blocks;i++){var x0=cx-R*1.25+2*R*1.25*i/blocks,x1=cx-R*1.25+2*R*1.25*(i+1)/blocks;
      el('path',{d:'M'+P2(cx+(x0-cx)*0.18,cyw)+' L'+P2(cx+(x1-cx)*0.18,cyw)+' Q'+P2(x1,cyw+H*0.1)+' '+P2(x1,yb)+' L'+P2(x0,yb)+' Q'+P2(x0,cyw+H*0.1)+' '+P2(cx+(x0-cx)*0.18,cyw)+'Z',fill:cols[i%8],opacity:.75,stroke:'#fff','stroke-width':1.5},bg2);}
    el('path',{d:outer,fill:'none',stroke:FC.ink,'stroke-width':2.2},g);}
  if(lv){for(var j=0;j<lv*3;j++){var xx=cx-R*0.95+R*1.9*j/(lv*3-1+0.001);pth(g,'M'+P2(cx+(xx-cx)*0.2,top+H*0.47-R*0.95)+' Q'+P2(xx,ey-H*0.1)+' '+P2(xx*0.98+cx*0.02,ey+H*0.3),{w:1,op:.55});}}
  return g;}
P.p4_volume=function(h){var W=520,H=380;
  function draw(){var k=rv(h,'vol')/100;var s=svgOf(h,W,H);bg(s,W,H);var cx=260,top=60,HH=290;
    bobHair(s,cx,top,HH,k,'#2b2630');headF(s,cx,top,HH,{noHair:true,mouth:'smile',eye:'normal'});
    el('circle',{cx:cx,cy:top+HH*0.47,r:HH*0.47,fill:'none',stroke:FC.guide,'stroke-width':1.8,'stroke-dasharray':'6 4'},s);
    var area=k*k;var face=1/area;var ok=k>=1.05&&k<=1.15;
    out(h).innerHTML='头发外轮廓 = 头部底稿（粉色虚线）× <b>'+f2(k,2)+'</b> → 面积为 '+f2(k,2)+'² = <b>'+f2(area,2)+'倍</b>，脸部在整个头部中所占的比例为 <b>'+f2(face*100,0)+'%</b>。'+
      verdict(ok,ok?'比头部底稿稍大——脸部看起来大小适中':k<1.05?'头发紧贴底稿，头显得小，因此脸显得更大':'头发像头盔一样膨起');}
  allIn(h,draw);draw();};
P.p4_blocks=function(h){var W=520,H=380;
  function draw(){var b=rv(h,'blocks'),lv=rv(h,'level');var s=svgOf(h,W,H);bg(s,W,H);var cx=260,top=60,HH=290;
    bobHair(s,cx,top,HH,1.1,'#d9a7bd',b,0);var lash=[0,2,4,8,14,20][lv];var R=HH*0.47,ey=top+HH*0.5,ew=R*0.38;
    el('path',{d:'M'+P2(cx,top)+' C'+P2(cx-R*0.56,top)+' '+P2(cx-R*0.88,top+R*0.4)+' '+P2(cx-R*0.88,top+R)+' C'+P2(cx-R*0.88,top+R*1.55)+' '+P2(cx-R*0.36,top+HH-R*0.1)+' '+P2(cx,top+HH)+' C'+P2(cx+R*0.36,top+HH-R*0.1)+' '+P2(cx+R*0.88,top+R*1.55)+' '+P2(cx+R*0.88,top+R)+' C'+P2(cx+R*0.88,top+R*0.4)+' '+P2(cx+R*0.56,top)+' '+P2(cx,top)+'Z',fill:FC.skin,stroke:FC.ink,'stroke-width':2.2},s);
    [-1,1].forEach(function(d){eyeDraw(s,cx+d*(ew*1.05),ey+ew*0.2,ew,{side:d,lash:lash,irisLines:Math.round(lash/2),iris:'#4a3b5c'});});noseDraw(s,cx,ey+HH*0.2,HH*0.12,Math.min(5,lv));mouthDraw(s,cx,top+HH*0.86,HH*0.13,'smile');
    var want=lv+1,ok=Math.abs(b-want)<=1;
    out(h).innerHTML='头发块面 <b>'+b+'</b> 个 · 脸部信息量 <b>'+lv+'</b> → 相称的块面数为 <b>'+want+'个左右</b>。'+verdict(ok,ok?'头发与脸部的描绘量相称':b>want?'仅头发分得很细，显得比脸部更复杂':'脸部很细致，但头部看起来像一整块大板')+' <span class="hint">块面少则平面（简约），多则立体（写实）。把块面内部再细分，就会更加精细。</span>';}
  allIn(h,draw);draw();};
P.p4_flow=function(h){var W=520,H=360;
  function draw(){var mode=rv(h,'mode'),style=rv(h,'style'),part=rv(h,'part')/100;var s=svgOf(h,W,H);bg(s,W,H);var cx=260,cy=200,R=130;
    el('ellipse',{cx:cx,cy:cy,rx:R,ry:R*1.08,fill:'#dbe7f6',stroke:FC.ink,'stroke-width':2},s);hline(s,cx-R,cx+R,cy+10,'',FC.guide2);
    var px=cx+(part-0.5)*R*1.2;var crown=[px,cy-R*0.95];
    if(mode==='one'){for(var i=0;i<14;i++){var a=Math.PI*(0.05+0.9*i/13);var ex=cx-Math.cos(a)*R*1.05,ey2=cy-Math.sin(a)*R*0.2+R*0.35;pth(s,'M'+P2(crown[0],crown[1])+' Q'+P2((crown[0]+ex)/2,cy-R*0.9)+' '+P2(ex,ey2),{stroke:'#7a4fb0',w:2});}
      el('circle',{cx:crown[0],cy:crown[1],r:7,fill:FC.guide},s);}
    else{for(var j=0;j<16;j++){var t=j/15;var sx=lerp(cx-R*0.92,cx+R*0.92,t),sy=cy-R*0.55-Math.sin(Math.PI*t)*R*0.42;var dx=sx<px?-1:1;
        pth(s,'M'+P2(sx+dx*4,sy-12)+' Q'+P2(sx+dx*R*0.15,sy+R*0.2)+' '+P2(sx+dx*R*0.22,sy+R*0.75),{stroke:'#7a4fb0',w:2});}
      pth(s,'M'+P2(px,cy-R*1.0)+' L'+P2(px+(px-cx)*0.1,cy-R*0.45),{stroke:FC.guide,w:2.4,dash:'5 3'});}
    var ok=mode==='all'||style==='simple';
    out(h).innerHTML='发际位置：<b>'+(mode==='one'?'头顶一点':'整个头部（从分缝与发际线处）')+'</b> · 画面性质：<b>'+(style==='simple'?'简约画风':'写实画风')+'</b>. '+
      verdict(ok,mode==='one'?(ok?'在简约画风中，从一点生长的头发也可以作为约定俗成的画法统一处理':'在写实画风中，如果头发只从一点生长，看起来就像头顶扣了一顶假发'):'从整个头部生长，并从分缝与头顶垂落')+'.';}
  allIn(h,draw);draw();};
P.p4_strands=function(h){var W=520,H=320;
  function draw(){var v=rv(h,'vary')/100,n=rv(h,'thin'),style=rv(h,'style');var s=svgOf(h,W,H);bg(s,W,H);var r=rng(7);
    for(var i=0;i<9;i++){var x=60+i*48,w=lerp(26,10+32*r(),v);var x2=x+10+20*r();el('path',{d:'M'+P2(x-w/2,30)+' Q'+P2(x-w/2+6,170)+' '+P2(x2,290)+' Q'+P2(x+w/2+4,170)+' '+P2(x+w/2,30)+'Z',fill:i%2?'#9aa9e8':'#b8c4f2',stroke:FC.ink,'stroke-width':1.8},s);}
    for(var j=0;j<n;j++){var xx=80+j*52+r()*10;pth(s,'M'+P2(xx,40+r()*30)+' Q'+P2(xx+12,180)+' '+P2(xx+18+r()*10,280),{w:1,stroke:'#c0306a'});}
    var real=style==='real';var ok=real?(v>=0.3&&v<=0.8&&n>=1&&n<=6):v<=0.4;
    out(h).innerHTML='发束粗细差 <b>'+f2(v*100,0)+'%</b> · 单根线条 <b>'+n+'</b> 个 · 画风 <b>'+(real?'写实画风':'简约画风')+'</b>. '+
      verdict(ok,ok?(real?'粗细发束混合，显得自然，细线增添了质感':'粗细均匀的发束——与简约画风很相配'):(real?(v<0.3?'发束粗细完全一样，显得单调':v>0.8?'粗细差距过大，显得凌乱':n<1?'稍微添加一些细线，发丝的质感就会生动起来':'细线过多，显得杂乱'):'在简约画风中，粗细差距过大，显得特别突出'))+'.';}
  allIn(h,draw);draw();};

/* ===================== 5부 AI로 디테일 살리기 ===================== */
var LVW={eye:['','simple dot-like eyes','simple eyes with one highlight','anime eyes with soft lashes and two highlights','detailed eyes with fine lash strands and iris lines','highly detailed realistic eyes'],
 nose:['','nose as a tiny dot','nose shown only by a soft shadow','small nose tip with a short bridge line','nose bridge with light hatching','clearly drawn nose bridge and nostrils'],
 mouth:['','simple line mouth','simple mouth','mouth with a hint of lips','mouth with lips and soft shading','fully rendered lips and teeth'],
 hair:['','hair as one flat shape','hair in two or three big clumps','hair in four or five clumps with a few strands','hair in many clumps with fine strands','highly detailed hair with individual strands']};
P.p5_detail=function(h){var W=520,H=230;
  function draw(){var v={eye:rv(h,'eye'),nose:rv(h,'nose'),mouth:rv(h,'mouth'),hair:rv(h,'hair')};var s=svgOf(h,W,H);bg(s,W,H);
    var keys=['eye','nose','mouth','hair'],lab={eye:'眼睛',nose:'鼻子',mouth:'嘴',hair:'头发'};keys.forEach(function(k,i){el('rect',{x:80,y:20+i*50,width:v[k]*80,height:32,rx:6,fill:C.teal,opacity:.25+v[k]*0.15},s);ktxt(s,70,41+i*50,lab[k],{size:13,anchor:'end',fill:C.ink,weight:'bold'});ktxt(s,90+v[k]*80,41+i*50,String(v[k]),{size:13,fill:C.ink});});
    var arr=keys.map(function(k){return v[k];});var spread=Math.max.apply(null,arr)-Math.min.apply(null,arr);var ok=spread<=1;
    var txt=keys.map(function(k){return LVW[k][v[k]];}).join(', ')+(ok?', consistent level of detail across the face':'');
    out(h).innerHTML='最精细处与最简略处的差距 <b>'+spread+'</b>. '+verdict(ok,ok?'由各部位的信息量来决定':'只有一个部位突出——将差异控制在1以下')+'<div class="promptbox" style="margin-top:8px"><b>组装后的细节提示词</b><pre>'+txt+'</pre></div>';}
  allIn(h,draw);draw();};
var PAINT=[['sc','眼白不要纯白','off-white sclera slightly warmer than pure white'],['mul','瞳孔上方的相乘阴影','darker shadow on the upper part of the iris under the eyelid'],['add','瞳孔下方的光','warm glow on the lower part of the iris'],['hl','两处高光','one large and one small highlight in each eye'],['line','亮部周围的线条为棕色','line art around light areas tinted brown, not pure black']];
P.p5_paint=function(h){var W=520,H=280;
  function draw(){var on={};PAINT.forEach(function(p){on[p[0]]=rv(h,p[0]);});var s=svgOf(h,W,H);bg(s,W,H);el('rect',{x:20,y:20,width:480,height:240,rx:14,fill:rgbA(SKIN)},s);
    var base=[70,110,170];eyeDraw(s,260,165,290,{sclera:on.sc?'rgb(238,230,226)':'#ffffff',paint:{top:on.mul?rgbA(base.map(function(v){return v*0.55;})):rgbA(base),mid:rgbA(base),bot:on.add?rgbA([140,170,215]):rgbA(base),shadeLid:on.mul?'rgb(70,50,80)':null,shadeOp:.3},hl:on.hl?1.2:0,lash:8,lineCol:on.line?'#5a3a30':FC.ink});
    var n=PAINT.filter(function(p){return on[p[0]];}).length;var txt=PAINT.filter(function(p){return on[p[0]];}).map(function(p){return p[2];}).join(', ');
    out(h).innerHTML='上色部件 <b>'+n+' / 5</b>. '+verdict(n>=4,n>=4?'眼睛融入脸部，产生了立体感':'部件过少，眼睛看起来像贴纸一样平面')+'<div class="promptbox" style="margin-top:8px"><b>组装后的上色提示词</b><pre>'+(txt||'（请选择碎片）')+'</pre></div>';}
  allIn(h,draw);draw();};
P.p5_mask=function(h){var W=520,H=380;var REG={eyes:[360,120,'两只眼睛（含眉毛）'],mouth:[200,110,'嘴'],face:[620,700,'整张脸']};
  function draw(){var reg=rv(h,'reg'),pad=rv(h,'pad')/100;var R=REG[reg];var mw=R[0]*(1+pad),mh=R[1]*(1+pad);var s=svgOf(h,W,H);bg(s,W,H);var sc=H/1536*0.92,ox=(W-1024*sc)/2,oy=14;
    el('rect',{x:ox,y:oy,width:1024*sc,height:1536*sc,fill:'#fff',stroke:'#d0d6de'},s);headF(s,ox+512*sc,oy+300*sc,620*sc,{hair:FC.hairB,eye:'normal',mouth:'smile'});
    var cy={eyes:oy+(300+620*0.53)*sc,mouth:oy+(300+620*0.86)*sc,face:oy+(300+620*0.5)*sc}[reg];
    el('rect',{x:ox+512*sc-mw*sc/2,y:cy-mh*sc/2,width:mw*sc,height:mh*sc,fill:'rgba(224,51,127,.25)',stroke:FC.guide,'stroke-width':2},s);
    var ratio=mw*mh/(1024*1536);var ok=reg!=='face'&&ratio<=0.06&&pad>=0.1;
    out(h).innerHTML='画面 1024 × 1536 = <b>1,572,864</b> 像素 · 遮挡区域 '+f2(mw,0)+' × '+f2(mh,0)+' = <b>'+Math.round(mw*mh).toLocaleString()+'</b> → 重新绘制的部分 <b>'+f2(ratio*100,2)+'%</b>. '+
      verdict(ok,reg==='face'?'遮住整张脸就会变成另一个人——只修改需要修改的部位':ok?R[2]+'只遮挡了部分，周围也留有余量':pad<0.1?'边界没有余量，接缝可能会显露出来':'遮挡面积过大，连其他部位也会随之改变');}
  allIn(h,draw);draw();};
var STY={chibi:['简约（变形风格）',1,0,'鼻子为一点，睫毛为一条粗线，高光较大'],anime:['动画风',3,2,'鼻尖 + 少许鼻梁，几根睫毛，两处高光'],semi:['半写实',4,4,'鼻梁斜线，睫毛与虹膜线条较多，高光较小']};
P.p5_style=function(h){var W=540,H=300,st='anime';seg2(h,function(v){st=v;draw();});
  function draw(){var p=STY[st];var s=svgOf(h,W,H);bg(s,W,H);var lash=[0,2,4,8,14,20][p[1]];
    [-1,1].forEach(function(d){var g=eyeDraw(s,270+d*95,120,150,{side:d,inY:0,outY:0.6,lash:lash,irisLines:p[2]*2,hl:st==='chibi'?1.5:st==='semi'?0.6:1,iris:'#3d6fb0',hex:true});});
    noseDraw(s,270,215,90,p[1]);mouthDraw(s,270,262,60,'closed');
    out(h).innerHTML='<b>'+p[0]+'</b>: '+p[3]+'. 粉色六边形（内眦、外眦位置）以及角膜 → 虹膜 → 瞳孔的顺序，上齿一字形、下齿U形等 <b>结构在画风变化时保持不变</b>，变化的是 <b>描绘的量</b>。';}
  draw();};

/* ===================== 6부 진단 ===================== */
var CHECK6=['① 位置与角度（部位位置·头部朝向）','② 结构（六边形·角膜·线条·头部体积·发际位置）','③ 信息量（部位之间相互匹配）','④ 上色（眼白·阴影·光线·高光）','⑤ 表情（眉·眼·嘴的组合）'];
var FAIL6=[1,0,0,1,1,2,3,4];var FAILWHY6=['瞳孔突出于角膜之外。','脸是倾斜的，但两只眼睛的宽度却一样。','耳朵比眼睛到鼻尖之间的位置更低。','张开的嘴，臼齿朝向正面。','头发紧贴头部底稿，没有体积感。','只有鼻子画得很逼真且颜色较深，与其他部位的信息量不一致。','眼白为纯白且瞳孔只有一种颜色，看起来像贴纸一样。','眉梢上扬，读起来像是愤怒而非喜悦。'];
P.p6_check=function(h){var c=ctl(h),sel=c.querySelector('select');h.innerHTML='';var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px';h.appendChild(list);var done=0;
  function build(){list.innerHTML='';done=0;CHECK6.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='btn';b.style.textAlign='left';b.textContent=t;b.addEventListener('click',function(){press(i,b);});list.appendChild(b);});out(h).innerHTML='请从<b>上到下</b>依次检查。';}
  function press(i,b){var f=+sel.value,at=FAIL6[f];if(done>=99)return;if(i!==done){out(h).innerHTML='按顺序来！先 <b>'+CHECK6[done]+'</b>。请按从大到小的顺序查看。';return;}
    if(i<at){b.style.borderColor=C.green;b.style.background='#ecf7ef';b.textContent=CHECK6[i]+' — 通过';done++;out(h).innerHTML=CHECK6[i]+' 通过。进入下一项。';}
    else{b.style.borderColor=C.red;b.style.background='#fdeceb';b.textContent=CHECK6[i]+' — 在此卡住';done=99;out(h).innerHTML='<b>'+CHECK6[i]+'</b> 处首次卡住：'+FAILWHY6[f]+' 下方失败卡片 f'+(f+1)+'处查看需要修改的部件。';}}
  sel.addEventListener('change',build);build();};

/* ===================== 실전 연습장 ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'bench');
  bench();expr();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bench(){var S=document.getElementById('bench');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tgt=q('target').value,turn=+q('turn').value,a=+q('inY').value/10,b=+q('outY').value/10,far=+q('far').value/100,pup=+q('pupil').value;
    var ang=deg(Math.atan((b-a)/10));var shapeOk=tgt==='up'?ang>=8:tgt==='down'?ang<0:(ang>=0&&ang<8);var ratio=turn?Math.cos(rad(55))/Math.cos(rad(5)):1;var farOk=Math.abs(far-ratio)<=0.08;var pupOk=pup<=2;
    if(touched&&shapeOk&&farOk&&pupOk)hit[tgt+turn]=1;
    board(S.querySelector('.board'),[['眼型',f2(ang,1)+'°',shapeOk],['内眼距',f2(far*100,0)+'% (目标 '+f2(ratio*100,0)+'%)',farOk],['瞳孔位置',pup<=2?'角膜内侧':'贴合角膜/在外侧',pupOk],['完成的组合',Object.keys(hit).length+' / 6',Object.keys(hit).length>=6]]);
    var s=el('svg',{viewBox:'0 0 430 300',role:'img','aria-label':'眼部工作区'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:430,height:300,fill:'#fbfcfd'},s);
    eyeDraw(s,310,150,150,{side:1,inY:a,outY:b,hex:true,iris:'#3d6fb0'});eyeDraw(s,215-150*far*0.5-20,150,150*far,{side:-1,inY:a,outY:b,hex:true,iris:'#3d6fb0'});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'侧视的瞳孔'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);el('circle',{cx:220,cy:100,r:80,fill:'#fbf6f2',stroke:FC.ink,'stroke-width':2},s2);
    var ix=220-66;pth(s2,'M'+P2(ix,60)+' Q'+P2(ix-34,100)+' '+P2(ix,140),{stroke:C.blue,w:2.2});el('line',{x1:ix,y1:60,x2:ix,y2:140,stroke:'#8a5a2b','stroke-width':5},s2);el('ellipse',{cx:ix-pup*2,cy:100,rx:4,ry:16,fill:'#1d1622'},s2);ktxt(s2,20,190,'侧视的眼睛——瞳孔位于角膜内侧',{size:12});
    var M=[!!(hit.up0||hit.up1),!!hit.down1,Object.keys(hit).length>=3];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士','目标：'+{up:'上扬的眼睛',mid:'基础眼睛',down:'下垂的眼睛'}[tgt]+', '+(turn?'倾斜 30°':'正面')+'.'],['moa','e10','Moa',shapeOk?'眼型画对了。':'请再检查一下外眼角与内眼角的高度。'],['fruitfly','e09','果蝇',farOk?(pupOk?'内眼距和瞳孔都很好。':'瞳孔在角膜外侧，请向内侧推进。'):'这是球面上的眼睛。内眼是 '+f2(ratio*100,0)+'%左右。']]);}
  wire(S,upd);upd();}
function expr(){var S=document.getElementById('expr');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tg=+q('target').value,ang=+q('brow').value,op=+q('open').value/100,m=q('mouth').value;var r=readEmo(ang,op);var T=EMO[tg];
    var kindOk=r.kind===T[1],powOk=!r.mid&&(T[2]==='high')===r.high;var mouthOk={joy:T[2]==='high'?['smile','wide','open']:['smile','closed'],anger:T[2]==='high'?['wide','open']:['closed','half'],sad:T[2]==='high'?['wide','open']:['closed','half']}[T[1]].indexOf(m)>=0;
    if(touched&&kindOk&&powOk&&mouthOk)hit[tg]=1;
    board(S.querySelector('.board'),[['眉毛（情绪类型）',num(ang,0)+'°',kindOk],['睁眼程度（强度）',f2(op*100,0)+'%',powOk],['嘴',MOUTHS[m],mouthOk],['完成的表情',Object.keys(hit).length+' / 6',Object.keys(hit).length===6]]);
    var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'表情组合结果'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:'#fbfcfd'},s);
    headF(s,180,25,290,{brow:ang,open:op,eye:r.kind==='joy'&&op>=0.5?'sparkle':'normal',mouth:m,hair:FC.hairB});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'完成的表情'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    EMO.forEach(function(t,i){el('rect',{x:12+(i%3)*116,y:20+Math.floor(i/3)*86,width:108,height:70,rx:8,fill:hit[i]?'#e8f6ec':'#f2f4f7',stroke:hit[i]?C.green:'#d5dbe2'},s2);ktxt(s2,66+(i%3)*116,60+Math.floor(i/3)*86,t[0]+(hit[i]?' ✓':''),{size:12,anchor:'middle',fill:C.ink});});
    var M=[!!hit[2],!!hit[5],Object.keys(hit).length===6];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士','目标：'+T[0]+'. 现在为 '+emoName(r)+'看起来像是'],['haru','e10','助手',kindOk?(powOk?'强度也对了！':'类型正确，请调整睁眼的程度。'+(T[1]==='sad'?' 悲伤越是眯眼，情绪越是汹涌。':'')):'先从眉毛方向开始调整。'],['x3','e09','评审团 X3',mouthOk?'嘴型也与表情相协调。':'嘴型与表情不协调。']]);}
  wire(S,upd);upd();}
var WF=[['eye','眼型',[['','选择'],['up','上扬的眼睛（眼尾上挑）'],['mid','基础眼睛'],['down','下垂的眼睛（眼尾下垂）']]],['paint','眼部上色',[['','选择'],['none','以单一颜色'],['layer','眼白非纯白 + 上方阴影 + 下方光线']]],['nose','鼻子',[['','选择'],['dot','鼻尖一点'],['shadow','仅阴影'],['bridge','鼻梁清晰']]],
 ['mouth','嘴',[['','选择'],['closed','闭合的嘴'],['smile','笑着的嘴'],['wide','大张的嘴（上齿为一字形，下齿为U字形）']]],['hair','头发',[['','选择'],['vol','比头部底稿稍大，头发从整体生长'],['flat','紧贴头皮的头发']]],['level','信息量',[['','选择'],['even','各部位之间均衡'],['mixed','每个部位各不相同']]],['age','年龄',[['','选择'],['adult','明确标注为20多岁成年人']]]];
var WFT={eye:{up:'sharp eyes with the outer corners clearly higher than the inner corners',mid:'eyes with the outer corners slightly higher than the inner corners',down:'gentle droopy eyes with the outer corners lower than the inner corners'},paint:{none:'flat single-color irises',layer:'off-white sclera, darker upper iris under the eyelid, warm glow on the lower iris, two highlights'},nose:{dot:'nose as a tiny dot',shadow:'nose shown only by a soft shadow',bridge:'clearly drawn nose bridge'},
 mouth:{closed:'closed mouth',smile:'gentle smile',wide:'wide open laughing mouth, upper teeth as a straight row, lower teeth curving as a U'},hair:{vol:'hair with natural volume slightly larger than the skull, growing from the whole scalp',flat:'hair flat against the scalp'},level:{even:'the same level of detail on eyes, nose, mouth and hair',mixed:''},age:{adult:'an adult in her twenties, adult proportions'}};
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  box.innerHTML=WF.map(function(f){return '<label>'+f[1]+' <select name="'+f[0]+'">'+f[2].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]');S.querySelectorAll('select').forEach(function(x){x.addEventListener('change',function(){touched=true;upd();});});
  function upd(){var o={};WF.forEach(function(f){o[f[0]]=S.querySelector('[name='+f[0]+']').value;});var parts=['Front view, chest-up anime portrait of '+(o.age?WFT.age.adult:'a woman')];
    ['eye','paint','nose','mouth','hair','level'].forEach(function(k){if(o[k]&&WFT[k][o[k]])parts.push(WFT[k][o[k]]);});var text=parts.join(', ')+'. No text.';S.querySelector('.g1 pre').textContent=text;
    var score=['eye','paint','nose','mouth','hair','level'].filter(function(k){return o[k]&&o[k]!=='none'&&o[k]!=='flat'&&o[k]!=='mixed';}).length;var warn=[];
    if(o.nose==='bridge'&&o.eye&&o.paint!=='layer'&&o.level==='even')warn.push('鼻梁清晰，而眼睛只有一种颜色——信息量不匹配。');
    if(o.nose==='dot'&&o.paint==='layer'&&o.level!=='even')warn.push('鼻子只是一个点，而眼睛很细致。请加入部件以匹配信息量。');
    if(o.eye&&o.mouth==='wide'&&!o.age)warn.push('闪亮的大笑容容易显得年纪偏小。请标注成年人的年龄。');
    warn=warn.filter(Boolean);var need={close:['eye','paint'],sheet:['mouth','eye'],hair:['hair','level']}[job.value];var jobOk=need.every(function(k){return o[k]&&o[k]!=='none'&&o[k]!=='flat'&&o[k]!=='mixed';});
    board(S.querySelector('.board'),[['检查表',score+' / 6',score===6],['符合请求情境',jobOk?'正确':'不足',jobOk],['冲突警告',warn.length+'个',warn.length===0],['年龄标注',o.age?'明确标注成年人':'无',!!o.age]]);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'检查表条'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s);['眼型','上色','鼻子','嘴','头发','信息量'].forEach(function(t,i){var k=['eye','paint','nose','mouth','hair','level'][i];var ok=o[k]&&o[k]!=='none'&&o[k]!=='flat'&&o[k]!=='mixed';el('rect',{x:76,y:14+i*30,width:ok?260:40,height:20,rx:4,fill:ok?C.teal:'#e3e8ee'},s);ktxt(s,70,29+i*30,t,{size:12.5,anchor:'end',fill:C.ink});});
    var M=[score===6&&warn.length===0,job.value==='close'&&o.paint==='layer'&&o.nose==='dot'&&o.level==='even',o.age==='adult'&&o.mouth==='wide'&&o.eye&&warn.length===0];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士','请求情境：'+job.options[job.selectedIndex].text+'. '+(jobOk?'包含所需的部件。':'这种情境下必需的部件缺失了。')],['haru','e10','助手','检查表 '+score+' / 6'],['fruitfly','e09','果蝇',warn.length?warn[0]:'无冲突，部件之间相互匹配。']]);}
  job.addEventListener('change',function(){touched=true;upd();});
  var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='已复制';},function(){cp.textContent='请自行选择并复制';});});upd();}
var DESK_CA=['瞳孔在角膜外侧','内眼距保持不变','耳朵偏低','臼齿正面','头部无体积感','仅鼻子颜色较深','纯白眼白·单色瞳孔','眉毛方向不一致'];
var DESK_SYM=['侧视时瞳孔突出于眼球表面之前','脸是侧转的，两只眼睛却一样大','侧脸的耳朵位置下移，靠近下颌线','从斜侧看去的笑嘴，内侧的牙齿正对着这边','脸显得特别大，头显得很小','眼睛和嘴巴都很简约，只有鼻子的鼻孔和鼻梁画得很重','只有眼白显得突出，瞳孔却像扁平的贴纸','本想画开心的脸，却显得像在生气'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='症状：'+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['连续答对',streak,streak>=3],['答对的类型',n+' / 8',n===8],['答对',right,right>0],['错误',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'答对的失败类型'});var g=S.querySelector('.g2');g.innerHTML='';g.appendChild(s);CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','博士','顺序：位置与角度 → 结构 → 信息量 → 上色 → 表情。'],['haru','e10','助手','连续 '+streak+'个，答对的类型 '+n+' / 8 个。'],['x2','e09','评审团 X2',wrong?'答错的内容请在第6部分的失败卡片中回顾。':'目前还没有错误！']]);}
  next();upd();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';},function(){b.textContent='请自行选择并复制';});else b.textContent='请自行选择并复制';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='概念查找（例如：六边形、角膜、信息量）';inp.setAttribute('aria-label','知识索引搜索');
  var TY={Concept:'概念',Method:'方法',Analogy:'比喻',Application:'用途',OpenQuestion:'开放式问题'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">相邻：'+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">前往查看说明 →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='无法加载实验。';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
