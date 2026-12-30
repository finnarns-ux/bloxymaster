import bpy,bmesh,math,random,sys,time
from mathutils import Vector
R="/tmp/claude-0/s/456701002290/scratchpad/anim/"
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;random.seed(7)
FOG=(.022,.055,.135);FD=44
_m={}
def mat(name,col,rough=.55,metal=0,emit=0,fog=True,grain=.12,kind=None,img=None):
    if name in _m:return _m[name]
    m=bpy.data.materials.new(name);_m[name]=m;m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    out=n.new("ShaderNodeOutputMaterial");p=n.new("ShaderNodeBsdfPrincipled")
    p.inputs["Base Color"].default_value=(*col,1);p.inputs["Roughness"].default_value=rough;p.inputs["Metallic"].default_value=metal
    if emit:p.inputs["Emission Color"].default_value=(*col,1);p.inputs["Emission Strength"].default_value=emit
    last=p.outputs[0]
    if kind in("cobble","plain") and not emit:
        co=n.new("ShaderNodeTexCoord")
        if kind=="cobble":
            geo=n.new("ShaderNodeNewGeometry");v=n.new("ShaderNodeTexVoronoi");v.feature="DISTANCE_TO_EDGE";v.inputs["Scale"].default_value=.62;l.new(geo.outputs["Position"],v.inputs["Vector"])
            v2=n.new("ShaderNodeTexVoronoi");v2.inputs["Scale"].default_value=.62;l.new(geo.outputs["Position"],v2.inputs["Vector"])
            r=n.new("ShaderNodeValToRGB");r.color_ramp.elements[0].position=.015;r.color_ramp.elements[0].color=(.02,.025,.04,1);r.color_ramp.elements[1].position=.07;r.color_ramp.elements[1].color=(1,1,1,1);l.new(v.outputs["Distance"],r.inputs[0])
            h=n.new("ShaderNodeHueSaturation");h.inputs["Color"].default_value=(*col,1);sp=n.new("ShaderNodeSeparateColor");l.new(v2.outputs["Color"],sp.inputs[0])
            mr=n.new("ShaderNodeMapRange");mr.inputs[3].default_value=.6;mr.inputs[4].default_value=1.45;l.new(sp.outputs[0],mr.inputs[0]);l.new(mr.outputs[0],h.inputs["Value"])
            mx=n.new("ShaderNodeMix");mx.data_type="RGBA";mx.blend_type="MULTIPLY";mx.inputs[0].default_value=1;l.new(h.outputs[0],mx.inputs[6]);l.new(r.outputs[0],mx.inputs[7]);l.new(mx.outputs[2],p.inputs["Base Color"])
            b=n.new("ShaderNodeBump");b.inputs["Strength"].default_value=.7;b.inputs["Distance"].default_value=.12
            r2=n.new("ShaderNodeValToRGB");r2.color_ramp.elements[1].position=.2;r2.color_ramp.interpolation="EASE";l.new(v.outputs["Distance"],r2.inputs[0]);l.new(r2.outputs[0],b.inputs["Height"]);l.new(b.outputs[0],p.inputs["Normal"])
        else:
            t=n.new("ShaderNodeTexNoise");t.inputs["Scale"].default_value=9;l.new(co.outputs["Object"],t.inputs["Vector"])
            h=n.new("ShaderNodeHueSaturation");h.inputs["Color"].default_value=(*col,1);mr=n.new("ShaderNodeMapRange");mr.inputs[1].default_value=.3;mr.inputs[2].default_value=.7;mr.inputs[3].default_value=1-grain;mr.inputs[4].default_value=1+grain
            l.new(t.outputs[0],mr.inputs[0]);l.new(mr.outputs[0],h.inputs["Value"]);l.new(h.outputs[0],p.inputs["Base Color"])
            b=n.new("ShaderNodeBump");b.inputs["Strength"].default_value=.12;b.inputs["Distance"].default_value=.05;t2=n.new("ShaderNodeTexNoise");t2.inputs["Scale"].default_value=60;l.new(co.outputs["Object"],t2.inputs["Vector"]);l.new(t2.outputs[0],b.inputs["Height"]);l.new(b.outputs[0],p.inputs["Normal"])
    if img:
        t=n.new("ShaderNodeTexImage");t.image=bpy.data.images.load(R+img);l.new(t.outputs[0],p.inputs["Base Color"]);l.new(t.outputs[1],p.inputs["Alpha"])
    if fog and not img:
        cd=n.new("ShaderNodeCameraData");lp=n.new("ShaderNodeLightPath");e=n.new("ShaderNodeEmission");e.inputs[0].default_value=(*FOG,1);e.inputs[1].default_value=1
        def M(op,a,b=None):
            k=n.new("ShaderNodeMath");k.operation=op
            for i,x in enumerate((a,b)):
                if x is None:continue
                if isinstance(x,(int,float)):k.inputs[i].default_value=x
                else:l.new(x,k.inputs[i])
            return k.outputs[0]
        f=M("SUBTRACT",1,M("EXPONENT",M("MULTIPLY",M("POWER",M("DIVIDE",cd.outputs["View Distance"],FD),1.7),-1)))
        f=M("MULTIPLY",f,lp.outputs["Is Camera Ray"]);ms=n.new("ShaderNodeMixShader");l.new(f,ms.inputs[0]);l.new(last,ms.inputs[1]);l.new(e.outputs[0],ms.inputs[2]);last=ms.outputs[0]
    l.new(last,out.inputs[0]);return m
