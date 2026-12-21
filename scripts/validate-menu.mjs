import {readFile,readdir} from 'node:fs/promises';import {validateMenu} from '../src/catalog.js';
for(const f of await readdir('src/data'))if(f.endsWith('.json')){const m=validateMenu(JSON.parse(await readFile('src/data/'+f,'utf8')));console.log(f+': '+m.products.length+' itens válidos')}
