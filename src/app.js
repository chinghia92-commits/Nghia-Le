const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'), ic=n=>`<svg><use href="#i-${n}"/></svg>`;
const ROLES=Object.keys(VAI), uid=()=>Math.random().toString(36).slice(2,9);
const BANG=[['#2b3a82','#00704a'],['#0f5132','#f2c230'],['#a61b29','#1d1d1f'],['#0b6e99','#ff7a1a'],['#1d1d1f','#e2b04a'],['#6a2c70','#f08a5d'],['#5b3a1e','#d98e32'],['#ffd23f','#c1121f'],['#e85d75','#3d405b'],['#0a5cff','#00b894']];
const goc=()=>({tpl:'khung',p:'#2b3a82',a:'#00704a',font:'Be Vietnam Pro',txt:{title:'',sub:'',info:'',bul:'',gia:'',note:'',contact:'Hotline/Zalo: 0934 001 739'},hien:{},ov:{},logo:{id:'splux',pos:'auto',s:1,mo:1,nen:'auto',on:true,dx:0,dy:0},them:[],size:'1:1',ql:'2160',fmt:'jpg',q:'MMA',file:''});
let st=goc(), anh=[], ci=0, logos=[], chon=null, B=null, vong=0, ls=[], lsi=-1, tab='chu', trong={};

// ---------- Lưu trữ: localStorage cho thiết kế, IndexedDB cho logo và ảnh ----------
const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let db=null;
const moDb=()=>new Promise(r=>{try{const q=indexedDB.open('chen-logo',1);q.onupgradeneeded=()=>{q.result.createObjectStore('logo',{keyPath:'id'});q.result.createObjectStore('anh',{keyPath:'id'})};q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>r(null)}catch{r(null)}});
const kho=(s,m,f)=>new Promise(r=>{if(!db)return r(null);try{const t=db.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>r(q.result??true);t.onerror=t.onabort=()=>r(null)}catch{r(null)}});
let rieng=doc('chenlogo.chu',{}), giaBan=doc('chenlogo.gia',{}); // giá nhớ riêng theo từng từ khóa
const khoa=q=>boDau(q)||q;
function soTien(s){ // 25000/kg -> 25.000 đ/kg; 185k -> 185.000 đ; dạng khác giữ nguyên
  const m=s.trim().match(/^(\d+|\d{1,3}(?:[.,\s]\d{3})+)\s*(k|đ|d|vnđ|vnd|đồng)?\s*(\/\s*\S.*)?$/i);if(!m)return s;
  let n=+m[1].replace(/\D/g,'');if(/^k$/i.test(m[2]||''))n*=1000;if(n<1000)return s;
  return String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' đ'+(m[3]?'/'+m[3].slice(1).trim():'')}

let tbT;const bao=(s,ms=3800)=>{$('tb').textContent=s;$('tb').hidden=false;clearTimeout(tbT);tbT=setTimeout(()=>$('tb').hidden=true,ms)};
const taiHinh=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('hình lỗi'));i.src=src});
const docFile=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=j;f.readAsDataURL(b)});
const lay=()=>{const l=logos.find(l=>l.id===st.logo.id);return st.logo.on&&l?l.img:null};
const nho=im=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,im.width*k);c.height=Math.max(1,im.height*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return c};
function kich(a,q=+st.ql){ // kích thước ảnh xuất
  let r; if(st.size==='goc')r=a?a.img.width/a.img.height:1;else{const[x,y]=st.size.split(':');r=x/y}
  r=Math.max(.4,Math.min(2.5,r)); let W=r>=1?q*r:q,H=r>=1?q:q/r; const k=Math.min(1,Math.sqrt(16.7e6/(W*H))); return[Math.round(W*k),Math.round(H*k)]; // 16,7 MP: giới hạn canvas của iPhone
}

// ---------- Vẽ ----------
let doi=false; const ve1=()=>{if(!doi){doi=true;requestAnimationFrame(()=>{doi=false;ven()})}};
let cssW=1,cssH=1,coE=null;
function ven(){
  const a=anh[ci],[W,H]=kich(a),s=$('san'),k=Math.min(s.clientWidth/W,s.clientHeight/H); if(!(k>0))return; cssW=W*k;cssH=H*k;
  $('khung').style.width=cssW+'px';$('khung').style.height=cssH+'px'; const d=Math.min(2,devicePixelRatio||1);
  B=ve($('cv'),Math.round(cssW*d),Math.round(cssH*d),st,a?.nho,a?.k,lay());B.d=d;
  const e=chon&&B.els.find(e=>e.role===chon); const ce=e?chon:null;if(ce!==coE){coE=ce;if(e)veTt()}
  $('sel').hidden=!e;$('keo').hidden=chon==='hop';
  if(e){const p=e.role==='logo'?(e.plate?e.pp:4*d):e.bg?2:5*d;Object.assign($('sel').style,{left:(e.x-p)/d+'px',top:(e.y-p)/d+'px',width:(e.w+2*p)/d+'px',height:(e.h+2*p)/d+'px'})}
}
let ttT;const mau=()=>{clearTimeout(ttT);ttT=setTimeout(()=>{if(tab!=='kieu')return;const a=anh[ci];for(const c of $('lb').querySelectorAll('canvas')){const[W,H]=kich(a,300);ve(c,W,H,{...st,tpl:c.dataset.t,ov:{},hien:{},them:[]},a?.nho,{...a?.k},lay())}},120)};
function luu(){const k=khoa(st.q),g=(st.txt.gia||'').trim();if((giaBan[k]||'')!==g){if(g)giaBan[k]=g;else delete giaBan[k];ghi('chenlogo.gia',giaBan)}ghi('chenlogo.st',st);mau()}
function chot(){ // ghi một bước hoàn tác
  const s=JSON.stringify(st);if(ls[lsi]===s)return;ls=ls.slice(Math.max(0,lsi-60),lsi+1);ls.push(s);lsi=ls.length-1;luu();nutLs()}
