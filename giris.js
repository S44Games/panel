/* Açılış. Giriş yapılana kadar yalnız bu ekran çizilir: menü, sayı, ad ya da eski veri yoktur. */
'use strict';
let yanlisSay=0,bekleSon=0;
function girisCiz(yazi){
 document.body.className='kilitli';if(typeof sayfaSifirla==='function')sayfaSifirla();
 const u=document.getElementById('u');u.innerHTML='<form id="gf" class="giris" novalidate><img src="r/s44.webp" alt="S44" width="150"><label for="kid">E-postan</label><input id="kid" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="120" inputmode="email" enterkeyhint="next"><label for="sfr">Şifren</label><input id="sfr" name="password" type="password" autocomplete="current-password" enterkeyhint="go"><button type="button" id="gt" class="tani" role="switch"><span>Beni tanı</span><i class="anh"></i></button><p id="gh" class="kz" role="alert"></p><button class="dg ana" id="gd">Gir</button></form>';
 const h=document.getElementById('gh');h.textContent=yazi||'';
 const gt=document.getElementById('gt'),gk=()=>{const v=taniAcik();gt.setAttribute('aria-checked',v);gt.querySelector('i').className='anh'+(v?' on':'')};gk();gt.onclick=()=>{taniKoy(!taniAcik());gk()};
 document.getElementById('gf').onsubmit=async e=>{
  e.preventDefault();const d=document.getElementById('gd'),s=document.getElementById('sfr');if(d.disabled)return;
  if(Date.now()<bekleSon){h.textContent='Çok fazla yanlış deneme oldu. '+Math.ceil((bekleSon-Date.now())/1000)+' saniye bekle.';return}
  h.textContent='';d.disabled=true;d.textContent='Giriliyor…';
  try{await girisYap(document.getElementById('kid').value,s.value);yanlisSay=0;s.value='';baslat();return}
  catch(x){if(x.kod==='yanlis'&&++yanlisSay>=5){yanlisSay=0;bekleSon=Date.now()+30000}h.textContent=x.message;s.value=''}
  d.disabled=false;d.textContent='Gir'}}
/* Beni tanı açık ve oturum duruyorsa: şifre sorulmaz. Oturum doğrulanana kadar yalnız bu bekleme ekranı görünür. */
async function kendinAc(){
 document.body.className='kilitli';document.getElementById('u').innerHTML='<div class="giris"><img src="r/s44.webp" alt="S44" width="150"><p id="gh" class="s" role="status" style="text-align:center">Açılıyor…</p><button class="dg ana" id="gy" hidden>Yeniden dene</button><button class="dg" id="gc" hidden>Çıkış yap</button></div>';
 document.getElementById('gy').onclick=()=>kendinAc();document.getElementById('gc').onclick=()=>kilitle('');
 try{if(await oturumAc())baslat();else girisCiz('')}
 catch(x){if(x.kod!=='internet'&&x.kod!=='sunucu'){kilitle('Oturumun kapandı. Yeniden gir.');return}document.getElementById('gh').textContent=x.message;document.getElementById('gy').hidden=document.getElementById('gc').hidden=false}}
window.addEventListener('online',()=>{const g=document.getElementById('gy');if(g&&!g.hidden)kendinAc()});
/* Beni tanı kapalıyken: uygulama 5 dakikadan uzun arkada kalırsa yine e-posta ve şifre istenir. */
let gizlendi=0;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){gizlendi=Date.now();document.body.classList.add('perde');return}
 document.body.classList.remove('perde');if(!acik)return;
 if(!taniAcik()&&Date.now()-gizlendi>300000){kilitle('');return}
 yenile(true)});
window.addEventListener('pageshow',e=>{if(e.persisted&&!acik)girisCiz('')});
if(sakliOturum())kendinAc();else girisCiz('');
