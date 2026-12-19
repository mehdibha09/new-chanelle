DRAW[17]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);riverStage(c,L);
  const x=200+746*seg(L,q(1),q(3))+790*seg(L,q(10),q(13));
  const sag=14*win(3,13,1.2),u=clamp((x-288)/1344);
  stayed(c,{sag,stress:.8*win(5,10)});
  truck(c,x,496+4*u*(1-u)*sag,1,{spin:x/25});
  if(L<q(2))label(c,'٣٠ طن',x,332,{s:28});
  if(win(2,5))arrow(c,x,286,x,367,C.orange,8,26);
  if(win(3,6))arrow(c,x,504,x,580,C.orange,8,20);
  for(const d of [-1,1]){
    const tower=960+d*335;
    if(win(5,6))arrow(c,960+d*50,480,tower,220,C.red,9,26);
    if(win(6,8))arrow(c,tower,380,tower,690,C.orange,10,28);
  }
  if(at(13)){badge(c,960,310,56,true,at(13));label(c,'نجح الاختبار!',960,411,{s:32});}
};