const nutLs=()=>{$('hoan').disabled=lsi<=0;$('lai').disabled=lsi>=ls.length-1};
let chT;const chotCham=()=>{clearTimeout(chT);chT=setTimeout(chot,450)};
function lui(n){clearTimeout(chT);if(n<0)chot();if(!ls[lsi+n])return;lsi+=n;st=JSON.parse(ls[lsi]);chon=null;dongBo();luu();nutLs()}
function dongBo(){veO();veTt();veLogo();veKieu();veAnhDs();for(const i of['size','ql','fmt','q'])$(i).value=st[i];ve1()}

// ---------- Chữ ----------
const hienR=r=>st.hien[r]!==undefined?st.hien[r]:!(MAU[st.tpl].an||[]).includes(r);
function veO(){
  $('o').innerHTML=ROLES.map(r=>`<div class="o"><div class="h"><label for="x-${r}">${VAI[r].ten}</label><label class="bat"><input type="checkbox" data-h="${r}" id="h-${r}" ${hienR(r)?'checked':''}>Hiện</label></div><textarea id="x-${r}" data-r="${r}" rows="${r==='bul'?3:1}" ${r==='bul'?'placeholder="Mỗi dòng là một ý"':r==='gia'?'placeholder="Ví dụ: 25000/kg hoặc Giá liên hệ"':''}>${esc(st.txt[r]||'')}</textarea></div>`).join('')
  +st.them.map((t,i)=>`<div class="o"><div class="h"><label for="x-${t.id}">Dòng thêm ${i+1}</label><button data-x="${t.id}" class="vuong" aria-label="Xóa dòng thêm ${i+1}">${ic('x')}</button></div><textarea id="x-${t.id}" data-r="${t.id}" rows="1">${esc(t.text)}</textarea></div>`).join('')}
$('o').addEventListener('input',e=>{const r=e.target.dataset.r;if(!r)return;const t=st.them.find(t=>t.id===r);if(t)t.text=e.target.value;else{st.txt[r]=e.target.value;if(!hienR(r)&&e.target.value.trim()){st.hien[r]=true;$('h-'+r).checked=true}}ve1();chotCham()});
$('o').addEventListener('change',e=>{if(e.target.dataset.r==='gia'){st.txt.gia=e.target.value=soTien(e.target.value);ve1();chot();return}const r=e.target.dataset.h;if(r){st.hien[r]=e.target.checked;ve1();chot()}});
$('o').addEventListener('focusin',e=>{const r=e.target.dataset.r;if(r&&chon!==r){chon=r;veTt();ve1()}});
$('o').addEventListener('click',e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x)boThem(x)});
const boThem=id=>{st.them=st.them.filter(t=>t.id!==id);chon=null;veO();veTt();ve1();chot()};
$('them').onclick=()=>{const t={id:'t'+uid(),text:'Chữ mới',x:.5,y:.42,z:46,nen:'#ffffff',mau:dam(st.p),dam:true};st.them.push(t);chon=t.id;veO();veTt();ve1();chot();$('x-'+t.id).focus();$('x-'+t.id).select()};
let ds=[];
function goiY(q,ap){
  q=q.trim();if(!q){bao('Hãy gõ tên hoặc mã sản phẩm trước.');return}
  const kq=deXuat(q,vong),rk=rieng[boDau(q)||q];ds=kq.ds.slice();if(rk)ds.unshift({ten:'Chữ bạn đã lưu',...rk});
  st.q=q;st.file=kq.file;
  $('qn').textContent=rk?'Đang dùng chữ bạn đã lưu cho từ khóa này.':kq.loai==='hoachat'?'Có sẵn CAS và ứng dụng. Hàm lượng, xuất xứ bạn tự điền theo COA.':kq.loai==='nganh'?'Chữ gợi ý theo ngành hàng, hãy sửa lại cho đúng sản phẩm của bạn.':'Từ khóa chưa có trong danh mục nên chữ gợi ý khá chung, hãy sửa lại cho đúng sản phẩm.';
  $('dx').innerHTML=ds.map((d,i)=>`<button data-i="${i}"><b>${esc(d.ten)}: ${esc(d.title)}</b><span>${esc([d.sub,(d.bul||'').split('\n').join(', ')].filter(Boolean).join('. '))}</span></button>`).join('')+'<button id="khac" class="nut">Đề xuất cách viết khác</button>';
  if(ap)dung(0);
}
function dung(i){const{ten,...d}=ds[i];Object.assign(st.txt,d);if(i>0||!rieng[boDau(st.q)])for(const r of ['bul'])if(MAU[st.tpl].an?.includes(r))delete st.hien[r];veO();veTt();ve1();chot()}
$('fq').onsubmit=e=>{e.preventDefault();vong=0;const q=$('q').value.trim();if(q&&khoa(q)!==khoa(st.q)){chot();st.txt.gia=giaBan[khoa(q)]||''}goiY($('q').value,true)};
$('dx').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='khac'){vong++;goiY(st.q,false);$('khac').focus()}else dung(+b.dataset.i)};
$('luu').onclick=()=>{const q=$('q').value.trim();if(!q)return bao('Hãy gõ từ khóa trước khi lưu.');const{contact,gia,...t}=st.txt;rieng[boDau(q)||q]=t;const ok=ghi('chenlogo.chu',rieng);st.q=q;goiY(q,false);bao(ok?`Đã lưu. Lần sau gõ “${q}” sẽ ra đúng chữ này.`:'Trình duyệt đang chặn lưu dữ liệu, chữ chỉ giữ đến khi đóng trang.')};

