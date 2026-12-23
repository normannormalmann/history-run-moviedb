'use strict';
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const data=(name,mime)=>'data:'+mime+';base64,'+fs.readFileSync(path.join(__dirname,name)).toString('base64');
const css=read('stil.css').replace('panorama.webp',data('panorama.webp','image/webp'));
const code=['katalog.js','englisch.js','karte.js','app.js'].map(name=>read(name).replace(/<\/script/gi,'<\\/script')).join('\n');
const html=read('index.html').replaceAll('blende.svg',data('blende.svg','image/svg+xml'))
  .replace(/ *<link rel="preload".*\n/,'')
  .replace(/href="(impressum|datenschutz)\.html"/g,'href="https://normannormalmann.github.io/history-run-moviedb/$1.html"')
  .replace('<link rel="stylesheet" href="stil.css">',()=>'<style>'+css+'</style>')
  .replace('<script defer src="katalog.js"></script>','')
  .replace('<script defer src="englisch.js"></script>','')
  .replace('<script defer src="karte.js"></script>','')
  .replace(/<script defer src="app\.js".*?<\/script>/,'')
  .replace('</body>',()=>'<script>'+code+'</script></body>');
if(/<script[^>]+src=|panorama\.webp"/.test(html))throw Error('Es sind noch Verweise auf lokale Dateien übrig.');
const dir=path.join(__dirname,'dist');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'Filmzeitreise.html'),html);
console.log('dist/Filmzeitreise.html');
