/* Ekran: çizim yardımcıları, gezinme, okuma ve ana sayfalar. Gönderme, ceza, istatistik gibi işler is.js dosyasında. */
'use strict';
const TR='tr-TR',$=i=>document.getElementById(i);
const k=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayi=n=>Number(n).toLocaleString(TR);
const nn=n=>n===undefined||n===null||n<0?'—':sayi(n);
const kucuk=s=>String(s||'').toLocaleLowerCase(TR);

/* ---------- tarih ---------- */
const iki=n=>String(n).padStart(2,'0');
const tarihMi=t=>t instanceof Date&&!isNaN(t)&&t.getTime()>0;
const gunBas=(t=new Date())=>new Date(t.getFullYear(),t.getMonth(),t.getDate());
const gunEk=(t,n)=>{const y=new Date(t);y.setDate(y.getDate()+n);return y};
const gunNo=t=>t.getFullYear()+'-'+iki(t.getMonth()+1)+'-'+iki(t.getDate());
const saatDk=t=>iki(t.getHours())+':'+iki(t.getMinutes());
const damga=(t=new Date())=>gunNo(t)+' '+saatDk(t)+':'+iki(t.getSeconds());
const tarihSaat=t=>tarihMi(t)?iki(t.getDate())+'.'+iki(t.getMonth()+1)+'.'+t.getFullYear()+' '+saatDk(t):'—';
const damgaOku=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d)(?::(\d\d))?)?/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0),+(m[6]||0)):null};
function tarihOku(s){const m=/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/.exec(String(s).trim());if(!m)return null;const t=new Date(+m[3],m[2]-1,+m[1],+(m[4]||0),+(m[5]||0));return t.getDate()===+m[1]&&t.getMonth()===m[2]-1&&+(m[4]||0)<24&&+(m[5]||0)<60?t:null}
const gunAy=t=>!tarihMi(t)?'—':t.toLocaleDateString(TR,t.getFullYear()===new Date().getFullYear()||(Date.now()-t)/864e5<60?{day:'numeric',month:'long'}:{day:'numeric',month:'long',year:'numeric'});
const gunFark=t=>Math.round((gunBas()-gunBas(t))/864e5);
const oyundaDk=()=>ayarSay('oyundaDakika',3);
function once(t){if(!tarihMi(t))return'—';const f=(Date.now()-t)/6e4;if(f<oyundaDk())return'şimdi';if(f<60)return Math.floor(f)+' dk önce';const g=gunFark(t);return g===0?'Bugün '+saatDk(t):g===1?'Dün':g+' gün önce'}
const sureYaz=sn=>{if(sn<0)return'—';const d=Math.floor(sn/60);return d<60?d+' dk':Math.floor(d/60)+' sa '+iki(d%60)+' dk'};
const bugunMu=t=>tarihMi(t)&&gunFark(t)===0;

/* ---------- çizim ---------- */
const CIZ={ev:'M4 11 12 4l8 7v9h-5v-6H9v6H4z',tik:'M4 6.5 6 8.5 9.5 5M4 16.5l2 2 3.5-3.5M13 7h8M13 17h8',kis:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.4c2.1.9 3.5 2.9 3.5 5.6',kon:'M4 5h16v11H10l-4 4v-4H4z',def:'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',ay:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
 hed:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',duy:'M4 10v4h3l8 5V5l-8 5zM19 9c1 1.500 1 4.500 0 6',kod:'M4 7h16v4a1.500 1.500 0 0 0 0 3v3H4v-3a1.500 1.500 0 0 0 0-3zM14 7v10',ceza:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM12 8v5M12 16v.1',ist:'M4 20V10M10 20V4M16 20v-7M21 20H3',rav:'M7 4h10M12 4v4M5 20l3-9h8l3 9zM10 15h4',geri:'M15 6 9 12l6 6',ok:'M9 6l6 6-6 6',kapat:'M7 7l10 10M17 7 7 17',yen:'M20 11a8 8 0 1 0-2 6M20 5v6h-6',ara:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500 21 21',arti:'M12 5v14M5 12h14'};
const ik=(a,b=24,r='currentColor')=>`<svg width="${b}" height="${b}" viewBox="0 0 24 24" fill="none" stroke="${r}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${CIZ[a]}"/></svg>`;
const OK=()=>ik('ok',18,'#7d889b');
const TIKLI='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.6 6.6 12 13 4.8"/></svg>',UNLEM='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M8 3v6M8 12.6v.1"/></svg>';
let ISL=[];const kayit=(t,f)=>{ISL.push(f);return`data-${t}="${ISL.length-1}"`};
const tik=f=>kayit('t',f),birakinca=f=>kayit('b',f),dosyaSec=f=>kayit('d',f);
const yazinca=(f,binlik)=>kayit('y',e=>{if(binlik){const s=e.value.replace(/\D/g,'').slice(0,9);e.value=s?sayi(+s):''}f(e.value)});
const kart=(ic,ek='')=>`<div class="k ${ek}">${ic}</div>`,not=s=>`<p class="not">${k(s)}</p>`,uyar=(s,kr)=>`<div class="uy${kr?' kr':''}">${k(s)}</div>`;
const dg=(y,tur,f,ek='')=>`<button class="dg ${tur}" ${ek} ${tik(f)}>${k(y)}</button>`;
const cips=(l,sec,f,kay)=>`<div class="cips${kay?' kay':''}">`+l.map(x=>{const[d,a]=Array.isArray(x)?x:[x,x];return`<button class="cip${d===sec?' on':''}" aria-pressed="${d===sec}" ${tik(()=>{f(d);ciz()})}>${k(a)}</button>`}).join('')+'</div>';
const sat=(ad,alt,{sol='',sag='',f,ok}={})=>{const t=f?'button':'div';return`<${t} class="sat" ${f?tik(f):''}>${sol}<span class="o1"><div class="ad">${ad}</div>${alt?`<div class="a2">${alt}</div>`:''}</span>${sag?`<span class="sg">${sag}</span>`:''}${f&&ok!==false?OK():''}</${t}>`};
const kp=(l)=>'<div class="kp">'+l.map(([a,d,r])=>`<div><b class="${r||''}">${k(d)}</b><span>${k(a)}</span></div>`).join('')+'</div>';
const anahtar=(ad,acik,f,alt)=>`<div class="sat"><span class="o1"><div class="ad">${k(ad)}</div>${alt?`<div class="a2">${k(alt)}</div>`:''}</span><button class="anh${acik?' on':''}" role="switch" aria-checked="${!!acik}" aria-label="${k(ad)}" ${tik(()=>f(!acik))}></button></div>`;
const girdi=(deger,f,ek='')=>`<input class="gi" value="${k(deger)}" autocomplete="off" ${ek} ${yazinca(f)}>`,alanM=(deger,f,ip='')=>`<textarea class="gi" placeholder="${k(ip)}" ${yazinca(f)}>${k(deger)}</textarea>`;
const ust=(b,sag='')=>`<header class="bas${yol.length>1?' alt':''}">${yol.length>1?`<button class="gr" aria-label="Geri" ${tik(geri)}>${ik('geri',26)}</button>`:''}<h1>${k(b)}</h1>${sag}</header>`;
const yenD=()=>`<button class="yen${okunuyor?' don':''}" aria-label="Yenile" ${tik(()=>yenile())}>${ik('yen',22)}</button>`;
const bolge=(id,f)=>{BOL[id]=f;return`<div id="${id}">${f()}</div>`},BOL={},bolgeCiz=id=>{const e=$(id);if(e)e.innerHTML=BOL[id]()};
const bar=(t,s,n)=>`<div class="bar"><i class="g" style="width:${n?t*100/n:0}%"></i><i class="r" style="width:${n?s*100/n:0}%"></i></div>`;
const cubuk=(v,ad)=>{if(!v||!v.length)return not('Henüz bilgi gelmedi.');const m=Math.max(1,...v);return'<div class="cub">'+v.map((x,i)=>`<div><b>${x<0?'—':sayi(x)}</b><i style="height:${Math.max(1,x*68/m)}%"></i><span>${i===v.length-1?'Bugün':k(ad[i]||'')}</span></div>`).join('')+'</div>'};
const gunAdlari=()=>[6,5,4,3,2,1,0].map(i=>gunEk(new Date(),-i).toLocaleDateString(TR,{weekday:'short'}));
let bilS;function bildir(s){const b=$('bil');b.textContent=s;b.hidden=false;clearTimeout(bilS);bilS=setTimeout(()=>b.hidden=true,3600)}

/* ---------- gezinme ---------- */
const SAYFA={};let yol=[{s:'ana'}],tabaka=null;
const P=()=>yol[yol.length-1];
const yukari=()=>{P().y=0;window.scrollTo(0,0)};
function sayfaSifirla(){yol=[{s:'ana'}];tabaka=null;ISL=[];for(const b in BOL)delete BOL[b];testSira={};isSifirla();$('bil').hidden=true;const y=$('yuk');if(y)y.remove()}
function git(s,ek){$('bil').hidden=true;P().y=window.scrollY;tabaka=null;yol.push({s,...ek});history.pushState({n:yol.length},'');ciz(0)}
function kok(s,ek){$('bil').hidden=true;tabaka=null;yol=[{s,...ek}];ciz(0)}
function geri(){if(tabaka){tabaka=null;ciz();return}if(yol.length>1){yol.pop();ciz(P().y||0)}}
window.addEventListener('popstate',()=>{if(acik)geri()});
function ac(f){tabaka=f;ciz()}
/* alttaki sekmeler: iç sayfa hangisine aitse o yanar, hiçbirine ait değilse Ana sayfa */
const AIT={testler:'testler',destek:'destek',mesaj:'destek',karar:'destek',oyuncular:'oyuncular',oyuncu:'oyuncular',islem:'oyuncular'};
const sekme=()=>{const s=yol.filter(x=>x.s!=='kontrol').pop();return s&&AIT[s.s]||'ana'};
function ciz(y){
 if(!acik)return;const p=P(),eski=window.scrollY,te=document.querySelector('.tabaka'),ty=te?te.scrollTop:0;ISL=[];document.body.className='';
 const t=sekme(),yn=D.destek?D.destek.filter(destekYeni).length:0,men=[['ana','ev','Ana sayfa'],['testler','tik','Testler'],['destek','kon','Destek'],['oyuncular','kis','Oyuncular']];
 $('u').innerHTML=`<div class="sayfa">${SAYFA[p.s](p)}</div><nav class="men">`+men.map(([s,i,a])=>`<button class="${t===s?'on':''}" ${P().s===s?'aria-current="page"':''} ${tik(()=>kok(s))}>${ik(i)}${a}${s==='destek'&&yn?`<em>${yn}</em>`:''}</button>`).join('')+'</nav>'+(tabaka?`<button class="prd" aria-label="Kapat" ${tik(()=>{tabaka=null;ciz()})}></button><div class="tabaka">${tabaka()}</div>`:'');
 window.scrollTo(0,y===undefined?eski:y);const yt=document.querySelector('.tabaka');if(yt&&te)yt.scrollTop=ty}
/* arka plandan gelen çizim, parmak ekrandayken bekler: yoksa basış boşa giderdi */
let basili=false,cizBek=false;const cizSakin=()=>{if(basili)cizBek=true;else ciz()};
for(const o of['pointerup','pointercancel'])addEventListener(o,()=>setTimeout(()=>{basili=false;if(cizBek){cizBek=false;if(acik&&!yaziyor())ciz()}},80));addEventListener('pointerdown',()=>basili=true);
const U=$('u');
U.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&!b.disabled&&acik)ISL[b.dataset.t](b)});
U.addEventListener('input',e=>{const i=e.target.dataset.y;if(i!==undefined)ISL[i](e.target)});
U.addEventListener('change',e=>{const t=e.target;if(t.dataset.b!==undefined)ISL[t.dataset.b](t.value);if(t.dataset.d!==undefined&&t.files[0])ISL[t.dataset.d](t.files[0])});

