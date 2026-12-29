// Dijital termostat parametreleri (üretici kılavuzlarından)
(()=>{
const P={
'Dixell XR06CX':{kaynak:'https://webapps.emerson.com/Dixell/Content/Pages/Manuals/E-CLASS/XR06CX/XR06CX-GB.pdf',
 tus:['Set görme: SET\'e bas bırak','Set değiştirme: SET 2 sn basılı, ok tuşlarıyla ayarla, SET','Parametre menüsü: SET + yukarı ok 3 sn','Gizli menü: menüdeyken tuşları bırak, tekrar SET + yukarı 7 sn','Çıkış: SET + yukarı veya 15 sn bekle','Manuel defrost: DEF 2 sn','Tuş kilidi aç / kapat: yukarı + aşağı 3 sn'],
 par:[['Hy','Diferansiyel','2 °C'],['LS','En düşük set','-55 °C'],['US','En yüksek set','99 °C'],['od','Enerji gelince çıkış gecikmesi','0 dk'],['AC','Kompresör tekrar kalkış gecikmesi','1 dk'],['Cy','Sensör arızasında çalışma süresi','15 dk'],['Cn','Sensör arızasında durma süresi','30 dk'],['td','Defrost tipi (EL rezistans, in sıcak gaz)','EL'],['dE','Defrost bitiş sıcaklığı','8 °C'],['id','Defrost aralığı (kılavuzda birim tutarsız, cihazda doğrulayın)','6 saat'],['Md','En uzun defrost süresi','30 dk'],['dt','Süzülme süresi','0 dk'],['dP','Açılışta defrost','n'],['FC','Fan çalışma modu','on'],['Fd','Defrost sonrası fan gecikmesi','10 dk'],['FS','Fan durma sıcaklığı','2 °C'],['AU','Yüksek sıcaklık alarmı','99 °C'],['AL','Düşük sıcaklık alarmı','-55 °C'],['Ad','Alarm gecikmesi','15 dk']],
 alarm:[['P1','Oda sensörü arızası'],['P2','Evaporatör sensörü arızası'],['HA','Yüksek sıcaklık'],['LA','Düşük sıcaklık'],['EA','Harici alarm'],['CA','Ciddi harici alarm, çıkışlar kapalı'],['dA','Kapı açık'],['OF','Tuş kilitli']]},
'Eliwell IDPlus 974':{kaynak:'https://ggm.bynder.com/asset/d738aba1-7219-407c-8769-39e38d9335ed/UTT110-Manual-EN.pdf',
 tus:['Alarm ve durum menüsü: SET\'e bas bırak','Programlama: SET 5 sn','Bekleme (standby): ESC 5 sn','Manuel defrost: yukarı 5 sn'],
 par:[['SEt','Set değeri','0 °C'],['diF','Diferansiyel','2'],['OdO','Enerji gelince çıkışların devreye girme gecikmesi','0 dk'],['dOn','Talep sonrası kompresör gecikmesi','0 sn'],['dOF','Durduktan sonra tekrar kalkış gecikmesi','0 dk'],['dbi','İki kalkış arası süre','0 dk'],['dit','Defrost aralığı','6 saat'],['dEt','En uzun defrost süresi','30 dk'],['dSt','Defrost bitiş sıcaklığı','8 °C'],['dt','Süzülme süresi','0 dk'],['dPO','Açılışta defrost','n'],['FSt','Fan durma sıcaklığı','50 °C'],['Fdt','Defrost sonrası fan gecikmesi','0 dk'],['HAL','Yüksek sıcaklık alarmı','50'],['LAL','Düşük sıcaklık alarmı','-50']],
 alarm:[['E1','Oda sensörü (Pb1) arızası'],['E2','Evaporatör sensörü (Pb2) arızası'],['E3','Pb3 sensörü arızası'],['AH1','Yüksek sıcaklık'],['AL1','Düşük sıcaklık'],['EA','Harici alarm'],['OPd','Kapı açık'],['Ad2','Defrost süre dolarak bitti'],['COH','Aşırı ısınma'],['nPA / PAL','Basınç prosestatı alarmı']]},
'Carel PJEZ Easy (C modeli)':{kaynak:'https://digitalassets.reecegroup.com.au/m/5e3dad527d7553cf/original/Technical-Guide-CAREL-PJEZ-Easy-Controllers.pdf',
 tus:['Set: SET 1 sn, ok tuşlarıyla ayarla, SET','Parametreler: SET 3 sn (PS), şifre 22','Kaydet ve çık: SET 3 sn','Manuel defrost: aşağı 3 sn (sıcaklık uygunsa)','Aç / kapat: yukarı 3 sn','Sürekli çalışma: yukarı + aşağı 3 sn'],
 par:[['St','Set değeri','4 °C'],['rd','Diferansiyel','2'],['c0','Enerji gelince kompresör ve fan gecikmesi','0 dk'],['c1','İki kalkış arası en az süre','0 dk'],['c2','En az durma süresi','0 dk'],['c3','En az çalışma süresi','0 dk'],['d0','Defrost tipi (0 rezistans, 1 sıcak gaz, 2-4 süreli)','0'],['dI','Defrost aralığı','8 saat'],['dt','Defrost bitiş sıcaklığı','4 °C'],['dP','En uzun defrost süresi','30 dk'],['d4','Açılışta defrost','0'],['dd','Süzülme süresi','2 dk'],['F1','Fan durma sıcaklığı','5 °C'],['F2','Kompresör durunca fan dursun','1'],['F3','Defrostta fan kapalı','1']],
 alarm:[['E0','Oda sensörü arızası'],['E1','Defrost sensörü arızası'],['E2','Kondenser sensörü arızası'],['IA','Harici alarm'],['dOr','Kapı açık'],['LO / HI','Düşük / yüksek sıcaklık'],['EE / EF','Parametre hatası'],['Ed','Defrost süre dolarak bitti'],['dF','Defrost yapılıyor'],['cht / CHt','Kondenser kirli']]},
'Enda EDT3523':{kaynak:'https://enda.com/automation/defrost/edt3523/edt3523.pdf',
 tus:['Set: Set tuşu, ok tuşlarıyla ayarla, Set','Parametreler: Set 4 sn (PA), şifre -19','Manuel defrost: yukarı 2 sn','Aç / kapat: ON/OFF 3 sn','Tuş kilidini açma: bir tuşa 2 sn (unL)'],
 par:[['SEt','Set değeri','-20 °C'],['r0','Diferansiyel','2'],['C0','Enerji gelince kompresör gecikmesi','1 dk'],['C2','Durduktan sonra tekrar kalkış gecikmesi','1 dk'],['d0','Defrost aralığı','1 saat'],['d1','Defrost tipi','ELC'],['d2','Defrost bitiş sıcaklığı','2 °C'],['d3','Defrost süresi','30 dk'],['d4','Açılışta defrost','no'],['d7','Damlama süresi','2 dk'],['F1','Fan durma sıcaklığı','1 °C'],['F2','Defrostta fan dursun','YES'],['F3','Defrost sonrası fan gecikmesi','3 dk'],['A1','Alt alarm','-60'],['A4','Üst alarm','150']],
 alarm:[['PF1','Termostat sensörü arızası'],['PS1','Termostat sensörü kısa devre'],['PF2','Defrost sensörü arızası'],['PS2','Defrost sensörü kısa devre'],['EA','Dış alarm'],['SA','Önemli dış alarm, çıkışlar kapanır'],['AH','Yüksek sıcaklık'],['AL','Düşük sıcaklık'],['Loc / unL','Tuş kilidi kapalı / açık']]},
'Danfoss AK-RC 204B / 205C':{kaynak:'https://assets.danfoss.com/documents/472007/BC419141115574tr-000202.pdf',
 tus:['Tuş sembolleri ve menü girişi için aşağıdaki kılavuzu açın','Kısa programlama menüsü: ilgili tuş 3 sn','Geniş menü: aynı tuş 6 sn'],
 par:[['SP','Set değeri','0 °C'],['C1','Diferansiyel','2'],['C5','Kompresör koruma gecikmesi','0 dk'],['d0','Defrost aralığı','6 saat'],['d4','Defrost bitiş sıcaklığı','8 °C'],['d7','Defrost tipi (0 rezistans, 1 hava, 2 sıcak gaz, 3 ters çevrim)','sihirbaz'],['d9','Süzülme süresi','1 dk'],['F3','Defrostta fan (0 kapalı)','0'],['F4','Defrost sonrası fan gecikmesi','2 dk'],['A1','Üst alarm','99'],['A2','Alt alarm','-50'],['A12','Kapı alarmı gecikmesi','10 dk']],
 alarm:[['E1 / E2 / E3','Sensör 1 / 2 / 3 arızası'],['AH / AL','Yüksek / düşük sıcaklık'],['Ad0','Kapı uzun süre açık'],['Adt','Defrost süre dolarak bitti'],['AE / AES','Harici / kritik harici alarm'],['Pd','Pump down durma hatası'],['LP','Pump down kalkış hatası']]}
};
const s=document.getElementById('s3');
const el=(t,m,c)=>{const e=document.createElement(t);if(m)e.textContent=m;if(c)e.className=c;return e};
s.innerHTML=`<div class="card"><label for="p-cihaz">Termostat modeli</label><select id="p-cihaz"></select><label for="p-ara">Parametre veya alarm kodu ara</label><input id="p-ara" placeholder="defrost, gecikme, E1..."><p><small>Değerler kılavuzdaki fabrika ayarlarıdır; cihaz üreticisi farklı ayarlamış olabilir. Değiştirmeden önce eski değeri not edin.</small></p></div><div id="p-liste"></div>`;
const sec=s.querySelector('#p-cihaz'), ara=s.querySelector('#p-ara'), liste=s.querySelector('#p-liste');
Object.keys(P).forEach(k=>sec.add(new Option(k)));
function ciz(){
 const c=P[sec.value], a=ara.value.trim().toLocaleLowerCase('tr');liste.textContent='';
 const uyar=x=>x.join(' ').toLocaleLowerCase('tr').includes(a);
 [['Tuş kullanımı',c.tus.map(t=>[t])],['Parametreler (fabrika değeri)',c.par],['Alarm kodları',c.alarm]].forEach(([baslik,satirlar])=>{
  const sonuc=satirlar.filter(uyar);if(!sonuc.length)return;
  const d=el('div','','card'),t=el('table');d.append(el('b',baslik),t);
  sonuc.forEach(x=>{const tr=el('tr');if(x.length===1){const t1=el('td',x[0]);t1.style.textAlign='left';tr.append(t1)}else{const sol=el('td');sol.append(el('b',x[0]),el('span',' '+x[1]));tr.append(sol);if(x[2]){const t2=el('td',x[2]);t2.style.whiteSpace='nowrap';tr.append(t2)}}t.append(tr)});
  liste.append(d);
 });
 if(!liste.children.length)liste.append(el('div','Sonuç yok.','card'));
 const l=el('a','Üretici kılavuzunu aç (bağlantı şeması içinde)','b b2');l.href=c.kaynak;l.target='_blank';l.style.cssText='text-align:center;text-decoration:none';liste.append(l);
}
sec.onchange=ara.oninput=ciz;ciz();
})();
