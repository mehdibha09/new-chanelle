DRAW[15]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L), strength=(.18+.82*at(2,3))*(1-.92*at(7,2));
  for(let i=0;i<9;i++){
    const y=234+i*59;
    for(let j=0;j<4;j++){
      const x=((L*370+520*j+43*i)%2100)-180;
      const dy=(i<4?-1:1)*120*Math.exp(-(((x-910)/400)**2));
      arrow(c,x,y+dy,x+132,y+dy+Math.sin(L*3+i)*13,'#77bbd3',5,16);
    }
  }
  c.save();c.translate(960,460+Math.cos(5*L)*45*strength);c.rotate(Math.sin(5*L)*.32*strength);
  const taper=at(7)*134;
  ribbon(c,-460,460,()=>-53,x=>60-100*clamp((Math.abs(x)-460+taper)/Math.max(1,taper)),C.steel,C.ink,6,60);
  line(c,-450,-50,450,-50,C.ink,16);
  for(let x=-300;x<300;x+=100){line(c,x,-42,x+50,45,C.concrete,8);line(c,x+50,45,x+100,-42,C.concrete,8);}
  if(L>=q(10))fillRR(c,-95,60,190,58,12,C.teal,C.ink,5);
  c.restore();
  label(c,L<q(7)?'اهتزاز التوائي':L<q(10)?'مقطع انسيابي':'تخميد الاهتزاز',960,167,{s:32});
  if(at(14))clockFace(c,1580,302,112,L,at(14));
};
