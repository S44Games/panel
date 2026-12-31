/* Hediyeler. TEK seçici: Hediye, Kod ve Destek cevabı bunu kullanır.
   Türler, sınırlar, adlar ve sürümler Windows panelinin gönderdiği katalogdan (panel/hediye) gelir; burada ikinci bir liste yoktur. */
'use strict';
const K=()=>D.katalog;
const say=(d,a)=>{const v=d?d[a]:undefined;return v===undefined||v===null||v===''||isNaN(v)?-1:Number(v)};
const yz=(d,a)=>d&&d[a]!==undefined&&d[a]!==null?String(d[a]):'';
const srm=s=>{const p=String(s||'').trim().split('.').map(Number);return p.length<2||p.some(isNaN)?[0,0,0,0]:[0,1,2,3].map(i=>p[i]||0)};
const srmFark=(a,b)=>{a=srm(a);b=srm(b);for(let i=0;i<4;i++)if(a[i]!==b[i])return a[i]-b[i];return 0};
const od=(tur,miktar,ek)=>({tur,miktar,...ek});
const pasMi=d=>d.tur==='paket'&&yz(d,'paket').startsWith('altinyol');
const kisiTur=t=>t==='kostum'||t==='kahraman';
const gorunusTur=t=>K().gorunusler.some(g=>g[0]===t);
const kad=d=>Math.max(0,Math.min(5,say(d,'kademe')));
const ekL=a=>K().ek[a]||[];
const rastgeleMi=d=>d.tur==='esya'&&(say(d,'esyaTur')<0||say(d,'takim')===0);
const odulSinir=d=>pasMi(d)?K().sinir.pas:K().sinir[d.tur]||1;
function ekBul(d){
 if(d.tur==='parca')return ekL('parcalar').find(x=>x.kahraman===say(d,'kahraman'));
 if(d.tur==='madalya')return ekL('madalyalar').find(x=>x.no===say(d,'no'));
 if(d.tur==='gorunusseti')return ekL('setler').find(x=>x.no===say(d,'no'));
 if(d.tur==='paket')return[...ekL('paketler'),...ekL('pas')].find(x=>x.paket===d.paket)}
const kisiBul=d=>d.tur==='kostum'?K().hediye.kostumler.find(x=>x.kahraman===say(d,'kahraman')&&x.no===say(d,'no')):K().hediye.kahramanlar.find(x=>x.kahraman===say(d,'kahraman'));
const turBul=(tur,takim)=>K().esyaTurleri.find(x=>x.tur===tur&&(x.setli||x.takim===takim))||K().esyaTurleri.find(x=>x.tur===tur);
function esyaDosya(tur,takim,kademe=-1){
 const t=turBul(tur,takim);if(!t)return'T_Esya_Kask';const oz=a=>{if(kademe>=4){const e=a+(kademe>=5?'_Kadim':'_Efsanevi');if(K().ozelResim.includes(e))return e}return a};
 return t.setli?oz('T_Esya_'+K().setDosya[takim>=1&&takim<=K().setDosya.length?takim-1:0]+'_'+t.dosya):oz(t.dosya)}
