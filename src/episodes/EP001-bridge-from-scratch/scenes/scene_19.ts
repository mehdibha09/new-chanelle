import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, fillRR, txt, truck, sheet,
} from "../../../engine/canvas/index.ts";
import { riverStage, stayed } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q}=cues(sc,L), vanish=at(3,.8),wings=at(4,1),flight=at(6,3);
  riverStage(c,L);if(vanish<1){c.save();c.translate(0,660*vanish);stayed(c);c.restore();}
  if(L<q(8)){
    c.save();c.translate(1750-790*at(1,2)-1190*flight,0);c.scale(-1,1);
    truck(c,0,495+109*vanish-170*wings-200*flight,1+.55*wings,{wings,prop:at(5)*L*35,spin:L*3,shadow:!vanish,rot:-.14*flight});
    c.restore();
    txt(c,'؟',960,278,112,C.orange,{a:1-wings});
  }else{
    const end=at(14);
    txt(c,L<q(10)?'شكراً للمشاهدة':L<q(12)?'الركيزة':L<q(15)?'مهدي':'من الصفر',960,300,124,C.ink,{w:900});
    fillRR(c,748,422,424,12,6,C.orange);
    sheet(c,960,566,350,178,-.08*end,{});
  }
};