// ---------- Ảnh ----------
async function themAnh(files){
  let loi=0,co=0;for(const f of files){if(!f.type.startsWith('image/')&&!/\.(jpe?g|png|webp|heic)$/i.test(f.name||'')){loi++;continue}
    try{const o={id:uid(),name:f.name||'ảnh',blob:f,k:{z:1,x:0,y:0,vua:false}};await napAnh(o);anh.push(o);ci=anh.length-1;co++;kho('anh','readwrite',s=>s.put(luuA(o)))}catch{loi++}}
  if(loi)bao(`${loi} file không mở được. Hãy dùng ảnh JPG, PNG hoặc WebP (ảnh HEIC của iPhone cần đổi sang JPG).`,6000);
  if(co){veAnhDs();ve1();mau()}}
const luuA=o=>({id:o.id,name:o.name,blob:o.blob,k:o.k,t:o.t??(o.t=Date.now()+Math.random())});
async function napAnh(o){o.url=URL.createObjectURL(o.blob);o.img=await taiHinh(o.url);if(!o.img.width)throw 0;o.nho=nho(o.img)}
function veAnhDs(){
  $('la').innerHTML=anh.map((a,i)=>`<div class="boc"><button class="the" data-i="${i}" aria-pressed="${i===ci}" aria-label="Ảnh ${i+1}: ${esc(a.name)}"><img alt="" src="${a.url}"></button><button class="xoa" data-x="${i}" aria-label="Bỏ ảnh ${i+1}">${ic('x')}</button></div>`).join('');
  const a=anh[ci];$('ca').hidden=!a;$('ta').hidden=anh.length<2;$('ta').textContent=`Tải tất cả ${anh.length} ảnh`;if(!a)return;$('az').value=a.k.z;$('av').checked=a.k.vua;ghiNet()}
function ghiNet(){const a=anh[ci];if(!a||!B)return;const[W]=kich(a),tl=(B.tl||1)*(a.nho.width/a.img.width)*W/$('cv').width;
  $('an').textContent=`Ảnh gốc ${a.img.width} × ${a.img.height} px. `+(tl>1.35?`Ảnh này phải phóng to ${tl.toFixed(1).replace('.',',')} lần nên phần hình có thể hơi mềm; chữ và logo vẫn sắc nét.`:'Đủ nét cho khổ đang chọn.')}
const suaA=()=>{const a=anh[ci];if(a)kho('anh','readwrite',s=>s.put(luuA(a)))};let saT;const suaCham=()=>{clearTimeout(saT);saT=setTimeout(()=>{suaA();mau();ghiNet()},400)};
$('la').onclick=e=>{const x=e.target.closest('[data-x]'),b=e.target.closest('[data-i]');if(x){const[o]=anh.splice(+x.dataset.x,1);URL.revokeObjectURL(o.url);kho('anh','readwrite',s=>s.delete(o.id));ci=Math.max(0,Math.min(ci,anh.length-1))}else if(b)ci=+b.dataset.i;else return;ven();veAnhDs();mau()};
$('fa').onchange=e=>{themAnh([...e.target.files]);e.target.value=''};
$('az').oninput=e=>{anh[ci].k.z=+e.target.value;ve1();suaCham()};$('av').onchange=e=>{anh[ci].k.vua=e.target.checked;ve1();suaCham()};
addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]].filter(f=>f.type.startsWith('image/'));if(f.length){e.preventDefault();themAnh(f)}});
addEventListener('dragover',e=>{e.preventDefault();document.querySelector('main').classList.add('tha')});addEventListener('dragleave',e=>{if(!e.relatedTarget)document.querySelector('main').classList.remove('tha')});
addEventListener('drop',e=>{e.preventDefault();document.querySelector('main').classList.remove('tha');if(e.dataTransfer.files.length)themAnh([...e.dataTransfer.files])});