/* ---------- okuma ---------- */
let okunuyor=false,sonDeneme=0,sonOkuma=null,okumaHata='';
const jsn=b=>b&&b.a.json?JSON.parse(b.a.json):null;
async function ozetli(ad){const e=D['_'+ad];const b=await istek('GET','/panel/'+ad+'?mask.fieldPaths=ozet');if(!b)return null;const oz=alanCoz(b.fields).ozet;if(e&&e.oz===oz)return e.v;const v=jsn(await al('panel/'+ad));D['_'+ad]={oz,v};return v}
async function resimOku(){const b=await al('panel/resimler');if(!b||D._roz===b.a.ozet)return;const l=await Promise.all(Array.from({length:b.a.sayi},(_,i)=>al('panel/resim_'+i)));D.resim=Object.assign({},...l.map(x=>jsn(x)||{}));D._roz=b.a.ozet}
const bos=p=>p.catch(x=>{if(x.kod==='yetki')return[];throw x});
async function yenile(sessiz){
 if(okunuyor||!acik)return;okunuyor=true;sonDeneme=Date.now();const no=oturum;if(!$('yuk')&&!sessiz){const y=document.createElement('div');y.id='yuk';y.className='yuk';document.body.append(y)}
 try{
  let sonuc,yn,tur=0;do{yn=yazNo;sonuc=await Promise.all([listele('oyuncular'),bos(listele('posta')),bos(listele('kodlar')),bos(listele('destek')),bos(listele('yasaklar')),al('ayar/canli'),al('panel/testler'),al('panel/ayar'),al('panel/istatistik'),al('panel/notlar'),al('panel/durum'),ozetli('hediye'),ozetli('sablonlar'),ozetli('oyunlar'),ozetli('magaza'),
   D.defter?sorgu('panel/defter','kayit',{nerede:['zaman','GREATER_THAN',damga(gunEk(new Date(),-1))]}):listele('panel/defter/kayit'),listele('panel/istek/kuyruk')])}while(yn!==yazNo&&no===oturum&&++tur<3);   // okurken bir şey yazıldıysa eski hâli ekrana koyma
  const[oy,po,ko,de,ya,ca,te,ay,is,nt,du,hd,sb,on,mg,df,kq]=sonuc;
  if(no!==oturum||!acik)return;
  D.ayar=ay?ay.a:{};D.posta=po;D.kodlar=ko;D.destek=de;D.canli=ca;D.test=te?te.a:null;for(const[y,v]of Object.entries(testSira))yolaKoy(D.test=D.test||{},y,v);
  D.ist=is?is.a:{};D.not=nt?nt.a:{};D.durum=du?du.a:{};D.katalog=hd;D.sablon=sb||[];D.oyunlar=on||[];D.magaza=mg||{durum:{},oyunlar:{}};D.kuyruk=kq;
  const m=new Map((D.defter||[]).map(x=>[x.id,x]));df.forEach(x=>m.set(x.id,x));D.defter=[...m.values()].sort((a,b)=>a.a.zaman<b.a.zaman?1:-1);
  oyuncuKur(oy,ya);sonOkuma=new Date();okumaHata='';testGonder();istYaz();
  resimOku().then(()=>{if(no===oturum&&acik&&!yaziyor())cizSakin()}).catch(()=>{})}
 catch(x){if(no!==oturum||!acik)return;okumaHata=x.message;if(!sessiz)bildir(x.message)}
 finally{okunuyor=false;const y=$('yuk');if(y)y.remove()}
 if(!sessiz||!yaziyor())cizSakin()}
const yaziyor=()=>!!tabaka||P().s==='kontrol'||/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName||'');
function baslat(){history.replaceState({n:1},'');kok('ana');yenile()}
setInterval(()=>{if(acik&&!document.hidden&&(!sonDeneme||Date.now()-sonDeneme>=1800000))yenile(true)},60000);   // günlük okuma hakkı için 30 dakikada bir
function yolaKoy(a,y,v){const p=y.split('/');for(let i=0;i<p.length-1;i++)a=a[p[i]]=a[p[i]]||{};if(v===SIL)delete a[p[p.length-1]];else a[p[p.length-1]]=v}
const ayarSay=(a,y)=>{const v=D.ayar&&D.ayar[a];return typeof v==='number'?v:y},ayarBol=(a,y)=>{const v=D.ayar&&D.ayar[a];return typeof v==='boolean'?v:y};

