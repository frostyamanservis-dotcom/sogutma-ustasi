// c1: donma üstü, c2: donmuş özgül ısı (kJ/kgK), L: donma ısısı (kJ/kg), tf: donma noktası, sol: solunum (W/kg)
const URUNLER=[
 {ad:'Kırmızı et',c1:3.2,c2:1.7,L:230,tf:-1.7,sol:0},
 {ad:'Tavuk',c1:3.3,c2:1.8,L:247,tf:-2.8,sol:0},
 {ad:'Balık',c1:3.4,c2:1.9,L:255,tf:-2.2,sol:0},
 {ad:'Süt ürünleri',c1:3.8,c2:2.0,L:290,tf:-0.6,sol:0},
 {ad:'Sebze',c1:3.9,c2:2.0,L:300,tf:-1,sol:0.05},
 {ad:'Meyve',c1:3.7,c2:1.9,L:280,tf:-1.5,sol:0.03},
 {ad:'İçecek',c1:4.0,c2:2.0,L:300,tf:-1,sol:0}
];
function kontrol(g){
 if([g.en,g.boy,g.yuk,g.dis,g.ic,g.giris,g.tg,g.stok].some(x=>!Number.isFinite(x)))return 'Lütfen tüm alanları sayı olarak doldurun.';
 if(g.en<=0||g.boy<=0||g.yuk<=0)return 'Ölçüler sıfırdan büyük olmalı.';
 if(g.giris<0||g.stok<0)return 'Ürün miktarı eksi olamaz.';
 if(g.ic>=g.dis)return 'Oda sıcaklığı dış sıcaklıktan düşük olmalı.';
 if(g.ic<-40||g.dis>55)return 'Sıcaklık değerlerini kontrol edin.';
 return '';
}
// nemli havanın entalpisi, kJ/kg
function entalpi(t,nem){
 const p=611.2*Math.exp(17.62*t/(243.12+t))*nem, w=0.622*p/(101325-p);
 return 1.006*t+w*(2501+1.86*t);
}
function urunIsisi(u,m,t1,t2){
 if(t1<=t2)return 0;
 const ust=Math.max(t1,u.tf)-Math.max(t2,u.tf);
 const alt=Math.min(t1,u.tf)-Math.min(t2,u.tf);
 const donma=(t1>u.tf&&t2<u.tf)?u.L:0;
 return m*(u.c1*ust+u.c2*alt+donma)/3600; // kWh
}
function hesapla(g){
 const U=1/(0.17+g.panel/1000/0.023);
 const yan=2*(g.en+g.boy)*g.yuk, taban=g.en*g.boy;
 const duvar=U*((yan+taban)*(g.dis-g.ic)+taban*Math.max(15-g.ic,0))*24/1000;
 const V=g.en*g.boy*g.yuk;
 const hava=V*(70/Math.sqrt(V))*1.2*Math.max(entalpi(g.dis,0.6)-entalpi(g.ic,0.85),0)/3600;
 const urun=urunIsisi(g.urun,g.giris,g.tg,g.ic);
 const solunum=g.urun.sol*g.stok*24/1000;
 const ara=duvar+hava+urun+solunum, diger=ara*0.15, emniyet=(ara+diger)*0.10;
 const saat=18;
 return {duvar,hava,urun,solunum,diger,emniyet,saat,kw:(ara+diger+emniyet)/saat};
}
if(typeof module!=='undefined')module.exports={URUNLER,kontrol,hesapla,urunIsisi};
