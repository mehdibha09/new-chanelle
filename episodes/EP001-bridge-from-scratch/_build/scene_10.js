// A consistent river elevation for the second half of the film.
function riverStage(c,L,level=660){
  valley(c,290,1630,{rim:512,land:'#dec5a6'});
  water(c,290,1630,level,L);
}
function weight(c,x,y){
  line(c,x,y,x,y+60,C.ink,7);
  fillRR(c,x-57,y+45,114,75,12,C.orange,C.ink,5);
  txt(c,'٣٠ طن',x,y+82,26,C.ink);
}
DRAW[9]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L), scour=win(8,14,1.6), sink=win(7,13,.9)*28;
  const level=790-165*at(3,1.5);
  riverStage(c,L,level);
  ribbon(c,290,1630,x=>710+scour*100*Math.exp(-((x-960)**2)/20000),()=>1080,C.sand,C.wood,5,70);
  if(L>q(5))for(let i=0;i<6;i++){
    const x=340+((i*208+L*160)%1120);arrow(c,x,667,x+95,667,'#2589ad',5,14);
  }
  const h=at(0,.8)*(1-at(18,.8));
  if(h>.01){
    fillRR(c,921,702+sink-165*h,78,165*h,4,C.concrete,C.ink,5);
    fillRR(c,876,680+sink,168,38,6,C.steel,C.ink,4);
    for(const x of [900,960,1020])if(at(13))fillRR(c,x-12,717,24,200*at(13),3,C.dark,C.ink,3);
    for(let i=0;i<14;i++)if(at(14))fillRR(c,800+i*23,700-rnd(i)*14,28,24,12,C.steel,C.dark,3);
  }
  deckSide(c,285,1635,500,50,sink);
  if(win(1,3)>.01){dimH(c,290,940,360,'نصف البحر',C.ink,{a:win(1,3)});dimH(c,980,1630,360,'نصف البحر',C.ink,{a:win(1,3)});}
  if(L>q(8)&&L<q(15)){
    const x=1120+60*scour;arrow(c,x,340,1010,656,C.red,6,22);label(c,L<q(13)?'النحر حول الأساس':'خوازيق عميقة',x,307,{s:36});
  }
  if(L>q(15)){
    const x=lerp(380,732,at(15,1.8))+680*at(18,2.4);
    c.save();c.translate(x,level+Math.sin(L*4)*4);fillRR(c,-70,-53,95,48,5,'white',C.ink,4);
    for(let i=0;i<3;i++)fillRR(c,-60+i*27,-43,18,14,2,C.dark);
    fillRR(c,-112,-20,224,40,19,C.orange,C.ink,4);c.restore();
  }
};
