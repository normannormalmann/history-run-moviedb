'use strict';
// Sprache der Seite. t() wählt zwischen den beiden Fassungen, längere Texte stehen in englisch.js.
let LANG='de';
const t=(de,en)=>LANG==='en'?en:de;
const CHAPTERS = [
  ['Frühzeit & Antike', 'Vor rund 20.000 Jahren – 415'],
  ['Mittelalter', '645 – um 1500'],
  ['Frühe Neuzeit', '1502 – 1803'],
  ['19. Jahrhundert', '1795 – um 1900'],
  ['Zeitalter der Weltkriege', '1901 – 1945'],
  ['Nachkriegszeit', '1946 – 1990'],
  ['Zeitgeschichte', '1994 – heute']
];
const REGIONS = {
  "us": "USA",
  "ka": "Mexiko, Mittelamerika & Karibik",
  "sa": "Südamerika",
  "af": "Afrika",
  "as": "Asien gesamt",
  "se": "Südostasien",
  "oa": "Ostasien",
  "su": "Südasien",
  "wa": "Westasien",
  "oz": "Ozeanien",
  "eu": "Europa"
};
const ASIA = ['se','oa','su','wa'];
const regionMatch = (f,key) => !key || (key==='as' ? f.regions.some(r=>ASIA.includes(r)) : f.regions.includes(key));
const PAIRS = [
  [102,147,"Wer erzählt von Kolumbus?","Ridley Scott folgt dem Seefahrer über den Atlantik. In Cochabamba fragt ein bolivianischer Statist, warum die Filmleute für ihre Kritik an der Ausbeutung ausgerechnet billige Arbeitskräfte suchen."],
  [115,116,"Auf dem Land der Lakota","Erst führt ein US-Offizier Tagebuch. Dann begleiten wir Charles Eastman und Sitting Bull durch die Jahre, in denen die US-Regierung den Lakota immer mehr Land nimmt."],
  [128,129,"Zwei Seiten von Iwo Jima","Ein Regisseur, zwei Sprachen und dieselbe Schlacht. Wie anders wirkt der Berg mit der US-Flagge, wenn die Kamera in den Tunneln der japanischen Soldaten bleibt?"],
  [40,110,"Napoleons Macht in der Karibik","In Europa wird Napoleon zum Kaiser. In Saint-Domingue kämpfen ehemals Versklavte um ihre Freiheit. Was bedeutet die Französische Revolution von der anderen Seite des Atlantiks aus?"],
  [37,118,"Zwei junge Republiken","John Adams kämpft für die Unabhängigkeit von Großbritannien. Gut ein Jahrhundert später verteidigt Antonio Luna die philippinische Unabhängigkeit gegen die USA."],
  [109,113,"Aotearoa vor der britischen Herrschaft","Zuerst führt ein junger Māori durch eine Welt der Überlieferung. Danach kommt ein englischer Prediger an eine Küste, an der er auf die Entscheidungen der Māori angewiesen ist."],
  [60,122,"Ein Weltkrieg, zwei Wege","Zwei Soldaten durchqueren das zerstörte Nordfrankreich. Ein Beduinenjunge sucht seinen Weg durch die Wüste. Was wissen die drei überhaupt von dem Krieg, der sie in Gefahr bringt?"],
  [70,127,"Wer befreit Europa?","Eine US-Kompanie und eine Gruppe nordafrikanischer Soldaten ziehen durch Europa. Für welche Heimat kämpfen sie und wer erkennt ihren Einsatz an?"],
  [72,130,"Vom Labor nach Hiroshima","Wechsle vom amerikanischen Atomprogramm an den Küchentisch einer Familie bei Hiroshima. Welche Folgen einer Entscheidung bleiben in Los Alamos außerhalb des Bildes?"],
  [78,135,"Wer bringt die Astronauten ins All?","Neil Armstrong sitzt in der Kapsel. In Virginia müssen Mathematikerinnen mit ihren Berechnungen dafür sorgen, dass ein Flug auch mit einer sicheren Landung endet."],
  [134,136,"Nach der Unabhängigkeit","Im Kongo ringt ein Premierminister um den Zusammenhalt des Landes. Wenige Jahre später erleben zwei Schwestern in Nigeria, wie ein Bürgerkrieg ihre Familie auseinanderreißt."],
  [139,143,"Chile zwischen Putsch und Abstimmung","1973 zerbricht eine Freundschaft an den politischen Gräben des Landes. 1988 will ein Werber eine Mehrheit gegen Pinochet gewinnen. Was lässt sich in einem Fernsehspot erzählen?"],
  [83,141,"Teheran von innen und außen","US-Diplomaten versuchen, den Iran zu verlassen. Marjane wächst dort während der Revolution auf. Achte darauf, wer in den Straßen Teherans jeweils ein Gesicht und eine Stimme bekommt."],
  [89,145,"Ruanda und die Erinnerung","Der erste Film folgt einem Hotelmanager in Kigali. Der zweite kehrt Jahre nach dem Völkermord zu einer Familie zurück, in der Täter und Überlebende miteinander verwandt sind."],
  [137,146,"Zu Hause bei anderen","Cleo in Mexiko-Stadt und Teresa in Singapur kümmern sich um die Kinder ihrer Arbeitgeber. Wie viel Raum bleibt ihnen für das eigene Leben, wenn ihr Arbeitsplatz zugleich ihr Zuhause ist?"],
  [123,150,"Ein Jahrhundert in Oklahoma","Lily Gladstone spielt eine Frau der Osage und ein Jahrhundert später eine Tante im Gebiet der Seneca-Cayuga. Achte darauf, wessen Suche nach der Wahrheit die Handlung vorantreibt."],
  [178,56,"Der Völkermord in Deutsch-Südwestafrika","Einmal begleitet uns ein zweifelnder Militärveterinär, einmal ein Forscher, der sich schuldig macht. Beide Filme blicken durch deutsche Augen. Wie viel erfährst du über die Herero und Nama selbst?"],
  [236,237,"Der Weg über das Mittelmeer","Samia will zu den Olympischen Spielen, Seydou will Musik machen. Beide durchqueren die Sahara und Libyen. Was wissen wir sonst über die Menschen, die in den Nachrichten nur als Zahl vorkommen?"],
  [188,202,"Algerien vor und im Krieg","Der erste Film zeigt, warum Menschen zu den Waffen greifen. Der zweite setzt genau dort ein, wo er aufhört, und stellt die Methoden beider Seiten nebeneinander."],
  [206,207,"Jakarta 1965","Ein ausländischer Reporter erlebt den Umsturz als Abenteuer. Ein indonesischer Student muss danach in diesem Land leben. Was sieht der eine, das dem anderen entgeht?"],
  [220,221,"Unter den Roten Khmer","Ein Reporter sucht seinen Kollegen, eine Mutter ihren Sohn. Vergleiche, wie der Spielfilm und der Animationsfilm mit der Gewalt umgehen."],
  [222,223,"Osttimor unter Besatzung","Erst suchen australische Journalisten nach der Wahrheit. Dann erzählt Osttimor in seinem ersten Spielfilm selbst von Verlust und Rückkehr."],
  [225,231,"Von Soweto zum Regenbogen","1976 schießt die Polizei auf Schulkinder. Knapp zwanzig Jahre später jubelt das ganze Land einer Mannschaft zu. Was ist dazwischen gelöst worden und was nicht?"],
  [217,226,"Chile von außen und innen","Ein Vater aus den USA sucht seinen Sohn. Drei Jahre später riskiert eine Chilenin ihr bequemes Leben. Wer kann wegsehen und wie lange?"]
];
// Feste IDs, damit neu eingefügte Titel aus demselben Zeitraum ergänzt werden können.
const NAP = [166,40,41,42,43,44,45,46,47,48,49,50,111,112,113];
// Stützpunkte des Zeitstrahls: [Jahr, Position in Prozent]. Dicht besetzte Zeiten bekommen mehr Platz.
const SCALE = [[-18000,0],[-3300,2],[-1300,4],[-480,7],[0,10],[415,13],[645,15],[1000,19],[1500,27],[1600,32],[1700,36],[1795,42],[1850,49],[1900,57],[1914,61],[1930,65],[1939,69],[1946,75],[1960,80],[1970,85],[1980,90],[1992,93],[2026,100]];
const AXIS = [[-3000,'3000 v. Chr.'],[0,'Chr. Geburt'],[1000,'1000'],[1500,'1500'],[1600,'1600'],[1700,'1700'],[1800,'1800'],[1850,'1850'],[1900,'1900'],[1930,'1930'],[1946,'1946'],[1970,'1970'],[1990,'1990'],[2026,'heute']];
// Stellt Katalog und feste Begriffe auf Englisch um. Zurück geht es nur durch Neuladen.
function english() {
  if(LANG==='en') return;
  LANG='en';
  const word=s=>globalThis.ENGLISCH_TEXT[s]||s;
  for(const row of CHAPTERS) row.forEach((s,i)=>{row[i]=word(s)});
  for(const row of AXIS) row[1]=word(row[1]);
  for(const names of [REGIONS,LENSES]) for(const key in names) names[key]=word(names[key]);
  PAIRS.forEach((pair,i)=>pair.splice(2,2,...(globalThis.ENGLISCH_PAARE[i]||pair.slice(2))));
  globalThis.FILME=globalThis.FILME.map(f=>{
    const text=globalThis.ENGLISCH[f.id];
    if(!text)return f;
    const [title,by,period,place,about,history,also]=text;
    return {...f,title,by,period,place,about,history,also,german:{title:f.title,period:f.period}};
  });
}
function timePos(year) {
  if(year<=SCALE[0][0]) return 0;
  const i=SCALE.findIndex(([y])=>year<=y);
  if(i<0) return 100;
  const [y0,p0]=SCALE[i-1],[y1,p1]=SCALE[i];
  return p0+(p1-p0)*(year-y0)/(y1-y0);
}
function yearLabel(f) {
  // Die Regeln lesen immer die deutsche Zeitangabe.
  const period=f.german?.period||f.period;
  if(/undatiert/.test(period)) return t('undatiert','undated');
  if(/^Gegenwart/.test(period)) return t('heute','today');
  if(f.when<=-10000) return t('vor 20.000 J.','20,000 y. ago');
  const decade=period.match(/^(\d{3}0)er/);
  if(decade && Math.floor(f.when/10)*10===+decade[1]) return decade[1]+t('er','s');
  const century=period.match(/^(etwa )?(\d+\. Jh\.( v\. Chr\.)?)/);
  if(century) return t(century[2],f.period.match(/\d+(st|nd|rd|th) c\.( BC)?/)?.[0]);
  const about=/^(um|etwa|Mitte|Ende|spätes|frühes|frühe|vor|unter|\d+\. und)/.test(period)?t('um ','c. '):'';
  return about+(f.when<0?-f.when+t(' v. Chr.',' BC'):f.when<100?t(f.when+' n. Chr.','AD '+f.when):about&&!period.includes(f.when)?Math.round(f.when/5)*5:f.when);
}
const LENSES = {r:'Reale Ereignisse',z:'Freie Handlung',m:'Stark stilisiert'};
const fmt = f => f.format === 'f' ? t('Spielfilm','Feature film') : t('Serie / Mehrteiler','Series');
const pad = n => String(n).padStart(2,'0');
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
// Umlaute sind auch als ae, oe und ue auffindbar.
const spelled = s => s.toLowerCase().split(/\s+/).filter(w=>/[äöü]/.test(w)).join(' ').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue');
const searchable = s => normalize(s+' '+spelled(s));
// Kurze Suchwörter gelten nur am Wortanfang, sonst findet „USA“ auch „zusammen“.
const hasWord = (text,w) => w.length<4 ? (' '+text).includes(' '+w) : text.includes(w);
const keywords = f => searchable([f.title,f.also||'',f.period,f.place,f.by,f.about,f.history,...f.regions.map(r=>REGIONS[r]),regionMatch(f,'as')?t('Asien','Asia'):'',fmt(f),CHAPTERS[f.chapter-1][0]].join(' '));
function selectCatalog(list, options, seen, saved) {
  const words = normalize(options.search).split(' ').filter(Boolean);
  if(!words.length && options.search.trim()) return [];
  return list.filter(f =>
    (!options.chapter || f.chapter===options.chapter) &&
    (options.route==='all' || (options.route==='world' && f.id>100) || (options.route==='short' && f.short) || (options.route==='nap' && NAP.includes(f.id))) &&
    regionMatch(f,options.region) &&
    (!options.type || options.type===f.format) && (!options.lens || options.lens===f.lens) &&
    (!options.unseen || !seen.has(f.id)) &&
    (!options.shelf || (options.shelf==='seen' ? seen : saved).has(f.id)) &&
    words.every(w => hasWord(f.keywords,w)));
}
function parseProgress(list,raw) {
  const ids = new Set(list.map(f=>f.id));
  const take = a => new Set(a.map(x=>typeof x==='string' && /^film-\d+$/.test(x) ? +x.slice(5) : x).filter(x=>ids.has(x)));
  if(Array.isArray(raw)) return {seen:take(raw), saved:new Set()};
  if(!raw || !Array.isArray(raw.seen) || !Array.isArray(raw.saved)) throw Error('Format');
  return {seen:take(raw.seen), saved:take(raw.saved)};
}
if (typeof module !== 'undefined' && module.exports)
  module.exports = {english,timePos,yearLabel,PAIRS,REGIONS,CHAPTERS,LENSES,keywords,selectCatalog,parseProgress};
