import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  CX, C, clamp, smooth, eOut, rgba, rr, fillRR, line, arrow, ribbon, poly, txt, bg, beamI, tagPill,
} from "../../../engine/canvas/index.ts";
import { riverStage } from "./shared.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const {at,q,win}=cues(sc,L);
  riverStage(c,L,745);

  const X0=250, X1=1670, CX=960, SPR=775, RX=660, RY=276, TH=54;
  const N=17, dA=Math.PI/N;
  const pt=(a: any,rx: any=RX,ry: any=RY)=>[CX+rx*Math.cos(a), SPR-ry*Math.sin(a)];

  /* cue 1 (635.95): "what if we made it curved from the start" -> arch grows 636.05..638.95 */
  const build = smooth(clamp((L-(q(1)+.1))/2.9));
  /* cue 2 (639.0): the curve is assembled from stone blocks */
  const stoneMix = smooth(clamp((L-q(2))/1.5));
  /* the straight steel girder belongs to cue 0 only */
  const straight = 1-smooth(clamp((L-(q(1)+.15))/1.35));
  const archA = 1-at(11,.75);
  const open = at(8,.9);
  const cabA = at(12,.9);
  /* the deck bends with the arch, then straightens when the new idea starts */
  const deckOpen = open*(1-smooth(clamp((L-q(12))/.9)));

  /* ---------- abutments ---------- */
  for (const [ax,dir] of [[214,-1],[1646,1]]) {
    c.save(); c.translate(dir*open*15,0);
    fillRR(c, ax, 520, 74, 400, 4, '#C8B896', C.ink, 5);
    for (let yy=548; yy<900; yy+=46) line(c, ax+3, yy, ax+71, yy, 'rgba(90,78,62,.32)', 3);
    for (let xx=ax+18; xx<ax+74; xx+=25) line(c, xx, 524, xx, 920, 'rgba(90,78,62,.2)', 2);
    c.restore();
  }

  /* ---------- straight girder bridge (cue 0) ---------- */
  if (straight>.01) {
    c.save(); c.globalAlpha=straight;
    beamI(c, X0+18, X1-18, 508, 132, {lw:4});
    for (let x=X0+60; x<X1-40; x+=92) line(c, x, 556, x+54, 622, 'rgba(255,255,255,.28)', 4);
    arrow(c, CX, 266, CX, 332, C.ink, 9, 26);
    c.restore();
    if (L<q(2)) tagPill(c, 'جسر مستقيم', CX, 240, {s:34, bg:C.ink, col:'#fff', a:straight});
  }

  /* ---------- deck (it sags with the arch once the supports give way) ---------- */
  const deckHalf=(x0: any,x1: any,piv: any,dir: any)=>{
    c.save();
    if (deckOpen>.02) { c.translate(piv,508); c.rotate(dir*.03*deckOpen); c.translate(-piv,-508); }
    ribbon(c, x0, x1, ()=>442, ()=>508, '#D8D0BF', C.ink, 5, 40);
    ribbon(c, x0, x1, ()=>436, ()=>444, '#3A3F47', null, 0, 40);
    line(c, x0, 475, x1, 475, 'rgba(255,255,255,.26)', 3);
    c.restore();
  };
  if (deckOpen<.02) deckHalf(X0, X1, X0, 0);
  else { deckHalf(X0, CX-9, X0, 1); deckHalf(CX+9, X1, X1, -1); }

  /* ---------- wooden centering under the ring while it closes ---------- */
  const scafA = smooth(clamp((L-q(1))/.3))*(1-smooth(clamp((L-(q(2)-.35))/.55)));
  if (scafA>.01) {
    c.save(); c.globalAlpha=scafA;
    for (const rr of [28, 78]) {
      c.beginPath();
      for (let i=0;i<=N*2;i++){ const p=pt(i*dA/2, RX-rr, RY-rr); i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]); }
      c.strokeStyle='#8B6B43'; c.lineWidth=9; c.lineCap='round'; c.stroke();
    }
    for (let i=1;i<N;i+=2) {
      const p=pt(i*dA, RX-6, RY-6), qq=pt(i*dA, RX-84, RY-84);
      line(c, p[0],p[1], qq[0],qq[1], '#8B6B43', 6);
    }
    for (const x of [430,1490]) {
      const u=clamp((x-CX)/RX,-1,1), yy=SPR-(RY-84)*Math.sqrt(Math.max(0,1-u*u));
      line(c, x, yy, x, 814, '#8B6B43', 10);
      line(c, x-5, yy, x-5, 814, 'rgba(255,255,255,.18)', 3);
    }
    tagPill(c, 'سقالات مؤقتة', 960, 776, {s:25, bg:'#8B6B43', col:'#fff', a:scafA});
    c.restore();
  }

  /* ---------- arch: wall, then voussoirs ---------- */
  if (archA>.01) {
    c.save(); c.globalAlpha=archA;

    const wallA = smooth(clamp((build-.22)/.46))*(1-open);
    if (wallA>.01) {
      c.save(); c.globalAlpha=wallA;
      c.beginPath(); c.moveTo(X1,508); c.lineTo(X0,508);
      for (let i=N;i>=0;i--){ const p=pt(i*dA, RX+TH, RY+TH); c.lineTo(p[0], Math.max(508,p[1])); }
      c.closePath();
      c.fillStyle='#D8C5A3'; c.fill();
      c.strokeStyle=C.ink; c.lineWidth=4; c.stroke();
      c.save(); c.clip();
      for (let yy=544; yy<812; yy+=32) line(c, 200, yy, 1720, yy, 'rgba(107,93,74,.2)', 2.5);
      for (let i=1;i<N;i++){ const p=pt(i*dA, RX+TH, RY+TH); line(c, p[0], 508, p[0], Math.max(508,p[1]), 'rgba(107,93,74,.26)', 2.5); }
      c.restore(); c.restore();
    }

    for (let i=0;i<N;i++) {
      const a0=i*dA, a1=(i+1)*dA;
      const e = eOut(clamp((build - i*.026)/.5));
      if (e<=.01) continue;
      const p0=pt(a0), p1=pt(a1), o0=pt(a0,RX+TH,RY+TH), o1=pt(a1,RX+TH,RY+TH);
      const m=[(p0[0]+p1[0]+o0[0]+o1[0])/4, (p0[1]+p1[1]+o0[1]+o1[1])/4];
      c.save();
      c.globalAlpha=e;
      /* when the supports give way the two halves hinge down about their springings
         and the crown drops, opening a V at the top of the arch */
      const leftHalf = m[0] < CX;
      c.translate(leftHalf?300:1620, SPR);
      c.rotate((leftHalf?1:-1)*.14*open);
      c.translate(leftHalf?-300:-1620, -SPR);
      c.translate(m[0], m[1]+(1-e)*26);
      c.scale(.86+.14*e, .86+.14*e);
      c.translate(-m[0], -m[1]);
      poly(c, [[p0[0],p0[1]],[p1[0],p1[1]],[o1[0],o1[1]],[o0[0],o0[1]]], i%2?'#D3C09D':'#E0CEAE', C.ink, 4);
      line(c,(p0[0]+o0[0])/2,(p0[1]+o0[1])/2,(p1[0]+o1[0])/2,(p1[1]+o1[1])/2,'rgba(107,93,74,.26)',2);
      c.restore();
    }
    /* the hinge crack that opens at the crown */
    if (open>.12) {
      c.save(); c.globalAlpha=clamp((open-.12)/.5);
      c.strokeStyle=C.red; c.lineWidth=7; c.lineCap='round';
      c.beginPath(); c.moveTo(CX-16,475); c.lineTo(CX-3,502); c.lineTo(CX-11,526); c.lineTo(CX+2,556);
      c.moveTo(CX+16,475); c.lineTo(CX+4,506); c.lineTo(CX+13,532); c.lineTo(CX+1,562);
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  /* ---------- load travels through the stones (cue 3-6) ---------- */
  const la = at(3,.55)*(1-at(7,.5));
  if (la>.01) {
    c.save(); c.globalAlpha=la;
    arrow(c, CX, 356, CX, 426, C.orange, 10, 30);
    for (let i=1;i<N;i+=3) {
      const p0=pt(i*dA, RX-24, RY-24), p1=pt((i+1)*dA, RX-24, RY-24);
      arrow(c, p0[0],p0[1],p1[0],p1[1], C.teal, 7, 18);
      const q0=pt((i+1)*dA, RX-24, RY-24), q1=pt((i+2)*dA, RX-24, RY-24);
      arrow(c, q0[0],q0[1],q1[0],q1[1], C.teal, 7, 18);
    }
    tagPill(c,'الحمل ينتقل بالضغط عبر الحجر', CX, 294, {s:33, bg:C.teal, col:'#fff', a:la});
    c.restore();
  }

  /* ---------- outward thrust and the opening of the arch (cue 7-9) ---------- */
  const thA = at(7,.55)*(1-at(8,.5));
  if (thA>.02) {
    c.save(); c.globalAlpha=thA;
    arrow(c, 372, 786, 214, 786, C.red, 11, 34);
    arrow(c, 1548, 786, 1706, 786, C.red, 11, 34);
    tagPill(c,'دفع إلى الخارج', CX, 616, {s:36, bg:C.red, col:'#fff', a:thA});
    c.restore();
  }
  const colA = at(8,.7)*(1-at(10,.5));
  if (colA>.02) {
    c.save(); c.globalAlpha=colA;
    tagPill(c,'ينفتح القوس وينهار', CX, 716, {s:30, bg:C.ink, col:'#fff', a:colA});
    c.restore();
  }

  /* ---------- not right for every site (cue 9-10) ---------- */
  const limA = win(9,11,.45);
  if (limA>.02) tagPill(c,'ليس مناسبًا لكل موقع', CX, 270, {s:34, bg:C.ink, col:'#fff', a:limA});

  /* ---------- flip the idea: compression -> tension (cue 12-13) ---------- */
  if (cabA>.01) {
    c.save(); c.globalAlpha=cabA;
    const topY=250;
    /* two tower piers in the river + clean pylons above deck */
    for (const x of [470,1450]) {
      fillRR(c, x-46, 646, 92, 304, 6, '#C8B896', C.ink, 5);
      for (let yy=678; yy<930; yy+=40) line(c, x-42, yy, x+42, yy, 'rgba(90,78,62,.28)', 3);
      fillRR(c, x-34, topY, 68, 150, 8, '#4A5360', C.ink, 5);
      fillRR(c, x-42, topY-12, 84, 16, 5, '#20242A', C.ink, 3);
      /* stay cables fan down to the deck, both sides */
      for (const d of [-1,1]) for (let j=1;j<=4;j++) {
        const xx=x+d*j*78;
        if (xx<300||xx>1620) continue;
        line(c, x, topY+22, xx, 452, 'rgba(32,36,42,.65)', 3);
      }
    }
    /* continuous deck spanning from abutment to abutment */
    ribbon(c, 214, 1706, ()=>450, ()=>516, '#D8D0BF', C.ink, 5, 40);
    ribbon(c, 214, 1706, ()=>444, ()=>452, '#3A3F47', null, 0, 40);
    line(c, 230, 483, 1690, 483, 'rgba(255,255,255,.55)', 3);
    /* a load sitting on the deck */
    fillRR(c, CX-72, 392, 144, 58, 10, C.orange, C.ink, 5);
    txt(c,'٣٠ طن', CX, 427, 24, C.ink);
    arrow(c, CX, 328, CX, 384, C.ink, 9, 26);
    arrow(c, 400, 483, 256, 483, C.red, 9, 26);
    arrow(c, 1520, 483, 1664, 483, C.red, 9, 26);
    tagPill(c,'شدّ في الكابلات بدل ضغط في الحجر', CX, 610, {s:29, bg:C.ink, col:'#fff', a:cabA, h:56, w:430});
    tagPill(c,'نقلب الفكرة: شد بدل ضغط', CX, 206, {s:33, bg:C.orange, col:'#fff', a:cabA});
    c.restore();
  }
};
