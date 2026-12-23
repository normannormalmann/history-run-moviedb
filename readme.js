'use strict';
// Schreibt die Katalogübersicht zwischen die beiden Marken in README.md.
const fs=require('node:fs');
const path=require('node:path');
require('./katalog.js');
const {CHAPTERS}=require('./app.js');
const START='<!-- KATALOG:START -->',END='<!-- KATALOG:ENDE -->',COLS=5;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const cell=f=>`<td align="center" valign="top" width="20%"><a href="${esc(f.credit)}"><img src="${esc(f.poster)}" width="140" alt="${esc('Plakat zu '+f.title)}"></a><br><b>${esc(f.title)}</b>${f.short?' ★':''}<br><sub>${esc(f.period)}<br>${f.format==='f'?'Film':'Serie'} · ${f.year}</sub></td>`;
const sections=CHAPTERS.map(([title,span],i)=>{
  const films=globalThis.FILME.filter(f=>f.chapter===i+1),rows=[];
  for(let n=0;n<films.length;n+=COLS)rows.push('<tr>\n'+films.slice(n,n+COLS).map(cell).join('\n')+'\n</tr>');
  return `### ${title}\n\n${span} · ${films.length} Titel\n\n<table>\n${rows.join('\n')}\n</table>`;
});
const block=`${START}\n## Katalog\n\nEin Klick auf ein Plakat führt zur Bildquelle. ★ kennzeichnet die Kurzroute.\n\n${sections.join('\n\n')}\n${END}`;
const file=path.join(__dirname,'README.md');
const text=fs.readFileSync(file,'utf8');
const a=text.indexOf(START),b=text.indexOf(END);
fs.writeFileSync(file,a<0?text.trimEnd()+'\n\n'+block+'\n':text.slice(0,a)+block+text.slice(b+END.length));
console.log('README.md: '+globalThis.FILME.length+' Titel');
