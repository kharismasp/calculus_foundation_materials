
(() => {
  'use strict';
  const esc = (s='') => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿʳᵐᵃᵇᵏˣᐟ';
  const subs='₀₁₂₃₄₅₆₇₈₉ₙᵣₜₓₖₘₐₑₒ';
  const glyphs=supers+subs;
  const scripts=new RegExp('^(?:['+supers+']+|['+subs+']+)','u');
  const token=new RegExp('^(?:\\d+(?:\\.\\d+)?|[A-Za-z]+|['+supers+']+|['+subs+']+|[+−\\-×÷·*/=≈<>≤≥≠±′″√π∞∫εΔΣ∣|^_→()\\[\\],!])','u');
  const macro={'∫':'\\int ','Σ':'\\sum ','π':'\\pi ','∞':'\\infty ','ε':'\\varepsilon ',
    '−':'-','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','≈':'\\approx ','±':'\\pm ','→':'\\to ',
    '×':'\\times ','·':'\\cdot ','÷':'\\div ','′':"'",'″':"''",'cm':'\\mathrm{cm}','mm':'\\mathrm{mm}',
    'Δ':'\\Delta ','lim':'\\lim '};
  const allowed=/^(?:[a-zA-Z]|d[AxVYyxuvrhsft]|sqrt|lim|ar|ax|bx|uw|nd|cm|mm)$/;
  const signal=new RegExp('['+glyphs+'+−×÷·*/=≈<>≤≥≠±′″√π∞∫εΔΣ∣|^_→]','u');
  const ops=/^[+−\-×÷·*/=≈<>≤≥≠±→]$/u;
  const bare=/^(?![aAIO])[A-Za-z]$/u;
  const translate=t=>macro[t]??(/^d[AxVYyxuvrhsft]$/.test(t)?'\\mathrm{d}'+t[1]:t);
  const scale=(value,isSuper)=>{
    const from=isSuper?supers:subs,to=isSuper?'0123456789-+nrmabkx/':'0123456789nrtxkmaeo';
    return [...value].map(c=>to[from.indexOf(c)]||c).join('');
  };
  function toLatex(input){
    const v=input.trim();
    if(/^[A-Z]\(\d+,\s*\d+\)$/.test(v)&&v.startsWith('C'))return v.replace(/C\((\d+),\s*(\d+)\)/,'\\binom{$1}{$2}');
    const atoms=v.match(new RegExp(token.source.slice(1),'gu'))||[];
    let i=0;
    const take=()=>atoms[i++];
    const peek=()=>atoms[i];
    function atom(){
      let t=take(), result, inner;
      if(t==='('||t==='['||t==='∣'||t==='|'){
        const end=t==='('?')':t==='['?']':t;
        inner=expr(end);
        if(peek()===end)take();
        result=t==='|'||t==='∣'?'\\lvert '+inner+' \\rvert':t+inner+end;
        if(t==='|'||t==='∣')inner=result;
      }else if(t==='√'||t==='sqrt'){
        result='\\sqrt{'+(i<atoms.length?atom().core:'')+'}';
      }else if(t==='C'&&peek()==='('&&atoms[i+2]===','&&atoms[i+4]===')'){
        result='\\binom{'+atoms[i+1]+'}{'+atoms[i+3]+'}';i+=5;
      }else result=translate(t);
      while(i<atoms.length){
        t=peek();
        if(t==='′'||t==='″'){
          take();result+=translate(t);inner=undefined;
        }else if(scripts.test(t)||t==='∞'&&result==='S'){
          take();const raised=supers.includes(t[0]);
          const val=t==='∞'?'\\infty':scale(t,raised);
          const written=val.includes('/')?'\\tfrac{'+val.split('/').join('}{')+'}':val;
          result+=(raised?'^':'_')+'{'+written+'}';inner=undefined;
        }else if(t==='^'||t==='_'){
          take();const sign=peek()==='-'||peek()==='−'?translate(take()):'';
          const val=peek()==='('||peek()==='['?atom().core:translate(take()||'');
          result+=t+'{'+sign+val+'}';inner=undefined;
        }else break;
      }
      return {tex:result,core:inner??result};
    }
    function expr(stop){
      let out='',prod=[];
      const flush=()=>{out+=prod.map(a=>a.tex).join('');prod=[];};
      while(i<atoms.length&&peek()!==stop){
        const p=peek();
        if(p==='/'&&prod.length&&i+1<atoms.length&&!ops.test(atoms[i+1])){
          take();
          // An integral or a number already separated by an operator remains outside the numerator.
          const previous=prod[0]?.tex.startsWith('\\int')?prod.shift():null;
          const denominator=atom();
          const units=prod.some(n=>n.tex.includes('\\mathrm{cm}')||n.tex.includes('\\mathrm{mm}'));
          const numerator=prod.length===1?prod[0].core:prod.map(n=>n.tex).join('');
          const fraction=units?numerator+'/'+denominator.tex:'\\frac{'+numerator+'}{'+denominator.core+'}';
          prod=previous?[previous,{tex:fraction,core:fraction}]:[{tex:fraction,core:fraction}];
        }else if(ops.test(p)||p===','||p===')'||p===']'){
          flush();out+=translate(take());
        }else prod.push(atom());
      }
      flush();return out;
    }
    return expr();
  }

  function katex(latex,display=false,fallback=latex){
    try{return window.katex.renderToString(latex,{displayMode:display,throwOnError:true,strict:'ignore'});}
    catch{return '<span class="math-fallback">'+esc(fallback)+'</span>';}
  }

  function rich(input=''){
    let s=String(input).replace(/∫ from ([\d−\-]+) to ([\d∞−\-]+) of ([^.]+)/gu,(_,a,b,f)=>
      '⟦'+toLatex('∫_'+a+'^'+b+' '+f)+'⟧');
    let html='',i=0;
    while(i<s.length){
      const char=s[i];
      if(char==='⟦'){
        const end=s.indexOf('⟧',i+1);
        if(end>i){html+=katex(s.slice(i+1,end));i=end+1;continue;}
      }
      if(!/[A-Za-z0-9−+\-π√∫∞εΔΣ∣|(\[]/.test(char)||/[A-Za-z0-9'-]/.test(s[i-1]||'')){
        html+=esc(char);i++;continue;
      }
      let at=i,last=i,depth=0,abs=false,previous='';
      while(at<s.length){
        const gap=s.slice(at).match(/^\s+/)?.[0]||'';
        at+=gap.length;
        const t=s.slice(at).match(token)?.[0];
        if(!t)break;
        if(/^[A-Za-z]+$/.test(t)&&!allowed.test(t))break;
        if(t===','&&!depth)break;
        if((t===')'||t===']')&&!depth)break;
        if((t==='('||t==='[')&&!depth&&gap&&!ops.test(previous)&&previous!=='∫')break;
        if((t==='('||t==='[')&&/^[a-zA-Z]{2,}\b/.test(s.slice(at+1)))break;
        if(t==='('||t==='[')depth++;
        if(t===')'||t===']')depth--;
        if(t==='|'||t==='∣')abs=!abs;
        if(t==='-'&&/^[a-zA-Z]{2,}/.test(s.slice(at+1)))break;
        if(gap&&/^[a-zA-Z]$/.test(t)&&/^[A-Za-z]$/.test(s.slice(i,last))&&!depth&&!ops.test(previous))break;
        at+=t.length;previous=t;
        if(!depth&&!abs&&!ops.test(t)&&!['∫','√','^','_'].includes(t))last=at;
      }
      const raw=s.slice(i,last);
      const pureGrouping=/^[\[(]/.test(raw)&&!/[=,+−\-]/.test(raw)&&!/[\] ][²³⁴⁵⁶⁻]/.test(raw)&&!/[)\\]][²³⁴⁵⁶⁻]$/.test(raw);
      if(raw&&!pureGrouping&&(signal.test(raw)||bare.test(raw)||/^[A-Za-z]\([^)]*\)$/.test(raw)||/^[(\[][-−]?\d[^)\]]*,/.test(raw))){
        html+=katex(toLatex(raw),false,raw);i=last;
      }else{
        const word=s.slice(i).match(/^[A-Za-z]+/)?.[0]||char;
        html+=esc(word);i+=word.length;
      }
    }
    return html;
  }
  function display(tex){
    const id=window.StudyLanguage?.code==='id';
    const adapted=id?tex.replace('when ','jika ').replace('AP: ','Aritmetika: ').replace('GP: ','Geometri: ')
      .replace('{increasing}','{naik}').replace('{decreasing}','{turun}').replace('{ or }','{ atau }')
      .replace('{chord}','{tali~busur}').replace('{tangent}','{singgung}')
      .replaceAll('{slice}','{irisan}').replace('{top}','{atas}').replace('{bottom}','{bawah}'):tex;
    return adapted.replace(/\\quad(?=\((?:a\\ne|u=))/g,'\\qquad').split('\\qquad').map(piece=>'<span class="eq-part">'+katex('\\displaystyle '+piece.trim())+'</span>').join('');
  }
  window.StudyMath={rich,display,esc,toLatex};
})();

