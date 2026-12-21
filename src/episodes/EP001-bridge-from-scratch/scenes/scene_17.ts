import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, seg, rnd, rgba, ar, fillRR, line, arrow, txt, label, xmark, card, bg, water, truck, beamI, tagPill, glow,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,win}=cues(sc,L);
  if(L<q(8)){
    const bend=(.8*at(1)-1.4*at(3)+1.4*at(4)+at(5)*Math.sin(10*L)*.58)*(1-at(6));
    for(const d of [-1,1]){
      c.save();c.translate(960+d*60*at(6),460+100*at(6));c.rotate(d*bend);
      line(c,0,0,d*315,0,C.dark,30);line(c,0,-5,d*315,-5,C.line,9);c.restore();
    }
    if(at(6))xmark(c,960,490,60,C.red,10);
    label(c,'التعب المعدني',960,218,{s:36});return;
  }

  /* the beam, its stiffeners and a truck that keeps loading it */
  beamI(c,220,1700,440,184);
  /* bearings and piers so the girder sits on something */
  for(const x of [262,1658]){
    fillRR(c, x-54, 620, 108, 34, 5, '#3F4854', C.ink, 4);
    fillRR(c, x-70, 652, 140, 58, 4, C.concrete, C.ink, 4);
    for(let yy=670; yy<706; yy+=20) line(c, x-66, yy, x+66, yy, rgba('#6B5D4A',.22), 2);
  }
  line(c, 120, 710, 1800, 710, rgba(C.ink,.10), 3);
  for(const x of [700,960,1220]){
    fillRR(c,x-9,458,18,150,3,'#5E6876',C.ink,3);
    for(const yy of [472,598]){c.fillStyle='#2F3742';c.beginPath();c.arc(x,yy,5,0,7);c.fill();}
  }
  for(let x=260;x<1700;x+=46){c.fillStyle='rgba(32,36,42,.35)';c.beginPath();c.arc(x,466,3,0,7);c.fill();c.beginPath();c.arc(x,600,3,0,7);c.fill();}
  line(c,220,437,1700,437,'#3A3F47',9);
  truck(c,350+(L*150)%1260,440,1.12,{spin:L*9,a:1-at(17,.4)});
  glow(c,960,520,150,C.red,.16*at(8,.6)*(1-at(13,.6)));

  /* cyclic loading */
  const cycA=at(8,.5)*(1-at(11,.4));
  if(cycA>.01){
    c.save();c.globalAlpha=cycA;
    arrow(c,1110,350,1110,430,C.orange,8,24);
    arrow(c,1180,430,1180,350,C.orange,8,24);
    txt(c,'ملايين المركبات',1145,322,24,C.muted,{w:800});
    c.restore();
  }

  /* micro-cracks at the detail */
  const crackA=at(9,.8)*(1-at(14,.6));
  if(crackA>.01){
    c.save();c.translate(960,520);c.globalAlpha=crackA;
    c.strokeStyle=C.red;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
    const cracks=[[[0,0],[-22,-14],[-38,-42],[-55,-36]],[[0,0],[-18,18],[-30,48],[-12,64]],[[0,0],[22,20],[40,10],[32,-24]],[[22,20],[56,34]],[[-22,-14],[-12,-34]]];
    for(const pts of cracks){c.beginPath();pts.forEach((p: any,i: any)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
    c.restore();
  }

  /* corrosion from water and salt: flat rust stain eating the steel face */
  const corA=win(11,14,.5);
  if(corA>.01){
    c.save();c.globalAlpha=corA;
    /* lighter rust halo */
    c.fillStyle='rgba(166,90,50,.30)';
    c.beginPath();c.ellipse(952,542,74,58,-.18,0,7);c.fill();
    /* irregular eaten patch */
    c.beginPath();
    c.moveTo(892,520);c.bezierCurveTo(906,494,944,486,972,498);
    c.bezierCurveTo(1002,490,1022,514,1014,544);
    c.bezierCurveTo(1020,574,996,594,970,590);
    c.bezierCurveTo(946,604,916,590,910,568);
    c.bezierCurveTo(888,556,882,534,892,520);c.closePath();
    c.fillStyle='#9C5733';c.fill();c.strokeStyle='rgba(74,40,26,.55)';c.lineWidth=2.5;c.stroke();
    /* dark pitted core */
    c.fillStyle='rgba(74,40,26,.55)';
    c.beginPath();c.ellipse(956,544,34,26,.2,0,7);c.fill();
    for(let i=0;i<11;i++){c.fillStyle='rgba(60,32,20,'+(.3+rnd(i)*.4)+')';c.beginPath();c.arc(918+rnd(i)*72,514+rnd(i+3)*58,2.5+rnd(i+4)*4,0,7);c.fill();}
    /* flaking edges */
    for(let i=0;i<5;i++){const x=900+i*26;line(c,x,590+rnd(i)*8,x+8,606+rnd(i)*10,'#A65A32',3);}
    /* rust streaks running down the web */
    for(const x of [918,942,968,992]){line(c,x,588,x+2,640,'rgba(140,72,40,.45)',4);}
    /* water and salt reaching the steel */
    for(let i=0;i<4;i++){const x=820+i*70;line(c,x,430,x,478,'#2589ad',4);fillRR(c,x-4,470,8,12,4,'#2589ad');}
    tagPill(c,'ماء وأملاح ← تآكل',960,700,{s:28,bg:C.red,col:'#fff',a:corA});
    c.save();c.globalAlpha=corA;
    tagPill(c,'منطقة حساسة',1152,556,{s:26,bg:C.red,col:'#fff',h:50,w:210});
    line(c,1082,556,1016,544,rgba(C.red,.8),3.5,[8,7]);
    arrow(c,1022,545,1008,542,C.red,4,10);
    c.restore();
    c.restore();
  }

  /* magnified detail card */
  const coatA=win(12,15,.5);
  const detA=at(9,.5)*(1-at(14,.5));
  if(detA>.01){
    c.save();c.globalAlpha=detA;
    card(c,78,88,520,310,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
    txt(c,L<q(11)?'داخل الوصلة':'تآكل الوصلة',338,124,26,C.ink,{w:800});
    fillRR(c,118,158,440,180,12,'#7C8794',C.ink,4);
    for(const [bx,by] of [[150,190],[526,190],[150,306],[526,306]]){c.fillStyle='#2F3742';c.beginPath();c.arc(bx,by,8,0,7);c.fill();}
    c.save();c.translate(340,248);c.strokeStyle=C.red;c.lineWidth=4;c.lineCap='round';
    const cr=[[[0,0],[-30,-20],[-48,-52]],[[0,0],[-18,26],[-34,58]],[[0,0],[30,16],[52,40]],[[30,16],[64,22]]];
    for(const pts of cr){c.beginPath();pts.forEach((p: any,i: any)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
    c.restore();
    if(corA>.2){
      c.fillStyle='rgba(166,90,50,.26)';c.beginPath();c.ellipse(450,252,52,40,.2,0,7);c.fill();
      c.beginPath();c.moveTo(416,232);c.bezierCurveTo(430,214,462,212,476,226);c.bezierCurveTo(496,232,500,258,488,276);c.bezierCurveTo(478,294,446,292,432,280);c.bezierCurveTo(412,270,406,246,416,232);c.closePath();c.fillStyle='#9C5733';c.fill();
      c.fillStyle='rgba(74,40,26,.5)';c.beginPath();c.ellipse(452,252,22,17,.2,0,7);c.fill();
    }
    if(coatA>.2)line(c,122,170,554,170,C.teal,10);
    line(c,560,330,900,490,rgba(C.orange,.75),3,[10,8]);
    c.restore();
  }

  /* protective coating and drainage */
  if(coatA>.01){
    c.save();c.globalAlpha=coatA;
    line(c,230,435,1690,435,C.teal,12);
    line(c,230,429,1690,429,'rgba(255,255,255,.45)',3);
    label(c,'طبقة حماية',1280,396,{s:28,bg:C.teal,col:'#fff',a:coatA});
    fillRR(c,1470,416,190,16,8,C.steel,C.ink,3);
    fillRR(c,1650,430,18,238,7,C.steel,C.ink,3);
    for(let i=0;i<3;i++){const x=1510+i*50;arrow(c,x,400,x,428,'#2589ad',5,15);}
    label(c,'تصريف المياه',1585,720,{s:26,bg:'#FFFFFF',a:coatA});
    c.restore();
  }

  /* inspection, sensors and a replaceable part */
  const inspA=win(14,18,.5);
  if(inspA>.01){
    c.save();c.globalAlpha=inspA;
    for(const x of [700,960,1220]){
      fillRR(c,x-24,620,48,18,8,C.orange,C.ink,3);
      c.strokeStyle=rgba(C.teal,.55);c.lineWidth=3;
      for(let r=20;r<=58;r+=19){c.beginPath();c.arc(x,629,r,Math.PI*1.12,Math.PI*1.88);c.stroke();}
    }
    const mx=500+860*seg(L,q(14),q(16));
    c.save();c.translate(mx,500);c.strokeStyle=C.orange;c.lineWidth=8;c.beginPath();c.arc(0,0,82,0,7);c.stroke();line(c,58,58,120,120,C.ink,18);c.restore();
    label(c,'فحص دوري وحساسات',960,720,{s:28,bg:C.teal,col:'#fff',a:inspA});
    tagPill(c,'نقاط حساسة',960,560,{s:26,bg:C.red,col:'#fff',a:inspA,h:50,w:210});
    line(c,960,582,960,614,rgba(C.red,.8),3.5,[8,7]);
    arrow(c,960,618,960,632,C.red,4,10);
    c.restore();
  }
  const repA=win(16,19,.5);
  if(repA>.01){
    c.save();c.globalAlpha=repA;
    fillRR(c,420,620,190,72,8,'#B9AE9A',C.ink,4);
    fillRR(c,440+60*at(16,.8),632,86,28,8,C.orange,C.ink,4);
    arrow(c,560,690,680,690,C.teal,7,22);
    label(c,'قطعة قابلة للاستبدال',560,742,{s:27,bg:C.teal,col:'#fff',a:repA});
    c.restore();
  }

  /* life-cycle timeline */
  const lifeA=at(17,.5);
  if(lifeA>.01){
    c.save();c.globalAlpha=lifeA;
    card(c,340,170,1240,190,{r:30,fill:'rgba(255,255,255,.96)',bd:rgba(C.ink,.08)});
    txt(c,'رحلة الجسر لا تنتهي عند الافتتاح',960,206,28,C.ink,{w:800});
    line(c,420,278,1500,278,C.ink,5);
    for(let i=0;i<6;i++){const x=420+i*216;line(c,x,266,x,290,C.ink,4);txt(c,ar(i*10),x,314,20,C.muted,{w:700});}
    tagPill(c,'فحص وصيانة كل عدة سنوات',960,392,{s:25,bg:C.teal,col:'#fff',a:lifeA});
    c.restore();
  }

  const finA=at(19,.6);
  if(finA>.01) tagPill(c,'الاختبار الأخير',960,118,{s:32,bg:C.orange,col:'#fff',a:finA});

  if(L<q(17)) label(c,L<q(12)?'شقوق متنامية':L<q(14)?'طبقة حماية':'الفحص الدوري',960,182,{s:35});
};
