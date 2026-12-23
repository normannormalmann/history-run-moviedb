'use strict';
// Schreibt den Katalog in README.md und README.en.md sowie die Tabelle in BILDNACHWEISE.md neu.
const fs=require('node:fs');
const path=require('node:path');
require('./katalog.js');
require('./englisch.js');
const {CHAPTERS,english}=require('./app.js');
const START='<!-- KATALOG:START -->',END='<!-- KATALOG:ENDE -->',COLS=5;
const DE={file:'README.md',head:'Katalog',titles:'Titel',series:'Serie',alt:'Plakat zu ',
  note:'Gezeigt werden nur die Vorschauen von MoviePosterDB. Ein Klick auf ein Plakat führt zur Bildquelle. ★ kennzeichnet die Kurzroute.'};
const EN={file:'README.en.md',head:'Catalogue',titles:'titles',series:'Series',alt:'Poster for ',
  note:'Only the previews from MoviePosterDB are shown. Click a poster to open the image source. ★ marks the short route.'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const image=(f,w)=>f.provider==='MoviePosterDB'?`<a href="${esc(f.credit)}"><img src="${esc(f.poster)}" width="140" alt="${esc(w.alt+f.title)}"></a><br>`:'';
const cell=(f,w)=>`<td align="center" valign="top" width="20%">${image(f,w)}<b>${esc(f.title)}</b>${f.short?' ★':''}<br><sub>${esc(f.period)}<br>${f.format==='f'?'Film':w.series} · ${f.year}</sub></td>`;
function readme(w){
  const sections=CHAPTERS.map(([title,span],i)=>{
    const films=globalThis.FILME.filter(f=>f.chapter===i+1),rows=[];
    for(let n=0;n<films.length;n+=COLS)rows.push('<tr>\n'+films.slice(n,n+COLS).map(f=>cell(f,w)).join('\n')+'\n</tr>');
    return `### ${title}\n\n${span} · ${films.length} ${w.titles}\n\n<table>\n${rows.join('\n')}\n</table>`;
  });
  const block=`${START}\n## ${w.head}\n\n${w.note}\n\n${sections.join('\n\n')}\n${END}`;
  const file=path.join(__dirname,w.file);
  const text=fs.readFileSync(file,'utf8');
  const a=text.indexOf(START),b=text.indexOf(END);
  if((a<0)!==(b<0)||b<a)throw Error(w.file+': Die Markierungen KATALOG:START und KATALOG:ENDE sind unvollständig oder vertauscht. Es wurde nichts geändert.');
  return [file,a<0?text.trimEnd()+'\n\n'+block+'\n':text.slice(0,a)+block+text.slice(b+END.length)];
}
const proof=path.join(__dirname,'BILDNACHWEISE.md');
const old=fs.readFileSync(proof,'utf8').replace(/\r\n/g,'\n');
const table=old.search(/^\| 1 \|/m);
if(table<0)throw Error('BILDNACHWEISE.md: Die Tabellenzeile „| 1 |“ fehlt. Es wurde nichts geändert.');
const row=(f,i)=>`| ${i+1} | ${f.title.replace(/\|/g,'\\|')} | ${f.year} | [${f.provider}](${f.credit.replace(/\(/g,'%28').replace(/\)/g,'%29')}) |`;
const files=[readme(DE),[proof,old.slice(0,table)+globalThis.FILME.map(row).join('\n')+'\n']];
english();
files.push(readme(EN));
// Erst schreiben, wenn alle Dateien fertig berechnet sind.
for(const [file,text] of files)fs.writeFileSync(file,text);
console.log(files.map(([file])=>path.basename(file)).join(', ')+': '+globalThis.FILME.length+' Titel');
