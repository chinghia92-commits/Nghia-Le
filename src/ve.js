// Bộ vẽ: cùng một hàm ve() cho khung xem trước, ảnh thu nhỏ và ảnh xuất, nên xuất ra giống hệt khi xem.
const FONTS={'Be Vietnam Pro':[500,700,800],'Montserrat':[500,700,800],'Oswald':[400,600,700],'Lora':[500,600,700]};
const VAI={ // cỡ chữ tính trên cạnh ngắn 1080
  title:{ten:'Tiêu đề',z:82,w:2,lh:1.12,g:0},sub:{ten:'Dòng phụ',z:38,w:0,lh:1.28,g:14},info:{ten:'Thông tin nhỏ',z:31,w:0,lh:1.3,g:10},
  bul:{ten:'Ý nổi bật',z:33,w:0,lh:1.3,g:26},gia:{ten:'Giá bán',z:56,w:2,lh:1.15,g:24},note:{ten:'Ghi chú',z:28,w:0,lh:1.3,g:20},contact:{ten:'Liên hệ',z:38,w:1,lh:1.2,g:26}};
const lum=h=>{const n=parseInt(h.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const on=h=>lum(h)>.36?'#14171f':'#ffffff';
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const mix=(h,k,t)=>{const a=parseInt(h.slice(1),16),b=parseInt(t.slice(1),16),m=s=>Math.round((a>>s&255)*(1-k)+(b>>s&255)*k);return'#'+[16,8,0].map(s=>m(s).toString(16).padStart(2,'0')).join('')};
const dam=h=>lum(h)>.3?mix(h,.62,'#000000'):h; // màu đủ đậm để viết chữ trên nền trắng
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function poly(c,p,f){c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.closePath();c.fillStyle=f;c.fill()}

function xuongDong(c,t,w){
  // Dấu cách giữa các cụm số (số điện thoại, CAS) không được ngắt dòng.
  const out=[];
  for(const p of t.split('\n')){
    const ws=p.replace(/(\d) (?=\d|đ)/g,'$1\u00a0').split(/ +/); let l='';
    for(const x of ws){const n=l?l+' '+x:x; if(l&&c.measureText(n).width>w){out.push(l);l=x}else l=n}
    out.push(l);
  }
  return out;
}
function boCuc(c,W,H,st,lg){
  const u=Math.min(W,H)/1080, D=W/H>1.2, m=54*u, P=st.p, A=st.a, pd=dam(P), ad=dam(A), F=FONTS[st.font];
  const els=[];
  const hien=r=>st.hien[r]!==undefined?st.hien[r]:!(MAU[st.tpl].an||[]).includes(r);
  // Đo một chồng chữ; tự thu nhỏ đến khi vừa cả bề ngang lẫn chiều cao.
  const chong=(roles,w,maxH,o={})=>{
    let r;
    for(let k=1;k>=.38;k-=.04){
      r={its:[],h:0,mw:0};
      for(const role of roles){
        const t=(st.txt[role]||'').trim(); if(!t||!hien(role)) continue;
        const v=VAI[role], e={...o.all,...o[role]}, ov=st.ov[role]||{};
        const bg=ov.nen===0?null:(ov.nen||e.bg), mau=ov.mau||(ov.nen?on(ov.nen):ov.nen===0&&e.bg?(o.all?.color||'#ffffff'):e.color);
        let z=(e.z||v.z)*u*k*(ov.s||1); const wt=ov.dam===undefined?F[v.w]:ov.dam?F[2]:F[0];
        const f=ov.font||st.font, px=bg?z*.62:0, py=bg?z*.4:0; let L,ind,iw;
        for(let j=0;j<16;j++){
          c.font=`${wt} ${z}px "${f}", sans-serif`; ind=role==='bul'?z*1.25:0; iw=w-2*px-ind;
          L=role==='bul'?t.split('\n').filter(s=>s.trim()).flatMap(s=>xuongDong(c,s.trim(),iw).map((x,i)=>({t:x,d:!i}))):xuongDong(c,t,iw).map(x=>({t:x}));
          if(L.every(x=>c.measureText(x.t).width<=iw+.5)&&!(role==='title'&&L.length>3)) break; z*=.92;
        }
        const tw=Math.max(...L.map(x=>c.measureText(x.t).width))+2*px+ind, lh=z*v.lh, h=L.length*lh+2*py, g=r.its.length?(e.g??v.g)*u*k:0;
        r.its.push({role,L,z,wt,f,lh,h,w:tw,px,py,ind,bg,color:mau,dot:o.dot||A,al:ov.can||e.al||o.al||'l',dy:r.h+g}); r.h+=g+h; r.mw=Math.max(r.mw,tw);
      }
      if(r.h<=maxH) break;
    }
    r.dat=(x,y)=>r.its.forEach(i=>{const ov=st.ov[i.role]||{};els.push({...i,x:x+(i.al==='c'?(w-i.w)/2:i.al==='r'?w-i.w:0)+(ov.dx||0)*W,y:y+i.dy+(ov.dy||0)*H})});
    return r;
  };
  const co=(maxW,maxH,s=1)=>{ if(!lg)return{w:0,h:0}; const a=lg.width/lg.height,k=(st.logo.s||1)*s; let h=Math.sqrt(maxW*maxH*.55/a),w=h*a; const q=Math.min(1,maxW/w,maxH/h); return{w:w*q*k,h:h*q*k}};
  const tuDo=st.logo.pos&&st.logo.pos!=='auto';
  const hop=st.ov.hop||{},X0=(hop.dx||0)*W,Y0=(hop.dy||0)*H;
  const R=MAU[st.tpl].f({X0,Y0,c,W,H,u,D,m,P,A,pd,ad,chong,co,tuDo,els,lg,st});
  if(lg&&st.logo.on!==false&&R.logo){
    let {x,y,w,h,plate}=R.logo; const pp=Math.min(w,h)*.16+10*u;
    if(tuDo&&!R.dinh){const q=st.logo.pos,g=m*.8+pp; plate=true; x=q.includes('l')?g:q.includes('r')?W-g-w:(W-w)/2; y=q[0]==='t'?g:q[0]==='b'?H-g-h:(H-h)/2}
    if(st.logo.nen==='co')plate=true; if(st.logo.nen==='khong')plate=false;
    els.push({role:'logo',x:x+(st.logo.dx||0)*W,y:y+(st.logo.dy||0)*H,w,h,plate,pp});
  }
  if(R.hop){const[x,y,w,h]=R.hop;els.unshift({role:'hop',x,y,w,h})}
  for(const t of st.them){const ov=t,z=(t.z||44)*u; c.font=`${t.dam?F[2]:F[0]} ${z}px "${t.font||st.font}", sans-serif`;
    const px=t.nen?z*.62:0,py=t.nen?z*.4:0,L=xuongDong(c,t.text||' ',W*.8).map(x=>({t:x})),w=Math.max(...L.map(x=>c.measureText(x.t).width))+2*px,lh=z*1.25;
    els.push({role:t.id,L,z,wt:t.dam?F[2]:F[0],f:t.font||st.font,lh,h:L.length*lh+2*py,w,px,py,ind:0,bg:t.nen||null,color:t.mau||(t.nen?on(t.nen):pd),al:t.can||'l',x:t.x*W-w/2,y:t.y*H})}
  return{...R,els,u};
}
const bong=(c,u)=>{c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=34*u;c.shadowOffsetY=10*u};
const MAU={
  khung:{ten:'Khung chữ',an:['bul','note'],f({X0,Y0,c,W,H,u,m,P,A,pd,chong,co}){
    const t=on(P),w=W*.8,s=chong(['title','sub','info','bul','gia','note','contact'],w,H*.52,{al:'c',all:{color:t},gia:{bg:'#ffffff',color:pd},contact:{bg:A,color:on(A)}}),q=36*u,bw=Math.min(W-2*m,Math.max(s.mw+2.6*q,W*.5)),bh=s.h+2*q,x=(W-bw)/2+X0,y=H-m-bh+Y0;
    s.dat((W-w)/2+X0,y+q); const l=co(W*.36,H*.16);
    return{anh:[0,0,W,H],ve(){if(!s.h)return;c.save();bong(c,u);c.fillStyle=P;rr(c,x,y,bw,bh,22*u);c.fill();c.restore()},logo:{...l,x:m*1.35,y:m*1.35,plate:true},hop:s.h&&[x,y,bw,bh]}}},
  dai:{ten:'Dải ngang',an:['bul'],f({c,W,H,u,D,m,P,A,pd,chong,co}){
    const t=on(P),g=40*u,lw=(W-2*m-g)*(D?.62:.58),rw=W-2*m-g-lw,mh=H*.42;
    const s=chong(['title','sub','info','bul'],lw,mh,{all:{color:t},title:{z:72},dot:t}),q=chong(['gia','contact','note'],rw,mh,{al:'r',all:{color:t},gia:{bg:'#ffffff',color:pd},contact:{z:42}});
    const h=Math.max(s.h,q.h)+88*u,y=H-h; s.dat(m,y+(h-s.h)/2+5*u); q.dat(W-m-rw,y+(h-q.h)/2+5*u);
    const l=co(W*.36,H*.16);
    return{anh:[0,0,W,y+2],ve(){c.fillStyle=P;c.fillRect(0,y,W,h);c.fillStyle=A;c.fillRect(0,y,W,12*u)},logo:{...l,x:m*1.35,y:m*1.35,plate:true}}}},
  cot:{ten:'Cột trắng',f({c,W,H,u,m,P,A,pd,ad,chong,co,tuDo,lg,st}){
    const doc=W/H<.95,l=co(doc?W*.36:W*.36,H*.14),o={all:{color:'#3a3f4d'},title:{color:pd,z:doc?80:70},info:{color:ad},contact:{bg:P,color:on(P)},gia:{bg:A,color:on(A)},dot:ad},R=['title','sub','info','bul','gia','note','contact'];
    if(doc){const s=chong(R,W-2*m,H*.56,o),h=s.h+2*m,y=H-h;s.dat(m,y+m+6*u);
      return{anh:[0,0,W,y+2],ve(){c.fillStyle='#fff';c.fillRect(0,y,W,h);c.fillStyle=A;c.fillRect(0,y,W,12*u)},logo:{...l,x:m*1.35,y:m*1.35,plate:true}}}
    const pw=W*.5,w=pw-2*m,co2=lg&&!tuDo&&st.logo.on!==false,top=co2?m+l.h+40*u:m,f=chong(['contact'],w,H*.2,o),s=chong(R.slice(0,6),w,H-top-m-f.h-36*u,o);
    s.dat(m,top+(H-top-m-f.h-30*u-s.h)*.5);f.dat(m,H-m-f.h);
    return{anh:[pw-2,0,W-pw+2,H],ve(){c.fillStyle='#fff';c.fillRect(0,0,pw,H);c.fillStyle=A;c.fillRect(pw-6*u,0,12*u,H)},logo:{...l,x:m,y:m,plate:false}}}},
  toi:{ten:'Phủ tối',an:['info'],f({c,W,H,u,D,m,P,A,pd,chong,co}){
    const k=mix(P,.62,'#000000'),w=D?W*.56:W-2*m,s=chong(['title','sub','info','bul','gia','note','contact'],w,H*.62,{all:{color:'#ffffff'},gia:{bg:'#ffffff',color:pd},title:{z:98},contact:{bg:A,color:on(A)},dot:'#ffffff'}),y=H-m*1.2-s.h; s.dat(m*1.2,y);
    const l=co(W*.36,H*.16);
    return{anh:[0,0,W,H],ve(){const a=Math.max(0,y-H*.24),g=c.createLinearGradient(0,a,0,H);g.addColorStop(0,rgba(k,0));g.addColorStop(Math.min(.9,(y-a)/(H-a)),rgba(k,.74));g.addColorStop(1,rgba(k,.95));c.fillStyle=g;c.fillRect(0,a,W,H-a)},logo:{...l,x:m*1.35,y:m*1.35,plate:true}}}},
  cheo:{ten:'Cắt chéo',an:['note'],f({c,W,H,u,m,P,A,pd,chong,co}){
    const t=on(P),o={all:{color:t},gia:{bg:'#ffffff',color:pd},contact:{bg:A,color:on(A)},dot:t},R=['title','sub','info','bul','gia','note','contact'],l=co(W*.34,H*.15);
    if(W/H<.95){const s=chong(R,W-2*m,H*.46,o),d=W*.13,y=H-m*1.2-s.h; s.dat(m,y); const a=y-m*.8;
      return{anh:[0,0,W,Math.min(H,a+40*u)],ve(){poly(c,[[0,a-26*u],[W,a-d-26*u],[W,H],[0,H]],A);poly(c,[[0,a],[W,a-d],[W,H],[0,H]],P)},logo:{...l,x:m*1.35,y:m*1.35,plate:true}}}
    const a=W*.66,b=W*.5,w=b-m*1.5,s=chong(R,w,H-2*m-l.h-70*u,o); const top=m+l.h+60*u; s.dat(m,top+(H-top-m-s.h)/2);
    return{anh:[b-30*u,0,W-b+30*u,H],ve(){poly(c,[[0,0],[a+26*u,0],[b+26*u,H],[0,H]],A);poly(c,[[0,0],[a,0],[b,H],[0,H]],P)},logo:{...l,x:m*1.2,y:m*1.2,plate:true}}}},
  vien:{ten:'Viền trắng',an:['bul','note'],f({c,W,H,u,m,P,A,pd,ad,chong,co,tuDo,lg,st}){
    const l=co(W*.34,H*.1),L=lg&&!tuDo&&st.logo.on!==false,q=chong(['contact'],W*.46,H*.1,{al:'r',all:{color:pd},contact:{z:34}}),th=Math.max(L?l.h:0,q.h),top=th?m*1.5+th:m;
    const s=chong(['title','sub','info','bul','gia','note'],W-2*m,H*.4,{al:'c',all:{color:'#3a3f4d'},gia:{bg:A,color:on(A),z:50},title:{color:pd,z:74},info:{color:ad},dot:ad}),y=H-m*.8-s.h; s.dat(m,y); q.dat(W-m-W*.46,m*.75+(th-q.h)/2);
    const ab=s.h?y-m*.65:H-m;
    return{anh:[m,top,W-2*m,ab-top],bo:20*u,ve(){c.fillStyle='#fff';c.beginPath();c.rect(0,0,W,H);const r=20*u,X=m,Y=top,w=W-2*m,h=ab-top;c.moveTo(X+r,Y);c.arcTo(X+w,Y,X+w,Y+h,r);c.arcTo(X+w,Y+h,X,Y+h,r);c.arcTo(X,Y+h,X,Y,r);c.arcTo(X,Y,X+w,Y,r);c.closePath();c.fill('evenodd');c.fillStyle=P;c.fillRect(0,0,W,14*u);c.fillStyle=A;c.fillRect(0,H-14*u,W,14*u)},logo:{...l,x:m,y:m*.75+(th-l.h)/2,plate:false}}}},
  the:{ten:'Thẻ nổi',an:['note'],f({X0,Y0,c,W,H,u,D,m,P,A,pd,ad,chong,co}){
    const doc=W/H<.95,bw=doc?W-2*m:D?W*.44:W*.6,p=40*u,s=chong(['title','sub','info','bul','gia','note','contact'],bw-2*p,H*(doc?.5:.68),{all:{color:'#3a3f4d'},gia:{bg:A,color:on(A),z:48},title:{color:pd,z:66},info:{color:ad},contact:{bg:P,color:on(P),z:32},dot:ad}),h=s.h+2*p+14*u,x=m+X0,y=H-m-h+Y0; s.dat(x+p,y+p+14*u);
    const l=co(W*.34,H*.14);
    return{anh:[0,0,W,H],ve(){if(!s.h)return;c.save();bong(c,u);c.fillStyle='#fff';rr(c,x,y,bw,h,24*u);c.fill();c.restore();c.save();rr(c,x,y,bw,h,24*u);c.clip();c.fillStyle=A;c.fillRect(x,y,bw,14*u);c.restore()},logo:{...l,x:W-m*1.35-l.w,y:m*1.35,plate:true},hop:s.h&&[x,y,bw,h]}}},
  dau:{ten:'Đóng dấu',an:['title','sub','info','bul','note'],f({X0,Y0,c,W,H,u,m,A,pd,chong,co,st,lg}){
    const L=lg&&st.logo.on!==false,l=L?co(W*.4,H*.17):{w:0,h:0},w0=Math.max(l.w,W*.3),s=chong(['title','sub','info','bul','gia','note','contact'],w0,H*.5,{al:'c',all:{color:pd},gia:{bg:A,color:on(A),z:40,g:12},title:{z:48},sub:{z:26},info:{z:24},bul:{z:24},note:{z:22},contact:{z:34,g:10}}),p=26*u,g=L&&s.h?16*u:0,bw=w0+2*p,bh=l.h+g+s.h+2*p,q=st.logo.pos&&st.logo.pos!=='auto'?st.logo.pos:'br';
    const x=(q.includes('l')?m*.8:q.includes('r')?W-m*.8-bw:(W-bw)/2)+X0,y=(q[0]==='t'?m*.8:q[0]==='b'?H-m*.8-bh:(H-bh)/2)+Y0; s.dat(x+p,y+p+l.h+g);
    return{anh:[0,0,W,H],dinh:true,ve(){if(bh<=2*p)return;c.save();bong(c,u);c.fillStyle='#fff';rr(c,x,y,bw,bh,18*u);c.fill();c.restore()},logo:{...l,x:x+(bw-l.w)/2,y:y+p,plate:false},hop:bh>2*p&&[x,y,bw,bh]}}}
};
function veAnh(c,im,[X,Y,w,h],k,P,A,u){
  c.save();c.beginPath();c.rect(X,Y,w,h);c.clip();
  if(!im){ // chưa có ảnh: nền họa tiết theo màu thương hiệu
    const g=c.createLinearGradient(X,Y,X+w,Y+h);g.addColorStop(0,mix(P,.80,'#ffffff'));g.addColorStop(1,mix(P,.42,'#ffffff'));c.fillStyle=g;c.fillRect(X,Y,w,h);
    const r=104*u,dx=r*Math.sqrt(3),dy=r*1.5; let n=0;
    for(let j=-1;j*dy<h+r;j++)for(let i=-1;i*dx<w+dx;i++){const x=X+i*dx+(j&1?dx/2:0),y=Y+j*dy,q=(i*7+j*13+90)%11;c.beginPath();for(let a=0;a<6;a++){const t=Math.PI/3*a+Math.PI/6;c.lineTo(x+r*.93*Math.cos(t),y+r*.93*Math.sin(t))}c.closePath();
      if(q===0||q===6){c.fillStyle=rgba(q?A:P,.22);c.fill()}else if(q===3){c.fillStyle='rgba(255,255,255,.3)';c.fill()}c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3*u;c.stroke()}
    c.restore();return 1}
  const s0=k.vua?Math.min(w/im.width,h/im.height):Math.max(w/im.width,h/im.height),s=s0*(k.z||1),iw=im.width*s,ih=im.height*s;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  if(iw<w-1||ih<h-1){const b=document.createElement('canvas');b.width=b.height=16;const bc=b.getContext('2d');bc.drawImage(im,0,0,16,16);c.drawImage(b,1,1,14,14,X,Y,w,h);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(X,Y,w,h)}
  const mx=Math.abs(iw-w)/2,my=Math.abs(ih-h)/2; k.x=Math.max(-1,Math.min(1,k.x||0));k.y=Math.max(-1,Math.min(1,k.y||0));
  c.drawImage(im,X+(w-iw)/2+k.x*mx,Y+(h-ih)/2+k.y*my,iw,ih);
  c.restore();return s;
}
function ve(cv,W,H,st,im,k,lg){
  cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);c.textBaseline='alphabetic';
  const B=boCuc(c,W,H,st,lg);
  const tl=veAnh(c,im,B.anh,k||{},st.p,st.a,B.u); B.ve();
  for(const e of B.els){
    if(e.role==='hop')continue;
    if(e.role==='logo'){
      if(e.plate){c.save();c.shadowColor='rgba(0,0,0,.2)';c.shadowBlur=18*B.u;c.shadowOffsetY=4*B.u;c.fillStyle='#fff';rr(c,e.x-e.pp,e.y-e.pp,e.w+2*e.pp,e.h+2*e.pp,14*B.u);c.fill();c.restore()}
      c.save();c.globalAlpha=st.logo.mo??1;c.imageSmoothingQuality='high';c.drawImage(lg,e.x,e.y,e.w,e.h);c.restore();continue}
    if(e.bg){c.fillStyle=e.bg;rr(c,e.x,e.y,e.w,e.h,Math.min(e.h/2,e.z*.5));c.fill()}
    c.font=`${e.wt} ${e.z}px "${e.f}", sans-serif`;c.textAlign='left';
    e.L.forEach((l,i)=>{const w=c.measureText(l.t).width,iw=e.w-2*e.px-e.ind,x=e.x+e.px+e.ind+(e.role==='bul'?0:e.al==='c'?(iw-w)/2:e.al==='r'?iw-w:0),y=e.y+e.py+i*e.lh+e.lh/2+e.z*.35;
      if(l.d){const s=e.z,cx=e.x+e.px,cy=y-s*.33;c.strokeStyle=e.dot;c.lineWidth=s*.14;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(cx+s*.1,cy);c.lineTo(cx+s*.34,cy+s*.24);c.lineTo(cx+s*.78,cy-s*.28);c.stroke()}
      c.fillStyle=e.color;c.fillText(l.t,x,y)});
  }
  return{...B,tl};
}
