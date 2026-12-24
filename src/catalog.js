export const money = cents => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
export const normalize = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
export function filterProducts(menu,category,query=''){
  const q=normalize(query);
  return menu.products.filter(p=>(category==='all'||p.categoryId===category)&&normalize(p.name+' '+p.description+' '+(p.ingredients??[]).join(' ')).includes(q));
}
const id=/^[a-z0-9][a-z0-9-]*$/;
const asset=/^images\/[a-z0-9][a-z0-9-]*\.(webp|avif|jpg|png)$/;
const color=/^#[0-9a-f]{6}$/i;
export function validateMenu(m){
  const check=(v,msg)=>{if(!v)throw Error(msg)};
  check(m&&m.business&&m.theme&&m.settings,'Configuração incompleta');
  check(typeof m.business.name==='string'&&id.test(m.business.slug),'Marca inválida');
  check(typeof m.settings.demo==='boolean'&&typeof m.settings.search==='boolean','Configuração inválida');
  for(const k of ['ink','paper','surface','accent','accentInk','muted','line'])check(color.test(m.theme[k]),'Cor inválida: '+k);
  check(['condensed','serif','sans'].includes(m.theme.display),'Fonte inválida');
  check(Number.isInteger(m.theme.radius)&&m.theme.radius>=0&&m.theme.radius<=32,'Raio inválido');
  check(!m.business.whatsapp||/^\d{10,15}$/.test(m.business.whatsapp),'WhatsApp inválido');
  if(!m.settings.demo)check(/^\d{10,15}$/.test(m.business.whatsapp??''),'Configure um WhatsApp autorizado');
  check(Array.isArray(m.categories)&&m.categories.length>0&&Array.isArray(m.products),'Catálogo inválido');
  const cats=new Set(),products=new Set();
  for(const c of m.categories){check(id.test(c.id)&&c.id!=='all'&&!cats.has(c.id)&&typeof c.name==='string'&&Number.isInteger(c.order),'Categoria inválida: '+c.id);cats.add(c.id);}
  for(const p of m.products){
    check(id.test(p.id)&&!products.has(p.id)&&cats.has(p.categoryId),'ID ou categoria inválida: '+p.id);products.add(p.id);
    check(typeof p.name==='string'&&typeof p.description==='string'&&Number.isSafeInteger(p.price)&&p.price>=0&&typeof p.available==='boolean','Produto inválido: '+p.id);
    check(!p.image||(asset.test(p.image)&&typeof p.alt==='string'&&p.alt.length>0),'Mídia inválida: '+p.id);
    check(!p.ingredients||Array.isArray(p.ingredients)&&p.ingredients.every(x=>typeof x==='string'),'Ingredientes inválidos');
    if(p.variants){check(Array.isArray(p.variants)&&p.variants.length&&p.variants.every(v=>typeof v.name==='string'&&Number.isSafeInteger(v.extra)&&v.extra>=0),'Variações inválidas');}
  }
  if(m.theme.brand){check(['street','atelier'].includes(m.theme.brand),'Estilo de marca inválido');check(/^images\/[a-z0-9-]+\.svg$/.test(m.theme.logo),'Logo inválido');check(color.test(m.theme.heroBg)&&color.test(m.theme.heroText),'Cores de capa inválidas')}
  if(m.settings.modes){check(Array.isArray(m.settings.modes)&&m.settings.modes.length>0&&m.settings.modes.every(x=>['table','pickup','delivery'].includes(x)), 'Modalidades inválidas');check(m.settings.deliveryFee===null||Number.isSafeInteger(m.settings.deliveryFee)&&m.settings.deliveryFee>=0,'Taxa inválida')}
  if(m.business.heroProduct)check(m.products.some(p=>p.id===m.business.heroProduct&&p.available)&&asset.test(m.business.hero),'Capa inválida');
  const validOpts=opts=>Array.isArray(opts)&&opts.length>0&&new Set(opts.map(o=>o.id)).size===opts.length&&opts.every(o=>id.test(o.id)&&typeof o.name==='string'&&Number.isSafeInteger(o.extra)&&o.extra>=0);
  for(const p of m.products){
    if(p.kind)check(['burger','combo','box','cake'].includes(p.kind),'Tipo inválido');
    if(p.groups){check(Array.isArray(p.groups)&&new Set(p.groups.map(g=>g.id)).size===p.groups.length,'Grupos duplicados');for(const g of p.groups)check(id.test(g.id)&&typeof g.name==='string'&&validOpts(g.options)&&Number.isInteger(g.min)&&Number.isInteger(g.max)&&g.min>=0&&g.max>=g.min&&g.max<=g.options.length,'Opções inválidas '+p.id+'/'+g.id)}
    if(p.kind==='box'){check(p.box&&validOpts(p.box.sizes)&&validOpts(p.box.flavors),'Caixa inválida '+p.id);check(p.box.sizes.every(o=>Number.isInteger(o.slots)&&o.slots>=1&&o.slots<=60)&&p.box.flavors.every(o=>color.test(o.color)),'Capacidade ou sabor inválido')}
  }
  return m;
}
