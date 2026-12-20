// Shared cable-stayed bridge, with optional construction and deflection.
function stayed(c,{top=186,span=1,rise=1,sag=0,stress=0,join=true,visible=1}={}){
  for(const x of [625,1295]){
    pylon(c,x,755,755-(755-top)*rise,57);
    fillRR(c,x-88,706,176,46,6,C.dark,C.ink,4);
    for(const d of [-1,1])for(let j=1;j<=7;j++){
      const r=j*46;if(r>335*span)continue;
      const xx=x+r*d;
      line(c,x,top+14+(7-j)*22,xx,496+sag*(1-((xx-960)/670)**2),mixHex('#ce7026','#ed3131',stress),5);
    }
    if(!join&&span>.03)deckSide(c,x-335*span,x+335*span,500,55,0);
  }
  if(join&&visible>.01){c.save();c.globalAlpha=visible;deckSide(c,288,1632,500,54,sag);c.restore();}
}
DRAW[11]=(c,L,S,sc)=>{
  const {q,at,win}=cues(sc,L);riverStage(c,L,685);
  if(L>=q(17)){stayed(c);label(c,'جسر مدعوم بالكوابل المائلة',960,226,{s:31});return;}
  const lift=at(6,1.4), y=320-lift*140, drop=155*at(2)+42*at(10);
  const cable=x=>y+drop*(1-((x-960)/520)**2);
  for(const x of [440,1480]){
    pylon(c,x,765,y,55);
    if(at(6))line(c,x,y,x===440?155:1765,500,C.dark,10);
    if(L>=q(11))fillRR(c,x===440?95:1700,473,132,80,9,C.steel,C.ink,4);
  }
  ribbon(c,440,1480,cable,x=>cable(x)+10,L<q(5)?C.wood:C.steel,C.ink,3,72);
  if(L<q(7))weight(c,960,cable(960));
  else{
    for(let x=470;x<1480;x+=70)line(c,x,cable(x)+10,x,500,C.orange,4);
    deckSide(c,285,1635,500,50,0);
  }

  /* the main cable must end in a massive anchor */
  const anchA=at(12,.7), anchTag=smooth(clamp((L-q(12)-.35)/.55))*(1-at(14,.3));
  if(anchA>.01){
    c.save(); c.globalAlpha=anchA;
    for(const [tx,ax] of [[440,154],[1480,1766]]){
      const dir=tx<960?-1:1;
      curveQ(c,tx,y,tx+dir*168,420,ax,505,C.ink,9,'round');
      curveQ(c,tx,y,tx+dir*168,420,ax,505,C.orange,4,'round');
      fillRR(c,ax-54,480,108,142,10,'#B9AE9A',C.ink,5);
      for(let yy=508;yy<612;yy+=34)line(c,ax-50,yy,ax+50,yy,rgba('#6B5D4A',.28),3);
      arrow(c,ax,632,ax,702,C.red,8,22);
      label(c,'مرساة',ax,742,{s:28,bg:C.red,col:'#fff'});
    }
    c.restore();
    tagPill(c,'المراسي تنقل الشد إلى الأرض',960,274,{s:32,bg:C.red,col:'#fff',a:anchTag});
  }

  /* cable cross-section card: one solid bar -> thousands of wires */
  const cardA=at(14,.55)*(1-at(17,.45));
  if(cardA>.01){
    c.save(); c.globalAlpha=cardA;
    card(c,690,64,540,330,{r:32,fill:'#FFFFFF',bd:rgba(C.ink,.08)});
    txt(c,'مقطع الكابل',960,104,30,C.ink,{w:800});
    const bundle=at(16,.75);
    if(bundle<.5){
      fillRR(c,760,170,400,62,16,'#9AA3AE',C.ink,5);
      xmark(c,960,201,54,C.red,10);
      txt(c,'قطعة فولاذ واحدة؟',960,270,26,C.muted,{w:700});
      txt(c,'التصنيع والنقل صعبان',960,314,25,C.red,{w:700});
    }else{
      const cx=960, cy=196, R=10;
      for(const [dx,dy] of [[0,0],[-18,0],[18,0],[-9,-16],[9,-16],[-9,16],[9,16],[-27,-16],[-27,16],[27,-16],[27,16],[-36,0],[36,0],[-18,-32],[18,-32],[-18,32],[18,32],[0,-32],[0,32]]){
        c.fillStyle='#AEB6C0';c.beginPath();c.arc(cx+dx,cy+dy,R,0,7);c.fill();
        c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
      }
      c.strokeStyle=C.orange;c.lineWidth=3;c.setLineDash([8,7]);c.beginPath();c.arc(cx-36,cy,24,0,7);c.stroke();c.setLineDash([]);
      txt(c,'آلاف الأسلاك الرفيعة',960,286,27,C.ink,{w:800});
      txt(c,'كل سلك يحمل جزءاً صغيراً من الحمل',960,326,23,C.muted,{w:700});
    }
    c.restore();
    line(c,744,394,818,470,rgba(C.orange,.7),3,[10,8]);
  }
};
