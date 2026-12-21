import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, rnd, rgba, fillRR, line, arrow, ribbon, txt, label, dimH, valley, water, beamI,
} from "../../../engine/canvas/index.ts";
import { riverStage, weight } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,off,win}=cues(sc,L), sink=win(7,13,.9)*28;
  const scour=smooth(seg(L,q(10),q(12)))*off(14,1.6);
  const level=790-165*at(3,1.5);
  const h=at(0,.8);
  riverStage(c,L,level);
  /* riverbed with scour hole */
  ribbon(c,290,1630,(x: any) =>730+scour*130*Math.exp(-((x-960)**2)/22000),()=>1080,C.sand,C.wood,5,70);
  line(c,300,870,1620,870,'rgba(120,90,50,.12)',3);
  line(c,300,960,1620,960,'rgba(120,90,50,.12)',3);
  /* flow arrows — skip the pier so none pass through it */
  if(L>q(5)){
    const pierOn=h>.5;
    for(let i=0;i<6;i++){
      const x=340+((i*208+L*160)%1120);
      if(pierOn&&x+110>890&&x<1030)continue;
      arrow(c,x,680,x+95,680,'#2589ad',5,14);
    }
    if(pierOn&&L>q(8)&&L<q(14)){
      arrow(c,846,662,894,662,'#1E7FA3',6,16);
      arrow(c,1026,662,1074,662,'#1E7FA3',6,16);
    }
  }
  /* end abutments */
  fillRR(c,238,496,86,92,6,'#B9B2A3',C.ink,4.5);
  fillRR(c,1596,496,86,92,6,'#B9B2A3',C.ink,4.5);
  /* centre pier: footing, piles, shaft and cap */
  if(h>.01){
    const base=696+sink, top=base-144*h;
    if(at(13)>0.01)for(const x of [900,960,1020])fillRR(c,x-12,base+18,24,215*at(13),4,C.dark,C.ink,3);
    fillRR(c,868,base,184,38,8,'#3A4350',C.ink,4.5);
    fillRR(c,921,top,78,144*h,4,C.concrete,C.ink,4.5);
    line(c,936,top+14,936,base-8,'rgba(255,255,255,.32)',3);
    for(let yy=top+36;yy<base-12;yy+=36)line(c,924,yy,996,yy,'rgba(32,36,42,.14)',2);
    const capA=clamp(h*2);
    fillRR(c,902,top-26,116,30*capA,6,'#A8A399',C.ink,4);
    if(at(14)>0.01)for(let i=0;i<15;i++)fillRR(c,790+i*23,720-rnd(i)*14,28,24,12,'#8E949C',C.dark,3);
  }
  /* bridge deck: abutment bearings, steel girder, concrete slab, asphalt */
  beamI(c,274,1646,484,44,{sag:0,flange:'#5E6876',web:'#7C8794',lw:3.5,tf:10,tw:6});
  fillRR(c,268,466,1384,20,3,C.concrete,C.ink,3.5);
  fillRR(c,274,462,1372,8,2,'#3A3F47',null,0);
  if(win(1,3)>.01){dimH(c,290,940,360,'نصف البحر',C.ink,{a:win(1,3)});dimH(c,980,1630,360,'نصف البحر',C.ink,{a:win(1,3)});}
  if(L>q(8)&&L<q(15)){
    const x=1120+60*scour;
    arrow(c,x,340,1012,L<q(10)?652:696+sink+8,C.red,6,22);
    label(c,L<q(10)?'تيار أسرع حول الدعامة':'النحر حول الأساس',x,307,{s:36});
  }
  if(L>q(15)){
    const x=lerp(380,732,at(15,1.8))+680*at(18,2.4);
    c.save();c.translate(x,level+Math.sin(L*4)*4);fillRR(c,-70,-53,95,48,5,'white',C.ink,4);
    for(let i=0;i<3;i++)fillRR(c,-60+i*27,-43,18,14,2,C.dark);
    fillRR(c,-112,-20,224,40,19,C.orange,C.ink,4);c.restore();
  }
};
