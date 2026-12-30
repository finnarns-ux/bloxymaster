import sys,os,time,math
S="/tmp/claude-0/s/456701002290/scratchpad/anim/"
frames=[int(x) for x in sys.argv[2].split(",")] if "-" not in sys.argv[2] else list(range(int(sys.argv[2].split("-")[0]),int(sys.argv[2].split("-")[1])+1))
pct=int(sys.argv[3]);spp=int(sys.argv[4]);out=S+sys.argv[5]+"/";os.makedirs(out,exist_ok=True)
CUTS=[0, 18, 50, 90, 139, 172, 193, 233] # 24 fps, from Adam's word times
shot=max(i for i,c in enumerate(CUTS[:-1]) if frames[0]>=c)+1
exec(open(S+"lib.py").read())
from mathutils import Matrix,Euler
r=math.radians;F0,F1=CUTS[shot-1],CUTS[shot]
sm=lambda t:(lambda t:t*t*t*(t*(6*t-15)+10))(max(0,min(1,t)))
def ramp(f,a,b):return sm((f-a)/(b-a))
def lerp(a,b,t):return tuple(x+(y-x)*t for x,y in zip(a,b))
def spring(f,a,k=.35,w=.75):
    x=f-a
    return 0 if x<0 else 1-math.exp(-k*x)*math.cos(w*x)
FM={}
def setface(p,name):
    if name not in FM:FM[name]=mat("F"+name,(1,1,1),rough=.5,img=name)
    p["face"].data.materials[0]=FM[name]
def pose(p,arms=None,head=None,legs=None,torso=None,swing=0):
    if arms:
        for a,e in zip(p["arms"],arms):a.rotation_euler=e
    if head:p["H"].rotation_euler=head
    if legs:
        for a,e in zip(p["legs"],legs):a.rotation_euler=(e,0,0)
    if torso:p["t"].rotation_euler=torso
    if p["lan"]:
        i,L=p["lan"];L.rotation_euler=(Matrix.Rotation(swing,3,"X")@p["arms"][i].rotation_euler.to_matrix().inverted()).to_euler()
def walk(p,f,speed=.42,seed=0,hold=None,face="f_happy",amp=26):
    ph=f*speed+seed;s_=math.sin(ph);b=p["base"]
    d=f*speed*.30;rz=p["g"].rotation_euler.z;p["g"].location=(b[0]+math.sin(rz)*d,b[1]-math.cos(rz)*d,.12*abs(math.cos(ph)))
    arms=[(r(-22)*s_,0,r(0)),(r(22)*s_,0,0)]
    if hold is not None:arms[hold]=(r(-62)+r(5)*s_,0,r(-8 if hold else 8))
    pose(p,arms,(r(2)*math.cos(2*ph),0,r(4)*math.sin(ph*.5)),(r(amp)*s_,-r(amp)*s_),(r(2),0,r(3)*s_),swing=r(9)*math.sin(ph*1.0+.6))
    setface(p,face+("_b" if (int(f)+seed*13)%47<3 else "")+".png")
def who(d,loc,rz,face,lit=None):
    p=person(loc,rz,**{**d,"face_":face},lit=lit);p["base"]=loc;return p
nohat=lambda d:{k:v for k,v in d.items() if k!="face_"}
V=[nohat(v) for v in V];cam((0,-10,2),(0,0,4),45,(0,0,4));CO=sc.camera
CO.rotation_mode="QUATERNION"
def look(loc,tgt,fov=None,focus=None,fst=2.2,roll=0):
    CO.location=loc;q=(Vector(tgt)-Vector(loc)).to_track_quat("-Z","Y");CO.rotation_quaternion=q@Euler((0,0,roll)).to_quaternion()
    if fov:CO.data.angle=r(fov)
    CO.data.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length;CO.data.dof.aperture_fstop=fst*.06
