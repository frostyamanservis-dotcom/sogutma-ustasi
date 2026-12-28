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
]};
const s=document.getElementById('s1');
const el=(t,m,c)=>{const e=document.createElement(t);if(m)e.textContent=m;if(c)e.className=c;return e};
s.innerHTML=`<div class="card"><label for="a-cihaz">Cihaz</label><select id="a-cihaz"></select><label for="a-ara">Belirti veya parça ara</label><input id="a-ara" placeholder="buz, ses, kondansatör..."><p class="err">Parçalara dokunmadan önce elektriği kesin, kondansatörü boşaltın.</p></div><div id="a-liste"></div>`;
const sec=s.querySelector('#a-cihaz'), ara=s.querySelector('#a-ara'), liste=s.querySelector('#a-liste');
Object.keys(REHBER).forEach(k=>sec.add(new Option(k)));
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
sec.onchange=ara.oninput=ciz;ciz();
})();
