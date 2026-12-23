'use strict';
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
  "ca": "Kanada",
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
  [123,150,"Ein Jahrhundert in Oklahoma","Lily Gladstone spielt eine Frau der Osage und ein Jahrhundert später eine Tante im Gebiet der Seneca-Cayuga. Achte darauf, wessen Suche nach der Wahrheit die Handlung vorantreibt."]
];
// Feste IDs, damit neu eingefügte Titel aus demselben Zeitraum ergänzt werden können.
const NAP = [40,41,42,43,44,45,46,47,48,49,50,111,112,113];
const LENSES = {r:'Reale Ereignisse',z:'Freie Handlung',m:'Stark stilisiert'};
const fmt = f => f.format === 'f' ? 'Spielfilm' : 'Serie / Mehrteiler';
const pad = n => String(n).padStart(2,'0');
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
const keywords = f => normalize([f.title,f.also||'',f.period,f.place,f.by,f.about,f.history,...f.regions.map(r=>REGIONS[r]),regionMatch(f,'as')?'Asien':'',fmt(f),CHAPTERS[f.chapter-1][0]].join(' '));
function selectCatalog(list, options, seen, saved) {
  const words = normalize(options.search).split(' ').filter(Boolean);
  return list.filter(f =>
    (!options.chapter || f.chapter===options.chapter) &&
    (options.route==='all' || (options.route==='world' && f.id>100 && f.id<=150) || (options.route==='short' && f.short) || (options.route==='nap' && NAP.includes(f.id))) &&
    regionMatch(f,options.region) &&
    (!options.type || options.type===f.format) && (!options.lens || options.lens===f.lens) &&
    (!options.unseen || !seen.has(f.id)) &&
    (!options.shelf || (options.shelf==='seen' ? seen : saved).has(f.id)) &&
    words.every(w => f.keywords.includes(w)));
}
function parseProgress(list,raw) {
  const ids = new Set(list.map(f=>f.id));
  const take = a => new Set(a.map(x=>typeof x==='string' && /^film-\d+$/.test(x) ? +x.slice(5) : x).filter(x=>ids.has(x)));
  if(Array.isArray(raw)) return {seen:take(raw), saved:new Set()};
  if(!raw || !Array.isArray(raw.seen) || !Array.isArray(raw.saved)) throw Error('Format');
  return {seen:take(raw.seen), saved:take(raw.saved)};
}
if (typeof module !== 'undefined' && module.exports)
  module.exports = {PAIRS,REGIONS,CHAPTERS,LENSES,keywords,selectCatalog,parseProgress};
if (typeof document !== 'undefined') init();

