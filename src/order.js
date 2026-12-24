// Regras puras. Preços sempre em centavos; nenhum pedido é enviado daqui.
import {money} from './catalog.js';
export const today = () => {const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
export function blankChoice(p){
  const c={groups:{},size:p.box?.sizes[0].id??'',flavors:{},gift:'',date:'',notes:'',quantity:1};
  for(const g of p.groups??[])c.groups[g.id]=p.kind!=='cake'&&g.min===1&&g.max===1?[g.options[0].id]:[];
  return c;
}
export function boxSlots(p,c){return p.box?.sizes.find(x=>x.id===c.size)?.slots??0}
export function boxCount(c){return Object.values(c.flavors??{}).reduce((s,n)=>s+n,0)}
export function groupValid(g,c){
  const ids=c.groups?.[g.id];return Array.isArray(ids)&&ids.length>=g.min&&ids.length<=g.max&&new Set(ids).size===ids.length&&ids.every(id=>g.options.some(o=>o.id===id));
}
export function unitPrice(p,c){
  let sum=p.price;
  for(const g of p.groups??[])for(const o of g.options)if(c.groups?.[g.id]?.includes(o.id))sum+=o.extra;
  if(p.box){sum+=p.box.sizes.find(x=>x.id===c.size)?.extra??0;for(const f of p.box.flavors)sum+=f.extra*(c.flavors?.[f.id]??0)}
  return sum;
}
export function validateChoice(p,c){
  if(!p?.available||!c||!Number.isInteger(c.quantity)||c.quantity<1||c.quantity>20)return false;
  if(!(p.groups??[]).every(g=>groupValid(g,c)))return false;
  if(!['notes','gift','date'].every(k=>typeof c[k]==='string'&&c[k].length<=(k==='date'?10:400)))return false;
  if(p.box){
    if(!p.box.sizes.some(x=>x.id===c.size)||!c.flavors||Object.entries(c.flavors).some(([id,n])=>!p.box.flavors.some(f=>f.id===id)||!Number.isInteger(n)||n<0||n>boxSlots(p,c))||boxCount(c)!==boxSlots(p,c))return false;
  }
  if(p.kind==='cake'){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(c.date)||c.date<today())return false;
    const d=new Date(c.date+'T12:00:00Z');if(Number.isNaN(+d)||d.toISOString().slice(0,10)!==c.date)return false;
  }
  return true;
}
export function choiceLines(p,c){
 const lines=[];
 for(const g of p.groups??[]){const selected=g.options.filter(o=>c.groups?.[g.id]?.includes(o.id));if(selected.length)lines.push(g.name+': '+selected.map(o=>o.name+(o.extra?' (+'+money(o.extra)+')':'')).join(', '))}
 if(p.box){const size=p.box.sizes.find(x=>x.id===c.size);if(size)lines.push('Caixa: '+size.name);for(const f of p.box.flavors){let n=c.flavors?.[f.id]??0;if(n)lines.push(n+'× '+f.name+(f.extra?' (+'+money(f.extra)+'/un.)':''))}if(c.gift.trim())lines.push('Mensagem: '+c.gift.trim())}
 if(p.kind==='cake'&&c.date)lines.push('Data pretendida: '+c.date.split('-').reverse().join('/')+' (a confirmar)');
 if(c.notes.trim())lines.push('Observações: '+c.notes.trim());
 return lines;
}
export function loadCart(menu,raw){
 try{const list=JSON.parse(raw??'[]');if(!Array.isArray(list))return [];const seen=new Set();return list.filter(x=>{let p=menu.products.find(p=>p.id===x?.productId);if(!x||typeof x.id!=='string'||seen.has(x.id)||!validateChoice(p,x.choice))return false;seen.add(x.id);return true}).slice(0,100)}catch{return []}
}
export function cartTotal(menu,cart){return cart.reduce((sum,x)=>sum+unitPrice(menu.products.find(p=>p.id===x.productId),x.choice)*x.choice.quantity,0)}
export const modalities={table:'Consumo no local',pickup:'Retirada no balcão',delivery:'Delivery'};
export function getFee(menu,mode){return mode==='delivery'?menu.settings.deliveryFee:null}
export function orderMessage(menu,cart,info){
 const fee=getFee(menu,info.mode),subtotal=cartTotal(menu,cart);
 const lines=[menu.settings.demo?'DEMONSTRAÇÃO — sem pedido real':'Olá, '+menu.business.name+'! Gostaria de consultar este pedido.', '',menu.business.name,'Modalidade: '+modalities[info.mode]];
 if(info.name?.trim())lines.push('Nome: '+info.name.trim());
 if(info.mode==='table')lines.push('Mesa: '+(info.table?.trim()||'a informar'));
 if(info.mode==='delivery'){lines.push('Endereço: '+info.address.trim(),'Bairro: '+info.district.trim());if(info.reference?.trim())lines.push('Referência: '+info.reference.trim())}
 lines.push('','ITENS');
 for(const x of cart){const p=menu.products.find(p=>p.id===x.productId);const c=x.choice;lines.push(c.quantity+'× '+p.name+' — '+money(unitPrice(p,c)*c.quantity)+(p.madeToOrder?' (estimativa · encomenda)':''));for(const l of choiceLines(p,c))lines.push('  • '+l)}
 lines.push('','Subtotal: '+money(subtotal));if(info.mode==='delivery')lines.push('Entrega: '+(fee==null?'a combinar':money(fee)));
 lines.push((fee==null&&info.mode==='delivery'?'Total dos itens (sem entrega)':'Total estimado')+': '+money(subtotal+(fee??0)), 'Disponibilidade, valores e atendimento sujeitos à confirmação do estabelecimento.');
 return lines.join('\n');
}