function esyaAdi(tur,takim){const t=turBul(tur,takim);if(!t)return'Eşya';return t.setli&&takim>=1&&takim<=K().setAd.length?K().setAd[takim-1]+' '+K().iyelik[t.tur]:t.ad}
const gorunusAd=doku=>K().ek.adlar[doku]||yz(K().hediye.gorunusler.find(y=>y.doku===doku),'ad');
function odulAd(d){
 const t=d.tur,k=kad(d),s=', '+K().kademeAd[k]+', '+say(d,'seviye')+'. seviye';
 if(rastgeleMi(d)){const e=K().esyaTurleri.find(x=>x.tur===say(d,'esyaTur'));return'Rastgele '+(e?e.ad.toLocaleLowerCase('tr'):'eşya')+s}
 if(t==='esya')return esyaAdi(say(d,'esyaTur'),say(d,'takim'))+s;
 if(t==='parsomen')return(K().parsomenAd[say(d,'esyaTur')]||'')+' Parşömeni';
 if(kisiTur(t)){const x=kisiBul(d);return!x?t:t==='kostum'?x.kisi+' · '+x.ad+' kostümü':x.ad+' (kahraman)'}
 const b=ekBul(d);
 if(t==='parca')return(b?b.ad:'Kahraman')+' parçası';if(t==='madalya')return'Madalya: '+(b?b.ad:say(d,'no'));if(t==='gorunusseti')return'Görünüş seti: '+(b?b.ad:say(d,'no'));if(t==='aylikkart')return'Aylık kart (gün)';
 if(t==='paket')return(pasMi(d)?'Max Pass ':'Paket: ')+(b?b.ad:d.paket)+(pasMi(d)?', '+say(d,'sezon')+'. sezon':'');
 const g=K().gorunusler.find(x=>x[0]===t);if(g){const a=gorunusAd(yz(d,'doku'));return g[1]+': '+(a||(yz(d,'doku').length>g[2].length?d.doku.slice(g[2].length):say(d,'no')))}
 return{maxpoint:'MaxPoint',altin:'Altın',demir:'Reçine',sandik:say(d,'sandikTur')===1?'Destansı Sandık':'Gezgin Sandık'}[t]||t}
function odulSurum(x){
 const t=x.tur,H=K().hediye;
 if(kisiTur(t)){const k=kisiBul(x);return!k||!yz(k,'surum')?H.yayin:k.surum}
 if(rastgeleMi(x)||t==='aylikkart')return K().ilkSurum;
 if(['parca','madalya','gorunusseti','paket'].includes(t)){const b=ekBul(x);return!b||!yz(b,'surum')?K().ilkSurum:b.surum}
 if(t==='esya'){const s=say(x,'takim');return s>=1&&s<=K().setSurum.length&&s<11?K().setSurum[s-1]:''}
 const g=yz(x,'doku')?H.gorunusler.find(y=>y.doku===x.doku):null;return g?yz(g,'surum'):''}
const yenilikte=d=>{const s=odulSurum(d);return s!==''&&srmFark(K().hediye.yayin,s)<=0};
const gerekSurum=l=>l.reduce((en,x)=>{const s=odulSurum(x);return s&&(!en||srmFark(s,en)>0)?s:en},'');
const guncelMi=(o,gerek)=>srmFark(o.surum,gerek)>0;
const odulYazi=l=>l.map(x=>sayi(Math.max(0,say(x,'miktar')))+' '+odulAd(x)).join(' + ');
const odulRenk=d=>d.tur==='esya'?K().kademeRenk[kad(d)]:d.tur==='sandik'&&say(d,'sandikTur')===1?'#C084FC':'';
const ayniOdul=(a,b)=>K().kimlikler.every(k=>yz(a,k)===yz(b,k));
const grubu=d=>d.tur==='sandik'?'sandik'+Math.max(0,say(d,'sandikTur')):gorunusTur(d.tur)?'gorunus':pasMi(d)?'pas':d.tur;
const giden=l=>l.filter(x=>say(x,'miktar')>0).map(x=>({...x}));

/* resimler: mağazadaki sürümün resimleri r/ klasöründe, ötekiler girişten sonra sunucudan */
const rsm=(ad,ek='')=>{const u=D.resim&&D.resim[ad]||PAK[ad];return'<img '+ek+' alt="" loading="lazy" src="'+(u||BOSRESIM)+'"'+(u?'':' data-pk="'+String(ad).replace(/[^\w-]/g,'')+'"')+'>'};
function odulKare(d,boy){
 const t=d.tur,b=`width:${boy}px;height:${boy}px`;
 if(t==='esya'){const r=K().kademeRenk[kad(d)];return`<span class="kare" style="${b};border-color:${r};background:${r}2a;color:${r};font-size:${boy*.55}px">${rastgeleMi(d)?'?':rsm(esyaDosya(say(d,'esyaTur'),say(d,'takim'),kad(d)))}</span>`}
 let f;if(t==='parsomen')f='T_Parsomen_'+K().parsomenDosya[say(d,'esyaTur')];else if(kisiTur(t))f=yz(kisiBul(d),'dosya');else if(gorunusTur(t))f=d.doku;else if(t==='demir')f='T_Urun_Demir';else if(t==='aylikkart')f='T_Urun_MP3';else if(t==='altin')f='m_altin';else if(t==='maxpoint')f='maxpoint';else if(t==='sandik')f=say(d,'sandikTur')===1?'sandik2':'sandik';else f=yz(ekBul(d),'dosya');
 return`<span class="res" style="${b}">${rsm(f)}</span>`}
