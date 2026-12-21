import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, mixHex, ar, line, arrow, txt, label, gauge, pylon,
} from "../../../engine/canvas/index.ts";
import { riverStage, weight, stayed } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q}=cues(sc,L);riverStage(c,L,715);
  const top=206+231*at(1,4)+48*at(5)-337*at(6,2)+72*at(9);
  if(L>=q(10)){stayed(c,{top});return;}
  const tension=clamp(43/Math.max(5,500-top)+.12);
  for(const x of [625,1295]){
    pylon(c,x,760,top,58);line(c,x,top,960,500,mixHex(C.teal,C.red,tension),9);
    arrow(c,960,500,lerp(960,x,.42),lerp(500,top,.42),C.ink,5,22);
  }
  weight(c,960,500);gauge(c,1570,190,54,268,tension,{label:'الشد',ls:32});
  txt(c,ar(Math.round(Math.atan((500-top)/335)*180/Math.PI))+'°',960,376,54,C.ink);
};
