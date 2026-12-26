(() => {
  'use strict';

  window.ContinuationVisuals=({B,palette,number,panel,surface,plot,line,dot})=>{
    const amber='#a45e22';
    const tau=2*Math.PI;

    function limit(root){
      const p=panel(root,B('Move the second point towards the first. Try smaller steps on both sides.',
        'Dekatkan titik kedua ke titik pertama. Coba langkah yang makin kecil dari kiri dan kanan.'),
        B('Secant line through two points on a parabola.','Garis sekan yang melewati dua titik pada parabola.'));
      const sizes=[1,.5,.25,.1,.05,.01,.001];
      let side=1,step=2;
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-.45,xmax:2.65,ymin:-.7,ymax:6.4,xticks:[0,1,2],yticks:[0,1,2,3,4,5,6]
      },({X,Y,curve})=>{
        const x=1+side*sizes[step],m=1+x;
        curve(z=>z*z);
        curve(z=>1+m*(z-1),-.45,2.65,amber,2,[5,4]);
        dot(ctx,X(1),Y(1));dot(ctx,X(x),Y(x*x),amber);
      }));
      function update(){
        render();
        const h=side*sizes[step];
        p.say(B('Step ⟦h='+number(h)+'⟧ · Secant slope ⟦'+number(2+h)+'⟧.',
          'Langkah ⟦h='+number(h)+'⟧ · Gradien sekan ⟦'+number(2+h)+'⟧.'));
      }
      p.legend([['⟦y=x^2⟧',palette.teal],[B('Secant','Garis sekan'),amber,true]]);
      p.choices([['left',B('From the left','Dari kiri')],['right',B('From the right','Dari kanan')]],'right',
        sideName=>{side=sideName==='right'?1:-1;update();});
      p.range(B('Step size','Besar langkah'),0,6,1,step,value=>{step=value;update();},i=>number(sizes[i]));
      update();
    }

    const trig=[
      {name:'sin x',f:Math.sin,d:Math.cos,fMath:'\\sin x',dMath:'\\cos x'},
      {name:'cos x',f:Math.cos,d:x=>-Math.sin(x),fMath:'\\cos x',dMath:'-\\sin x'}
    ];
    const exponential=[
      {name:'eˣ',f:Math.exp,d:Math.exp,fMath:'e^x',dMath:'e^x'},
      {name:'e⁻ˣ',f:x=>Math.exp(-x),d:x=>-Math.exp(-x),fMath:'e^{-x}',dMath:'-e^{-x}'},
      {name:'ln x',f:Math.log,d:x=>1/x,fMath:'\\ln x',dMath:'1/x',from:.08,minAt:.2}
    ];
    const product=[
      {name:'xe⁻ˣ',f:x=>x*Math.exp(-x),d:x=>(1-x)*Math.exp(-x),fMath:'xe^{-x}',dMath:'(1-x)e^{-x}'},
      {name:'ln(x) / x',f:x=>Math.log(x)/x,d:x=>(1-Math.log(x))/(x*x),fMath:'\\ln x/x',dMath:'(1-\\ln x)/x^2',from:.09,minAt:.24}
    ];
    const rawIntegral=[
      {name:'cos x',f:Math.sin,d:Math.cos,fMath:'\\sin x',dMath:'\\cos x'},
      {name:'sin x',f:x=>-Math.cos(x),d:Math.sin,fMath:'-\\cos x',dMath:'\\sin x'}
    ];
    const byParts=[
      {name:['Parts','Integral parsial'],f:x=>x*Math.sin(x)+Math.cos(x),d:x=>x*Math.cos(x),fMath:'x\\sin x+\\cos x',dMath:'x\\cos x'},
      {name:['Partial fractions','Pecahan parsial'],f:x=>.5*Math.log(x/(x+2)),d:x=>1/(x*(x+2)),fMath:'\\tfrac12\\ln\\!\\big(\\tfrac{x}{x+2}\\big)',dMath:'\\frac1{x(x+2)}',from:.08,minAt:.25}
    ];
    function tangentLab(root,options){
      const {models,initial,frame,bounds,intro,integral=false}=options;
      const p=panel(root,intro,B('Function overlay with a tangent at the selected x-coordinate.',
        'Grafik fungsi dengan garis singgung di koordinat x yang dipilih.'));
      let index=0,x=initial,slider;
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,frame,({X,Y,curve})=>{
        const m=models[index],y=m.f(x),slope=m.d(x);
        curve(m.d,m.from??frame.xmin,frame.xmax,palette.mauve,2,[4,3]);
        curve(m.f,m.from??frame.xmin,frame.xmax);
        curve(v=>y+slope*(v-x),x-1.15,x+1.15,amber,1.8);
        line(ctx,[[X(x),Y(y)],[X(x),Y(slope)]],palette.axis,1,[4,4]);
        dot(ctx,X(x),Y(y));
        dot(ctx,X(x),Y(slope),palette.mauve);
      }));
      function update(){
        const m=models[index];
        const a=integral?'F':'f',b=integral?'f':"f'";
        p.legend([['⟦'+a+'(x)='+m.fMath+'⟧',palette.teal],['⟦'+b+'(x)='+m.dMath+'⟧',palette.mauve,true],[B('Tangent','Garis singgung'),amber]]);
        p.say(B('At','Pada')+' ⟦x='+number(x,2)+'⟧ · '+B('height','tinggi')+' ⟦'+number(m.f(x))+'⟧ · '+B('tangent slope','gradien garis singgung')+' ⟦'+number(m.d(x))+'⟧.');
        render();
      }
      p.choices(models.map((m,i)=>[i,Array.isArray(m.name)?B(...m.name):m.name]),0,value=>{
        index=value;
        slider.min=models[index].minAt??bounds[0];
        slider.value=Math.max(+slider.min,x);
        slider.dispatchEvent(new Event('input'));
      });
      slider=p.range(B('Point','Titik')+' x',...bounds,.01,initial,value=>{x=value;update();});
      update();
    }
    const waveFrame={xmin:-.32,xmax:6.6,ymin:-1.65,ymax:1.65,xticks:[0,1,2,3,4,5,6],yticks:[-1,0,1]};
    const growthFrame={xmin:-1.4,xmax:2.8,ymin:-3.05,ymax:10.3,xticks:[-1,0,1,2],yticks:[-2,0,2,4,6,8,10]};
    const productFrame={xmin:-.55,xmax:3.75,ymin:-2,ymax:2.1,xticks:[0,1,2,3],yticks:[-2,-1,0,1,2]};

    function substitution(root){
      const p=panel(root,B('Move the upper bound. Follow the old bound in x and the new bound in u for ⟦u=x^2+1⟧.',
        'Geser batas atas. Bandingkan batas pada variabel x dan batas yang sudah diubah ke u dengan ⟦u=x^2+1⟧.'),
        B('Two shaded graphs showing the same integral before and after substitution.',
          'Dua grafik berarsir yang menunjukkan integral yang sama sebelum dan sesudah substitusi.'));
      let a=.8;
      const pair=document.createElement('div');pair.className='dual-plots';
      const second=document.createElement('canvas');second.setAttribute('role','img');
      second.setAttribute('aria-label',B('Transformed integrand 2u.','Integran setelah substitusi, 2u.'));
      p.canvas.replaceWith(pair);pair.append(p.canvas,second);
      const zero=()=>0;
      const f=x=>4*x*(x*x+1), g=u=>2*u;
      const drawX=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-.08,xmax:1.15,ymin:-.65,ymax:10,xticks:[0,.5,1],yticks:[0,2,4,6,8],xlabel:'x',ylabel:'f(x)'
      },({curve,shade,X,Y})=>{
        shade(0,a,f,zero);
        curve(f,0,1.06);
        line(ctx,[[X(a),Y(0)],[X(a),Y(f(a))]],amber,2,[4,3]);
      }));
      const drawU=surface(second,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:.78,xmax:2.24,ymin:-.35,ymax:5,xticks:[1,1.5,2],yticks:[0,1,2,3,4],xlabel:'u',ylabel:'g(u)'
      },({curve,shade,X,Y})=>{
        const b=1+a*a;
        shade(1,b,g,zero);
        curve(g,1,2.17);
        line(ctx,[[X(b),Y(0)],[X(b),Y(g(b))]],amber,2,[4,3]);
      }));
      function update(){
        drawX();drawU();
        p.say(B('The lower bound ⟦x=0⟧ becomes ⟦u=1⟧. At the upper bound',
          'Batas bawah ⟦x=0⟧ menjadi ⟦u=1⟧. Di batas atas')+' ⟦x='+number(a,2)+'\\;\\longmapsto\\;u='+number(1+a*a,4)+'⟧. '
          +B('Both integrals give','Nilai kedua integral')+' ⟦\\approx '+number((1+a*a)**2-1,3)+'⟧.');
      }
      p.legend([['⟦f(x)=4x(x^2+1)\\quad g(u)=2u⟧',palette.teal],[B('Upper bound','Batas atas'),amber,true]]);
      p.range(B('Upper bound in x','Batas atas pada x'),.15,1,.05,a,value=>{a=value;update();});
      update();
    }

    function motion(root){
      const p=panel(root,B('Follow a particle with velocity ⟦v(t)=\\cos t⟧. Compare its net change in position and the length of the path travelled.',
        'Ikuti partikel dengan kecepatan ⟦v(t)=\\cos t⟧. Bandingkan perubahan posisinya dengan panjang lintasan yang sudah ditempuh.'),
        B('Velocity-time graph, with separate shading for forward and backward motion.',
          'Grafik kecepatan terhadap waktu dengan arsiran terpisah untuk dua arah gerak.'));
      let t=Math.PI,mode='change';
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-.13,xmax:3.47,ymin:-1.38,ymax:1.38,xticks:[0,1,2,3],yticks:[-1,0,1],xlabel:'t',ylabel:'v'
      },({X,Y,curve,shade})=>{
        const zero=()=>0;
        const f=mode==='change'?Math.cos:v=>Math.abs(Math.cos(v));
        const split=Math.PI/2;
        shade(0,Math.min(t,split),f,zero,palette.blue);
        if(t>split){
          if(mode==='change')shade(split,t,zero,f,palette.purple);
          else shade(split,t,f,zero,palette.purple);
        }
        curve(f,0,Math.PI);
        if(mode==='distance')curve(Math.cos,split,Math.PI,palette.mauve,1.6,[5,4]);
        line(ctx,[[X(t),Y(0)],[X(t),Y(f(t))]],amber,2.2);
      }));
      function update(){
        render();
        const value=mode==='change'||t<=Math.PI/2?Math.sin(t):2-Math.sin(t);
        p.say((mode==='change'?B('Displacement','Perpindahan'):B('Distance travelled','Jarak tempuh'))+' ≈ '+number(value,3)+'. '
          +(mode==='change'?B('Subtract the backward contribution.','Kurangi kontribusi ketika bergerak mundur.'):
            B('Both parts add to the distance.','Kedua bagian menambah jarak tempuh.')));
      }
      p.legend([[B('Forward motion','Gerak maju'),palette.teal],[B('Backward motion','Gerak mundur'),palette.mauve]]);
      p.choices([['change',B('Displacement','Perpindahan')],['distance',B('Distance','Jarak tempuh')]],mode,value=>{mode=value;update();});
      p.range(B('Time as a fraction of π','Waktu sebagai bagian dari π'),0,100,1,100,
        value=>{t=Math.PI*value/100;update();},value=>number(value/100,2)+'π');
      update();
    }

    function circle(root){
      const p=panel(root,B('Move a point around the circle. Read the gradient from the tangent and the coordinates.',
        'Geser titik mengelilingi lingkaran. Baca gradien dari garis singgung dan koordinatnya.'),
        B('Circle with a movable tangent and a radial line.','Lingkaran dengan garis singgung dan jari-jari yang bisa digeser.'));
      let degree=40;
      const render=surface(p.canvas,(ctx,w,h)=>{
        const ratio=(w-63)/(h-47),xBound=5.85*ratio;
        const theta=degree*Math.PI/180,x=5*Math.cos(theta),y=5*Math.sin(theta);
        plot(ctx,w,h,{xmin:-xBound,xmax:xBound,ymin:-5.85,ymax:5.85,xticks:[-5,0,5].filter(v=>Math.abs(v)<xBound),yticks:[-5,0,5]},
          ({X,Y,curve})=>{
            curve(a=>Math.sqrt(Math.max(0,25-a*a)),-5,5);
            curve(a=>-Math.sqrt(Math.max(0,25-a*a)),-5,5);
            line(ctx,[[X(0),Y(0)],[X(x),Y(y)]],palette.axis,1.6,[4,4]);
            const [dx,dy]=[-Math.sin(theta),Math.cos(theta)];
            line(ctx,[[X(x-3.2*dx),Y(y-3.2*dy)],[X(x+3.2*dx),Y(y+3.2*dy)]],amber,2.5);
            dot(ctx,X(x),Y(y),amber);
          });
      });
      function update(){
        render();
        const theta=degree*Math.PI/180;
        p.say(degree%180===0?B('The tangent here is vertical.','Garis singgung di sini vertikal.'):
          B('Tangent slope ≈ ','Gradien garis singgung ≈ ')+number(-Math.cos(theta)/Math.sin(theta),3)+'.');
      }
      p.legend([['⟦x^2+y^2=25⟧',palette.teal],[B('Tangent','Garis singgung'),amber]]);
      p.range(B('Point angle','Sudut posisi titik'),0,360,1,degree,value=>{degree=value;update();},value=>value+'°');
      update();
    }

    function compareLimits(root){
      const p=panel(root,B('Zoom towards zero and compare the original ratio with its derivative ratio. The open circle marks an excluded input.',
        'Perbesar grafik di sekitar nol dan bandingkan rasio awal dengan rasio turunannya. Titik kosong menandai input yang tidak terdefinisi.'),
        B('Original and differentiated quotient graphs near x equals zero.',
          'Grafik rasio awal dan rasio turunan di sekitar x sama dengan nol.'));
      let radius=.7,show=false;
      const f=x=>x===0?2:Math.expm1(2*x)/x;
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-radius,xmax:radius,ymin:Math.max(0,2-3*radius),ymax:2+6*radius,
        xticks:[-radius/2,0,radius/2],yticks:[2]
      },({X,Y,curve})=>{
        const gap=radius/1000;
        curve(f,-radius,-gap);curve(f,gap,radius);
        if(show)curve(x=>2*Math.exp(2*x),-radius,radius,palette.mauve,2.1,[5,4]);
        dot(ctx,X(0),Y(2),palette.teal,5);dot(ctx,X(0),Y(2),'#fff',3.1);
      }));
      function update(){
        render();
        p.legend([['⟦(e^{2x}-1)/x⟧',palette.teal],...(show?[['⟦2e^{2x}⟧',palette.mauve,true]]:[])]);
        p.say(B('At the left edge the original quotient is approximately ','Di tepi kiri, rasio awal sekitar ')+number(f(-radius),4)
          +B(' and at the right edge it is ',' dan di tepi kanan sekitar ')+number(f(radius),4)+'.');
      }
      p.range(B('Distance from zero','Jarak dari nol'),.02,.7,.01,radius,value=>{radius=value;update();});
      const toggle=p.button(B('Compare with derivative ratio','Bandingkan dengan rasio turunan'),()=>{
        show=!show;toggle.setAttribute('aria-pressed',String(show));update();
      });
      toggle.setAttribute('aria-pressed','false');
      update();
    }

    function modelChange(root){
      const p=panel(root,B('Change the rate constant in ⟦y\\prime=ky⟧. The initial amount stays at 2.',
        'Ubah konstanta laju di ⟦y\\prime=ky⟧. Jumlah awal tetap 2.'),
        B('Exponential solution curve and its tangent at time one.',
          'Kurva solusi eksponen dan garis singgungnya pada waktu satu.'));
      let k=-.6;
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-.12,xmax:2.14,ymin:-.4,ymax:10.4,xticks:[0,1,2],yticks:[0,2,4,6,8,10],xlabel:'t'
      },({X,Y,curve})=>{
        const y=2*Math.exp(k),m=k*y;
        curve(t=>2*Math.exp(k*t),0,2.11);
        curve(t=>y+m*(t-1),.58,1.42,amber,2,[4,3]);
        dot(ctx,X(0),Y(2));dot(ctx,X(1),Y(y),amber);
      }));
      function update(){
        render();
        const y=2*Math.exp(k);
        p.say(B('Amount at time 1','Jumlah saat waktu 1')+' ≈ '+number(y,3)+' · '+B('Rate at time 1','Laju saat waktu 1')+' ≈ '+number(k*y,3)+'.');
      }
      p.legend([['⟦y=2e^{kt}⟧',palette.teal],[B('Tangent at time 1','Garis singgung saat waktu 1'),amber,true]]);
      p.range(B('Rate constant k','Konstanta laju k'),-1,.75,.05,k,value=>{k=value;update();});
      update();
    }

    function maclaurin(root){
      const p=panel(root,B('Add terms and watch how much of the exponential curve the polynomial follows.',
        'Tambahkan suku dan amati seberapa jauh grafik polinom mengikuti grafik eksponen.'),
        B('Exponential graph with a selectable Maclaurin polynomial.',
          'Grafik eksponensial dengan polinom Maclaurin yang derajatnya bisa dipilih.'));
      let degree=2;
      const polynomial=x=>{
        let sum=1,term=1;
        for(let k=1;k<=degree;k++){term*=x/k;sum+=term;}
        return sum;
      };
      const render=surface(p.canvas,(ctx,w,h)=>plot(ctx,w,h,{
        xmin:-2.2,xmax:2.12,ymin:-1.5,ymax:8.3,xticks:[-2,-1,0,1,2],yticks:[0,2,4,6,8]
      },({X,Y,curve})=>{
        curve(Math.exp);
        curve(polynomial,-2.2,2.12,palette.mauve,2.1,[5,4]);
        dot(ctx,X(0),Y(1),amber);
        line(ctx,[[X(1.5),Y(polynomial(1.5))],[X(1.5),Y(Math.exp(1.5))]],amber,2.4);
      }));
      function update(){
        render();
        p.legend([['⟦e^x⟧',palette.teal],['⟦P_'+degree+'(x)⟧',palette.mauve,true],[B('Error at x = 1.5','Galat di x = 1,5'),amber]]);
        p.say(B('Both curves meet at x = 0. At x = 1.5, the absolute error is about ',
          'Kedua kurva bertemu di x = 0. Di x = 1,5, selisih mutlaknya sekitar ')+number(Math.abs(Math.exp(1.5)-polynomial(1.5)),4)+'.');
      }
      p.range(B('Polynomial degree','Derajat polinom'),0,6,1,degree,value=>{degree=value;update();});
      update();
    }

    return {
      '10.1':limit,
      '10.2':root=>tangentLab(root,{models:trig,frame:waveFrame,bounds:[0,tau-.003],initial:1.2,
        intro:B('Move the tangent. Its slope is the height of the dashed graph at the same x.',
          'Geser garis singgung. Gradiennya sama dengan tinggi grafik putus-putus pada x yang sama.')}),
      '10.3':root=>tangentLab(root,{models:exponential,frame:growthFrame,bounds:[-1.05,2.05],initial:.6,
        intro:B('Compare the height of the function with its gradient. Switch between growth, decay and logarithm.',
          'Bandingkan tinggi fungsi dengan gradiennya. Ganti antara pertumbuhan, peluruhan, dan logaritma.')}),
      '10.4':root=>tangentLab(root,{models:product,frame:productFrame,bounds:[0,3.45],initial:.6,
        intro:B('Look for a horizontal tangent on the product curve. Then compare it with the quotient curve.',
          'Cari garis singgung horizontal pada grafik hasil kali. Lalu bandingkan dengan grafik hasil bagi.')}),
      '11.1':root=>tangentLab(root,{models:rawIntegral,frame:waveFrame,bounds:[0,tau-.003],initial:1.2,integral:true,
        intro:B('The slope of the antiderivative F must match the height of the integrand f. Move x to check.',
          'Gradien antiturunan F harus cocok dengan tinggi integran f. Geser x untuk mengeceknya.')}),
      '11.2':substitution,'11.3':motion,
      '11.4':root=>tangentLab(root,{models:byParts,frame:{xmin:-.18,xmax:4,ymin:-4,ymax:3.4,xticks:[0,1,2,3],yticks:[-3,-2,-1,0,1,2,3]},
        bounds:[0,3.7],initial:.7,integral:true,
        intro:B('Check each integration technique by comparing the slope of its answer with the original integrand.',
          'Periksa hasil tiap teknik integrasi dengan mencocokkan gradien jawaban dan tinggi integran awal.')}),
      '12.1':circle,'12.2':compareLimits,'12.3':modelChange,'12.4':maclaurin
    };
  };
})();

