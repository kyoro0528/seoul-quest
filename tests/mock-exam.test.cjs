const {test}=require('node:test');
const assert=require('node:assert/strict');
const {courses,buildExam,score,createRecord,typeOf,createDetail,analyseDetail}=require('../mock-exam.js');

const chapters=[
  {id:'topik-listening',q:Array.from({length:100},(_,i)=>({id:`l${i}`}))},
  {id:'topik-vocab',q:Array.from({length:100},(_,i)=>({id:`v${i}`}))},
  {id:'topik-grammar',q:Array.from({length:100},(_,i)=>({id:`g${i}`}))},
  {id:'topik-reading',q:Array.from({length:100},(_,i)=>({id:`r${i}`}))},
  {id:'topik-number',q:Array.from({length:100},(_,i)=>({id:`n${i}`}))}
];

test('three courses use the requested duration and question balance',()=>{
  assert.deepEqual(Object.values(courses).map(x=>[x.minutes,x.listening,x.reading]),[[10,4,6],[20,8,12],[100,30,40]]);
  for(const id of Object.keys(courses)){
    const q=buildExam(chapters,id,()=>0.4),course=courses[id];
    assert.equal(q.length,course.listening+course.reading);
    assert.equal(q.filter(x=>x.mockSection==='listening').length,course.listening);
    assert.equal(q.filter(x=>x.mockSection==='reading').length,course.reading);
    assert.deepEqual(Object.fromEntries(Object.keys(course.readingFields).map(field=>[field,q.filter(x=>x.mockField===field).length])),course.readingFields);
    assert.equal(new Set(q.map(x=>x.id)).size,q.length);
  }
});

test('section scores are converted to 100 points and saved with weaknesses',()=>{
  const answers=[...Array.from({length:4},(_,i)=>({section:'listening',field:'listening',correct:i<3})),...Array.from({length:6},(_,i)=>({section:'reading',field:['vocabulary','vocabulary','grammar','reading','reading','other'][i],correct:i<3}))];
  const r=createRecord({courseId:'quick10',answers,date:'2026-10-03',createdAt:1,id:'x'});
  assert.equal(r.listening,75);assert.equal(r.reading,50);assert.equal(r.fields.listening.wrong,1);assert.equal(r.fields.vocabulary.wrong,0);assert.equal(r.fields.grammar.wrong,0);assert.equal(r.fields.reading.wrong,2);assert.equal(r.fields.other.wrong,1);assert.equal(r.examConditions,false);assert.equal(r.missed,'4,8,9,10');
});

test('only a completed full course qualifies as exam conditions',()=>{
  const answers=[...Array.from({length:30},()=>({section:'listening',field:'listening',correct:true})),...Array.from({length:40},()=>({section:'reading',field:'reading',correct:true}))];
  assert.equal(createRecord({courseId:'full',answers,date:'2026-10-03',createdAt:1,id:'x'}).examConditions,true);
  assert.equal(createRecord({courseId:'full',answers,date:'2026-10-03',createdAt:1,id:'x',timedOut:true}).examConditions,false);
  assert.equal(score(2,3),67);
});

test('question types come from the pool generation patterns',()=>{
  assert.equal(typeOf({id:'rl012',mockField:'listening'}),'listening-word');
  assert.equal(typeOf({id:'t51',mockField:'listening'}),'listening-sentence');
  assert.equal(typeOf({id:'rv003',mockField:'vocabulary'}),'vocab-meaning');
  assert.equal(typeOf({id:'t11',mockField:'vocabulary'}),'vocab-context');
  assert.equal(typeOf({id:'rg007',mockField:'grammar'}),'grammar');
  assert.equal(typeOf({id:'rr021',mockField:'reading'}),'reading');
  assert.equal(typeOf({id:'rn045',mockField:'other'}),'number');
});

test('detail records keep per-question results and analyse by type',()=>{
  const questions=[
    {id:'rl001',mockSection:'listening',mockField:'listening',choices:[['물','ムル','水',1],['불','プル','火',0]]},
    {id:'rl002',mockSection:'listening',mockField:'listening',choices:[['책','チェク','本',1],['집','チプ','家',0]]},
    {id:'rg001',mockSection:'reading',mockField:'grammar',choices:[['에서','エソ','〜で',1],['에','エ','〜に',0]]}
  ];
  const answers=[
    {section:'listening',field:'listening',correct:true,chosen:'물'},
    {section:'listening',field:'listening',correct:false,chosen:'집'},
    {section:'reading',field:'grammar',correct:true,chosen:'에서'}
  ];
  const record={id:'m1',createdAt:5,date:'2026-12-09',courseId:'quick10',name:'オリジナル模試 10分模試',listening:50,reading:100};
  const detail=createDetail({record,questions,answers});
  assert.equal(detail.id,'m1');assert.equal(detail.total,150);assert.equal(detail.items.length,3);
  assert.equal(detail.items[0].type,'listening-word');assert.equal(detail.items[0].answer,'물');
  assert.equal(detail.items[1].chosen,'집');assert.equal(detail.items[1].correct,false);
  assert.equal(detail.items[2].type,'grammar');assert.equal(detail.items[2].answer,'에서');
  const an=analyseDetail(detail);
  assert.deepEqual(an.types.map(t=>[t.key,t.total,t.correct,t.rate]),[['listening-word',2,1,50],['grammar',1,1,100]]);
  assert.equal(an.weakest.key,'listening-word');
  assert.equal(analyseDetail({items:[{type:'grammar',correct:false}]}).weakest,null);
});
