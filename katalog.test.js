'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
require('./katalog.js');
const {CHAPTERS,LENSES,REGIONS,PAIRS,keywords,selectCatalog,parseProgress}=require('./app.js');
const films=globalThis.FILME.map(f=>({...f,keywords:keywords(f)}));
const pick=(extra={},seen=[],saved=[])=>selectCatalog(films,{search:'',route:'all',...extra},new Set(seen),new Set(saved));
test('150 Titel, sieben Epochen, 30 Favoriten und die ursprünglichen IDs',()=>{
  assert.equal(films.length,150);
  assert.equal(new Set(films.map(f=>f.title)).size,150);
  assert.equal(new Set(films.map(f=>f.chapter)).size,7);
  assert.equal(pick({route:'short'}).length,30);
  assert.equal(pick({type:'s'}).length,26);
  assert.equal(pick({type:'f'}).length,124);
  assert.deepEqual(films.map(f=>f.id).sort((a,b)=>a-b), Array.from({length:150},(_,i)=>i+1));
  assert.deepEqual(films.filter(f=>f.year<2000).map(f=>[f.id,f.year]),[[102,1992],[115,1990]]);
  assert.deepEqual(films.filter(f=>f.id<=100).map(f=>f.id), Array.from({length:100},(_,i)=>i+1));
  for(const [index,f] of films.entries()){
    assert.ok((f.year>=2000 || [102,115].includes(f.id)) && f.year<=2026);
    assert.ok(f.regions.length && f.regions.every(key=>REGIONS[key] && key!=='as'));
    assert.ok(f.history && f.about && f.period && f.sources.length && LENSES[f.lens] && CHAPTERS[f.chapter-1]);
    if(index)assert.ok(films[index-1].chapter<=f.chapter);
  }
});
test('Bildnachweise, kleine MPDB-Vorschauen und Quellen sind konsistent',()=>{
  assert.equal(new Set(films.map(x=>x.poster)).size,150);
  assert.equal(films.filter(x=>x.provider==='MoviePosterDB').length,74);
  for(const f of films){
    for(const url of [f.poster,f.credit,...f.sources])assert.equal(new URL(url).protocol,'https:');
    assert.ok(f.provider);
    if(f.provider==='MoviePosterDB'){
      assert.equal(new URL(f.poster).host,'posters.movieposterdb.com');
      assert.ok(new URL(f.poster).pathname.split('/').pop().startsWith('s_'));
      assert.equal(new URL(f.credit).host,'movieposterdb.com');
    }
  }
});
test('Filter lassen sich kombinieren',()=>{
  assert.deepEqual(pick({route:'nap'}).map(x=>x.id),[40,41,42,111,43,44,45,46,112,47,113,48,49,50]);
  assert.equal(pick({route:'nap',search:'Peterloo'})[0].id,44);
  assert.equal(pick({chapter:1,search:'agypten'}).some(x=>x.id===3),true);
  assert.equal(pick({search:'shogun',chapter:3})[0].id,30);
  assert.equal(pick({lens:'m'}).length,12);
  assert.equal(pick({search:'zzzzzzzz'}).length,0);
  assert.deepEqual(pick({unseen:true,shelf:'saved'},[3],[3,40]).map(x=>x.id),[40]);
});
test('Lesen von Sicherungen und alten Fortschritts-IDs',()=>{
  assert.deepEqual([...parseProgress(films,['film-01','film-40','film-200']).seen],[1,40]);
  assert.deepEqual([...parseProgress(films,{seen:[],saved:[1,1,7,999]}).saved],[1,7]);
  assert.throws(()=>parseProgress(films,{data:[]}));
});
test('Weltreise und Regionen berücksichtigen auch frühere Titel',()=>{
  assert.equal(pick({route:'world'}).length,50);
  assert.equal(pick({route:'world',region:'se'}).length,7);
  for(const region of Object.keys(REGIONS))assert.ok(pick({region}).length);
  for(const [region,id] of [['us',115],['se',118],['se',96],['as',119],['as',7],['af',134],['sa',147],['ka',102],['oz',125],['ca',101]]){
    assert.ok(pick({region}).some(f=>f.id===id));
  }
  assert.equal(pick({region:'us',search:'Wolf tanzt'})[0].year,1990);
  assert.equal(pick({region:'sa',search:'Kolumbus'})[0].id,147);
  assert.equal(pick({region:'ka',search:'1492'})[0].id,102);
  assert.deepEqual(pick({shelf:'saved'},[],[40,100,115]).map(x=>x.id),[40,115,100]);
});
test('Jeder Doppelabend verknüpft zwei verschiedene, auffindbare Titel',()=>{
  const assigned=new Set();
  assert.equal(PAIRS.length,16);
  for(const [a,b,title,question] of PAIRS){
    assert.ok(title && question);
    for(const id of [a,b]){
      assert.ok(films.some(f=>f.id===id) && !assigned.has(id));
      assigned.add(id);
    }
  }
  assert.ok(PAIRS.some(([a,b])=>a===102 && b===147));
  assert.ok(PAIRS.some(([a,b])=>a===115 && b===116));
});
