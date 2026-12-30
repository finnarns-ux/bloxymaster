from PIL import Image,ImageDraw
import math
def face(path,skin_shadow=(214,150,120),iris=(70,150,190),brow=(38,30,48),mood="worry",look=(0,0),freckles=True,blink=False):
    S=2;N=1024*S;im=Image.new("RGBA",(N,N),(0,0,0,0));d=ImageDraw.Draw(im)
    e=lambda x,y,rx,ry,c:d.ellipse([(x-rx)*S,(y-ry)*S,(x+rx)*S,(y+ry)*S],fill=c)
    ink=(30,22,36,255)
    big={"shock":1.12,"worry":1.0,"calm":.92,"happy":.95}[mood]
    for s in(-1,1):
        x=512+s*215;y=470;rx=128;ry=138*big
        if blink:
            d.arc([(x-rx)*S,(y-60)*S,(x+rx)*S,(y+90)*S],15,165,fill=ink,width=24*S)
        else:
            x=512+s*215;y=470;rx=128;ry=138*big
            e(x,y,rx+9,ry+10,ink); e(x,y+7,rx,ry-3,(250,250,252,255))
            ix=x+look[0]*42-s*10;iy=y+10+look[1]*42;ir=88 if mood!="shock" else 66
            e(ix,iy,ir,ir*1.12,ink); e(ix,iy,ir-9,ir*1.12-9,tuple(iris)+(255,))
            e(ix,iy+ir*.35,ir*.66,ir*.55,tuple(min(255,int(c*1.45)) for c in iris)+(255,))
            e(ix,iy,ir*.5,ir*.6,ink); e(ix-ir*.33,iy-ir*.42,ir*.3,ir*.32,(255,)*4); e(ix+ir*.35,iy+ir*.4,ir*.14,ir*.14,(255,)*4)
            # lid / lashes
            lid=18 if mood in("shock","worry") else 60
            d.pieslice([(x-rx-14)*S,(y-ry-14)*S,(x+rx+14)*S,(y+ry+14)*S],200 if s<0 else 192,348 if s<0 else 340,fill=None)
            d.arc([(x-rx-12)*S,(y-ry-12)*S,(x+rx+12)*S,(y+ry+12)*S],190,350,fill=ink,width=26*S)
            ox=x+s*(rx+2);d.polygon([(ox*S-20*S*s,(y-70)*S),((ox+s*46)*S,(y-96)*S),(ox*S,(y-18)*S)],fill=ink)
        # brow
        a={"worry":-.30,"shock":-.12,"calm":.06,"happy":-.05}[mood]*-s
        by=y-ry-{"worry":62,"shock":88,"calm":48,"happy":64}[mood];L=112;w=25
        pts=[]
        for k in range(21):
            t=k/10-1;pts.append((x+t*L,by+t*L*math.tan(a)*(1)-18*(1-t*t)))
        up=[(px*S,(py-w*(1-.55*max(0,s*((i/10)-1))))*S) for i,(px,py) in enumerate(pts)];dn=[(px*S,(py+w*.7)*S) for px,py in pts[::-1]]
        d.polygon(up+dn,fill=tuple(brow)+(255,))
        if freckles:
            for dx,dy in((-40,0),(5,16),(48,-4)): e(x+dx+s*20,665+dy,9,8,tuple(skin_shadow)+(255,))
    e(512,640,20,11,tuple(skin_shadow)+(255,))
    if mood=="worry":
        d.arc([430*S,760*S,594*S,880*S],205,335,fill=ink,width=17*S)
    elif mood=="shock":
        e(512,800,62,76,ink); e(512,836,42,34,(196,70,84,255))
    elif mood=="happy":
        d.chord([412*S,690*S,612*S,870*S],0,180,fill=ink); d.chord([425*S,700*S,599*S,800*S],0,180,fill=(250,)*4)
    else: d.arc([440*S,690*S,584*S,790*S],25,155,fill=ink,width=15*S)
    im.resize((1024,1024),Image.LANCZOS).save(path)
if __name__=="__main__":
    B=dict(worry=dict(look=(.75,.1)),shock={},calm=dict(iris=(150,100,60)),happy=dict(iris=(80,140,90)))
    for m,k in B.items():
        face(f"anim/f_{m}.png",mood=m,**k);face(f"anim/f_{m}_b.png",mood=m,blink=True,**k)
    face("anim/f_vshock.png",mood="shock",iris=(150,100,60));face("anim/f_front.png",mood="worry",look=(0,0));face("anim/f_front_b.png",mood="worry",blink=True);face("anim/f_side.png",mood="shock",look=(-1,-.25))
    F="/tmp/claude-0/s/456701002290/scratchpad/font/package/files/lilita-one-latin-400-normal.woff2"
    from PIL import ImageFont
    for n,t,c in(("t41","41 YEARS",(255,214,120)),("t2","2 DAYS",(255,120,70)),("t0","0 DAYS",(255,74,74))):
        im=Image.new("RGBA",(1024,300),(0,0,0,0));d=ImageDraw.Draw(im);d.text((512,150),t,font=ImageFont.truetype(F,190),fill=c+(255,),stroke_width=20,stroke_fill=(16,12,24,255),anchor="mm");im.save(f"anim/{n}.png")
