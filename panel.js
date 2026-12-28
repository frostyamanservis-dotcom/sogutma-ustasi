// Giriş ekranı, müşteri paneli ve usta onayı
(()=>{
const WA='905536820911';
const PUB='MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEJH0l3cYF+77t9o59LJPlIp9DG3okjmtbz8h0EJGKFq1315xu5zd7yjwlou1vd3T3YJ7c+gNyoIxYffV9tcpY0g==',SALT='fZzcgeIPUnxaRlFf0lfRKg==',IV='2yV7KEcfKKezZKae',KASA='hwak+8/FI2qkE/o85gg+AHXw18mwkCyI4Xc1xWfVJcjyNZ7LwsV5V6nwQrN/xVwNeF2dtdQmuVrl0TrUx8vrxcd2n5EvZp+uixsWvroWtos2LktmKaWOMDFgy+DkdhzYxEEnBbSVh28Ir3Zqd3FjvYPtK2ppmXNm4fbRLbQ9rkmm01a3VngHpqGI88uYaYA5CGYiyXzWZHi7vA==';
const al=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
const koy=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const b64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const yaz=a=>btoa(String.fromCharCode(...new Uint8Array(a)));
const EC={name:'ECDSA',namedCurve:'P-256'},IMZA={name:'ECDSA',hash:'SHA-256'};
const veri=no=>new TextEncoder().encode('usta:'+no);
const wa=(metin,no=WA)=>location.href='https://wa.me/'+no+'?text='+encodeURIComponent(metin);
let cihazNo=al('usta-cihaz');
if(!cihazNo){cihazNo=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);koy('usta-cihaz',cihazNo)}

async function onayli(kod){
 try{
  const k=await crypto.subtle.importKey('spki',b64(PUB),EC,false,['verify']);
  return await crypto.subtle.verify(IMZA,k,b64(kod.replace(/\s/g,'')),veri(cihazNo));
 }catch(e){return false}
}
async function yoneticiAnahtari(sifre){
 const ham=await crypto.subtle.importKey('raw',new TextEncoder().encode(sifre.trim().toUpperCase()),'PBKDF2',false,['deriveKey']);
 const aes=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(SALT),iterations:310000,hash:'SHA-256'},ham,{name:'AES-GCM',length:256},false,['decrypt']);
 const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(IV)},aes,b64(KASA));
 return crypto.subtle.importKey('pkcs8',d,EC,false,['sign']);
}
const kodUret=async(anahtar,no)=>yaz(await crypto.subtle.sign(IMZA,anahtar,veri(no)));

const st=document.createElement('style');
st.textContent=`.b{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:10px;background:#0b4f7a;color:#fff;font-weight:700}
.b2{background:#e3eaf0;color:#0b4f7a}textarea{width:100%;padding:11px;font:inherit;font-size:16px;border:1px solid #b8c7d3;border-radius:8px}
details{margin-top:10px}summary{font-weight:700;padding:6px 0}header button{float:right;border:0;background:none;color:#fff;font-size:14px}`;
document.head.append(st);

const ana=document.querySelector('main'),nav=document.querySelector('nav'),bas=document.querySelector('header');
const ustaSayfa=[...ana.children];
const geri=document.createElement('button');geri.textContent='Çıkış';bas.append(geri);
const kutu=()=>{const d=document.createElement('div');ana.append(d);return d};
const giris=kutu(),musteri=kutu(),kilit=kutu(),yonetici=kutu();

giris.innerHTML=`<div class="card"><b>Hoş geldiniz</b><button class="b" data-g="musteri">Müşteriyim</button><button class="b b2" data-g="usta">Ustayım</button></div>`;

musteri.innerHTML=`<div class="card"><b>Servis çağır</b>
<label for="m-ad">Adınız</label><input id="m-ad">
<label for="m-adres">Adres</label><textarea id="m-adres" rows="2"></textarea>
<label for="m-cihaz">Cihaz</label><select id="m-cihaz"><option>Klima</option><option>Buzdolabı / derin dondurucu</option><option>Çamaşır / bulaşık makinesi</option><option>Reyon dolabı</option><option>Sanayi tipi dolap</option><option>Soğuk hava deposu</option><option>Diğer</option></select>
<label for="m-ariza">Sorun nedir?</label><textarea id="m-ariza" rows="3"></textarea>
<p class="err" id="m-hata"></p><button class="b" id="m-gonder">WhatsApp ile gönder</button></div>
<div class="card"><b>Soğuk oda teklifi iste</b>
<label for="t-olcu">Ölçü (en x boy x yükseklik, metre)</label><input id="t-olcu" placeholder="3 x 4 x 2,5">
<label for="t-urun">Saklanacak ürün</label><input id="t-urun">
<label for="t-adres">İl / ilçe</label><input id="t-adres">
<p class="err" id="t-hata"></p><button class="b" id="t-gonder">Teklif iste</button></div>
<div class="card"><b>Servis çağırmadan önce</b>
<details><summary>Dolap soğutmuyor</summary><p>Fiş ve sigortayı, sıcaklık ayarını kontrol edin. Kapı tam kapanıyor mu, lastiği sağlam mı bakın. Hava kanallarının önünü açın.</p></details>
<details><summary>Klima soğutmuyor</summary><p>Kumandanın soğutma modunda olduğunu kontrol edin. Elektriği kesip filtreleri temizleyin. Dış ünitenin önü açık olmalı.</p></details>
<details><summary>Makine çalışmıyor</summary><p>Priz, sigorta, kapak ve su musluğunu kontrol edin.</p></details>
<p class="err">Yanık kokusu, kıvılcım veya su ile elektrik teması varsa cihaza dokunmayın, sigortayı kapatın ve servis çağırın. Cihazın içini açmayın.</p></div>`;