/* ---------- oyuncular ---------- */
const LIG=()=>K()?K().ligler:['Bronz','Altın','Platin','Elmas','Ustalık','Efsanevi'];
const noYaz=n=>{const s=String(n).padStart(8,'0');return s.slice(0,4)+'-'+s.slice(4)};
const cihaz=p=>{const a=String(p||'').toLowerCase();return a==='ios'||a==='iphone'?'iPhone':a==='android'?'Android':a==='pc'?'PC':''};
const dizi=(a,ad)=>Array.isArray(a[ad])?a[ad].map(v=>Number(v)||0):[];
function oyuncuKur(l,yas){
 const Y=new Map(yas.map(y=>[y.id,y.a]));
 const hep=l.map(b=>{const a=b.a,lk=say(a,'ligKademe'),kn=say(a,'kimlik');return{id:b.id,a,ad:yz(a,'ad'),no:kn>0?noYaz(kn):'—',seviye:Math.max(0,say(a,'seviye')),lig:lk<0?-1:Math.min(5,lk),puan:say(a,'ligPuan'),platform:yz(a,'platform'),cihaz:cihaz(yz(a,'platform')),avatar:say(a,'avatar'),acik:say(a,'kahramanAcik'),dil:yz(a,'dil'),surum:yz(a,'oyunSurum'),
  sure:say(a,'toplamSure'),hafta:say(a,'haftaSure'),altin:say(a,'altin'),mp:say(a,'maxpoint'),sandik:say(a,'sandik'),kart:say(a,'kartSayi'),oda:say(a,'enIyiOda'),boss:say(a,'bossKesilen'),oturum:say(a,'oturum'),katildi:tarihMi(a.katilis)?a.katilis:b.olusma,son:tarihMi(a.sonGorulme)?a.sonGorulme:null,gunluk:dizi(a,'gunlukSure'),
  alinan:new Set((a.alinanPosta||[]).map(String)),kodlar:new Set((a.alinanKod||[]).map(x=>String(x).toUpperCase())),rekor:dizi(a,'adaRekor'),yasak:Y.get(b.id)||(a.yasak&&typeof a.yasak==='object'?a.yasak:null)}});
 [...hep].sort((a,b)=>a.katildi-b.katildi).forEach((o,i)=>{o.sira=i+1;o.oncu=i<1000});
 D.hepsi=hep;D.deneme=hep.filter(o=>o.platform.toUpperCase()==='PC');D.oyuncu=hep.filter(o=>o.platform.toUpperCase()!=='PC')}
const ligAd=o=>o.lig<0?'—':LIG()[o.lig];
const oyunda=o=>o.son&&Date.now()-o.son<oyundaDk()*6e4;
const yasakli=o=>o.yasak&&(!tarihMi(o.yasak.bitis)||o.yasak.bitis>new Date());
const bul=id=>D.hepsi.find(o=>o.id===id);
const girmedi=o=>o.son?Math.max(0,Math.floor((Date.now()-o.son)/864e5)):-1;
const odulL=a=>Array.isArray(a.oduller)?a.oduller:[];
const aldigi=o=>[...D.posta.filter(p=>o.alinan.has(p.id)),...D.kodlar.filter(x=>o.kodlar.has(x.id.toUpperCase()))];
const odulAltin=d=>{const m=/^altin(\d+)$/.exec(yz(d,'paket'));return d.tur==='altin'?Math.max(0,say(d,'miktar')):d.tur==='paket'&&m?m[1]*Math.max(1,say(d,'miktar')):0};
const hedAltin=o=>aldigi(o).reduce((t,p)=>t+odulL(p.a).reduce((s,d)=>s+odulAltin(d),0),0);
const altinHiz=o=>o.altin<=0||o.sure<0?0:Math.max(0,o.altin-hedAltin(o))/Math.max(60,o.sure/60);
const temizMi=id=>{const t=damgaOku((D.ayar.temizTarih||{})[id]);return t&&Date.now()-t<7*864e5};
const gunluk1=o=>Math.max(1,(Date.now()-o.katildi)/864e5);
const supheliler=()=>D.oyuncu.filter(o=>!temizMi(o.id)&&(o.seviye/gunluk1(o)>ayarSay('sinirSeviyeGun',10)||o.altin<-1||o.mp<-1||altinHiz(o)>ayarSay('sinirAltinHiz',900)));
const supheNeden=o=>o.altin<-1||o.mp<-1?'Eksi değer':o.seviye/gunluk1(o)>ayarSay('sinirSeviyeGun',10)?'Seviye hızı: günde '+(o.seviye/gunluk1(o)).toLocaleString(TR,{maximumFractionDigits:1})+', sınır '+ayarSay('sinirSeviyeGun',10):'Altın hızı: dakikada '+sayi(Math.round(altinHiz(o)))+', hediye hariç, sınır '+ayarSay('sinirAltinHiz',900);
const avatar=(o,b)=>`<span class="av" style="width:${b}px;height:${b}px;font-size:${b*.42}px">${o.avatar>=0?rsm('T_Avatar_'+o.avatar):k((o.ad||'?')[0].toLocaleUpperCase(TR))}</span>`;
const ODA=50,adalar=()=>K()?K().adalar:Array.from({length:11},(_,i)=>(i+1)+'. ada');
const adaOda=(o,i)=>o.rekor.length?(i<o.rekor.length?Math.max(0,Math.min(ODA,o.rekor[i])):0):i===0?(o.oda<0?-1:Math.min(ODA,o.oda)):(o.oda>=0&&o.oda<ODA?0:-1);
const bulundugu=o=>{if(adaOda(o,0)<0)return-1;let a=0;while(a<10&&adaOda(o,a)>=ODA)a++;return a};
const adaYaz=o=>{const a=bulundugu(o);if(a<0)return'—';const d=adaOda(o,a);return(a+1)+'. ada'+(d<0?' ya da ötesi':d>0?', '+d+'. oda':'')};
const oyuncuSat=(o,sag,alt)=>sat(k(o.ad||'Adsız'),alt||k((yasakli(o)?'Cezalı, ':'')+o.no),{sol:avatar(o,42),sag,f:()=>git('oyuncu',{id:o.id})});

