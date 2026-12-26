(() => {
  'use strict';
  const {pair:B}=window.StudyLanguage;
  const {rich:M,esc}=window.StudyMath;
  const stages=[
    ['Spot the pattern','Kenali pola'],
    ['Write the first step','Tulis langkah awal'],
    ['Try on your own','Coba mandiri']
  ];
  const text=pair=>M(B(...pair));
  const button=(label,attrs='',style='')=>`<button type="button" class="button ${style}" ${attrs}>${esc(label)}</button>`;
  const details=(label,body)=>`<details class="bridge-details"><summary>${esc(label)}</summary><div>${body}</div></details>`;

  function draft(work,key,label,optional=false){
    const field=`<label class="bridge-draft">${esc(label)}<textarea rows="2" maxlength="2000" data-bridge-draft="${key}">${esc(work[key]??'')}</textarea></label>`;
    return optional?details(B('Add a note','Tambah catatan'),field):field;
  }

  function hints(items){
    if(!items.length)return '';
    const next=items.slice(1).reverse().reduce((rest,item)=>details(B('Next hint','Petunjuk berikutnya'),`<p>${text(item)}</p>${rest}`),'');
    return details(B('Need a hint?','Perlu petunjuk?'),`<p>${text(items[0])}</p>${next}`);
  }

  function independent(problem,work){
    return `<p class="bridge-prompt">${text(problem.prompt)}</p>
      <p class="bridge-cue">${B('Write your starting step and why it fits. Then finish the calculation.',
        'Tulis langkah awal dan alasannya. Setelah itu, lanjutkan perhitungannya.')}</p>
      ${draft(work,'independentNote',B('Write your starting idea here or in your notebook.','Tulis ide awal di sini atau di buku.'),true)}
      ${hints(problem.hints)}
      ${details(B('Compare with the solution','Bandingkan dengan pembahasan'),`<ol class="steps">${problem.steps.map(step=>`<li>${text(step)}</li>`).join('')}</ol>`)}
      <div class="inline-buttons bridge-actions">${button(work.ready?B('Ready to continue ✓','Siap lanjut ✓'):B('Mark ready to continue','Tandai siap lanjut'),'data-ready aria-pressed="'+!!work.ready+'"','compact')}</div>`;
  }

  function wireDraft(container,work,save){
    container.querySelectorAll('[data-bridge-draft]').forEach(field=>{
      field.oninput=()=>{work[field.dataset.bridgeDraft]=field.value;save();};
    });
  }

  function wireReady(container,work,save,update){
    const mark=container.querySelector('[data-ready]');
    mark.onclick=()=>{
      work.ready=!work.ready;save();
      mark.setAttribute('aria-pressed',String(work.ready));
      mark.textContent=work.ready?B('Ready to continue ✓','Siap lanjut ✓'):B('Mark ready to continue','Tandai siap lanjut');
      update?.();
    };
  }

  function mount(root,track,work,save){
    let stage=Number.isInteger(work.stage)&&stages[work.stage]?work.stage:0;
    root.innerHTML=`<nav class="bridge-stage-nav" aria-label="${B('Practice steps','Tahap latihan')}"></nav>
      <div class="bridge-active" tabindex="-1"></div>`;
    const nav=root.querySelector('.bridge-stage-nav'), active=root.querySelector('.bridge-active');

    function updateNav(){
      const done=[work.recognised,work.started,work.ready];
      const buttons=nav.querySelectorAll('button');
      buttons.forEach((control,i)=>{
        control.setAttribute('aria-pressed',String(stage===i));
        control.querySelector('.bridge-step-no').textContent=done[i]?'✓':i+1;
      });
    }
    nav.innerHTML=stages.map((pair,i)=>`<button type="button" data-bridge-stage="${i}" aria-pressed="false"><span class="bridge-step-no" aria-hidden="true"></span><span>${esc(B(...pair))}</span></button>`).join('');
    nav.querySelectorAll('button').forEach((control,i)=>{control.onclick=()=>select(i);});

    function select(i,focus=true){
      stage=i;work.stage=i;
      if(focus)save();
      updateNav();
      if(stage===0)showRecognition();
      if(stage===1)showSetup();
      if(stage===2){
        active.innerHTML=independent(track.independent,work);
        wireDraft(active,work,save);
        wireReady(active,work,save,updateNav);
      }
      if(focus)active.focus({preventScroll:true});
    }

    function showRecognition(){
      const {prompt,options,correct,feedback}=track.recognise;
      active.innerHTML=`<form class="bridge-quiz">
        <fieldset><legend>${text(prompt)}</legend>
        ${options.map((option,i)=>{
          const letter='ABC'[i];
          return `<label class="bridge-choice"><input type="radio" name="pattern" value="${i}" aria-label="${B('Option','Pilihan')} ${letter}" ${work.choice===i?'checked':''}><span><b aria-hidden="true">${letter}.</b> ${text(option)}</span></label>`;
        }).join('')}
        </fieldset>
        <div class="inline-buttons bridge-actions"><button type="submit" class="button compact">${B('Check','Cek jawaban')}</button>
        ${button(B('Continue to the first step','Lanjut ke langkah awal'),'data-bridge-next hidden','primary compact')}</div>
        <p class="bridge-response" role="status">${Number.isInteger(work.checked)?text(feedback[work.checked]):''}</p>
      </form>`;
      const form=active.querySelector('form'), reply=active.querySelector('.bridge-response');
      const next=active.querySelector('[data-bridge-next]');
      next.hidden=work.checked!==correct;
      form.onchange=e=>{
        work.choice=Number(e.target.value);delete work.checked;save();
        reply.replaceChildren();next.hidden=true;
      };
      form.onsubmit=e=>{
        e.preventDefault();
        const selected=form.querySelector('input:checked');
        if(!selected){reply.textContent=B('Choose an answer to check.','Pilih satu jawaban dulu.');return;}
        const choice=Number(selected.value);
        work.choice=choice;work.checked=choice;
        if(choice===correct)work.recognised=true;
        save();reply.innerHTML=text(feedback[choice]);next.hidden=choice!==correct;updateNav();
      };
      next.onclick=()=>select(1);
    }

    function showSetup(){
      active.innerHTML=`<p class="bridge-prompt">${text(track.setup.prompt)}</p>
        ${draft(work,'setupNote',B('Write one line here or in your notebook.','Tulis satu baris di sini atau di buku.'))}
        ${hints([track.setup.hint])}
        ${details(B('See one way to start','Lihat salah satu cara memulai'),`<p>${text(track.setup.comparison)}</p>`)}
        <div class="inline-buttons bridge-actions">${button(B('Try on your own','Lanjut ke coba mandiri'),'data-bridge-next','primary compact')}</div>`;
      wireDraft(active,work,save);
      active.querySelector('[data-bridge-next]').onclick=()=>{work.started=true;select(2);};
    }
    select(stage,false);
  }

  function mountMixed(root,problems,records,save){
    root.innerHTML=problems.map((problem,i)=>`<details class="panel mixed-problem" name="bridge-mixed" data-mixed="${i}">
      <summary>${B('Problem','Soal')} ${i+1}${records[i]?.ready?' ✓':''}</summary>
      <div class="bridge-active">${independent(problem,records[i]??{})}</div></details>`).join('');
    for(const panel of root.querySelectorAll('[data-mixed]')){
      const i=Number(panel.dataset.mixed), work=records[i]??(records[i]={});
      wireDraft(panel,work,save);
      wireReady(panel,work,save,()=>{panel.querySelector('summary').textContent=B('Problem','Soal')+' '+(i+1)+(work.ready?' ✓':'');});
    }
  }

  window.BridgeWorkshop={mount,mountMixed};
})();