function init(){
  const list=globalThis.FILME.map((f,index)=>({...f,pos:index+1,keywords:keywords(f)})), $=id=>document.getElementById(id);
  const storeKey='filmzeitreise.1', legacy='zeitreise-spielfilme-100-v1';
  const base={chapter:0,route:'all',region:'',shelf:'',type:'',lens:'',search:'',unseen:false};
  let state={...base},seen=new Set(),saved=new Set(),view='grid',images='all',ok=true;
  let active=null,visible=[],timer,lastScroll=0,detailList=[],focusTarget=null;
  const byId=id=>list.find(x=>x.id===id);
  $('region').append(...Object.entries(REGIONS).map(([key,title])=>new Option(title,key)));
  try {
    const raw=JSON.parse(localStorage.getItem(storeKey)||localStorage.getItem(legacy)||'[]');
    ({seen,saved}=parseProgress(list,raw));
    if(raw.view==='rows')view='rows';
    if(['none','mpdb'].includes(raw.images))images=raw.images;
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
  const pressed=(e,n)=>e.setAttribute('aria-pressed',String(n));
  const progress=()=>({version:1,seen:[...seen],saved:[...saved],view,images});
  function persist(){
    try{localStorage.setItem(storeKey,JSON.stringify(progress()));ok=true}
    catch{ok=false;toast('Nur in dieser Sitzung gespeichert. Export über die Einstellungen möglich.')}
  }
  function toast(msg){
    $('toast').textContent=msg;$('toast').hidden=false;clearTimeout(timer);
    timer=setTimeout(()=>$('toast').hidden=true,3200);
  }
  function art(f,detail=false){
    const show=images==='all'||(images==='mpdb'&&f.provider==='MoviePosterDB');
    return '<span class="poster'+(detail?' contain':'')+'" style="--crop:'+(34+f.id*17%63)+'%">'+
      '<span class="fallback" aria-hidden="true"><small>'+pad(f.pos)+' / '+list.length+'</small><i></i><strong>'+esc(f.title)+'</strong><small>'+f.year+'</small></span>'+
      (show?'<img loading="'+(detail?'eager':'lazy')+'" decoding="async" src="'+esc(f.poster)+'" alt="'+esc('Plakat oder Cover zu '+f.title)+'">':'')+
      (detail?'':'<span class="vignette"></span><span class="tagNo">'+pad(f.pos)+'</span>'+(f.short?'<span class="spark" title="Kurzroute">'+icon('spark')+'</span>':''))+'</span>';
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
      <button class="tile" data-action="detail" aria-label="${esc(f.title)} öffnen">${art(f)}
      <span class="caption"><span class="year">${esc(f.period)}</span><span class="cardTitle" role="heading" aria-level="3">${esc(f.title)}</span>
      <span class="small">${f.format==='f'?'Film':'Serie'} · ${f.year} · ${esc(f.place)}</span>
      <span class="description">${esc(f.about)}</span></span></button>
      <button class="bookmark" data-action="save" aria-pressed="${saved.has(f.id)}" aria-label="${esc(f.title)} merken" title="Merkliste">${icon('save')}</button>
      <button class="watch" data-action="seen" aria-pressed="${seen.has(f.id)}" aria-label="${esc(f.title)} als gesehen markieren" title="Gesehen">${icon('check')}</button>
      ${link(f.credit,'Bild · '+f.provider,'origin')}</article>`;
  }
  function count(){
    $('total').textContent=seen.size;$('marked').textContent=saved.size;
    $('arc').style.strokeDasharray=(100*seen.size/list.length)+' 100';
    $('startText').textContent=seen.size===list.length?'Alle gesehen':seen.size?'Weitersehen':'Reise beginnen';
    pressed($('shelf'),state.shelf==='saved');pressed($('seenList'),state.shelf==='seen');
    $('seenList').setAttribute('aria-label',seen.size+' von '+list.length+' gesehen. Gesehene Titel öffnen');
  }
  function render(){
    visible=selectCatalog(list,state,seen,saved);
    count();
    $('query').value=state.search;$('unseen').checked=state.unseen;
    for(const k of ['route','lens','type','region'])$(k).value=state[k];
    pressed($('grid'),view==='grid');pressed($('rows'),view==='rows');
    $('results').className=view;
    $('eras').querySelectorAll('button').forEach((el,i)=>pressed(el,i===state.chapter));
    const label=state.shelf==='seen'?'Gesehen':state.shelf==='saved'?'Merkliste':state.route==='world'?'Weltreise':state.route==='short'?'Kurzroute':state.route==='nap'?'Napoleon bis 1848':'Chronologisch';
    $('result').textContent=label+(state.region?' · '+REGIONS[state.region]:'')+' · '+visible.length+' Titel';
    $('reset').hidden=Object.keys(base).every(k=>state[k]===base[k]);
    $('empty').hidden=visible.length!==0;
    $('emptyHeading').textContent=state.shelf==='saved'&&!saved.size?'Deine Merkliste ist leer':'Keine Treffer';
    $('emptyText').textContent=state.shelf==='saved'&&!saved.size?'Mit dem Lesezeichen am Plakat merkst du dir einen Titel.':'Probiere eine andere Epoche oder setze die Filter zurück.';
    $('results').innerHTML=CHAPTERS.map(([title,span],idx)=>{
      const films=visible.filter(f=>f.chapter===idx+1);
      return films.length?`<section class="chapter"><div class="chapterHead"><span class="eraNo">${pad(idx+1)}</span><h2>${title}</h2><span class="period">${span}</span></div><div class="tiles">${films.map(card).join('')}</div></section>`:'';
    }).join('');
    $('results').querySelectorAll('img').forEach(img=>{if(img.complete)ready(img)});
    if(view==='grid')alignButtons();
  }
  function alignButtons(){
    if(view!=='grid')return;
    document.querySelectorAll('.card .watch').forEach(x=>x.style.top=(x.parentNode.querySelector('.poster').offsetHeight-43)+'px');
  }
  window.addEventListener('resize',alignButtons);
  function reset(overrides={},jump=false){
    state={...base,...overrides};render();
    $('eras').scrollLeft=0;
    if(jump)$('programm').scrollIntoView();
  }
  $('eras').innerHTML=['Alle Epochen',...CHAPTERS.map(a=>a[0])].map((s,i)=>'<button data-ch="'+i+'">'+s+'<small>'+list.filter(x=>!i||x.chapter===i).length+'</small></button>').join('');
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
  for(const k of ['grid','rows'])$(k).onclick=()=>{view=k;persist();render()};
  $('reset').onclick=$('all').onclick=()=>reset({},true);
  $('shelf').onclick=()=>reset({shelf:state.shelf==='saved'?'':'saved'},true);
  $('seenList').onclick=()=>reset({shelf:state.shelf==='seen'?'':'seen'},true);
  $('world').onclick=()=>reset({route:'world'},true);
  $('start').onclick=()=>{
    reset({shelf:seen.size===list.length?'seen':''});
    const next=list.find(x=>!seen.has(x.id));
    if(!next){$('programm').scrollIntoView();return}
    const node=$('f'+next.id);node.scrollIntoView({block:'center'});
    node.querySelector('.tile').focus({preventScroll:true});
  };
  function toggle(f,action){
    const bucket=action==='save'?saved:seen;
    if(bucket.has(f.id))bucket.delete(f.id);else bucket.add(f.id);
    persist();count();
    const card=$('f'+f.id);
    if(card)pressed(card.querySelector('[data-action="'+action+'"]'),bucket.has(f.id));
    if(!active && (state.shelf||state.unseen))render();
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
    return `<aside class="counter"><div class="eyebrow">Perspektivwechsel</div>
      <h3>${esc(theme)}</h3><p>${esc(question)}</p>
      <button id="companion" data-to="${other.id}">${esc(other.title)} ${icon('forward')}</button>
      <button id="pairIndex">Alle Doppelabende</button></aside>`;
  }
  function detail(f){
    active=f;
    const pos=detailList.indexOf(f);
    open(`<div class="detail">
      <div class="detailArt">${art(f,true)}<div class="credit">${link(f.credit,'Bild · '+f.provider)}<br>© Plakat oder Cover beim jeweiligen Rechteinhaber.</div></div>
      <div class="detailText"><div class="eyebrow">${pad(f.pos)} · ${esc(f.period)}</div>
      <h2 id="modalHeading">${esc(f.title)}</h2>
      <div class="small">${f.also?'<i>'+esc(f.also)+'</i><br>':''}${esc(f.place)} · ${fmt(f)}${f.short?' · Kurzroute':''}<br>${esc(f.by)}</div>
      <p>${esc(f.about)}</p>
      <div class="actions">
        <button class="glass ${saved.has(f.id)?'saved':''}" id="saveOne" aria-pressed="${saved.has(f.id)}">${icon('save')}${saved.has(f.id)?'Gemerkt':'Merken'}</button>
        <button class="glass" id="seeOne" aria-pressed="${seen.has(f.id)}">${icon('check')}${seen.has(f.id)?'Gesehen':'Als gesehen markieren'}</button>
      </div>
      <div class="note"><strong>${LENSES[f.lens]}</strong><p>${esc(f.history)}</p></div>
      <div class="links">${f.sources.map((s,i)=>link(s,(i+1)+' · '+new URL(s).hostname.replace(/^www\./,''))).join('')}</div>${pairLink(f)}</div></div>
      <div class="pager"><button id="prev" ${pos<1?'disabled':''}>${icon('back')}Zurück</button><span class="small">${pos+1} / ${detailList.length}</span><button id="next" ${pos===detailList.length-1?'disabled':''}>Weiter ${icon('forward')}</button></div>`);
    if($('companion')){
      $('companion').onclick=e=>{
        const target=byId(+e.currentTarget.dataset.to);
        if(!detailList.includes(target))detailList=[f,target];
        detail(target);
        $('close').focus({preventScroll:true});
      };
      $('pairIndex').onclick=()=>showPairs(f.id);
    }
    $('prev').onclick=()=>detail(detailList[pos-1]);$('next').onclick=()=>detail(detailList[pos+1]);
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
  $('modal').onclick=e=>{if(e.target===$('modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
  $('modal').onclose=()=>{
    const old=focusTarget?.closest('.card')?.id,action=focusTarget?.dataset.action;
    if(state.shelf||state.unseen)render();active=null;
    const focus=(old&&$(old)?.querySelector('[data-action="'+action+'"]'))||focusTarget;
    if(focus?.isConnected)focus.focus({preventScroll:true});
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
    sheet('Doppelabende',`<p>16 Perspektivwechsel für deine Filmzeitreise. Öffne einen der beiden Titel. Am Ende seiner Einordnung kannst du direkt zum anderen wechseln.</p>
      <div class="pairs">${PAIRS.map(([a,b,theme,question],i)=>`
        <section class="pair">
          <div class="eyebrow">Doppelabend ${pad(i+1)}</div><h3>${esc(theme)}</h3>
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
  $('info').onclick=()=>sheet('Über die Auswahl',`
    <p>Die Route folgt dem historischen Schwerpunkt der Handlung. Lange Biografien und Rückblenden überschneiden sich. Unter dem Titel steht das Erscheinungsjahr der Produktion.</p>
    <p>Die <b>Weltreise</b> zeigt die 50 neu hinzugekommenen Titel. Der Regionenfilter gilt für die gesamte Auswahl und orientiert sich an Handlungsorten und erzählten Perspektiven. Ein Titel kann zu mehreren Regionen gehören. Entstehungsland und Blickwinkel können voneinander abweichen.</p>
    <p>Die <b>Kurzroute</b> umfasst die 30 ursprünglichen Empfehlungen mit Stern. Die <b>Doppelabende</b> verbinden jeweils zwei Geschichten zum selben Ereignis oder zu einem gemeinsamen Thema.</p>
    <p>Die Auswahl besteht aus Spielfilmen und gespielten Serien. Zwei Klassiker ergänzen die Produktionen ab 2000, nämlich „Der mit dem Wolf tanzt“ (1990) und „1492 – Die Eroberung des Paradieses“ (1992). Die beiden undatierten Geschichten aus Nunavut und Aotearoa haben einen ungefähren Platz im Zeitstrahl.</p>
    <h3>Wie nah an der Geschichte?</h3>
    <p><b>Reale Ereignisse</b> bilden den Kern der Geschichte. Gespräche, Motive und einzelne Figuren können erfunden sein.</p>
    <p><b>Freie Handlung</b> bedeutet, dass eine erfundene Geschichte durch eine Epoche führt. <b>Stark stilisiert</b> kennzeichnet Sagen und besonders großzügige Interpretationen.</p>
    <p>Öffne einen Titel für die historische Einordnung, Quellen und den Bildnachweis. Die Hinweise können Wendungen vorwegnehmen. Einige Werke enthalten explizite Gewalt oder sexualisierte Gewalt.</p>
    <p>Mit den Pfeiltasten wechselst du zwischen Titeln. Escape schließt das Fenster. Mit / springst du in die Suche.</p>`);
  $('credits').onclick=()=>sheet('Bildnachweise',`
    <p>© Plakate, Cover und Werbemotive bei den jeweiligen Rechteinhabern. Die Links führen zu den Fundstellen. Die genannten Bildquellen sind nicht zwingend die Rechteinhaber.</p>
    <p>74 kleine Vorschauen über ${link('https://movieposterdb.com/it/embed/docs','MoviePosterDB')}. Die übrigen 76 Motive stammen von den unten verlinkten externen Seiten. Eine Freigabe zur Weiterveröffentlichung dieser Motive ist nicht nachgewiesen. Das Panorama wurde für dieses Projekt mit OpenAI erstellt.</p>
    <table><thead><tr><th>Titel</th><th>Bildquelle</th></tr></thead><tbody>${list.map(f=>'<tr><td>'+pad(f.pos)+' · '+esc(f.title)+'</td><td>'+link(f.credit,f.provider)+'</td></tr>').join('')}</tbody></table>`);
  $('manage').onclick=()=>{
    sheet('Fortschritt &amp; Einstellungen',`
      <p>${ok?'Dein Fortschritt bleibt in diesem Browser, soweit lokaler Speicher verfügbar ist.':'Speichern ist momentan nur für diese Sitzung möglich.'} Über eine Sicherung kannst du deine Liste auf einen anderen Rechner mitnehmen.</p>
      <div class="actions"><button id="download" class="primary">Sicherung speichern</button><button id="upload" class="glass">Sicherung einlesen</button><input id="import" type="file" accept=".json,application/json" hidden></div>
      <p id="feedback" role="status">Beim Einlesen werden beide Listen zusammengeführt.</p>
      <h3>Externe Bildquellen</h3>
      <p>Beim Laden der Plakate erhält der jeweilige Bildserver Verbindungsdaten wie deine IP-Adresse. Ohne externe Bilder erscheinen gestaltete Titelkarten.</p>
      <label class="choice"><select aria-label="Bildquellen" id="images"><option value="all">Alle externen Motive</option><option value="mpdb">Nur MoviePosterDB</option><option value="none">Nur lokale Titelkarten</option></select></label>`);
    $('images').value=images;
    $('images').onchange=e=>{images=e.target.value;persist();render()};
    $('download').onclick=()=>{
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(progress(),null,2)],{type:'application/json'}));a.download='Filmzeitreise-Fortschritt.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
    };
    $('upload').onclick=()=>$('import').click();
    $('import').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      try{
        if(file.size>100000)throw Error('Size');
        const p=parseProgress(list,JSON.parse(await file.text()));
        seen=new Set([...seen,...p.seen]);saved=new Set([...saved,...p.saved]);persist();render();
        $('feedback').textContent=seen.size+' gesehen · '+saved.size+' gemerkt';
      }catch{if($('feedback'))$('feedback').textContent='Diese Datei ist keine gültige Sicherung.'}
    };
  };
  render();
}