const OF={ara:'',suz:'Hepsi',cihaz:'',sir:'son',ters:true,say:60};
const SIRA=[['son','Son giriş'],['sure','Süre'],['ad','Ad'],['lig','Lig ve seviye'],['cihaz','Cihaz'],['altin','Altın'],['mp','MaxPoint']];
function oyuncuListe(){
 const q=kucuk(OF.ara.trim()),qn=q.replace(/[-\s]/g,''),sup=new Set(supheliler().map(o=>o.id));
 let l=(OF.cihaz==='PC'?D.deneme:D.oyuncu).filter(o=>!q||kucuk(o.ad).includes(q)||qn&&o.no.replace('-','').includes(qn));
 if(OF.cihaz&&OF.cihaz!=='PC')l=l.filter(o=>o.cihaz===(OF.cihaz==='Bilinmiyor'?'':OF.cihaz));
 l=l.filter({'Hepsi':()=>true,'Şu an oynayan':oyunda,'Site üyesi':()=>false,'Öncü':o=>o.oncu,'Şüpheli':o=>sup.has(o.id),'Cezalı':yasakli}[OF.suz]);
 const f={ad:(a,b)=>a.ad.localeCompare(b.ad,TR),lig:(a,b)=>a.lig-b.lig||a.seviye-b.seviye,cihaz:(a,b)=>a.cihaz.localeCompare(b.cihaz)||srmFark(a.surum,b.surum),son:(a,b)=>(a.son||0)-(b.son||0),sure:(a,b)=>a.sure-b.sure,altin:(a,b)=>a.altin-b.altin,mp:(a,b)=>a.mp-b.mp}[OF.sir];
 l.sort((a,b)=>OF.ters?f(b,a):f(a,b));const g=l.slice(0,OF.say);
 const deger=o=>({altin:rsmS('m_altin')+nn(o.altin),mp:rsmS('maxpoint')+nn(o.mp),sure:k(o.sure<0?'—':o.sure<3600?Math.floor(o.sure/60)+' dk':Math.floor(o.sure/3600)+' saat'),lig:k(ligAd(o)+', '+o.seviye),cihaz:k((o.cihaz||'Bilinmiyor')+(o.surum?' '+o.surum:''))}[OF.sir]||(oyunda(o)?'<span class="ye">Oyunda</span>':k(once(o.son))));
 return(g.length?'<div class="k duz">'+g.map(o=>oyuncuSat(o,`<span class="s kc2">${deger(o)}</span>`,k(yasakli(o)?'Cezalı':sup.has(o.id)?'Şüpheli, bakılmayı bekliyor':ligAd(o)+', '+o.seviye+'. seviye').replace(/^(Cezalı|Şüpheli.*)$/,'<span class="kz">$1</span>'))).join('')+'</div>':kart(not(OF.suz==='Site üyesi'?'Site üyeliği 1.0.5 ile açılacak. Üyeler o zaman burada görünecek.':'Buna uyan oyuncu yok.')))+(l.length>g.length?dg('Daha fazla göster ('+sayi(l.length-g.length)+')','',()=>{OF.say+=200;ciz()}):'')}
const rsmS=ad=>`<span style="display:inline-block;vertical-align:-4px;margin-right:5px">${rsm(ad,'width="20" height="20"')}</span>`;
SAYFA.oyuncular=()=>{
 if(!D.oyuncu)return ust('Oyuncular',yenD())+yukleniyor();const o=D.oyuncu,c=x=>o.filter(y=>y.cihaz===x).length,bl=o.length-c('iPhone')-c('Android');
 return ust('Oyuncular',yenD())+kp([['Toplam oyuncu',sayi(o.length)],['Şu an oynayan',sayi(o.filter(oyunda).length),'ye'],['Bugün gelen',sayi(o.filter(x=>bugunMu(x.katildi)).length)],['Site üyesi','0','gri']])+
 `<input class="gi" type="search" placeholder="Ad ya da S44 numarası yaz" value="${k(OF.ara)}" autocomplete="off" autocapitalize="none" ${yazinca(v=>{OF.ara=v;bolgeCiz('ol')})}><div style="height:12px"></div>`+
 cips(['Hepsi','Şu an oynayan','Site üyesi','Öncü','Şüpheli','Cezalı'],OF.suz,v=>OF.suz=v,1)+cips([['','Bütün cihazlar'],['iPhone','iPhone '+c('iPhone')],['Android','Android '+c('Android')],['PC','PC '+D.deneme.length],...(bl?[['Bilinmiyor','Bilinmiyor '+bl]]:[])],OF.cihaz,v=>OF.cihaz=v,1)+
 cips(SIRA.map(([a,b])=>[a,b+(OF.sir===a?(OF.ters?' ↓':' ↑'):'')]),OF.sir,v=>{if(OF.sir===v)OF.ters=!OF.ters;else{OF.sir=v;OF.ters=v!=='ad'&&v!=='cihaz'}},1)+(OF.cihaz==='PC'?not('PC\'dekiler bizim deneme hesaplarımız, toplama katılmaz.'):OF.cihaz==='Bilinmiyor'?not('Cihaz ve sürüm bilgisi göndermemişler, büyük ihtimalle eski sürümdeler.'):'')+bolge('ol',oyuncuListe)};
const yukleniyor=()=>okumaHata?kart(`<p class="kz">${k(okumaHata)}</p>`+dg('Yeniden dene','ana',()=>yenile())):kart(not('Okunuyor…'));

/* ---------- oyuncu kartı ---------- */
SAYFA.oyuncu=p=>{
 const o=D.hepsi&&bul(p.id);if(!o)return ust('Oyuncu')+kart(not('Bu oyuncunun kaydı bulunamadı.'));p.sek=p.sek||'Genel';
 const des=D.destek.filter(d=>destekOyuncu(d.a)===o),bek=des.filter(destekYeni).length,dl=K()&&K().diller.find(d=>d[0]===o.dil.toLowerCase());
 return ust(o.ad||'Adsız',yenD())+`<div class="on">${avatar(o,64)}<div><b style="font-size:18px">${k(o.no)}</b><span class="${yasakli(o)?'kz':oyunda(o)?'ye':'s'}">${yasakli(o)?'Cezalı':oyunda(o)?'Şu an oyunda':'Son giriş '+k(kucuk(once(o.son)))}</span></div></div>`+
 `<div class="iki2">${dg('Mesaj yaz','',()=>gonderAc({kime:'tek',oyuncu:o.id,baslik:'S44 Games',mesaj:'',yazi:true,adim:2}))}${dg('Hediye gönder','ana',()=>gonderAc({kime:'tek',oyuncu:o.id,adim:2}))}</div><div style="height:16px"></div>`+
 cips(['Genel','Altın','Eşyalar','İlerleme','Postalar','Cezalar','Destek','Defter'],p.sek,v=>p.sek=v,1)+OSEK[p.sek](o,p,{des,bek,dil:dl?dl[1]:o.dil||'dil bilinmiyor'})};
