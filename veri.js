/* Oturum ve sunucu. Oyuncu verisi yalnız bellekte durur, telefona yazılmaz.
   Asıl koruma sunucudaki kuraldadır (Firebase kuralı): sahibin hesabı ve şifreyle giriş yoksa sunucu hiçbir şey vermez. */
'use strict';
let jeton='',jetonBitis=0,yenileme='',acik=false,oturum=0;
const D={};                                    // sunucudan okunanlar
/* Telefonda en çok iki şey durur: "Beni tanı" kapatıldıysa bu bilgi, açıksa Firebase'in oturum yenileme anahtarı. Kimlik ve şifre ASLA saklanmaz. */
const TANI='s44_tani',YEN='s44_oturum';
const taniAcik=()=>{try{return localStorage.getItem(TANI)!=='0'}catch{return false}};
const oturumSakla=()=>{try{if(taniAcik()&&yenileme)localStorage.setItem(YEN,yenileme);else localStorage.removeItem(YEN)}catch{}};
const taniKoy=v=>{try{if(v)localStorage.removeItem(TANI);else{localStorage.setItem(TANI,'0');localStorage.removeItem(YEN)}}catch{return false}if(acik)oturumSakla();return true};
class Hata extends Error{constructor(y,kod){super(y);this.kod=kod}}
const YANLIS='E-posta ya da şifre yanlış.';

/* ---------- giriş ---------- */
async function getir(url,ayar){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
 try{return await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal,...ayar})}
 catch{throw new Hata('Bağlantı kurulamadı. İnternetini kontrol et.','internet')}finally{clearTimeout(t)}}
async function girisYap(kimlik,sifre){
 kimlik=kimlik.trim().toLowerCase();
 const posta=/^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/.test(kimlik);
 if(!(posta||/^[a-z0-9]{4,16}$/.test(kimlik))||!sifre)throw new Hata(YANLIS,'yanlis');
 const r=await getir(S44.giris+'?key='+S44.anahtar,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:posta?kimlik:kimlik+'@s44games.invalid',password:sifre,returnSecureToken:true})});
 const c=await r.json().catch(()=>({}));
 if(!r.ok){if(/TOO_MANY/.test(c.error&&c.error.message||''))throw new Hata('Çok fazla deneme oldu. Biraz sonra yeniden dene.','cok');if(r.status>=500)throw new Hata('Sunucu cevap vermedi, yeniden dene.','sunucu');throw new Hata(YANLIS,'yanlis')}
 jeton=c.idToken;yenileme=c.refreshToken;jetonBitis=Date.now()+Number(c.expiresIn||3600)*1000;
 await sahipMi()}
/* Kapı: yalnız sahibin okuyabildiği belge okunabiliyorsa panel açılır. Başka oyuncunun doğru şifresi de "yanlış" sayılır. */
async function sahipMi(){
 try{await istek('GET','/panel/ayar')}
 catch(x){jeton='';yenileme='';if(x.kod==='yetki'||x.kod==='oturum')throw new Hata(YANLIS,'yanlis');throw x}
 acik=true;oturum++;oturumSakla()}
const sakliOturum=()=>{try{return taniAcik()&&localStorage.getItem(YEN)||''}catch{return''}};
async function oturumAc(){                     // "Beni tanı" açıksa
 const y=sakliOturum();if(!y)return false;
 yenileme=y;await jetonYenile();await sahipMi();return true}
let yenileniyor=null;
function jetonYenile(){
 return yenileniyor=yenileniyor||(async()=>{
  if(!yenileme)throw new Hata('Oturumun kapandı. Yeniden gir.','oturum');const no=oturum;
  const r=await getir(S44.jeton+'?key='+S44.anahtar,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(yenileme)});
  if(!r.ok){if(r.status>=500||r.status===429)throw new Hata('Sunucu cevap vermedi.','sunucu');throw new Hata('Oturumun kapandı. Yeniden gir.','oturum')}
  const c=await r.json();if(no!==oturum)throw new Hata('Oturum değişti.','oturum');   // bu arada çıkış yapıldıysa yeni oturum anahtarı atılır
  jeton=c.id_token;yenileme=c.refresh_token||yenileme;jetonBitis=Date.now()+Number(c.expires_in||3600)*1000;
  if(acik)oturumSakla();
 })().finally(()=>yenileniyor=null)}