kilit.innerHTML=`<div class="card"><b>Usta paneli onay ister</b>
<p>Cihaz numaranız: <b>${cihazNo}</b></p>
<p>1. Aşağıdaki düğmeyle numaranızı gönderin.<br>2. Aynı sohbete <b>vergi levhanızın</b> fotoğrafını ekleyin.<br>3. Gelen onay kodunu yapıştırın.</p>
<button class="b" id="k-iste">WhatsApp ile onay iste</button>
<label for="k-kod">Onay kodu</label><textarea id="k-kod" rows="3"></textarea>
<p class="err" id="k-hata"></p><button class="b" id="k-ac">Paneli aç</button>
<button class="b b2" id="k-yon">Yönetici girişi</button></div>`;

yonetici.innerHTML=`<div class="card"><b>Yönetici</b><p><small>Vergi levhasını kontrol etmeden kod vermeyin.</small></p>
<div id="y-giris"><label for="y-sifre">Yönetici şifresi</label><input id="y-sifre" type="password"><p class="err" id="y-hata"></p><button class="b" id="y-ac">Giriş</button></div>
<div id="y-panel" hidden><label for="y-no">Ustanın cihaz numarası</label><input id="y-no" inputmode="numeric"><p class="err" id="y-hata2"></p><button class="b" id="y-uret">Onay kodu üret</button>
<label for="y-kod">Kod (ustaya yalnızca bunu gönderin)</label><textarea id="y-kod" rows="3" readonly></textarea><button class="b b2" id="y-paylas">Kodu paylaş</button></div></div>`;

const q=id=>document.getElementById(id), v=id=>q(id).value.trim();
function goster(ad){
 [giris,musteri,kilit,yonetici].forEach(x=>x.hidden=true);
 ustaSayfa.forEach(x=>x.hidden=true);
 nav.style.display=ad==='usta'?'':'none';
 geri.hidden=ad==='giris';
 if(ad==='usta')nav.children[0].click();
 else ({giris,musteri,kilit,yonetici})[ad].hidden=false;
 scrollTo(0,0);
}
const ustaAc=async()=>goster(await onayli(al('usta-kod'))?'usta':'kilit');
giris.onclick=e=>{const g=e.target.dataset.g;if(!g)return;koy('usta-rol',g);g==='usta'?ustaAc():goster('musteri')};
geri.onclick=()=>{koy('usta-rol','');goster('giris')};

q('m-gonder').onclick=()=>{
 if(!v('m-ad')||!v('m-adres')||!v('m-ariza')){q('m-hata').textContent='Lütfen ad, adres ve sorunu yazın.';return}
 q('m-hata').textContent='';
 wa(`SERVİS TALEBİ\nAd: ${v('m-ad')}\nAdres: ${v('m-adres')}\nCihaz: ${v('m-cihaz')}\nSorun: ${v('m-ariza')}`);
};
q('t-gonder').onclick=()=>{
 if(!v('t-olcu')||!v('t-urun')){q('t-hata').textContent='Lütfen ölçü ve ürünü yazın.';return}
 q('t-hata').textContent='';
 wa(`SOĞUK ODA TEKLİF İSTEĞİ\nÖlçü: ${v('t-olcu')}\nÜrün: ${v('t-urun')}\nYer: ${v('t-adres')}`);
};
q('k-iste').onclick=()=>wa(`USTA ONAY İSTEĞİ\nCihaz numarası: ${cihazNo}\nVergi levhamı ekliyorum.`);
q('k-ac').onclick=async()=>{
 const kod=v('k-kod').replace(/\s/g,'');
 if(await onayli(kod)){koy('usta-kod',kod);goster('usta')}
 else q('k-hata').textContent='Kod geçersiz. Kodun tamamını yapıştırın.';
};
let anahtar=null;
q('k-yon').onclick=()=>goster('yonetici');
q('y-ac').onclick=async()=>{
 try{
  anahtar=await yoneticiAnahtari(q('y-sifre').value);
  koy('usta-kod',await kodUret(anahtar,cihazNo)); // yöneticinin telefonu da onaylanır
  q('y-giris').hidden=true;q('y-panel').hidden=false;q('y-sifre').value='';
 }catch(e){q('y-hata').textContent='Şifre yanlış.'}
};
q('y-uret').onclick=async()=>{
 const no=v('y-no');
 if(!/^\d{6}$/.test(no)){q('y-hata2').textContent='Cihaz numarası 6 rakam olmalı.';return}
 q('y-hata2').textContent='';q('y-kod').value=await kodUret(anahtar,no);
};
q('y-no').oninput=()=>q('y-kod').value='';
q('y-paylas').onclick=async()=>{
 const t=q('y-kod').value;if(!t)return;
 try{if(navigator.share)await navigator.share({text:t});else await navigator.clipboard.writeText(t)}catch(e){}
};

const rol=al('usta-rol');
goster('giris');
if(rol==='usta')ustaAc();else if(rol==='musteri')goster('musteri');
})();
