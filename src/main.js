import {validateMenu,money,filterProducts} from './catalog.js?v=2';
import {whatsappUrl} from './whatsapp.js';
import {blankChoice,boxSlots,boxCount,groupValid,unitPrice,validateChoice,choiceLines,loadCart,cartTotal,modalities,getFee,orderMessage,today} from './order.js?v=2';
const $=id=>document.getElementById(id);
const el=(tag,text='',klass='')=>{const e=document.createElement(tag);if(text)e.textContent=text;if(klass)e.className=klass;return e};
const btn=(text,klass,fn,label)=>{const b=el('button',text,klass);b.type='button';if(fn)b.addEventListener('click',fn);if(label)b.setAttribute('aria-label',label);return b};
const url=new URL(location.href), dessert=['cafeteria','doceria','fatia-e-afeto'].includes(url.searchParams.get('demo'));
const sheet=$('sheet'), body=$('sheet-body'), foot=$('sheet-footer');
let menu,category='all',cart=[],storageKey,opener,view='',toastTimer,editing=null,activeProduct,choice,wizardStep=0,returnToCart=false;
const initialTable=(url.searchParams.get('mesa')??'').replace(/[^a-zA-Z0-9-]/g,'').slice(0,12);
let info={mode:initialTable?'table':'pickup',name:'',table:initialTable,address:'',district:'',reference:''};
function toast(text){$('toast').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2500)}
function photo(src,alt,klass,eager=false){
 const missing=()=>el('div','Foto indisponível',klass+' missing');
 if(!src)return missing();const i=el('img','',klass);i.src='./'+src;i.alt=alt??'';i.loading=eager?'eager':'lazy';i.decoding='async';i.addEventListener('error',()=>i.replaceWith(missing()),{once:true});return i;
}
function applyTheme(t){document.documentElement.dataset.brand=t.brand;document.body.classList.add(t.brand);for(const [k,v] of Object.entries(t)){if(['brand','logo'].includes(k))continue;const name=k.replace(/[A-Z]/g,x=>'-'+x.toLowerCase());document.documentElement.style.setProperty('--'+name,k==='display'?(v==='serif'?'Georgia,serif':v==='condensed'?'Barlow,Impact,sans-serif':'Inter,sans-serif'):k==='radius'?v+'px':v)}
 document.querySelector('meta[name=theme-color]').content=t.ink;
}
const pById=id=>menu.products.find(p=>p.id===id);
function readStorage(){try{return localStorage.getItem(storageKey)}catch{return null}}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{/* private mode/iframe restrictions: session remains usable */}}
function priceLabel(p){return (p.kind==='cake'||p.box?'A partir de ':'')+money(p.price)}
function setCategory(id,scroll=false){category=id;for(const b of $('categories').children)b.setAttribute('aria-pressed',String(b.dataset.category===id));renderProducts();if(scroll)$('catalog').scrollIntoView({block:'start'});}
function renderProducts(){
 const q=$('search').value, products=filterProducts(menu,category,q);
 const cat=menu.categories.find(c=>c.id===category);
 $('category-name').textContent=q?'Resultados da busca':cat?.name??'Todos os sabores';$('count').textContent=products.length+' '+(products.length===1?'produto':'produtos');
 $('featured-section').hidden=!!q||category!=='all';$('empty').hidden=products.length!==0;
 const cards=products.map(p=>{
  const article=el('article','',p.available?'product':'product unavailable');
  article.append(photo(p.image,p.alt,'product-photo'));
  const detail=el('div','','product-detail');if(p.madeToOrder)detail.append(el('span','Por encomenda · data a confirmar','chip'));else if(p.kind==='box')detail.append(el('span','Monte a tua','chip'));
  detail.append(el('h3',p.name),el('p',p.description,'description'));const bottom=el('div','','product-bottom');bottom.append(el('span',priceLabel(p),'price'));
  const action=btn(p.available?(p.kind==='cake'||p.kind==='box'?'Montar +':'Escolher +'):'Indisponível','product-button',()=>openProduct(p,action),p.available?'Escolher '+p.name:p.name+' indisponível');action.disabled=!p.available;bottom.append(action);detail.append(bottom);article.append(detail);return article
 });$('items').replaceChildren(...cards);
}
function initCatalog(){
 const options=[{id:'all',name:'Tudo'},...menu.categories.slice().sort((a,b)=>a.order-b.order)];for(const c of options){const b=btn(c.name,'category',()=>setCategory(c.id));b.dataset.category=c.id;$('categories').append(b)}
 $('search').addEventListener('input',()=>{if(category!=='all')setCategory('all');else renderProducts()});
 $('clear-search').addEventListener('click',()=>{$('search').value='';setCategory('all');$('search').focus()});
 $('see-all').addEventListener('click',()=>setCategory('all',true));$('featured-title').textContent=dessert?'Queridinhos':'Sugestões da chapa';
 const featured=menu.products.filter(p=>p.featured&&p.available).map(p=>{const b=btn('','featured-card',()=>openProduct(p,b),p.name+', '+priceLabel(p));b.append(photo(p.image,p.alt,'featured-photo'));const caption=el('div','','featured-copy');caption.append(el('strong',p.name),el('small',p.kind==='box'?'Personalizável':p.madeToOrder?'Sob encomenda':p.kind==='burger'?'Personalizável':'Sugestão da casa'),el('span',priceLabel(p),'price'));b.append(caption);return b});$('featured').replaceChildren(...featured);$('featured-section').hidden=!featured.length;setCategory(menu.settings.initialCategory??'all')
}
function openPanel(title,kicker,trigger){
 if(!sheet.open){opener=trigger??opener??document.activeElement;sheet.showModal();$('sheet-close').focus({preventScroll:true})}
 $('sheet-title').textContent=title;$('sheet-kicker').textContent=kicker;body.replaceChildren();foot.replaceChildren();body.scrollTop=0;
}
function closePanel(){if(sheet.open)sheet.close()}
$('sheet-close').addEventListener('click',closePanel);
sheet.addEventListener('close',()=>{view='';editing=null;if(opener?.isConnected)opener.focus({preventScroll:true});else (matchMedia('(min-width:1000px)').matches?$('aside-open'):$('cart-open')).focus({preventScroll:true});opener=null;});
sheet.addEventListener('click',e=>{if(e.target===sheet)closePanel()});
function field(label,value,callback,attrs={}){
 const outer=el('label',label,'field');const ctl=el(attrs.multiline?'textarea':'input');if(!attrs.multiline)ctl.type=attrs.type??'text';ctl.value=value??'';for(const [k,v] of Object.entries(attrs)){if(!['multiline','type'].includes(k)){if(typeof v==='boolean')ctl[k]=v;else ctl.setAttribute(k,v)}}ctl.addEventListener('input',()=>callback(ctl.value));outer.append(ctl);return outer;
}
function makeStepper(value,minus,plus,{label,min=0,max=20}={}){
 const s=el('div','','stepper');const m=btn('−','',minus,'Diminuir '+label),o=el('output',String(value)),p=btn('+','',plus,'Aumentar '+label);m.disabled=value<=min;p.disabled=value>=max;s.append(m,o,p);return s;
}
function updateStepper(s,value,min,max){s.querySelector('output').textContent=value;s.firstElementChild.disabled=value<=min;s.lastElementChild.disabled=value>=max}
function optionsGroup(g){
 const fs=el('fieldset','','option-group');fs.append(el('legend',g.name),el('p',g.min===1&&g.max===1?'Escolhe uma opção · inclusa, salvo valor indicado':g.min===0?'Opcional · até '+g.max+' opções':'Escolhe '+g.min+' a '+g.max+' opções','group-hint'));
 for(const o of g.options){
  const l=el('label','','option'),r=el('input');r.type=g.max===1&&g.min===1?'radio':'checkbox';r.name='group-'+g.id;r.value=o.id;r.checked=choice.groups[g.id]?.includes(o.id)??false;r.dataset.group=g.id;
  r.addEventListener('change',()=>{
   if(r.type==='radio')choice.groups[g.id]=[o.id];else{const set=new Set(choice.groups[g.id]);r.checked?set.add(o.id):set.delete(o.id);if(set.size<=g.max)choice.groups[g.id]=[...set];else r.checked=false}
   refreshProduct();
  });l.append(r,el('span',o.name),el('strong',o.extra?'+'+money(o.extra):g.id==='remover'?'':'Incluso'));fs.append(l);
 }return fs;
}
function boxControls(p){
 const wrap=el('div','','controls'), fs=el('fieldset','','option-group');fs.append(el('legend','Escolhe o tamanho da caixa'),el('p','O valor dos sabores especiais aparece por unidade.','group-hint'));
 for(const s of p.box.sizes){const l=el('label','','option'),i=el('input');i.type='radio';i.name='box-size';i.checked=choice.size===s.id;i.value=s.id;i.addEventListener('change',()=>{choice.size=s.id;if(boxCount(choice)>s.slots){for(const f of [...p.box.flavors].reverse()){const excess=Math.max(0,boxCount(choice)-s.slots);choice.flavors[f.id]=Math.max(0,(choice.flavors[f.id]??0)-excess)}toast('Quantidades ajustadas ao tamanho da caixa.')}refreshProduct()});l.append(i,el('span',s.name),el('strong',money(p.price+s.extra)));fs.append(l)}
 const preview=el('div','','box-preview');preview.id='box-preview';preview.append(el('strong','','box-progress'),el('div','','box-grid'));preview.firstElementChild.setAttribute('aria-live','polite');wrap.append(fs,preview);
 const flavors=el('div');flavors.append(el('h3','Distribui os sabores'));for(const f of p.box.flavors){const row=el('div','','flavor-row');const txt=el('div');txt.append(el('strong',f.name),el('small',f.extra?'+'+money(f.extra)+' por doce':'Incluso'));const s=makeStepper(choice.flavors[f.id]??0,()=>{choice.flavors[f.id]=Math.max(0,(choice.flavors[f.id]??0)-1);refreshProduct()},()=>{if(boxCount(choice)<boxSlots(p,choice)){choice.flavors[f.id]=(choice.flavors[f.id]??0)+1;refreshProduct()}},{label:f.name,max:boxSlots(p,choice)});s.dataset.flavor=f.id;row.append(txt,s);flavors.append(row)}wrap.append(flavors,field('Mensagem para presente (opcional)',choice.gift,v=>{choice.gift=v;refreshProduct()},{multiline:true,maxlength:400,placeholder:'Um abraço em forma de doce…'}));return wrap
}
function refreshBox(p){
 const slots=boxSlots(p,choice),count=boxCount(choice),preview=$('box-preview');if(!preview)return;
 preview.querySelector('.box-progress').textContent=count+' de '+slots+' doces · '+(slots-count)+' '+(slots-count===1?'espaço restante':'espaços restantes');
 const pieces=[];for(const f of p.box.flavors)for(let i=0;i<(choice.flavors[f.id]??0);i++){const piece=el('span',f.name.charAt(0),'sweet-slot filled');piece.style.setProperty('--flavor',f.color);piece.title=f.name;piece.setAttribute('aria-label',f.name);pieces.push(piece)}while(pieces.length<slots){const e=el('span','+','sweet-slot');e.setAttribute('aria-label','Espaço vazio');pieces.push(e)}preview.querySelector('.box-grid').replaceChildren(...pieces);
 for(const s of body.querySelectorAll('[data-flavor]')){const n=choice.flavors[s.dataset.flavor]??0;updateStepper(s,n,0,count===slots?n:slots)}
}
function updateSummary(target,p){if(!target)return;const lines=choiceLines(p,choice);const list=el('ul');for(const l of lines)list.append(el('li',l));target.replaceChildren(el('strong','Tua seleção'),...(lines.length?[list]:[el('p','Escolhe as opções acima.')]))}
function renderBurgerPreview(p){
 const area=$('burger-preview');if(!area)return;
 const base=p.groups.find(g=>g.id==='carne')?.options.find(o=>choice.groups.carne?.includes(o.id));
 const extras=p.groups.find(g=>g.id==='extras')?.options.filter(o=>choice.groups.extras?.includes(o.id))??[];
 const removals=p.groups.find(g=>g.id==='remover')?.options.filter(o=>choice.groups.remover?.includes(o.id))??[];
 const stack=el('div','','burger-layers');stack.append(el('span','Pão','bun top-bun'));
 const patties=base?.layers??1;for(let i=0;i<patties;i++)stack.append(el('span',p.id==='veggie'?'Burger vegetal':('Carne '+(i+1)),'patty'));
 for(const o of extras)stack.append(el('span',o.name,'topping'));stack.append(el('span','Pão','bun bottom-bun'));
 const labels=el('div','','stack');removals.forEach(o=>labels.append(el('span',o.name)));
 area.replaceChildren(el('strong','Montagem escolhida'),stack,labels,el('small','Esquema das carnes e extras selecionados. Foto ilustrativa acima.','tiny'));
}
const cakeSteps=p=>p.groups.length+1;
function canAdvance(p){return wizardStep<p.groups.length?groupValid(p.groups[wizardStep],choice):validateChoice(p,choice)}
function refreshProduct(){
 const p=activeProduct;if(!p)return;
 for(const g of p.groups??[]){let ids=choice.groups[g.id]??[];for(const r of body.querySelectorAll('[data-group="'+g.id+'"]')){r.checked=ids.includes(r.value);r.disabled=r.type==='checkbox'&&!r.checked&&ids.length>=g.max}}
 if(p.box){refreshBox(p);const progress=$('box-footer-progress');if(progress)progress.textContent=boxCount(choice)+'/'+boxSlots(p,choice)+' doces · '+(boxSlots(p,choice)-boxCount(choice))+' faltam'}if(p.kind==='burger')renderBurgerPreview(p);
 const qty=$('item-qty');if(qty)updateStepper(qty,choice.quantity,1,20);
 updateSummary($('choice-summary'),p);
 const primary=$('add-item');if(primary){const onward=p.kind==='cake'&&wizardStep<p.groups.length;primary.firstElementChild.textContent=onward?'Continuar':editing?'Salvar alterações':'Adicionar ao pedido';primary.lastElementChild.textContent=money(unitPrice(p,choice)*choice.quantity);primary.disabled=onward?!canAdvance(p):!validateChoice(p,choice)}
}
function showProduct(){
 const p=activeProduct;view='product';openPanel(p.name,p.madeToOrder?'Encomenda · valor estimado':editing?'Editar item':p.kind==='box'?'Monte tua caixa':p.kind==='combo'?'Monte teu combo':p.kind==='burger'?'Monte teu burger':'Personalizar item');const intro=el('div','','detail-top');intro.append(photo(p.image,p.alt,'detail-photo',true));const txt=el('div');txt.append(el('p',p.description));if(p.ingredients?.length)txt.append(el('p','Ingredientes: '+p.ingredients.join(', '),'details-text'));if(p.allergens)txt.append(el('p',p.allergens,'details-text'));intro.append(txt);body.append(intro);
 if(p.kind==='cake'){
  const steps=cakeSteps(p);const prog=el('div','','wizard-progress');prog.setAttribute('aria-label','Etapa '+(wizardStep+1)+' de '+steps);for(let j=0;j<steps;j++)prog.append(el('span','',j<=wizardStep?'done':''));body.append(el('p','Etapa '+(wizardStep+1)+' de '+steps,'eyebrow'),prog);
  if(wizardStep<p.groups.length)body.append(optionsGroup(p.groups[wizardStep]));else body.append(el('p','A data é pretendida; a doceria deve verificar disponibilidade. Preço estimado sujeito a confirmação.','notice'),field('Data pretendida',choice.date,v=>{choice.date=v;refreshProduct()},{type:'date',min:today(),required:true}),field('Observações (opcional)',choice.notes,v=>{choice.notes=v;refreshProduct()},{multiline:true,maxlength:400,placeholder:'Tema, cores ou outras informações…'}));
 }else{
  if(p.kind==='burger'){const b=el('div','','burger-preview');b.id='burger-preview';body.append(b)}
  if(p.box)body.append(boxControls(p));else for(const g of p.groups??[])body.append(optionsGroup(g));
  body.append(field('Observações do item (opcional)',choice.notes,v=>{choice.notes=v;refreshProduct()},{multiline:true,maxlength:400,placeholder:'Algum pedido especial?'}));
 }
 if(p.kind!=='cake'||wizardStep===p.groups.length){const row=el('div','','qty-row'),s=makeStepper(choice.quantity,()=>{if(choice.quantity>1)choice.quantity--;refreshProduct()},()=>{if(choice.quantity<20)choice.quantity++;refreshProduct()},{label:'quantidade do item',min:1,max:20});s.id='item-qty';row.append(el('strong','Quantidade'),s);body.append(row)}
 const summary=el('div','','choice-summary');summary.id='choice-summary';body.append(summary);
 const bar=el('div','','footer-actions');if(p.kind==='cake'&&wizardStep>0)bar.append(btn('Voltar','secondary',()=>{wizardStep--;showProduct()}));const action=btn('','primary',()=>{
  if(p.kind==='cake'&&wizardStep<p.groups.length){if(canAdvance(p)){wizardStep++;showProduct();$('sheet-title').tabIndex=-1;$('sheet-title').focus({preventScroll:true})}return}
  if(!validateChoice(p,choice))return;const record={id:editing??(globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36)),productId:p.id,choice:structuredClone(choice)};
  const wasEditing=!!editing, back=returnToCart;if(wasEditing)cart=cart.map(r=>r.id===editing?record:r);else{if(cart.length>=100){toast('Limite de itens do pedido atingido.');return}cart.push(record)}
  editing=null;persist();renderCart();if(back){showCart()}else closePanel();toast(wasEditing?'Item atualizado':'Adicionado ao teu pedido!');$('cart-open').classList.remove('pulse');requestAnimationFrame(()=>$('cart-open').classList.add('pulse'));
 });action.id='add-item';action.append(el('span'),el('strong'));action.setAttribute('aria-live','polite');bar.append(action);if(p.box){const progress=el('p','','tiny');progress.id='box-footer-progress';progress.setAttribute('aria-live','polite');foot.append(progress)}foot.append(bar);if(p.madeToOrder)foot.append(el('p','Encomenda sujeita a confirmação da data e do valor.','tiny'));refreshProduct()
}
function openProduct(p,trigger,record=null,fromCart=false){
 if(!p.available)return;activeProduct=p;editing=record?.id??null;choice=record?structuredClone(record.choice):blankChoice(p);wizardStep=0;returnToCart=fromCart;if(!sheet.open)opener=trigger;showProduct();if(trigger&&!opener)opener=trigger;
}
function totals({mode=info.mode,detail=false}={}){
 const subtotal=cartTotal(menu,cart),fee=getFee(menu,mode),t=el('div','','totals');const row=(a,b,k='')=>{const r=el('div','',k);r.append(el('span',a),el('strong',b));return r};
 t.append(row('Subtotal',money(subtotal)));if(detail&&mode==='delivery')t.append(row('Entrega',fee==null?'A combinar':money(fee)));t.append(row(detail&&mode==='delivery'&&fee==null?'Total dos itens':'Total estimado',money(subtotal+(detail?(fee??0):0)),'total-line'));return t;
}
function cartRows(context){
 if(!cart.length)return [el('p','Teu pedido está vazio. Escolhe algo do cardápio.','cart-empty')];
 return cart.map(x=>{const p=pById(x.productId),c=x.choice,r=el('article','','cart-row'),head=el('div','','row-head');head.append(el('h3',c.quantity+'× '+p.name),el('strong',money(unitPrice(p,c)*c.quantity)));r.append(head);if(p.madeToOrder)r.append(el('small','Encomenda · data a confirmar'));for(const l of choiceLines(p,c))r.append(el('small',l));
 const controls=el('div','','row-controls');const step=makeStepper(c.quantity,()=>changeQuantity(x.id,-1,context),()=>changeQuantity(x.id,1,context),{label:p.name,min:1,max:20});controls.append(step,btn('Editar','text-button',e=>openProduct(p,e.currentTarget,x,context==='dialog'),'Editar '+p.name),btn('Remover','text-button',()=>removeItem(x.id,context),'Remover '+p.name));r.append(controls);return r});
}
function changeQuantity(id,delta,context){const x=cart.find(x=>x.id===id);if(!x)return;const label=document.activeElement?.getAttribute('aria-label');x.choice.quantity=Math.max(1,Math.min(20,x.choice.quantity+delta));persist();renderCart();if(context==='dialog')showCart(true);const scope=context==='dialog'?body:$('cart-aside-items');[...scope.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')===label&&!b.disabled)?.focus({preventScroll:true})}
function removeItem(id,context){cart=cart.filter(x=>x.id!==id);persist();renderCart();if(context==='dialog'){showCart(true);$('sheet-close').focus({preventScroll:true})}else $('aside-open').focus({preventScroll:true});toast('Item removido')}
function renderCart(){
 const q=cart.reduce((s,x)=>s+x.choice.quantity,0);$('cart-count').textContent=q;$('cart-total').textContent=money(cartTotal(menu,cart));$('cart-open').setAttribute('aria-label','Meu pedido: '+q+' itens, '+money(cartTotal(menu,cart)));$('cart-aside-items').replaceChildren(...cartRows('aside'));$('aside-summary').replaceChildren(...(cart.length?[totals()]:[]));$('aside-open').disabled=!cart.length;
}
function showCart(keepScroll=false){const scroll=keepScroll?body.scrollTop:0;view='cart';openPanel('Teu pedido','Revisa os itens');body.append(...cartRows('dialog'));if(cart.length){body.append(totals());foot.append(btn('Continuar para atendimento →','primary',showCheckout));foot.append(el('p','Nenhum pedido é enviado nesta etapa.','tiny'))}else foot.append(btn('Voltar ao cardápio','primary',closePanel));body.scrollTop=scroll}
function modeFields(focus=false){
 const section=$('mode-fields');section.replaceChildren();
 if(info.mode==='table')section.append(field('Número da mesa (opcional)',info.table,v=>info.table=v,{maxlength:12,placeholder:'Ex.: 05'}));
 if(info.mode==='delivery')section.append(field('Endereço e número',info.address,v=>info.address=v,{required:true,maxlength:180,autocomplete:'street-address'}),field('Bairro',info.district,v=>info.district=v,{required:true,maxlength:100}),field('Complemento / referência (opcional)',info.reference,v=>info.reference=v,{maxlength:160}),el('p',getFee(menu,info.mode)==null?'Taxa de entrega a combinar com a casa.':('Taxa de entrega: '+money(getFee(menu,info.mode))),'notice'));
 $('checkout-total').replaceChildren(totals({detail:true}));
}
function showCheckout(){view='checkout';openPanel('Como quer receber?','Modalidade de atendimento');const form=el('form','','checkout-fields');form.id='checkout-form';const modes=el('fieldset','','option-group mode-list');modes.append(el('legend','Escolhe uma modalidade'));
 for(const mode of menu.settings.modes){const label=el('label','','option'),input=el('input');input.type='radio';input.name='mode';input.value=mode;input.checked=info.mode===mode;input.onchange=()=>{info.mode=mode;modeFields()};label.append(input,el('span',modalities[mode]));modes.append(label)}form.append(modes,field('Teu nome (opcional)',info.name,v=>info.name=v,{maxlength:100,autocomplete:'given-name'}));const mf=el('div','','checkout-fields');mf.id='mode-fields';const t=el('div');t.id='checkout-total';form.append(mf,t);form.onsubmit=e=>{e.preventDefault();showReview()};body.append(form);modeFields();
 const bar=el('div','','footer-actions');bar.append(btn('Voltar','secondary',()=>showCart()),btn('Revisar mensagem →','primary',()=>{for(const i of form.querySelectorAll('input[required]'))i.value=i.value.trim();if(form.reportValidity()){info.address=info.address.trim();info.district=info.district.trim();showReview()}}));foot.append(bar,el('p','A casa confirma disponibilidade, valores e data de encomenda na conversa.','tiny'))
}
async function copyText(text,field,button){
 try{await navigator.clipboard.writeText(text);button.textContent='Mensagem copiada!'}catch{field.focus();field.select();button.textContent='Texto selecionado · copie manualmente'}
}
function showReview(){
 if(info.mode==='delivery'&&(!info.address.trim()||!info.district.trim())){showCheckout();$('checkout-form').reportValidity();return}
 view='review';openPanel('Revisa a mensagem','Última etapa · '+(menu.settings.demo?'demonstração':'consulta ao estabelecimento'));const message=orderMessage(menu,cart,info);body.append(el('p',menu.settings.demo?'Este é um projeto conceito. A mensagem abaixo é apenas um teste; nenhum pedido real será enviado.':'Confira os itens antes de abrir o WhatsApp. O pedido só é confirmado pelo estabelecimento.','notice'));const box=el('textarea','','review-message');box.readOnly=true;box.value=message;box.setAttribute('aria-label','Mensagem de revisão do pedido');body.append(box,totals({detail:true}));
 const copy=btn('Copiar mensagem de '+(menu.settings.demo?'teste':'pedido'),'primary',()=>copyText(message,box,copy));foot.append(copy);const wa=whatsappUrl(menu.business,menu.settings,message);if(wa){const a=el('a','Abrir WhatsApp ↗','primary');a.href=wa;a.target='_blank';a.rel='noopener';foot.append(a)}foot.append(btn('Voltar e editar','secondary',showCheckout));
}
function share(){
 const shareUrl=new URL(location.href);shareUrl.hash='';if(navigator.share){navigator.share({title:menu.business.name,url:shareUrl.href}).catch(()=>{});return}
 navigator.clipboard?.writeText(shareUrl.href).then(()=>toast('Link copiado!')).catch(()=>toast('Copie o endereço na barra do navegador.'))??toast('Copie o endereço na barra do navegador.');
}
function contact(){openPanel('Atendimento',menu.business.name,$('contact'));body.append(el('p',menu.business.hours),el('p',menu.business.service,'notice'));if(menu.settings.demo)body.append(el('p','Projeto conceito. Atendimento e horários são ilustrativos; não há estabelecimento ou pedido real.'));const wa=whatsappUrl(menu.business,menu.settings,'Olá, gostaria de informações sobre o cardápio.');if(wa){const a=el('a','Falar pelo WhatsApp','primary');a.href=wa;a.target='_blank';a.rel='noopener';foot.append(a)}foot.append(btn('Fechar','secondary',closePanel));view='contact'}
async function init(){
 try{
  const response=await fetch('./src/data/'+(dessert?'demo-cafeteria':'mesa-da-rua')+'.json?v=2');if(!response.ok)throw Error('Catálogo indisponível');menu=validateMenu(await response.json());applyTheme(menu.theme);document.title=menu.business.name+' · '+menu.business.type;
  $('brand-logo').src='./'+menu.theme.logo;$('brand-name').textContent=menu.business.name;$('business-type').textContent=menu.business.type;$('hours').textContent=menu.business.hours;$('hero-kicker').textContent=menu.business.type;$('hero-title').textContent=menu.business.headline;$('tagline').textContent=menu.business.subtitle;$('hero-stamp').textContent=dessert?'Feito à mão':'Direto da chapa';$('hero-visual').append(photo(menu.business.hero,menu.business.name+' · foto ilustrativa','hero-photo',true));$('hero-action').textContent=menu.business.heroAction;$('hero-action').onclick=e=>openProduct(pById(menu.business.heroProduct),e.currentTarget);if(!menu.settings.search) $('search').closest('.search').hidden=true;
  $('demo-strip').hidden=!menu.settings.demo;$('hero').hidden=false;$('shop').hidden=false;$('mobile-cart').hidden=false;$('footer-brand').textContent=menu.business.name;$('credit').textContent=menu.business.credit;$('other-demo').hidden=!menu.settings.showOtherDemo||window.parent!==window;$('banca-return').hidden=window.parent!==window;$('other-demo').textContent=dessert?'Conhecer Chapa de Bairro ↗':'Conhecer Fatia & Afeto ↗';$('other-demo').href=dessert?'./':'?demo=doceria';
  $('contact').onclick=contact;$('share').onclick=share;$('cart-open').onclick=()=>showCart();$('aside-open').onclick=()=>showCart();
  if(!menu.settings.modes.includes(info.mode))info.mode=menu.settings.modes[0];
  storageKey='banca-menu-v2:'+menu.business.slug;cart=loadCart(menu,readStorage());initCatalog();renderCart();if(window.parent!==window)window.parent.postMessage({type:'banca-cardapio-ready',slug:menu.business.slug},'*');
 }catch(e){$('load-error').hidden=false;$('load-error').replaceChildren(el('p','Não foi possível carregar o cardápio. Confira tua conexão e tente novamente.'),btn('Tentar novamente','secondary',()=>location.reload()));console.error(e)}
}
init();
