import math
# 3/4 ön görünüş: genişlik ekseni hafif eğik, derinlik ekseni kısaltılmış (dört çizimde aynı)
AX,AY=math.cos(math.radians(11)),math.sin(math.radians(11))
K=0.62; BX,BY=K*math.cos(math.radians(38)),K*math.sin(math.radians(38))
def P(x,y,z): return (x*AX - y*BX, x*AY + y*BY - z)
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
    def svg(s,pad=2,golge=True):
        xs=[p[0] for p in s.pts]; ys=[p[1] for p in s.pts]
        x0,x1,y0,y1=min(xs)-pad,max(xs)+pad,min(ys)-pad,max(ys)+pad
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%.0f %.0f %.0f %.0f" aria-hidden="true">'%(x0,y0,x1-x0,y1-y0)+''.join(s.el)+'</svg>'
def zemin_golge(s,x0,y0,dx,dy,genis=10):
    s.poly([(x0-genis,y0-genis/2,0),(x0+dx+genis,y0-genis/2,0),(x0+dx+genis,y0+dy+genis,0),(x0-genis,y0+dy+genis,0)],'#000',op='0.06')


# 1) Çelik raf: galvaniz delikli köşebent dikmeler, 2 göz, 5 kat sac raf
def celik():
    s=Sahne(); W,D,H=250,48,170; t=4; G='#aeb6be'; R='#d6dbe0'
    zemin_golge(s,0,0,W,D)
    xs=[0,W/2-t/2,W-t]
    def dikme(x,y,on):
        s.kutu(x,y,0,t,t,H,G)
        if on:
            for z in range(8,H-3,7): s.cizgi((x+t*0.5,y+t,z),(x+t*0.5,y+t,z+3),'#6d767f',1.1)
    for x in xs: dikme(x,0,False)
    for z in [3,44,85,126,166]:
        s.kutu(0,0,z,W,D,3.5,R,cizgi='#9aa3ab')
        s.cizgi((0,D,z+1.2),(W,D,z+1.2),'#8f98a1',0.7)
    for x in xs: dikme(x,D-t,True)
    return s.svg()

# 2) Hafif rack: mavi delikli çerçeveler + çapraz bağlantı, turuncu traversler, sunta tablalar
def rack():
    s=Sahne(); W,D,H=250,52,170; t=5; M='#2f5bd3'; O='#ef7a1f'
    zemin_golge(s,0,0,W,D)
    xs=[0,W/2-t/2,W-t]
    for x in xs: s.kutu(x,0,0,t,t,H,M)
    for x in xs:
        for z in range(10,H-20,32):
            s.cizgi((x+t/2,t,z),(x+t/2,D-t,z+26),'#244aa8',1.8)
            s.cizgi((x+t/2,t,z),(x+t/2,D-t,z),'#244aa8',1.4)
    for z in [8,62,116,164]:
        s.kutu(0,0,z,W,t,6,O)
        s.kutu(0,t,z+4,W,D-2*t,2,'#dccfb8',cizgi='#b9a98d')
        s.kutu(0,D-t,z,W,t,6,O)
    for x in xs:
        s.kutu(x,D-t,0,t,t,H,M)
        for z in range(12,H-4,9): s.cizgi((x+t*0.5,D,z),(x+t*0.5,D,z+3),'#c9d6ff',1.1)
        s.kutu(x-2,D-t-2,0,t+4,t+4,1.5,'#1d3c8f')
    return s.svg()

# 3) Market rafı (duvar gondolu): delikli sırt panosu, kaide, eğimli raflar ve fiyat bantları
def market():
    s=Sahne(); W,D,H=250,50,170; T=6
    zemin_golge(s,0,0,W,D)
    s.kutu(0,0,0,W,T,H,'#f3f4f5',cizgi='#c3c8cd',sol=0.93,sag=0.88)
    for z in range(30,H-6,10):
        for x in range(8,W-4,10): s.daire((x,T,z),0.65,'#b9bfc6')
    for x in [0,W/2-2,W-4]: s.kutu(x,T,20,4,2,H-20,'#c8cdd2',cizgi='#a9b0b8')
    s.kutu(0,T,0,W,D-T,18,'#f7f8f9',cizgi='#c3c8cd')
    s.kutu(0,D-0.5,3,W,1,11,'#3d4247')
    for z in [56,92,128]:
        d=D-12
        s.kutu(0,T,z,W,d,2.4,'#fbfbfc',cizgi='#c3c8cd')
        s.kutu(0,T+d,z-3,W,1.6,5.5,'#ef7a1f')
    s.kutu(0,0,H,W,T+4,10,'#2c3033')
    return s.svg()

# 4) Mağaza duvar sistemi: siyah duvar dikmeleri, konsol raflar, askı boruları ve eğimli kancalar
def magaza():
    s=Sahne(); W,H=250,170; D=34
    s.poly([(0,0,0),(W,0,0),(W,0,H),(0,0,H)],'#ece8e1','#d8d2c8')
    s.poly([(0,0,0),(W,0,0),(W,D+6,0),(0,D+6,0)],'#000',op='0.05')
    xs=[8,88,168,245]
    for x in xs:
        s.kutu(x-2.5,0,8,5,3,H-12,'#26292b')
        for z in range(14,H-8,7): s.cizgi((x,3,z),(x,3,z+3),'#7d8389',1)
    def konsol(z,boy):
        for x in xs[:2]: s.kutu(x-1.5,3,z-7,3,boy,7,'#26292b')
    for z in [44,86,128]:
        konsol(z,D-4)
        s.kutu(xs[0]-3,3,z,xs[1]-xs[0]+6,D-4,3,'#f7f5f1',cizgi='#cfc8bc')
    for z in [140,80]:
        for x in xs[1:3]: s.kutu(x-1.5,3,z-2,3,D-8,4,'#26292b')
        s.kutu(xs[1],D-8,z,xs[2]-xs[1],3,3,'#3a3e41')
    for z in [150,100,50]:
        for x in [xs[2]+21,xs[2]+44]:
            s.kutu(x-1.5,3,z,3,D-6,2.5,'#3a3e41')
    s.kutu(xs[2],3,30,xs[3]-xs[2],D-8,3,'#f7f5f1',cizgi='#cfc8bc')
    for x in xs[2:]: s.kutu(x-1.5,3,23,3,D-8,7,'#26292b')
    return s.svg()

import sys,os
for ad,f in [('celik',celik),('rack',rack),('market',market),('magaza',magaza)]:
    open(os.path.join(sys.argv[1],'raf-'+ad+'.svg'),'w').write(f().replace(' aria-hidden="true"',''))
