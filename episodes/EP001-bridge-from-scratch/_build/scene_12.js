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
  const {q,at}=cues(sc,L);riverStage(c,L,685);
  if(L>=q(17)){stayed(c);label(c,'جسر مدعوم بالكوابل',960,226,{s:31});return;}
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
  if(L>=q(12)){
    fillRR(c,806,115,308,100,30,'white',C.line,3);
    const n=L<q(15)?1:9;
    for(let i=0;i<n;i++)line(c,840,165+(i-(n-1)/2)*8,1080,165+(i-(n-1)/2)*8,C.steel,n===1?55:5);
  }
};
