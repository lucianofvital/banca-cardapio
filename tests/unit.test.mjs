import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {validateMenu,money,filterProducts} from '../src/catalog.js';import {productMessage,whatsappUrl} from '../src/whatsapp.js';
const m=JSON.parse(await readFile('src/data/mesa-da-rua.json','utf8'));
test('catálogos válidos e centavos',async()=>{assert.equal(validateMenu(m).products.length,12);assert.equal(validateMenu(JSON.parse(await readFile('src/data/demo-cafeteria.json','utf8'))).products.length,6);assert.match(money(2490),/24,90/)});
test('busca tolera acentos e filtra categoria',()=>{assert.equal(filterProducts(m,'all','aneis')[0].id,'cebolas');assert.equal(filterProducts(m,'burgers').length,4);assert.equal(filterProducts(m,'burgers','suco').length,0)});
test('rejeita preço inválido e mídia remota',()=>{const c=structuredClone(m);c.products[0].price=2.3;assert.throws(()=>validateMenu(c));c.products[0].price=2490;c.products[0].image='https://invalid.example/a.jpg';assert.throws(()=>validateMenu(c))});
test('mensagem com variação, quantidade e demo isolada',()=>{const p=m.products[0],msg=productMessage(m.business,p,2,p.variants[1]);assert.match(msg,/2× Smash da Casa/);assert.match(msg,/57,80/);assert.equal(whatsappUrl(m.business,m.settings,msg),null);const b={...m.business,whatsapp:'5581999999999'};assert.equal(new URL(whatsappUrl(b,{demo:false},msg)).searchParams.get('text'),msg);assert.throws(()=>whatsappUrl(m.business,{demo:false},msg));assert.throws(()=>productMessage(m.business,m.products.at(-1)))});
test('todos os ativos do catálogo estão presentes',async()=>{
 for(const p of m.products){const b=await readFile(p.image);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
});
