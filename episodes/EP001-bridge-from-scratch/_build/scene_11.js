DRAW[10]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);riverStage(c,L,745);
  const flip=at(12,1.1), slip=win(8,10)*56;
  const y=x=>576+(1-2*flip)*(148*((x-960)/670)**2-122)+slip;
  for(let i=0;i<26;i++){
    const x=290+i*1340/26;
    c.save();c.translate(0,220*(1-at(2,1.3)));c.globalAlpha=.28+.72*at(2);
    ribbon(c,x,x+51.5,y,u=>y(u)+58,i%2?'#d9bb94':'#eccfa4',C.ink,4,6);c.restore();
    if(i%3===1&&at(2)>.98&&flip<.1)line(c,x+20,440,x+20,y(x+20),C.dark,10);
  }
  if(flip<.98){
    for(const x of [230,1630])fillRR(c,x,432,60,178,4,C.concrete,C.ink,4);
    deckSide(c,230,1690,398,44,slip);
  }
  if(L>q(3)&&L<q(12)){
    truck(c,960,394+slip,1.1);arrow(c,960,151,960,246,C.orange,9,30);
    for(const d of [-1,1]){
      for(let j=0;j<4;j++){const x=960+d*(40+j*140+L*50%60);arrow(c,x,y(x)+28,x+d*94,y(x+d*94)+28,C.red,7,21);}
      if(at(6))arrow(c,960+d*659,645,960+d*(663+at(7)*220),645,C.red,12,30);
    }
    label(c,L<q(6)?'ضغط':'دفع جانبي',1300,280,{s:36});
  }
};