def C(h):
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c)
def P(name,h,**k):return mat(name,C(h),kind=k.pop("kind","plain"),**k)
def link(me,name,m,loc,rot,par,smooth=True):
    o=bpy.data.objects.new(name,me);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.parent=par
    if m:me.materials.append(m)
    if smooth:
        for f in me.polygons:f.use_smooth=True
    return o
def box(size,loc,m,par=None,bv=.1,rot=(0,0,0),taper=1,seg=4):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        t=taper if v.co.z>0 else 1
        v.co=Vector((v.co.x*size[0]*t,v.co.y*size[1]*t,v.co.z*size[2]))
    me=bpy.data.meshes.new("b");bm.to_mesh(me);bm.free();o=link(me,"box",m,loc,rot,par,bv>0)
    if bv:
        b=o.modifiers.new("b","BEVEL");b.width=min(bv,min(size)*.49);b.segments=seg;b.harden_normals=True
    return o
def cone(r1,r2,h,loc,m,par=None,rot=(0,0,0),n=24):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r1,radius2=r2,depth=h);me=bpy.data.meshes.new("c");bm.to_mesh(me);bm.free()
    o=link(me,"cone",m,loc,rot,par);b=o.modifiers.new("b","BEVEL");b.width=.025;b.segments=2;b.harden_normals=True;return o
def ball(s,loc,m,par=None,rot=(0,0,0)):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=16,radius=1);me=bpy.data.meshes.new("s");bm.to_mesh(me);bm.free();o=link(me,"ball",m,loc,rot,par);o.scale=s;return o
def torus(R_,r,loc,m,par=None,rot=(0,0,0),sc_=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=36,minor_segments=12);o=bpy.context.object;o.parent=par;o.location=loc;o.rotation_euler=rot;o.scale=sc_;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    return o
def empty(loc,par=None,rot=(0,0,0)):
    o=bpy.data.objects.new("e",None);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.parent=par;return o
