import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, seg, eIO, rgba, fillRR, line, curveQ, arrow, ribbon, poly, txt, label, xmark, card, bg, clockFace, pylon, tagPill,
} from "../../../engine/canvas/index.ts";
import { riverStage } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,win}=cues(sc,L);
  const tacA=at(5,.65)*(1-at(7,.5));

  if(L<q(5)){
    drawWindDeck(c,L,q,at,win);
  }else if(tacA>.02){
    drawTacoma(c,L,q,at,tacA);
  }
  if(L>=q(7)&&L<q(11)){
    drawAeroFix(c,L,q,at,win);
  }
  if(L>=q(11)){
    const a=at(11,.6);
    c.save(); c.globalAlpha=a;
    drawAeroFix(c,L,q,at,win,.6,true);
    /* aircraft-like design */
    const px=1400, py=300;
    c.save(); c.translate(px,py); c.rotate(-.08);
    /* clean side-view light aircraft */
    poly(c,[[-170,-8],[-150,-30],[80,-30],[150,-16],[172,0],[150,16],[80,30],[-150,30],[-170,8]],'#DCE3E8',C.ink,4.5);
    poly(c,[[70,-24],[110,-24],[128,-8],[70,-8]],'#A8E6EA',C.ink,3);
    /* swept main wing seen behind the fuselage */
    poly(c,[[30,0],[-40,-62],[-78,-62],[-18,0]],'#C7D0D7',C.ink,4);
    /* tail fin + stabilizer */
    poly(c,[[-138,-10],[-150,-66],[-172,-66],[-164,-10]],'#C7D0D7',C.ink,4);
    poly(c,[[-160,0],[-190,18],[-160,8]],'#C7D0D7',C.ink,3.5);
    /* engine nacelle under the wing */
    fillRR(c,-8,18,62,18,9,'#B7C2CC',C.ink,3.5);
    line(c,30,-2,105,-2,C.orange,4);
    c.restore();
    label(c,'تصميم هوائي مدروس',960,150,{s:34});
    c.restore();
    if (a > .01) {
      c.save(); c.globalAlpha = a;
      card(c, 1662, 54, 208, 300, { r: 30, fill: 'rgba(255,255,255,.97)', bd: rgba(C.ink, .08) });
      clockFace(c, 1766, 172, 72, L, 1);
      txt(c, 'الوقت', 1766, 302, 26, C.ink, { w: 800 });
      c.restore();
    }
  }
  if(L>=q(12)){
    const a=at(12,.7);
    c.save(); c.globalAlpha=a;
    tagPill(c,'العدو الأخير',960,780,{s:38,bg:C.ink,col:'#fff',a});
    c.restore();
  }
};

function drawWindDeck(c: any,L: any,q: any,at: any,win: any){
  const strength=(.18+.82*at(2,3))*(1-.92*at(7,2));
  for(let i=0;i<9;i++){
    const y=234+i*59;
    for(let j=0;j<4;j++){
      const x=((L*370+520*j+43*i)%2100)-180;
      const dy=(i<4?-1:1)*120*Math.exp(-(((x-910)/400)**2));
      arrow(c,x,y+dy,x+132,y+dy+Math.sin(L*3+i)*13,'#77bbd3',5,16);
    }
  }
  c.save(); c.translate(960,460+Math.cos(5*L)*45*strength); c.rotate(Math.sin(5*L)*.32*strength);
  const taper=at(7)*134;
  ribbon(c,-460,460,()=>-53,(x: any) =>60-100*clamp((Math.abs(x)-460+taper)/Math.max(1,taper)),C.steel,C.ink,6,60);
  line(c,-450,-50,450,-50,C.ink,16);
  for(let x=-300;x<300;x+=100){line(c,x,-42,x+50,45,C.concrete,8);line(c,x+50,45,x+100,-42,C.concrete,8);}
  c.restore();
  label(c,'اهتزاز التوائي',960,167,{s:32});
}