def tag(img,w,par=None):
    m=mat("T"+img,(1,1,1),img=img);p=m.node_tree.nodes["Principled BSDF"] if "Principled BSDF" in m.node_tree.nodes else [n for n in m.node_tree.nodes if n.type=="BSDF_PRINCIPLED"][0]
    t=[n for n in m.node_tree.nodes if n.type=="TEX_IMAGE"][0];m.node_tree.links.new(t.outputs[0],p.inputs["Emission Color"]);p.inputs["Emission Strength"].default_value=.9;p.inputs["Base Color"].default_value=(0,0,0,1)
    for l in list(p.inputs["Base Color"].links):m.node_tree.links.remove(l)
    h=w*300/1024;me=bpy.data.meshes.new("tag");me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)]);uv=me.uv_layers.new()
    for k,c in enumerate(((0,0),(1,0),(1,1),(0,1))):uv.data[k].uv=c
    o=link(me,"tag",m,(0,0,0),(0,0,0),None,False);o.visible_shadow=False;o.rotation_mode="QUATERNION";return o
def face_cam(o,loc,s):o.location=loc;o.scale=(max(.001,s),)*3;o.rotation_quaternion=CO.rotation_quaternion
def beast():
    sh2=mat("beast2",(.03,.075,.135),emit=.5,fog=False,rough=1);ey=mat("eye",(.55,1,.72),emit=3.2,fog=False);pu=mat("pup",(.004,.01,.014),fog=False)
    root=empty((0,29,0));ball((9.5,4,9),(0,0,13.5),sh2,root);E_=[]
    for x in(-1,1):
        g=empty((x*3.9,-5,20.4),root,(0,x*r(18),0));ball((2.3,.4,1.9),(0,0,0),ey,g);p=ball((.5,.3,1.65),(-x*.2,-.5,-.1),pu,g);E_.append((g,p));cone(1.7,.05,7,(x*6.2,-1,26.5),sh2,root,(0,x*r(24),0))
    L=bpy.data.lights.new("g","AREA");L.energy=5200;L.color=(.35,1,.75);L.size=6;o=bpy.data.objects.new("g",L);sc.collection.objects.link(o);o.location=(0,14,14);o.rotation_euler=(Vector((0,0,3))-Vector((0,14,14))).to_track_quat("-Z","Y").to_euler();o.visible_camera=False
    return root,E_,L
hold=lambda w=0:[(r(-82)+w,r(4),r(20)),(r(6),r(-6),0)]
if shot==1:
    A=[who(V[0],(-1.75,2.6,0),r(14),"f_happy.png",(1,True)),who(V[1],(1.9,5.0,0),r(-12),"f_calm.png",(0,True)),who(V[2],(-1.3,9.5,0),r(6),"f_calm.png",(0,True)),who(V[0],(1.6,14,0),r(-4),"f_happy.png",(1,True)),who(V[1],(-2.4,18,0),r(5),"f_calm.png",(1,True))]
    area((-5,-8,8),(0,2,3),620,(.72,.8,1),4);area((5,-6,5),(1.5,4,4),420,(1,.66,.36),2)
    def step(f):
        for i,(p,h,m) in enumerate(zip(A,(1,0,0,1,1),("f_happy","f_calm","f_calm","f_happy","f_calm"))):walk(p,f,.40+.02*i,i*1.7,h,m)
        t=ramp(f,-6,34);look(lerp((2.0,-13.5,6.4),(.1,-10.2,1.25),t),lerp((0,6,5.2),(0,3,4.5),t),50,(0,1.6,4),3,r(-2+2*t))