const OSEK={
 Genel(o,p,x){
  const a=bulundugu(o),od=a<0?-1:adaOda(o,a),kh=o.acik<0?0:[...o.acik.toString(2)].filter(c=>c==='1').length,bl=(r,b,s)=>`<div class="on">${r}<div><b>${b}</b><span class="s kc2">${s}</span></div></div>`,im=n=>rsm(n,'width="42" height="42" style="object-fit:contain"');
  const son=D.defter.filter(d=>d.a.oyuncuId===o.id).slice(0,8);
  return kart('<h2>Max Hero\'daki durumu</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:0 10px">'+bl(o.lig>=0?im('lig_'+o.lig):'',k(ligAd(o))+' Lig',nn(o.puan)+' puan')+bl(avatar(o,42),o.seviye+'. seviye',kh?kh+' kahraman açık':'Oyuncu seviyesi')+bl(a<0?'':im('ada_'+a),a<0?'—':(a+1)+'. ada',od>0?od+'. odada':a<0?'bilgi gelmedi':k(adalar()[a]))+bl(im('m_altin'),nn(o.altin),'Altın')+bl(im('maxpoint'),nn(o.mp),'MaxPoint')+bl(im('sandik'),nn(o.sandik),'Açtığı sandık')+'</div>')+
  '<div class="k duz">'+[['Toplam süre',sureYaz(o.sure)],['Giriş sayısı',nn(o.oturum)],['Kestiği boss',nn(o.boss)],['Kart sayısı',nn(o.kart)],['Telefon ve dil',(o.cihaz||'Bilinmiyor')+(o.surum?' '+o.surum:'')+', '+x.dil],['Katıldığı gün',gunAy(o.katildi)+(o.oncu?', öncü '+o.sira:'')],['Destek mesajı',!x.des.length?'Yok':!x.bek?x.des.length+', hepsi cevaplı':x.bek+' cevap bekliyor'],['Site üyeliği','Henüz açılmadı'],['Bağlı girişler','1.0.5 ile görünecek']].map(([a,b])=>sat(`<span class="s">${a}</span>`,'',{sag:k(b)})).join('')+'</div>'+
  kart('<h2>Son 7 gün, dakika</h2>'+cubuk(o.gunluk.slice(-7).map(v=>Math.floor(v/60)),gunAdlari()))+'<h2>Son işlemler</h2>'+(son.length?'<div class="k duz">'+son.map(d=>sat(k(d.a.islem),k(d.a.degisim),{sag:`<span class="s kc2">${gunAy(damgaOku(d.a.zaman))}</span>`})).join('')+'</div>':kart(not('Bu oyuncu için henüz işlem yapılmadı.')))+
  '<div class="k duz">'+sat('<span class="kz">Ceza, elle düzeltme, hesap</span>','Her işlem ayrıca onay ister',{f:()=>git('islem',{id:o.id})})+'</div>'},
 'Altın'(o,p){
  const hed=hedAltin(o),sinir=ayarSay('sinirAltinHiz',900),hiz=altinHiz(o),hizli=hiz>sinir,sonuc=o.altin<0?'Bilgi gelmedi':hizli?'Çok hızlı, bak':hed>0&&o.altin<=hed?'Hediyeden':hed>0?'Hediye ve oyun':'Oyundan';
  if(p.gec===undefined){p.gec=null;const no=oturum;al('panel/altin/oyuncu/'+o.id).then(b=>{if(no!==oturum)return;p.gec=b?b.a.gunler||{}:{};if(P()===p)ciz()}).catch(()=>{p.gec={};if(P()===p)ciz()})}
  const g=p.gec?Object.entries(p.gec).filter(x=>x[1].length===8).sort((a,b)=>a[0]<b[0]?1:-1):[],fark=n=>n===0?'—':(n>0?'+':'−')+sayi(Math.abs(n));
  const satir=g.map(([gn,v],i)=>{const top=v[4]-v[0],h=v[6]-v[2],oy=top-h,mp=v[5]-v[1],dk=Math.floor(Math.max(0,v[7]-v[3])/60),cok=oy/Math.max(60,dk)>sinir,t=damgaOku(gn.slice(1).replace(/_/g,'-'));
   const s=cok?(mp<0?'MaxPoint ile almış olabilir':'Çok hızlı, bak'):top===0&&h===0?(i===g.length-1?'Kayıt başladı':'Değişmedi'):h>0&&oy<=0?'Hediye':h>0?'Hediye ve oyun':oy<0?'Harcadı':'Oyundan kazandı';
   return`<div class="sat"><span class="o1"><div class="ad">${gunFark(t)===0?'Bugün':gunFark(t)===1?'Dün':gunAy(t)} <span class="${cok?(mp<0?'sa':'kz'):'s'} kc2">${s}</span></div><div class="a2">${sayi(v[0])} → ${sayi(v[4])}, ${dk} dk oynadı</div><div class="a2">Hediye <span class="${h>0?'o':''}">${fark(h)}</span>, oyundan <span class="${cok?'kz':oy>0?'ye':''}">${fark(oy)}</span>, MaxPoint ${fark(mp)}</div></span></div>`});
  const hl=aldigi(o).filter(x=>odulL(x.a).some(d=>odulAltin(d)>0)).sort((a,b)=>(b.a.baslangic||0)-(a.a.baslangic||0)),ka=dizi(o.a,'altinKaynak');
  return kp([['Şu anki altını',nn(o.altin)],['Şu anki MaxPoint’i',nn(o.mp)],['Bizden hediye gelen altın',sayi(hed)],[o.altin<0?'oyunu güncellenince gelir':'Altınının kaynağı',sonuc,hizli?'kz':o.altin<0?'s':'ye']])+'<h2>Gün gün altını</h2>'+(p.gec===null?kart(not('Okunuyor…')):satir.length?'<div class="k duz">'+satir.join('')+'</div>':kart(not('Bu oyuncu için henüz kayıt yok.')))+not('"Oyundan" = değişimden hediyeyi çıkarınca kalan. Bu kayıt bilgisayardaki panel açıkken tutulur.')+
  '<h2>Aldığı altın hediyeleri</h2>'+(hl.length?'<div class="k duz">'+hl.map(x=>sat(k(x.a.baslik||'Kod '+x.id),gunAy(x.a.baslangic)+' gönderildi',{sag:`<b class="o">+${sayi(odulL(x.a).reduce((s,d)=>s+odulAltin(d),0))}</b>`})).join('')+'</div>':kart(not('Bizden altın hediyesi almamış.')))+
  (ka.length?'<h2>Bugüne dek kazandığı</h2><div class="k duz">'+['Oda ve boss','Sandık','Görev','Mağaza','Posta ve kod','Satış','Öteki'].slice(0,ka.length).map((a,i)=>sat(a,'',{sag:`<b>${sayi(ka[i])}</b>`})).join('')+'</div>':'')},
 'Eşyalar'(o){
  if(!K())return kart(not('Eşya listesi henüz gelmedi. Bilgisayardaki paneli bir kez aç.'));
  const H=K().hediye,ad=dizi(o.a,'kahramanAdim'),sv=dizi(o.a,'kahramanSv'),kv=Array.isArray(o.a.kostumler),ks=new Set(dizi(o.a,'kostumler'));aldigi(o).flatMap(x=>odulL(x.a)).filter(d=>d.tur==='kostum').forEach(d=>ks.add(say(d,'kahraman')*100+say(d,'no')));
  const ac_=i=>o.acik>=0&&Math.floor(o.acik/2**i)%2===1,bit=v=>{if(v<0)return 0;let n=0,b=BigInt(v)&0xFFFFFFFFFFFFn;while(b){n+=Number(b&1n);b>>=1n}return n};
  const kh=H.kahramanlar.map((x,i)=>{const a=ac_(i),n=H.kostumler.filter(y=>y.kahraman===i&&ks.has(i*100+y.no)).length;return`<div class="sk" style="${a?'':'opacity:.4'}">${rsm(x.dosya)}<span>${k(x.ad)}</span><i class="${a?'sa':''}">${!a?'Açılmadı':i<ad.length?Math.floor(ad[i]/5)+' yıldız':i<sv.length?sv[i]+'. seviye':'Açık'}</i><i>${n?n+' kostüm':kv?'Kostüm yok':''}</i></div>`});
  const ku=dizi(o.a,'kusanilan').map(v=>{const p=BigInt(v),q=(s,m)=>Number(p>>BigInt(s)&BigInt(m)),tur=q(8,255),kd=Math.min(5,q(16,255)),tk=q(24,255),s=q(32,65535)+1;return`<div class="gd">${odulKare({tur:'esya',esyaTur:tur,kademe:kd,takim:tk||1},46)}<div><span>${k(esyaAdi(tur,tk))}</span><i style="color:${K().kademeRenk[kd]}">${K().kademeAd[kd]}, ${s}. seviye</i></div></div>`});
  const gl=(n)=>n<0?['1.0.5 ile gelecek','gri']:[sayi(n),''];
  return`<h2>Kahramanları, ${H.kahramanlar.filter((x,i)=>ac_(i)).length} / ${H.kahramanlar.length}</h2><div class="iz">${kh.join('')}</div><h2>Kuşandığı eşyalar, ${ku.length}</h2>`+kart(ku.join('')||not('Kuşandığı eşya yok.'))+'<h2>Sahip oldukları</h2>'+kp([['Avatar',sayi(bit(say(o.a,'avatarSahip')))],['Çerçeve',sayi(bit(say(o.a,'cerceveSahip')))],['İsim kartı',sayi(bit(say(o.a,'kartSahip')))],['Madalya',sayi(bit(say(o.a,'madalyaSahip')))],['Kostüm',kv?sayi(ks.size):ks.size?'bizden '+ks.size:'1.0.5 ile gelecek',kv||ks.size?'':'gri'],['Çantadaki eşya',...gl(say(o.a,'cantaSayi'))],['MaxReçine',...gl(say(o.a,'recine'))],['Bekleyen sandık',...gl(say(o.a,'bekleyenSandik'))]])+
  (ks.size?not('Kostümleri: '+H.kostumler.filter(x=>ks.has(x.kahraman*100+x.no)).map(x=>x.kisi+' '+x.ad).join(', ')):'')},
 'İlerleme'(o){
  const a=o.a,ada=bulundugu(o),tam=o.rekor.length>0,g=girmedi(o),kh=dizi(a,'kahramanOyun'),mx=Math.max(0,...kh),ki=mx>0?kh.indexOf(mx):-1,oo=say(a,'sonOlumOda'),oz=say(a,'sonOlumZaman'),tb=yz(a,'takilanBoss'),rk=say(a,'reklamSayi');
  const gir=new Set((a.girisGunleri||[]).map(String)),gn=t=>gunNo(t).replace(/-/g,'');if(o.son){o.gunluk.slice(0,7).forEach((v,i)=>{if(v>0)gir.add(gn(gunEk(new Date(),-(o.gunluk.length-1-i))))});gir.add(gn(o.son))}if(tarihMi(o.katildi))gir.add(gn(o.katildi));
  const b0=gunEk(gunBas(),-28-(new Date().getDay()+6)%7);let gelen=0;const tk=Array.from({length:35},(_,i)=>{const t=gunEk(b0,i),v=gir.has(gn(t)),d=t>gunBas()||t<gunBas(o.katildi);if(v&&!d)gelen++;return`<i class="${v&&!d?'g':''} ${d?'d':''} ${gunFark(t)===0?'b':''}">${t.getDate()}</i>`});
  return kp([['Bulunduğu ada',ada<0?'—':(ada+1)+'. '+adalar()[ada],'o'],['En iyi oda',ada<0||adaOda(o,ada)<0?'—':adaOda(o,ada)+' / '+ODA],['Son giriş',oyunda(o)?'Şu an oyunda':g<0?'—':bugunMu(o.son)?'Bugün':g<2?'Dün':g+' gündür girmiyor',g>=3?'kz':'ye'],['Günde ortalama',o.sure<0?'—':sureYaz(o.sure/gunluk1(o))],['En çok oynadığı kahraman',ki<0?'—':(K()&&K().hediye.kahramanlar[ki]?K().hediye.kahramanlar[ki].ad:(ki+1)+'. kahraman')+', '+sayi(mx)+' oyun'],['Son öldüğü yer',oo<=0?'—':(Math.max(0,say(a,'sonOlumAda'))+1)+'. ada, '+oo+'. oda'],['Son ölümü',oz<=0?'—':(yz(a,'sonOlumBoss')?yz(a,'sonOlumBoss')+', ':'')+once(new Date(oz*1000))],['Takıldığı boss',!tb?(tam?'Yok':'—'):tb+', '+sayi(Math.max(0,say(a,'takilanBossSayi')))+' kez']])+
  '<h2>Adalar</h2><div class="ada">'+adalar().map((x,i)=>{const d=adaOda(o,i),kl=d===0&&i>ada;return`<div class="${i===ada?'bu':''} ${kl?'kl':''}"><b class="b">${i+1}. ${k(x)}</b><div class="${d>=ODA?'ye':i===ada?'o':'s'}">${d<0?'bilinmiyor':d>=ODA?'bitirdi':kl?'açılmadı':d===0?'yeni açıldı':d+' / '+ODA}</div><div class="bar"><i class="${d>=ODA?'g':''}" style="width:${Math.max(0,d)*100/ODA}%"></i></div></div>`}).join('')+'</div>'+
  '<h2>Girdiği günler</h2>'+kart('<div class="tkv">'+['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(x=>`<span>${x}</span>`).join('')+tk.join('')+'</div>'+not('Yeşil: girdi. Bu tabloda '+gelen+' gün.'+(a.girisGunleri?'':' Eski sürümde yalnız son 7 gün görünür.')))+kp([['İzlediği reklam',nn(rk),'o']])},
 Postalar(o){const l=D.posta.filter(p=>{const x=p.a;return x.kime===o.id||x.kime==='hepsi'||x.kime==='oncu'&&o.oncu||Array.isArray(x.kimeListe)&&x.kimeListe.includes(o.id)}).sort((a,b)=>(b.a.baslangic||0)-(a.a.baslangic||0));return l.length?l.map(p=>kart(`<div class="iki2" style="justify-content:space-between"><b class="b">${k(p.a.baslik)}</b><span style="flex:none" class="${o.alinan.has(p.id)?'ye':p.a.iptal?'s':'ma'}">${o.alinan.has(p.id)?'Alındı':p.a.iptal?'Geri çekildi':p.a.baslangic>new Date()?'Zamanlandı':tarihMi(p.a.bitis)&&p.a.bitis<new Date()?'Süresi bitti':'Kutuda'}</span></div><div class="s kc2">${tarihSaat(p.a.baslangic)}</div>${K()?odulSar(p.a.oduller):''}`)).join(''):kart(not('Bu oyuncuya posta gitmemiş.'))},
 Cezalar(o){const y=o.yasak;return kart(y?`<b class="kz">Yasak: ${k(y.neden)}</b><div class="s kc2">Bitiş: ${tarihMi(y.bitis)?tarihSaat(y.bitis):'Kalıcı'}, veren ${k(y.veren)}</div>`:'<span class="ye">Şu an cezası yok.</span>')+'<h2>Geçmiş</h2>'+defterL(D.defter.filter(d=>d.a.oyuncuId===o.id&&(/^(ceza|uyari)$/.test(d.a.tur)||/^Şikâyet kararı/.test(d.a.islem))),false)+dg('Ceza ver ya da kaldır','',()=>git('islem',{id:o.id}))},
 Destek(o,p,x){return x.des.length?'<div class="k duz">'+[...x.des].sort((a,b)=>(b.a.tarih||0)-(a.a.tarih||0)).map(d=>sat(k(konuAd(d.a.konu)),k(String(d.a.mesaj||'').slice(0,90)),{sag:`<span class="s kc2">${durumAd(d.a.durum)}</span>`,f:()=>git('mesaj',{id:d.id})})).join('')+'</div>':kart(not('Destek mesajı yok.'))},
 Defter(o){return defterL(D.defter.filter(d=>d.a.oyuncuId===o.id),true)}};

/* ---------- testler ---------- */
let testSira={},testCalis=false;const TS={biten:false,surum:''};
const testler=()=>Object.entries(D.test&&D.test.surumler||{}).map(([id,a])=>({id,a,m:Object.entries(a.maddeler||{}).map(([i,x])=>({id:i,a:x})).sort((x,y)=>(x.a.sira||0)-(y.a.sira||0))})).sort((a,b)=>(b.a.sira||0)-(a.a.sira||0));
const sayTest=t=>({n:t.m.length,t:t.m.filter(x=>x.a.durum==='tamam').length,s:t.m.filter(x=>x.a.durum==='sorun').length});
/* Önce ekranda değişir, sonra yalnız değişen alanlar gider. Gitmezse saklanır, bağlantı gelince yeniden denenir. */
function testYaz(alan,ek=[]){D.test=D.test||{};for(const[y,v]of Object.entries(alan)){testSira[y]=v;yolaKoy(D.test,y,v)}ciz();return testGonder(ek)}
async function testGonder(ek=[]){
 if(testCalis||!Object.keys(testSira).length)return;testCalis=true;const g={...testSira};
 try{await toplu([...ek,wAlan('panel/testler',g)]);for(const y in g)if(testSira[y]===g[y])delete testSira[y]}catch(x){if(acik)bildir(x.kod==='internet'?'Bağlantı yok. Gelince kendiliğinden kaydedilir.':x.message);testCalis=false;return}
 testCalis=false;if(Object.keys(testSira).length)testGonder()}
const testAlan=(s,m,durum,n)=>{const y='surumler/'+s+'/maddeler/'+m+'/';return{[y+'durum']:durum,[y+'not']:n,[y+'zaman']:damga(),[y+'kim']:'iPhone'}};
SAYFA.testler=()=>{
 if(!D.oyuncu)return ust('Testler')+yukleniyor();const hep=testler(),l=hep.filter(t=>!!t.a.bitti===TS.biten),t=l.find(x=>x.id===TS.surum)||l[0];
 const alt=`<div class="iki2">${dg(TS.biten?'Süren testler':'Biten testler','',()=>{TS.biten=!TS.biten;TS.surum='';ciz()})}${dg('Yeni liste','',()=>listeAc())}</div>`;
 if(!t)return ust('Testler',yenD())+kart(not(TS.biten?'Biten test listesi yok.':hep.length?'Süren test yok. Yeni güncelleme gelince "Yeni liste" ile aç.':'Test listesi henüz gelmedi. Bilgisayardaki yeni paneli bir kez aç, liste kendiliğinden gelir.'))+alt;
 const c=sayTest(t),gun=new Map();t.m.forEach(x=>{const g=x.a.gun||'';gun.has(g)?gun.get(g).push(x):gun.set(g,[x])});
 return`<header class="bas">${t.a.oyun==='MaxHero'?rsm('s_MaxHero','width="46" height="46" class="bs"'):''}<div style="flex:1;min-width:0"><h1 style="font-size:24px">${k(t.a.ad)}</h1><div class="s kc2">${c.n} testten ${c.t} tamam${c.s?', '+c.s+' sorun':''}</div></div>${yenD()}</header>`+(l.length>1?cips(l.map(x=>[x.id,x.a.ad]),t.id,v=>TS.surum=v,1):'')+bar(c.t,c.s,c.n)+
 [...gun].map(([g,m])=>`<div class="gu">${k(g)}</div><div class="k duz">`+m.map(x=>{const d=x.a.durum;return`<div class="tst"><button class="dai" aria-label="${k(x.a.ad)}: ${d==='tamam'?'tiki kaldır':'tik at'}" data-m="${x.id}" ${tik(()=>testYaz(testAlan(t.id,x.id,d==='tamam'?'bos':'tamam','')))}><i class="${d==='tamam'?'t':d==='sorun'?'x':''}">${d==='tamam'?TIKLI:d==='sorun'?UNLEM:''}</i></button><button ${tik(()=>maddeAc(t.id,x.id))} data-s="${x.id}"><div class="ad" style="font-weight:500;line-height:1.25">${k(x.a.ad)}</div><div class="s kc2" style="margin-top:2px">${k(x.a.soru)}</div>${d==='sorun'?`<div class="kz kc2" style="margin-top:5px">${k(x.a.not||'Sorun var')}${x.a.resim?', ekran resmi var':''}</div>`:''}</button></div>`}).join('')+'</div>').join('')+
 dg('Madde ekle','ana',()=>maddeEkle(t))+(TS.biten||c.n&&c.t===c.n?dg(TS.biten?'Listeyi yeniden aç':'Testi bitir','',()=>{const b=!TS.biten;TS.biten=false;TS.surum='';testYaz({['surumler/'+t.id+'/bitti']:b})}):'')+alt};
function maddeAc(s,id){
 const m=D.test.surumler[s].maddeler[id],f={sorun:m.durum==='sorun',not:m.not||'',resim:'',eski:m.resim||'',goster:''};
 if(f.eski)al('panel/'+f.eski).then(b=>{if(b&&tabaka){f.goster=b.a.veri;ciz()}}).catch(()=>{});
 ac(()=>`<h1>${k(m.ad)}</h1><p class="s" style="margin:6px 0 18px;font-size:15px">${k(m.soru)}</p><div class="iki2"><button class="dg${f.sorun?'':' ana'}" style="margin:0" ${tik(()=>{f.sorun=false;ciz()})}>Çalışıyor</button><button class="dg${f.sorun?' kr':''}" style="margin:0" ${tik(()=>{f.sorun=true;ciz()})}>Sorun var</button></div>`+
  (f.sorun?`<label for="ne">Ne oldu?</label><textarea id="ne" class="gi" placeholder="Kısaca yaz" ${yazinca(v=>f.not=v)}>${k(f.not)}</textarea><div style="display:flex;gap:12px;align-items:center;margin-top:14px">${f.resim||f.goster?`<img src="${f.resim||f.goster}" style="max-width:138px;max-height:110px;border-radius:10px" alt="Ekran resmi">`:''}<label class="dg kc" style="margin:0">${f.resim||f.eski?'Resmi değiştir':'Ekran resmi ekle'}<input type="file" accept="image/*" hidden ${dosyaSec(async d=>{try{f.resim=await resimKucult(d);ciz()}catch{bildir('Bu resim açılamadı.')}})}></label></div>`:'')+
  dg('Kaydet','ana',()=>{
   if(f.sorun&&!f.not.trim()){bildir('Ne olduğunu kısaca yaz.');return}const alan=testAlan(s,id,f.sorun?'sorun':'tamam',f.sorun?f.not.trim():''),ek=[];
   if(f.resim&&f.sorun){const r='testresim_'+yeniId(12);ek.push(wYeni('panel/'+r,{veri:f.resim,zaman:damga(),madde:id}));alan['surumler/'+s+'/maddeler/'+id+'/resim']=r;if(f.eski)ek.push(wSil('panel/'+f.eski))}
   tabaka=null;testYaz(alan,ek)})+dg('Maddeyi sil','',()=>ac(()=>`<h1>Madde silinsin mi?</h1><p class="s" style="margin-top:8px">${k(m.ad)}. Bilgisayardaki listeden de silinir.</p>`+dg('Sil','kr',()=>{tabaka=null;testYaz({['surumler/'+s+'/maddeler/'+id]:SIL},f.eski?[wSil('panel/'+f.eski)]:[])})+dg('Vazgeç','',()=>{tabaka=null;ciz()})))+(m.zaman?not('Son değişiklik: '+m.kim+', '+m.zaman.slice(0,16)):''))}
function maddeEkle(t){
 const gl=[...new Set(t.m.map(x=>x.a.gun))].filter(Boolean),g=gl.length?gl:['1. gün','2. gün','3. gün'],f={ad:'',soru:'',gun:g[0]};
 ac(()=>'<h1>Yeni madde</h1><label>Kısa adı</label>'+girdi(f.ad,v=>f.ad=v,'maxlength="60" id="ma"')+'<label>Neye bakılacak?</label>'+alanM(f.soru,v=>f.soru=v)+'<label>Hangi gün</label>'+cips(g,f.gun,v=>f.gun=v)+dg('Ekle','ana',()=>{if(!f.ad.trim()){bildir('Maddenin kısa adını yaz.');return}tabaka=null;const id='t'+Date.now();testYaz({['surumler/'+t.id+'/maddeler/'+id]:{gun:f.gun,sira:Math.max(0,...t.m.map(x=>x.a.sira||0))+1,ad:f.ad.trim(),soru:f.soru.trim(),durum:'bos',not:'',zaman:'',kim:'',resim:''}})}))}
function listeAc(){let ad='';ac(()=>'<h1>Yeni test listesi</h1><label>Oyunun adı ve sürümü</label>'+girdi(ad,v=>ad=v,'placeholder="Örneğin Max Hero 1.0.6"')+dg('Listeyi aç','ana',()=>{const id='v'+ad.toLowerCase().replace(/[^a-z0-9.]/g,'').replace(/\./g,'_');if(id.length<4){bildir('Oyunun adını ve sürümünü yaz.');return}if((D.test&&D.test.surumler||{})[id]){bildir('Bu liste zaten var.');return}tabaka=null;TS.biten=false;TS.surum=id;testYaz({['surumler/'+id]:{ad:ad.trim(),oyun:/max ?hero/i.test(ad)?'MaxHero':'',sira:+(gunNo(new Date()).replace(/-/g,'')+saatDk(new Date()).replace(':','')),bitti:false,maddeler:{}}})}))}
async function resimKucult(d){
 const u=URL.createObjectURL(d);try{const i=new Image();i.src=u;await i.decode();let b=1280,q=.75;for(;;){const o=Math.min(1,b/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*o);c.height=Math.round(i.height*o);c.getContext('2d').drawImage(i,0,0,c.width,c.height);const v=c.toDataURL('image/jpeg',q);if(v.length<850000)return v;b*=.8;q-=.05}}finally{URL.revokeObjectURL(u)}}

/* ---------- ana sayfa ---------- */
const APL=s=>!s?'':s==='READY_FOR_SALE'||s==='READY_FOR_DISTRIBUTION'?'Yayında':s.includes('REJECTED')&&s!=='DEVELOPER_REJECTED'||s==='INVALID_BINARY'?'Geri çevrildi':['WAITING_FOR_REVIEW','IN_REVIEW','PENDING_APPLE_RELEASE','PROCESSING_FOR_APP_STORE'].includes(s)?'İncelemede':s==='PENDING_DEVELOPER_RELEASE'?'Onaylandı':s==='PREPARE_FOR_SUBMISSION'||s==='DEVELOPER_REJECTED'?'Gönderilmedi':'';
const kisaDurum=o=>APL(D.magaza.durum[o.appleId])||o.kisa||o.durum||'';
const oyunBul=a=>D.oyunlar.find(o=>o.klasor===a);
const BSIRA=['TamgaMahjong','Lumifox','Millrow','BoneZoom','Frozoo','MinikCanavar'];
const basitler=()=>D.oyunlar.filter(o=>o.klasor!=='MaxHero'&&o.klasor!=='Ravora').sort((a,b)=>(BSIRA.indexOf(a.klasor)+99)%99-(BSIRA.indexOf(b.klasor)+99)%99);
const drenk=d=>d==='Geri çevrildi'?'kz':d==='Yayında'?'ye':d==='İncelemede'?'o':'s';
const simge=(o,b)=>o.klasor==='Ravora'?rsm('ravora',`width="${b}" height="${b}" class="bs"`):rsm('s_'+o.klasor,`width="${b}" height="${b}" class="bs"`);
const mhSay=()=>[sayi(D.oyuncu.filter(oyunda).length),sayi(D.oyuncu.filter(o=>bugunMu(o.son)).length),sayi(D.oyuncu.filter(o=>bugunMu(o.katildi)).length)];
SAYFA.ana=()=>{
 if(!D.oyuncu)return ust('Ana sayfa')+yukleniyor();
 const yn=D.destek.filter(destekYeni),st=yn.filter(d=>siteden(d.a)).length,sup=supheliler().length,b=basitler(),gr=b.filter(o=>kisaDurum(o)==='Geri çevrildi'),s=mhSay(),t=testler().find(x=>!x.a.bitti),c=t&&sayTest(t),yv=K()?K().hediye.yayin:'';
 const uy=(n,ad,alt,f)=>sat(ad,k(alt),{sol:`<b style="font-size:24px;min-width:30px" class="${n?'o':'gri'}">${n}</b>`,f});
 return ust('Ana sayfa',yenD())+`<div class="s kc2" style="margin:-12px 0 14px">${new Date().toLocaleDateString(TR,{day:'numeric',month:'long',weekday:'long'})}${okumaHata?', <span class="kz">sunucu okunamadı</span>':sonOkuma?', '+(Date.now()-sonOkuma<6e4?'şimdi yenilendi':'son yenileme '+saatDk(sonOkuma)):''}</div>`+
 `<button class="k" ${tik(()=>git('maxhero'))}><div style="display:flex;align-items:center;gap:12px">${rsm('s_MaxHero','width="46" height="46" class="bs"')}<div style="flex:1"><div class="b" style="font-size:18px">Max Hero</div><div class="ye kc2">Yayında${yv?', '+k(yv):''}</div></div>${OK()}</div><div class="say"><div><b class="ye">${s[0]}</b><span>Şu an oynayan</span></div><div><b>${s[1]}</b><span>Bugün oynayan</span></div><div><b>${s[2]}</b><span>Bugün gelen</span></div></div></button>`+
 (t?`<button class="k" ${tik(()=>kok('testler'))}><div style="display:flex;align-items:center;margin-bottom:12px"><div style="flex:1"><div class="b" style="font-size:17px">${k(t.a.ad)} testleri</div><div class="s kc2" style="margin-top:2px">${c.t} tamam, ${c.s?`<span class="kz">${c.s} sorun</span>, `:''}${c.n-c.t-c.s} bekliyor</div></div>${OK()}</div>${bar(c.t,c.s,c.n)}</button>`:'')+
 '<div class="k duz">'+uy(yn.length,'Cevap bekleyen destek',!yn.length?'Hepsi cevaplı':[yn.length-st?yn.length-st+' Max Hero':'',st?st+' siteden':''].filter(Boolean).join(', '),()=>{DS.durum='Yeni';kok('destek')})+uy(sup,'Şüpheli oyuncu',sup?'Max Hero':'Şüpheli yok',()=>git('ceza'))+uy(gr.length,'Apple\'dan geri dönen oyun',gr.length?gr.map(o=>o.ad).join(', '):'Geri dönen yok',()=>gr.length?git('oyun',{o:gr[0].klasor}):git('oyunlar'))+'</div>'+
 '<div class="hz">'+[['hed','Hediye',()=>gonderAc({})],['kod','Kod',()=>git('kod')],['duy','Duyuru',()=>git('duyuru')],['ceza','Ceza',()=>git('ceza')],['ist','İstatistik',()=>git('istat')],['def','Defter',()=>git('defter')],['rav','Ravora',()=>git('ravora')],['ay','Ayarlar',()=>git('ayar')]].map(([i,a,f])=>`<button ${tik(f)}>${ik(i)}${a}</button>`).join('')+'</div>'+
 '<h2>Basit oyunlar</h2>'+(b.length?'<div class="k duz">'+b.map(o=>{const d=kisaDurum(o);return sat(k(o.ad),`<span class="${drenk(d)}">${k(d)}</span>`,{sol:simge(o,42),f:()=>git('oyun',{o:o.klasor})})}).join('')+'</div>':kart(not('Oyun bilgisi henüz gelmedi. Bilgisayardaki yeni paneli bir kez aç.')))+dg('Bütün oyunlar ve notlarım','',()=>git('oyunlar'))};
SAYFA.maxhero=()=>{
 const s=mhSay(),o=oyunBul('MaxHero')||{},g=istGun(),v=[6,5,4,3,2,1].map(i=>g[gunNo(gunEk(new Date(),-i))]||0);v.push(D.oyuncu.filter(x=>bugunMu(x.son)).length);const yn=D.destek.filter(d=>destekYeni(d)&&!siteden(d.a)).length,sup=supheliler().length;
 return ust('Max Hero',yenD())+`<div class="afs">${rsm('kahraman_yatay')}<div><b style="font-size:20px">${k(o.magaza||'App Store\'da yayında')}</b><span class="s">Sürüm ${k(K()?K().hediye.yayin:'')}</span></div></div>`+kp([['Şu an oynayan',s[0],'ye'],['Bugün oynayan',s[1]],['Bugün gelen',s[2]],['Toplam oyuncu',sayi(D.oyuncu.length)]])+kart('<h2>Son 7 gün, oynayan kişi</h2>'+cubuk(v,gunAdlari()))+
 '<div class="k duz">'+sat('Hediye gönder','Bir oyuncuya, gruba ya da herkese',{sol:ik('hed',24,'#ff9a5c'),f:()=>gonderAc({})})+sat('Duyuru ve etkinlik','Oyunun içinde görünür',{sol:ik('duy',24,'#ff9a5c'),f:()=>git('duyuru')})+sat('Hediye kodu','Oyuncu oyunda yazar',{sol:ik('kod',24,'#ff9a5c'),f:()=>git('kod')})+sat('İstatistik','Kim, ne kadar, nerede bıraktı',{sol:ik('ist',24,'#ff9a5c'),f:()=>git('istat')})+'</div>'+
 '<h2>Bekleyenler</h2><div class="k duz">'+sat('Cevap bekleyen destek','',{sag:`<b class="${yn?'o':'s'}">${yn}</b>`,f:()=>{DS.durum='Yeni';kok('destek')}})+sat('Şüpheli oyuncu','',{sag:`<b class="${sup?'o':'s'}">${sup}</b>`,f:()=>git('ceza')})+sat('Notlarım ve mağaza','',{f:()=>git('oyun',{o:'MaxHero'})})+'</div>'};
