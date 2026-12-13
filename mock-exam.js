(function(root){
  'use strict';
  const courses={
    quick10:{id:'quick10',name:'10分模試',minutes:10,listening:4,reading:6,readingFields:{vocabulary:2,grammar:1,reading:2,other:1}},
    standard20:{id:'standard20',name:'20分模試',minutes:20,listening:8,reading:12,readingFields:{vocabulary:3,grammar:3,reading:4,other:2}},
    full:{id:'full',name:'本番時間模試',minutes:100,listening:30,reading:40,readingFields:{vocabulary:10,grammar:10,reading:15,other:5}},
    honban:{id:'honban',name:'本番モード',minutes:100,listening:30,reading:40,readingFields:{vocabulary:10,grammar:10,reading:15,other:5},sectionMinutes:{listening:40,reading:60}}
  };
  function shuffle(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function withDistractor(q,tiers,rng){if(!q.choices||q.choices.length>=4)return q;const used=new Set(q.choices.map(c=>Array.isArray(c)?c[0]:c));for(const pool of tiers){const cands=(pool||[]).filter(x=>x!==q&&(!q.id||x.id!==q.id)).flatMap(x=>x.choices||[]).map(c=>Array.isArray(c)?c:[c,'','',0]).filter(c=>!c[3]&&!used.has(c[0]));if(cands.length){const extra=cands[Math.floor(rng()*cands.length)];return{...q,choices:[...q.choices,extra]}}}return q}
  function buildExam(chapters,courseId,rng=Math.random){
    const course=courses[courseId];if(!course)throw Error('模試コースが見つかりません。');
    const byId=Object.fromEntries(chapters.map(x=>[x.id,x]));
    const listening=byId['topik-listening']?.q||[],sources={vocabulary:byId['topik-vocab']?.q||[],grammar:byId['topik-grammar']?.q||[],reading:byId['topik-reading']?.q||[],other:byId['topik-number']?.q||[]};
    if(listening.length<course.listening||Object.entries(course.readingFields).some(([field,count])=>sources[field].length<count))throw Error('模試に必要な問題数が不足しています。');
    const tagL=q=>({...q,mockSection:'listening',mockField:'listening',mockType:q.guide||'listening'});
    const tagR=field=>q=>({...q,mockSection:'reading',mockField:field,mockType:field});
    const all=[...listening.map(tagL),...Object.entries(sources).flatMap(([field,arr])=>arr.map(tagR(field)))];
    const tiersFor=q=>[
      all.filter(x=>x.mockSection===q.mockSection&&x.mockField===q.mockField&&x.mockType===q.mockType),
      all.filter(x=>x.mockSection===q.mockSection&&x.mockField===q.mockField),
      all
    ];
    const listeningOut=shuffle(listening,rng).slice(0,course.listening).map(q=>{const tagged=tagL(q);return withDistractor(tagged,tiersFor(tagged),rng)});
    const readingSel=Object.entries(course.readingFields).flatMap(([field,count])=>shuffle(sources[field],rng).slice(0,count).map(q=>{const tagged=tagR(field)(q);return withDistractor(tagged,tiersFor(tagged),rng)}));
    return [...listeningOut,...shuffle(readingSel,rng)];
  }
  const score=(correct,total)=>total?Math.round(correct/total*100):0;
  function createRecord({courseId,answers,date,createdAt,id,timedOut=false}){
    const course=courses[courseId];if(!course)throw Error('模試コースが見つかりません。');
    const stats={listening:{total:0,correct:0},reading:{total:0,correct:0}};
    answers.forEach(a=>{if(!stats[a.section])return;stats[a.section].total++;if(a.correct)stats[a.section].correct++});
    const fields={vocabulary:{total:0,wrong:0},grammar:{total:0,wrong:0},listening:{total:0,wrong:0},reading:{total:0,wrong:0},other:{total:0,wrong:0}};
    answers.forEach(a=>{const field=fields[a.field]||fields.other;field.total++;if(!a.correct)field.wrong++});
    const missed=answers.map((a,n)=>a.correct?null:n+1).filter(Boolean).join(',');
    return {id,createdAt,date,name:`オリジナル模試 ${course.name}`,listening:score(stats.listening.correct,stats.listening.total),reading:score(stats.reading.correct,stats.reading.total),examConditions:(courseId==='full'&&!timedOut)||courseId==='honban',missed,note:`自動保存・聞き取り ${stats.listening.correct}/${stats.listening.total}問、読解 ${stats.reading.correct}/${stats.reading.total}問${timedOut?'（時間切れ）':''}`,fields,source:'original-mock',courseId};
  }
  const typeLabels={'listening-word':'聞き取り・単語','listening-sentence':'聞き取り・文の内容','vocab-meaning':'語彙・単語の意味','vocab-context':'語彙・文中の単語',grammar:'文法・助詞と語尾',reading:'読解・案内と短文',number:'数字・その他'};
  const typeOrder=['listening-word','listening-sentence','vocab-meaning','vocab-context','grammar','reading','number'];
  // Types are derived only from data the pool already carries: the source
  // field (mockField) and the generation pattern visible in the question id
  // (rl/rv are the generated word drills in roadmap-questions.js, t5x/t1x are
  // the hand-written sentence/blank items in index.html). No finer split is
  // invented where the pool has no type information.
  function typeOf(q){
    const field=q&&(q.mockField||(q.mockSection==='listening'?'listening':'other'));
    const id=String((q&&q.id)||'');
    if(field==='listening')return id.indexOf('rl')===0?'listening-word':'listening-sentence';
    if(field==='vocabulary')return id.indexOf('rv')===0?'vocab-meaning':'vocab-context';
    if(field==='grammar')return 'grammar';
    if(field==='reading')return 'reading';
    return 'number';
  }
  function createDetail({record,questions,answers}){
    const items=(questions||[]).map((q,n)=>{
      const a=(answers&&answers[n])||{};
      const correctChoice=(q.choices||[]).find(c=>Array.isArray(c)&&c[3]);
      return {qid:q.id||null,section:q.mockSection||a.section||null,field:q.mockField||a.field||null,type:typeOf(q),correct:!!a.correct,chosen:a.chosen!=null?a.chosen:null,answer:correctChoice?correctChoice[0]:null};
    });
    return {id:record.id,createdAt:record.createdAt,date:record.date,courseId:record.courseId,name:record.name,total:record.listening+record.reading,items};
  }
  function analyseDetail(detail){
    const groups={};
    ((detail&&detail.items)||[]).forEach(it=>{if(!it||!typeLabels[it.type])return;const g=groups[it.type]||(groups[it.type]={key:it.type,label:typeLabels[it.type],total:0,correct:0});g.total++;if(it.correct)g.correct++});
    const types=typeOrder.filter(k=>groups[k]).map(k=>{const g=groups[k];return{key:g.key,label:g.label,total:g.total,correct:g.correct,rate:g.total?Math.round(g.correct/g.total*100):0}});
    const candidates=types.filter(t=>t.total>=2);
    const weakest=candidates.length?candidates.reduce((a,b)=>b.rate<a.rate?b:a):null;
    return {types,weakest};
  }
  const levelStandards={total:200,level1:80,level2:140};
  function judgeLevel(total){
    if(total>=levelStandards.level2)return{level:2,label:'2級',next:null};
    if(total>=levelStandards.level1)return{level:1,label:'1級',next:{level:2,label:'2級',min:levelStandards.level2,gap:levelStandards.level2-total}};
    return{level:0,label:'1級の基準未達',next:{level:1,label:'1級',min:levelStandards.level1,gap:levelStandards.level1-total}};
  }
  const courseKey=r=>r&&r.courseId?r.courseId:'manual';
  function previousAttempt(records,record){
    if(!record||!Array.isArray(records))return null;
    const key=courseKey(record);
    const ordered=records.filter(r=>r&&courseKey(r)===key).sort((a,b)=>String(a.date).localeCompare(String(b.date))||((a.createdAt||0)-(b.createdAt||0)));
    const idx=ordered.findIndex(r=>r===record||(record.id&&r.id===record.id));
    return idx>0?ordered[idx-1]:null;
  }
  function compareAttempts(current,previous){
    if(!current||!previous)return null;
    return{total:(current.listening+current.reading)-(previous.listening+previous.reading),listening:current.listening-previous.listening,reading:current.reading-previous.reading};
  }
  const api={courses,buildExam,score,createRecord,typeLabels,typeOf,createDetail,analyseDetail,levelStandards,judgeLevel,previousAttempt,compareAttempts};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.TopikMockExam=api;
})(typeof window==='undefined'?globalThis:window);