if shot in(2,3):
    d,m=(V[0],"f_happy") if shot==2 else (V[1],"f_calm")
    P_=who(d,(0,0,0),r(6),m+".png",(0,True));who(V[2],(3.4,8,0),r(-15),"f_calm.png",(0,True));who(V[0 if shot==3 else 1],(-3.6,10,0),r(15),"f_calm.png",(1,True))
    T=tag("t41.png" if shot==2 else "t2.png",2.5);area((5,-5,7),(0,0,4.5),330,(1,.62,.3),2.5);area((-5,-6,6),(0,0,4),240,(.4,.62,1),4)
    GL=[o for o in bpy.data.objects if o.type=="LIGHT" and o.parent];LL=[o for o in P_["lan"][1].children if o.type=="LIGHT"][0].data
    def step(f):
        u=f-F0;pose(P_,hold(r(2)*math.sin(u*.16)),(r(4)*math.sin(u*.1)+r(6),0,r(-10)+r(3)*math.sin(u*.13)),torso=(0,0,r(1.5)*math.sin(u*.12)),swing=r(8)*math.cos(u*.22)*math.exp(-u*.03))
        if shot==2:setface(P_,"f_happy_b.png" if 20<=u<23 else "f_happy.png")
        else:setface(P_,"f_calm.png" if u<13 else "f_vshock.png");LL.energy=210*(1 if u<9 else .55+.45*math.sin(u*2.1)*math.sin(u*.9))
        k=u/(F1-F0)
        if shot==2:look(lerp((-2.2,-5.0,2.8),(.5,-8.6,3.6),sm(k*1.25)),lerp((-.8,-1.4,2.9),(-.4,0,4.75),sm(k*1.25)),42,(-.7,-1.6,3.2) if k<.35 else (0,-.8,4.6),2.4,r(3-4*k))
        else:look(lerp((1.6,-9.6,4.0),(.3,-8.6,3.5),sm(k)),lerp((-.3,0,4.9),(-.3,0,5.05),k),42,(-.3,-1,4.3),2.6,r(-3+3*k))
        bpy.context.view_layer.update();c=P_["lan"][1].matrix_world.translation;face_cam(T,(.05,-1.0,(7.05 if shot==2 else 7.55)+.04*math.sin(u*.3)),1.0*spring(f,F0+(7 if shot==2 else 4)))
if shot==4:
    P_=who(HERO,(0,0,0),r(6),"f_worry.png",(0,False));B1=who(V[2],(-3.1,7,0),r(20),"f_calm.png",(1,True));B2=who(V[1],(3,9.5,0),r(-15),"f_calm.png",(0,True));T=tag("t0.png",2.5)
    area((5,-5,7),(0,0,4.5),330,(1,.62,.3),2.5);area((-5,-6,6),(0,0,4),200,(.4,.62,1),4);area((-3,5,8),(0,0,5),700,(.45,.7,1),2)
    def step(f):
        u=f-F0;walk(B1,u*.5,.4,1,1,"f_calm");walk(B2,u*.5,.4,2,0,"f_calm")
        sh=ramp(u,0,10);pose(P_,hold(r(10)*(1-sh)+r(2)*math.sin(u*.15)),(r(3)+r(4)*math.sin(u*.12),0,r(-10)+r(16)*ramp(u,20,30)),torso=(r(1.2)*math.sin(u*.14),0,0),swing=r(11)*math.cos(u*.25)*math.exp(-u*.05))
        setface(P_,"f_worry_b.png" if 17<=u<21 else ("f_worry.png" if u<20 else "f_front.png"))
        k=u/(F1-F0);look(lerp((1.2,-10.6,2.9),(.3,-8.3,3.7),sm(k)),lerp((-.45,0,4.4),(-.3,0,4.95),sm(k)),42,(0,-.8,4.8),2.6,r(-3+4*k))
        bpy.context.view_layer.update();c=P_["lan"][1].matrix_world.translation;face_cam(T,(.05,-1.0,7.1+.04*math.sin(u*.3)),spring(f,F0+5))
if shot==5:
    P_=who(HERO,(.2,1,0),r(180),"f_worry.png",(1,False));area((-6,-4,9),(0,3,3),500,(.45,.65,1),4)
    def step(f):
        u=f-F0;walk(P_,f-F0,.36,0,None,"f_worry",20)
        for y,L,e,m in LAMPS:
            off=F0+{28:2,19:6,11:10,5:14}[y];q=1 if f<off else (.5 if f==off+1 else 0);L.energy=e*q;[n for n in m.node_tree.nodes if n.type=="BSDF_PRINCIPLED"][0].inputs["Emission Strength"].default_value=5*q+.02
        k=u/(F1-F0);look(lerp((1.6,-8.6,2.0),(1.2,-7.2,2.5),k),lerp((0,8,5.4),(0,8,5.0),k),50,(.2,2,4),3,r(2-3*k))
