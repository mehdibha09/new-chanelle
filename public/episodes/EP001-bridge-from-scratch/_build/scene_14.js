DRAW[13]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);riverStage(c,L);
  const progress=[1,3,5,7,9,11,12].reduce((a,i)=>a+at(i,.8),0)/7;
  stayed(c,{span:progress*.94,rise:at(0,1),join:L>=q(16)});
  if(L>=q(14)&&L<q(16)){
    const y=660-160*at(14,1.4);
    deckSide(c,939,981,y,54,0);
    for(const x of [945,975])line(c,x,230,x,y,C.dark,3);
    arrow(c,960,405,960,310,C.teal,7,22);
  }
  if(L>q(17))truck(c,215+740*at(17,2),496,.86,{spin:L*6});
  if(at(19))sun(c,1590,242,72,L,at(19));
};
