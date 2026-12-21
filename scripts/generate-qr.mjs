import QRCode from 'qrcode';import {mkdir,writeFile} from 'node:fs/promises';
const url=new URL(process.argv[2]??'');if(url.protocol!=='https:'||url.hostname==='localhost')throw Error('Informe a URL HTTPS pública verificada.');
const resp=await fetch(url,{redirect:'follow'});if(!resp.ok)throw Error('URL não acessível (HTTP '+resp.status+')');if(new URL(resp.url).protocol!=='https:')throw Error('Destino final não é HTTPS');
await mkdir('print',{recursive:true});const qr=await QRCode.toString(url.href,{type:'svg',margin:4,errorCorrectionLevel:'M'});await writeFile('print/qr.svg',qr);await QRCode.toFile('print/qr.png',url.href,{width:1200,margin:4,errorCorrectionLevel:'M'});console.log('QR gerado para '+url.href+'. Decodifique com ferramenta independente antes da impressão.');