if shot in(6,7):
    P_=who(HERO,(0,0,0),r(-4),"f_front.png",(0,False));B,EY,GLO=beast();area((4,-7,5),(0,0,4),260,(.7,.82,1),3)
    for y,L,e,m in LAMPS:L.energy=0;[n for n in m.node_tree.nodes if n.type=="BSDF_PRINCIPLED"][0].inputs["Emission Strength"].default_value=.02
    def step(f):
        u=f-F0;op=ramp(f,CUTS[5]+2,CUTS[5]+9) if shot==6 else 1
        if shot==7 and 14<=u<18:op=abs(u-15.5)/2+.05
        for g,p in EY:g.scale=(1,1,max(.02,op));p.scale=(.5*(1 if shot==6 else 1-.35*ramp(u,18,26)),.3,1.65);p.location.x=.25*math.sin(f*.09)
        GLO.energy=5200*op+150;B.location=(0,29-(0 if shot==6 else 5*ramp(u,2,38)),0 if shot==6 else -1.6*ramp(u,2,38))
        q=r(1.1)*math.sin(f*2.4)*(1 if shot==7 else 0)
        if shot==6:
            pose(P_,[(r(-10),r(10),0),(r(-6),r(-8),0)],(r(-2),0,r(6)*math.sin(u*.12)+r(-22)*ramp(u,8,17)),torso=(r(1.5)*math.sin(u*.2),0,0),swing=r(5)*math.sin(u*.25));setface(P_,"f_front.png" if u<10 else "f_side.png")
            k=u/(F1-F0);look(lerp((.9,-12.5,1.2),(.6,-10.6,1.25),sm(k)),lerp((0,4,6.6),(0,4,6.4),k),53,(0,-.8,5),3.4,r(3-2*k))
        else:
            j=spring(f,F0+1,.3,.6);pose(P_,[(r(-14)-r(30)*j,r(16),q),(r(-30)-r(22)*j,r(-18),-q)],(r(-5),q,r(2)),torso=(r(-3)*j,q,0),swing=r(8)*math.sin(u*.5));setface(P_,"f_shock.png")
            k=u/(F1-F0);sk=math.exp(-u*.22);look(lerp((.8,-10.2,1.5),(.25,-7.4,2.5),1-(1-min(1,k*1.15))**3)[0:3],lerp((.12*math.sin(u*2.3)*sk,4,6.4+.15*math.cos(u*2.9)*sk),(0,4,7.0),sm(k)),52,(0,-.8,5),3.0,r(-4+5*k)+r(1.5)*math.sin(u*2)*sk)
motes=[]
for k in range(40):
    x,y,z=random.uniform(-4,4),random.uniform(-4,12),random.uniform(.5,10);s=random.uniform(.010,.024);o=ball((s,s,s),(x,y,z),mat("mote",C("ffd9a0"),emit=4,fog=False));motes.append((o,x,y,z,random.uniform(0,6)))
sc.render.engine="CYCLES";cy=sc.cycles;cy.device="CPU";cy.samples=spp;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.1;cy.use_denoising=True;cy.max_bounces=3;cy.diffuse_bounces=1;cy.glossy_bounces=2;cy.transparent_max_bounces=4;cy.sample_clamp_indirect=2;cy.sample_clamp_direct=8;cy.caustics_reflective=False;cy.caustics_refractive=False;cy.use_light_tree=True
sc.render.use_persistent_data=True;sc.render.resolution_x,sc.render.resolution_y=1080,1920;sc.render.resolution_percentage=pct
sc.view_settings.view_transform="Khronos PBR Neutral";sc.view_settings.exposure=.55
sc.render.image_settings.file_format="JPEG";sc.render.image_settings.quality=96
for f in frames:
    fn=out+f"f{f:04d}.jpg"
    if os.path.exists(fn):continue
    t=time.time();step(f)
    for o,x,y,z,s in motes:o.location=(x+.35*math.sin(f*.03+s),y,z+((f*.018+s)%2)-1)
    sc.render.filepath=fn;bpy.ops.render.render(write_still=True);print("TIME",shot,f,round(time.time()-t,1),flush=True)
