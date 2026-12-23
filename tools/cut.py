import sys, json, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
names = {1:'lina',2:'salma',3:'nour'}
cols = {'front':(50,335),'q':(385,650),'side':(735,935),'back':(1010,1295)}
def grow(seed, mask):
    cur = seed & mask
    while True:
        n = cur.copy()
        n[1:]|=cur[:-1]; n[:-1]|=cur[1:]; n[:,1:]|=cur[:,:-1]; n[:,:-1]|=cur[:,1:]
        n &= mask
        if n.sum()==cur.sum(): return n
        cur = n
meta={}
for i,n in names.items():
    im = Image.open(f'{src}/{i}.jpg').convert('RGB'); print(im.size)
    k = im.size[0]/1344
    for v,(x0,x1) in cols.items():
        c = im.crop((int(x0*k),int(40*k),int(x1*k),int(709*k)))
        a = np.asarray(c).astype(int); lum=a.mean(2); sat=a.max(2)-a.min(2)
        bg = np.median(a[:15].reshape(-1,3),0)
        mask = (lum>165)&(sat<20)
        seed = np.zeros(mask.shape,bool); seed[0]=seed[:,0]=seed[:,-1]=seed[-1]=True
        o = grow(seed,mask)
        near = (np.abs(a-bg).max(2)<34)&(sat<16)&~o
        H=a.shape[0]; near[:int(100*k)]=False; near[int(590*k):]=False
        cx=np.argwhere(~o)[:,1]; cx=int((cx.min()+cx.max())/2); near[:int(400*k),cx-34:cx+34]=False
        left=near.copy(); holes=0
        while left.any():
            y,x=np.argwhere(left)[0]; s=np.zeros_like(left); s[y,x]=True
            g=grow(s,near); left&=~g
            if g.sum()>9: o|=g; holes+=1
        # soft edge: pixels touching background are outline blended with grey
        d=o.copy()
        for _ in range(2):
            e=d.copy(); e[1:]|=d[:-1]; e[:-1]|=d[1:]; e[:,1:]|=d[:,:-1]; e[:,:-1]|=d[:,1:]; d=e
        edge=d&~o; al=np.where(o,0.,1.)
        t=np.clip((bg.mean()-lum)/(bg.mean()-60),0,1)
        al=np.where(edge,t,al)
        rgb=a.astype(float); A=np.maximum(al,.05)[...,None]
        rgb=np.where(edge[...,None],np.clip((rgb-(1-A)*bg)/A,0,255),rgb)
        im4=Image.fromarray(np.dstack([rgb,al*255]).astype('uint8'),'RGBA')
        bb=Image.fromarray(((al>.3)*255).astype('uint8')).getbbox(); im4=im4.crop(bb)
        im4.save(f'{out}/{n}_{v}.webp',quality=90,method=6)
        meta[f'{n}_{v}']=im4.size; print(n,v,im4.size,'holes',holes)
S=Image.new('RGB',(1500,1420),(60,150,190)); y=0
for n in names.values():
    x=0
    for v in cols:
        s=Image.open(f'{out}/{n}_{v}.webp'); s=s.resize((int(s.width*.72),int(s.height*.72))); S.paste(s,(x,y),s); x+=330
    y+=470
S.save(sys.argv[3])
