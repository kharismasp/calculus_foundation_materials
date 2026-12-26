(() => {
  'use strict';
  window.UniversityVisuals=({B,palette,number,panel,surface,plot,line,dot})=>{
    const amber='#a45e22';
    const math=s=>'⟦'+s+'⟧';
    const fmt=(x,d=3)=>number(x,d);
    const frame=(xmin,xmax,ymin,ymax,xticks,yticks)=>({xmin,xmax,ymin,ymax,xticks,yticks});
    const plotter=(p,axes,draw)=>surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,axes,scales=>draw(ctx,scales)));
    const hollow=(ctx,x,y,color=palette.teal)=>{
      dot(ctx,x,y,color,5.2);dot(ctx,x,y,'white',3.2);
    };

    function approach(root){
      const p=panel(root,B('Shrink the step. Compare the two coloured heights, then look at the value at zero.',
        'Kecilkan langkah. Bandingkan tinggi kedua titik berwarna, lalu lihat nilai tepat di nol.'),
        B('Left and right approaches to zero on three different graphs.','Pendekatan dari kiri dan kanan ke nol pada tiga grafik.'));
      let mode=0,d=.4;
      const values=[.8,.4,.2,.1,.04,.01];
      const defs=[
        {left:x=>2+x,right:x=>2+x,left0:2,at:3.5},
        {left:x=>2+x/2,right:x=>1+x*x/3,left0:2,at:1},
        {left:x=>1/x,right:x=>1/x}
      ];
      const axes=frame(-1.3,1.3,-5.3,5.4,[-1,0,1],[-4,-2,0,1,2,4]);
      const render=plotter(p,axes,(ctx,{X,Y,curve})=>{
        const m=defs[mode],edge=mode===2?.04:0;
        curve(m.left,-1.3,-edge,palette.teal);
        curve(m.right,edge,1.3,amber);
        if(mode!==2){
          hollow(ctx,X(0),Y(m.left0));
          dot(ctx,X(0),Y(m.at),palette.dark,5);
        }
        for(const [x,f,color] of [[-d,m.left,palette.teal],[d,m.right,amber]]){
          const y=f(x);
          if(y>=axes.ymin&&y<=axes.ymax)dot(ctx,X(x),Y(y),color,5);
        }
      });
      function update(){
        const m=defs[mode];
        render();
        let read=B('Left','Kiri')+' '+math('f('+fmt(-d)+')='+fmt(m.left(-d),5))+' · '+B('Right','Kanan')+' '+math('f('+fmt(d)+')='+fmt(m.right(d),5))+'. ';
        read+=mode===2?B('The heights keep moving outside the graph window.','Tingginya terus bergerak keluar dari jendela grafik.'):
          B('The value at zero is','Nilai tepat di nol adalah')+' '+math('f(0)='+fmt(m.at))+'.';
        p.say(read);
      }
      p.legend([[B('From the left','Dari kiri'),palette.teal],[B('From the right','Dari kanan'),amber]]);
      p.choices([[0,B('Hole','Lubang')],[1,B('Jump','Lompatan')],[2,B('Asymptote','Asimtot')]],0,x=>{mode=x;update();});
      p.range(B('Distance to zero','Jarak ke nol'),0,5,1,1,i=>{d=values[i];update();},i=>fmt(values[i]));
      update();
    }

    return {'10.0':approach};
  };
})();
