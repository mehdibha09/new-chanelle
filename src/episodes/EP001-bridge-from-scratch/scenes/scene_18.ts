import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, smooth, seg, rgba, fillRR, line, arrow, ribbon, txt, label, badge, bg, truck,
} from "../../../engine/canvas/index.ts";
import { riverStage, stayed } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,win}=cues(sc,L);riverStage(c,L);
  /* riverbed: the foundations have to sit on something solid */
  const bedG=c.createLinearGradient(0,753,0,1080);
  bedG.addColorStop(0,'#D3BF9E');bedG.addColorStop(.30,'#E4D9C7');bedG.addColorStop(1,'#F2EDE3');
  c.save();c.fillStyle=bedG;c.fillRect(250,753,1420,340);c.restore();
  line(c,250,753,1670,753,C.ink,4);
  for(let i=0;i<24;i++){const gx=276+i*58;line(c,gx,762,gx+22,788,rgba('#6B5D4A',.22),3);}
  const x=200+746*seg(L,q(1),q(3))+790*seg(L,q(10),q(13));
  const sag=14*win(3,13,1.2),u=clamp((x-288)/1344);
  stayed(c,{sag,stress:.8*win(5,10)});
  const truckA=(1-smooth(clamp((L-(q(3)-.5))/.7)))+smooth(clamp((L-(q(10)-.4))/.5));
  truck(c,x,496+4*u*(1-u)*sag,.84,{spin:x/25,a:clamp(truckA)});
  if(L<q(2))label(c,'٣٠ طن',x,332,{s:28});

  const tower=x<960?625:1295;
  const step=L<q(2)?0:L<q(3)?1:L<q(4)?2:L<q(5)?3:L<q(6)?4:L<q(7)?5:L<q(8)?6:7;
  const steps=['الإطارات','الطريق','البلاطة','العوارض','الكابلات','الأبراج','الأساسات','الأرض'];
  const bw=126,gp=6,total=steps.length*bw+(steps.length-1)*gp,start=960-total/2;
  for(let i=0;i<steps.length;i++){
    const bx=start+(steps.length-1-i)*(bw+gp),on=i===step&&L<q(8);
    c.save();c.globalAlpha=on?1:.55;
    fillRR(c,bx,92,bw,42,21,on?C.orange:'rgba(255,255,255,.9)',C.ink,2.5);
    txt(c,steps[i],bx+bw/2,113,18,on?'#fff':C.ink,{w:800});
    c.restore();
  }

  if(step===0){
    arrow(c,x-42,496,x-42,540,C.orange,8,20);arrow(c,x+42,496,x+42,540,C.orange,8,20);
  }else if(step===1){
    arrow(c,x-120,486,x+120,486,C.orange,7,20);
  }else if(step===2){
    arrow(c,x-46,506,x-46,548,C.teal,7,18);arrow(c,x+46,506,x+46,548,C.teal,7,18);
  }else if(step===3){
    arrow(c,960,556,700,556,C.teal,7,22);arrow(c,960,556,1220,556,C.teal,7,22);
  }else if(step===4){
    arrow(c,960,500,625,220,C.teal,6,20,[10,8]);
    arrow(c,960,500,1295,220,C.teal,6,20,[10,8]);
  }else if(step===5){
    for(const t of [625,1295])arrow(c,t,220,t,700,C.orange,7,22);
  }else if(step===6){
    for(const t of [625,1295])arrow(c,t,648,t,738,C.red,8,22);
  }else if(step===7){
    for(const t of [625,1295])for(const dx of [-30,0,30]){
      line(c,t+dx,760,t+dx,890,C.red,7);
      arrow(c,t+dx,846,t+dx,886,C.red,7,20);
    }
  }

  /* steel fibres: compression above, tension below */
  const expA=win(8,10,.5);
  if(expA>.01){
    c.save();c.globalAlpha=expA;
    ribbon(c,320,1600,()=>506,()=>518,'rgba(237,49,49,.8)',null,0,40);
    ribbon(c,320,1600,()=>534,()=>546,'rgba(15,118,110,.85)',null,0,40);
    line(c,404,596,470,522,rgba(C.red,.55),2.5,[8,7]);
    line(c,1516,596,1450,540,rgba(C.teal,.55),2.5,[8,7]);
    label(c,'ينضغط',404,610,{s:24,bg:C.red,col:'#fff'});
    label(c,'يتمدد',1516,610,{s:24,bg:C.teal,col:'#fff'});
    c.restore();
  }
  const defA=win(10,12,.5);
  if(defA>.01){
    c.save();c.globalAlpha=defA;
    line(c,300,500,1620,500,rgba(C.ink,.45),3,[14,10]);
    label(c,'انحناء صغير',960,468,{s:26,bg:'#FFFFFF'});
    c.restore();
  }
  if(at(13)){badge(c,960,310,56,true,at(13));label(c,'نجح الاختبار!',960,411,{s:32});}
};
