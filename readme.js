'use strict';
// Schreibt den Katalog in README.md und die Tabelle in BILDNACHWEISE.md neu.
const fs=require('node:fs');
const path=require('node:path');
require('./katalog.js');
const {CHAPTERS}=require('./app.js');
const START='<!-- KATALOG:START -->',END='<!-- KATALOG:ENDE -->',COLS=5;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const image=f=>f.provider==='MoviePosterDB'?`<a href="${esc(f.credit)}"><img src="${esc(f.poster)}" width="140" alt="${esc('Plakat zu '+f.title)}"></a><br>`:'';
const cell=f=>`<td align="center" valign="top" width="20%">${image(f)}<b>${esc(f.title)}</b>${f.short?' ★':''}<br><sub>${esc(f.period)}<br>${f.format==='f'?'Film':'Serie'} · ${f.year}</sub></td>`;
const sections=CHAPTERS.map(([title,span],i)=>{
  const films=globalThis.FILME.filter(f=>f.chapter===i+1),rows=[];
  for(let n=0;n<films.length;n+=COLS)rows.push('<tr>\n'+films.slice(n,n+COLS).map(cell).join('\n')+'\n</tr>');
  return `### ${title}\n\n${span} · ${films.length} Titel\n\n<table>\n${rows.join('\n')}\n</table>`;
});
const block=`${START}\n## Katalog\n\nGezeigt werden nur die Vorschauen von MoviePosterDB. Ein Klick auf ein Plakat führt zur Bildquelle. ★ kennzeichnet die Kurzroute.\n\n${sections.join('\n\n')}\n${END}`;
const file=path.join(__dirname,'README.md');
const text=fs.readFileSync(file,'utf8');
const a=text.indexOf(START),b=text.indexOf(END);
if((a<0)!==(b<0)||b<a)throw Error('README.md: Die Markierungen KATALOG:START und KATALOG:ENDE sind unvollständig oder vertauscht. Es wurde nichts geändert.');
const proof=path.join(__dirname,'BILDNACHWEISE.md');
const old=fs.readFileSync(proof,'utf8').replace(/\r\n/g,'\n');
const table=old.search(/^\| 1 \|/m);
if(table<0)throw Error('BILDNACHWEISE.md: Die Tabellenzeile „| 1 |“ fehlt. Es wurde nichts geändert.');
fs.writeFileSync(file,a<0?text.trimEnd()+'\n\n'+block+'\n':text.slice(0,a)+block+text.slice(b+END.length));

const head=old.slice(0,table);
const row=(f,i)=>`| ${i+1} | ${f.title.replace(/\|/g,'\\|')} | ${f.year} | [${f.provider}](${f.credit.replace(/\(/g,'%28').replace(/\)/g,'%29')}) |`;
fs.writeFileSync(proof,head+globalThis.FILME.map(row).join('\n')+'\n');
console.log('README.md und BILDNACHWEISE.md: '+globalThis.FILME.length+' Titel');