// ---------- Logo ----------
function veLogo(){
  $('ll').innerHTML=logos.map((l,i)=>`<div class="boc"><button class="the" data-i="${i}" aria-pressed="${l.id===st.logo.id}"><img alt="" src="${l.data}">${esc(l.name)}</button>${l.id==='splux'?'':`<button class="xoa" data-x="${i}" aria-label="Xóa logo ${esc(l.name)}">${ic('x')}</button>`}</div>`).join('');
  $('vt').innerHTML=['tl','tc','tr','ml','mc','mr','bl','bc','br'].map((v,i)=>`<button data-v="${v}" aria-pressed="${st.logo.pos===v}" aria-label="${['Trên trái','Trên giữa','Trên phải','Giữa trái','Chính giữa','Giữa phải','Dưới trái','Dưới giữa','Dưới phải'][i]}"></button>`).join('');
  $('ls').value=st.logo.s;$('lm').value=st.logo.mo;$('ln').value=st.logo.nen;$('lo').checked=st.logo.on}
async function catVien(im){ // logo lớn quá thì thu về 2400 px; cắt viền trong suốt thừa
  const k=Math.min(1,2400/Math.max(im.width,im.height)),c=document.createElement('canvas');let w=c.width=Math.max(1,Math.round(im.width*k)),h=c.height=Math.max(1,Math.round(im.height*k));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);return cat(c)}
function cat(c){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,p=-1,q=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>8){if(x<a)a=x;if(x>p)p=x;if(y<b)b=y;if(y>q)q=y}
  if(p<0)return c.toDataURL('image/png');const o=document.createElement('canvas');o.width=p-a+1;o.height=q-b+1;o.getContext('2d').drawImage(c,-a,-b);return o.toDataURL('image/png')}
$('fl').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs){try{
    let im=await taiHinh(await docFile(f));if(f.type.includes('svg')&&Math.max(im.width,im.height)<1600){const k=1600/Math.max(im.width||300,im.height||150);im.width=(im.width||300)*k;im.height=(im.height||150)*k}
    const data=await catVien(im),l={id:uid(),name:f.name.replace(/\.[^.]+$/,'').slice(0,40),data,t:Date.now()};
    const ok=await kho('logo','readwrite',s=>s.put(l));l.img=await taiHinh(data);logos.push(l);st.logo.id=l.id;st.logo.on=true;bao(ok?'Đã lưu logo vào ứng dụng.':'Đã thêm logo, nhưng trình duyệt chặn lưu nên logo sẽ mất khi đóng trang.')}catch{bao('Không mở được file logo này. Hãy dùng PNG, JPG hoặc SVG.')}}
  veLogo();ve1();chot()};
$('ll').onclick=e=>{const x=e.target.closest('[data-x]'),b=e.target.closest('[data-i]');if(x){const[l]=logos.splice(+x.dataset.x,1);kho('logo','readwrite',s=>s.delete(l.id));if(st.logo.id===l.id)st.logo.id=logos[0].id}else if(b){st.logo.id=logos[+b.dataset.i].id;st.logo.on=true}else return;veLogo();ve1();chot()};
$('vt').onclick=e=>{const v=e.target.dataset.v;if(v)datVt(v)};$('va').onclick=()=>datVt('auto');
const datVt=v=>{Object.assign(st.logo,{pos:v,dx:0,dy:0});if(st.tpl==='dau')delete st.ov.hop;veLogo();ve1();chot()};
for(const[i,k]of[['ls','s'],['lm','mo']])$(i).oninput=e=>{st.logo[k]=+e.target.value;ve1();chotCham()};
$('ln').onchange=e=>{st.logo.nen=e.target.value;ve1();chot()};$('lo').onchange=e=>{st.logo.on=e.target.checked;ve1();chot()};
$('lx').onclick=async()=>{const l=logos.find(l=>l.id===st.logo.id);if(!l)return;const c=document.createElement('canvas'),w=c.width=l.img.width,h=c.height=l.img.height,x=c.getContext('2d');x.drawImage(l.img,0,0);const D=x.getImageData(0,0,w,h),d=D.data,tr=i=>d[i*4+3]>200&&Math.min(d[i*4],d[i*4+1],d[i*4+2])>236,q=[],s=new Uint8Array(w*h);
  const th=i=>{if(!s[i]&&tr(i)){s[i]=1;q.push(i)}};for(let i=0;i<w;i++){th(i);th((h-1)*w+i)}for(let j=0;j<h;j++){th(j*w);th(j*w+w-1)}
  while(q.length){const i=q.pop(),X=i%w;if(X)th(i-1);if(X<w-1)th(i+1);if(i>=w)th(i-w);if(i<w*(h-1))th(i+w)}
  let n=0;for(let i=0;i<w*h;i++)if(s[i]){d[i*4+3]=0;n++}if(!n)return bao('Logo này không có nền trắng ở viền.');x.putImageData(D,0,0);
  const data=cat(c),m={id:uid(),name:l.name+' (nền trong)',data,t:Date.now()};await kho('logo','readwrite',s=>s.put(m));m.img=await taiHinh(data);logos.push(m);st.logo.id=m.id;veLogo();ve1();chot();bao('Đã tạo bản logo nền trong và lưu lại.')};

