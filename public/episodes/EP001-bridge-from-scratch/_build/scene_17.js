DRAW[16]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);
  if(L<q(8)){
    const bend=(.8*at(1)-1.4*at(3)+1.4*at(4)+at(5)*Math.sin(10*L)*.58)*(1-at(6));
    for(const d of [-1,1]){
      c.save();c.translate(960+d*60*at(6),460+100*at(6));c.rotate(d*bend);
      line(c,0,0,d*315,0,C.dark,30);line(c,0,-5,d*315,-5,C.line,9);c.restore();
    }
    if(at(6))xmark(c,960,490,60,C.red,10);
    label(c,'التعب المعدني',960,218,{s:36});return;
  }
  beamI(c,300,1620,446,181);truck(c,365+L*224%1170,445,1.25,{spin:L*9});
  const damage=at(9,3)*(1-at(12));
  for(let j=0;j<7;j++)line(c,960+(j%2)*20,620-j*21*damage,960+(1-j%2)*20,620-(j+1)*21*damage,rgba(C.red,damage),7);
  if(L>=q(12))line(c,300,637,1620,637,C.teal,12);
  if(L>=q(14)){
    const x=500+850*at(14,4);c.beginPath();c.arc(x,545,84,0,Math.PI*2);c.strokeStyle=C.orange;c.lineWidth=9;c.stroke();line(c,x+60,605,x+130,675,C.dark,19);
  }
  label(c,L<q(12)?'شقوق متنامية':L<q(14)?'طبقة حماية':'الفحص الدوري',960,182,{s:35});
};