def tuft(base,dirv,L,w,m,par):
    # leaf-shaped, slightly curved lock of hair
    bm=bmesh.new();rings=[];N=6;S=7;d=dirv.normalized();side=d.cross(Vector((0,0,1)));side=side.normalized() if side.length>.01 else Vector((1,0,0));up=side.cross(d)
    for i in range(N):
        t=i/(N-1);r=w*(math.sin(math.pi*min(1,.28+t*.72))**.8 if t<1 else 0.02);c=base+d*L*t+Vector((0,0,-1))*L*.33*t*t
        rings.append([bm.verts.new(c+side*math.cos(a)*r+up*math.sin(a)*r*.6) for a in[2*math.pi*k/S for k in range(S)]])
    for a,b in zip(rings,rings[1:]):
        for k in range(S):bm.faces.new((a[k],a[(k+1)%S],b[(k+1)%S],b[k]))
    bm.faces.new(rings[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new("h");bm.to_mesh(me);bm.free();o=link(me,"tuft",m,(0,0,0),(0,0,0),par);s=o.modifiers.new("s","SUBSURF");s.levels=s.render_levels=1
def lantern(par,loc,lit,rot=(0,0,0)):
    g=empty(loc,par,rot);iron=P("iron","2b2d38",metal=.7,rough=.4);brass=P("brass","c8903a",metal=.85,rough=.32)
    torus(.2,.035,(0,0,-.16),brass,g,(math.pi/2,0,0));cone(.36,.08,.26,(0,0,-.46),brass,g,n=6);cone(.4,.4,.07,(0,0,-.6),iron,g,n=6);cone(.4,.4,.1,(0,0,-1.32),iron,g,n=6);cone(.3,.36,.08,(0,0,-1.4),brass,g,n=6)
    for k in range(6):a=k*math.pi/3;cone(.028,.028,.7,(.34*math.cos(a),.34*math.sin(a),-.96),iron,g,n=8)
    if lit:
        cone(.27,.27,.62,(0,0,-.96),mat("glow",C("ff9a2e"),emit=5,fog=False),g,n=12)
        L=bpy.data.lights.new("l","POINT");L.energy=210;L.color=(1,.5,.16);L.shadow_soft_size=.35;o=bpy.data.objects.new("l",L);sc.collection.objects.link(o);o.parent=g;o.location=(0,-.05,-.95);o.visible_camera=False
    else:
        cone(.28,.28,.62,(0,0,-.96),P("deadglass","1d2a36",rough=.12),g,n=12);cone(.05,.04,.2,(0,0,-1.18),P("wax","d9d2c0"),g)
    return g
def person(loc,rz,skin,coat,trim,pants,hair,face_,arms=((0,0,0),(0,0,0)),head=(0,0,0),hero=False,hat=None,lit=None,skirt=False,legs=(0,0),s=1):
    g=empty(loc,None,(0,0,rz));g.scale=(s,)*3
    sk=P("skin"+skin,skin,rough=.6,grain=.03);ct=P("c"+coat,coat,rough=.42 if hero else .75,grain=.08);tr=P("c"+trim,trim);pn=P("c"+pants,pants);hr=P("h"+hair,hair,rough=.45,grain=.2);bt=P("boot","3a2a2c");so=P("sole","c39a52");br=P("brass","c8903a",metal=.85,rough=.32)
    LG=[]
    for i,x in enumerate((-.51,.51)):
        h=empty((x,0,2),g,(legs[i],0,0));LG.append(h);box((.98,.98,1.5),(0,0,-.75),pn,h,.09);box((1.06,1.1,.62),(0,-.04,-1.62),bt,h,.12);box((1.1,1.22,.13),(0,-.06,-1.94),so,h,.05);box((1.1,1.12,.12),(0,-.02,-1.3),tr,h,.05)
    t=empty((0,0,2),g);box((2.04,1.06,2.0),(0,0,1.0),ct,t,.13)
    box((2.3,1.34,.95),(0,0,-.02),ct,t,.12,taper=.92);box((2.36,1.4,.13),(0,0,-.46),tr,t,.05)
    box((.42,.06,2.3),(0,-.55,.85),tr,t,.03)
    for z in(.25,.8,1.35):cone(.1,.1,.09,(-.0,-.6,z),br,t,(math.pi/2,0,0),16)
    if hero:
        for x in(-.7,.7):box((.62,.14,.42),(x,-.68,.02),ct,t,.05);box((.68,.2,.13),(x,-.69,.22),tr,t,.04)
        for a in range(9): # strap
            pass
        st=P("strap","6a3b27");box((.24,.08,2.75),(0,-.58,1.0),st,t,.03,(0,math.radians(43),0));box((.24,.08,2.75),(0,.58,1.0),st,t,.03,(0,math.radians(43),0));box((.55,1.0,.9),(1.32,.1,-.15),st,t,.12);box((.6,1.06,.4),(1.33,.1,.15),P("strap2","82492f"),t,.1)
        torus(.74,.27,(0,.14,2.06),ct,t,(.16,0,0),(1.1,.92,.85));ball((.78,.46,.62),(0,.72,1.72),ct,t)
    else:torus(.62,.2,(0,0,2.04),tr,t,(0,0,0),(1.1,.9,.8))
    hands=[];AR=[];LN=None
    for i,x in enumerate((-1.02,1.02)):
        a=empty((x,0,1.85),t,arms[i]);sx=-.5 if i==0 else .5
        box((.98,.98,1.5),(sx,0,-.55),ct,a,.13);box((1.1,1.1,.3),(sx,0,-1.2),tr,a,.09);box((.86,.9,.62),(sx,0,-1.6),sk,a,.24,seg=6);box((1.06,1.04,.16),(sx,0,-.12),tr,a,.06) if not hero else None
        AR.append(a);hands.append(empty((sx,0,-1.72),a))
    H=empty((0,0,2.1),t,head);box((1.62,1.5,1.5),(0,0,.78),sk,H,.34,seg=8)
    for x in(-.84,.84):ball((.1,.2,.24),(x,.05,.66),sk,H)
    me=bpy.data.meshes.new("f");w=.76;me.from_pydata([(-w,-.757,.02),(w,-.757,.02),(w,-.757,1.54),(-w,-.757,1.54)],[],[(0,1,2,3)]);uv=me.uv_layers.new()
    for k,c in enumerate(((0,0),(1,0),(1,1),(0,1))):uv.data[k].uv=c
    f=link(me,"face",mat("F"+face_,(1,1,1),rough=.5,img=face_),(0,0,0),(0,0,0),H,False);f.visible_shadow=False
    if hat:
        hm=P("c"+hat,hat,rough=.8);cone(1.25,1.2,.12,(0,0,1.42),hm,H,n=32);cone(.86,.7,.75,(0,0,1.8),hm,H,n=32);cone(.88,.86,.18,(0,0,1.56),tr,H,n=32)
    else:
        box((1.74,1.62,.8),(0,.04,1.36),hr,H,.34);box((1.72,.6,1.3),(0,.56,.95),hr,H,.25)
    rr=random.Random(3)
    for ring,(z,rad,nn,L) in enumerate(((1.86,.12,6,.75),(1.74,.45,12,.72),(1.5,.72,18,.62),(1.25,.8,14,.5)) if not hat else ((1.2,.78,12,.45),)):
        for k in range(nn):
            a=2*math.pi*k/nn+rr.uniform(-.12,.12)+ring*.2;d=Vector((math.cos(a),math.sin(a),0))
            if ring==3 or hat:
                if d.y<-.35:continue
            fr=d.y<-.5
            v=Vector((d.x,d.y,(.35 if ring==0 else -.05 if ring==1 else -.7)+rr.uniform(-.1,.15)));b=Vector((d.x*rad,d.y*rad*.93+.03,z))
            tuft(b,v,L*rr.uniform(.85,1.2)*(.78 if fr and ring==2 else 1),.2*rr.uniform(.85,1.15),hr,H)
    if lit is not None:
        i=lit[0];hw=hands[i];inv=__import__("mathutils").Euler(arms[i]).to_matrix().inverted().to_euler();LN=(i,lantern(hw,(0,-.1,0),lit[1],inv))
    return dict(g=g,t=t,H=H,arms=AR,legs=LG,face=f,lan=LN)
def house(x,y,rz,w,h,wall,roof,seed):
    r=random.Random(seed);g=empty((x,y,0),None,(0,math.radians(r.uniform(-2.2,2.2)),rz));d=6
    wm=P("w"+wall,wall,rough=.9,grain=.18);bm_=P("beam","3a2622",rough=.8,grain=.3);rm=P("r"+roof,roof,rough=.7,grain=.3);st=P("stone","5b6276",rough=.9,grain=.3);win=mat("win",C("ff9c3a"),emit=2.6,fog=True)
    box((w,d,h),(0,0,h/2),wm,g,.05);box((w+.3,d+.3,1.1),(0,0,.5),st,g,.12);box((w+.5,d+.5,.3),(0,0,h*.52),bm_,g,.06);box((w+.4,d+.4,.3),(0,0,h),bm_,g,.06)
    for sx in(-1,1):box((.32,.32,h),(sx*w/2,-d/2,h/2),bm_,g,.05)
    for sx in(-1,1):box((.24,.2,h*.55),(sx*w*.33,-d/2-.02,h*.76),bm_,g,.04,(0,sx*.5,0))
    me=bpy.data.meshes.new("roof");o=.6;H=w*.62;a=w/2+o;b=d/2+o
    me.from_pydata([(-a,-b,h),(a,-b,h),(0,-b,h+H),(-a,b,h),(a,b,h),(0,b,h+H)],[],[(0,1,2),(4,3,5),(0,2,5,3),(1,4,5,2),(0,3,4,1)]);link(me,"roof",wm,(0,0,0),(0,0,0),g,False)
    L=math.hypot(a,H);ang=math.atan2(H,a)
    for sx in(-1,1):
        for k in range(7):t=(k+.5)/7;box((L/7+.16,2*b+.3,.2),(sx*a*(1-t),0,h+H*t+.1),rm,g,.05,(0,sx*(ang+.10),0))
    for z in((h*.27,h*.74) if h>5.5 else(h*.74,)):
        for sx in(-1,1):
            if z<h*.4 and sx>0:
                box((1.7,.3,2.9),(sx*w*.23,-d/2-.02,1.5),bm_,g,.08);box((1.35,.3,2.6),(sx*w*.23,-d/2-.1,1.4),P("door","6b3f2a",grain=.3),g,.06);ball((.09,)*3,(sx*w*.23+.45,-d/2-.3,1.4),P("brass","c8903a"),g);continue
            on=r.random()<.8;x0=sx*w*.23
            box((1.5,.24,1.9),(x0,-d/2-.05,z),bm_,g,.06);box((1.2,.24,1.6),(x0,-d/2-.1,z),win if on else P("dark","1a2436",rough=.2),g,.02);box((.1,.2,1.6),(x0,-d/2-.2,z),bm_,g,.02);box((1.2,.2,.1),(x0,-d/2-.2,z+.1),bm_,g,.02);box((1.8,.5,.16),(x0,-d/2-.25,z-1),bm_,g,.04)
LAMPS=[]
def lamp(x,y,e=900):
    i=P("iron","2b2d38",metal=.7,rough=.4);cone(.3,.2,.5,(x,y,.25),i);cone(.1,.09,5.6,(x,y,2.9),i);cone(.5,.12,.4,(x,y,6.6),i,n=6);cone(.26,.36,.75,(x,y,6.05),mat("glow%d"%y,C("ff9a2e"),emit=5,fog=False),n=6)
    L=bpy.data.lights.new("l","POINT");L.energy=e;L.color=(1,.6,.26);L.shadow_soft_size=.4;o=bpy.data.objects.new("l",L);sc.collection.objects.link(o);o.location=(x,y,5.9);o.visible_camera=False;LAMPS.append((y,L,e,_m["glow%d"%y]))
# --- world
box((120,160,.2),(0,40,-.1),P("cob","5d6a86",rough=.38,kind="cobble"),None,0)
ws=["c9a578","9d5a4c","5f86a0","d3bf96","7c6a93","6d9384"];rs=["7a3440","34466e","4d3a5e","2f5a62"]
for i in range(7):
    y=1+i*6.9
    house(-8.2+.5*math.sin(i*2),y,math.pi/2,6.2,6.5+(i*37%5)*.75,ws[i%6],rs[i%4],i);house(8.2+.5*math.cos(i*3),y+2,-math.pi/2,6.2,6.2+(i*53%5)*.8,ws[(i+3)%6],rs[(i+2)%4],50+i)
for x,y in((-4.1,5),(4.2,11),(-4.1,19),(4.2,28)):lamp(x,y)
w=bpy.data.worlds.new("w");sc.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes.get("Background") or nt.nodes.new("ShaderNodeBackground")
tc=nt.nodes.new("ShaderNodeTexCoord");sp=nt.nodes.new("ShaderNodeSeparateXYZ");cr=nt.nodes.new("ShaderNodeValToRGB");nt.links.new(tc.outputs["Generated"],sp.inputs[0]);nt.links.new(sp.outputs[2],cr.inputs[0]);nt.links.new(cr.outputs[0],bg.inputs[0])
e=cr.color_ramp.elements;e[0].position=0.02;e[0].color=(*FOG,1);e[1].position=.6;e[1].color=(.012,.02,.065,1);k=e.new(.25);k.color=(.035,.06,.14,1);bg.inputs[1].default_value=1.0
def area(loc,tgt,en,col,size):
    L=bpy.data.lights.new("a","AREA");L.energy=en;L.color=col;L.size=size;o=bpy.data.objects.new("a",L);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat("-Z","Y").to_euler();o.visible_camera=False
sun=bpy.data.lights.new("moon","SUN");sun.energy=.8;sun.color=(.55,.72,1);sun.angle=.06;so=bpy.data.objects.new("moon",sun);sc.collection.objects.link(so);so.rotation_euler=(math.radians(48),math.radians(18),math.radians(28))
HERO=dict(skin="f2bd94",coat="f9ae10",trim="b9761a",pants="35486b",hair="2c2a4a",hero=True)
V=[dict(skin="d99f78",coat="7b3f4c",trim="d8c39a",pants="33303f",hair="a34d28",face_="f_happy.png"),dict(skin="8f5b42",coat="3f7a72",trim="e0a94c",pants="3c2f3a",hair="1f1a20",face_="f_calm.png",hat="4a3350"),dict(skin="f0c6a4",coat="5a5fa0",trim="c9cfe0",pants="2d3145",hair="d8b878",face_="f_calm.png")]
def cam(loc,tgt,fov,focus,f=2.2,roll=0):
    c=bpy.data.cameras.new("c");c.sensor_fit="VERTICAL";c.angle=math.radians(fov);c.dof.use_dof=True;c.dof.focus_distance=(Vector(focus)-Vector(loc)).length;c.dof.aperture_fstop=f*.06
    o=bpy.data.objects.new("c",c);sc.collection.objects.link(o);o.location=loc;q=(Vector(tgt)-Vector(loc)).to_track_quat("-Z","Y");o.rotation_euler=q.to_euler();o.rotation_euler.rotate_axis("Z",roll);sc.camera=o