// ---------- Bố cục, màu, kiểu chữ ----------
$('lb').innerHTML=Object.entries(MAU).map(([k,m])=>`<button class="the" data-t="${k}"><canvas data-t="${k}" width="4" height="4"></canvas>${m.ten}</button>`).join('');
$('mm').innerHTML=BANG.map(([p,a],i)=>`<button data-i="${i}" aria-label="Bảng màu ${i+1}"><i style="background:${p}"></i><i style="background:${a}"></i></button>`).join('');
$('font').innerHTML=Object.keys(FONTS).map(f=>`<option>${f}</option>`).join('');
function veKieu(){for(const b of $('lb').children)b.setAttribute('aria-pressed',b.dataset.t===st.tpl);[...$('mm').children].forEach((b,i)=>b.setAttribute('aria-pressed',BANG[i][0]===st.p&&BANG[i][1]===st.a));$('p').value=st.p;$('a').value=st.a;$('font').value=st.font}
$('lb').onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;st.tpl=t;st.hien={};delete st.ov.hop;for(const r in st.ov){delete st.ov[r].dx;delete st.ov[r].dy;delete st.ov[r].mau;delete st.ov[r].can}Object.assign(st.logo,{pos:'auto',dx:0,dy:0});chon=null;dongBo();chot()};
$('mm').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i){[st.p,st.a]=BANG[i];veKieu();ve1();chot()}};
for(const i of['p','a'])$(i).oninput=e=>{st[i]=e.target.value;ve1();chotCham();veKieu()};
$('font').onchange=e=>{st.font=e.target.value;ve1();chot()};
$('xd').onclick=()=>{st.ov={};st.hien={};Object.assign(st.logo,{pos:'auto',s:1,mo:1,nen:'auto',dx:0,dy:0});chon=null;dongBo();chot()};
$('ml').onclick=()=>{const im=lay();if(!im)return bao('Hãy chọn logo trước.');const c=document.createElement('canvas');c.width=c.height=90;const x=c.getContext('2d');x.drawImage(im,0,0,90,90);const d=x.getImageData(0,0,90,90).data,m={};
  for(let i=0;i<d.length;i+=4){const v=[d[i],d[i+1],d[i+2]];if(d[i+3]<200||Math.min(...v)>232)continue;const k=v.map(a=>a>>5).join();(m[k]??=[0,0,0,0]);v.forEach((a,j)=>m[k][j]+=a);m[k][3]++}
  const l=Object.values(m).sort((a,b)=>b[3]-a[3]).map(a=>[a[0]/a[3],a[1]/a[3],a[2]/a[3]]);if(!l.length)return bao('Logo toàn màu trắng nên không lấy được màu.');const kh=l.find(b=>Math.hypot(...b.map((v,i)=>v-l[0][i]))>90),h=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');st.p=h(l[0]);st.a=kh?h(kh):mix(st.p,.45,'#ffffff');veKieu();ve1();chot()};

// ---------- Thanh chỉnh phần đang chọn ----------
function veTt(){
  const t=st.them.find(t=>t.id===chon);
  if(!chon){$('tt').innerHTML='<p>Bấm vào chữ hoặc logo trên ảnh để kéo, đổi cỡ, đổi màu.</p>';return}
  if(chon==='hop'){$('tt').innerHTML='<b>Cả khung</b><p>Kéo để dời cả khung, tránh che nhãn sản phẩm.</p><button data-k="ve">Về chỗ cũ</button>';return}
  if(chon==='logo'){$('tt').innerHTML=`<b>Logo</b><input class="z" type="range" id="k-z" min=".4" max="2" step=".02" value="${st.logo.s}" aria-label="Cỡ logo"><button data-k="logo">Đổi logo</button><button class="vuong" data-k="an" aria-label="Ẩn logo" title="Ẩn">${ic('e')}</button>`;return}
  const o=t||st.ov[chon]||{},e=B?.els.find(e=>e.role===chon),ca=t?(t.can||'l'):(o.can||e?.al||'l'),dm=t?t.dam:(o.dam??(VAI[chon].w>0));
  $('tt').innerHTML=`<b>${t?'Dòng thêm':VAI[chon].ten}</b><input class="z" type="range" id="k-z" min="${t?16:.4}" max="${t?180:2.2}" step="${t?1:.02}" value="${t?t.z:o.s||1}" aria-label="Cỡ chữ"><input type="color" id="k-c" value="${o.mau||e?.color||'#ffffff'}" aria-label="Màu chữ" title="Màu chữ"><button class="vuong" data-k="dam" aria-pressed="${!!dm}" aria-label="In đậm" style="font-weight:800">B</button>${['l','c','r'].map(a=>`<button class="vuong" data-k="can-${a}" aria-pressed="${ca===a}" aria-label="Căn ${{l:'trái',c:'giữa',r:'phải'}[a]}">${ic('c'+a)}</button>`).join('')}<select id="k-f" aria-label="Kiểu chữ">${Object.keys(FONTS).map(f=>`<option ${f===(o.font||st.font)?'selected':''}>${f}</option>`).join('')}</select><label class="h"><input type="checkbox" id="k-n" ${(t?t.nen:o.nen===0?null:o.nen||e?.bg)?'checked':''}>Nền chữ</label><input type="color" id="k-b" value="${(o.nen||e?.bg)||st.a}" aria-label="Màu nền chữ" title="Màu nền chữ"><button class="vuong" data-k="an" aria-label="${t?'Xóa':'Ẩn'} phần này" title="${t?'Xóa':'Ẩn'}">${ic(t?'x':'e')}</button>`}
const dich=()=>chon==='logo'?st.logo:st.them.find(t=>t.id===chon)||(st.ov[chon]??={});
$('tt').addEventListener('input',e=>{const d=dich(),v=e.target.value,t=!!d.id&&chon!=='logo';switch(e.target.id){case'k-z':d[t?'z':'s']=+v;if(chon==='logo')$('ls').value=v;break;case'k-c':d.mau=v;break;case'k-f':d.font=v;break;case'k-n':d.nen=e.target.checked?$('k-b').value:(t?null:0);break;case'k-b':d.nen=v;$('k-n').checked=true;break}ve1();chotCham()});
$('tt').addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;const d=dich();if(k==='logo')return moTab('logo');if(k==='ve'){delete st.ov.hop;ve1();return chot()}if(k==='an')return an();if(k==='dam')d.dam=e.target.closest('button').getAttribute('aria-pressed')!=='true';if(k.startsWith('can'))d.can=k.slice(4);veTt();$('tt').querySelector(`[data-k="${k}"]`)?.focus();ve1();chot()});
function an(){if(!chon||chon==='hop')return;if(chon==='logo')st.logo.on=false;else if(st.them.some(t=>t.id===chon))return boThem(chon);else st.hien[chon]=false;chon=null;dongBo();chot()}

