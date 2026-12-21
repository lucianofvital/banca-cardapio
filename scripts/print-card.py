"""Arte vetorial A6 e QR local. Requer Python 3, ReportLab e Pillow.
Uso: python scripts/print-card.py https://url-publica-verificada/ 
Confirme primeiro a publicação no navegador; nunca imprimir URL provisória.
"""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white, black
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image, ImageDraw

parser=argparse.ArgumentParser()
parser.add_argument('url',help='URL HTTPS publicada, verificada previamente')
parser.add_argument('--confirmed-live',action='store_true',required=True,help='Confirma que a URL foi testada')
parser.add_argument('--output',default='print',help='Diretório de saída')
args=parser.parse_args()
url=args.url
p=urlsplit(url)
if p.scheme!='https' or not p.hostname or p.hostname in ('localhost','127.0.0.1') or p.username or p.password:
    parser.error('Informe URL pública HTTPS.')
out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
q=QrCodeWidget(url,barLevel='M',barBorder=4);q.qr.make()
m=q.qr.modules;n=len(m);b=4;k=n+2*b
# SVG vetorial escuro sobre branco e margem de quatro módulos.
paths=''.join(f'M{x+b} {y+b}h1v1h-1z' for y,row in enumerate(m) for x,value in enumerate(row) if value)
(out/'Mesa-da-Rua-QR.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {k} {k}" width="1200" height="1200" shape-rendering="crispEdges"><title>QR Code Mesa da Rua</title><rect width="{k}" height="{k}" fill="white"/><path fill="black" d="{paths}"/></svg>',encoding='utf8')
img=Image.new('RGB',(1200,1200),'white');d=ImageDraw.Draw(img)
for y,row in enumerate(m):
    for x,value in enumerate(row):
        if value:
            d.rectangle((round((x+b)*1200/k),round((y+b)*1200/k),round((x+b+1)*1200/k)-1,round((y+b+1)*1200/k)-1),fill='black')
img.save(out/'Mesa-da-Rua-QR.png',dpi=(300,300))
# Fontes OFL locais; fallback Helvetica para instalação sem fontes.
fontroot=Path('/usr/share/fonts/truetype/artifacts')
title='Helvetica-Bold';body='Helvetica'
for name,path in [('Barlow',fontroot/'barlow-condensed/BarlowCondensed_700Bold.ttf'),('Inter',fontroot/'inter/Inter_400Regular.ttf')]:
    if path.exists():pdfmetrics.registerFont(TTFont(name,str(path)))
if 'Barlow' in pdfmetrics.getRegisteredFontNames(): title='Barlow'
if 'Inter' in pdfmetrics.getRegisteredFontNames(): body='Inter'
W,H=105*mm,148*mm
c=canvas.Canvas(str(out/'Mesa-da-Rua-Display-A6.pdf'),pagesize=(W,H))
c.setTitle('Mesa da Rua | Cardápio digital A6');c.setAuthor('Luciano F. Vital | Banca Criativa')
ink=HexColor('#211f1b');paper=HexColor('#f5efe3');accent=HexColor('#ff7247')
def center(text,y,font,size,color):
    c.setFillColor(color);c.setFont(font,size);c.drawCentredString(W/2,y*mm,text)
c.setFillColor(paper);c.rect(0,0,W,H,stroke=0,fill=1)
c.setFillColor(ink);c.rect(0,110*mm,W,38*mm,stroke=0,fill=1)
c.setFillColor(accent);c.rect(0,108.5*mm,W,1.5*mm,stroke=0,fill=1)
center('HAMBURGUERIA INDEPENDENTE',137,body,8,accent)
center('MESA DA RUA',121,title,36,paper)
center('CARDÁPIO DIGITAL',114.3,body,9,paper)
center('Aponte a câmera',97,title,25,ink)
center('e veja o cardápio',87,title,25,ink)
# Código com 4 módulos de zona silenciosa, 59 mm no total.
s=59*mm; x=(W-s)/2;y=22*mm;step=s/k
c.setFillColor(white);c.rect(x,y,s,s,stroke=0,fill=1)
c.setFillColor(black)
for yi,row in enumerate(m):
    for xi,value in enumerate(row):
        if value: c.rect(x+(xi+b)*step,y+(k-1-yi-b)*step,step,step,stroke=0,fill=1)
center(p.netloc+p.path.rstrip('/'),16,body,8,ink)
center('Projeto conceito · marca fictícia',8,body,7,ink)
c.showPage();c.save()
print(f'QR: {n} módulos + margem de 4; PDF A6; URL: {url}')
