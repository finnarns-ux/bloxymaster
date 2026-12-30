import json,subprocess,glob
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
from concurrent.futures import ProcessPoolExecutor
S="/tmp/claude-0/s/456701002290/scratchpad/";W=json.load(open(S+"match/words.json"));FONT=S+"font/package/files/lilita-one-latin-400-normal.woff2"
v=Image.new("L",(108,192),0);ImageDraw.Draw(v).ellipse([-30,-30,138,222],fill=255);VIG=v.filter(ImageFilter.GaussianBlur(24)).resize((1080,1920))
def one(f):
    im=Image.open(S+f"anim/frames/f{f:04d}.jpg").convert("RGB").resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,55,2))
    sm=im.resize((270,480));hi=sm.point(lambda x:max(0,x-165)*2.4)
    for rad,g in((4,.35),(15,.4)):im=ImageChops.screen(im,hi.filter(ImageFilter.GaussianBlur(rad)).point(lambda x:x*g).resize((1080,1920),Image.BICUBIC))
    im=Image.composite(im,im.point(lambda x:x*.66),VIG)
    t=f/24+.02
    for i,(w,s,e) in enumerate(W):
        nx=W[i+1][1] if i+1<len(W) else e+.45
        if s<=t<min(nx,e+.45):
            n=(t-s)*24;k=[.82,1.1,1.04][int(n)] if n<3 else 1;ft=ImageFont.truetype(FONT,int(112*k))
            ImageDraw.Draw(im).text((540,1330),w.strip(".,"),font=ft,fill="white",stroke_width=13,stroke_fill=(12,10,18),anchor="mm")
    if f>=230:im=im.point(lambda x:0)
    im.save(S+f"anim/post/p{f:04d}.jpg",quality=95)
if __name__=="__main__":
    import os;os.makedirs(S+"anim/post",exist_ok=True)
    with ProcessPoolExecutor(4) as x:list(x.map(one,range(233)))
    subprocess.run(["ffmpeg","-v","error","-y","-framerate","24","-i",S+"anim/post/p%04d.jpg","-i",S+"stimme.mp3","-map","0:v","-map","1:a","-af","aresample=44100,apad","-t",str(233/24),"-c:v","libx264","-crf","17","-preset","medium","-pix_fmt","yuv420p","-c:a","aac","-b:a","256k","-movflags","+faststart",S+"teaser_laterne.mp4"],check=True)