// ---------- Kéo thả trên khung ----------
const kh=$('khung');let k0=null;const pts=new Map();
const tim=(x,y)=>{const p=6*B.d;return[...B.els].reverse().find(e=>{const g=p+(e.plate?e.pp:0);return x>e.x-g&&x<e.x+e.w+g&&y>e.y-g&&y<e.y+e.h+g})};
const toa=e=>{const r=kh.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const doiDich=(d,dx,dy)=>{if(d.x!==undefined&&d.id&&chon!=='logo'){d.x+=dx;d.y+=dy}else{d.dx=(d.dx||0)+dx;d.dy=(d.dy||0)+dy}};
kh.addEventListener('pointerdown',e=>{
  if(!B)return;pts.set(e.pointerId,toa(e));try{kh.setPointerCapture(e.pointerId)}catch{}const[x,y]=toa(e);
  if(pts.size===2){const[a,b]=[...pts.values()];k0={t:'nhum',d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:anh[ci]?.k.z};return}
  if(e.target.id==='keo'){const el=B.els.find(q=>q.role===chon),d=dich(),t=!!d.id&&chon!=='logo';k0={t:'co',cx:el.x/B.d,cy:el.y/B.d,d,k:t?'z':'s',v:d[t?'z':'s']||1,lo:t?16:.4,hi:t?180:chon==='logo'?2:2.2};k0.r=Math.max(12,Math.hypot(x-k0.cx,y-k0.cy));return}
  const el=tim(x*B.d,y*B.d);if((el?.role||null)!==chon){chon=el?.role||null;veTt();ve1()}
  if(el){k0={t:'di',d:dich(),x,y,s:JSON.stringify(dich()),e:{...el}}}else if(anh[ci])k0={t:'anh',x,y,k:{...anh[ci].k}}});
kh.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId)){if(e.pointerType==='mouse'&&B&&e.target.id!=='keo'){const[x,y]=toa(e);kh.style.cursor=tim(x*B.d,y*B.d)?'move':'grab'}return}
  const[x,y]=toa(e);pts.set(e.pointerId,[x,y]);if(!k0)return;
  if(k0.t==='nhum'){if(pts.size===2&&anh[ci]){const[a,b]=[...pts.values()];anh[ci].k.z=Math.max(1,Math.min(4,k0.z*Math.hypot(a[0]-b[0],a[1]-b[1])/k0.d));$('az').value=anh[ci].k.z;ve1();suaCham()}return}
  if(k0.t==='co'){k0.d[k0.k]=Math.max(k0.lo,Math.min(k0.hi,k0.v*Math.hypot(x-k0.cx,y-k0.cy)/k0.r));k0.m=1;if($('k-z'))$('k-z').value=k0.d[k0.k];ve1();return}
  let dx=x-k0.x,dy=y-k0.y;if(!k0.m&&Math.hypot(dx,dy)<4)return;k0.m=1;
  if(k0.t==='anh'){const a=anh[ci],A=B.anh,s=B.tl,mx=Math.abs(a.nho.width*s-A[2])/2/B.d,my=Math.abs(a.nho.height*s-A[3])/2/B.d;if(mx>1)a.k.x=k0.k.x+dx/mx;if(my>1)a.k.y=k0.k.y+dy/my;ve1();suaCham();return}
  const c=(k0.e.x+k0.e.w/2)/B.d+dx-cssW/2,d=(k0.e.y+k0.e.h/2)/B.d+dy-cssH/2,hx=Math.abs(c)<6,hy=Math.abs(d)<6;if(hx)dx-=c;if(hy)dy-=d;$('gx').hidden=!hx;$('gy').hidden=!hy;
  const g=JSON.parse(k0.s);for(const q of['x','y','dx','dy'])if(g[q]===undefined)delete k0.d[q];else k0.d[q]=g[q];doiDich(k0.d,dx/cssW,dy/cssH);ve1()});
