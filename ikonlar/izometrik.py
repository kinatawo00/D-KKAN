import math
C=math.cos(math.radians(30)); S=math.sin(math.radians(30))
def P(x,y,z): return ((x-y)*C, (x+y)*S - z)
def shade(hexc,f):
    h=hexc.lstrip('#'); r,g,b=[int(h[i:i+2],16) for i in (0,2,4)]
    if f<1: r,g,b=[int(v*f) for v in (r,g,b)]
    else: r,g,b=[int(v+(255-v)*(f-1)) for v in (r,g,b)]
    return '#%02x%02x%02x'%(r,g,b)
class Sahne:
    def __init__(s): s.el=[]; s.pts=[]
    def poly(s,pts,fill,stroke=None,sw=0.6,op=None):
        q=[P(*p) for p in pts]; s.pts+=q
        a=' '.join('%.1f,%.1f'%p for p in q)
        st=(' stroke="%s" stroke-width="%s" stroke-linejoin="round"'%(stroke,sw)) if stroke else ''
        o=(' opacity="%s"'%op) if op else ''
        s.el.append('<polygon points="%s" fill="%s"%s%s/>'%(a,fill,st,o))
    def kutu(s,x0,y0,z0,dx,dy,dz,renk,cizgi=None,ust=1.12,sag=0.86,sol=0.72):
        x1,y1,z1=x0+dx,y0+dy,z0+dz
        k=cizgi or shade(renk,0.6)
        s.poly([(x0,y1,z0),(x1,y1,z0),(x1,y1,z1),(x0,y1,z1)],shade(renk,sol),k)   # y=y1 yüzü (sol-ön)
        s.poly([(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)],shade(renk,sag),k)   # x=x1 yüzü (sağ-ön)
        s.poly([(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)],shade(renk,ust),k)   # üst
    def cizgi(s,a,b,renk,sw=1):
        p,q=P(*a),P(*b); s.pts+=[p,q]
        s.el.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s" stroke-linecap="round"/>'%(p[0],p[1],q[0],q[1],renk,sw))
    def daire(s,a,r,renk):
        p=P(*a); s.el.append('<circle cx="%.1f" cy="%.1f" r="%s" fill="%s"/>'%(p[0],p[1],r,renk))
    def svg(s,pad=8,golge=True):
        xs=[p[0] for p in s.pts]; ys=[p[1] for p in s.pts]
        x0,x1,y0,y1=min(xs)-pad,max(xs)+pad,min(ys)-pad,max(ys)+pad
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%.0f %.0f %.0f %.0f" aria-hidden="true">'%(x0,y0,x1-x0,y1-y0)+''.join(s.el)+'</svg>'
def zemin_golge(s,x0,y0,dx,dy,genis=10):
    s.poly([(x0-genis,y0-genis/2,0),(x0+dx+genis,y0-genis/2,0),(x0+dx+genis,y0+dy+genis,0),(x0-genis,y0+dy+genis,0)],'#000',op='0.06')

# 1) Çelik raf: galvaniz köşebent dikmeler, 5 raf
def celik():
    s=Sahne(); W,D,H=110,42,150; t=4; G='#b9c0c7'
    zemin_golge(s,0,0,W,D)
    def dikme(x,y):
        s.kutu(x,y,0,t,t,H,G)
        for z in range(10,H-4,9): s.daire((x+t,y+t/2+0.6,z),0.75,'#6d767f') if True else None
    dikme(0,0); dikme(W-t,0); dikme(0,D-t)
    for z in [2,38,74,110,146]:
        s.kutu(0,0,z,W,D,3,'#d3d8dd')
        s.cizgi((t,D,z+1.5),(W-t,D,z+1.5),'#9aa3ab',0.6)
    dikme(W-t,D-t)
    return s.svg()

# 2) Hafif rack: mavi çerçeveler, turuncu traversler, sunta tablalar
def rack():
    s=Sahne(); W,D,H=120,46,150; t=5; M='#2f5bd3'; O='#ef7a1f'
    zemin_golge(s,0,0,W,D)
    def cerceve(x):
        s.kutu(x,0,0,t,t,H,M); 
        for z in range(14,H-10,30): s.cizgi((x+t/2,t,z),(x+t/2,D-t,z+22),'#244aa8',2)
    cerceve(0)
    s.kutu(W-t,0,0,t,t,H,M)
    for z in [8,52,96,140]:
        s.kutu(t,0,z,W-2*t,t,7,O)       # arka travers
        s.kutu(t,t,z+5,W-2*t,D-2*t,2,'#ddd2c0')  # tabla
        s.kutu(t,D-t,z,W-2*t,t,7,O)     # ön travers
    s.kutu(0,D-t,0,t,t,H,M)
    for z in range(14,H-6,12): s.daire((t*0.5,D,z),0.8,'#c9d6ff')
    s.kutu(W-t,D-t,0,t,t,H,M)
    for z in range(14,H-6,12): s.daire((W-t*0.5,D,z),0.8,'#c9d6ff')
    return s.svg()