const odulSar=l=>Array.isArray(l)&&l.length?'<div class="ods">'+l.map(d=>{const m=say(d,'miktar');return`<span title="${k(odulAd(d))}">${odulKare(d,28)}${odulSinir(d)===1||d.tur==='esya'&&m<=1?'':'<b>'+sayi(m)+'</b>'}</span>`}).join('')+'</div>':'';

/* ---------- mektubu 7 kutuya böl (oyun 1.0.4 bir mektupta fazlasını sığdıramıyor) ---------- */
function mektupBol(alan,l){
 const n=K().mektupKutu,kac=Math.max(1,Math.ceil(l.length/n));
 return Array.from({length:kac},(_,i)=>{const ek=kac>1?' '+(i+1)+'/'+kac:'',a={...alan,oduller:l.slice(i*n,i*n+n),olusturan:'S44',baslik:alan.baslik+ek};
  if(ek&&alan.ceviri)a.ceviri=Object.fromEntries(Object.entries(alan.ceviri).map(([d,c])=>[d,{...c,...(c.baslik?{baslik:c.baslik+ek}:{})}]));return a})}

/* ---------- seçici ---------- */
const SEC={kat:'',kip:'Tek tek',tur:1,set:1,kademe:3,seviye:1,adet:1,ss:1,sk:3,sv:75,parca:new Set([0,1,2,3,4,5,6]),silah:new Set(),rt:-1,rk:3,rs:1};
const hazirMi=k=>K().hazir[k];
function secKart(liste,o,dosya,ad,alt,kilit,genis){
 const v=liste.find(y=>ayniOdul(y,o)),gun=!kilit&&yenilikte(o);
 return`<button class="sk${v?' sec':''}${genis?' genis':''}"${kilit?' disabled':` ${tik(()=>{if(v)liste.splice(liste.indexOf(v),1);else liste.push({...o});ciz()})}`}>${rsm(dosya)}<span>${k(ad)}</span>${kilit?'<i>oyunda yok</i>':gun?`<i class="sa">${alt?k(alt)+', ':''}yeni sürümle</i>`:alt?`<i>${k(alt)}</i>`:''}</button>`}
