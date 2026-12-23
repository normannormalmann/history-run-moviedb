'use strict';
const fs=require('node:fs');
const test=require('node:test');
const assert=require('node:assert/strict');
require('./katalog.js');
require('./englisch.js');
const {english,timePos,yearLabel,CHAPTERS,LENSES,REGIONS,PAIRS,keywords,selectCatalog,parseProgress}=require('./app.js');
const {project,ORTE,LAND}=require('./karte.js');
const films=globalThis.FILME.map(f=>({...f,keywords:keywords(f)}));
const pick=(extra={},seen=[],saved=[])=>selectCatalog(films,{search:'',route:'all',...extra},new Set(seen),new Set(saved));
test('237 Titel, sieben Epochen, 30 Favoriten und die ursprünglichen IDs',()=>{
  assert.equal(films.length,237);
  assert.equal(new Set(films.map(f=>f.title)).size,237);
  assert.equal(new Set(films.map(f=>f.chapter)).size,7);
  assert.equal(pick({route:'short'}).length,30);
  assert.equal(pick({type:'s'}).length,27);
  assert.equal(pick({type:'f'}).length,210);
  assert.deepEqual(films.map(f=>f.id).sort((a,b)=>a-b), Array.from({length:237},(_,i)=>i+1));
  assert.deepEqual(films.filter(f=>f.id<=150&&f.year<2000).map(f=>[f.id,f.year]),[[102,1992],[115,1990]]);
  assert.deepEqual(films.filter(f=>f.id<=100).map(f=>f.id), Array.from({length:100},(_,i)=>i+1));
  for(const [index,f] of films.entries()){
    assert.ok(f.year>=1950 && f.year<=2026);
    assert.ok((f.regions.length || f.id===101) && f.regions.every(key=>REGIONS[key] && key!=='as'));
    assert.ok(f.history && f.about && f.period && f.sources.length && LENSES[f.lens] && CHAPTERS[f.chapter-1]);
    assert.ok(Number.isInteger(f.when));
    if(index)assert.ok(films[index-1].chapter<=f.chapter && films[index-1].when<=f.when, f.title);
  }
});
test('Bildnachweise, kleine MPDB-Vorschauen und Quellen sind konsistent',()=>{
  assert.equal(new Set(films.map(x=>x.poster)).size,237);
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
test('Gewünschte Filme sind da und Kanada ist kein Filter mehr',()=>{
  for(const [search,id] of [['Capitano',237],['Samia',236],['Herero',56],['Herero',178]])assert.ok(pick({search}).some(f=>f.id===id));
  assert.equal('ca' in REGIONS,false);
  assert.ok(pick({search:'Kanada'}).some(f=>f.id===101));
});
test('Zeitstrahl steigt mit der Zeit und beschriftet ungenaue Angaben',()=>{
  assert.equal(timePos(-18000),0);assert.equal(timePos(2026),100);
  films.forEach((f,i)=>{if(i)assert.ok(timePos(films[i-1].when)<=timePos(f.when))});
  const label=id=>yearLabel(films.find(f=>f.id===id));
  assert.deepEqual([1,5,9,17,31,101,178,237].map(label).map(String),['vor 20.000 J.','480 v. Chr.','9 n. Chr.','11. Jh.','1620er','undatiert','1904','heute']);
});
test('Filter lassen sich kombinieren',()=>{
  assert.deepEqual(pick({route:'nap'}).map(x=>x.id),[40,166,41,42,111,43,44,45,46,112,47,113,48,49,50]);
  assert.equal(pick({route:'nap',search:'Peterloo'})[0].id,44);
  assert.equal(pick({chapter:1,search:'agypten'}).some(x=>x.id===3),true);
  assert.equal(pick({search:'shogun',chapter:3})[0].id,30);
  assert.equal(pick({lens:'m'}).length,20);
  assert.equal(pick({search:'zzzzzzzz'}).length,0);
  assert.deepEqual(pick({unseen:true,shelf:'saved'},[3],[3,40]).map(x=>x.id),[40]);
});
test('Suche: kurze Wörter am Wortanfang, Umlaute ausgeschrieben, reine Zeichen ohne Treffer',()=>{
  assert.equal(pick({search:'USA'}).some(f=>f.title==='Alpha'),false);
  assert.ok(pick({search:'USA'}).length);
  assert.deepEqual(pick({search:'Aegypten'}).map(f=>f.id),pick({search:'Ägypten'}).map(f=>f.id));
  assert.ok(pick({search:'Buergerkrieg'}).length);
  assert.ok(pick({search:'krieg'}).some(f=>/bürgerkrieg/i.test(f.about+f.history)));
  for(const search of ['!!!','黒'])assert.equal(pick({search}).length,0);
  assert.equal(pick({search:'  '}).length,237);
});
test('Genannte Jahre bleiben in der Beschriftung erhalten',()=>{
  const label=id=>yearLabel(films.find(f=>f.id===id));
  assert.deepEqual([12,28,149,191,228].map(label),['um 391','um 1529','um 2012','um 1942','um 1980']);
  for(const f of films){const m=f.period.match(/^um (\d{3,4})(?!\d)/);if(m)assert.ok(label(f.id).includes(m[1]),f.title)}
});
test('Jeder Titel hat einen Punkt auf der Karte, der zu seiner Region passt',()=>{
  assert.equal(Object.keys(ORTE).length,237);
  assert.ok(LAND.startsWith('M') && !LAND.includes('NaN'));
  // Grobe Rahmen: [Süd, Nord, West, Ost]
  const frame={af:[-36,38,-19,52],sa:[-56,14,-93,-34],us:[18,50,-160,-66],ka:[13,33,-118,-59],se:[-12,29,92,142],su:[5,39,60,93],oa:[24,54,73,146],oz:[-48,-10,112,180],wa:[12,42,25,64],eu:[34,72,-25,60]};
  for(const f of films){
    const [lat,lon]=ORTE[f.id],[x,y]=project(lat,lon);
    assert.ok(x>0&&x<1000&&y>0&&y<440,f.title);
    if(f.regions.length)assert.ok(f.regions.some(r=>{const [s,n,w,e]=frame[r];return lat>=s&&lat<=n&&lon>=w&&lon<=e}),f.title);
  }
});
test('Lesen von Sicherungen und alten Fortschritts-IDs',()=>{
  assert.deepEqual([...parseProgress(films,['film-01','film-40','film-999']).seen],[1,40]);
  assert.deepEqual([...parseProgress(films,{seen:[],saved:[1,1,7,999]}).saved],[1,7]);
  assert.throws(()=>parseProgress(films,{data:[]}));
});
test('Weltreise und Regionen berücksichtigen auch frühere Titel',()=>{
  assert.equal(pick({route:'world'}).length,137);
  assert.equal(pick({route:'world',region:'se'}).length,30);
  for(const region of Object.keys(REGIONS))assert.ok(pick({region}).length);
  for(const [region,id] of [['us',115],['se',118],['se',96],['as',119],['as',7],['af',134],['sa',147],['ka',102],['oz',125]]){
    assert.ok(pick({region}).some(f=>f.id===id));
  }
  assert.equal(pick({region:'us',search:'Wolf tanzt'})[0].year,1990);
  assert.equal(pick({region:'sa',search:'Kolumbus'})[0].id,147);
  assert.equal(pick({region:'ka',search:'1492'})[0].id,102);
  assert.deepEqual(pick({shelf:'saved'},[],[40,100,115]).map(x=>x.id),[40,115,100]);
});
test('Jeder Doppelabend verknüpft zwei verschiedene, auffindbare Titel',()=>{
  const assigned=new Set();
  assert.equal(PAIRS.length,24);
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
test('Bilder und Vorschau sind da und klein genug',()=>{
  const page=fs.readFileSync(__dirname+'/index.html','utf8'),size=n=>fs.statSync(__dirname+'/'+n).size;
  assert.ok(size('panorama.webp')<200000);assert.ok(size('vorschau.jpg')<300000);
  assert.match(page,/og:image" content="https:[^"]+\/vorschau\.jpg"/);
  assert.doesNotMatch(fs.readFileSync(__dirname+'/stil.css','utf8'),/panorama\.png/);
});
test('Impressum und Datenschutz sind erreichbar und laden nichts von außen',()=>{
  const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),index=read('index.html');
  for(const name of ['impressum.html','datenschutz.html']){
    const page=read(name);
    assert.ok(index.includes('href="'+name+'"'));
    assert.match(page,/01099 Dresden/);assert.match(page,/mailto:/);
    assert.doesNotMatch(page,/<script|src="https?:/);
  }
  // Die genannte Zahl der Plakate stimmt mit dem Katalog überein.
  const count=films.filter(f=>f.provider==='MoviePosterDB').length;
  assert.ok(read('datenschutz.html').includes(count+' Vorschaubilder')&&index.includes(count+' Plakate kommen'));
});
// Stellt den Katalog um und muss deshalb zuletzt laufen.
test('Die englische Fassung ist vollständig',()=>{
  const page=fs.readFileSync(__dirname+'/index.html','utf8').replace(/<script>[^]*?<\/script>/g,'').replace(/^[^]*<body/,'<body').replace(/<noscript>.*?<\/noscript>/,'').replace(/&amp;/g,'&');
  const texts=[...page.matchAll(/>([^<>]+)</g),...page.matchAll(/(?:aria-label|title|placeholder)="([^"]+)"/g)].map(m=>m[1].trim().replace(/\s+/g,' ')).filter(s=>/\p{L}{2}/u.test(s));
  const same=['Filmzeitreise','EN','English version'];
  // Der Seitenkopf wird schon vor englisch.js übersetzt. Beide Fassungen müssen gleich sein.
  const head=JSON.parse(fs.readFileSync(__dirname+'/index.html','utf8').match(/const words=(\{[^]*?\});/)[1]);
  assert.ok(Object.keys(head).length>9);
  for(const [de,en] of Object.entries(head)){assert.equal(ENGLISCH_TEXT[de],en);assert.ok(texts.includes(de),de)}
  assert.deepEqual([...new Set(texts)].filter(s=>!same.includes(s)&&!ENGLISCH_TEXT[s]),[]);
  assert.deepEqual(Object.keys(ENGLISCH).map(Number),films.map(f=>f.id).sort((a,b)=>a-b));
  assert.equal(ENGLISCH_PAARE.length,PAIRS.length);
  english();
  const list=globalThis.FILME;
  assert.equal(new Set(list.map(f=>f.title)).size,237);
  const german=/[„]|\b(der|und|ist|nicht|eine|Jh|heutiges|Staffel|Folgen|mit)\b/;
  for(const [i,f] of list.entries()){
    for(const key of ['title','by','period','place','about','history'])assert.ok(f[key]?.trim(),f.id+' '+key);
    for(const key of ['by','period','place','about','history'])assert.doesNotMatch(f[key],german,f.id+' '+key);
    assert.equal(f.by.match(/\d{4}/)[0],films[i].by.match(/\d{4}/)[0],f.title);
    // Jahreszahlen dürfen beim Übersetzen nicht verloren gehen.
    for(const key of ['period','about','history'])assert.deepEqual((f[key].match(/\d{4}/g)||[]).sort(),(films[i][key].match(/\d{4}/g)||[]).sort(),f.id+' '+key);
  }
  for(const [,,theme,question] of PAIRS)assert.doesNotMatch(theme+question,german);
  assert.doesNotMatch([...CHAPTERS.flat(),...Object.values(REGIONS),...Object.values(LENSES)].join(' '),/[äöü]|\bum\b/);
  const label=id=>String(yearLabel(list.find(f=>f.id===id)));
  assert.deepEqual([1,5,9,17,31,101,178,237,12,3,162].map(label),['20,000 y. ago','480 BC','AD 9','11th c.','1620s','undated','1904','today','c. 391','14th c. BC','c. '+Math.round(films.find(f=>f.id===162).when/5)*5]);
  for(const f of list)assert.doesNotMatch(label(f.id),/undefined|Jh|Chr|um |er$/);
  const english_=list.map(f=>({...f,keywords:keywords(f)}));
  const found=search=>selectCatalog(english_,{search,route:'all'},new Set(),new Set()).map(f=>f.id);
  assert.ok(found('Downfall').includes(71));assert.ok(found('Southeast Asia').includes(118));
});
