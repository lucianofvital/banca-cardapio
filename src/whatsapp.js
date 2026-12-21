import {money} from './catalog.js';
export function productMessage(b,p,quantity=1,variant=null){
  if(!p.available||!Number.isInteger(quantity)||quantity<1||quantity>20)throw Error('Item ou quantidade inválida');
  return `Olá, ${b.name}! Gostaria de consultar ${quantity}× ${p.name}${variant?' ('+variant.name+')':''}, valor informado: ${money((p.price+(variant?.extra??0))*quantity)}. Podem confirmar a disponibilidade e o atendimento?`;
}
export const generalMessage=b=>`Olá, ${b.name}! Gostaria de informações sobre o cardápio e atendimento.`;
export function whatsappUrl(b,settings,message){
  if(settings.demo)return null;
  if(!/^\d{10,15}$/.test(b.whatsapp??''))throw Error('WhatsApp inválido');
  return 'https://wa.me/'+b.whatsapp+'?text='+encodeURIComponent(message);
}