if (typeof document !== 'undefined') {
  try{init()}catch(e){document.documentElement.classList.add('failed');throw e}
}

// Übersetzt Beschriftungen und feste Texte aus index.html.
function translatePage(){
  const word=s=>globalThis.ENGLISCH_TEXT[s.trim().replace(/\s+/g,' ')];
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const node=walk.currentNode,to=word(node.data);
    if(to)node.data=node.data.replace(/\S(.*\S)?/s,()=>to);
  }
  for(const name of ['aria-label','title','placeholder'])document.querySelectorAll('['+name+']').forEach(el=>{
    const to=word(el.getAttribute(name));if(to)el.setAttribute(name,to);
  });
  document.title='Filmzeitreise — History on your screen';
  document.querySelector('meta[name=description]').content='The history of the world in 237 films and series. With historical context, posters and a personal watchlist.';
}
function init(){
  // Die Sprache steht seit dem kurzen Skript im Kopf von index.html fest.
  // Fehlt englisch.js, erscheint die deutsche Fassung.
  const wanted=document.documentElement.lang==='en',lost=wanted&&!(globalThis.ENGLISCH&&globalThis.ENGLISCH_TEXT&&globalThis.ENGLISCH_PAARE);
  if(lost){
    document.documentElement.lang='de';
    for(const [node,text] of globalThis.KOPF||[])node.data=text;
  }else if(wanted){english();translatePage()}
  // Der Titel in der jeweils anderen Sprache ist ebenfalls auffindbar.
  const list=globalThis.FILME.map((f,index)=>({...f,pos:index+1,x:timePos(f.when),xy:project(...ORTE[f.id]),keywords:keywords(f)+' '+searchable(f.german?.title||globalThis.ENGLISCH?.[f.id]?.[0]||'')})), $=id=>document.getElementById(id);
  // Im Netz erscheinen nur die Vorschauen von MoviePosterDB; alle Motive zeigt nur die lokale Datei.
  const local=location.protocol==='file:';
  const SITE='https://normannormalmann.github.io/history-run-moviedb/';
  const storeKey='filmzeitreise.1', legacy='zeitreise-spielfilme-100-v1';
  const base={chapter:0,route:'all',region:'',shelf:'',type:'',lens:'',search:'',unseen:false};
  let state={...base},seen=new Set(),saved=new Set(),view='grid',images,ok=true;
  // Im Netz laden Plakate erst nach Zustimmung: null = noch nicht gefragt.
  let consent=null;
  images=local?'all':'none';
  const agree=yes=>{consent=yes;images=yes?'mpdb':'none'};
  let active=null,visible=[],timer,lastScroll=0,detailList=[],focusTarget=null;
  const byId=id=>list.find(x=>x.id===id);
  $('region').append(...Object.entries(REGIONS).map(([key,title])=>new Option(title,key)));
  try {
    const raw=JSON.parse(localStorage.getItem(storeKey)||localStorage.getItem(legacy)||'[]');
    ({seen,saved}=parseProgress(list,raw));
    if(['rows','map'].includes(raw.view))view=raw.view;
    if(!local){if(typeof raw.posters==='boolean')agree(raw.posters)}
    else if(['none','mpdb'].includes(raw.images))images=raw.images;
  }catch{ok=false}
  const icons={
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    pair:'<path d="M4 5h10v15H4zM8 5V2h10v15h-4M7 10l4 2.5L7 15z"/>',
    save:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
    forward:'<path d="M4 12h16m-7-7 7 7-7 7"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',
    spark:'<path d="M11 3Q10 11 3 12q7 1 8 9 1-8 8-9-7-1-8-9Zm8 0v5m-2.5-2.5h5"/>',
    search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    grid:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
    rows:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
    film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'
  };
  const icon=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
  document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon));
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const link=(url,label,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
  const titles=n=>t('Titel',n===1?'title':'titles');
  const pressed=(e,n)=>e.setAttribute('aria-pressed',String(n));
  const progress=()=>({version:1,seen:[...seen],saved:[...saved],view,...(local?{images}:consent===null?{}:{posters:consent})});
  // Ein anderer Tab kann inzwischen etwas geändert haben. Der gespeicherte Stand gilt, solange Speichern klappt.
  let stale=false;
  function sync(){
    if(!ok)return;
    try{const raw=localStorage.getItem(storeKey);if(!raw)return;
      const data=JSON.parse(raw);({seen,saved}=parseProgress(list,data));
      if(!local&&typeof data.posters==='boolean')agree(data.posters);
    }catch{}
  }
  addEventListener('storage',e=>{
    if(e.key!==storeKey)return;
    sync();
    if(!$('modal').open)render();
    else{stale=true;count();if(active){const y=$('modal').scrollTop;detail(active);keepFocus();$('modal').scrollTop=y}}
  });
  function persist(){
    try{localStorage.setItem(storeKey,JSON.stringify(progress()));ok=true}
    catch{ok=false;toast(t('Nur in dieser Sitzung gespeichert. Export über die Einstellungen möglich.','Saved for this session only. You can export from the settings.'))}
  }
  function toast(msg){
    // Über einem offenen Fenster ist nur sichtbar, was in ihm liegt.
    ($('modal').open?$('modal'):document.body).append($('toast'));
    $('toast').textContent=msg;$('toast').hidden=false;clearTimeout(timer);
    timer=setTimeout(()=>$('toast').hidden=true,3200);
  }
  function art(f,detail=false){
    const show=images==='all'||(images==='mpdb'&&f.provider==='MoviePosterDB');
    return '<span class="poster'+(detail?' contain':'')+'" style="--crop:'+(34+f.id*17%63)+'%">'+
      '<span class="fallback" aria-hidden="true"><small>'+pad(f.pos)+' / '+list.length+'</small><i></i><strong>'+esc(f.title)+'</strong><small>'+f.year+'</small></span>'+
      (show?'<img loading="'+(detail?'eager':'lazy')+'" decoding="async" src="'+esc(f.poster)+'" alt="'+(detail?esc(t('Plakat oder Cover zu ','Poster or cover for ')+f.title):'')+'">':'')+
      (detail?'':'<span class="vignette"></span><span class="tagNo" aria-hidden="true">'+pad(f.pos)+'</span>'+(f.short?'<span class="spark" title="'+t('Kurzroute','Short route')+'">'+icon('spark')+'</span>':''))+'</span>';
  }
  function ready(img){
    if(img.naturalWidth>0){
      if(img.naturalWidth/img.naturalHeight>0.84)img.parentNode.classList.add('contain');
      img.classList.add('loaded');
    }
  }
  document.addEventListener('load',e=>{if(e.target.matches?.('.poster img'))ready(e.target)},true);
  function card(f){
    return `<article id="f${f.id}" class="card" data-id="${f.id}">
      <span class="stamp" aria-hidden="true">${yearLabel(f)}</span>
      <h3 class="cardHead"><button class="tile" data-action="detail">${art(f)}
      <span class="caption"><span class="cardTitle">${esc(f.title)}</span> <span class="year">${esc(f.period)}</span>
      <span class="small">${f.format==='f'?'Film':t('Serie','Series')} · ${f.year} · ${esc(f.place)}</span>
      <span class="description">${esc(f.about)}</span></span></button></h3>
      <button class="bookmark" data-action="save" aria-pressed="${saved.has(f.id)}" aria-label="${esc(t(f.title+' merken','Add '+f.title+' to watchlist'))}" title="${t('Merkliste','Watchlist')}">${icon('save')}</button>
      <button class="watch" data-action="seen" aria-pressed="${seen.has(f.id)}" aria-label="${esc(t(f.title+' als gesehen markieren','Mark '+f.title+' as watched'))}" title="${t('Gesehen','Watched')}">${icon('check')}</button>
      ${link(f.credit,t('Bild','Image')+' · '+f.provider,'origin')}</article>`;
  }
  function count(){
    $('total').textContent=seen.size;$('marked').textContent=saved.size;
    $('arc').style.strokeDasharray=(100*seen.size/list.length)+' 100';
    $('startText').textContent=seen.size===list.length?t('Alle gesehen','All watched'):seen.size?t('Weitersehen','Continue'):t('Reise beginnen','Start the journey');
    pressed($('shelf'),state.shelf==='saved');pressed($('seenList'),state.shelf==='seen');
    $('seenList').setAttribute('aria-label',t(seen.size+' / '+list.length+' gesehen. Gesehene Titel öffnen',seen.size+' / '+list.length+' watched. Open watched titles'));
  }
  function render(){
    visible=selectCatalog(list,state,seen,saved);
    count();
    $('query').value=state.search;$('unseen').checked=state.unseen;
    for(const k of ['route','lens','type','region'])$(k).value=state[k];
    pressed($('grid'),view==='grid');pressed($('rows'),view==='rows');pressed($('mapView'),view==='map');
    $('results').className=view==='rows'?'rows':'grid';
    $('eras').querySelectorAll('button').forEach((el,i)=>pressed(el,i===state.chapter));
    const label=state.shelf==='seen'?t('Gesehen','Watched'):state.shelf==='saved'?t('Merkliste','Watchlist'):state.route==='world'?t('Weltreise','World tour'):state.route==='short'?t('Kurzroute','Short route'):state.route==='nap'?t('Napoleon bis 1848','Napoleon to 1848'):t('Chronologisch','Chronological');
    $('result').textContent=label+(state.region?' · '+REGIONS[state.region]:'')+' · '+visible.length+' '+titles(visible.length);
    $('posters').hidden=local||consent!==null;
    $('reset').hidden=Object.keys(base).every(k=>state[k]===base[k]);
    $('empty').hidden=visible.length!==0;
    [$('emptyHeading').textContent,$('emptyText').textContent]=
      state.shelf==='saved'&&!saved.size?[t('Deine Merkliste ist leer','Your watchlist is empty'),t('Mit dem Lesezeichen am Plakat merkst du dir einen Titel.','Use the bookmark on a poster to save a title.')]:
      state.shelf==='seen'&&!seen.size?[t('Noch nichts gesehen','Nothing watched yet'),t('Mit dem Häkchen am Plakat markierst du einen Titel als gesehen.','Use the tick on a poster to mark a title as watched.')]:
      [t('Keine Treffer','No matches'),t('Probiere eine andere Epoche oder setze die Filter zurück.','Try another era or reset the filters.')];
    $('results').innerHTML=view==='map'?'':CHAPTERS.map(([title,span],idx)=>{
      const films=visible.filter(f=>f.chapter===idx+1);
      return films.length?`<section class="chapter"><div class="chapterHead"><span class="eraNo">${pad(idx+1)}</span><h2>${title}</h2><span class="period">${span}</span></div><div class="tiles">${films.map(card).join('')}</div></section>`:'';
    }).join('');
    $('results').querySelectorAll('img').forEach(img=>{if(img.complete)ready(img)});
    alignButtons();
    drawTimeline();
  }
  // Zeitstrahl: ein Strich je Titel, goldener Zeiger für die aktuelle Stelle im Katalog.
  const ticks=(on,extra='')=>list.map(f=>'<i'+(on(f)?' class="on"':'')+' style="left:'+f.x.toFixed(2)+'%"></i>').join('')+extra;
  let cards=[],here=null,frame=0,target=null;
  function drawTimeline(){
    cards=[...$('results').querySelectorAll('.card')];
    $('timeline').hidden=!visible.length;
    const shown=new Set(visible);
    $('tlTicks').innerHTML=ticks(f=>shown.has(f));
    here=target=null;
    drawMap();locate();
  }
  function locate(){
    frame=0;
    if(!cards.length)return;
    // Erste Karte, die unter dem Zeitstrahl noch zu mindestens einem Teil sichtbar ist.
    const edge=$('timeline').getBoundingClientRect().bottom+60;
    let lo=0,hi=cards.length-1;
    while(lo<hi){const mid=(lo+hi)>>1;if(cards[mid].getBoundingClientRect().bottom>edge)hi=mid;else lo=mid+1}
    // Am Seitenende rücken die letzten Reihen nicht mehr bis oben. Dann zählt das gewählte Ziel, sonst der letzte Titel.
    if(scrollY+innerHeight<document.documentElement.scrollHeight-2)target=null;
    else{
      const goal=visible.indexOf(target);
      if(goal>=lo&&cards[goal].getBoundingClientRect().top<innerHeight)lo=goal;
      else if(lo>0)lo=cards.length-1;
    }
    let last=lo;
    while(last<cards.length-1 && cards[last+1].getBoundingClientRect().top<innerHeight-120)last++;
    mark(visible[lo],visible[last]);
  }
  function mark(f,to){
    if(here===f.id+'-'+to.id)return;
    here=f.id+'-'+to.id;
    $('tlYear').textContent=yearLabel(f);
    $('tlEra').textContent=CHAPTERS[f.chapter-1][0];
    $('tlPointer').style.left=f.x+'%';
    $('tlRange').style.left=f.x+'%';$('tlRange').style.width=Math.max(0,to.x-f.x)+'%';
    const track=$('tlTrack');
    track.setAttribute('aria-valuenow',visible.indexOf(f)+1);
    track.setAttribute('aria-valuemax',visible.length);
    track.setAttribute('aria-valuetext',yearLabel(f)+', '+f.title);
  }
  function jump(f){
    if(view==='map'){show(f);return}
    $('f'+f.id).scrollIntoView({block:'start',behavior:'instant'});
    target=f;locate();
  }
  const nearest=x=>visible.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);
  const pointed=e=>{const r=$('tlTicks').getBoundingClientRect();return nearest(100*(e.clientX-r.left)/r.width)};
  $('tlAxis').innerHTML=AXIS.map(([y,label])=>'<span style="left:'+timePos(y).toFixed(2)+'%">'+label+'</span>').join('');
  let press=null;
  $('tlTrack').onpointerdown=e=>{
    if(e.button||!visible.length)return;
    // Auf dem Touchscreen kann hier auch ein Scrollen beginnen. Dort erst beim Ziehen zur Seite oder beim Loslassen springen.
    press={x:e.clientX,y:e.clientY,drag:e.pointerType!=='touch'};
    if(!press.drag)return;
    e.preventDefault();$('tlTrack').focus({preventScroll:true});$('tlTrack').setPointerCapture(e.pointerId);jump(pointed(e));
  };
  $('tlTrack').onpointermove=e=>{
    if(!visible.length)return;
    if(press&&!press.drag){
      const dx=Math.abs(e.clientX-press.x);
      if(dx<8||dx<=Math.abs(e.clientY-press.y))return;
      press.drag=true;
    }
    const f=pointed(e),tip=$('tlTip');
    tip.innerHTML='<b>'+yearLabel(f)+'</b> '+esc(f.title);tip.hidden=false;
    const width=$('tlTrack').clientWidth,half=tip.offsetWidth/2;
    tip.style.left=Math.max(half,Math.min(width-half,width*f.x/100))+'px';
    if(press)jump(f);
  };
  $('tlTrack').onpointerup=e=>{
    const tap=press&&!press.drag&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<10;
    press=null;$('tlTip').hidden=true;
    if(tap&&visible.length)jump(pointed(e));
  };
  $('tlTrack').onpointercancel=()=>{press=null;$('tlTip').hidden=true};
  $('tlTrack').onpointerleave=()=>$('tlTip').hidden=true;
  $('tlTrack').onkeydown=e=>{
    const step={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];
    const at=+$('tlTrack').getAttribute('aria-valuenow')-1;
    let to=e.key==='Home'?0:e.key==='End'?visible.length-1:step?at+step:null;
    if(to===null)return;
    e.preventDefault();to=Math.min(visible.length-1,Math.max(0,to));
    // Karten einer Reihe stehen auf gleicher Höhe. Deshalb bis zur nächsten Reihe weitergehen.
    if(step&&view!=='map')while(to>0&&to<visible.length-1&&Math.abs(cards[to].getBoundingClientRect().top-cards[at].getBoundingClientRect().top)<2)to+=Math.sign(step);
    jump(visible[to]);
  };
  addEventListener('scroll',()=>{frame||=requestAnimationFrame(locate)},{passive:true});
  addEventListener('resize',()=>{frame||=requestAnimationFrame(locate)});
  function alignButtons(){
    if(view==='rows')return;
    document.querySelectorAll('.card .watch').forEach(x=>x.style.top=(x.parentNode.querySelector('.tile').offsetTop+x.parentNode.querySelector('.poster').offsetHeight-43)+'px');
  }
  window.addEventListener('resize',alignButtons);
  // Weltkarte: ein Punkt je Titel. Der Zeitstrahl bestimmt den aktuellen Titel, darunter stehen er und die nächsten fünf.
  const STEP=6,WORLD=[1000,440],calm=matchMedia('(prefers-reduced-motion:reduce)');
  let spot=null,zoom=1,cam=null,goal=null,moving=0,region=null,paint=0,grab=null;
  $('mapLand').setAttribute('d',LAND);
  const box=()=>{const r=$('mapBox').getBoundingClientRect();return {width:r.width||1,height:r.height||1,left:r.left,top:r.top}};
  const fullWidth=()=>{const b=box();return Math.max(WORLD[0],WORLD[1]*b.width/b.height)};
  const between=(v,size,all)=>size>=all?all/2:Math.min(all-size/2,Math.max(size/2,v));
  function aim(cx,cy){
    const b=box(),w=fullWidth()/zoom;
    goal={w,cx:between(cx,w,WORLD[0]),cy:between(cy,w*b.height/b.width,WORLD[1])};
    if(!cam||calm.matches)cam={...goal};
    moving||=requestAnimationFrame(glide);
  }
  function glide(){
    moving=0;
    for(const k in goal)cam[k]+=(goal[k]-cam[k])*.2;
    const rest=Math.max(...Object.keys(goal).map(k=>Math.abs(goal[k]-cam[k])))/cam.w;
    if(rest<.0005)cam={...goal};else moving=requestAnimationFrame(glide);
    camera();
  }
  function camera(){
    const b=box(),h=cam.w*b.height/b.width;
    $('mapSvg').setAttribute('viewBox',[cam.cx-cam.w/2,cam.cy-h/2,cam.w,h].map(v=>v.toFixed(2)).join(' '));
    $('mapBox').classList.toggle('near',zoom>3);
    if(spot)pin($('mapLabel'),onScreen(spot));
  }
  function onScreen(f){const b=box();return [(f.xy[0]-cam.cx)*b.width/cam.w+b.width/2,(f.xy[1]-cam.cy)*b.width/cam.w+b.height/2]}
  function pin(el,[x,y]){
    const b=box(),half=el.offsetWidth/2,below=y<48;
    el.style.visibility=x<0||y<0||x>b.width||y>b.height?'hidden':'';
    el.style.left=Math.max(half+6,Math.min(b.width-half-6,x))+'px';
    el.style.top=(below?y+16:y-el.offsetHeight-14)+'px';
  }
  function frameRegion(){
    // Ausreißer weglassen, damit etwa ein Seegefecht vor Galápagos Europa nicht klein macht.
    const span=i=>{const a=visible.map(f=>f.xy[i]).sort((x,y)=>x-y),cut=Math.floor(a.length*.1);return [a[cut],a[a.length-1-cut]]};
    const b=box(),[x0,x1]=span(0),[y0,y1]=span(1),w=Math.max(80,(x1-x0)*1.35,(y1-y0)*1.45*b.width/b.height);
    zoom=Math.min(12,Math.max(1,fullWidth()/w));aim((x0+x1)/2,(y0+y1)/2);
  }
  const dot=(f,cls='')=>'<path data-id="'+f.id+'" class="'+cls+'" d="M'+f.xy.map(v=>v.toFixed(2)).join(' ')+'h0"/>';
  function drawMap(){
    const on=view==='map'&&visible.length>0;
    $('map').hidden=!on;
    if(!on)return;
    $('mapDots').innerHTML=visible.map(f=>dot(f)).join('');
    if(!visible.includes(spot))spot=spot?nearest(spot.x):visible[0];
    const moved=region!==state.region;
    if(moved){
      region=state.region;
      if(region)frameRegion();else{zoom=box().width<620?2.4:1;aim(...spot.xy)}
    }
    show(spot,undefined,moved);
  }
  function show(f,group,still){
    spot=f;
    const i=visible.indexOf(f),films=group||visible.slice(i,i+STEP);
    // Eigene Ebene, damit der aktuelle Punkt in dichten Gegenden obenauf liegt.
    $('mapTop').innerHTML=films.filter(x=>x!==f).map(x=>dot(x,'on')).join('')+dot(f,'now');
    $('mapTrail').innerHTML=group?'':visible.slice(Math.max(0,i-4),i+1).map((b,n,all)=>{
      const a=all[n-1];if(!a)return '';
      const [x0,y0]=a.xy,[x1,y1]=b.xy,bend=Math.hypot(x1-x0,y1-y0)*.18;
      return '<path style="opacity:'+(.16+.6*n/(all.length-1)).toFixed(2)+'" d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+'Q'+((x0+x1)/2).toFixed(1)+' '+((y0+y1)/2-bend).toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1)+'"/>';
    }).join('');
    $('mapLabel').innerHTML='<b>'+yearLabel(f)+'</b> '+esc(f.title);
    $('mapPlace').textContent=f.place;
    $('mapInfo').textContent=group?group.length+t(' Titel an dieser Stelle',' titles at this spot'):films.length>1?t('Dieser Titel und die nächsten ','This title and the next ')+(films.length-1):t('Letzter Titel der Auswahl','Last title in the selection');
    $('mapPrev').disabled=i<1;$('mapNext').disabled=i===visible.length-1;
    mark(f,group?f:films[films.length-1]);
    clearTimeout(paint);
    const fill=()=>{
      $('results').innerHTML='<div class="tiles">'+films.map(card).join('')+'</div>';
      $('results').querySelectorAll('img').forEach(img=>{if(img.complete)ready(img)});
      alignButtons();
    };
    if(press)paint=setTimeout(fill,120);else fill();
    if(still)return;
    const b=box(),w=fullWidth()/zoom,at=goal||{cx:500,cy:220};
    const far=Math.abs(f.xy[0]-at.cx)>w*.34||Math.abs(f.xy[1]-at.cy)>w*b.height/b.width*.34;
    aim(...(far&&zoom>1?f.xy:[at.cx,at.cy]));
  }
  function zoomBy(by,to=[goal.cx,goal.cy]){zoom=Math.min(14,Math.max(1,zoom*by));aim(...to)}
  // Alle Titel, die auf dem Bildschirm praktisch auf demselben Punkt liegen.
  function under(e,reach){
    const b=box(),x=e.clientX-b.left,y=e.clientY-b.top;
    const away=(f,[px,py])=>{const p=onScreen(f);return Math.hypot(p[0]-px,p[1]-py)};
    const first=visible.reduce((a,f)=>!a||away(f,[x,y])<away(a,[x,y])?f:a,null);
    if(!first||away(first,[x,y])>reach)return [];
    const centre=onScreen(first);
    return visible.filter(f=>away(f,centre)<7);
  }
  $('zoomIn').onclick=()=>zoomBy(1.7,spot.xy);$('zoomOut').onclick=()=>zoomBy(1/1.7);
  $('mapPrev').onclick=()=>{show(visible[visible.indexOf(spot)-1]);if($('mapPrev').disabled)$('mapNext').focus()};
  $('mapNext').onclick=()=>{show(visible[visible.indexOf(spot)+1]);if($('mapNext').disabled)$('mapPrev').focus()};
  $('mapSvg').onpointerdown=e=>{if(!e.button)grab={x:e.clientX,y:e.clientY,cx:cam.cx,cy:cam.cy,drag:false}};
  $('mapSvg').onpointermove=e=>{
    if(grab){
      const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
      if(!grab.drag&&Math.hypot(dx,dy)<7)return;
      if(!grab.drag){grab.drag=true;$('mapTip').hidden=true;$('mapSvg').setPointerCapture(e.pointerId)}
      const unit=cam.w/box().width;
      aim(grab.cx-dx*unit,grab.cy-dy*unit);cam={...goal};
      return;
    }
    if(e.pointerType==='touch')return;
    const films=under(e,14),tip=$('mapTip');
    tip.hidden=!films.length||(films.length===1&&films[0]===spot);
    $('mapSvg').style.cursor=films.length?'pointer':'';
    if(tip.hidden)return;
    tip.innerHTML=films.length>1?'<b>'+films.length+' '+titles(films.length)+'</b> '+esc(films[0].place):'<b>'+yearLabel(films[0])+'</b> '+esc(films[0].title);
    pin(tip,onScreen(films[0]));
  };
  $('mapSvg').onpointerup=e=>{
    const tap=grab&&!grab.drag;grab=null;
    if(!tap)return;
    const films=under(e,e.pointerType==='touch'?26:14);
    $('mapTip').hidden=true;
    if(films.length)show(films[0],films.length>1?films:undefined);
  };
  $('mapSvg').onpointercancel=()=>{grab=null};
  $('mapSvg').onpointerleave=()=>{$('mapTip').hidden=true};
  $('mapSvg').ondblclick=e=>{const b=box(),unit=cam.w/b.width;zoomBy(1.7,[cam.cx+(e.clientX-b.left-b.width/2)*unit,cam.cy+(e.clientY-b.top-b.height/2)*unit])};
  addEventListener('resize',()=>{if(view==='map'&&goal)aim(goal.cx,goal.cy)});
  function reset(overrides={},jump=false){
    state={...base,...overrides};render();
    $('eras').scrollLeft=0;
    if(jump)$('programm').scrollIntoView();
  }
  $('eras').innerHTML=[t('Alle Epochen','All eras'),...CHAPTERS.map(a=>a[0])].map((s,i)=>'<button data-ch="'+i+'">'+s+'<small>'+list.filter(x=>!i||x.chapter===i).length+'</small></button>').join('');
  $('eras').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    state.chapter=+b.dataset.ch;if(state.route==='nap')state.route='all';
    b.scrollIntoView({block:'nearest',inline:'nearest'});render();
  };
  $('query').oninput=e=>{state.search=e.target.value;render()};
  for(const k of ['type','lens','route','region'])$(k).onchange=()=>{
    state[k]=$(k).value;if(k==='route')state.chapter=0;render();
  };
  $('unseen').onchange=e=>{state.unseen=e.target.checked;if(state.unseen&&state.shelf==='seen')state.shelf='';render()};
  for(const [id,next] of [['grid','grid'],['rows','rows'],['mapView','map']])$(id).onclick=()=>{
    if(view===next)return;
    // Beim Wechsel zur Karte und zurück bleibt die Stelle im Zeitstrahl erhalten.
    const here=visible[+$('tlTrack').getAttribute('aria-valuenow')-1],leaving=view==='map';
    if(next==='map')spot=here||null;
    view=next;persist();render();
    if(leaving&&here)jump(here);
    if(view==='map'&&$('timeline').getBoundingClientRect().top<=0)$('timeline').previousElementSibling.scrollIntoView({behavior:'instant'});
  };
  $('lucky').onclick=()=>{
    const fresh=visible.filter(f=>!seen.has(f.id)),pool=fresh.length?fresh:visible;
    if(!pool.length){toast(t('Für diese Filter gibt es keinen Titel.','There is no title for these filters.'));return}
    detailList=[...visible];detail(pool[Math.floor(Math.random()*pool.length)]);
  };
  $('loadPosters').onclick=()=>{agree(true);persist();render();$('info').focus({preventScroll:true})};
  $('reset').onclick=$('all').onclick=()=>reset({},true);
  $('shelf').onclick=()=>reset({shelf:state.shelf==='saved'?'':'saved'},true);
  $('seenList').onclick=()=>reset({shelf:state.shelf==='seen'?'':'seen'},true);
  $('world').onclick=()=>reset({route:'world'},true);
  $('start').onclick=()=>{
    reset({shelf:seen.size===list.length?'seen':''});
    const next=list.find(x=>!seen.has(x.id));
    if(!next){$('programm').scrollIntoView();return}
    if(view==='map')jump(next);
    const node=$('f'+next.id);node.scrollIntoView({block:'center'});
    node.querySelector('.tile').focus({preventScroll:true});
  };
  function toggle(f,action){
    sync();
    const bucket=action==='save'?saved:seen,at=visible.indexOf(f);
    if(bucket.has(f.id))bucket.delete(f.id);else bucket.add(f.id);
    persist();count();
    const card=$('f'+f.id);
    if(card)pressed(card.querySelector('[data-action="'+action+'"]'),bucket.has(f.id));
    if(!active && (state.shelf||state.unseen)){render();focusCard(f,action,at)}
  }
  // Verschwindet eine Karte aus der Liste, bekommt die nächste den Fokus.
  function focusCard(f,action,at){
    const card=$('f'+f.id)||$('f'+visible[Math.min(at,visible.length-1)]?.id);
    (card?.querySelector('[data-action="'+action+'"]')||$('results').querySelector('[data-action="'+action+'"]')||$('all')).focus({preventScroll:true});
  }
  // Nach dem Neuaufbau des Fensters ist der angeklickte Knopf weg.
  function keepFocus(id){
    if($('inner').contains(document.activeElement)||document.activeElement===$('close'))return;
    const button=id&&$(id);
    (button&&!button.disabled?button:$('close')).focus({preventScroll:true});
  }
  function open(content){
    $('inner').innerHTML=content;
    if(!$('modal').open){
      focusTarget=document.activeElement;lastScroll=window.scrollY;
      $('modal').showModal();$('close').focus({preventScroll:true});
    }
    $('modal').scrollTop=0;
    $('inner').querySelectorAll('img').forEach(img=>{if(img.complete)ready(img)});
  }
  function pairLink(f){
    const pair=PAIRS.find(([a,b])=>a===f.id||b===f.id);
    if(!pair)return '';
    const [a,b,theme,question]=pair, other=byId(a===f.id?b:a);
    return `<aside class="counter"><div class="eyebrow">${t('Perspektivwechsel','Change of perspective')}</div>
      <h3>${esc(theme)}</h3><p>${esc(question)}</p>
      <button id="companion" data-to="${other.id}">${esc(other.title)} ${icon('forward')}</button>
      <button id="pairIndex">${t('Alle Doppelabende','All double bills')}</button></aside>`;
  }
  // Jeder Titel hat eine eigene Adresse. Die Zurück-Taste schließt das Fenster.
  const address=f=>'#film-'+f.id;
  function remember(f){
    if(location.hash===address(f))return;
    try{history[history.state?.film?'replaceState':'pushState']({film:history.state?.film||'opened'},'',address(f))}catch{}
  }
  function follow(){
    const f=byId(+location.hash.match(/^#film-(\d+)$/)?.[1]);
    if(f){if(!detailList.includes(f))detailList=visible.includes(f)?[...visible]:[f];detail(f)}
    else if($('modal').open)$('modal').close();
  }
  addEventListener('popstate',follow);
  // Ohne Sprachangabe, damit die Seite beim Empfänger in dessen Sprache erscheint.
  async function share(f){
    const url=(local?SITE:location.origin+location.pathname)+address(f);
    try{
      if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({title:f.title,url});
      else{await navigator.clipboard.writeText(url);toast(t('Link kopiert.','Link copied.'))}
    }catch(e){if(e.name!=='AbortError')toast(url)}
  }
  function streams(f){
    const find=encodeURIComponent(f.title),[speech,land='']=navigator.language.split('-');
    if(LANG==='de'||speech==='de')return 'https://www.justwatch.com/de/Suche?q='+find;
    return 'https://www.justwatch.com/'+({GB:'uk',IE:'ie',CA:'ca',AU:'au',NZ:'nz',IN:'in',ZA:'za'}[land.toUpperCase()]||'us')+'/search?q='+find;
  }
  function detail(f){
    active=f;remember(f);
    const pos=detailList.indexOf(f);
    open(`<div class="detail">
      <div class="detailArt">${art(f,true)}<div class="credit">${link(f.credit,t('Bild','Image')+' · '+f.provider)}<br>${t('© Plakat oder Cover beim jeweiligen Rechteinhaber.','© Poster or cover: respective rights holder.')}</div></div>
      <div class="detailText"><div class="eyebrow">${pad(f.pos)} · ${esc(f.period)}</div>
      <div class="mini" aria-hidden="true"><div class="ticks">${ticks(x=>x.chapter===f.chapter,'<b style="left:'+f.x+'%"></b>')}</div><span>${t('vor 20.000 J.','20,000 y. ago')}</span><span>${CHAPTERS[f.chapter-1][0]}</span><span>${t('heute','today')}</span></div>
      <h2 id="modalHeading">${esc(f.title)}</h2>
      <div class="small">${f.also?'<i>'+esc(f.also)+'</i><br>':''}${esc(f.place)} · ${fmt(f)}${f.short?' · '+t('Kurzroute','Short route'):''}<br>${esc(f.by)}</div>
      <p>${esc(f.about)}</p>
      <div class="actions">
        <button class="glass ${saved.has(f.id)?'saved':''}" id="saveOne" aria-pressed="${saved.has(f.id)}">${icon('save')}${saved.has(f.id)?t('Gemerkt','Saved'):t('Merken','Save')}</button>
        <button class="glass" id="seeOne" aria-pressed="${seen.has(f.id)}">${icon('check')}${seen.has(f.id)?t('Gesehen','Watched'):t('Als gesehen markieren','Mark as watched')}</button>
      </div>
      <div class="actions where">
        ${link(streams(f),t('Wo läuft das? JustWatch','Where to watch? JustWatch'))}
        ${link('https://www.youtube.com/results?search_query='+encodeURIComponent(t(f.also||f.title,f.title)+' '+f.year),'YouTube')}
        <button id="share">${t('Link teilen','Share link')}</button>
      </div>
      <div class="note"><strong>${LENSES[f.lens]}</strong><p>${esc(f.history)}</p></div>
      <div class="links">${f.sources.map((s,i)=>link(s,(i+1)+' · '+new URL(s).hostname.replace(/^www\./,''))).join('')}</div>${pairLink(f)}</div></div>
      <div class="pager"><button id="prev" ${pos<1?'disabled':''}>${icon('back')}${t('Zurück','Back')}</button><span class="small">${pos+1} / ${detailList.length}</span><button id="next" ${pos===detailList.length-1?'disabled':''}>${t('Weiter','Next')} ${icon('forward')}</button></div>`);
    $('share').onclick=()=>share(f);
    if($('companion')){
      $('companion').onclick=e=>{
        const target=byId(+e.currentTarget.dataset.to);
        if(!detailList.includes(target))detailList=[f,target];
        detail(target);
        $('close').focus({preventScroll:true});
      };
      $('pairIndex').onclick=()=>showPairs(f.id);
    }
    $('prev').onclick=()=>{detail(detailList[pos-1]);keepFocus('prev')};
    $('next').onclick=()=>{detail(detailList[pos+1]);keepFocus('next')};
    for(const [id,action] of [['saveOne','save'],['seeOne','seen']])$(id).onclick=()=>{
      const y=$('modal').scrollTop;toggle(f,action);detail(f);$(id).focus({preventScroll:true});$('modal').scrollTop=y
    };
  }
  $('results').onclick=e=>{
    const b=e.target.closest('[data-action]');if(!b)return;
    const f=list.find(x=>x.id===+b.closest('.card').dataset.id);
    if(b.dataset.action==='detail'){detailList=[...visible];detail(f)}
    else toggle(f,b.dataset.action);
  };
  $('close').onclick=()=>$('modal').close();
  const outside=e=>{const r=$('modal').getBoundingClientRect();return e.target===$('modal')&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};
  let pressedOutside=false;
  $('modal').onpointerdown=e=>{pressedOutside=outside(e)};
  // Nur schließen, wenn der Klick auch außerhalb begonnen hat, etwa nicht beim Markieren von Text.
  $('modal').onclick=e=>{if(pressedOutside&&outside(e))$('modal').close()};
  $('modal').onclose=()=>{
    document.body.append($('toast'));
    if(history.state?.film==='opened')history.back();
    else if(/^#film-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);
    const old=byId(+focusTarget?.closest('.card')?.dataset.id),action=focusTarget?.dataset.action,at=visible.indexOf(old);
    if(stale||state.shelf||state.unseen)render();
    active=null;stale=false;
    if(old)focusCard(old,action,at);
    else if(focusTarget?.isConnected)focusTarget.focus({preventScroll:true});
    if(Math.abs(window.scrollY-lastScroll)>3)window.scrollTo({top:lastScroll,behavior:'instant'});
  };
  document.addEventListener('keydown',e=>{
    if($('modal').open&&active){
      if(e.key==='ArrowRight')$('next').click();
      if(e.key==='ArrowLeft')$('prev').click();
    }else if(!$('modal').open&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==$('query')){
      e.preventDefault();$('query').focus();
    }
  });
  const sheet=(title,html)=>open('<div class="sheet"><h2 id="modalHeading">'+title+'</h2>'+html+'</div>');
  function showPairs(current=0){
    active=null;
    sheet(t('Doppelabende','Double bills'),`<p>${PAIRS.length} ${t('Perspektivwechsel für deine Filmzeitreise. Öffne einen der beiden Titel. Am Ende seiner Einordnung kannst du direkt zum anderen wechseln.','changes of perspective for your journey. Open either title. At the end of its page you can switch straight to the other one.')}</p>
      <div class="pairs">${PAIRS.map(([a,b,theme,question],i)=>`
        <section class="pair">
          <div class="eyebrow">${t('Doppelabend','Double bill')} ${pad(i+1)}</div><h3>${esc(theme)}</h3>
          <p>${esc(question)}</p>
          <div>${[a,b].map(id=>{
            const f=byId(id);
            return `<button data-index="${i}" data-film="${id}"><span>${esc(f.title)}<small>${fmt(f)} · ${f.year}</small></span>${icon('forward')}</button>`
          }).join('')}</div>
        </section>`).join('')}</div>`);
    $('inner').querySelector('.pairs').onclick=e=>{
      const btn=e.target.closest('button[data-film]');if(!btn)return;
      detailList=PAIRS[btn.dataset.index].slice(0,2).map(byId);
      detail(byId(+btn.dataset.film));$('close').focus({preventScroll:true});
    };
    if(current){
      const btn=$('inner').querySelector('[data-film="'+current+'"]');
      btn.closest('section').scrollIntoView({block:'center'});
      btn.focus({preventScroll:true});
    }
  }
  $('pairMenu').onclick=()=>showPairs();
  $('info').onclick=()=>LANG==='en'?sheet('About the selection',`
    <p>The route follows the historical focus of each story. Long biographies and flashbacks overlap. The year below a title is the year of release.</p>
    <p>The <b>world tour</b> shows all ${list.filter(f=>f.id>100).length} titles added later, with a focus on Africa, Asia and South America. The region filter covers the whole selection and looks at settings and the perspectives being told. A title can belong to several regions. Country of production and point of view may differ.</p>
    <p>The <b>short route</b> contains the 30 original recommendations, marked with a star. Each <b>double bill</b> links two stories about the same event or a shared theme.</p>
    <p>The selection consists of feature films and scripted series. Most were made since 2000. Older classics are included for subjects and countries with few recent titles. The two undated stories from Nunavut and Aotearoa have an approximate place on the timeline.</p>
    <p>The <b>timeline</b> stays at the top as you scroll. Each line is a title. Tap or drag to jump to another time. The scale is compressed so that the crowded decades stay readable.</p>
    <h3>How close to history?</h3>
    <p><b>Real events</b> form the core of the story. Conversations, motives and individual characters may be invented.</p>
    <p><b>Fictional story</b> means that an invented plot leads through a period. <b>Highly stylised</b> marks legends and especially free interpretations.</p>
    <p>Open a title for historical context, sources and the image credit. The notes may give away plot points. Many of the linked sources are in German. Some works contain explicit violence or sexual violence.</p>
    <p>The <b>world map</b> shows each title at one important location. If a story is set in several places or the place is only roughly known, the dot marks a typical spot. Modern borders are left out because they would be wrong for most eras. The outlines come from Natural Earth.</p>
    <p>“Where to watch?” opens a search on JustWatch, with current offers to stream, rent and buy. Some older films are on YouTube, but not every upload is legal.</p>
    <p>Use the arrow keys to move between titles. Escape closes the window. Press / to jump to the search.</p>`):sheet('Über die Auswahl',`
    <p>Die Route folgt dem historischen Schwerpunkt der Handlung. Lange Biografien und Rückblenden überschneiden sich. Unter dem Titel steht das Erscheinungsjahr der Produktion.</p>
    <p>Die <b>Weltreise</b> zeigt alle ${list.filter(f=>f.id>100).length} später ergänzten Titel. Ein Schwerpunkt liegt auf Afrika, Asien und Südamerika. Der Regionenfilter gilt für die gesamte Auswahl und orientiert sich an Handlungsorten und erzählten Perspektiven. Ein Titel kann zu mehreren Regionen gehören. Entstehungsland und Blickwinkel können voneinander abweichen.</p>
    <p>Die <b>Kurzroute</b> umfasst die 30 ursprünglichen Empfehlungen mit Stern. Die <b>Doppelabende</b> verbinden jeweils zwei Geschichten zum selben Ereignis oder zu einem gemeinsamen Thema.</p>
    <p>Die Auswahl besteht aus Spielfilmen und gespielten Serien. Die meisten Produktionen stammen aus der Zeit ab 2000. Bei Themen und Ländern, zu denen es wenig Neues gibt, sind ältere Klassiker dabei. Die beiden undatierten Geschichten aus Nunavut und Aotearoa haben einen ungefähren Platz im Zeitstrahl.</p>
    <p>Der <b>Zeitstrahl</b> bleibt beim Scrollen oben stehen. Jeder Strich ist ein Titel. Tippe oder ziehe darauf, um in eine andere Zeit zu springen. Die Skala ist gestaucht, damit die dicht besetzten Jahrzehnte lesbar bleiben.</p>
    <h3>Wie nah an der Geschichte?</h3>
    <p><b>Reale Ereignisse</b> bilden den Kern der Geschichte. Gespräche, Motive und einzelne Figuren können erfunden sein.</p>
    <p><b>Freie Handlung</b> bedeutet, dass eine erfundene Geschichte durch eine Epoche führt. <b>Stark stilisiert</b> kennzeichnet Sagen und besonders großzügige Interpretationen.</p>
    <p>Öffne einen Titel für die historische Einordnung, Quellen und den Bildnachweis. Die Hinweise können Wendungen vorwegnehmen. Einige Werke enthalten explizite Gewalt oder sexualisierte Gewalt.</p>
    <p>Die <b>Weltkarte</b> zeigt jeden Titel an einem wichtigen Schauplatz. Spielt eine Geschichte an mehreren Orten oder ist der Ort nur grob bekannt, steht der Punkt an einer typischen Stelle. Heutige Staatsgrenzen fehlen, weil sie für die meisten Epochen falsch wären. Die Umrisse stammen von Natural Earth.</p>
    <p>„Wo läuft das?“ öffnet die Suche von JustWatch. Dort stehen aktuelle Angebote zum Streamen, Leihen und Kaufen. Auf YouTube liegen manche älteren Filme, aber nicht jeder Upload ist rechtmäßig.</p>
    <p>Mit den Pfeiltasten wechselst du zwischen Titeln. Escape schließt das Fenster. Mit / springst du in die Suche.</p>`);
  $('credits').onclick=()=>sheet(t('Bildnachweise','Image credits'),`
    <p>${t('© Plakate, Cover und Werbemotive bei den jeweiligen Rechteinhabern. Die Links führen zu den Fundstellen. Die genannten Bildquellen sind nicht zwingend die Rechteinhaber.','© Posters, covers and promotional images belong to their respective rights holders. The links lead to where the images were found. The sources named are not necessarily the rights holders.')}</p>
    <p>${list.filter(f=>f.provider==='MoviePosterDB').length} ${t('kleine Vorschauen über','small previews via')} ${link('https://movieposterdb.com/it/embed/docs','MoviePosterDB')}. ${t('Die übrigen','The other')} ${list.filter(f=>f.provider!=='MoviePosterDB').length} ${local?t('Motive stammen von den unten verlinkten externen Seiten. Eine Freigabe zur Weiterveröffentlichung dieser Motive ist nicht nachgewiesen.','images come from the external sites linked below. Permission to republish these images has not been established.'):t('Titel erscheinen hier als gestaltete Titelkarte. Der Link führt zu einer Fundstelle des Plakats.','titles appear here as designed title cards. The link leads to a place where the poster can be found.')} ${t('Das Panorama wurde für dieses Projekt mit OpenAI erstellt.','The panorama was created for this project with OpenAI.')}</p>
    <table><thead><tr><th>${t('Titel','Title')}</th><th>${t('Bildquelle','Image source')}</th></tr></thead><tbody>${list.map(f=>'<tr><td>'+pad(f.pos)+' · '+esc(f.title)+'</td><td>'+link(f.credit,f.provider)+'</td></tr>').join('')}</tbody></table>`);
  $('manage').onclick=()=>{
    sheet(t('Fortschritt &amp; Einstellungen','Progress &amp; settings'),`
      <p>${ok?t('Dein Fortschritt bleibt in diesem Browser, soweit lokaler Speicher verfügbar ist.','Your progress stays in this browser as long as local storage is available.'):t('Speichern ist momentan nur für diese Sitzung möglich.','Saving is currently possible for this session only.')} ${t('Über eine Sicherung kannst du deine Liste auf einen anderen Rechner mitnehmen.','With a backup you can take your list to another computer.')}</p>
      <div class="actions"><button id="download" class="primary">${t('Sicherung speichern','Save backup')}</button><button id="upload" class="glass">${t('Sicherung einlesen','Load backup')}</button><input id="import" type="file" accept=".json,application/json" hidden></div>
      <p id="feedback" role="status">${t('Beim Einlesen werden beide Listen zusammengeführt.','Loading a backup merges both lists.')}</p>
      <h3>${t('Externe Bildquellen','External image sources')}</h3>
      <p>${t('Beim Laden der Plakate erhält der jeweilige Bildserver Verbindungsdaten wie deine IP-Adresse. Auf der Webseite laden sie erst, wenn du zustimmst. Ohne externe Bilder erscheinen gestaltete Titelkarten.','When posters load, the image server receives connection data such as your IP address. On the website they only load once you agree. Without external images you see designed title cards.')}</p>
      <label class="choice"><select aria-label="${t('Bildquellen','Image sources')}" id="images">${local?'<option value="all">'+t('Alle externen Motive','All external images')+'</option>':''}<option value="mpdb">${t('Nur MoviePosterDB','MoviePosterDB only')}</option><option value="none">${t('Nur lokale Titelkarten','Local title cards only')}</option></select></label>`);
    $('images').value=images;
    $('images').onchange=e=>{if(local)images=e.target.value;else agree(e.target.value==='mpdb');persist();render()};
    $('download').onclick=()=>{
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(progress(),null,2)],{type:'application/json'}));a.download='Filmzeitreise-Fortschritt.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
    };
    $('upload').onclick=()=>$('import').click();
    $('import').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      e.target.value='';
      try{
        if(file.size>100000)throw Error('Size');
        const p=parseProgress(list,JSON.parse(await file.text()));
        sync();seen=new Set([...seen,...p.seen]);saved=new Set([...saved,...p.saved]);persist();render();
        $('feedback').textContent=seen.size+t(' gesehen · ',' watched · ')+saved.size+t(' gemerkt',' saved');
      }catch{if($('feedback'))$('feedback').textContent=t('Diese Datei ist keine gültige Sicherung.','This file is not a valid backup.')}
    };
  };
  // Beim Sprachwechsel lädt die Seite neu. Filter und Stelle auf der Karte bleiben erhalten, die Suche ist sprachabhängig.
  const SWITCH='filmzeitreise.wechsel';
  Object.assign($('language'),t({href:'?lang=en',textContent:'EN',lang:'en',title:'English version'},{href:'?lang=de',textContent:'DE',lang:'de',title:'Deutsche Fassung'}));
  $('language').setAttribute('aria-label',$('language').textContent+' – '+$('language').title);
  $('language').onclick=()=>{
    try{sessionStorage.setItem(SWITCH,JSON.stringify({state:{...state,search:''},spot:spot?.id}))}catch{}
  };
  try{
    const kept=JSON.parse(sessionStorage.getItem(SWITCH));
    sessionStorage.removeItem(SWITCH);
    if(kept){state={...base,...kept.state};spot=byId(kept.spot)||null}
  }catch{}
  render();
  document.documentElement.classList.add('ready');
  if(lost)toast('Die englischen Texte konnten nicht geladen werden. Du siehst die deutsche Fassung.');
  // Direkt aufgerufener Titel: Beim Schließen bleibt die Seite offen.
  if(/^#film-/.test(location.hash)){try{history.replaceState({film:'direct'},'')}catch{}follow()}
}