# 3) Market rafı (duvar tipi gondol): beyaz panel, eğimli raflar, turuncu fiyat bantları
def market():
    s=Sahne(); W,D,H=120,40,150
    zemin_golge(s,0,0,W,D)
    s.kutu(-2,0,0,2,5,H,'#d5d9dd',cizgi='#b6bcc2')
    s.kutu(0,0,0,W,5,H,'#f3f4f5',cizgi='#c9cdd2')                  # arka panel
    for z in range(20,H-6,8):
        for x in range(10,W-6,10): s.daire((x,5,z),0.55,'#c4c9cf')  # delikli pano
    s.kutu(0,5,0,W,D-5,14,'#f7f8f9',cizgi='#c9cdd2')               # taban
    s.kutu(0,D-1,2,W,1.5,10,'#ef7a1f')                              # taban bandı
    for z in [40,72,104]:
        d=D-8
        s.kutu(0,5,z,W,d,2.2,'#fbfbfc',cizgi='#c9cdd2')
        s.kutu(0,5+d,z-2.5,W,1.6,5,'#ef7a1f')                        # fiyat bandı
        for x in [14,34,56,80,100]:                                  # ürün kutuları
            h=10+(x%3)*3
            s.kutu(x,10,z+2.2,12,12,h,['#d9dee3','#f1c9a8','#cfd8e6'][x%3],cizgi='#a9b0b8')
    s.kutu(W,0,0,2,5,H,'#d5d9dd',cizgi='#b6bcc2')
    return s.svg()

# 4) Mağaza sistemi: duvar, siyah F dikmeler, raflar ve askı borusu
def magaza():
    s=Sahne(); W,H=130,150
    s.poly([(0,0,0),(W,0,0),(W,0,H),(0,0,H)],'#efece6','#ddd8cf')    # duvar (y=0 düzlemi)
    s.poly([(0,0,0),(W,0,0),(W,40,0),(0,40,0)],'#000',op='0.05')
    xs=[16,64,112]
    for x in xs:
        s.kutu(x,0,6,5,3,H-10,'#26292b')
        for z in range(14,H-8,8): s.daire((x+2.5,3,z),0.7,'#7d8389')
    # üst raf ve alt raf (beyaz), arada askı borusu
    for z in [118,34]:
        for x in xs: s.kutu(x+1,3,z-6,3,26,6,'#26292b')             # raf kolu
        s.kutu(10,3,z,W-20,28,3,'#f7f5f1',cizgi='#cfc8bc')
    # askı borusu ve askılar
    z=96
    for x in xs: s.kutu(x+1,3,z,3,20,3,'#26292b')
    s.kutu(14,22,z,W-28,2.5,2.5,'#3a3e41')
    renkler=['#d9cbb6','#9aa6b2','#efece6','#c7865a','#4a5563','#e2d7c6','#8d9a7f']
    for i,x in enumerate(range(22,W-22,12)):
        r=renkler[i%len(renkler)]
        s.poly([(x,23,z),(x+9,23,z),(x+10,23,z-38),(x-1,23,z-38)],r,shade(r,0.7),0.6)
    # raf üstü katlanmış ürünler
    for x in [20,44,74,98]: s.kutu(x,8,121,16,14,7,['#e6dccd','#b9c3cc','#d7b59a','#cfcac0'][x%4],cizgi='#a39b8e')
    for x in [24,58,92]: s.kutu(x,8,37,18,14,9,['#c9d1d8','#e2d3bd','#a7b4a0'][x%3],cizgi='#8f978c')
    return s.svg()

import sys,os
for ad,f in [('celik',celik),('rack',rack),('market',market),('magaza',magaza)]:
    open(os.path.join(sys.argv[1],'raf-'+ad+'.svg'),'w').write(f().replace(' aria-hidden="true"',''))
