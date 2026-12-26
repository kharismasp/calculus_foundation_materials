
(() => {
  'use strict';
  const lessons = window.LESSONS;
  const bridgePractice = window.BridgePractice;
  const calculusPractice = window.CalculusPractice;

  const {pair:B,tr:T,use:useLanguage}=window.StudyLanguage;
  const {rich:M,display:D,esc}=window.StudyMath;
  const chapters=[
    {id:7,title:'Differentiation',summary:['Turn a curve into a gradient function and use it to find tangent and normal lines.','Gunakan fungsi gradien untuk mencari garis singgung dan garis normal.']},
    {id:8,title:'Further Differentiation',summary:['Read a graph’s behaviour, model an optimum, and connect rates of change.','Baca perilaku kurva, modelkan nilai optimum, dan hubungkan laju perubahan.']},
    {id:9,title:'Integration',summary:['Recover a function, then use accumulation to find areas and volumes.','Cari kembali fungsi dari turunannya, lalu gunakan akumulasi untuk menghitung luas dan volume.']},
    ...window.Continuation.chapters
  ];
  const main = document.querySelector('main');
  const dialog = document.querySelector('#study-dialog');
  const keys = {progress:'p1studio-progress-v1', notes:'p1studio-notes-v1', ink:'p1studio-ink-v1'};
  const storage = {
    get(key, fallback) {try {return JSON.parse(localStorage.getItem(key)) ?? fallback;} catch {return fallback;}},
    set(key, value) {try {localStorage.setItem(key, JSON.stringify(value));} catch {}}
  };
  let progress = storage.get(keys.progress,{completed:{}, last:null, answers:{}, hints:{}});
  const save = () => storage.set(keys.progress, progress);
  function bridgeRecord(id){
    const records=progress.bridgePractice??(progress.bridgePractice={});
    return records[id]??(records[id]={});
  }
  const btn = (label, link, cls='') => `<a class="button ${cls}" href="${link}">${esc(label)}</a>`;
  const active = flag => flag ? 'true' : 'false';
  const cap = level => level[0].toUpperCase()+level.slice(1);
  const chapter = id => chapters.find(c=>c.id === Number(id));
  const chapterTitle=c=>B(T(c.title),c.titleId||T(c.title));

  const titleOf=t=>B(t.title,t.titleId||T(t.title));
  const calculusPracticeTitle=()=>B('Practice for Chapters 10–11','Latihan Bab 10–11');
  const homeLink=()=>`<a href="#home">${T('Home')}</a>`;
  const chapterPath=n=>T('Chapter')+' '+n;
  const completeTag=()=>`<span class="done" aria-label="${B('Complete','Selesai')}">✓</span>`;
  const topicLink=(t,current='',route='')=>`<a href="#lesson/${t.id}${route?'/'+route:''}" ${t.id===current?'aria-current="page"':''}><b>${t.id}</b><span>${esc(titleOf(t))}</span>${progress.completed[t.id]?completeTag():''}</a>`;
  const chapterTopics=number=>Object.values(lessons).filter(t=>t.id.startsWith(number+'.'))
    .sort((a,b)=>Number(a.id.split('.')[1])-Number(b.id.split('.')[1]));
  let proofObserver;
  function setPage(html,title){
    proofObserver?.disconnect();
    proofObserver=null;
    main.innerHTML=html;
    document.title=title+' · '+B('Pure Mathematics 1','Matematika Murni 1');
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }

  function home(){
    const cards=chapters.map(c=>{
      const list=chapterTopics(c.id);
      const complete=list.filter(t=>progress.completed[t.id]).length;
      return `<a class="chapter-card ch${c.id}" href="#chapter/${c.id}">
        <span class="ch-kicker">${chapterPath(c.id)}</span><h3>${chapterTitle(c)}</h3><p>${B(...c.summary)}</p>
        <span class="count">${complete?B(complete+' of '+list.length+' complete',complete+' dari '+list.length+' selesai'):list.length+' '+T('subtopics')}</span></a>`;
    }).join('');
    setPage(`<section class="hero"><div class="wrap hero-grid"><div>
      <h1>${B('Pure Mathematics&nbsp;1','Matematika Murni&nbsp;1')}<br>${T('Revision Studio')}</h1>
      <p class="lede">${B('Explore differentiation and integration in Chapters 7–12 through diagrams, worked examples, and exam-style questions.','Pelajari turunan dan integral di Bab 7–12 lewat eksplorasi visual, contoh bertahap, dan soal bergaya ujian.')}</p>
    </div>
    <figure class="hero-figure"><canvas id="intro-plot" role="img" aria-label="${B('A parabola, its horizontal tangent, and the shaded area between them.','Parabola, garis singgung horizontal, dan daerah di antaranya.') }"></canvas>
      <figcaption><strong>${B('From a stationary point to an area','Dari titik stasioner ke luas daerah')}</strong><a href="#bridge">${B('Try the linked question','Coba soal gabungan')}</a></figcaption>
    </figure>
    </div></section>
    <div class="wrap"><section class="section" aria-labelledby="chapter-heading"><div class="section-head"><h2 id="chapter-heading">${T('Explore the chapters')}</h2><div class="inline-buttons"><a href="#topics">${T('Full topic index')}</a>${btn(calculusPracticeTitle(),'#calculus-practice','compact')}</div></div><div class="cards">${cards}</div></section></div>`,T('Revision Studio'));
    window.Explorations.bridge(document.querySelector('#intro-plot'),true,true);
  }

  function continuationSection(isPage=false){
    const heading=B('Calculus continuation','Lanjutan kalkulus');
    const headingTag=isPage?'h1':'h2';
    return `<section class="section" aria-labelledby="continuation-heading">
      <div class="section-head"><${headingTag} id="continuation-heading">${heading}</${headingTag}>${btn(calculusPracticeTitle(),'#calculus-practice','compact')}</div>
      <div class="cards continuation-cards">${window.Continuation.chapters.filter(c=>c.id<13).map(c=>`<a class="chapter-card ch${c.id}" href="#chapter/${c.id}">
        <span class="ch-kicker">${chapterPath(c.id)}</span><h3>${chapterTitle(c)}</h3><p>${B(...c.summary)}</p>
        <span class="count">${chapterTopics(c.id).length} ${T('subtopics')}</span></a>`).join('')}</div>
    </section>`;
  }

  function continuationPage(){
    setPage(`<div class="wrap page"><div class="breadcrumb">${homeLink()}</div>
      ${continuationSection(true)}
      <section class="panel continuation-plan" aria-labelledby="study-order"><h2 id="study-order">${B('Study order','Urutan belajar')}</h2>
        <ol class="concept-list">
          <li>${B('Start with a short visual limit activity, then work through trigonometric, exponential and logarithmic derivatives.',
            'Mulai dari demo limit singkat, lalu pelajari turunan fungsi trigonometri, eksponen, dan logaritma.')} ${btn('10.0','#lesson/10.0','compact')}</li>
          <li>${B('Reverse the rules to integrate. Use a velocity graph to compare distance with displacement.',
            'Balik aturan turunan untuk mengintegralkan. Gunakan grafik kecepatan untuk membandingkan jarak dan perpindahan.')} ${btn('11.1','#lesson/11.1','compact')}</li>
          <li>${B('Continue to implicit curves, differential equations and polynomial approximations.',
            'Lanjutkan ke kurva implisit, persamaan diferensial, dan hampiran polinom.')} ${btn('12.1','#lesson/12.1','compact')}</li>
        </ol>
      </section>
      <button type="button" data-open="sources" class="button compact">${T('References')}</button>
    </div>`,B('Calculus continuation','Lanjutan kalkulus'));
  }

  function calculusPracticePage(){
    const heading=calculusPracticeTitle();
    const groups=[10,11].map(id=>({id,topics:chapterTopics(id).filter(topic=>calculusPractice.lessons[topic.id])}));
    setPage(`<div class="wrap page"><div class="breadcrumb">${homeLink()} / <a href="#continuation">${B('Calculus continuation','Lanjutan kalkulus')}</a></div>
      <h1>${heading}</h1>
      <p class="lede">${B('Pick one topic. Start with a short check, write one line of working, then try a full problem. Open the hints when you need them.',
        'Pilih satu topik. Mulai dengan cek singkat, tulis satu baris cara mulai, lalu coba satu soal utuh. Buka petunjuk jika perlu.')}</p>
      <div class="route-grid university-route calculus-route">
      ${groups.map(({id,topics})=>`<section class="route-card ch${id}">
        <h2>${chapterPath(id)} · ${chapterTitle(chapter(id))}</h2>
        <div class="index-list">${topics.map(t=>topicLink(t,'','practice')).join('')}</div>
        </section>`).join('')}
      </div>
      <section class="panel university-callout">
        <div><h2>${B('Mixed practice','Latihan campuran')}</h2>
        <p>${B('Try two problems that connect derivatives and integrals. Start by explaining what you need to find.',
          'Coba dua soal yang menghubungkan turunan dan integral. Mulai dengan menuliskan apa yang perlu dicari.')}</p></div>
        ${btn(B('Open mixed practice','Buka latihan campuran'),'#calculus-practice/mixed')}
      </section>
    </div>`,heading);
  }

  function mixedPracticePage(){
    const heading=B('Mixed practice for Chapters 10–11','Latihan campuran Bab 10–11');
    setPage(`<div class="wrap page ch11"><div class="breadcrumb">${homeLink()} / <a href="#calculus-practice">${calculusPracticeTitle()}</a></div>
      <h1>${heading}</h1>
      <p class="lede">${B('Pick one problem and write how you would start. Open a hint when you need it.',
        'Pilih satu soal dan tulis cara memulainya. Buka petunjuk jika perlu.')}</p>
      <div id="bridge-mixed-list"></div>
    </div>`,heading);
    window.BridgeWorkshop.mountMixed(main.querySelector('#bridge-mixed-list'),calculusPractice.mixed,bridgeRecord('chapters-mixed'),save);
  }

  function index(only){
    const c=chapter(only);
    setPage(`<div class="wrap page"><div class="breadcrumb">${homeLink()}${c?' / <a href="#topics">'+T('Chapters')+'</a>':''}</div>
    <h1>${c?chapterTitle(c):T('All topics')}</h1><p class="lede">${c?B(...c.summary):B('Choose a subtopic to learn, or open a chapter’s exam checkpoint.','Pilih subtopik untuk belajar atau buka latihan ujian di salah satu bab.')}</p>
    ${(c?[c]:chapters).map(ch=>`<section class="index-group ch${ch.id}">
      <div class="section-head"><h2>${c?T('Subtopics'):chapterPath(ch.id)+' · '+chapterTitle(ch)}</h2><div class="inline-buttons">${c&&(c.id===10||c.id===11)?btn(calculusPracticeTitle(),'#calculus-practice','compact'):''}${btn(T('Exam checkpoint'),'#checkpoint/'+ch.id,'compact')}</div></div>
      <div class="index-list">${chapterTopics(ch.id).map(t=>topicLink(t)).join('')}</div></section>`).join('')}
    </div>`,c?chapterTitle(c):T('All topics'));
  }

  function proofSection(proofs){
    if(!proofs?.length)return '';
    return `<section class="panel" id="proof" aria-labelledby="proof-heading">
      <h2 id="proof-heading">${B('Proofs','Pembuktian')}</h2>
      ${proofs.map(({title,idea,steps,diagram},i)=>`<details class="proof-item" data-proof="${i}">
        <summary>${esc(B(...title))}</summary>
        <p class="proof-idea">${M(B(...idea))}</p>
        ${diagram==='unit-circle'?`<figure class="proof-diagram">
          <canvas id="sine-limit-diagram" role="img" aria-label="${B('A unit circle with an inner triangle OAP, sector OAP and outer triangle OAT.',
            'Lingkaran satuan dengan segitiga dalam OAP, juring OAP, dan segitiga luar OAT.')}"></canvas>
          <figcaption>${B('Inner triangle OAP · Sector OAP · Outer triangle OAT',
            'Segitiga dalam OAP · Juring OAP · Segitiga luar OAT')}</figcaption>
        </figure>`:''}
        <ol class="steps proof-steps">${steps.map(([en,id,formula])=>
          `<li><p>${M(B(en,id))}</p>${formula?`<div class="proof-equation">${D(formula)}</div>`:''}</li>`).join('')}</ol>
      </details>`).join('')}
    </section>`;
  }

  function lesson(id,route=''){
    const item=lessons[id], c=chapter(id.split('.')[0]), list=chapterTopics(c.id);
    const position=list.findIndex(t=>t.id===id);
    const chapterTrack=calculusPractice.lessons[id], extraTrack=bridgePractice.lessons[id];
    const practiceRoute=route==='practice'&&!!chapterTrack;
    const lessonHref=t=>'#lesson/'+t.id+(practiceRoute?'/practice':'');
    const backlink=practiceRoute?'#calculus-practice':'#chapter/'+c.id;
    const next=list[position+1];
    const levelGroups=[...new Set(item.practice.map(q=>q.level))]
      .map(level=>item.practice.filter(q=>q.level===level));
    const hasExploration=item.explore!==false;
    const track=route==='bridge'&&extraTrack?extraTrack:chapterTrack||extraTrack;
    const isChapterTrack=track&&track===chapterTrack;
    const trackTitle=isChapterTrack?B('Guided practice','Latihan bertahap'):B('Extra practice','Latihan tambahan');
    const lessonSections=[
      ['concept',T('Understand the idea')],...(hasExploration?[['explore',T('Explore')]]:[]),
      ...(item.proofs?.length?[['proof',B('Proofs','Pembuktian')]]:[]),
      ['example',T('Worked example')],...(track?[['bridge-practice',trackTitle]]:[]),['practice',T('Your turn')]
    ];
    progress.last=id;
    save();
    setPage(`<div class="wrap lesson-layout ch${c.id}">
      <aside class="sidebar" aria-label="${B('Chapter subtopics','Subtopik bab')}"><strong>${chapterPath(c.id)} · ${chapterTitle(c)}</strong>
        ${list.map(t=>topicLink(t,id,practiceRoute?'practice':'')).join('')}<div class="aside-footer"><a href="#checkpoint/${c.id}">${T('Exam checkpoint')}</a><a href="#topics">${T('All chapters')}</a></div></aside>
      <article class="lesson">
        <details class="mobile-toc"><summary>${chapterPath(c.id)} · ${T('Subtopics')}</summary>${list.map(t=>topicLink(t,id,practiceRoute?'practice':'')).join('')}</details>
        <div class="breadcrumb"><a href="${backlink}">${practiceRoute?calculusPracticeTitle():chapterTitle(c)}</a> / ${id}</div>
        <div class="meta">${chapterPath(c.id)} · ${id}${item.page?' · '+T('Coursebook p.')+' '+item.page:''}</div>
        <h1>${esc(titleOf(item))}</h1><p class="lesson-lede">${M(B(...item.idea))}</p>
        <div class="concept-bridge"><strong>${T('Build on')}</strong><p>${M(B(...item.link))}</p></div>
        <nav class="lesson-map" aria-label="${B('On this page','Di halaman ini')}">
          ${lessonSections.map(([target,label])=>`<button type="button" data-jump="${target}">${label}</button>`).join('')}
        </nav>
        <section class="panel concept-panel" id="concept" aria-labelledby="concept-heading"><h2 id="concept-heading">${T('Understand the idea')}</h2>
          <ol class="concept-list">${B(item.concept,item.ind).map(text=>`<li>${M(text)}</li>`).join('')}</ol>
          <div class="formula-strip" tabindex="0" aria-label="${B('Key formula','Rumus utama')}">${D(item.formula)}</div></section>
        ${hasExploration?`<section class="panel" id="explore" aria-labelledby="explore-heading"><h2 id="explore-heading">${T('Explore')}</h2>
          <div id="exploration" class="explorer"></div></section>`:''}
        ${proofSection(item.proofs)}
        <section class="panel" id="example" aria-labelledby="example-heading"><h2 id="example-heading">${T('Worked example')}</h2>
          <p class="prompt">${M(B(item.example.prompt,item.example.promptId))}</p><ol class="steps" id="example-steps" aria-live="polite"></ol>
          <div class="inline-buttons"><button class="button" id="example-step" type="button">${T('Show first step')}</button><button class="button ghost" id="example-reset" type="button" hidden>${T('Hide steps')}</button></div></section>
        ${track?`<section class="panel bridge-panel" id="bridge-practice" aria-labelledby="bridge-heading">
          <div class="bridge-header"><h2 id="bridge-heading">${trackTitle}</h2>
            <div class="inline-buttons">
            ${isChapterTrack?`<a href="#calculus-practice">${calculusPracticeTitle()}</a>`:''}
            ${isChapterTrack&&extraTrack?`<a href="#lesson/${id}/bridge">${B('Extra practice','Latihan tambahan')}</a>`:''}
            </div></div>
          <div id="bridge-workshop"></div>
        </section>`:''}
        <section class="panel" id="practice" aria-labelledby="practice-heading"><h2 id="practice-heading">${T('Your turn')}</h2>
          <div class="levels" aria-label="${T('Difficulty')}">${levelGroups.map(([q],i)=>`<button type="button" data-level="${i}" aria-pressed="${active(i===0)}">${T(cap(q.level))}</button>`).join('')}</div>
          <div class="qnav practice-numbers" id="practice-numbers" role="group" aria-label="${T('Question number')}" hidden></div>
          <div id="practice-question"></div>
          <details class="concept"><summary>${T('Common mistake')}</summary><p>${M(B(item.practice[0].hintsEn[0],item.feedback))}</p></details>
        </section>
        <div class="topic-next"><div class="inline-buttons">
          ${position>0?btn(T('Previous topic'),lessonHref(list[position-1]),'compact'):''}
          <button class="button compact" type="button" id="complete-topic" aria-pressed="${active(progress.completed[id])}">${T(progress.completed[id]?'Topic complete ✓':'Mark topic complete')}</button>
        </div>${next?btn(B('Next: ','Berikutnya · ')+titleOf(next),lessonHref(next),'primary'):practiceRoute?btn(calculusPracticeTitle(),'#calculus-practice','primary'):btn(T('Exam checkpoint'),'#checkpoint/'+c.id,'primary')}</div>
      </article></div>`,id+' '+titleOf(item));
    main.querySelectorAll('[data-jump]').forEach(button=>button.onclick=()=>{
      const section=document.getElementById(button.dataset.jump);
      section.tabIndex=-1;
      section.focus({preventScroll:true});
      section.scrollIntoView({block:'start'});
    });
    if(hasExploration)window.Explorations.mount(id,document.querySelector('#exploration'));
    if(track){
      window.BridgeWorkshop.mount(main.querySelector('#bridge-workshop'),track,bridgeRecord(isChapterTrack?'chapters-'+id:id),save);
      if(route==='bridge'||practiceRoute){
        const section=main.querySelector('#bridge-practice');
        section.tabIndex=-1;section.focus({preventScroll:true});section.scrollIntoView({block:'start'});
      }
    }
    const proofCanvas=main.querySelector('#sine-limit-diagram');
    if(proofCanvas)proofObserver=window.ContinuationProofs.drawSineLimit(proofCanvas);
    const stepsData=B(item.example.stepsEn,item.example.steps);
    let step=0;
    const add=document.querySelector('#example-step'), reset=document.querySelector('#example-reset'), steps=document.querySelector('#example-steps');
    add.onclick=()=>{
      const element=document.createElement('li');
      element.innerHTML=M(stepsData[step++]);
      element.classList.add('reveal-in');
      steps.append(element);
      add.textContent=T(step===stepsData.length?'Example complete':'Show next step');
      add.disabled=step===stepsData.length;
      reset.hidden=false;
    };
    reset.onclick=()=>{
      step=0;steps.replaceChildren();add.disabled=false;
      add.textContent=T('Show first step');reset.hidden=true;add.focus();
    };
    const mark=document.querySelector('#complete-topic');
    mark.onclick=()=>{
      if(progress.completed[id])delete progress.completed[id];else progress.completed[id]=true;
      mark.setAttribute('aria-pressed',active(progress.completed[id]));
      mark.textContent=T(progress.completed[id]?'Topic complete ✓':'Mark topic complete');
      main.querySelectorAll('a[aria-current="page"]').forEach(link=>{
        const indicator=link.querySelector('.done');
        if(!progress.completed[id])indicator?.remove();
        else if(!indicator)link.insertAdjacentHTML('beforeend',completeTag());
      });
      save();
    };
    const levelButtons=[...document.querySelectorAll('[data-level]')];
    const container=document.querySelector('#practice-question');
    const numbers=document.querySelector('#practice-numbers');
    function showLevel(index){
      levelButtons.forEach((b,i)=>b.setAttribute('aria-pressed',active(index===i)));
      const group=levelGroups[index];
      numbers.hidden=group.length<2;
      numbers.innerHTML=numbers.hidden?'':group.map((_,i)=>`<button type="button" data-practice-index="${i}"
        aria-controls="practice-question" aria-pressed="${active(i===0)}">${B('Question','Soal')} ${i+1}</button>`).join('');
      const buttons=[...numbers.querySelectorAll('button')];
      function selectQuestion(slot){
        const q=group[slot];
        buttons.forEach((button,i)=>button.setAttribute('aria-pressed',active(slot===i)));
        drawQuestion(container,q,id+'-'+q.level+(slot?'-'+(slot+1):''));
        document.querySelector('#practice details.concept p').innerHTML=M(B('Look for this first: '+q.hintsEn[0],item.feedback));
      }
      buttons.forEach((button,i)=>button.onclick=()=>selectQuestion(i));
      selectQuestion(0);
    }
    levelButtons.forEach((b,i)=>b.onclick=()=>showLevel(i));
    showLevel(0);
  }

  function numberFrom(input){
    let source=input.trim().toLowerCase().replaceAll('−','-').replace(/(?<=\d),(?=\d)/g,'.').replaceAll('×','*').replaceAll('·','*')
      .replaceAll('÷','/').replaceAll('π','pi').replaceAll('√','sqrt').replaceAll('²','^2').replaceAll('³','^3')
      .replace(/\s+/g,'');
    if(!source||source.length>130)return NaN;
    const parts=source.match(/sqrt|pi|(?:\d+(?:\.\d*)?|\.\d+)|[()+*/^\-]/g)||[];
    if(parts.join('')!==source)return NaN;
    let i=0;
    const startsAtom = t => t==='('||t==='sqrt'||t==='pi'||/^[.0-9]/.test(t||'');
    function atom(){
      const t=parts[i++];
      if(t==='('){const answer=expr();if(parts[i++]!==')')throw Error();return answer;}
      if(t==='pi')return Math.PI;
      if(t==='sqrt'){if(!startsAtom(parts[i]))throw Error();return Math.sqrt(atom());}
      if(/^[.0-9]/.test(t||''))return Number(t);
      throw Error();
    }
    function factor(){
      if(parts[i]==='+'||parts[i]==='-'){const sign=parts[i++]==='-'?-1:1;return sign*factor();}
      const base=atom();
      return parts[i]==='^'?(i++, base**factor()):base;
    }
    function product(){
      let value=factor();
      while(parts[i]==='*'||parts[i]==='/'||startsAtom(parts[i])){
        if(parts[i]==='/'){i++;value/=factor();}
        else {if(parts[i]==='*')i++;value*=factor();}
      }
      return value;
    }
    function expr(){
      let value=product();
      while(parts[i]==='+'||parts[i]==='-'){const op=parts[i++];const n=product();value+=op==='+'?n:-n;}
      return value;
    }
    try {const n=expr();return i===parts.length&&Number.isFinite(n)?n:NaN;} catch{return NaN;}
  }


  function drawQuestion(container,q,key){
    const expected=q.expected?.trim()||'';
    const hints=B(q.hintsEn||q.hints,q.hints)||[];
    const previous=progress.answers[key];
    const numeric=!!expected;
    const target=B(q.target||'Your answer',q.targetId||T(q.target||'Your answer'));
    const prompt=B(q.prompt,q.promptId||q.prompt);
    const working=B(q.workingEn||q.working,q.workingId||q.working);
    const help=numeric?T(expected.includes('sqrt')?'Exact form, e.g. (9 − sqrt(5))/3.':expected.includes('pi')?'Use π or pi. You can enter a fraction.':'Fractions and equivalent numbers are accepted.'):T('Work it out first. Compare your reasoning with the solution when ready.');
    container.innerHTML=`<div class="practice-item">
      ${prompt?`<p class="prompt">${M(prompt)}</p>`:''}
      ${numeric?`<form class="entry"><label><span>${M(target)}</span><input aria-label="${esc(target)}" name="answer" autocomplete="off" spellcheck="false" placeholder="${T('Type your answer')}" required></label><button class="button primary" type="submit">${T('Check')}</button></form>`:''}
      <p class="entry-help">${esc(help)}</p>
      <div class="reply" aria-live="polite">${previous?.solved?T('Saved as solved.'):previous?.compared?T('Working compared.'):''}</div>
      <div class="inline-buttons"><button type="button" class="button ghost compact" data-open="scratch">${T('Scratchpad')}</button>${hints.length?`<button type="button" class="button ghost compact hint-next">${T('Hint')} 1</button>`:''}</div>
      <ol class="hints" hidden></ol>
      <details class="solution"><summary>${T('Show worked solution')}</summary><p>${M(working)}</p><p class="answer">${M(B(q.answer,q.answerId||q.answer))}</p>
      <button class="button compact compare" type="button">${T(previous?.compared?'Compared ✓':'I compared my working')}</button></details></div>`;
    const box=container.firstElementChild;
    window.Explorations.practice(key,box);
    const reply=box.querySelector('.reply');
    const hintList=box.querySelector('.hints');
    let h=0;
    const hintButton=box.querySelector('.hint-next');
    if(hintButton)hintButton.onclick=()=>{
      if(h===hints.length){
        h=0;hintList.replaceChildren();hintList.hidden=true;hintButton.textContent=T('Hint')+' 1';return;
      }
      const element=document.createElement('li');element.innerHTML=M(hints[h++]);hintList.append(element);hintList.hidden=false;
      hintButton.textContent=h===hints.length?T('Hide hints'):T('Hint')+' '+(h+1);
      progress.hints[key]=Math.max(progress.hints[key]||0,h);save();
    };
    const form=box.querySelector('form');
    const details=box.querySelector('details.solution');
    details.addEventListener('toggle',()=>{if(details.open){const record=progress.answers[key]||{};record.solutionSeen=true;progress.answers[key]=record;save();}});
    if(form)form.onsubmit=event=>{
      event.preventDefault();
      const raw=form.elements.answer.value;
      const value=numberFrom(raw),goal=numberFrom(expected);
      const wrongForm=expected.includes('pi')&&!/π|pi/i.test(raw)||expected.includes('sqrt')&&!/√|sqrt/i.test(raw);
      const record=progress.answers[key]||{count:0};
      record.count=(record.count||0)+1;
      const right=!wrongForm&&Number.isFinite(value)&&Math.abs(value-goal)<=1e-8*Math.max(1,Math.abs(goal));
      if(right){record.solved=true;record.assisted=!!(record.solutionSeen||progress.hints[key]||details.open);}
      else if(Number.isFinite(value)&&!wrongForm){record.missed=true;}
      progress.answers[key]=record;save();
      reply.classList.toggle('error',!right);
      if(right)reply.textContent=T('Correct for this checkpoint. Finish any remaining working, then compare.');
      else if(wrongForm)reply.textContent=T('Keep the exact π or root form requested.');
      else if(!Number.isFinite(value))reply.textContent=T('Enter a number, fraction or supported exact expression.');
      else reply.textContent=T('Try again.')+' '+T(hints.length?'Start with Hint 1, or compare your setup with the prompt.':'Check the setup before calculating again.');
    };
    const cmp=box.querySelector('.compare');
    cmp.onclick=()=>{
      const rec=progress.answers[key]||{};
      rec.compared=true;progress.answers[key]=rec;save();
      cmp.textContent=T('Compared ✓');reply.classList.remove('error');reply.textContent=T('Working compared.');
    };
  }

  function checkpoint(id,isBridge=false){
    const ch=chapter(id);
    const questions=isBridge?[window.BRIDGE]:window.CHECKPOINTS[id];
    const guide=isBridge?B('Connect stationary points, tangents, and area in one question.','Hubungkan titik stasioner, garis singgung, dan luas dalam satu soal.'):
      B('Start with short questions, then follow the linked parts in Section B.','Mulai dari soal singkat, lalu kerjakan bagian-bagian yang saling terhubung di Bagian B.');
    const title=isBridge?B('One curve, three decisions','Satu kurva, tiga keputusan'):T('Exam checkpoint')+' · '+chapterTitle(ch);
    const back=btn(chapterPath(id)+' · '+T('Subtopics'),'#chapter/'+id);
    const following=chapter(id+1);
    const next=!isBridge&&following?btn(T('Next chapter')+' · '+chapterTitle(following),'#chapter/'+following.id,'primary'):'';
    const firstStructured=questions.findIndex(q=>q.parts.length>1);
    const shortCount=firstStructured<0?questions.length:firstStructured;
    setPage(`<div class="wrap page ch${id}"><div class="breadcrumb">${homeLink()} / <a href="#chapter/${id}">${chapterPath(id)}</a></div>
      <h1>${title}</h1><p class="lede">${guide}</p>
      ${isBridge?`<div class="panel explorer"><canvas id="bridge-plot" role="img" aria-label="${B('Graph of the given curve.','Grafik kurva pada soal.')}"></canvas><div class="inline-buttons"><button type="button" class="button compact" id="bridge-reveal" aria-pressed="false">${T('Reveal diagram annotations')}</button></div></div>`:''}
      <section class="panel"><div class="section-head"><div id="checkpoint-section" class="eyebrow"></div><button type="button" class="button compact" id="show-parts" aria-pressed="false">${T('Show all parts')}</button></div>
      ${isBridge?'':`<div class="qnav" aria-label="${T('Question number')}">${questions.map((_,i)=>`<button type="button" data-q="${i}" aria-pressed="${active(i===0)}">${i<shortCount?'A'+(i+1):'B'+(i-shortCount+1)}</button>`).join('')}</div>`}
      <div id="checkpoint-question"></div></section><div class="topic-next">${back}${next}</div></div>`,title);
    if(isBridge){
      const plot=document.querySelector('#bridge-plot');
      const ctl=window.Explorations.bridge(plot,false);
      const reveal=document.querySelector('#bridge-reveal');
      reveal.onclick=()=>{const yes=reveal.getAttribute('aria-pressed')==='false';reveal.setAttribute('aria-pressed',active(yes));reveal.textContent=T(yes?'Hide diagram annotations':'Reveal diagram annotations');ctl(yes);};
    }
    const host=document.querySelector('#checkpoint-question');
    const questionButtons=[...document.querySelectorAll('[data-q]')];
    const heading=document.querySelector('#checkpoint-section');
    const allButton=document.querySelector('#show-parts');
    let qIndex=0,pIndex=0,all=false;
    const paint=()=>{
      const q=questions[qIndex];
      heading.textContent=T(isBridge?'Structured question':qIndex<shortCount?'Section A · Short questions':'Section B · Structured questions');
      questionButtons.forEach((b,i)=>b.setAttribute('aria-pressed',active(qIndex===i)));
      allButton.hidden=q.parts.length===1;
      allButton.setAttribute('aria-pressed',active(all));
      allButton.textContent=T(all?'Show one part at a time':'Show all parts');
      host.innerHTML=`<p class="prompt">${M(B(q.prompt,q.promptId))}</p>${q.parts.length>1&&!all?`<div class="qnav" aria-label="${T('Question part')}">${q.parts.map((_,i)=>`<button type="button" data-part="${i}" aria-pressed="${active(i===pIndex)}">${T('Part')} ${String.fromCharCode(97+i)}</button>`).join('')}</div>`:''}
      <div id="checkpoint-parts"></div>`;
      const sub=host.querySelector('#checkpoint-parts');
      for(const [i,part] of q.parts.entries()){
        if(!all&&i!==pIndex)continue;
        const div=document.createElement('div');
        div.className='checkpoint-part';
        sub.append(div);
        drawQuestion(div,part,(isBridge?'bridge':'ch'+id)+'-'+qIndex+'-'+i);
      }
      host.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{pIndex=+b.dataset.part;paint();host.querySelector('button[data-part="'+pIndex+'"]')?.focus();});
    };
    questionButtons.forEach((b,i)=>b.onclick=()=>{qIndex=i;pIndex=0;paint();});
    allButton.onclick=()=>{all=!all;paint();};
    paint();
  }

  const handbook=[['Differentiation',[7,8,10]],['Integration',[9,11]],['Advanced calculus',[12]]];

  const rescue=[
    ['Powers and surds','Rewrite 1/x² as x⁻² and √x as x¹ᐟ². When multiplying powers with the same base, add the exponents.','Pangkat dan akar','Tulis 1/x² sebagai x⁻² dan √x sebagai x¹ᐟ². Jika bilangan pokok sama, jumlahkan pangkat saat mengalikan.'],
    ['Simultaneous equations','Subtract a + 3d = 14 from a + 8d = 34 to obtain 5d = 20.','Sistem persamaan','Kurangkan a + 3d = 14 dari a + 8d = 34 untuk memperoleh 5d = 20.'],
    ['Factorising and sign charts','Split the number line for (x − 3)(x + 1) at −1 and 3. The factors have opposite signs between the roots.','Faktorisasi dan tabel tanda','Bagi garis bilangan untuk (x − 3)(x + 1) di −1 dan 3. Kedua faktor bertanda berlawanan di antara akarnya.'],
    ['Point–slope form','Slope 2 through (1, 3) gives y − 3 = 2(x − 1). The equation x = 1 gives a vertical line.','Persamaan garis dari titik dan gradien','Gradien 2 melalui (1, 3) memberi y − 3 = 2(x − 1). Persamaan x = 1 memberi garis vertikal.'],
    ['Geometry','Circle area πr², sphere volume 4πr³/3, cone volume πr²h/3.','Geometri','Luas lingkaran πr², volume bola 4πr³/3, dan volume kerucut πr²h/3.']
  ];
  function scratch(host){
    host.innerHTML=`<p class="muted">${B('Write with a pen, finger, or mouse. Your notes stay in this browser.','Tulis dengan pena, jari, atau mouse. Catatanmu tersimpan di browser ini.')}</p><canvas id="scratch-canvas" aria-label="${B('Freehand working area','Area untuk coretan bebas')}"></canvas>
       <div class="inline-buttons"><button type="button" class="button compact" id="scratch-undo">${T('Undo last stroke')}</button><button type="button" class="button compact" id="scratch-clear">${T('Clear drawing')}</button></div>
       <label class="scratch-label">${T('Typed working')}<textarea rows="3" placeholder="${B('Write your equations here.','Tulis persamaanmu di sini.')}"></textarea></label>`;
    const c=host.querySelector('canvas'), ctx=c.getContext('2d');
    let strokes=storage.get(keys.ink,[]), line=null;
    const note=host.querySelector('textarea');note.value=storage.get(keys.notes,'');
    note.oninput=()=>storage.set(keys.notes,note.value);
    function redraw(){
      const {width,height}=c.getBoundingClientRect();if(!width||!height)return;
      const dpr=window.devicePixelRatio||1;
      c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);
      ctx.scale(dpr,dpr);ctx.strokeStyle='#1d5167';ctx.fillStyle='#1d5167';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2.3;
      for(const stroke of [...strokes,...(line?[line]:[])]){
        ctx.beginPath();
        if(stroke.length===1){ctx.arc(stroke[0][0]*width,stroke[0][1]*height,1.2,0,Math.PI*2);ctx.fill();continue;}
        stroke.forEach(([x,y],i)=>i?ctx.lineTo(x*width,y*height):ctx.moveTo(x*width,y*height));ctx.stroke();
      }
    }
    const xy=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];};
    c.onpointerdown=e=>{if(!e.isPrimary)return;c.setPointerCapture(e.pointerId);line=[xy(e)];redraw();};
    c.onpointermove=e=>{if(line&&e.isPrimary){line.push(xy(e));redraw();}};
    const stop=e=>{if(!line||!e.isPrimary)return;strokes.push(line);line=null;storage.set(keys.ink,strokes);redraw();};
    c.onpointerup=stop;c.onpointercancel=stop;
    host.querySelector('#scratch-undo').onclick=()=>{strokes.pop();storage.set(keys.ink,strokes);redraw();};
    host.querySelector('#scratch-clear').onclick=()=>{strokes=[];storage.set(keys.ink,strokes);redraw();};
    requestAnimationFrame(redraw);
    const ro=new ResizeObserver(redraw);ro.observe(c);
    dialog.addEventListener('close',()=>ro.disconnect(),{once:true});
  }
  function openDialog(kind){
    const title=document.querySelector('#dialog-title'), host=document.querySelector('#dialog-body');
    if(kind==='formula'){
      title.textContent=T('Formula handbook');
      host.innerHTML=handbook.map(([name,groups],i)=>`<details ${i===0?'open':''}><summary>${groups[0]>=12?chapterTitle(chapter(groups[0])):T(name)}</summary><ul>${groups.flatMap(chapterTopics).map(t=>`<li><a href="#lesson/${t.id}">${t.id} · ${esc(titleOf(t))}</a><div class="handbook-formula">${D(t.formula)}</div></li>`).join('')}</ul></details>`).join('')
        +`<details><summary>${T('Algebra rescue')}</summary><ul>${rescue.map(([term,body,idTerm,idBody])=>`<li><strong>${B(term,idTerm)}.</strong> ${M(B(body,idBody))}</li>`).join('')}</ul></details>`;
      host.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>dialog.close()));
    } else if(kind==='scratch'){
      title.textContent=T('Scratchpad');scratch(host);
    } else if(kind==='sources'){
      title.textContent=T('References');
      host.innerHTML='<ul><li><a href="https://drive.google.com/file/d/1TF299XsyxV91wdN8Pu5LhSStbCmLBcrU/view" target="_blank" rel="noopener">Sue Pemberton, Pure Mathematics 1 Coursebook</a></li><li><a href="https://drive.google.com/file/d/1NXmbuEyOJGbD5iOvfkbW9OnVdKYTF69s/view" target="_blank" rel="noopener">Greg Port, Pure Mathematics 1 Question &amp; Workbook</a></li><li><a href="https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf" target="_blank" rel="noopener">Cambridge 9709 syllabus, 1.6–1.8</a></li><li><a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/" target="_blank" rel="noopener">Cambridge specimen papers and mark schemes</a></li></ul>';
      host.insertAdjacentHTML('beforeend',`<h3>${B('Calculus continuation','Lanjutan kalkulus')}</h3><ul>${window.Continuation.references.map(([title,url])=>
        `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a></li>`).join('')}</ul>`);
    } else {
      title.textContent=T('Your progress');
      const results=Object.values(progress.answers);
      host.innerHTML=`<div class="stat-grid"><span><strong>${Object.keys(progress.completed).filter(id=>Object.hasOwn(lessons,id)).length}/${Object.keys(lessons).length}</strong>${T('Topics complete')}</span><span><strong>${results.filter(x=>x.solved).length}</strong>${T('Checks solved')}</span><span><strong>${Object.keys(progress.hints).length}</strong>${T('Items with hints')}</span></div>
      <p class="muted">${B('Progress stays in this browser. Use the worked solution to compare your full reasoning.','Progres tersimpan di browser ini. Gunakan pembahasan untuk membandingkan seluruh langkahmu.')}</p>
      <div class="actions"><button type="button" class="button compact" id="reset-progress" >${T('Reset progress')}</button></div>`;
      const reset=host.querySelector('#reset-progress');
      reset.onclick=()=>{if(reset.dataset.confirm!=='yes'){reset.dataset.confirm='yes';reset.textContent=T('Confirm reset');return;}
        progress={completed:{},last:null,answers:{},hints:{}};save();dialog.close();render();};
    }
    if(!dialog.open)dialog.showModal();
  }
  document.addEventListener('click',e=>{const button=e.target.closest('[data-open]');if(button)openDialog(button.dataset.open);});
  document.querySelector('#close-dialog').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  function render(){
    if(dialog.open)dialog.close();
    const [page,id,route]=location.hash.slice(1).split('/');
    if(page==='lesson'&&Object.hasOwn(lessons,id))lesson(id,route);
    else if(page==='chapter'&&chapter(id))index(id);
    else if(page==='topics')index();
    else if(page==='continuation')continuationPage();
    else if(page==='calculus-practice'&&id==='mixed')mixedPracticePage();
    else if(page==='calculus-practice')calculusPracticePage();
    else if(page==='checkpoint'&&Object.hasOwn(window.CHECKPOINTS,id))checkpoint(Number(id));
    else if(page==='bridge')checkpoint(9,true);
    else home();
  }
  document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();};
  window.addEventListener('hashchange',render);
  function localizeChrome(){
    document.documentElement.lang=window.StudyLanguage.code;
    document.querySelectorAll('[data-ui]').forEach(el=>{el.textContent=T(el.dataset.ui);});
    document.querySelector('.top nav').setAttribute('aria-label',B('Main navigation','Navigasi utama'));
    document.querySelector('.locale').setAttribute('aria-label',B('Language','Bahasa'));
    document.querySelector('#brand-name').textContent=B('Pure Mathematics 1','Matematika Murni 1');
    document.querySelector('#site-identity').textContent=B('Pure Mathematics 1','Matematika Murni 1');
    document.querySelector('#close-dialog').setAttribute('aria-label',T('Close dialog'));
    document.querySelectorAll('[data-language]').forEach(btn=>btn.setAttribute('aria-pressed',active(btn.dataset.language===window.StudyLanguage.code)));
  }
  document.querySelectorAll('[data-language]').forEach(button=>button.onclick=()=>{
    if(button.dataset.language===window.StudyLanguage.code)return;
    const scroll=window.scrollY;
    const selected=attr=>main.querySelector('['+attr+'][aria-pressed=true]')?.getAttribute(attr);
    const level=selected('data-level'),question=selected('data-q'),part=selected('data-part');
    const exercise=selected('data-practice-index');
    const openProofs=[...main.querySelectorAll('details[data-proof][open]')].map(el=>el.dataset.proof);
    const expanded=main.querySelector('#show-parts')?.getAttribute('aria-pressed')==='true';
    const steps=main.querySelectorAll('#example-steps li').length;
    useLanguage(button.dataset.language);
    localizeChrome();render();
    if(level!==undefined)main.querySelector('[data-level="'+level+'"]')?.click();
    if(exercise!==undefined&&exercise!=='0')main.querySelector('[data-practice-index="'+exercise+'"]')?.click();
    for(const proof of openProofs)main.querySelector('details[data-proof="'+proof+'"]').open=true;
    if(question!==undefined)main.querySelector('[data-q="'+question+'"]')?.click();
    if(part!==undefined)main.querySelector('[data-part="'+part+'"]')?.click();
    if(expanded)main.querySelector('#show-parts')?.click();
    for(let i=0;i<steps;i++)document.querySelector('#example-step')?.click();
    window.scrollTo({top:scroll,behavior:'instant'});
    button.focus({preventScroll:true});
  });
  localizeChrome();render();
})();

