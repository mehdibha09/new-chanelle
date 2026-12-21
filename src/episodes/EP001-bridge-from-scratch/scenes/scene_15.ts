import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, lerp, seg, fillRR, line, arrow, label, xmark, dimH, valley, truck, deckSide, sun,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,win}=cues(sc,L), expand=at(1,2), gap=110-92*expand+40*at(6);
  sun(c,1500,220,80,L,1);valley(c,350,1570,{rim:512});
  for(const d of [-1,1]){
    const edge=960+d*gap/2;
    deckSide(c,d<0?340:edge,d<0?edge:1580,500,80,0);
    const x=960+d*525;
    fillRR(c,x-100,628,200,125,4,C.concrete,C.ink,4);
    for(let j=-1;j<=1;j++)fillRR(c,x+j*52-21-d*at(5)*20,582,44,44,22,C.steel,C.ink,4);
    arrow(c,x,420,x-d*(80+110*expand),420,C.orange,9,22);
    if(at(4)&&L<q(5))xmark(c,x,602,66,C.red,10);
  }
  dimH(c,740,1180,336,'≈ ٥٠ سم لكل كيلومتر',C.ink,{a:win(2,6),s:32});
  if(L>=q(6)){
    fillRR(c,922,496,76,48,4,C.dark,C.ink,4);
    for(let i=0;i<6;i++)line(c,930+i*12,505,930+i*12,535,C.orange,5);
    const x=lerp(465,1460,seg(L,q(7),q(10)));
    truck(c,x,495-6*Math.exp(-(((Math.abs(x-960)-62)/14)**2)),1,{spin:x/25});
    if(win(8,9))label(c,'تك ... تك',960,264,{s:40});
  }
};
