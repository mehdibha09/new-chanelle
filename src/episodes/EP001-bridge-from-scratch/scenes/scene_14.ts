import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, rgba, fillRR, line, arrow, txt, card, bg, truck, deckSide, sun, tagPill,
} from "../../../engine/canvas/index.ts";
import { riverStage, stayed } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q}=cues(sc,L);riverStage(c,L);
  const progress=[1,3,5,7,9,11,12].reduce((a: any,i: any)=>a+at(i,.8),0)/7;
  const span=progress*.94;
  stayed(c,{span,rise:at(0,1),join:L>=q(16)});

  /* deck segments, highlighted as they alternate from side to side */
  const segA=1-at(16,.55);
  if(segA>.02){
    for(const cx of [625,1295]){
      const x0=cx-335*span, x1=cx+335*span, n=Math.max(1,Math.round((x1-x0)/46));
      for(let i=0;i<n;i++){
        const a=x0+(x1-x0)*i/n, b=x0+(x1-x0)*(i+1)/n;
        const hot=(i>=n-2&&Math.floor((L-q(1))/.7)%2===0);
        c.save(); c.globalAlpha=segA;
        fillRR(c,a+2,498,b-a-4,52,2,hot?'#E7B07A':'#D6CCB9',C.ink,3);
        line(c,a+8,510,b-8,510,rgba(C.ink,.18),2);
        c.restore();
      }
    }
  }

  if(L>=q(14)&&L<q(16)){
    const y=660-160*at(14,1.4);
    deckSide(c,939,981,y,54,0);
    for(const x of [945,975])line(c,x,230,x,y,C.dark,3);
    arrow(c,960,405,960,310,C.teal,7,22);
  }
  if(L>q(17))truck(c,215+740*at(17,2),496,.86,{spin:L*6});
  if(at(19))sun(c,1590,242,72,L,at(19));

  /* top view: both construction fronts moving toward the middle */
  const insA=at(0,.45)*(1-at(17,.5));
  if(insA>.02){
    c.save(); c.globalAlpha=insA; c.translate(-40,0);
    card(c,68,102,566,330,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
    txt(c,'منظر من فوق',350,140,28,C.ink,{w:800});
    txt(c,'البناء من الجانبين',350,174,22,C.muted,{w:700});
    const y=256, xL=112, xR=590, cL=284, cR=416, frontL=cL+66*progress, frontR=cR-66*progress;
    /* river band */
    fillRR(c,100,230,480,54,26,'rgba(168,213,226,.55)',null);
    line(c,112,238,590,238,rgba('#2589ad',.45),3);
    line(c,112,278,590,278,rgba('#2589ad',.45),3);
    /* completed deck */
    for(const [a,b] of [[xL,frontL],[frontR,xR]]){
      if(b<=a+.5)continue;
      fillRR(c,a,y-13,b-a,26,3,'#D6CCB9',C.ink,3);
      for(let x=a+16;x<b;x+=20)line(c,x,y-9,x,y+9,rgba(C.ink,.22),2);
    }
    /* towers */
    for(const x of [cL,cR]){fillRR(c,x-7,210,14,92,4,'#4A5360',C.ink,3);fillRR(c,x-16,204,32,9,3,'#3A4350',C.ink,2.5);}
    /* open gap */
    const gap=frontR-frontL;
    if(gap>12){
      fillRR(c,frontL+2,238,gap-4,36,8,'rgba(248,247,243,.8)',null);
      txt(c,'الفجوة',(frontL+frontR)/2,220,20,C.orange,{w:800});
      arrow(c,frontL-20,y+30,(frontL+frontR)/2-8,y+30,C.teal,5,15);
      arrow(c,frontR+20,y+30,(frontL+frontR)/2+8,y+30,C.orange,5,15);
    }else{
      fillRR(c,(frontL+frontR)/2-10,y-13,20,26,3,C.teal,C.ink,3);
      txt(c,'اتصل',(frontL+frontR)/2,220,20,C.teal,{w:800});
    }
    txt(c,'١',frontL-16,y-30,18,C.teal,{w:800});
    txt(c,'٢',frontR+16,y-30,18,C.orange,{w:800});
    txt(c,'الضفة',112,318,18,C.muted,{w:700});
    txt(c,'الضفة',590,318,18,C.muted,{w:700});
    c.restore();
  }

  const altA=at(3,.5)*(1-at(12,.45));
  if(altA>.02) tagPill(c,'نركّب قطعة من كل جانب بالتناوب',960,238,{s:30,bg:C.orange,col:'#fff',a:altA});
};
