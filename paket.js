/* Panelin bütün simgeleri tek dosyada (paket.bin): baştaki 4 bayt dizinin boyu, sonra dizin [ad,boy], sonra resimler. */
'use strict';
const PAK={},BOSRESIM='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const paketDoldur=()=>document.querySelectorAll('img[data-pk]').forEach(e=>{const u=PAK[e.dataset.pk];if(u){e.src=u;e.removeAttribute('data-pk')}});
async function paketAc(d){
 try{const r=await fetch('paket.bin');if(!r.ok)throw 0;const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true);let k=4+n;
  for(const[ad,boy]of JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))){PAK[ad]=URL.createObjectURL(new Blob([b.slice(k,k+boy)],{type:'image/webp'}));k+=boy}
  paketDoldur()}
 catch{setTimeout(()=>paketAc(Math.min(60000,d*2)),d)}}
paketAc(2000);