/* Çıkış ya da kilit: bellekteki ve telefondaki her şey silinir. */
function kilitle(yazi){
 jeton=yenileme='';jetonBitis=0;acik=false;oturum++;for(const k in D)delete D[k];
 const t=taniAcik();try{localStorage.clear();sessionStorage.clear();if(!t)localStorage.setItem(TANI,'0')}catch{}
 if(window.caches)caches.keys().then(l=>l.forEach(k=>caches.delete(k))).catch(()=>{});
 girisCiz(yazi||'')}

/* ---------- sunucu ---------- */
async function istek(yontem,yol,govde,yinele){
 const no=oturum;if(!jeton)throw new Hata('Oturumun kapandı. Yeniden gir.','oturum');
 if(Date.now()>jetonBitis-60000)try{await jetonYenile()}catch(x){if(x.kod==='oturum'&&acik)kilitle(x.message);throw x}
 const r=await getir(S44.sunucu+S44.kok+yol,{method:yontem,headers:{Authorization:'Bearer '+jeton,...(govde?{'Content-Type':'application/json'}:{})},body:govde?JSON.stringify(govde):undefined});
 if(no!==oturum)throw new Hata('Oturum değişti.','oturum');
 if(r.status===401){if(!yinele){try{await jetonYenile()}catch(x){if(acik)kilitle('Oturumun kapandı. Yeniden gir.');throw x}return istek(yontem,yol,govde,true)}if(acik)kilitle('Oturumun kapandı. Yeniden gir.');throw new Hata('Oturumun kapandı.','oturum')}
 if(r.status===404)return null;
 const c=await r.json().catch(()=>null);
 if(no!==oturum)throw new Hata('Oturum değişti.','oturum');   // bu arada çıkış yapıldıysa gelen veri atılır
 if(r.status===403&&acik&&yol.startsWith('/panel/')){kilitle('Oturumun kapandı. Yeniden gir.');throw new Hata('Oturumun kapandı.','oturum')}   // hesap artık sahip değil
 if(r.status===403)throw new Hata('Sunucu buna izin vermedi.','yetki');
 if(!r.ok){const m=c&&c.error&&c.error.status||'';throw new Hata(m==='ALREADY_EXISTS'?'Bu zaten var.':m==='FAILED_PRECONDITION'||m==='ABORTED'?'Bu arada değişmiş. Yenileyip yeniden dene.':r.status===429?'Sunucunun günlük okuma hakkı doldu. Kışın saat 11.00, yazın 10.00 gibi yenilenir.':'Sunucu hatası ('+r.status+').',m||'sunucu')}
 return c}

/* Firestore değerleri: Windows panelindeki Firestore.cs ile aynı biçim */
const SIL=Symbol('sil');
function kodla(v){
 if(v===null||v===undefined)return{nullValue:null};
 if(typeof v==='string')return{stringValue:v};
 if(typeof v==='boolean')return{booleanValue:v};
 if(typeof v==='number')return Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v};
 if(v instanceof Date)return{timestampValue:v.toISOString().slice(0,19)+'Z'};
 if(Array.isArray(v))return{arrayValue:{values:v.map(kodla)}};
 return{mapValue:{fields:alanKodla(v)}}}
