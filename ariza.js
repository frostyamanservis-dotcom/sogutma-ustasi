// Arıza rehberi: [belirti, olası nedenler, kontrol adımları]
(()=>{
const REHBER={'Reyon dolabı':[
['Hiç çalışmıyor',['Enerji yok, sigorta veya kaçak akım rölesi atmış','Termostat / dijital kontrol arızalı veya kapalı','Kablo ya da klemens kopuk, gevşek'],['Prizde ve dolap girişinde gerilimi ölçün','Kontrol cihazının ekranını ve röle çıkışını kontrol edin','Sigorta tekrar atıyorsa kaçak ve kısa devre arayın']],
['Kompresör çalışmıyor, fanlar çalışıyor',['Start rölesi veya kalkış kondansatörü arızalı','Termik atmış','Basınç prosestatı açmış','Kompresör sargısı yanmış ya da mekanik sıkışma'],['Kompresör uçlarında gerilimi ölçün','Röle, kondansatör ve termiği kontrol edin','Sargı dirençlerini ve gövdeye kaçağı ölçün','Prosestat devreye girdiyse sebebini bulun']],
['Kompresör ses yapıp termik attırıyor',['Düşük veya yüksek gerilim','Kalkış elemanları arızalı','Kondenser kirli ya da kondenser fanı durmuş','Kompresör sıkışmış'],['Kalkış anında gerilim ve akımı ölçün','Akımı etiket değeriyle karşılaştırın','Kondenseri temizleyin, fanı kontrol edin']],
['Çalışıyor ama soğutmuyor veya az soğutuyor',['Kondenser tozla tıkalı','Gaz eksik (kaçak)','Evaporatör buz tutmuş','Evaporatör fanı durmuş','Kılcal, genleşme valfi veya filtre tıkalı','Dolap aşırı dolu, hava perdesi bozuluyor'],['Önce kondenser, fanlar ve buzlanmaya bakın','Emme ve basma basıncını ölçün','Yağ izi olan yerlerde kaçak arayın','Ürünleri yükleme çizgisinin içine alın']],
['Evaporatör buz tutuyor',['Defrost rezistansı, sensörü veya ayarı arızalı','Evaporatör fanı zayıf ya da durmuş','Drenaj tıkalı','Kapak / perde açık, ortam nemi yüksek','Gaz eksikliği (buz yalnızca girişte)'],['Manuel defrost başlatıp rezistans akımını ölçün','Defrost sıklığı ve süresini kontrol edin','Fanları ve drenaj hattını kontrol edin']],
['Sürekli çalışıyor, durmuyor',['Sıcaklık sensörü hatalı okuyor','Set değeri çok düşük','Gaz eksik veya kondenser kirli','Gece perdesi / kapak kullanılmıyor, ortam çok sıcak'],['Sensör değerini termometreyle karşılaştırın','Set ve diferansiyeli kontrol edin','Basınçları ölçün']],
['Su akıtıyor',['Drenaj borusu tıkalı veya yerinden çıkmış','Buharlaştırma kabı taşıyor ya da rezistansı arızalı','Dolap terazide değil','Buz eriyip kanal dışına akıyor'],['Drenajı su dökerek deneyin','Kabı ve rezistansı kontrol edin','Dolabı teraziye alın']],
['Aşırı ses ve titreşim',['Fan pervanesi sürtüyor veya kırık','Fan motoru yatağı bozuk','Borular birbirine ya da gövdeye değiyor','Kompresör takozları gevşek'],['Sesin yerini tek tek fanları ayırarak bulun','Takoz ve vidaları sıkın, boruları aralayın']]
],
"Soğuk hava deposu":[["Oda dereceye inmiyor", ["Kondenser kirli veya fanı arızalı", "Gaz eksik", "Evaporatör buzlu", "Kapı contası kaçırıyor, kapı sık açılıyor", "Kapasite yüke göre küçük, sıcak ürün fazla"], ["Kapı, buz ve kondenseri kontrol edin", "Emme ve basma basıncını ölçün", "Ürün miktarını ve giriş sıcaklığını öğrenin"]], ["Kompresör devreye girmiyor", ["Faz eksik veya faz koruma açmış", "Kontaktör ya da termik arızalı", "Alçak / yüksek basınç prosestatı açmış", "Solenoid valf açmıyor (pump down sistem)", "Termostat kontak vermiyor"], ["Fazları ve koruma rölesini ölçün", "Kontaktör bobinini ve termiği kontrol edin", "Prosestat ve solenoid bobinini kontrol edin"]], ["Yüksek basınçtan atıyor", ["Kondenser tıkalı", "Kondenser fanı dönmüyor", "Fazla gaz veya sistemde hava", "Ortam havalandırması yetersiz"], ["Kondenseri temizleyin, fanları ölçün", "Basma basıncını ortam sıcaklığıyla karşılaştırın", "Dış ünite çevresini açın"]], ["Alçak basınçtan atıyor veya sık dur kalk yapıyor", ["Gaz kaçağı", "Filtre kurutucu tıkalı", "Genleşme valfi arızalı", "Evaporatör buzlu veya fanı durmuş", "Prosestat ayarı yanlış"], ["Gözetleme camına bakın", "Filtre giriş çıkışında sıcaklık farkı arayın", "Kızgınlık (superheat) ölçün", "Kaçak testi yapın"]], ["Evaporatör buzla kaplanıyor", ["Defrost rezistansı yanık", "Defrost saati veya sensörü arızalı", "Drenaj rezistansı arızalı", "Kapı açık kalıyor"], ["Rezistans akımını ve direncini ölçün", "Defrost ayarlarını kontrol edin", "Kapı contası ve drenaj hattına bakın"]], ["Kompresör yağ eksiltiyor veya sesli", ["Yağ sisteme kaçıp dönmüyor", "Sıvı dönüşü var", "Karter rezistansı arızalı", "Bağlantılar gevşek"], ["Yağ seviyesine bakın", "Superheat ölçün", "Karter rezistansını ve takozları kontrol edin"]]],
"Klima":[["Hiç çalışmıyor", ["Enerji veya sigorta sorunu", "Kumanda pili bitik", "Elektronik kart veya alıcı göz arızalı"], ["Gerilimi ve sigortayı ölçün", "Acil çalıştırma düğmesini deneyin", "Arıza kodunu üretici listesinden kontrol edin"]], ["Soğutmuyor veya ısıtmıyor", ["Filtre ve serpantin kirli", "Gaz eksik", "Dış ünite kompresörü veya fanı çalışmıyor", "Kondansatör zayıf", "Dört yollu valf arızalı (ısıtmada)"], ["Filtre ve serpantinleri temizleyin", "Üfleme ve emiş sıcaklık farkını ölçün", "Basınç, akım ve kondansatör değerini ölçün"]], ["İç üniteden su damlıyor", ["Drenaj tıkalı", "Drenaj eğimi ters", "Filtre kirli, serpantin buzluyor", "Tava çatlak veya cihaz eğik"], ["Drenaja su dökerek deneyin", "Terazi ve eğimi kontrol edin", "Filtre ve gaz basıncına bakın"]], ["Bakır boru veya serpantin buzluyor", ["Gaz eksik", "Hava akışı az (filtre, fan)", "Düşük dış sıcaklıkta soğutma"], ["Filtre ve fan devrini kontrol edin", "Basıncı ölçün", "Rakorlarda yağ izi arayın"]], ["Arıza kodu veriyor veya yanıp sönüyor", ["Sensör arızası", "İç-dış ünite haberleşme hatası", "Fan motoru arızası", "Kart arızası"], ["Kodu markanın servis listesinden bulun", "Sensör dirençlerini ölçün", "Ara kabloları ve klemensleri kontrol edin"]], ["Koku veya ses yapıyor", ["Evaporatörde küf ve kir", "Fan kirli, dengesiz veya yatağı bozuk", "Gevşek kapak, titreşen boru"], ["İç üniteyi yıkayıp dezenfekte edin", "Fanı ve takozları kontrol edin"]]],
"Buzdolabı / derin dondurucu":[["Soğutmuyor", ["Start rölesi veya termik arızalı", "Termostat / kart arızalı", "Gaz kaçağı veya kılcal tıkalı", "Kompresör arızalı"], ["Kompresörün çalışıp çalışmadığını dinleyin", "Röle, termik ve sargıları ölçün", "Kondenserin ısınmasına bakın"]], ["No-frost alt bölme soğutmuyor", ["Fan motoru durmuş", "Defrost rezistansı, sensörü veya sigortası arızalı", "Hava kanalı buzla kapalı"], ["Fanı kapak anahtarına basarak deneyin", "Arka paneli açıp buzlanmaya bakın", "Defrost parçalarını ölçün"]], ["Sürekli çalışıyor veya çok buzlanıyor", ["Kapak contası kaçırıyor", "Sensör veya termostat hatalı", "Kondenser tozlu", "Gaz eksik"], ["Contayı kâğıtla test edin", "Sensörü ölçün", "Arka ve alt tarafı temizleyin"]], ["Altından veya içinden su geliyor", ["Drenaj deliği tıkalı", "Buharlaştırma kabı çatlak", "Cihaz terazide değil"], ["Deliği ılık suyla açın", "Kabı ve teraziyi kontrol edin"]]],
"Sanayi tipi dolap":[["Dereceye inmiyor", ["Kondenser yağ ve tozla tıkalı", "Kapı contası veya menteşesi bozuk", "Evaporatör fanı durmuş", "Gaz eksik", "Mutfak ortamı çok sıcak"], ["Kondenseri temizleyin", "Conta ve fanı kontrol edin", "Basınçları ölçün"]], ["Kompresör çalışmıyor", ["Dijital termostat rölesi arızalı", "Start rölesi, kondansatör veya termik", "Kompresör yanık"], ["Termostat çıkışında gerilim ölçün", "Kalkış elemanlarını ve sargıları ölçün"]], ["Buzlanma ve su akıtma", ["Defrost ayarı veya sensörü hatalı", "Drenaj tıkalı", "Kapı açık kalıyor"], ["Manuel defrost yapın", "Drenaj ve buharlaştırma kabını kontrol edin"]]],
"Çamaşır makinesi":[["Çalışmıyor", ["Enerji yok", "Kapak kilidi arızalı", "Kart veya açma düğmesi arızalı"], ["Priz ve kabloyu ölçün", "Kapak kilidini test edin", "Arıza koduna bakın"]], ["Su almıyor", ["Musluk kapalı veya filtre tıkalı", "Su giriş ventili yanık", "Prosestat arızalı", "Kapak kapanmamış"], ["Giriş filtresini temizleyin", "Ventil bobinini ölçün", "Prosestat hortumunu kontrol edin"]], ["Su boşaltmıyor", ["Pompa filtresi tıkalı", "Tahliye pompası arızalı", "Gider hortumu kıvrık"], ["Filtreyi temizleyin", "Pompayı ve gerilimini ölçün"]], ["Suyu ısıtmıyor", ["Rezistans yanık veya kireçli", "NTC sensör arızalı", "Kart rölesi arızalı"], ["Rezistans direncini ve gövdeye kaçağı ölçün", "NTC değerini ölçün"]], ["Tambur dönmüyor", ["Kayış kopuk", "Motor kömürü bitmiş", "Motor veya sürücü kartı arızalı", "Aşırı yük"], ["Kayışı ve kömürleri kontrol edin", "Motor bağlantılarını ölçün"]], ["Sarsıntı ve ses", ["Nakliye vidaları sökülmemiş", "Amortisör veya yay bozuk", "Rulman dağılmış", "Makine terazide değil"], ["Teraziyi ve vidaları kontrol edin", "Tamburu elle çevirip rulmanı dinleyin"]], ["Su akıtıyor", ["Körük yırtık", "Hortum veya kelepçe gevşek", "Keçe bozuk", "Fazla deterjan"], ["Körük ve hortumlara bakın", "Arkada kazan altında iz arayın"]]],
"Bulaşık makinesi":[["Su almıyor", ["Musluk veya giriş filtresi", "Ventil arızalı", "Taşma emniyeti (alt tabla flatörü) devrede"], ["Filtreyi temizleyin", "Alt tablada su arayın", "Ventili ölçün"]], ["Su boşaltmıyor", ["Süzgeç tıkalı", "Pompa sıkışmış veya yanık", "Gider hortumu kıvrık"], ["Süzgeç ve pompayı temizleyin", "Pompayı ölçün"]], ["Isıtmıyor veya kurutmuyor", ["Rezistans arızalı", "NTC veya termostat arızalı", "Parlatıcı bitmiş", "Kart rölesi"], ["Rezistansı ve sensörü ölçün", "Parlatıcıyı kontrol edin"]], ["İyi yıkamıyor", ["Fıskiye delikleri tıkalı", "Yıkama motoru zayıf", "Tuz bitmiş, kireçlenme", "Yanlış yerleştirme"], ["Fıskiye ve süzgeci temizleyin", "Tuz ayarını kontrol edin"]], ["Su akıtıyor veya sigorta attırıyor", ["Kapak contası bozuk", "Hortum veya tuz haznesi kaçağı", "Rezistansta gövdeye kaçak"], ["Conta ve alt tablaya bakın", "Rezistans ve motorda izolasyon ölçün"]]]};
// Kodlar üretici sayfalarından: [anlam, ne yapılmalı]
const serv='Yetkili servis / teknik kontrol gerekir.';
const sensor=ad=>[ad,'Sensör soketini, kablosunu ve direncini ölçün; gerekirse sensörü değiştirin. '+serv];
const bsh={E16:['Kapak düzgün kilitlenmemiş','Kapağı açıp kapatın, sıkışan çamaşırı alın, gerekirse fişi çekip programı yeniden seçin.'],
E17:['Su alma süresi aşıldı','Musluk ve basıncı, giriş filtrelerini ve AquaStop hortumunu kontrol edin.'],
E18:['Su boşaltamıyor: filtre veya gider hortumu tıkalı / bükük','Filtreyi temizleyin, hortumu düzeltin.'],
E19:['Isıtma süresi aşıldı',serv],E20:['Beklenmedik ısınma','Fişi çekip sıfırlayın; devam ederse servis.'],
E23:['Su sızıntısı / alt tablada su','Musluğu hemen kapatın, kaçağı bulun.'],E25:['Bulanıklık sensörü bozuk',serv],E26:['Analog basınç sensörü bozuk',serv],E27:['Basınç sensörü bozuk',serv],
E29:['Su girişinde sorun','Basınç, giriş filtreleri ve AquaStop hortumunu kontrol edin.'],E32:['Dengesiz yük, devir kesildi (arıza değil)','Çamaşırı tambura eşit dağıtın.'],E33:['Aşırı köpük','Deterjanı azaltın.'],E34:['Kapak düzgün kilitlenmemiş','Kapağı klik sesine kadar kapatın, programı yeniden başlatın.']};
['16','19','20','25','26','27'].forEach(n=>bsh['F'+n]=bsh['E'+n]);
bsh.E0=bsh.E10=['Genel elektronik uyarı','Fişi çekip 5 sn bekleyin; devam ederse servis.'];
const dolum=['Su alma sorunu','Musluğu, giriş hortumunu ve filtresini kontrol edin.'];
const KOD={
'Çamaşır makinesi':{'Bosch / Siemens':bsh,
 'Arçelik':{E5:['Pompa tıkalı','Pompa filtresini temizleyin.'],E12:['Su kaçağı: su aquastop seviyesinde','Musluğu kapatın, hortum ve kazan altında kaçak arayın.'],E18:['Dengesiz yük','Çamaşırı tambura dengeli dağıtın, miktarı azaltın.']}},
'Bulaşık makinesi':{
 'Bosch / Siemens':{E9:['Isıtıcı devresi arızası','Rezistans ve kablosunu ölçün. '+serv],E15:['Alt tablada su, taşma emniyeti devrede','Musluğu kapatın, makineyi kapatın; kaçağı bulup tablayı kurutun.'],E16:dolum,E17:dolum,E24:['Su boşaltamıyor, filtre / hortum tıkalı','Filtreyi temizleyin, gider hortumunu düzeltin.'],E25:['Tahliye pompası tıkalı veya kapağı gevşek','Elektriği kesip pompayı temizleyin, kapağını yerine oturtun.']},
 'Arçelik':{E2:['Su kesik','Su beslemesini kontrol edin.']}},
'Buzdolabı / derin dondurucu':{
 'Arçelik':{E0:sensor('Dondurucu hava sensörü hatası'),E1:sensor('Dondurucu evaporatör sensörü hatası'),E2:sensor('Soğutucu bölme evaporatör sensörü hatası'),E4:['Dondurucu defrost hatası','Defrost rezistansı, sensörü ve sigortasını ölçün.'],E5:sensor('Ortam / nem sensörü hatası')}},
'Klima':{}
};
const EV=Object.keys(KOD);
const s=document.getElementById('s1');
const el=(t,m,c)=>{const e=document.createElement(t);if(m)e.textContent=m;if(c)e.className=c;return e};
s.innerHTML=`<div class="card"><label for="a-tip">Bölüm</label><select id="a-tip"><option>Ev tipi</option><option>Sanayi tipi</option></select><label for="a-cihaz">Cihaz</label><select id="a-cihaz"></select><label for="a-ara">Belirti veya parça ara</label><input id="a-ara" placeholder="buz, ses, kondansatör..."><p class="err">Parçalara dokunmadan önce elektriği kesin, kondansatörü boşaltın.</p></div><div class="card" id="a-kodkart"><b>Arıza kodu sorgula</b><label for="a-marka">Marka</label><select id="a-marka"></select><label for="a-kod">Ekrandaki kod</label><input id="a-kod" placeholder="E18" autocapitalize="characters"><div id="a-sonuc"></div><p><small>Kodlar modele göre değişebilir; cihazın kılavuzuyla doğrulayın.</small></p></div><div id="a-liste"></div>`;
const sec=s.querySelector('#a-cihaz'), ara=s.querySelector('#a-ara'), liste=s.querySelector('#a-liste');
const tip=s.querySelector('#a-tip'), marka=s.querySelector('#a-marka'), giris=s.querySelector('#a-kod'), cevap=s.querySelector('#a-sonuc');
const duz=k=>k.toLocaleUpperCase('en').replace(/İ/g,'I').replace(/[^A-Z0-9]/g,'').replace(/^([A-Z]+)0+(?=\d)/,'$1');
function sorgu(){
 cevap.textContent='';const k=duz(giris.value);if(!k||!marka.value)return;
 const tablo=KOD[sec.value][marka.value], r=Object.prototype.hasOwnProperty.call(tablo,k)?tablo[k]:null;
 if(r)cevap.append(el('p',k+': '+r[0],'err'),el('p','Çözüm: '+r[1]));
 else cevap.append(el('p','Bu kod henüz listede yok. Kılavuza bakın.'));
}
function cihazSec(){
 const kart=s.querySelector('#a-kodkart'), tablo=KOD[sec.value];
 kart.hidden=!tablo;giris.value='';cevap.textContent='';marka.length=0;
 if(tablo){
  Object.keys(tablo).forEach(m=>marka.add(new Option(m)));
  marka.disabled=giris.disabled=!marka.length;
  if(!marka.length)cevap.textContent='Bu cihaz için doğrulanmış kod henüz eklenmedi.';
 }
}
function tipSec(){
 sec.length=0;Object.keys(REHBER).filter(k=>EV.includes(k)===(tip.value==='Ev tipi')).forEach(k=>sec.add(new Option(k)));
 cihazSec();
}
tipSec();
marka.onchange=giris.oninput=sorgu;
function ciz(){
 const a=ara.value.trim().toLocaleLowerCase('tr');liste.textContent='';
 const sonuc=REHBER[sec.value].filter(k=>k.flat().join(' ').toLocaleLowerCase('tr').includes(a));
 if(!sonuc.length)liste.append(el('div','Sonuç yok.','card'));
 sonuc.forEach(([belirti,neden,kontrol])=>{
  const d=el('details','','card');d.append(el('summary',belirti));
  [['Olası nedenler',neden,'ul'],['Kontrol adımları',kontrol,'ol']].forEach(([baslik,maddeler,tur])=>{
   const l=el(tur);maddeler.forEach(m=>l.append(el('li',m)));d.append(el('b',baslik),l);
  });
  liste.append(d);
 });
}
sec.onchange=()=>{cihazSec();ciz()};tip.onchange=()=>{tipSec();ciz()};ara.oninput=ciz;ciz();
})();