const tha=e=>{pts.delete(e.pointerId);$('gx').hidden=$('gy').hidden=true;if(k0?.m&&k0.t!=='anh'){chot();if(chon==='logo')veLogo()}k0=null};
kh.addEventListener('pointerup',tha);kh.addEventListener('pointercancel',tha);
kh.addEventListener('dblclick',()=>{if(chon==='hop')return;if(chon&&chon!=='logo'){moTab('chu');$('x-'+chon)?.focus()}else if(chon)moTab('logo')});
kh.addEventListener('wheel',e=>{const a=anh[ci];if(!a)return;e.preventDefault();a.k.z=Math.max(1,Math.min(4,a.k.z*Math.exp(-e.deltaY*.0015)));$('az').value=a.k.z;ve1();suaCham()},{passive:false});
kh.addEventListener('keydown',e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m&&chon){e.preventDefault();const s=e.shiftKey?.02:.004;doiDich(dich(),m[0]*s,m[1]*s);ve1();chotCham()}else if((e.key==='Delete'||e.key==='Backspace')&&chon){e.preventDefault();an()}else if(e.key==='Escape'){chon=null;veTt();ve1()}});
addEventListener('keydown',e=>{if($('kq').open)return;if(!(e.ctrlKey||e.metaKey)||/^(TEXTAREA|INPUT)$/.test(e.target.tagName)&&!/range|color|checkbox/.test(e.target.type))return;const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();lui(e.shiftKey?1:-1)}else if(k==='y'){e.preventDefault();lui(1)}});
$('hoan').onclick=()=>lui(-1);$('lai').onclick=()=>lui(1);

// ---------- Xuất ảnh ----------
let xuong=null,trongClaude=false;
if(window.claude?.use){trongClaude=true;window.claude.use('downloads').then(d=>xuong=d).catch(()=>{})}
const sach=s=>s.replace(/[\\/:*?"<>|\n]+/g,' ').replace(/\s+/g,' ').trim().slice(0,90);
function tenFile(i,n){const l=logos.find(l=>l.id===st.logo.id),h=l&&st.logo.on?(l.id==='splux'?'S PLUX':l.name.replace(' (nền trong)','')):'';return sach([st.file||st.txt.title||'Ảnh sản phẩm',h].filter(Boolean).join(' - ')+(n>1?' '+(i+1):''))+'.'+st.fmt}
async function xuat(i,n){
  const a=anh[i],[W,H]=kich(a),c=document.createElement('canvas');ve(c,W,H,st,a?.img,a?{...a.k}:null,lay());
  const blob=await new Promise(r=>c.toBlob(r,st.fmt==='png'?'image/png':'image/jpeg',.95));c.width=c.height=1;if(!blob)throw new Error('trống');
  return{ten:tenFile(i,n),blob,url:URL.createObjectURL(blob),kt:`${W} × ${H} px`}}
// Nhiều nơi chặn tải file mà không báo lỗi (trình duyệt trong Zalo/Facebook, khung xem trước, ứng dụng trên iPhone),
// nên ảnh luôn được hiện ra để lưu bằng cách khác, và không bao giờ báo "đã tải" khi chưa chắc.
const UA=navigator.userAgent,laIos=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),trongApp=/Zalo|FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Line\//i.test(UA),cham=matchMedia('(pointer:coarse)').matches;
let trongKhung=false;try{trongKhung=window.self!==window.top}catch{trongKhung=true}
let kqua=[];
const keo1=o=>{const l=document.createElement('a');l.href=o.url;l.download=o.ten;document.body.append(l);l.click();l.remove()};
async function luuClaude(o){
  if(!xuong)xuong=await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(r,4000,null))]);
  if(!xuong)throw{code:'unavailable'};await xuong.save({filename:o.ten,data:o.blob})}
async function luuHet(){
  if(trongClaude){for(const o of kqua)await luuClaude(o);return}
  for(const[i,o]of kqua.entries()){if(i)await new Promise(r=>setTimeout(r,350));keo1(o)}}