function drawTacoma(c: any,L: any,q: any,at: any,a: any){
  riverStage(c,L,760);
  const t=L-q(5);
  const amp=22*eIO(seg(L,q(5)+.35,q(6)+.4));
  const phase=Math.sin(t*6.2);
  const base=486;
  const deckY=(x: any) =>base+amp*Math.sin((x-960)/180+t*7)*.55+amp*.45*phase*((x-960)/700);
  const cableY=(x: any) =>{
    const u=Math.abs(x-960)/700;
    return 250+230*u*u;
  };
  const fail=eIO(seg(L,q(5)+.8,q(5)+2.4));
  /* cable + hangers */
  for(const [x0,x1] of [[260,520],[520,1400],[1400,1660]]){
    const y0=cableY(x0),y1=cableY(x1);
    if(x0===520&&x1===1400){curveQ(c,x0,y0,960,470,x1,y1,C.ink,10);curveQ(c,x0,y0,960,470,x1,y1,C.orange,4);}
    else{line(c,x0,470,x1,y1,C.ink,9);line(c,x0,470,x1,y1,C.orange,3);}
  }
  if(fail<.4)for(let x=320;x<1640;x+=52)line(c,x,cableY(x),x,deckY(x),C.ink,2.6);
  for(const x of [520,1400])pylon(c,x,760,250,52,{col:'#4A5360'});
  /* deck halves, twisting then falling */
  for(const [x0,x1,piv,dir] of [[260,960,520,-1],[960,1660,1400,1]]){
    c.save();
    if(fail>.01){c.translate(0,220*fail);c.translate(piv,base);c.rotate(dir*.62*fail);c.translate(-piv,-base);}
    ribbon(c,x0,x1,deckY,(x: any) =>deckY(x)+44,'#D6CCB9',C.ink,5,48);
    ribbon(c,x0,x1,(x: any) =>deckY(x)-5,(x: any) =>deckY(x)+1,'#3A3F47',null,0,48);
    c.restore();
  }
  if(fail>.01){
    xmark(c,960,base+18,54,C.red,10);
    for(let i=0;i<5;i++){c.strokeStyle=rgba('#FFFFFF',.85-fail*.1);c.lineWidth=5;c.beginPath();c.arc(960+((i%2)?1:-1)*(120+i*45),760,22+i*13,Math.PI,Math.PI*2);c.stroke();}
  }
  label(c,'تاكوما ناروز',960,180,{s:40,bg:C.red,col:'#fff'});

  /* location map */
  c.save(); c.globalAlpha=a;
  card(c,66,84,500,300,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
  txt(c,'أين حدث؟',316,120,26,C.ink,{w:800});
  fillRR(c,96,148,440,190,22,'#EDF3F4',null);
  poly(c,[[132,196],[238,190],[282,204],[336,198],[368,224],[340,258],[292,268],[264,294],[222,300],[190,276],[154,264],[132,236]],'#D5E0E2','#9DB0B4',3);
  fillRR(c,176,198,14,14,7,C.red,null);
  line(c,183,212,183,254,C.red,3);
  txt(c,'واشنطن',222,218,20,'#8C2B1E',{w:800,align:'left'});
  txt(c,'الولايات المتحدة',316,320,19,C.muted,{w:700});
  txt(c,'١٩٤٠',452,168,24,C.red,{w:800});
  c.restore();
  tagPill(c,'انهار بسبب الرياح',960,252,{s:30,bg:C.ink,col:'#fff',a:at(5,.5)});
}

function drawAeroFix(c: any,L: any,q: any,at: any,win: any,alpha: any=1,hold: any=false){
  const a=alpha*at(7,.55)*(hold?1:(1-at(11,.4)));
  if(a<=.01)return;
  c.save(); c.globalAlpha=a;
  card(c,430,300,1060,340,{r:34,fill:'rgba(255,255,255,.96)',bd:rgba(C.ink,.08)});
  const y=456;
  ribbon(c,540,1380,()=>y,()=>y+74,'#D7DEE4',C.ink,5,40);
  ribbon(c,540,1380,()=>y-6,()=>y+2,'#3A3F47',null,0,40);
  /* tapered fairings */
  poly(c,[[540,y],[470,y+34],[540,y+74]],'#B9C3CB',C.ink,4);
  poly(c,[[1380,y],[1450,y+34],[1380,y+74]],'#B9C3CB',C.ink,4);
  if(!hold && at(8)>.01){
    for(let x=620;x<1320;x+=90){line(c,x,y+8,x+45,y+66,C.orange,5);line(c,x+45,y+66,x+90,y+8,C.orange,5);}
    label(c,'زيادة الصلابة الالتوائية',960,684,{s:28,a:at(8,.5)});
  }
  if(!hold && at(9)>.01){
    c.save();c.strokeStyle=rgba(C.teal,.8);c.lineWidth=4;c.setLineDash([12,9]);c.strokeRect(470,360,1000,220);c.restore();
    for(let i=0;i<7;i++){const yy=390+i*27;curveQ(c,480,yy,700,yy-10,920,yy,C.teal,3);}
    label(c,'اختبار في نفق الرياح',960,706,{s:28,a:at(9,.5)});
  }
  if(!hold && at(10)>.01){
    for(const x of [640,1280]){fillRR(c,x-18,y+82,36,58,10,C.orange,C.ink,4);line(c,x,y+74,x,y+102,C.ink,7);}
    label(c,'مخمّدات',960,642,{s:28,a:at(10,.5)});
  }
  for(let i=0;i<10;i++){const yy=350+i*32;arrow(c,320,yy,430,yy+8,'#77bbd3',4,14);}
  label(c,'حواف انسيابية توجّه الهواء',960,338,{s:30,bg:C.teal,col:'#fff',a:at(7,.4)});
  c.restore();
}