function hediyeEkle(liste,x){const s=odulSinir(x);x.miktar=Math.min(s,x.miktar);const v=liste.find(y=>ayniOdul(y,x));if(v)v.miktar=Math.min(s,v.miktar+x.miktar);else liste.push(x);bildir('Kutuya eklendi.');ciz()}
const kalite=(sec,ver)=>'<div class="cips">'+K().kademeAd.map((a,i)=>`<button class="kal" style="border-color:${K().kademeRenk[i]};${sec===i?`background:${K().kademeRenk[i]};color:${i===4?'#170B04':'#fff'}`:`color:${K().kademeRenk[i]}`}" ${tik(()=>{ver(i);ciz()})}>${a}</button>`).join('')+'</div>';
const seviye=(ad,kademe)=>{const az=K().azami[kademe];SEC[ad]=Math.max(1,Math.min(az,SEC[ad]));return`<label>Seviye, <span style="color:${K().kademeRenk[kademe]}">${K().kademeAd[kademe]}</span> en çok ${az}</label><div class="sv"><input type="range" min="1" max="${az}" value="${SEC[ad]}" ${yazinca(v=>{SEC[ad]=+v;const e=document.getElementById('sv_'+ad);if(e)e.value=v})}><input id="sv_${ad}" class="kisa" inputmode="numeric" value="${SEC[ad]}" ${birakinca(v=>{SEC[ad]=Math.max(1,Math.min(az,parseInt(v)||1));ciz()})}><button class="dg kc" ${tik(()=>{SEC[ad]=az;ciz()})}>En yüksek</button></div>`};
const esyaOdul=(tur,kademe,takim,sv,adet)=>od('esya',adet,{esyaTur:tur,kademe,takim,seviye:sv});
function esyaSecici(liste){
 const E=K().esyaTurleri,cp=['Tek tek','Bütün set','Rastgele'];let h=cips(cp,SEC.kip,v=>SEC.kip=v);
 const kut=(d,ad,sec,f)=>`<button class="sk${sec?' sec':''}" ${tik(()=>{f();ciz()})}>${rsm(d)}<span>${k(ad)}</span></button>`;
 if(SEC.kip==='Tek tek'){
  const t=E[SEC.tur],tk=t.setli?SEC.set:t.takim;
  h+='<label>Ne olsun</label><div class="iz">'+E.map((e,i)=>kut(esyaDosya(e.tur,e.setli?SEC.set:e.takim,SEC.kademe),e.ad,i===SEC.tur,()=>SEC.tur=i)).join('')+'</div>';
  if(t.setli)h+='<label>Hangi set</label><div class="iz iki">'+K().setAd.map((a,i)=>kut(esyaDosya(t.tur,i+1,SEC.kademe),esyaAdi(t.tur,i+1),SEC.set===i+1,()=>SEC.set=i+1)).join('')+'</div>';else h+=not('Silahlarda set yok, tek çeşittir.');
  h+='<label>Kalite</label>'+kalite(SEC.kademe,v=>SEC.kademe=v)+seviye('seviye',SEC.kademe)+`<label>Adet</label><input class="kisa" inputmode="numeric" value="${SEC.adet}" ${yazinca(v=>SEC.adet=Math.max(1,Math.min(99,parseInt(v)||1)))}>`+
   `<div class="on">${odulKare(esyaOdul(t.tur,SEC.kademe,tk,SEC.seviye,1),64)}<div><b>${k(esyaAdi(t.tur,tk))}</b><span style="color:${K().kademeRenk[SEC.kademe]}">${K().kademeAd[SEC.kademe]}</span></div></div>`+dg('Kutuya ekle','ana',()=>hediyeEkle(liste,esyaOdul(t.tur,SEC.kademe,tk,SEC.seviye,SEC.adet)))}
 else if(SEC.kip==='Bütün set'){
  const g=SEC.ss||1,n=K().setAd.length,P=E.map((e,i)=>[e,i]),yedi=P.filter(x=>x[0].setli),sil=P.filter(x=>!x[0].setli),cev=(s,i)=>{s.has(i)?s.delete(i):s.add(i)};
  h+='<label>Set</label><div class="iz iki">'+K().setAd.map((a,i)=>kut(esyaDosya(1,i+1,SEC.sk),a+' Seti',SEC.ss===i+1,()=>SEC.ss=i+1)).join('')+`</div>`+cips(['Seçili set',n+' setin hepsi'],SEC.ss?'Seçili set':n+' setin hepsi',v=>SEC.ss=v==='Seçili set'?1:0)+
   '<label>Parçalar</label><div class="iz">'+yedi.map(([e,i])=>kut(esyaDosya(e.tur,g,SEC.sk),e.ad,SEC.parca.has(i),()=>cev(SEC.parca,i))).join('')+'</div><label>Silahlar</label><div class="iz">'+sil.map(([e,i])=>kut(esyaDosya(e.tur,e.takim,SEC.sk),e.ad,SEC.silah.has(i),()=>cev(SEC.silah,i))).join('')+'</div><label>Kalite</label>'+kalite(SEC.sk,v=>SEC.sk=v)+seviye('sv',SEC.sk);
  const setler=SEC.ss?[SEC.ss]:K().setAd.map((_,i)=>i+1),hepL=(st,pr,sl)=>[...st.flatMap(s=>yedi.filter(x=>pr(x[1])).map(([e])=>esyaOdul(e.tur,SEC.sk,s,SEC.sv,1))),...sil.filter(x=>sl(x[1])).map(([e])=>esyaOdul(e.tur,SEC.sk,e.takim,SEC.sv,1))];
  const top=hepL(setler,i=>SEC.parca.has(i),i=>SEC.silah.has(i)),az=hepL(K().setAd.map((_,i)=>i+1),()=>true,()=>true),kat=l=>{l.forEach(x=>{const v=liste.find(y=>ayniOdul(y,x));if(v)v.miktar=Math.min(odulSinir(x),v.miktar+1);else liste.push(x)});bildir(l.length+' eşya eklendi.');ciz()};
  h+=dg('Seçilenleri ekle ('+top.length+' eşya)','ana',()=>top.length?kat(top):bildir('Önce parça seç.'))+dg('Bütün setler ve silahlar ('+az.length+' eşya)','',()=>kat(az))}
 else h+='<label>Ne çıksın</label>'+cips(['Herhangi bir eşya',...E.filter(e=>e.setli).map(e=>e.ad)],SEC.rt<0?'Herhangi bir eşya':E.find(e=>e.setli&&e.tur===SEC.rt).ad,v=>{const e=E.find(x=>x.setli&&x.ad===v);SEC.rt=e?e.tur:-1})+'<label>Kalite</label>'+kalite(SEC.rk,v=>SEC.rk=v)+seviye('rs',SEC.rk)+dg('Rastgele eşya ekle','ana',()=>hediyeEkle(liste,od('esya',1,{esyaTur:SEC.rt,kademe:SEC.rk,takim:0,seviye:SEC.rs})))+not('Hangi eşyanın çıkacağını oyun seçer. Yeni sürümle çalışır.');
 return h}