const alanKodla=a=>Object.fromEntries(Object.entries(a).map(([k,v])=>[k,kodla(v)]));
function coz(v){
 if('stringValue'in v)return v.stringValue;if('integerValue'in v)return Number(v.integerValue);if('doubleValue'in v)return Number(v.doubleValue);if('booleanValue'in v)return v.booleanValue;
 if('timestampValue'in v)return new Date(v.timestampValue);if(v.arrayValue)return(v.arrayValue.values||[]).map(coz);if(v.mapValue)return alanCoz(v.mapValue.fields);return null}
const alanCoz=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,coz(v)]));
const belgeYap=d=>({id:d.name.split('/').pop(),a:alanCoz(d.fields),olusma:new Date(d.createTime||0),surum:d.updateTime});
const yolKod=y=>'/'+y.split('/').map(encodeURIComponent).join('/');
const al=async y=>{const d=await istek('GET',yolKod(y));return d?belgeYap(d):null};
async function listele(kol){const l=[];let s='';for(let i=0;i<200;i++){const c=await istek('GET',yolKod(kol)+'?pageSize=300'+(s?'&pageToken='+encodeURIComponent(s):''));if(!c)break;(c.documents||[]).forEach(d=>l.push(belgeYap(d)));s=c.nextPageToken;if(!s)break}return l}
async function sorgu(ust,kol,{nerede,sirala,kac}={}){
 const q={from:[{collectionId:kol}]};if(nerede)q.where={fieldFilter:{field:{fieldPath:nerede[0]},op:nerede[1],value:kodla(nerede[2])}};if(sirala)q.orderBy=[{field:{fieldPath:sirala},direction:'DESCENDING'}];if(kac)q.limit=kac;
 return(await istek('POST',(ust?yolKod(ust):'')+':runQuery',{structuredQuery:q})||[]).filter(x=>x.document).map(x=>belgeYap(x.document))}

/* Yazmalar tek pakettir: mektup, destek cevabı ve defter satırı birlikte gider ya da hiçbiri gitmez. */
const adYol=y=>S44.kok+'/'+y;
const alanAdi=p=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(p)?p:'`'+p.replace(/\\/g,'\\\\').replace(/`/g,'\\`')+'`';
/* yalnız verilen alan yolları ("surumler/v1_0_5/maddeler/m03/durum"); SIL olan kaldırılır.
   surum: true ise belge durmalı, yazıysa belge o andan beri değişmemiş olmalı */
function wAlan(belge,yollar,surum){
 const kok={};for(const[y,v]of Object.entries(yollar)){if(v===SIL)continue;const p=y.split('/');let a=kok;for(let i=0;i<p.length-1;i++)a=a[p[i]]=a[p[i]]||{};a[p[p.length-1]]=v}
 return{update:{name:adYol(belge),fields:alanKodla(kok)},updateMask:{fieldPaths:Object.keys(yollar).map(y=>y.split('/').map(alanAdi).join('.'))},...(surum===true?{currentDocument:{exists:true}}:surum?{currentDocument:{updateTime:surum}}:{})}}
const wYeni=(belge,alan)=>({update:{name:adYol(belge),fields:alanKodla(alan)},currentDocument:{exists:false}});
const wYaz=(belge,alan)=>({update:{name:adYol(belge),fields:alanKodla(alan)}});
const wSil=belge=>({delete:adYol(belge)});
const HARF='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const yeniId=(n=20)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>HARF[b%62]).join('');
// Yazmalar sırayla gider: art arda iki dokunuşta eski değer sonradan varıp yeniyi ezemez. yazNo, okuma sürerken yazıldı mı diye bakmak içindir.
let yazSira=Promise.resolve(),yazNo=0;
async function toplu(yazilar){
 if(!acik)throw new Hata('Oturumun kapandı.','oturum');const no=oturum;yazNo++;
 const p=yazSira.then(async()=>{try{if(no!==oturum)throw new Hata('Oturumun kapandı.','oturum');await istek('POST',':commit',{writes:yazilar})}finally{yazNo++}});
 yazSira=p.catch(()=>{});await p}
