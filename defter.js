// Servis defteri: kayıtlar yalnızca bu telefonda durur
(()=>{
const s=document.getElementById('s2');
const KAT=['Klima','Reyon dolabı','Soğuk hava deposu','Sanayi tipi dolap','Buzdolabı / derin dondurucu','Çamaşır makinesi','Bulaşık makinesi','Diğer'];
const secenek=KAT.map(k=>'<option>'+k+'</option>').join('');
s.innerHTML=`<div class="card"><b id="d-baslik">Yeni kayıt</b>
<label for="d-ad">Müşteri adı</label><input id="d-ad">
<label for="d-tel">Telefon</label><input id="d-tel" type="tel">
<label for="d-kat">Kategori</label><select id="d-kat">${secenek}</select>
<label for="d-is">Yapılan iş</label><input id="d-is">
<label for="d-tarih">İş tarihi</label><input id="d-tarih" type="date">
<label for="d-ucret">Ücret (TL)</label><input id="d-ucret" inputmode="decimal">
<label for="d-alinan">Alınan (TL)</label><input id="d-alinan" inputmode="decimal">
<label for="d-bakim">Sonraki bakım tarihi (isteğe bağlı)</label><input id="d-bakim" type="date">
<p class="err" id="d-hata"></p><button class="b" id="d-kaydet">Kaydet</button><button class="b b2" id="d-vazgec" hidden>Vazgeç</button></div>
<div class="card"><div id="d-ozet"></div><label for="d-ara">Ara</label><input id="d-ara" placeholder="Ad, telefon veya iş">
<label for="d-ksuz">Kategori seç</label><select id="d-ksuz"><option value="">Tüm kategoriler</option>${secenek}</select>
<label for="d-suz">Göster</label><select id="d-suz"><option value="">Tüm kayıtlar</option><option value="borc">Alacaklı olduklarım</option><option value="bakim">Bakımı yaklaşanlar</option></select></div>
<div class="card" id="d-bildirim"><b>Bakım hatırlatma</b><p><small>Uygulamayı açtığınızda yaklaşan bakımlar bildirilir. Uygulama kapalıyken de haber almak için kayıttaki “Takvime ekle” düğmesini kullanın.</small></p><button class="b" id="d-izin">Bildirimleri aç</button><p id="d-izin-durum"></p></div>
<div id="d-liste"></div>
<div class="card"><b>Yedek</b><p><small>Telefon değişirse veya tarayıcı verisi silinirse kayıtlar gider. Ara ara yedek alın.</small></p>
<button class="b" id="d-yedek">Yedek indir</button><label for="d-yukle">Yedekten geri yükle</label><input id="d-yukle" type="file" accept=".json,application/json"></div>`;
const q=id=>document.getElementById(id), v=id=>q(id).value.trim();
let kayitlar=[];
try{kayitlar=JSON.parse(localStorage.getItem('usta-defter'))||[]}catch(e){}
let duzenlenen=null;
const sakla=()=>{try{localStorage.setItem('usta-defter',JSON.stringify(kayitlar));return true}catch(e){return false}};
// "1.500", "1500,50" gibi yazımlar; boş = 0, hatalı = NaN
function para(t){
 t=t.replace(/\s|TL/gi,'');if(!t)return 0;
 if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');
 const x=Number(t);return x>=0?x:NaN;
}
const tl=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:2})+' TL';
const gun=d=>{const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const trTarih=t=>t?t.split('-').reverse().join('.'):'';
const kat=k=>k.kat||'Diğer';
const kalan=k=>Math.max(k.ucret-k.alinan,0);
const yaklasan=k=>{const d=new Date();d.setDate(d.getDate()+30);return k.bakim&&k.bakim<=gun(d)};
const waNo=t=>{let n=t.replace(/\D/g,'');if(n.startsWith('0'))n='9'+n;else if(n.length===10)n='90'+n;return n};
const el=(tag,metin,sinif)=>{const e=document.createElement(tag);if(metin)e.textContent=metin;if(sinif)e.className=sinif;return e};

function temizle(){
 duzenlenen=null;['d-ad','d-tel','d-is','d-ucret','d-alinan','d-bakim'].forEach(i=>q(i).value='');
 q('d-tarih').value=gun(new Date());q('d-baslik').textContent='Yeni kayıt';q('d-vazgec').hidden=true;q('d-hata').textContent='';
}
function ciz(){
 q('d-ozet').textContent='Toplam alacak: '+tl(kayitlar.reduce((a,k)=>a+kalan(k),0))+' · Bakımı yaklaşan: '+kayitlar.filter(yaklasan).length;
 const ksuz=q('d-ksuz').value, ara=v('d-ara').toLocaleLowerCase('tr'), suz=q('d-suz').value, liste=q('d-liste');liste.textContent='';
 const secilen=kayitlar.filter(k=>(k.ad+' '+k.tel+' '+k.is+' '+kat(k)).toLocaleLowerCase('tr').includes(ara)&&(!ksuz||kat(k)===ksuz)&&(suz!=='borc'||kalan(k)>0)&&(suz!=='bakim'||yaklasan(k)))
  .sort((a,b)=>suz==='bakim'?a.bakim.localeCompare(b.bakim):b.tarih.localeCompare(a.tarih));
 if(!secilen.length)liste.append(el('div','Kayıt yok.','card'));
 secilen.forEach(k=>{
  const c=el('div','','card');
  c.append(el('b',k.ad),el('div',[trTarih(k.tarih),kat(k),k.is].filter(Boolean).join(' · ')),el('div','Ücret: '+tl(k.ucret)+' · Alınan: '+tl(k.alinan)));
  if(kalan(k))c.append(el('div','Kalan alacak: '+tl(kalan(k)),'err'));
  if(k.bakim)c.append(el('div','Bakım: '+trTarih(k.bakim),yaklasan(k)?'err':''));
  const dugme=(ad,fn)=>{const b=el('button',ad,'b b2');b.onclick=fn;c.append(b)};
  if(k.tel){
   const tel=k.tel.replace(/[^\d+]/g,'');
   const mesaj=k.bakim?`Merhaba ${k.ad}, ${kat(k)} bakım tarihiniz: ${trTarih(k.bakim)}. Uygun olduğunuz zamanı yazar mısınız?`:`Merhaba ${k.ad}, `;
   dugme('Ara',()=>location.href='tel:'+tel);
   dugme('SMS gönder',()=>location.href='sms:'+tel+'?body='+encodeURIComponent(mesaj));
   dugme('WhatsApp mesajı',()=>location.href='https://wa.me/'+waNo(k.tel)+'?text='+encodeURIComponent(mesaj));
  }
  if(k.bakim)dugme('Takvime ekle',()=>{
   const g=k.bakim.replace(/-/g,'');
   window.open('https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Bakım: '+k.ad+' ('+kat(k)+')',details:'Telefon: '+k.tel,dates:g+'T090000/'+g+'T100000',ctz:'Europe/Istanbul'}),'_blank');
  });
  dugme('Düzenle',()=>{
   duzenlenen=k.id;q('d-ad').value=k.ad;q('d-tel').value=k.tel;q('d-is').value=k.is;q('d-kat').value=kat(k);q('d-tarih').value=k.tarih;q('d-bakim').value=k.bakim;
   q('d-ucret').value=String(k.ucret).replace('.',',');q('d-alinan').value=String(k.alinan).replace('.',',');
   q('d-baslik').textContent='Kaydı düzenle';q('d-vazgec').hidden=false;s.scrollIntoView();
  });
  dugme('Sil',()=>{if(confirm(k.ad+' kaydı silinsin mi?')){kayitlar=kayitlar.filter(x=>x.id!==k.id);sakla();if(duzenlenen===k.id)temizle();ciz()}});
  liste.append(c);
 });
}
q('d-kaydet').onclick=()=>{
 const ucret=para(v('d-ucret')), alinan=para(v('d-alinan'));
 if(!v('d-ad')){q('d-hata').textContent='Müşteri adını yazın.';return}
 if(Number.isNaN(ucret)||Number.isNaN(alinan)){q('d-hata').textContent='Ücret ve alınan alanına yalnızca sayı yazın.';return}
 const k={id:duzenlenen||Date.now().toString(36),ad:v('d-ad'),tel:v('d-tel'),is:v('d-is'),kat:v('d-kat'),tarih:v('d-tarih')||gun(new Date()),ucret,alinan,bakim:v('d-bakim')};
 kayitlar=kayitlar.filter(x=>x.id!==k.id);kayitlar.push(k);
 if(!sakla()){q('d-hata').textContent='Kayıt telefona yazılamadı.';return}
 temizle();ciz();bildir();
};
q('d-vazgec').onclick=temizle;
q('d-ara').oninput=q('d-suz').onchange=q('d-ksuz').onchange=ciz;
// Bildirim: yalnızca onaylı usta telefonunda, her kayıt için günde bir kez
async function bildir(){
 try{
  if(localStorage.getItem('usta-rol')!=='usta'||!localStorage.getItem('usta-kod')||Notification.permission!=='granted')return;
  const bugun=gun(new Date()), eski=JSON.parse(localStorage.getItem('usta-bildirim')||'{}');
  const liste=kayitlar.filter(k=>yaklasan(k)&&eski[k.id]!==bugun+k.bakim);
  if(!liste.length)return;
  const sw=await navigator.serviceWorker.ready;
  await sw.showNotification('Yaklaşan bakım: '+liste.length+' müşteri',{body:liste.slice(0,5).map(k=>k.ad+' - '+trTarih(k.bakim)).join('\n'),icon:'icon-192.png',tag:'bakim'});
  liste.forEach(k=>eski[k.id]=bugun+k.bakim);localStorage.setItem('usta-bildirim',JSON.stringify(eski));
 }catch(e){}
}
const durum=()=>{
 const p=('Notification' in window)?Notification.permission:'yok';
 q('d-izin').hidden=p!=='default';
 q('d-izin-durum').textContent={granted:'Bildirimler açık.',denied:'Bildirim izni kapalı. Tarayıcının site ayarlarından açabilirsiniz.',yok:'Bu tarayıcı bildirimi desteklemiyor.'}[p]||'';
};
q('d-izin').onclick=async()=>{await Notification.requestPermission();durum();bildir()};
durum();setTimeout(bildir,1500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){ciz();bildir()}});
q('d-yedek').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(kayitlar)],{type:'application/json'}));
 a.download='servis-defteri-'+gun(new Date())+'.json';a.click();
};
q('d-yukle').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  const gelen=JSON.parse(await f.text());
  const metin=x=>typeof x==='string';
  if(!Array.isArray(gelen)||!gelen.every(k=>k&&[k.id,k.ad,k.tel,k.is,k.tarih,k.bakim].every(metin)&&Number.isFinite(k.ucret)&&Number.isFinite(k.alinan)&&(k.kat===undefined||metin(k.kat))))throw 0;
  const harita=new Map(kayitlar.map(k=>[k.id,k]));gelen.forEach(k=>harita.set(k.id,k));
  kayitlar=[...harita.values()];sakla();ciz();alert(gelen.length+' kayıt yüklendi.');
 }catch(x){alert('Bu dosya geçerli bir yedek değil.')}
 e.target.value='';
};
temizle();ciz();
})();