/* bir türün seçenekleri: [başlık, [{o,dosya,ad,alt,kilit}], geniş] */
function secenekler(kat){
 const H=K().hediye,grupla=(l,f)=>{const m=new Map();l.forEach(x=>{const a=f(x);m.has(a)?m.get(a).push(x):m.set(a,[x])});return[...m]};
 if(kat==='kahraman')return[['',H.kahramanlar.map(x=>({o:od('kahraman',1,{kahraman:x.kahraman}),dosya:x.dosya,ad:x.ad}))]];
 if(kat==='kostum')return grupla(H.kostumler,x=>yz(x,'grup')||x.kisi).map(([a,l])=>[a,l.map(x=>({o:od('kostum',1,{kahraman:x.kahraman,no:x.no}),dosya:x.dosya,ad:x.kisi,alt:say(x,'lig')>0?x.lig+'. sezon lig ödülü':x.ad,kilit:!x.hazir}))]);
 if(kat==='gorunus')return K().gorunusler.map(g=>[g[1],H.gorunusler.filter(x=>x.tur===g[0]).map(x=>({o:od(g[0],1,{doku:x.doku,no:x.no}),dosya:x.doku,ad:gorunusAd(x.doku)})),g[0]==='kart']);
 if(kat==='parsomen')return[['',K().parsomenAd.map((a,i)=>({o:od('parsomen',50,{esyaTur:i}),dosya:'T_Parsomen_'+K().parsomenDosya[i],ad:a}))]];
 if(kat==='pas')return[['',ekL('pas').map(x=>({o:od('paket',1,{paket:x.paket,sezon:say(K().ek,'sezon')}),dosya:x.dosya,ad:x.ad,alt:x.alt})),true]];
 if(kat==='paket')return grupla(ekL('paketler'),x=>x.grup).map(([a,l])=>[a,l.map(x=>({o:od('paket',1,{paket:x.paket}),dosya:x.dosya,ad:x.ad}))]);
 if(kat==='parca')return[['',ekL('parcalar').map(x=>({o:od('parca',100,{kahraman:x.kahraman}),dosya:x.dosya,ad:x.ad}))]];
 if(kat==='madalya')return[['',ekL('madalyalar').map(x=>({o:od('madalya',1,{no:x.no}),dosya:x.dosya,ad:x.ad}))]];
 if(kat==='gorunusseti')return[['',ekL('setler').map(x=>({o:od('gorunusseti',1,{no:x.no}),dosya:x.dosya,ad:x.ad}))]];
 return[]}