function hienKq(loi){
  const n=kqua.length,fs=kqua.map(o=>new File([o.blob],o.ten,{type:o.blob.type}));let cs=false;try{cs=!trongClaude&&cham&&!!navigator.canShare?.({files:fs})}catch{}
  $('kqt').textContent=n>1?`${n} ảnh đã sẵn sàng`:`Ảnh đã sẵn sàng, ${kqua[0].kt}`;
  $('kqm').textContent=loi||(trongApp?'Bạn đang mở trang trong một ứng dụng khác (Zalo, Facebook…) nên có thể không lưu được ảnh. Hãy mở trang bằng Chrome hoặc Safari.'
    :trongKhung&&!trongClaude?'Khung xem này có thể chặn tải file. Hãy mở trang web của ứng dụng bằng Chrome, Edge hoặc Safari.'
    :cs?'Bấm “Lưu hoặc chia sẻ” rồi chọn Lưu hình ảnh. Bạn cũng có thể nhấn giữ vào ảnh để lưu.'
    :cham?'Nếu chưa thấy file, hãy nhấn giữ vào ảnh rồi chọn Lưu hình ảnh.':'File thường nằm trong thư mục Tải xuống (Downloads). Nếu không thấy, bấm chuột phải vào ảnh rồi chọn Lưu hình ảnh thành…');
  $('kqw').hidden=!(trongApp||(trongKhung&&!trongClaude)||loi);$('kqc').hidden=!cs;$('kql').className=cs?'':'chinh';$('kql').textContent=n>1?'Tải lại các file':'Tải lại file';if(laIos&&!trongClaude)$('kql').textContent=n>1?'Tải các file':'Tải file';
  $('kqa').innerHTML=kqua.map(o=>`<figure><img alt="${esc(o.ten)}" src="${o.url}"><figcaption>${esc(o.ten)}</figcaption></figure>`).join('');$('kqa').className=n>1?'nhieu':'';
  $('kqc').onclick=async()=>{try{await navigator.share({files:fs})}catch(e){if(e.name!=='AbortError')$('kqm').textContent='Máy không mở được bảng chia sẻ. Hãy nhấn giữ vào ảnh để lưu.'}};
  if(!$('kq').open)$('kq').showModal()}
const loiClaude=e=>e?.code==='declined'?'Bạn đã hủy lưu. Bấm “Tải lại file” nếu muốn lưu.':e?.code==='rate_limited'?'Đang có một yêu cầu lưu khác. Chờ một lát rồi bấm “Tải lại file”.':'Nơi đang xem không cho tải file. Hãy mở trang web của ứng dụng bằng trình duyệt.';
$('kql').onclick=async()=>{try{await luuHet()}catch(e){$('kqm').textContent=loiClaude(e);$('kqw').hidden=false}};
$('kqd').onclick=()=>$('kq').close();$('kq').addEventListener('close',()=>{const c=kqua;kqua=[];$('kqa').innerHTML='';setTimeout(()=>c.forEach(o=>URL.revokeObjectURL(o.url)),30000)});
async function taiVe(ds){
  $('tai').disabled=$('ta').disabled=true;kqua=[];
  try{await napFont();for(const i of ds){bao(ds.length>1?`Đang tạo ảnh ${kqua.length+1}/${ds.length}…`:'Đang tạo ảnh…',60000);await new Promise(r=>setTimeout(r,30));kqua.push(await xuat(i,ds.length))}$('tb').hidden=true;
    let loi='';if(!laIos||trongClaude)try{await luuHet()}catch(e){loi=loiClaude(e)}hienKq(loi)}
  catch(e){console.error(e);if(kqua.length)hienKq('Máy thiếu bộ nhớ nên chỉ tạo được một phần ảnh. Hãy chọn độ nét thấp hơn cho các ảnh còn lại.');else bao('Không tạo được ảnh, có thể do máy thiếu bộ nhớ. Hãy chọn độ nét thấp hơn rồi thử lại.',7000)}
  $('tai').disabled=$('ta').disabled=false}
$('tai').onclick=()=>taiVe([ci]);$('ta').onclick=()=>taiVe(anh.map((_,i)=>i));
for(const i of['size','ql','fmt'])$(i).onchange=e=>{st[i]=e.target.value;ven();ghiNet();chot()};

// ---------- Thẻ và khởi động ----------
const TABS={chu:'Chữ',anh:'Ảnh',logo:'Logo',kieu:'Bố cục'};
$('nav').innerHTML=Object.entries(TABS).map(([k,t])=>`<button role="tab" id="n-${k}" data-t="${k}" aria-controls="t-${k}">${t}</button>`).join('');
function moTab(t){tab=t;for(const k in TABS){$('t-'+k).hidden=k!==t;$('n-'+k).setAttribute('aria-selected',k===t)}mau();if(t==='anh')ghiNet()}
$('nav').onclick=e=>{const t=e.target.dataset.t;if(t)moTab(t)};
const napFont=()=>Promise.all(Object.entries(FONTS).flatMap(([f,w])=>w.map(w=>document.fonts.load(`${w} 40px "${f}"`,'Aạđ')))).catch(()=>{});
(async()=>{
  const c=doc('chenlogo.st',null),g=goc();if(c)st={...g,...c,txt:{...g.txt,...c.txt},logo:{...g.logo,...c.logo}};if(!MAU[st.tpl])st.tpl='khung';
  logos=[{id:'splux',name:'S PLUX',data:LOGO_SPLUX,img:await taiHinh(LOGO_SPLUX)}];moTab('chu');
  goiY(st.q,!c);if(!c){ls=[];lsi=-1}dongBo();napFont().then(ve1);new ResizeObserver(ve1).observe($('san'));
  db=await moDb();for(const l of(await kho('logo','readonly',s=>s.getAll()))||[])try{l.img=await taiHinh(l.data);logos.push(l)}catch{}
  const cu=(await kho('anh','readonly',s=>s.getAll()))||[];cu.sort((a,b)=>a.t-b.t);const cuA=[];for(const o of cu)try{await napAnh(o);cuA.push(o)}catch{}anh=[...cuA,...anh];
  if(!logos.some(l=>l.id===st.logo.id))st.logo.id='splux';
  dongBo();chot();nutLs();try{navigator.storage?.persist?.()}catch{}
})();
