import {validateMenu,money,filterProducts} from './catalog.js';
import {productMessage,generalMessage,whatsappUrl} from './whatsapp.js';
const $=id=>document.getElementById(id);
const make=(tag,text='',klass='')=>{const e=document.createElement(tag);if(text)e.textContent=text;if(klass)e.className=klass;return e};
const path=new URL(location.href);
const isCafe=path.searchParams.get('demo')==='cafeteria';
if(history.state?.menuSheet)history.replaceState(null,'');
let menu,category,opener,historySheet=false,pendingClose=false,toastTimer;
const sheet=$('sheet'),content=$('sheet-content');
const status=text=>{$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600)};
async function copy(text,field){
  try{await navigator.clipboard.writeText(text);status('Copiado!');return true}catch{
    if(field){field.focus();field.select();status('Selecione e copie o texto.');return false}
    const area=make('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();
    const ok=document.execCommand('copy');area.remove();status(ok?'Copiado!':'Não foi possível copiar; use o endereço do navegador.');return ok
  }
}
function setTheme(t){
  for(const [k,v] of Object.entries(t)){if(k==='display')document.documentElement.style.setProperty('--display',v==='serif'?'Georgia,serif':v==='sans'?'Inter,system-ui,sans-serif':'Barlow,Impact,sans-serif');else document.documentElement.style.setProperty('--'+(k==='accentInk'?'accent-ink':k),k==='radius'?v+'px':v)}
  document.querySelector('meta[name=theme-color]').content=t.ink;
}
function photo(p,klass='product-photo',eager=false){
  const fallback=()=>make('div','Sem foto',klass+' missing');
  if(!p.image)return fallback();
  const img=make('img','',klass);img.src='./'+p.image;img.alt=p.alt;img.loading=eager?'eager':'lazy';img.decoding='async';img.addEventListener('error',()=>img.replaceWith(fallback()),{once:true});return img;
}
function render(){
  const q=$('search').value, c=menu.categories.find(c=>c.id===category);
  const products=filterProducts(menu,category,q);
  $('category-name').textContent=c?.name||'Todos os itens';$('count').textContent=products.length+' '+(products.length===1?'item':'itens');
  $('items').replaceChildren();$('empty').hidden=products.length!==0;
  [...$('categories').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
  for(const [i,p] of products.entries()){
    const card=make('article','','product'+(p.image?'':' text-only'));if(p.image)card.append(photo(p,'product-photo',i<3));
    const info=make('div','','product-info');
    if(p.featured)info.append(make('span','Destaque da casa','featured'));
    info.append(make('h3',p.name),make('p',p.description));
    const bottom=make('div','','product-bottom'), b=make('button',p.available?'Ver e pedir ↗':'Indisponível','product-button');
    b.type='button';b.disabled=!p.available;b.setAttribute('aria-label',p.available?'Ver e pedir '+p.name:p.name+' indisponível');
    b.addEventListener('click',()=>openProduct(p,b));bottom.append(make('span',money(p.price),'price'),b);info.append(bottom);card.append(info);$('items').append(card);
  }
}
function beginSheet(title,trigger){
  opener=trigger;content.replaceChildren();
  const close=make('button','×','close');close.setAttribute('aria-label','Fechar ficha');close.addEventListener('click',dismissSheet);content.append(close);
  const h=make('h2',title);h.id='sheet-title';content.append(h);
  history.pushState({menuSheet:true},'');historySheet=true;sheet.showModal();close.focus();
}
function actionBlock(messageProvider){
  const wrap=make('div','','summary'), b=menu.business;
  if(menu.settings.demo){
    wrap.append(make('p','Modo demonstração. Nenhuma mensagem será enviada.'));
    const field=make('textarea');field.readOnly=true;field.setAttribute('aria-label','Mensagem de demonstração');
    const refresh=()=>{field.value=messageProvider()};refresh();
    const copyBtn=make('button','Copiar mensagem de teste','primary');copyBtn.addEventListener('click',async()=>{const ok=await copy(field.value,field);copyBtn.textContent=ok?'Mensagem copiada!':'Selecione e copie o texto';setTimeout(()=>copyBtn.textContent='Copiar mensagem de teste',2200)});wrap.append(field,copyBtn);content.append(wrap);return refresh;
  }
  const btn=make('button','Consultar pelo WhatsApp ↗','primary');btn.addEventListener('click',()=>{try{const url=whatsappUrl(b,menu.settings,messageProvider());if(url)window.open(url,'_blank','noopener,noreferrer')}catch(e){status(e.message)}});
  wrap.append(make('p','O estabelecimento confirmará disponibilidade e condições do pedido.'),btn);content.append(wrap);return ()=>{};
}
function openProduct(p,trigger){
  beginSheet(p.name,trigger);
  if(p.image)content.append(photo(p,'sheet-image',true));
  content.append(make('p',p.description));
  if(p.ingredients?.length)content.append(make('p','Ingredientes: '+p.ingredients.join(', ')+'.'));
  let variantSelect;
  if(p.variants?.length){const label=make('label','Variação');variantSelect=make('select');p.variants.forEach((v,i)=>{const o=make('option',v.name+(v.extra?' + '+money(v.extra):''));o.value=i;variantSelect.append(o)});label.append(variantSelect);content.append(label)}
  const qLabel=make('label','Quantidade'),q=make('select');for(let i=1;i<=20;i++){const o=make('option',String(i));o.value=i;q.append(o)}qLabel.append(q);content.append(qLabel);
  const total=make('p','','price');content.append(total);
  const variant=()=>variantSelect?p.variants[Number(variantSelect.value)]:null;
  const refresh=actionBlock(()=>productMessage(menu.business,p,Number(q.value),variant()));
  const update=()=>{total.textContent='Valor informado: '+money((p.price+(variant()?.extra??0))*Number(q.value));refresh()};
  q.addEventListener('change',update);variantSelect?.addEventListener('change',update);update();
}
function openContact(trigger){beginSheet('Atendimento',trigger);content.append(make('p',menu.business.service||'Consulte o estabelecimento.'));if(menu.business.hours)content.append(make('p',menu.business.hours));actionBlock(()=>generalMessage(menu.business))}
function dismissSheet(){if(pendingClose)return;if(historySheet){pendingClose=true;history.back()}else sheet.close()}
sheet.addEventListener('close',()=>{pendingClose=false;opener?.focus({preventScroll:true})});
sheet.addEventListener('cancel',e=>{e.preventDefault();dismissSheet()});
window.addEventListener('popstate',()=>{if(sheet.open){historySheet=false;pendingClose=false;sheet.close()}});
sheet.addEventListener('click',e=>{if(e.target===sheet)dismissSheet()});
async function init(){
  const res=await fetch('./src/data/'+(isCafe?'demo-cafeteria':'mesa-da-rua')+'.json');if(!res.ok)throw Error('Catálogo indisponível.');
  menu=validateMenu(await res.json());setTheme(menu.theme);
  const b=menu.business;document.title=b.name+' · Cardápio';$('brand-name').textContent=b.name;$('business-type').textContent=b.type||'';$('tagline').textContent=b.tagline||'';$('hours').textContent=b.hours||'';$('footer-brand').textContent=b.name;$('credit').textContent=b.credit||'';$('demo-strip').hidden=!menu.settings.demo;
  category=menu.categories.some(c=>c.id===menu.settings.initialCategory)?menu.settings.initialCategory:'all';
  const cats=[{id:'all',name:'Tudo'},...[...menu.categories].sort((a,b)=>a.order-b.order)];
  for(const c of cats){const btn=make('button',c.name);btn.dataset.category=c.id;btn.addEventListener('click',()=>{category=c.id;render();btn.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})});$('categories').append(btn)}
  $('search').parentElement.hidden=!menu.settings.search;
  $('search').addEventListener('input',()=>{if($('search').value)category='all';render()});
  $('clear-search').addEventListener('click',()=>{$('search').value='';render();$('search').focus()});
  $('contact').addEventListener('click',()=>openContact($('contact')));
  $('share').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,url:location.href});return}catch(e){if(e.name==='AbortError')return}}copy(location.href)});
  if(menu.settings.demo&&menu.settings.showOtherDemo){const l=$('other-demo');l.hidden=false;l.href=isCafe?'./':'?demo=cafeteria';l.textContent=isCafe?'Ver Mesa da Rua ↗':'Ver catálogo de cafeteria ↗'}
  render();
}
init().catch(e=>{$('category-name').textContent='Não foi possível carregar';$('items').textContent='Tente recarregar a página. '+e.message;console.error(e)});