const KATNOT={parca:'Bir kahramanı sıfırdan 5 yıldıza çıkarmak için 1.520 parça gerekir.',gorunusseti:'Çerçeve, isim kartı ve sancak birlikte gider.'};
function hediyeSecici(liste){
 if(!K())return kart(not('Hediye listesi henüz gelmedi. Bilgisayardaki paneli bir kez aç, liste kendiliğinden gelir.'));
 const T=K().turler;
 if(SEC.kat){
  const t=T.find(x=>x[0]===SEC.kat);let h=`<div class="kb"><button class="dg kc" ${tik(()=>{SEC.kat='';ciz()})}>Geri</button><b>${k(t[1])}</b></div>`;
  if(SEC.kat==='esya')h+=esyaSecici(liste);else h+=secenekler(SEC.kat).map(([a,l,g])=>(a?`<h3>${k(a)}</h3>`:'')+'<div class="iz'+(g||SEC.kat==='kahraman'||SEC.kat==='kostum'?' iki':'')+'">'+l.map(s=>secKart(liste,s.o,s.dosya,s.ad,s.alt,s.kilit,g)).join('')+'</div>').join('');
  if(KATNOT[SEC.kat])h+=not(KATNOT[SEC.kat]);if(SEC.kat==='pas'&&K().ek.sezonBitis)h+=not(K().ek.sezon+'. sezonun kartı. Oyuncu mektubu '+gunAy(new Date(K().ek.sezonBitis+'T12:00'))+' gününe kadar açmalı, sonra süresi geçer.');
  return h}
 const orn={pas:()=>od('paket',1,{paket:'altinyol'}),paket:()=>od('paket',1,{paket:'firsat'}),parca:()=>od('parca',1,{kahraman:0}),madalya:()=>od('madalya',1,{no:0}),gorunusseti:()=>od('gorunusseti',1,{no:0})},bil=K().ek.bilinmeyen||[];
 return'<div class="iz tur">'+T.map(([a,ad,res])=>{const h=hazirMi(a),n=liste.filter(y=>grubu(y)===a).length,yeni=yenilikte(h||(orn[a]?orn[a]():od('altin',1))),d=res.startsWith('y:')?(res.slice(2)==='altin'?'m_altin':res.slice(2)):res;
  return`<button class="sk${n?' sec':''}" data-tur="${a}" ${tik(()=>{if(!h){SEC.kat=a;yukari();ciz();return}const v=liste.find(y=>grubu(y)===a);if(v)liste.splice(liste.indexOf(v),1);else liste.push({...h});ciz()})}>${rsm(d)}<span${a==='sandik1'?' style="color:#C084FC"':''}>${k(ad)}</span>${n&&!h?`<i class="tr">${n} seçildi</i>`:yeni?'<i class="sa">yeni sürümle</i>':''}</button>`}).join('')+'</div>'+(bil.length?not('Oyuna yeni bir hediye türü eklenmiş: '+bil.join(', ')+'. Ortak Yönetim’e söyle, panele eklensin.'):'')}
/* seçilenler: resim, ad, adet, çıkar */
function gidenListe(liste){
 if(!liste.length)return not('Henüz bir şey seçmedin.');
 return liste.map(d=>{const s=odulSinir(d);return`<div class="gd">${odulKare(d,42)}<div><span style="color:${odulRenk(d)}">${k(odulAd(d))}</span>${yenilikte(d)?'<i class="sa">yeni sürümle</i>':''}</div>${s===1?'':`<input inputmode="numeric" aria-label="Adet" value="${sayi(d.miktar)}" ${yazinca(v=>d.miktar=Math.max(0,Math.min(s,parseInt(v.replace(/\D/g,''))||0)),true)}>`}<button class="ck" aria-label="Çıkar" ${tik(()=>{liste.splice(liste.indexOf(d),1);ciz()})}>${ik('kapat',18)}</button></div>`}).join('')}
