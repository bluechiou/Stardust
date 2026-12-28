import numpy as np
from PIL import Image
rng=np.random.default_rng(7)
N=2048; C=N/2; R=.285*N
yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
def bg():
    d=np.hypot((xx-C)/N,(yy-.40*N)/N)
    t=np.clip(d/.8,0,1)[...,None]
    a=np.array([30,27,62.]);b=np.array([15,13,34.]);c=np.array([7,6,17.])
    return np.where(t<.5,a+(b-a)*t*2,b+(c-b)*(t*2-1))
img=bg().astype(np.float32)
light=np.zeros((N,N,3),np.float32)
cx,cy=C,C
# 受光方向（左下）→ 月牙
L=np.array([-.80,.46,.30]);L/=np.linalg.norm(L)
def splat(x,y,rad,col,amp):
    for X,Y,r,k,a in zip(x,y,rad,col,amp):
        n=int(r*3)+2; ix,iy=int(X),int(Y)
        if ix-n<0 or iy-n<0 or ix+n+1>N or iy+n+1>N: continue
        g=np.exp(-((np.arange(-n,n+1)+ix-X)**2)/(2*r*r)); h=np.exp(-((np.arange(-n,n+1)+iy-Y)**2)/(2*r*r))
        light[iy-n:iy+n+1,ix-n:ix+n+1]+=(h[:,None]*g[None,:])[...,None]*k*a
gold=np.array([255,206,128.]);cream=np.array([255,236,200.]);lav=np.array([176,166,232.])
# 月面塵
M=520000
r=R*np.sqrt(rng.random(M));th=rng.random(M)*2*np.pi
u=r*np.cos(th)/R;v=r*np.sin(th)/R;w=-np.sqrt(np.clip(1-u*u-v*v,0,1))
lam=np.clip(u*L[0]+v*L[1]+w*L[2],0,1)
lam=lam/lam.max();keep=rng.random(M)<lam**1.15*.85
u,v,lam=u[keep],v[keep],lam[keep]
n=len(u);t=np.clip(lam*1.2,0,1)[:,None]
col=(lav*(1-t)+gold*t)/255;m=rng.random(n)<.22;col[m]=cream/255
splat(cx+u*R,cy+v*R,rng.uniform(1.0,2.1,n),col,rng.uniform(.18,.62,n))
print('moon',n)
# 潮：從月牙下尖角連續飄出，沿圓緣往上散成星塵，首尾都淡入淡出
K=30000
s=rng.random(K)**1.15
ang=np.radians(118-s*190)
wob=np.sin(s*6.0)*.022
sig=.018+.115*s**1.5
rad=R*(.975-.012*np.exp(-s*6)+wob*s+rng.normal(0,1,K)*sig-.35*sig)
x=cx+rad*np.cos(ang);y=cy+rad*np.sin(ang)
fade=np.clip(s/.22,0,1)**1.3*np.clip((1-s)/.45,0,1)**1.1
keep=rng.random(K)<.25+.75*fade
t=np.clip(1.05-s*1.25,0,1)[:,None];col=(lav*(1-t)+gold*t)/255
splat(x[keep],y[keep],rng.uniform(1.0,2.4,K)[keep],col[keep],(rng.uniform(.2,.8,K)*fade)[keep])
# 塵裡幾顆較亮的星
for q in range(16):
    ss=rng.uniform(.30,.86);A=np.radians(118-ss*190);rr=R*(.96+rng.normal(0,.07+.05*ss));X,Y=cx+rr*np.cos(A),cy+rr*np.sin(A);z=rng.uniform(2.6,5.0)
    splat([X],[Y],[z],[cream/255],[1.3]);splat([X],[Y],[z*4],[lav/255],[.12])
out=255-(255-img)*np.exp(-light*1.15)
# 先用浮點縮小、再加極細的抖色才存 8-bit：深色漸層才不會出現一圈圈的色階
import os
HERE=os.path.dirname(os.path.abspath(__file__));ICONS=os.path.join(HERE,'..','..','icons');dr=np.random.default_rng(1)
def save(size,path):
    ch=[np.asarray(Image.fromarray(out[...,k].astype(np.float32)).resize((size,size),Image.LANCZOS)) for k in range(3)]
    a=np.stack(ch,-1);a=a+(dr.random((size,size,1))+dr.random((size,size,1))-1)
    Image.fromarray(np.clip(np.round(a),0,255).astype('uint8')).save(path,optimize=True)
save(1024,os.path.join(HERE,'b.png'))
save(512,os.path.join(ICONS,'icon-512.png'))
save(192,os.path.join(ICONS,'icon-192.png'))
save(180,os.path.join(ICONS,'apple-touch-icon.png'))
