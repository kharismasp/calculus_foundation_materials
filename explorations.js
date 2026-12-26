
(() => {
  'use strict';
  const {pair:B,tr:T}=window.StudyLanguage;
  const {rich:M}=window.StudyMath;
  const palette={teal:'#107084', dark:'#24475b', grid:'#dce8ee', axis:'#7192a4', mauve:'#765882', blue:'#cde7ee', purple:'#e7dcec', gold:'#aa7835'};
  const number = (v,p=3) => Number(v.toFixed(p)).toString().replace(/^-/,'−');
  function makeEl(tag, text, attrs={}){
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    return node;
  }
  const surfaces=new Map();
  const resize=new ResizeObserver(entries=>{
    for(const entry of entries)surfaces.get(entry.target)?.();
  });
  function surface(canvas,draw){
    const render=()=>{
      const {width:w,height:h}=canvas.getBoundingClientRect();
      if(w<1||h<1)return;
      const ratio=window.devicePixelRatio||1;
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      const ctx=canvas.getContext('2d');
      ctx.scale(ratio,ratio);
      ctx.lineCap='round';ctx.lineJoin='round';
      draw(ctx,w,h);
    };
    for(const c of surfaces.keys()){if(!c.isConnected){surfaces.delete(c);resize.unobserve(c);}}
    surfaces.set(canvas,render);resize.observe(canvas);render();
    return render;
  }
  function text(ctx,msg,x,y,color=palette.dark,align='left',size=12){
    ctx.fillStyle=color;ctx.textAlign=align;ctx.font=`${size}px system-ui, sans-serif`;ctx.fillText(T(msg),x,y);
  }
  function line(ctx,coords,color,w=2,dash=[]){
    ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dash);
    coords.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
  }
  function dot(ctx,x,y,color=palette.teal,r=4){
    ctx.beginPath();ctx.fillStyle=color;ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  function plot(ctx,w,h,{xmin,xmax,ymin,ymax,xticks,yticks,xlabel='x',ylabel='y',xTickLabel=number},draw){
    const ml=43,mr=20,mt=18,mb=29;
    const X=x=>ml+(x-xmin)/(xmax-xmin)*(w-ml-mr);
    const Y=y=>h-mb-(y-ymin)/(ymax-ymin)*(h-mt-mb);
    for(const t of xticks||[]){
      line(ctx,[[X(t),mt],[X(t),h-mb]],palette.grid,1);
      text(ctx,xTickLabel(t),X(t),h-10,palette.dark,'center',11);
    }
    for(const t of yticks||[]){
      line(ctx,[[ml,Y(t)],[w-mr,Y(t)]],palette.grid,1);
      text(ctx,number(t,1),ml-5,Y(t)+4,palette.dark,'right',11);
    }
    if(ymin<=0&&ymax>=0)line(ctx,[[ml,Y(0)],[w-mr,Y(0)]],palette.axis,1.15);
    if(xmin<=0&&xmax>=0)line(ctx,[[X(0),mt],[X(0),h-mb]],palette.axis,1.15);
    text(ctx,xlabel,w-mr+3,h-10,palette.dark,'left',11);
    text(ctx,ylabel,ml+3,mt-4,palette.dark,'left',11);
    ctx.save();ctx.beginPath();ctx.rect(ml,mt,w-ml-mr,h-mt-mb);ctx.clip();
    const sample=(a,b,f)=>Array.from({length:111},(_,i)=>{const x=a+(b-a)*i/110;return [X(x),Y(f(x))];});
    const curve=(f,a=xmin,b=xmax,color=palette.teal,weight=2.5,dash=[])=>line(ctx,sample(a,b,f),color,weight,dash);
    const shade=(a,b,upper,lower,color=palette.blue)=>{
      const pts=[...sample(a,b,upper),...sample(b,a,lower)];
      ctx.beginPath();ctx.fillStyle=color;
      pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();
    };
    draw({X,Y,curve,shade});
    ctx.restore();
  }
  function panel(root,intro,alt){
    const desc=makeEl('p');desc.innerHTML=M(T(intro));
    const canvas=alt?makeEl('canvas','',{role:'img','aria-label':T(alt)}):null;
    const controls=makeEl('div','',{class:'viz-controls'});
    const slots=makeEl('div','',{class:'tiles'});
    const legend=makeEl('ul','',{class:'legend'});legend.hidden=true;
    const out=makeEl('p','',{class:'viz-output','aria-live':'polite','aria-atomic':'true'});
    root.append(desc);
    if(canvas)root.append(canvas);
    root.append(legend,controls,slots,out);
    slots.hidden=true;
    return {
      canvas,controls,
      legend(items){
        legend.hidden=!items.length;
        legend.replaceChildren(...items.map(([label,color,dashed])=>{
          const li=makeEl('li',null,{class:dashed?'dashed':''});
          const icon=makeEl('i','',{'aria-hidden':'true'});icon.style.setProperty('--swatch',color);
          const caption=makeEl('span');caption.innerHTML=M(T(label));
          li.append(icon,caption);return li;
        }));
      },
      say(value){out.innerHTML=M(T(value));},
      tiles(values){
        slots.hidden=values.length===0;
        slots.replaceChildren(...values.map((v,index)=>{
          const item=typeof v==='string'?{label:v}:v;
          const node=makeEl(item.action?'button':'span','',{class:'tile'+(item.focus?' relevant':'')});
          node.innerHTML=M(T(item.label));
          if(item.pressed!==undefined)node.setAttribute('aria-pressed',String(item.pressed));
          if(item.action){node.type='button';node.onclick=()=>{const focused=document.activeElement===node;item.action();if(focused)slots.children[index]?.focus({preventScroll:true});};}
          return node;
        }));
      },
      range(name,min,max,step,value,onChange,labelFn=number){
        const label=makeEl('label');
        const display=makeEl('span',labelFn(value));
        const input=makeEl('input','',{type:'range',min,max,step,value,'aria-label':T(name)});
        input.oninput=()=>{display.textContent=labelFn(+input.value);onChange(+input.value);};
        label.append(document.createTextNode(T(name)+' '),display,input);controls.append(label);return input;
      },
      button(label,action){
        const elem=makeEl('button',T(label),{type:'button',class:'button compact'});
        elem.onclick=action;controls.append(elem);return elem;
      },
      choices(values,def,change){
        const group=makeEl('div','',{class:'inline-buttons'});
        const elems=values.map(([key,label])=>makeEl('button',T(label),{type:'button',class:'button compact','aria-pressed':String(key===def)}));
        values.forEach(([key],i)=>{elems[i].onclick=()=>{
          elems.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
          change(key);
        };});
        group.append(...elems);controls.append(group);
      }
    };
  }
  function reveal(p, update, wording='Reveal values'){
    let show=false;
    const toggle=p.button(wording,()=>{
      show=!show;toggle.textContent=T(show?'Hide values':wording);
      toggle.setAttribute('aria-pressed',String(show));update(show);
    });
    toggle.setAttribute('aria-pressed','false');
  }

  function bridge(canvas,defaultReveal,cover=false){
    let showing=defaultReveal;
    const chart=surface(canvas,(ctx,w,h)=>{
      const f=cover?x=>x*(3-x):x=>x*x*(3-x);
      const contact=cover?1.5:2,height=f(contact);
      plot(ctx,w,h,{xmin:0,xmax:3.21,ymin:0,ymax:height*1.19,xticks:[0,1,2,3],yticks:cover?[0,.5,1,1.5,2]:[0,1,2,3,4]},({X,Y,curve,shade})=>{
        if(showing){
          shade(0,contact,()=>height,f);
          curve(()=>height,0,3,palette.mauve,1.8,[6,4]);
          dot(ctx,X(contact),Y(height),palette.teal,4);
          text(ctx,cover?'Stationary point':'(2, 4)',X(contact),Y(height)-10,palette.dark,'center');
          if(w>330)text(ctx,cover?'horizontal tangent':'tangent y = 4',X(3),Y(height)+20,palette.mauve,'right',11);
        }
        curve(f,0,3);
        text(ctx,cover?'y = x(3 − x)':'y = x²(3 − x)',X(2.04),Y(height*.17),palette.teal,'center',13);
      });
    });
    return state=>{showing=state;chart();};
  }

  function chord(root,rates=false){
    const p=panel(root,rates?'Shrink the time interval and compare its average rate with the instantaneous rate at its start.':'Keep P fixed on y = x². Move Q closer from either side. Predict the gradient the chord approaches.','Parabola with marked points P and Q, a chord between them, and an optional tangent at P.');
    let a=1,b=2.5,show=false;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      plot(ctx,w,h,{xmin:-.55,xmax:3.26,ymin:-.8,ymax:10.7,xticks:[0,1,2,3],yticks:[0,2,4,6,8,10],xlabel:rates?'t':'x',ylabel:rates?'s':'y'},({X,Y,curve})=>{
        curve(x=>x*x,0,3.2);
        if(show)curve(x=>a*a+2*a*(x-a),-.5,3.25,palette.mauve,1.8,[6,4]);
        line(ctx,[[X(a),Y(a*a)],[X(b),Y(b*b)]],palette.gold,2.5);
        if(a!==b&&Math.abs(a-b)>=.25){
          line(ctx,[[X(a),Y(a*a)],[X(b),Y(a*a)],[X(b),Y(b*b)]],palette.axis,1.5,[4,4]);
          if(w>330){
            text(ctx,rates?'Δt':'Δx',(X(a)+X(b))/2,Y(a*a)+15,palette.dark,'center',11);
            text(ctx,rates?'Δs':'Δy',X(b)+(b>a?8:-8),(Y(a*a)+Y(b*b))/2,palette.dark,b>a?'left':'right',11);
          }
        }
        dot(ctx,X(a),Y(a*a));dot(ctx,X(b),Y(b*b),palette.gold);
        text(ctx,'P',X(a)-7,Y(a*a)-8,palette.dark,'right');
        text(ctx,'Q',X(b)+5,Y(b*b)-8,palette.gold);
      });
    });
    function update(){
      draw();
      p.legend([[B('Curve','Kurva'),palette.teal],[B('Chord','Tali busur'),palette.gold],
        [rates?'Δt, Δs':'Δx, Δy',palette.axis,true],...(show?[[T('Tangent'),palette.mauve,true]]:[])]);
      if(!show){p.say(rates?'Compare the chord with a slope at one instant.':'Predict the tangent slope at P. Slide Q to either side.');return;}
      const value=b===a?T('P and Q coincide. The chord slope is undefined.'):
        `${T(rates?'Average rate':'Chord slope')} = (${number(b*b-a*a)})/(${number(b-a)}) = ${number(b+a)}.`;
      p.say(value+' '+T(rates?'Instantaneous rate':'Tangent slope')+' = '+number(2*a)+(rates?' '+B('units/s.','satuan/detik.'):'.'));
    }
    p.range(rates?'Start time':'Point P',.5,2,.1,a,v=>{a=v;update();});
    p.range(rates?'End time':'Point Q',.1,3,.1,b,v=>{b=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal slopes');
    update();
  }

  function chain(root,reverse=false,further=false){
    if(further){
      const p=panel(root,'The derivative of (1 + 3x²)⁴ is 24x(1 + 3x²)³. Which multiplier makes it match 6x(1 + 3x²)³?');
      p.choices([['1/4','Multiply by 1/4'],['4','Multiply by 4'],['1/24','Multiply by 1/24']],null,k=>{
        p.say(k==='1/4'?'Correct. 24x × 1/4 = 6x, so the antiderivative is (1 + 3x²)⁴/4 + C.':'Compare the outside coefficient 24 with the required coefficient 6.');
      });
      p.say('Match the bracket and compare the factor outside.'); return;
    }
    const p=panel(root,reverse?'Change a in (ax + 1)³. Predict which factor you divide by after raising the power.':'Identify the inside of (ax + 1)³. Then predict the inner derivative as a changes.');
    let a=3,show=false,choice=null;
    const update=()=>{
      p.tiles([{label:`x`},{label:`u = ${a}x + 1`,focus:choice==='inner'},{label:'y = u³',focus:choice==='outer'}]);
      if(choice==='outer'&&!reverse){p.say('u³ is the outside operation. Which expression becomes u?');return;}
      if(!show){p.say(reverse?'The new power is 4. What other factor should appear in the denominator?':choice==='inner'?'Correct. Now predict du/dx.':'Choose what goes inside the cube.');return;}
      p.say(reverse?B(`Antiderivative: (${a}x + 1)⁴ / ${4*a} + C. Differentiating gives a factor 4 × ${a}.`,`Antiturunan: (${a}x + 1)⁴ / ${4*a} + C. Turunannya menghasilkan faktor 4 × ${a}.`):
        B(`dy/du = 3u² and du/dx = ${a}. Their product is ${3*a}(${a}x + 1)².`,`dy/du = 3u² dan du/dx = ${a}. Hasil kalinya ${3*a}(${a}x + 1)².`));
    };
    p.range('Inner coefficient a',1,6,1,a,v=>{a=v;update();});
    if(!reverse)p.choices([['inner','Choose ax + 1'],['outer','Choose u³']],null,k=>{choice=k;update();});
    reveal(p,v=>{show=v;update();},reverse?'Reveal antiderivative':'Reveal both factors');
    update();
  }

  function tangent(root){
    const p=panel(root,'Move the point on y = x². Try x = 0 and predict the direction of the normal.','A parabola with a selected point and either its tangent line or normal line.');
    let a=1,mode='normal',show=false;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      plot(ctx,w,h,{xmin:-3,xmax:3,ymin:-1.8,ymax:6.8,xticks:[-2,-1,0,1,2],yticks:[-1,0,2,4,6]},({X,Y,curve})=>{
        curve(x=>x*x);
        if(mode==='normal'&&a===0)line(ctx,[[X(0),Y(-1.8)],[X(0),Y(6.8)]],palette.mauve,2,[5,4]);
        else {const m=mode==='tangent'?2*a:-1/(2*a);curve(x=>a*a+m*(x-a),-3,3,palette.mauve,2,[5,4]);}
        dot(ctx,X(a),Y(a*a));
      });
    });
    function update(){
      draw(); 
      p.legend([[B('Curve','Kurva'),palette.teal],[T(mode==='tangent'?'Tangent':'Normal'),palette.mauve,true]]);
      if(!show){p.say(`${T('Point P')} = (${number(a)}, ${number(a*a)}). ${B('Predict the slope of the drawn line.','Prediksi gradien garis yang terlihat.')}`);return;}
      const slope=mode==='tangent'?2*a:a===0?null:-1/(2*a);
      p.say(slope===null?B('The tangent slope is zero. The normal is x = 0.','Gradien garis singgung nol. Persamaan garis normalnya x = 0.'):
        `${T(mode==='tangent'?'Tangent slope':'Normal slope')}: ${number(slope)}. ${B('The line passes through','Garis melalui')} (${number(a)}, ${number(a*a)}).`);
    }
    p.range('Contact x',-2,2,.25,a,v=>{a=v;update();});
    p.choices([['tangent','Tangent'],['normal','Normal']],mode,v=>{mode=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal slope');
    update();
  }

  function derivatives(root,id){
    const intros={
      '7.4':'At the same x-value, compare height, slope and the change in slope.',
      '8.1':'Move left to right and predict the sign of the tangent slope. Compare either side of x = −1 and x = 1.',
      '8.2':'Find the flat tangents. Predict the sign on each side before checking the nature of the stationary point.'
    };
    const p=panel(root,intros[id],'Curve with a shared x cursor and either its tangent or selected derivative function.');
    let x=0,mode='f',choice='cubic',show=false;
    const f=t=>choice==='quartic'?t**4:t**3-3*t;
    const fp=t=>choice==='quartic'?4*t**3:3*t**2-3;
    const fpp=t=>choice==='quartic'?12*t**2:6*t;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      const range=mode==='f'&&choice==='cubic'?4:12;
      plot(ctx,w,h,{xmin:-2,xmax:2,ymin:-range,ymax:range,xticks:[-2,-1,0,1,2],yticks:[-range/2,0,range/2],ylabel:mode==='f'?'f':mode==='fp'?'f′':'f″'},({X,Y,curve})=>{
        const func=mode==='f'?f:mode==='fp'?fp:fpp;
        curve(func);
        line(ctx,[[X(x),Y(-range)],[X(x),Y(range)]],palette.axis,1,[3,4]);
        if(mode==='f')curve(t=>f(x)+fp(x)*(t-x),-2,2,palette.mauve,1.8,[5,4]);
        dot(ctx,X(x),Y(func(x)));
      });
    });
    const update=()=>{
      draw();
      if(!show){
        p.tiles([]);
        p.say(`x = ${number(x)}. ${id==='7.4'?B('Is the slope increasing or decreasing here?','Apakah gradien bertambah atau berkurang di sini?'):
          B('Predict the sign of the gradient.','Prediksi tanda gradiennya.')}`);
        return;
      }
      const m=fp(x);
      const vals=`f = ${number(f(x))}, f′ = ${number(m)}, f″ = ${number(fpp(x))}.`;
      if(id==='7.4'){p.say(vals);return;}
      const marks=choice==='quartic'?[['x < 0: −',x<0],['x = 0: 0',x===0],['x > 0: +',x>0]]:
        [['x < −1: +',x< -1],['x = −1: 0',x===-1],['−1 < x < 1: −',Math.abs(x)<1],['x = 1: 0',x===1],['x > 1: +',x>1]];
      p.tiles(marks.map(([label,focus])=>({label,focus})));
      if(m!==0){p.say(vals+' '+T(m>0?'The curve is rising here.':'The curve is falling here.'));return;}
      const left=fp(x-.04),right=fp(x+.04);
      p.say(vals+' '+(left>0&&right<0?B('Rising then falling: local maximum.','Naik lalu turun: maksimum lokal.'):
        left<0&&right>0?B('Falling then rising: local minimum.','Turun lalu naik: minimum lokal.'):
          B('Use the signs on each side.','Periksa tanda di kedua sisi.')));
    };
    p.range('Cursor x',-1.75,1.75,.25,x,v=>{x=v;update();});
    if(id==='7.4')p.choices([['f','Curve f'],['fp','Gradient f′'],['fpp','Change f″']],mode,k=>{mode=k;update();});
    if(id==='8.2')p.choices([['cubic','Cubic'],['quartic','Quartic f″ = 0 case']],choice,k=>{choice=k;update();});
    reveal(p,v=>{show=v;update();},'Check signs and values');
    update();
  }


  function rectangle(root){
    const p=panel(root,'A wall forms one side. For 32 m of fence, predict how the area changes as you increase the width.','Rectangle beside a wall. Its two widths and one fenced length change with the width control.');
    let x=5,show=false;
    const graph=makeEl('canvas','',{role:'img','aria-label':B('The area function. The marked point moves with the rectangle width.','Grafik luas. Titik bertanda mengikuti lebar persegi panjang.')});
    const visuals=makeEl('div','',{class:'dual-plots'});
    p.canvas.replaceWith(visuals);
    visuals.append(p.canvas,graph);
    const shape=surface(p.canvas,(ctx,w,h)=>{
      const scale=Math.min((w-58)/32,(h-70)/16);
      const length=32-2*x,left=(w-length*scale)/2,top=40;
      ctx.fillStyle=palette.blue;ctx.fillRect(left,top,length*scale,x*scale);
      line(ctx,[[left-14,top],[left+length*scale+14,top]],palette.dark,4);
      line(ctx,[[left,top],[left,top+x*scale],[left+length*scale,top+x*scale],[left+length*scale,top]],palette.teal,2.5);
      text(ctx,'wall',w/2,top-12,palette.dark,'center');
      text(ctx,'x',left-10,top+x*scale/2,palette.teal,'right');
      text(ctx,'x',left+length*scale+10,top+x*scale/2,palette.teal);
      text(ctx,show?'32 − 2x':'fenced length',w/2,top+x*scale+20,palette.teal,'center');
    });
    const chart=surface(graph,(ctx,w,h)=>{
      const area=v=>v*(32-2*v);
      plot(ctx,w,h,{xmin:0,xmax:16.5,ymin:0,ymax:142,xticks:[0,4,8,12,16],yticks:[0,32,64,96,128],
        xlabel:'x',ylabel:'A(x)'},({X,Y,curve})=>{
        if(show)curve(area,0,16);
        line(ctx,[[X(x),Y(0)],[X(x),Y(area(x))],[X(0),Y(area(x))]],palette.axis,1.35,[4,4]);
        dot(ctx,X(x),Y(area(x)),palette.teal,4.5);
      });
    });
    const update=()=>{
      shape();chart();
      p.say(show?B(`A(x) = x(32 − 2x). At this width, A = ${number(x*(32-2*x))} m². Try nearby widths to locate the peak.`,
        `A(x) = x(32 − 2x). Dengan lebar ini, A = ${number(x*(32-2*x))} m². Geser lebar untuk mencari puncaknya.`):
        B('Two fenced sides have length x. Move the slider to see the corresponding point on the area graph.',
          'Dua sisi pagar masing-masing memiliki panjang x. Geser untuk melihat titik yang sesuai pada grafik luas.'));
    };
    p.range('Width x (m)',1,15,.5,x,v=>{x=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal model and area');
    update();
  }


  function connected(root){
    const p=panel(root,'Move r and its signed rate. Predict whether the area is increasing or decreasing, and which factors give cm²/s.','Circle whose radius changes as the radius slider moves.');
    let r=3,dr=1,show=false;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      const radius=r*(h-40)/12,x=w/2,y=h/2;
      ctx.fillStyle=palette.blue;ctx.strokeStyle=palette.teal;ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();ctx.stroke();
      line(ctx,[[x,y],[x+radius,y]],palette.teal,2);
      dot(ctx,x,y,palette.teal,3);
      text(ctx,'r',x+radius*.44,y-8);
      text(ctx,dr<0?'shrinking':dr>0?'expanding':'radius constant',w/2,h-10,palette.dark,'center',11);
    });
    function update(){
      draw();p.tiles([B('Time t','Waktu t'),'→',B('Radius r','Jari-jari r'),'→',B('Area A','Luas A')]);
      p.say(show?`dA/dt = (2πr)(dr/dt) = ${number(2*r*dr)}π cm²/s. ${B('The sign follows dr/dt.','Tandanya mengikuti dr/dt.')}`:
        'The radius changes in cm/s. What multiplies this to give cm²/s?');
    }
    p.range('Radius r (cm)',1,6,.5,r,v=>{r=v;update();});
    p.range('dr/dt (cm/s)',-3,3,.5,dr,v=>{dr=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal area rate');
    update();
  }

  function constants(root,fromPoint){
    const p=panel(root,fromPoint?'Slide C so y = x² + C passes through the marked point (2,5). Predict C first.':'Explore a family of antiderivatives of 2x. Slide C and observe what stays the same.','Family of vertically shifted parabolas. The selected curve has the same slope function as the lighter curves.');
    let c=-2,show=false;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      plot(ctx,w,h,{xmin:-2.3,xmax:2.6,ymin:-5,ymax:10,xticks:[-2,-1,0,1,2],yticks:[-4,0,4,8]},({X,Y,curve})=>{
        for(const k of [-3,0,3])curve(x=>x*x+k,-2.3,2.6,palette.blue,1.5);
        curve(x=>x*x+c);
        const x=fromPoint?2:1;
        if(fromPoint)dot(ctx,X(2),Y(5),palette.mauve,5);
        else curve(t=>x*x+c+2*x*(t-x),-.2,2.35,palette.mauve,1.6,[5,4]);
        dot(ctx,X(x),Y(x*x+c),palette.teal,3);
      });
    });
    function update(){
      draw();
      p.say(show?(fromPoint?`y(2) = 4 + C = ${number(4+c)}. ${T(c===1?'The curve meets the target.':'Adjust until y(2) is 5.')}`:'All shown curves have derivative 2x. Changing C translates the graph vertically.'):
        fromPoint?'What value of C makes 4 + C equal 5?':'What happens to the slope at x = 1 as the curve moves vertically?');
    }
    p.range('Constant C',-4,4,.5,c,v=>{c=v;update();});
    reveal(p,v=>{show=v;update();},fromPoint?'Reveal point check':'Reveal slope check');
    update();
  }

  function definite(root){
    const p=panel(root,'Investigate ∫ of 2x dx. Move the starting and finishing bounds, then reveal F at each endpoint.');
    let a=1,b=3,revealed=0;
    function update(){
      p.tiles([{label:`${B('Start','Awal')} a = ${number(a)}`},{label:`${B('Finish','Akhir')} b = ${number(b)}`},...(revealed>0?[{label:`F(b) = ${number(b*b)}`,focus:true}]:[]),
        ...(revealed>1?[{label:`F(a) = ${number(a*a)}`,focus:true}]:[])]);
      p.say(revealed===3?`F(b) − F(a) = ${number(b*b)} − ${number(a*a)} = ${number(b*b-a*a)}.`:'What changes if you exchange a and b?');
      step.textContent=T(['Reveal F(b)','Reveal F(a)','Subtract','Hide values'][revealed]);
    }
    p.range('Starting bound a',-3,3,.5,a,v=>{a=v;update();});
    p.range('Finishing bound b',-3,3,.5,b,v=>{b=v;update();});
    const step=p.button('Reveal F(b)',()=>{revealed=(revealed+1)%4;update();});
    update();
  }


  function signedArea(root){
    const p=panel(root,B(
      'The graph y = x − 2 crosses the x-axis at x = 2. Move the right bound b. Watch which part of the shaded region is included.',
      'Grafik y = x − 2 memotong sumbu-x di x = 2. Geser batas kanan b dan perhatikan bagian mana yang ikut diarsir.'
    ),B(
      'Graph of y = x minus 2, with separate shading below and above the x-axis.',
      'Grafik y = x dikurangi 2, dengan arsiran terpisah di bawah dan di atas sumbu-x.'
    ));
    let bound=4,mode='signed',show=false;
    const calculations=makeEl('div','',{class:'area-breakdown'});
    const [below,above,total]=['below','above','total'].map(kind=>{
      const item=makeEl('div','',{class:'area-piece '+kind});
      calculations.append(item);
      return item;
    });
    const setup=makeEl('p','',{class:'revolution-equations'});
    p.controls.after(calculations,setup);
    const draw=surface(p.canvas,(ctx,w,h)=>{
      plot(ctx,w,h,{xmin:-.15,xmax:5.25,ymin:-2.35,ymax:3.3,xticks:[0,1,2,3,4,5],yticks:[-2,-1,0,1,2,3]},({X,Y,curve,shade})=>{
        const f=x=>x-2;
        const belowEnd=Math.min(2,bound);
        if(belowEnd>0){
          shade(0,belowEnd,()=>0,f,palette.purple);
          const anchor=belowEnd/3;
          text(ctx,mode==='signed'?'−':'+',X(anchor),Y(f(anchor)*.54)+5,palette.mauve,'center',20);
        }
        if(bound>2){
          shade(2,bound,f,()=>0);
          if(bound>=2.5){
            const anchor=2+2*(bound-2)/3;
            text(ctx,'+',X(anchor),Y(f(anchor)*.38)+5,palette.teal,'center',19);
          }
        }
        curve(f,0,5.2);
        dot(ctx,X(2),Y(0),palette.dark,4);
        if(bound!==2)line(ctx,[[X(bound),Y(0)],[X(bound),Y(f(bound))]],palette.dark,2,[4,3]);
        text(ctx,'y = x − 2',X(3.5),Y(2.25),palette.teal,'center');
        text(ctx,bound===2?'x = b = 2':'x = 2',X(2),Y(0)-10,palette.dark,'center',11);
      });
    });

    // Slider stops are half-units. Areas are exact multiples of one eighth.
    function texFraction(value){
      const eighths=Math.round(8*value);
      if(eighths%8===0)return String(eighths/8);
      const divisor=eighths%4===0?4:eighths%2===0?2:1;
      return '\\frac{'+(eighths/divisor)+'}{'+(8/divisor)+'}';
    }
    const math=latex=>'⟦'+latex+'⟧';
    function card(element,title,formula,description){
      element.innerHTML='<strong>'+title+'</strong><div>'+M(formula)+'</div><p>'+description+'</p>';
    }
    function update(){
      draw();
      const signed=mode==='signed';
      const span=Math.min(2,bound);
      const low=2*span-span*span/2;
      const high=Math.max(0,bound-2)**2/2;
      const sum=high+(signed?-low:low);
      const under=texFraction(low),over=texFraction(high);
      calculations.hidden=!show;
      setup.hidden=!show;
      const label=B('Signed integral','Integral bertanda'), areaLabel=B('Geometric area','Luas geometris');
      const modeLabel=signed?label:areaLabel;
      p.legend([[B('Below the axis','Di bawah sumbu-x'),palette.mauve],[B('Above the axis','Di atas sumbu-x'),palette.teal]]);
      if(!show){
        p.say(bound<=2
          ? B('The shaded part lies below the axis. How will it count in this mode?',
              'Bagian yang diarsir berada di bawah sumbu. Tanda apa yang dipakai pada pilihan ini?')
          : B('The point x = 2 splits the shading. Predict how each piece will count before checking.',
              'Titik x = 2 membagi arsiran. Prediksi tanda tiap bagian sebelum melihat perhitungannya.'));
        return;
      }

      const first='\\int_0^{'+span+'}(x-2)\\,\\mathrm{d}x';
      const second=bound>2?' + \\int_2^{'+bound+'}(x-2)\\,\\mathrm{d}x':'';
      setup.innerHTML=M(B('Set up the integral ','Susun integralnya ')+
        math((signed?'I=':'A=-')+first+second));
      const difference=sum<0?'-'+texFraction(-sum):texFraction(sum);
      const underContribution=(signed&&low?'-':'')+under;
      card(below,B('Below the x-axis','Di bawah sumbu-x'),math(underContribution),
        signed?B('Here y is negative.','Nilai y di sini negatif.'):B('Count its size as positive.','Hitung besar luasnya sebagai positif.'));
      card(above,B('Above the x-axis','Di atas sumbu-x'),math(over),
        bound<=2?B('The bound has not passed x = 2.','Batas belum melewati x = 2.'):B('Here y is positive.','Nilai y di sini positif.'));
      card(total,modeLabel,math(over+' '+(signed?'-':'+')+' '+under+' = '+difference),
        signed?B('Area above minus area below.','Luas atas dikurangi luas bawah.'):B('Add the sizes of both parts.','Jumlahkan besar luas kedua bagian.'));
      if(bound===4){
        p.say(signed
          ? B('Both triangles have area 2. Contributions −2 and +2 cancel, so the integral is 0.',
              'Luas masing-masing segitiga adalah 2. Kontribusi −2 dan +2 saling menghapus, sehingga integralnya 0.')
          : B('Both triangles still exist. Their areas add to 4 square units.',
              'Kedua segitiga tetap memiliki luas. Jumlah luasnya 4 satuan persegi.'));
      } else {
        p.say(signed
          ? B('The sign tells you which contribution dominates. It does not describe the size of the region.',
              'Tanda hasil menunjukkan kontribusi mana yang lebih besar. Besar daerahnya dihitung dengan luas geometris.')
          : B('Split wherever y changes sign. Add the absolute sizes of the separate pieces.',
              'Pisahkan di tempat y berubah tanda. Jumlahkan besar luas setiap bagian.'));
      }
    }
    p.range(B('Right bound b','Batas kanan b'),.5,5,.5,bound,v=>{bound=v;update();});
    p.choices([['signed',B('Signed integral','Integral bertanda')],['area',B('Geometric area','Luas geometris')]],mode,v=>{mode=v;update();});
    reveal(p,v=>{show=v;update();},B('Show contributions','Tampilkan kontribusi'));
    update();
  }

  function betweenCurves(root){
    const p=panel(root,
      'Drag an x-strip between y = 3x and y = x². Select the top boundary before checking.',
      'Line and parabola shaded between their intersections, with one adjustable vertical slice.');
    let x=1.5,mode='',show=false;
    const draw=surface(p.canvas,(ctx,w,h)=>{
        plot(ctx,w,h,{xmin:0,xmax:3.4,ymin:0,ymax:10.4,xticks:[0,1,2,3],yticks:[0,2,4,6,8,10]},({X,Y,curve,shade})=>{
          shade(0,3,t=>3*t,t=>t*t);
          curve(t=>3*t,0,3.36);curve(t=>t*t,0,3.22,palette.mauve);
          line(ctx,[[X(x),Y(x*x)],[X(x),Y(3*x)]],palette.dark,3);
          if(show){dot(ctx,X(0),Y(0));dot(ctx,X(3),Y(9));text(ctx,'y = 3x',X(2.02),Y(6.6),palette.teal);text(ctx,'y = x²',X(2.52),Y(5.2),palette.mauve);}
        });
    });
    p.legend([[B('Line y = 3x','Garis y = 3x'),palette.teal],[B('Parabola y = x²','Parabola y = x²'),palette.mauve],
      [B('Vertical strip','Irisan vertikal'),palette.dark]]);
    function update(){
      draw();
      if(mode==='curve')p.say('Check one interior x: does x² or 3x have the greater y-value?');
      else if(show)p.say(`${B('At this slice','Pada irisan ini')},
        ${B('top','atas')} = ${number(3*x)}, ${B('bottom','bawah')} = ${number(x*x)},
        ${B('height','tinggi')} = ${number(3*x-x*x)}.
        ${B('Solve 3x = x² for the bounds.','Samakan 3x = x² untuk mencari kedua batas.')}`);
      else p.say(mode==='line'?'Yes. The line is above the parabola between the intersections.':'Pick the top curve between the intersections.');
    }
    p.range('Strip x',.25,2.75,.25,x,v=>{x=v;update();});
    p.choices([['line','Top is 3x'],['curve','Top is x²']],mode,v=>{mode=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal setup');
    update();
  }

  function improper(root){
    const p=panel(root,'Try a finite bound and move it towards the improper endpoint. Predict what the accumulated value approaches.','A positive decaying or unbounded curve with a shaded area up to a finite cutoff.');
    let mode='tail',stage=2,show=false;
    const b=()=>1+stage;
    const eps=()=>1/2**stage;
    const draw=surface(p.canvas,(ctx,w,h)=>{
      const tail=mode==='tail', f=tail?x=>x**-2:x=>1/Math.sqrt(x),
        xmin=tail?1:0,xmax=tail?10:1.04,start=tail?1:eps(),end=tail?b():1;
      plot(ctx,w,h,{xmin,xmax,ymin:0,ymax:tail?1.08:5,xticks:tail?[1,3,5,7,9]:[0,.25,.5,.75,1],yticks:tail?[0,.5,1]:[0,1,2,3,4]},({X,Y,curve,shade})=>{
        shade(start,end,f,()=>0);
        curve(f,tail?1:.014,xmax);
        const boundary=tail?end:start;
        line(ctx,[[X(boundary),Y(0)],[X(boundary),Y(f(boundary))]],palette.mauve,1.6,[5,4]);
      });
    });
    function update(){
      draw();
      const leading=mode==='tail'?`x⁻², b = ${b()}.`:`x⁻¹ᐟ², ε = ${number(eps(),5)}. ${B('Move ε toward 0 from the right.','Dekatkan ε ke 0 dari kanan.')}`;
      const toward=B('approaching','mendekati');
      p.say(leading+(show?(mode==='tail'?` 1 − 1/b = ${number(1-1/b())}, ${toward} 1.`:` 2 − 2√ε = ${number(2-2*Math.sqrt(eps()))}, ${toward} 2.`):
        B(' Predict the limit before revealing.',' Prediksi limit sebelum membuka hasil.')));
    }
    p.choices([['tail','Infinite upper bound'],['near','Undefined endpoint']],mode,k=>{mode=k;update();});
    p.range('Cutoff step',1,8,1,stage,v=>{stage=v;update();});
    reveal(p,v=>{show=v;update();},'Reveal limiting expression');
    update();
  }


  function volume(root){
    const p=panel(root,B(
      'Move the gold slice, then change the sweep angle to see the region turn into a solid.',
      'Geser irisan emas, lalu ubah sudut putar untuk melihat daerahnya membentuk benda ruang.'
    ),B('Generating region in the coordinate plane, with a marked slice perpendicular to the rotation axis.',
        'Daerah pembentuk pada bidang koordinat, dengan irisan yang tegak lurus sumbu putar.'));
    const views=makeEl('div','',{class:'revolution-views'});
    const profile=makeEl('figure','',{class:'revolution-figure'});
    const solid=makeEl('figure','',{class:'revolution-figure'});
    const caption=makeEl('figcaption',B('Generating region','Daerah pembentuk'));
    const caption3d=makeEl('figcaption',B('Rotatable 3D view','Model 3D yang bisa diputar'));
    const canvas3d=makeEl('canvas','',{
      class:'orbit-canvas',role:'img',
      'aria-label':B('3D solid of revolution. Drag or use the arrow keys to change the viewing angle.',
        'Benda putar 3D. Seret atau gunakan tombol panah untuk mengubah sudut pandang.')
    });
    const instruction=makeEl('p',B(
      'Drag the 3D view to orbit it. With a keyboard, focus the view and use the arrow keys.',
      'Seret model 3D untuk melihatnya dari sisi lain. Jika memakai keyboard, pilih model lalu tekan tombol panah.'
    ),{class:'orbit-instruction',id:'orbit-instructions'});
    p.canvas.replaceWith(views);
    profile.append(caption,p.canvas);
    solid.append(caption3d,canvas3d,instruction);
    views.append(profile,solid);

    let mode='washer',at=1,degrees=260,sliceOnly=false,show=false;
    const models={
      washer:{axis:'x',axisLabel:B('x-axis','Sumbu-x'),outer:u=>4-u,inner:1,maxRadius:4,
        curve:'R(x)=4-x',region:'y=4-x,\\quad y=1'},
      x:{axis:'x',axisLabel:B('x-axis','Sumbu-x'),outer:u=>u+1,inner:0,maxRadius:3,
        curve:'R(x)=x+1',region:'y=x+1,\\quad y=0'},
      y:{axis:'y',axisLabel:B('y-axis','Sumbu-y'),outer:u=>u+1,inner:0,maxRadius:3,
        curve:'R(y)=y+1',region:'x=y+1,\\quad x=0'}
    };
    const info=makeEl('p','',{class:'revolution-region'});
    views.before(info);
    const chart=surface(p.canvas,(ctx,w,h)=>{
      const model=models[mode];
      const outer=model.outer,inner=model.inner;
      const isX=model.axis==='x';
      plot(ctx,w,h,{
        xmin:-.12,xmax:isX?2.5:3.4,ymin:-.1,ymax:isX?model.maxRadius+.45:2.35,
        xticks:isX?[0,1,2]:[0,1,2,3],yticks:isX?[0,1,2,3,4].filter(v=>v<=model.maxRadius):[0,1,2]
      },({X,Y,curve,shade})=>{
        const gold='#b7671a';
        if(isX){
          shade(0,2,outer,()=>inner);
          curve(outer,0,2);
          curve(()=>inner,0,2,inner?palette.mauve:palette.axis,1.6);
          line(ctx,[[X(0),Y(0)],[X(2.4),Y(0)]],palette.axis,1.4,[5,4]);
          if(inner)line(ctx,[[X(at),Y(0)],[X(at),Y(inner)]],gold,1.3,[4,4]);
          line(ctx,[[X(at),Y(inner)],[X(at),Y(outer(at))]],gold,4);
          if(show){
            line(ctx,[[X(at)-7,Y(outer(at))],[X(at)+7,Y(outer(at))]],gold,1.3);
            text(ctx,'R',X(at)+10,Y(outer(at))-4,gold);
            if(inner)text(ctx,'r',X(at)+10,Y(inner)+4,palette.mauve);
          }
        }else{
          ctx.fillStyle=palette.blue;ctx.beginPath();ctx.moveTo(X(0),Y(0));
          ctx.lineTo(X(1),Y(0));ctx.lineTo(X(3),Y(2));ctx.lineTo(X(0),Y(2));ctx.closePath();ctx.fill();
          curve(v=>v-1,1,3);
          line(ctx,[[X(0),Y(0)],[X(0),Y(2.2)]],palette.axis,1.4,[5,4]);
          line(ctx,[[X(0),Y(at)],[X(outer(at)),Y(at)]],gold,4);
          if(show)text(ctx,'R',X(outer(at))+8,Y(at)-5,gold);
        }
      });
    });
    const scene=window.Revolution.attach(canvas3d,{surface,instruction:instruction.id});

    const details=makeEl('div','',{class:'revolution-equations'});
    p.controls.after(details);
    p.legend([[B('Generating region','Daerah pembentuk'),palette.teal],
      [B('Selected slice','Irisan terpilih'),'#b7671a'],[B('Axis of rotation','Sumbu putar'),palette.axis,true]]);
    const fullSweep=B('Set to 360°','Putar 360°'),startSweep=B('Set to 0°','Kembali ke 0°');
    function update(){
      const model=models[mode],symbol=model.axis;
      chart();
      scene.update(model,at,degrees,sliceOnly);
      info.innerHTML=M(B('Boundaries ','Batas daerah ')+'⟦'+model.region+'⟧ · ⟦0\\le '+symbol+'\\le2⟧');
      sweepPreset.textContent=degrees===360?startSweep:fullSweep;
      isolate.setAttribute('aria-pressed',String(sliceOnly));
      canvas3d.setAttribute('aria-label',B(
        '3D view, '+degrees+' degrees of sweep about the '+symbol+'-axis. Drag or use arrow keys to orbit.',
        'Model 3D, putaran '+degrees+' derajat terhadap sumbu-'+symbol+'. Seret atau gunakan tombol panah untuk mengubah sudut pandang.'
      ));
      details.hidden=!show;
      const outer=model.outer(at),inner=model.inner;
      if(show){
        details.innerHTML=M('⟦'+model.curve+',\\quad r='+inner+'⟧ · '+B('At ','Pada ')+
          '⟦'+symbol+'='+at+',\\quad R='+outer+'⟧ · '+
          '⟦A=\\pi('+outer+'^2-'+inner+'^2)='+Number((outer*outer-inner*inner).toFixed(4))+'\\pi⟧');
      }
      let sweepNote;
      if(degrees===0){
        sweepNote=B('At 0°, the gold strip sits in the original plane. Increase the angle to trace its path.',
          'Pada 0°, irisan emas masih di bidang awal. Tambah sudut untuk melihat lintasan putarnya.');
      }else if(degrees<360){
        sweepNote=sliceOnly
          ?B('The strip sweeps out part of a cross-section. Complete the turn to see its full shape.',
              'Irisan sedang membentuk sebagian penampang. Lanjutkan sampai 360° untuk melihat bentuk utuhnya.')
          :B('The opening shows the inside. A full 360° turn completes the solid.',
              'Bagian yang terbuka memperlihatkan bagian dalam. Putaran 360° membentuk benda utuh.');
      }else{
        sweepNote=B('A full turn makes a '+(inner?'washer with a hole':'disk without a hole')+' at this slice.',
          'Satu putaran penuh membentuk '+(inner?'cincin berlubang':'cakram tanpa lubang')+' pada irisan ini.');
      }
      const direction=symbol==='x'
        ?B('Vertical slices. Integrate with respect to x.','Irisannya vertikal. Integralkan terhadap x.')
        :B('Horizontal slices. Integrate with respect to y.','Irisannya horizontal. Integralkan terhadap y.');
      p.say(sweepNote+' '+direction);
    }

    p.choices([['washer',B('Washer about x','Cincin · sumbu-x')],
      ['x',B('Disk about x','Cakram · sumbu-x')],['y',B('Disk about y','Cakram · sumbu-y')]],mode,key=>{mode=key;update();});
    p.range(B('Slice position','Posisi irisan'),.25,1.75,.25,at,v=>{at=v;update();});
    const sweep=p.range(B('Sweep angle','Sudut putar'),0,360,5,degrees,v=>{degrees=v;update();},v=>v+'°');
    const sweepPreset=p.button(fullSweep,()=>{
      sweep.value=degrees===360?0:360;
      sweep.dispatchEvent(new Event('input'));
    });
    const isolate=p.button(B('Isolate slice','Tampilkan irisan saja'),()=>{
      sliceOnly=!sliceOnly;
      isolate.textContent=sliceOnly?B('Show solid','Tampilkan benda utuh'):B('Isolate slice','Tampilkan irisan saja');
      update();
    });
    p.button(B('Reset view','Atur ulang sudut pandang'),()=>scene.reset());
    reveal(p,v=>{show=v;update();},B('Show radii and area','Tampilkan jari-jari dan luas'));
    update();
  }

  const zero=()=>0;
  const square=x=>x*x;
  const identity=x=>x;
  const fourX=x=>4*x;
  const checkpointCurves=[[square,'y=x^2'],[fourX,'y=4x']];
  const checkpointFrame=[-.5,4.6,-1,20,[0,1,2,3,4],[0,4,8,12,16]];
  const checkpointRegion={bounds:[0,4],outer:fourX,inner:square};
  const sineVelocity=x=>2*Math.sin(x);
  const velocityPlot={
    frame:[-.37,6.65,-2.6,2.6,[0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI],[-2,-1,0,1,2]],
    axes:{xlabel:'t',ylabel:'v',xTickLabel:v=>['0','π/2','π','3π/2','2π'][Math.round(v*2/Math.PI)]},
    curves:[[sineVelocity,'v(t)=2\\sin t']],
    region:{bounds:[0,2*Math.PI],outer:sineVelocity,signChange:Math.PI,aboveFirst:true}
  };
  const linearVelocity=t=>2*t-3;
  const linearVelocityPlot={
    frame:[-.35,2.32,-3.65,1.65,[0,1,2],[-3,-2,-1,0,1]],
    axes:{xlabel:'t',ylabel:'v'},
    curves:[[linearVelocity,'v(t)=2t-3']],
    region:{bounds:[0,2],outer:linearVelocity,given:true,signChange:1.5}
  };
  const practiceFigures={
    '7.3-core':{
      frame:[-.5,3.5,-1,12,[0,1,2,3],[0,3,6,9]],
      curves:[[x=>x*x+x,'y=x^2+x']],focus:2
    },
    '7.3-challenge':{
      frame:[-.65,3,-.5,3.6,[0,1,2,3],[0,1,2,3]],
      curves:[[x=>Math.sqrt(3*x+1),'y=\\sqrt{3x+1}',-1/3]],focus:1
    },
    '7.3-advanced':{
      frame:[-1.2,4.3,-.5,12.5,[-1,0,1,2,3,4],[0,3,6,9,12]],
      curves:[[x=>x*x-2*x+3,'y=x^2-2x+3'],[x=>2-x/4,'y=-\\frac{x}{4}+2']]
    },
    '8.1-challenge':{
      frame:[-2.25,4.25,-29,12,[-2,0,2,4],[-24,-16,-8,0,8]],
      curves:[[x=>x**3-3*x*x-9*x,'f(x)=x^3-3x^2-9x']]
    },
    '8.1-advanced':{
      frame:[-1.5,3.3,-10,16,[-1,0,1,2,3],[-8,-4,0,4,8,12]],
      curves:[[x=>x**3-3*x*x+4*x,'f(x)=x^3-3x^2+4x']]
    },
    '8.2-core':{
      frame:[-.25,6.25,-5.6,8,[0,2,4,6],[-4,0,4]],
      curves:[[x=>x*x-6*x+5,'y=x^2-6x+5']]
    },
    '8.2-challenge':{
      frame:[-1.3,3.45,-5,6,[-1,0,1,2,3],[-4,0,4]],
      curves:[[x=>x**3-3*x*x+2,'y=x^3-3x^2+2']]
    },
    '9.5-core':{
      frame:[-.25,2.4,-1,16,[0,1,2],[0,4,8,12]],
      curves:[[x=>3*x*x+1,'y=3x^2+1']],region:{bounds:[0,2],outer:x=>3*x*x+1,given:true}
    },
    '9.5-challenge':{
      frame:[-.25,2.4,-.45,3.5,[0,1,2],[0,1,2,3]],
      curves:[[x=>Math.sqrt(2*x+5),'y=\\sqrt{2x+5}']],
      region:{bounds:[0,2],outer:x=>Math.sqrt(2*x+5),given:true}
    },
    '9.6-core':{
      frame:[-.45,2.55,-.55,3.9,[0,1,2],[0,1,2,3]],
      curves:[[x=>x+1,'y=x+1']],region:{bounds:[0,2],outer:x=>x+1,given:true}
    },
    '9.6-challenge':{
      frame:[-.45,2.55,-1.65,1.65,[0,1,2],[-1,0,1]],
      curves:[[x=>x-1,'y=x-1']],
      region:{bounds:[0,2],outer:x=>x-1,given:true,signChange:1}
    },
    '9.6-advanced':{
      frame:[-.4,3,-.45,3.7,[0,1,2],[0,1,2,3]],
      curves:[[x=>2*Math.sqrt(x),'y=2\\sqrt{x}',0]],
      region:{axis:'y',bounds:[1,3],outer:y=>y*y/4,given:true},
      slice:.5
    },
    '9.7-core':{
      frame:[-.45,1.55,-.4,3.7,[0,1],[0,1,2,3]],
      curves:[[x=>3-x,'y=3-x'],[x=>x+1,'y=x+1']],
      region:{bounds:[0,1],outer:x=>3-x,inner:x=>x+1,given:true},slice:.5
    },
    '9.7-challenge':{
      frame:[-2.65,2.25,-1.35,4.8,[-2,-1,0,1,2],[-1,0,1,2,3,4]],
      curves:[[x=>4-x*x,'y=4-x^2'],[x=>x+2,'y=x+2']],
      region:{bounds:[-2,1],outer:x=>4-x*x,inner:x=>x+2},slice:.5
    },
    '9.7-advanced':{
      frame:[-.4,1.7,-1.25,2.65,[0,1],[-1,0,1,2]],
      curves:[[square,'y=x^2'],[x=>2*x-1]],
      tangent:true,region:{bounds:[0,1],outer:square,inner:x=>2*x-1},slice:.5
    },
    '9.9-core':{
      frame:[-.35,2.5,-.4,2.6,[0,1,2],[0,1,2]],
      curves:[[identity,'y=x']],region:{bounds:[0,2],outer:identity,given:true},
      revolve:2,viewYaw:.4
    },
    '9.9-challenge':{
      frame:[-.4,2.6,-.45,3.7,[0,1,2],[0,1,2,3]],
      curves:[[x=>x*x-1,'x=\\sqrt{y+1}',0]],
      region:{axis:'y',bounds:[0,3],outer:y=>Math.sqrt(y+1),given:true},
      revolve:2
    },
    '9.9-advanced':{
      frame:[-.35,2.5,-.5,5.7,[0,1,2],[0,1,2,3,4,5]],
      curves:[[x=>5-x*x,'y=5-x^2'],[()=>1,'y=1']],
      region:{bounds:[0,2],outer:x=>5-x*x,inner:()=>1,given:true},
      revolve:5
    },
    'ch9-4-0':{
      frame:[-.45,4.65,-.7,9.2,[0,1,2,3,4],[0,2,4,6,8]],
      curves:[[x=>2*x,'y=2x']],region:{bounds:[0,4],outer:x=>2*x,given:true}
    },
    'ch9-6-0':{frame:checkpointFrame,curves:checkpointCurves},
    'ch9-6-1':{frame:checkpointFrame,curves:checkpointCurves,region:checkpointRegion,slice:.5},
    'ch9-6-2':{frame:checkpointFrame,curves:checkpointCurves,region:checkpointRegion,revolve:16},
    '11.3-core':velocityPlot,'11.3-challenge':velocityPlot,
    '11.3-core-2':linearVelocityPlot,'11.3-challenge-2':linearVelocityPlot,
    '11.3-advanced':{
      frame:[-.18,1.2,-.16,1.27,[0,.5,1],[0,.25,.5,.75,1]],
      curves:[[x=>Math.exp(-x),'y=e^{-x}'],[x=>Math.exp(-2*x),'y=e^{-2x}']],
      region:{bounds:[0,1],outer:x=>Math.exp(-x),inner:x=>Math.exp(-2*x),given:true}
    },
    '11.3-advanced-2':{
      frame:[-.23,1.8,-.2,1.24,[0,Math.PI/2],[0,.5,1]],
      axes:{xTickLabel:v=>v===0?'0':'π/2'},
      curves:[[Math.sin,'y=\\sin x'],[Math.cos,'y=\\cos x']],
      region:{bounds:[0,Math.PI/2],outer:x=>Math.max(Math.sin(x),Math.cos(x)),
        inner:x=>Math.min(Math.sin(x),Math.cos(x)),given:true}
    },
    'ch11-2-1':{
      frame:[-.27,3.55,-3.7,3.7,[0,Math.PI/2,Math.PI],[-3,0,3]],
      axes:{xlabel:'t',ylabel:'v',xTickLabel:v=>['0','π/2','π'][Math.round(v*2/Math.PI)]},
      curves:[[t=>3*Math.cos(t),'v(t)=3\\cos t']],
      region:{bounds:[0,Math.PI],outer:t=>3*Math.cos(t),signChange:Math.PI/2,aboveFirst:true}
    }
  };
  const practiceColors=[palette.teal,palette.mauve];
  const sliceColor='#a45e22';

  function practice(key,box){
    const data=practiceFigures[key];
    if(!data)return;
    const {frame,curves,region,revolve,focus,tangent}=data;
    const [xmin,xmax,ymin,ymax,xticks,yticks]=frame;
    const visual=makeEl('div','',{class:'practice-visual'});
    const profile=makeEl('figure','',{class:'revolution-figure'});
    const chartTitle=region?B('Region on the graph','Daerah pada grafik'):B('Sketch of the graph','Sketsa grafik');
    const caption=makeEl('figcaption',chartTitle);
    const legend=makeEl('ul','',{class:'legend'});
    function addLegend(label,color,kind=''){
      const entry=makeEl('li','',{class:kind});
      const icon=makeEl('i','',{'aria-hidden':'true'});
      icon.style.setProperty('--swatch',color);
      const desc=makeEl('span');
      desc.innerHTML=M(label);
      entry.append(icon,desc);
      legend.append(entry);
    }
    curves.forEach(([,label],index)=>{
      addLegend(label?'⟦'+label+'⟧':B('Tangent at ⟦x=1⟧','Garis singgung di ⟦x=1⟧'),
        practiceColors[index],tangent&&index===1?'dashed':'');
    });
    if(region?.signChange!==undefined){
      const horizontalName=data.axes?.xlabel??'x';
      addLegend(B('Above the '+horizontalName+'-axis','Di atas sumbu-'+horizontalName),palette.blue,'legend-fill');
      addLegend(B('Below the '+horizontalName+'-axis','Di bawah sumbu-'+horizontalName),palette.purple,'legend-fill');
    }
    if(data.slice!==undefined||revolve){
      const horizontal=region.axis==='y';
      addLegend(horizontal?B('Horizontal slice','Irisan mendatar'):B('Vertical slice','Irisan tegak'),sliceColor);
    }
    const canvas=makeEl('canvas','',{role:'img','aria-label':chartTitle});
    profile.append(caption,canvas,legend);
    const views=makeEl('div','',{class:revolve?'revolution-views':'practice-graph'});
    views.append(profile);
    visual.append(views);
    const prompt=box.querySelector('.prompt');
    if(prompt)prompt.after(visual);
    else box.prepend(visual);

    const [start,end]=region?.bounds??[0,1];
    const outer=region?.outer;
    const inner=region?.inner??zero;
    const axis=region?.axis??'x';
    let at=start+(end-start)*(data.slice??.54);
    const graph=surface(canvas,(ctx,w,h)=>{
      plot(ctx,w,h,{xmin,xmax,ymin,ymax,xticks,yticks,...data.axes},({X,Y,curve,shade})=>{
        const screen=(u,r)=>axis==='x'?[X(u),Y(r)]:[X(r),Y(u)];
        if(region){
          if(axis==='y'){
            const edge=Array.from({length:65},(_,i)=>start+(end-start)*i/64);
            const points=[...edge.map(u=>screen(u,outer(u))),...edge.reverse().map(u=>screen(u,inner(u)))];
            ctx.beginPath();
            points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
            ctx.closePath();ctx.fillStyle=palette.blue;ctx.fill();
          }else if(region.signChange!==undefined){
            const [positive,negative]=region.aboveFirst?[[start,region.signChange],[region.signChange,end]]:
              [[region.signChange,end],[start,region.signChange]];
            shade(...positive,outer,inner,palette.blue);
            shade(...negative,inner,outer,palette.purple);
          }else{
            shade(start,end,outer,inner);
          }
          if(region.given){
            for(const u of [start,end]){
              line(ctx,[screen(u,inner(u)),screen(u,outer(u))],palette.axis,1.35,[4,3]);
            }
          }
        }
        curves.forEach(([f,,from=xmin],index)=>{
          curve(f,from,xmax,practiceColors[index],2.35,tangent&&index===1?[6,4]:[]);
        });
        if(focus!==undefined){
          const y=curves[0][0](focus);
          line(ctx,[[X(focus),Y(0)],[X(focus),Y(y)]],sliceColor,1.25,[4,4]);
          dot(ctx,X(focus),Y(y),sliceColor,4);
        }
        if(revolve||data.slice!==undefined){
          line(ctx,[screen(at,inner(at)),screen(at,outer(at))],sliceColor,3.5);
        }
      });
    });
    if(revolve){
      const solid=makeEl('figure','',{class:'revolution-figure'});
      const title=B('3D solid of revolution','Benda putar 3D');
      const canvas3d=makeEl('canvas','',{class:'orbit-canvas',role:'img','aria-label':title});
      const instruction=makeEl('p',B(
        'Drag the model to orbit it, or focus it and use the arrow keys.',
        'Seret model untuk melihat dari sisi lain. Dengan keyboard, pilih model lalu tekan tombol panah.'
      ),{class:'orbit-instruction',id:'practice-orbit-'+key});
      solid.append(makeEl('figcaption',title),canvas3d,instruction);
      views.append(solid);
      const controls=makeEl('div','',{class:'practice-visual-controls'});
      visual.append(controls);
      const model={axis,axisLabel:axis==='x'?B('x-axis','Sumbu-x'):B('y-axis','Sumbu-y'),
        bounds:[start,end],outer,inner,maxRadius:revolve};
      const scene=window.Revolution.attach(canvas3d,{surface,instruction:instruction.id,viewYaw:data.viewYaw});
      let degrees=265,sliceOnly=false;
      const update=()=>scene.update(model,at,degrees,sliceOnly);
      function slider(name,min,max,value,change,showDegrees=false){
        const label=makeEl('label');
        const labelText=makeEl('span',name);
        const input=makeEl('input','',{type:'range',min,max,value,'aria-label':name});
        const output=showDegrees?makeEl('span',value+'°',{class:'practice-angle','aria-hidden':'true'}):null;
        input.oninput=()=>{
          if(output)output.textContent=input.value+'°';
          change(+input.value);
        };
        label.append(labelText);
        if(output)label.append(output);
        label.append(input);
        controls.append(label);
      }
      slider(B('Angle of rotation','Sudut putar'),0,360,degrees,value=>{degrees=value;update();},true);
      slider(B('Move the slice','Geser irisan'),0,100,54,value=>{
        at=start+(end-start)*value/100;graph();update();
      });
      const actions=makeEl('div','',{class:'practice-visual-actions'});
      const isolate=makeEl('button',B('Show only the slice','Lihat irisan saja'),
        {type:'button',class:'button compact','aria-pressed':'false'});
      isolate.onclick=()=>{
        sliceOnly=!sliceOnly;
        isolate.setAttribute('aria-pressed',String(sliceOnly));
        update();
      };
      const reset=makeEl('button',B('Reset view','Atur ulang tampilan'),{type:'button',class:'button compact'});
      reset.onclick=()=>scene.reset();
      actions.append(isolate,reset);
      controls.append(actions);
      update();
    }
  }

  const widgets={
    '7.1':root=>chord(root),'7.2':root=>chain(root),'7.3':tangent,'7.4':root=>derivatives(root,'7.4'),
    '8.1':root=>derivatives(root,'8.1'),'8.2':root=>derivatives(root,'8.2'),'8.3':rectangle,
    '8.4':root=>chord(root,true),'8.5':connected,
    '9.1':root=>constants(root,false),'9.2':root=>constants(root,true),
    '9.3':root=>chain(root,true),'9.4':root=>chain(root,true,true),'9.5':definite,
    '9.6':signedArea,'9.7':betweenCurves,'9.8':improper,'9.9':volume,
    ...window.ContinuationVisuals({B,palette,number,panel,surface,plot,line,dot}),
    ...window.UniversityVisuals({B,palette,number,panel,surface,plot,line,dot})
  };
  window.Explorations={mount(id,root){widgets[id](root);},bridge,practice};
})();

