"""Saurabh Eduverse: the opening film and the room pictures, modelled and rendered from nothing but this file.
Needs Blender as a Python module (pip install bpy) and numpy. No outside models, pictures or textures are used.
  python tools/film/school.py film  OUT wide|tall FIRST LAST STEP [WIDTH SAMPLES]
  python tools/film/school.py room  OUT school|exam|teacher|parent|guest wide [WIDTH SAMPLES]
Frames come out as PNG; tools/film/grade.py adds the glow and colour, ffmpeg makes the video."""
import bpy, sys, math, random, os
import numpy as np
from mathutils import Matrix, Vector, Euler
A=sys.argv[1:]; MODE,OUT=A[0],A[1]; pi=math.pi; random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; COL=S.collection
NAVY=(.012,.03,.115); GOLD=(.86,.47,.09); ICE=(.22,.62,1.); WARM=(1.,.62,.28)

# ---------- materials ----------
def mat(n,base,rough=.4,metal=0,coat=0,emit=None,power=0,**k):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=(*base,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.04
    if emit: I['Emission Color'].default_value=(*emit,1); I['Emission Strength'].default_value=power
    for a,v in k.items(): I[a.replace('_',' ')].default_value=v
    return m
def glow(n,c,p):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=p
    o=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(e.outputs[0],o.inputs[0]); return m
def holo(n,c,p,a=.12):
    """light in the air: bright at the edges, see-through in the middle"""
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); N=t.nodes.new; e=N('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=p
    f=N('ShaderNodeLayerWeight'); f.inputs[0].default_value=.35; r=N('ShaderNodeMath'); r.operation='MULTIPLY_ADD'; r.inputs[1].default_value=1-a; r.inputs[2].default_value=a; t.links.new(f.outputs['Facing'],r.inputs[0])
    tr=N('ShaderNodeBsdfTransparent'); mx=N('ShaderNodeMixShader'); o=N('ShaderNodeOutputMaterial'); t.links.new(r.outputs[0],mx.inputs[0]); t.links.new(tr.outputs[0],mx.inputs[1]); t.links.new(e.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0]); return m
M=dict(shell=mat('shell',(.80,.82,.86),.2,0,1),navy=mat('navy',NAVY,.25,.2,1),gold=mat('gold',GOLD,.22,1),joint=mat('joint',(.03,.034,.045),.38,.85),
 wall=mat('wall',(.07,.10,.19),.34,.3,.4),dark=mat('dark',(.02,.032,.08),.35,.1,.4),wood=mat('wood',(.16,.075,.03),.42,0,.25),glass=mat('glass',(.02,.05,.13),.06,0,1,Alpha=.35),
 warm=glow('warm',(.0,.18,1.),.5),line=glow('line',(.0,.30,1.),1.4),cool=glow('cool',(.02,.42,1.),1.9),ice=glow('ice',(.02,.42,1.),2.2),top=glow('top',(.05,.30,1.),1.),steel=mat('steel',(.05,.075,.14),.28,.6,.5),core=glow('core',(.06,.62,1.),4.6),nucA=mat('nucA',(.0,.16,.9),.18,0,1,(.0,.30,1.),1.5),nucB=mat('nucB',(.45,.75,1.),.18,0,1,(.10,.60,1.),1.3),amber=glow('amber',(1.,.42,.08),3.2),holo=holo('holo',(.10,.46,1.),1.8),holo2=holo('holo2',(.30,.80,1.),4),halo=holo('halo',(.02,.42,1.),1.,.02),desk=mat('desk',(.74,.77,.84),.3,0,.6))
def floor():
    m=mat('floor',(.010,.020,.065),.09,0,.6); t=m.node_tree; n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.7; n.inputs['Detail'].default_value=5
    r=t.nodes.new('ShaderNodeMapRange'); r.inputs[3].default_value=.05; r.inputs[4].default_value=.2; c=t.nodes.new('ShaderNodeTexCoord'); t.links.new(c.outputs['Object'],n.inputs[0]); t.links.new(n.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],t.nodes['Principled BSDF'].inputs['Roughness']); return m
M['floor']=floor()
def face():
    """black glass with two round eyes and a smile drawn under it; 'eye' opens and closes them"""
    m=mat('face',(.004,.005,.009),.05,0,1); t=m.node_tree; N=t.nodes.new; L=t.links.new; c=N('ShaderNodeTexCoord'); s=N('ShaderNodeSeparateXYZ'); L(c.outputs['Object'],s.inputs[0])
    def f(op,a,b=0,c_=None):
        n=N('ShaderNodeMath'); n.operation=op
        for i,v in enumerate((a,b,c_)):
            if v is None: continue
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    x,z=s.outputs[0],s.outputs[2]; ey=N('ShaderNodeValue'); ey.label=ey.name='eye'; ey.outputs[0].default_value=1
    ex=f('DIVIDE',f('SUBTRACT',f('ABSOLUTE',x),.118),.052); ez=f('DIVIDE',f('SUBTRACT',z,.022),f('MULTIPLY',ey.outputs[0],.062)); d=f('SQRT',f('ADD',f('MULTIPLY',ex,ex),f('MULTIPLY',ez,ez)))
    eye=f('MULTIPLY',f('SMOOTH_MIN',f('MAXIMUM',f('MULTIPLY',f('SUBTRACT',1.,d),9.),0),1.,.2),f('ADD',.55,f('MULTIPLY',d,.6)))
    q=f('SQRT',f('ADD',f('MULTIPLY',x,x),f('POWER',f('SUBTRACT',z,.012),2.))); arc=f('MAXIMUM',f('SUBTRACT',1.,f('DIVIDE',f('ABSOLUTE',f('SUBTRACT',q,.088)),.006)),0); low=f('LESS_THAN',z,-.052)
    b=t.nodes['Principled BSDF']; e=f('MULTIPLY',f('ADD',eye,f('MULTIPLY',f('MULTIPLY',arc,low),.8)),1.9); L(e,b.inputs['Emission Strength']); b.inputs['Emission Color'].default_value=(1.,.47,.08,1); return m
M['face']=face()

# ---------- shapes ----------
def obj(n,v,f,m,par=None,at=(0,0,0),rot=(0,0,0),smooth=True):
    d=bpy.data.meshes.new(n); d.from_pydata([tuple(map(float,p)) for p in v],[],f); d.update()
    if smooth: d.shade_smooth()
    return put(n,d,m,par,at,rot)
def put(n,d,m,par=None,at=(0,0,0),rot=(0,0,0)):
    if m and not d.materials: d.materials.append(M[m])
    o=bpy.data.objects.new(n,d); COL.objects.link(o); o.location=at; o.rotation_euler=rot
    if par: o.parent=par
    return o
def empty(n,par=None,at=(0,0,0),rot=(0,0,0)): return put(n,None,None,par,at,rot)
def sup(r,n,m,par=None,at=(0,0,0),rot=(0,0,0),k=26,shape=None):
    """a rounded solid: n=2 is an egg, n=4 a soft box"""
    g=np.linspace(-1,1,k+1); g=np.tan(g*pi/4); vs=[]; fs=[]; idx={}
    for a in range(3):
        for s in (-1,1):
            i0=len(vs)
            for i in range(k+1):
                for j in range(k+1):
                    p=[0,0,0]; p[a]=s; p[(a+1)%3]=g[i]; p[(a+2)%3]=g[j]; vs.append(p)
            for i in range(k):
                for j in range(k):
                    q=[i0+i*(k+1)+j,i0+(i+1)*(k+1)+j,i0+(i+1)*(k+1)+j+1,i0+i*(k+1)+j+1]; fs.append(q if s>0 else q[::-1])
    v=np.array(vs,float); v/=np.linalg.norm(v,axis=1)[:,None]; R=np.array(r); t=(np.abs(v/R)**n).sum(1)**(-1/n); v=v*t[:,None]
    if shape: v=np.array([shape(*p) for p in v])
    key={}; mp=[]; out=[]
    for p in np.round(v,6):
        q=tuple(p)
        if q not in key: key[q]=len(out); out.append(q)
        mp.append(key[q])
    return obj('s',out,[[mp[i] for i in f] for f in fs],m,par,at,rot)
def lathe(prof,m,par=None,at=(0,0,0),rot=(0,0,0),seg=48,a0=0,a1=2*pi,closed=False,smooth=True):
    full=abs(a1-a0-2*pi)<1e-6; n=len(prof); c=seg if full else seg+1; v=[]; f=[]
    for i in range(c):
        a=a0+(a1-a0)*i/seg
        for r,z in prof: v.append((r*math.sin(a),r*math.cos(a),z))
    for i in range(seg):
        for j in range(n if closed else n-1): f.append([i*n+j,i*n+(j+1)%n,((i+1)%c)*n+(j+1)%n,((i+1)%c)*n+j])
    return obj('l',v,f,m,par,at,rot,smooth)
def bar(r,L,m,par=None,at=(0,0,0),rot=(0,0,0),r2=None,seg=28,bulge=0):
    """a limb along -Z with round ends"""
    r2=r2 or r; p=[]; K=7
    for i in range(K+1): a=pi/2*i/K; p.append((r*math.sin(a)+1e-5,r*math.cos(a)))
    for i in range(1,8): t=i/8; p.append((r+(r2-r)*t+bulge*math.sin(pi*t),-L*t))
    for i in range(K+1): a=pi/2*i/K; p.append((r2*math.cos(a)+1e-5,-L-r2*math.sin(a)))
    return lathe(p,m,par,at,rot,seg)
def ring(R,w,h,m,par=None,at=(0,0,0),rot=(0,0,0),seg=96,a0=0,a1=2*pi):
    b=min(w,h)*.22; p=[(R-w/2+b,-h/2),(R+w/2-b,-h/2),(R+w/2,-h/2+b),(R+w/2,h/2-b),(R+w/2-b,h/2),(R-w/2+b,h/2),(R-w/2,h/2-b),(R-w/2,-h/2+b)]; return lathe(p,m,par,at,rot,seg,a0,a1,True,False)
def tor(R,r,m,par=None,at=(0,0,0),rot=(0,0,0),seg=72): return lathe([(R+r*math.cos(a),r*math.sin(a)) for a in np.linspace(0,2*pi,10,False)],m,par,at,rot,seg,closed=True)
def box(s,m,par=None,at=(0,0,0),rot=(0,0,0),bev=.0):
    x,y,z=[q/2 for q in s]; o=obj('b',[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)],[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],m,par,at,rot,False)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    return o
def slab(w,h,q,d,m,par=None,at=(0,0,0)):
    p=[(sx*(w/2-q)+q*math.cos(a),sz*(h/2-q)+q*math.sin(a)) for sx,sz,b in((1,1,0),(-1,1,1),(-1,-1,2),(1,-1,3)) for a in [pi/2*(b+i/8) for i in range(9)]]; n=len(p)
    return obj('slab',[(x,-d/2,z) for x,z in p]+[(x,d/2,z) for x,z in p],[list(range(n))]+[[i,n+i,n+(i+1)%n,(i+1)%n] for i in range(n)],m,par,at,(0,0,0),False)
def light(kind,at,to,size,power,c):
    l=bpy.data.lights.new('l','AREA'); l.shape='DISK' if kind=='d' else 'RECTANGLE'; l.size=size[0]; l.size_y=size[-1]; l.energy=power; l.color=c; o=bpy.data.objects.new('l',l); COL.objects.link(o); o.location=at; o.rotation_euler=(Vector(to)-Vector(at)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
key=lambda o,p,f,i=-1:o.keyframe_insert(p,frame=f,index=i)

# ---------- the robot guide ----------
def robot(at=(0,0,0),turn=0):
    R=empty('robot',None,at,(0,0,turn)); B={'root':R}
    hip=B['hip']=empty('hip',R,(0,0,.92)); sup((.155,.115,.10),3,'shell',hip); sup((.13,.10,.075),2.6,'joint',hip,(0,0,.095))
    for i in range(3): tor(.108-.004*i,.013,'joint',hip,(0,0,.125+i*.03))
    ch=B['chest']=empty('chest',hip,(0,0,.20))
    def torso(x,y,z): k=1+.33*(z+.02)/.24; return x*k,y*(1+.16*(z+.02)/.24)-.012*(z/.24),z
    sup((.205,.145,.235),3.1,'shell',ch,(0,0,.20),k=34,shape=torso)
    sup((.150,.05,.105),3.2,'navy',ch,(0,-.128,.255),(-.09,0,0))
    for s in (-1,1):  # an open book, lit, on the chest
        obj('bk',[(0,0,-.022),(s*.038,-.006,-.013),(s*.038,-.006,.027),(0,0,.018)],[[0,1,2,3] if s>0 else [3,2,1,0]],'line',ch,(0,-.187,.260),(-.09,0,0),False)
    lathe([(.222,-.004),(.226,0),(.222,.004)],'gold',ch,(0,0,.085)).scale=(.97,.67,1)
    for i in range(3): tor(.062,.012,'joint',ch,(0,.005,.45+i*.024))
    hd=B['head']=empty('head',ch,(0,0,.53)); H=empty('h',hd,(0,0,.165))
    sup((.262,.215,.195),3.3,'shell',H,k=36,shape=lambda x,y,z:(x*(1-.10*max(0,z)/.195),y*(1+.03*z/.195),z))
    f=sup((.222,.17,.146),3.6,'face',H,(0,-.068,-.012),k=36); B['face']=f
    fr=sup((.231,.16,.155),3.6,'gold',H,(0,-.063,-.012),k=36)
    for s in (-1,1):
        e=empty('ear',H,(s*.262,.01,-.005),(0,s*pi/2,0)); lathe([(1e-5,.045),(.05,.045),(.066,.034),(.07,.0),(.07,-.02)],'navy',e); tor(.058,.006,'line',e,(0,0,.043)); lathe([(1e-5,.05),(.026,.05),(.032,.044),(.032,.03)],'gold',e)
    for s in (-1,1):
        sh=B['sh%+d'%s]=empty('sh',ch,(s*.305,0,.33)); sup((.082,.09,.088),2.4,'shell',sh); tor(.056,.012,'joint',sh,(-s*.052,0,0),(0,pi/2,0)); lathe([(1e-5,.012),(.03,.012),(.036,0)],'gold',sh,(s*.078,0,0),(0,s*pi/2,0))
        bar(.043,.22,'joint',sh,(0,0,-.05)); bar(.057,.115,'shell',sh,(0,0,-.095),r2=.05,bulge=.004)
        el=B['el%+d'%s]=empty('el',sh,(0,0,-.31)); sup((.052,.055,.052),2.2,'joint',el); lathe([(1e-5,.058),(.022,.058),(.03,.05)],'gold',el,(0,0,0),(0,s*pi/2,0))
        bar(.046,.15,'shell',el,(0,0,-.075),r2=.056,bulge=.010); tor(.0555,.006,'line',el,(0,0,-.205)); bar(.030,.05,'joint',el,(0,0,-.255))
        h=B['hs%+d'%s]=empty('hs',B.setdefault('ha%+d'%s,empty('ha',el,(0,0,-.315)))); sup((.024,.046,.05),3,'shell',h,(0,0,-.022)); sup((.018,.04,.044),3,'joint',h,(-s*.010,0,-.022))
        fg=B['fi%+d'%s]=[]
        for i in range(4):
            y=-.036+i*.024; j=empty('f',h,(0,y,-.07),((i-1.5)*.07,0,0)); bar(.0108,.030,'joint',j); a=empty('f',j,(0,0,-.034)); bar(.0112,.022,'shell',a); b=empty('f',a,(0,0,-.027)); bar(.0100,.015,'shell',b); fg.append((j,a,b))
        th=empty('t',h,(0,-.046,-.006),(-.85,0,0)); bar(.012,.026,'joint',th); t2=empty('t',th,(0,0,-.032),(.35,0,0)); bar(.0112,.024,'shell',t2)
        lg=B['lg%+d'%s]=empty('lg',hip,(s*.085,0,-.05)); sup((.062,.066,.06),2.2,'joint',lg); bar(.066,.25,'shell',lg,(0,0,-.06),r2=.054,bulge=.008); sup((.05,.056,.05),2.2,'joint',lg,(0,0,-.40)); bar(.05,.24,'shell',lg,(0,0,-.46),r2=.05,bulge=.012); tor(.052,.006,'line',lg,(0,0,-.70)); sup((.066,.12,.05),2.8,'navy',lg,(0,-.035,-.79))
    return B
def pose(B,**k):
    for n,r in k.items(): B[n.replace('L','-1').replace('R','+1')].rotation_euler=r
def curl(B,s,a):
    for j,p,q in B['fi%+d'%s]:
        for o,w in ((j,.6),(p,1),(q,.8)): o.rotation_euler[1]=-s*a*w

# ---------- holograms ----------
def atom(par,at,R,m='holo'):
    E=empty('atom',par,at); sup((R*.2,)*3,2,'holo2',E,k=12)
    for i in range(3): r=empty('o',E,(0,0,0),(pi/2.6,0,i*pi/3)); tor(R,R*.014,'ice',r); a=i*2.1+.6; sup((R*.06,)*3,2,'cool',r,(R*math.sin(a),R*math.cos(a),0),k=8)
    return E
def core(at,R,film=False,turn=.25):
    """the Eduverse atom core: a nucleus of light, three tilted orbits and their electrons. In the film it opens and lets the camera through."""
    E=empty('core',None,at,(0,0,turn)); rn=random.Random(5); P=[]; N=22; X=empty('nuc',E)
    for i in range(N):
        z=1-2*(i+.5)/N; a=i*2.4; k=math.sqrt(1-z*z); d=Vector((k*math.cos(a),k*math.sin(a),z)); P.append((sup((R*.105,)*3,2,'nucA' if i%2 else 'nucB',X,d*R*.175,k=12),d))
    sup((R*.13,)*3,2,'core',X,k=12); H=[sup((R*.34,)*3,2,'halo',E,k=28)]; O=[]
    for i in range(3):
        o=empty('orb',E,(0,0,0),(pi/2-.18,i*pi/3+pi/6,0)); e=empty('o',o,(0,0,0)); e.scale=(1,.40,1); tor(R,R*.020,'ice',e,seg=128); tor(R*1.035,R*.007,'gold',e,seg=128)
        q=[]
        for j in range(2): b=sup((R*.062,)*3,2,'core' if j else 'amber',o,k=12); q.append((b,i*2.1+.7+j*pi))
        O.append((e,q))
    l=bpy.data.lights.new('core','POINT'); l.energy=520*R*R; l.color=(.10,.48,1.); l.shadow_soft_size=R*.35; L=bpy.data.objects.new('core',l); COL.objects.link(L); L.location=at; L.visible_camera=False; L.visible_glossy=False
    for e,q in O:
        for b,a in q:
            for f in (range(0,168,3) if film else (0,)): t=a+f*.055; b.location=(R*math.cos(t),.40*R*math.sin(t),0); key(b,'location',f)
    if film:
        for b,d in P:
            u=Vector((d.x,d.y*.3,d.z)); u=u.normalized() if u.length>.2 else Vector((.8,0,.6)); b.location=d*R*.175; key(b,'location',0); key(b,'location',58); b.location=u*R*1.75; key(b,'location',90); z=tuple(b.scale); key(b,'scale',58); b.scale=[q*.4 for q in z]; key(b,'scale',84)
        for o in (X.children[-1],H[0]): o.scale=(1,)*3; key(o,'scale',58); o.scale=(.001,)*3; key(o,'scale',72)
        for f,k in ((58,1),(90,2.6)): E.scale=(k,)*3; key(E,'scale',f)
        if at[2]>3:
            for f in (0,44): key(E,'location',f)
            E.location=(0,at[1],2.1); key(E,'location',80)
        for f in (0,20,40,58): X.rotation_euler=(0,0,f*.03); key(X,'rotation_euler',f)
    return E
def planet(at,R,rings=True,m='holo'):
    E=empty('pl',None,at,(.35,.2,0)); sup((R,)*3,2,m,E,k=24)
    for i in range(1,6): z=R*(i/3-1); tor(math.sqrt(R*R-z*z)*1.002,R*.006,'ice',E,(0,0,z))
    for i in range(6): tor(R*1.002,R*.006,'ice',E,(0,0,0),(pi/2,0,i*pi/6))
    if rings: tor(R*1.6,R*.014,'line',E); tor(R*1.78,R*.007,'line',E)
    return E
def net(at,R,par=None):
    """a small thinking network: three shells of points, joined"""
    E=empty('net',par,at); rn=random.Random(3); P=[]
    for q,n in ((1,20),(.55,10),(.12,2)):
        for i in range(n): z=1-2*(i+.5)/n; a=i*2.4; k=math.sqrt(1-z*z); P.append(Vector((k*math.cos(a)*R*q,k*math.sin(a)*R*q,z*R*q)))
    for i,p in enumerate(P): sup((R*(.05 if i%5 else .085),)*3,2,'cool' if i%5 else 'line',E,p,k=6)
    done=set()
    for i,p in enumerate(P):
        for j in sorted(range(len(P)),key=lambda j:(P[j]-p).length)[1:4]:
            e=(min(i,j),max(i,j))
            if e in done: continue
            done.add(e); d=P[j]-p; o=lathe([(R*.007,0),(R*.007,d.length)],'ice',E,p,seg=6); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    return E
def dna(at,h,r):
    E=empty('dna',None,at); n=30
    for i in range(n):
        a=i*.42; z=h*i/n; p=[(r*math.cos(a+q),r*math.sin(a+q),z) for q in (0,pi)]
        for q,mm in zip(p,('holo','holo2')): sup((r*.17,)*3,2,mm,E,q,k=8)
        bar(r*.03,2*r*.86,'ice',E,(p[0][0]*.86,p[0][1]*.86,z),(0,pi/2,a),seg=8)
    return E
def pane(w,h,at,rot,kind):
    """a sheet of light with something to read on it"""
    E=empty('pane',None,at,rot); box((w,.012,h),'glass',E,bev=.004); t=.012
    for a,b in (((w,t,t),(0,-.01,h/2)),((w,t,t),(0,-.01,-h/2)),((t,t,h),(w/2,-.01,0)),((t,t,h),(-w/2,-.01,0))): box(a,'ice',E,b)
    if kind=='bars':
        for i,v in enumerate((.3,.45,.4,.62,.78,.9)): box((w*.09,.02,h*.7*v),'line' if i==5 else 'ice',E,(-w*.36+i*w*.145,-.02,-h*.38+h*.35*v))
    elif kind=='ring':
        lathe([(h*.30,0),(h*.36,0)],'ice',E,(0,-.02,0),(pi/2,0,0),a0=0,a1=2*pi,smooth=False); lathe([(h*.29,.006),(h*.37,.006)],'line',E,(0,-.024,0),(pi/2,0,0),a0=.0,a1=4.9,smooth=False)
    elif kind=='wave':
        for q,mm in ((0,'line'),(1.6,'ice')):
            v=[];f=[]
            for i in range(61):
                x=-w*.42+w*.84*i/60; z=h*.26*math.sin(i*.26+q); v+=[(x,-.022,z-.008),(x,-.022,z+.008)]
                if i: f.append([2*i-2,2*i,2*i+1,2*i-1])
            obj('w',v,f,mm,E,smooth=False)
    elif kind=='text':
        for i in range(6): box((w*(.78 if i%3 else .5),.01,h*.035),'line' if i==0 else 'ice',E,(-w*(.39-(.39 if i%3 else .25))*1,-.02,h*.33-i*h*.13))
    elif kind=='tri':
        a=[(-w*.3,-h*.3),(w*.3,-h*.3),(-w*.3,h*.32)]
        for i in range(3):
            p,q=a[i],a[(i+1)%3]; L=math.dist(p,q); box((L,.012,.012),'line' if i==1 else 'ice',E,((p[0]+q[0])/2,-.02,(p[1]+q[1])/2),(0,-math.atan2(q[1]-p[1],q[0]-p[0]),0))
    return E

# ---------- the building ----------
YP=10.6; YC=25.; YB=36.
BK=[]
def books():
    pal=[(.05,.10,.30),(.42,.09,.06),(.55,.36,.10),(.08,.24,.20),(.55,.52,.46),(.20,.08,.18),(.10,.20,.42),(.35,.20,.10)]
    for i,c in enumerate(pal):
        for h,w in ((.27,.05),(.24,.035),(.30,.06)):
            M['bk']=mat('bk',c,.5,0,.15); d=box((w,.19,h),'bk',bev=.004); BK.append((d.data,w,h)); bpy.data.objects.remove(d)
def shelves(c,R,a0,a1,z0,rows,gap):
    for k in range(rows+1): ring(R+.14,.34,.035,'wood',None,(*c,z0+k*gap),seg=26,a0=a0,a1=a1)
    lathe([(R+.32,z0),(R+.32,z0+rows*gap)],'dark',None,(*c,0),seg=26,a0=a0,a1=a1)
    for a in (a0,a1): box((.05,.36,rows*gap+.04),'wood',None,(c[0]+(R+.14)*math.sin(a),c[1]+(R+.14)*math.cos(a),z0+rows*gap/2),(0,0,-a))
    for k in range(rows):
        lathe([(R+.0,z0+(k+1)*gap-.022),(R+.03,z0+(k+1)*gap-.022)],'warm',None,(*c,0),seg=20,a0=a0+.01,a1=a1-.01,smooth=False)
        a=a0+.02
        while a<a1-.02:
            if random.random()<.12: a+=random.uniform(.01,.05); continue
            d,w,h=random.choice(BK); a+=w/2/R; hh=random.uniform(.88,1.02)
            o=put('k',d,None,None,(c[0]+(R+.12)*math.sin(a),c[1]+(R+.12)*math.cos(a),z0+k*gap+.02+h*hh/2),(0,random.choice((0,0,0,0,.12)),-a)); o.scale[2]=hh; a+=w/2/R+.0004
def atrium():
    c=(0,1.); R=9.; books()
    lathe([(1e-5,0),(9.7,0)],'floor',None,(*c,0),seg=96,smooth=False)
    for r,w in ((2.3,.035),(4.6,.02),(6.9,.05)): ring(r,w,.012,'line',None,(*c,.002),seg=120)
    n=5; W=.27
    for s in (-1,1):
        for i in range(n):
            a=.36+i*(W+.045); x0,x1=(a,a+W) if s>0 else (-a-W,-a)
            shelves(c,R,x0,x1,.25,7,.44); shelves(c,R,x0,x1,3.95,6,.44)
            q=s*(a-.0225); E=empty('rib',None,(c[0]+(R-.02)*math.sin(q),c[1]+(R-.02)*math.cos(q),0),(0,0,-q)); box((.26,.5,8),'wall',E,(0,.1,4),bev=.05); box((.03,.02,7.2),'line',E,(0,-.16,3.9))
        A0,A1=(.3,1.95) if s>0 else (-1.95,-.3)
        ring(R-.35,1.0,.22,'wall',None,(*c,3.62),seg=60,a0=A0,a1=A1); ring(R-.87,.03,.05,'line',None,(*c,3.62),seg=60,a0=A0,a1=A1)
        lathe([(R-.80,3.74),(R-.80,4.55)],'glass',None,(*c,0),seg=60,a0=A0,a1=A1,smooth=False); ring(R-.80,.05,.05,'gold',None,(*c,4.57),seg=60,a0=A0,a1=A1)
    lathe([(R+.5,8.),(R+.5,6.6),(1e-5,9.4)],'dark',None,(*c,0),seg=96)
    for r,z,w,mm in ((6.6,7.5,.30,'top'),(4.3,7.9,.22,'top'),(2.2,8.2,.16,'line')): ring(r,w+.18,.16,'wall',None,(*c,z+.06),seg=120); ring(r,w,.05,mm,None,(*c,z-.05),seg=120)
    # the gate: three rings, one inside the other
    G=empty('gate',None,(0,YP-.7,2.35),(pi/2,0,0)); ring(2.75,.5,.7,'wall',G,seg=120); ring(2.46,.06,.74,'line',G,seg=120); ring(3.06,.10,.5,'gold',G,seg=120)
    g=empty('spin',G); 
    for i in range(12): a=i*pi/6; sup((.10,.05,.08),3,'navy',g,(2.75*math.sin(a),2.75*math.cos(a),.36),(0,0,-a),k=8); sup((.03,.03,.02),2,'ice',g,(2.75*math.sin(a),2.75*math.cos(a),.44),k=8)
    lathe([(2.95,0),(9.6,0)],'dark',G,(0,0,-.2),seg=96,smooth=False)
    return g
def corridor():
    box((5.6,YC-YP+2,.1),'floor',None,(0,(YP+YC)/2,-.053))
    for s in (-1,1): box((.05,YC-YP+1,.02),'line',None,(s*1.25,(YP+YC)/2,.008))
    n=9
    for i in range(n):
        y=YP+.7+i*(YC-YP-.6)/n; E=empty('arch',None,(0,y,1.9),(pi/2,0,0)); ring(2.5,.42,.5,'steel',E,seg=80); ring(2.27,.05,.30,'cool' if i%2 else 'line',E,seg=80)
    lathe([(2.72,-1),(2.72,YC-YP+1)],'wall',None,(0,YC+.5,1.9),(pi/2,0,0),seg=64)
def room(role):
    c=(0,(YC+YB)/2+1.); W=8.2
    box((22,YB-YC+6,.1),'floor',None,(0,(YC+YB)/2+1,-.05)); box((22,YB-YC+6,.2),'dark',None,(0,(YC+YB)/2+1,6.2))
    lathe([(2.55,0),(16,0)],'wall',None,(0,YC+.45,1.9),(pi/2,0,0),seg=80,smooth=False)
    for s in (-1,1):
        x=s*W
        for i in range(4):
            y=YC+1.6+i*2.75; box((.5,.35,6.2),'shell',None,(x,y-1.375,3.1),bev=.08); box((.02,.03,5.6),'line',None,(x-s*.26,y-1.375,3.1))
            box((.05,2.3,5.2),'sky',None,(x+s*.35,y,3.2)); box((.12,2.4,.06),'gold',None,(x+s*.1,y,.62))
    for i in range(4): y=YC+1.8+i*2.75; box((11.5,.35,.16),'wall',None,(0,y,6.0),bev=.05); box((11,.10,.03),'top',None,(0,y,5.9))
    # the board
    bw,bh=(7.6,4.1); B=empty('board',None,(0,YB,2.75)); 
    slab(bw+.34,bh+.34,.30,.30,'shell',B,(0,.16,0)); slab(bw+.12,bh+.12,.20,.30,'gold',B,(0,.13,0)); slab(bw,bh,.15,.30,'board',B,(0,.10,0))
    box((9.4,1.3,.16),'wall',None,(0,YB-.5,.08),bev=.04); box((9.4,.02,.03),'line',None,(0,YB-1.16,.10))
    for s in (-1,1): lathe([(1.0,0),(1.0,6.1)],'wall',None,(s*5.4,YB+.2,0),seg=40)
    if role in('film','school','exam','teacher'):
        for r in range(3):
            for i in range(4):
                x=(i-1.5)*2.35+(0 if abs(i-1.5)>1 else (i-1.5)*.0); x=x+(.55 if x>0 else -.55); desk((x,YB-3.3-r*2.35),r)
def desk(p,r):
    E=empty('desk',None,(*p,0),(0,0,-p[0]*.035)); sup((.78,.36,.035),5,'desk',E,(0,0,.76),k=18); sup((.79,.37,.012),5,'gold',E,(0,0,.735),k=18); bar(.05,.62,'joint',E,(0,.05,.70),r2=.06); lathe([(1e-5,.03),(.24,.03),(.26,0)],'joint',E,(0,.05,0))
    P=empty('scr',E,(0,.16,.99),(-.22,0,0)); sup((.36,.008,.20),9,'glass',P,k=14); box((.72,.008,.008),'ice',P,(0,0,-.2)); 
    for i in range(4): box((.5 if i%2 else .34,.004,.012),'ice',P,(-.05-(0 if i%2 else .08),-.011,.11-i*.06))
    s=empty('st',E,(0,-.62,0)); sup((.23,.22,.035),4,'navy',s,(0,0,.46),k=14); bar(.03,.40,'joint',s,(0,0,.43)); lathe([(1e-5,.02),(.2,.02),(.21,0)],'joint',s); K=sup((.23,.035,.19),4,'shell',s,(0,-.22,.80),(.12,0,0),k=14); bar(.02,.22,'joint',s,(0,-.21,.68),(-.1,0,0))
def seat(at,turn):
    E=empty('seat',None,(at[0],at[1],0),(0,0,turn)); sup((.46,.46,.17),4,'navy',E,(0,0,.33)); sup((.46,.14,.42),4,'navy',E,(0,.38,.62),(-.12,0,0))
    for s in(-1,1): sup((.11,.44,.24),4,'shell',E,(s*.47,.02,.42))
    lathe([(1e-5,.05),(.3,.05),(.32,0)],'gold',E)
def sky():
    m=bpy.data.materials.new('sky'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); N=t.nodes.new; c=N('ShaderNodeTexCoord'); s=N('ShaderNodeSeparateXYZ'); t.links.new(c.outputs['Object'],s.inputs[0]); r=N('ShaderNodeMapRange'); r.inputs[1].default_value=-2.6; r.inputs[2].default_value=2.6; t.links.new(s.outputs[2],r.inputs[0])
    v=N('ShaderNodeValToRGB'); e=v.color_ramp.elements; e[0].color=(.02,.30,.85,1); e[1].color=(.004,.012,.06,1); q=e.new(.35); q.color=(.012,.09,.36,1); t.links.new(r.outputs[0],v.inputs[0]); g=N('ShaderNodeEmission'); g.inputs[1].default_value=1.7; t.links.new(v.outputs[0],g.inputs[0]); o=N('ShaderNodeOutputMaterial'); t.links.new(g.outputs[0],o.inputs[0]); return m
def boardmat():
    m=mat('board',(.006,.018,.06),.5,Specular_IOR_Level=.12); t=m.node_tree; N=t.nodes.new; b=t.nodes['Principled BSDF']; c=N('ShaderNodeTexCoord'); g=N('ShaderNodeTexGradient'); g.gradient_type='SPHERICAL'; mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.20,1,.36); t.links.new(c.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],g.inputs[0])
    v=N('ShaderNodeValToRGB'); e=v.color_ramp.elements; e[0].color=(.004,.014,.07,1); e[1].color=(.016,.066,.25,1); t.links.new(g.outputs[1],v.inputs[0]); t.links.new(v.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1.15; return m
M['sky']=sky(); M['board']=boardmat()

# ---------- cameras and time ----------
W=S.world=bpy.data.worlds.new('w'); W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.010,.035,.14,1); W.node_tree.nodes['Background'].inputs[1].default_value=.55
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); COL.objects.link(cam); S.camera=cam; cd.sensor_fit='HORIZONTAL'
def look(p,t,lens,f=None,sx=0,sy=0):
    cam.location=p; cam.rotation_mode='QUATERNION'; cam.rotation_quaternion=(Vector(t)-Vector(p)).to_track_quat('-Z','Y'); cd.lens=lens; cd.shift_x=sx; cd.shift_y=sy
    if f is not None:
        for n in('location','rotation_quaternion'): key(cam,n,f)
        for n in('lens','shift_x','shift_y'): cd.keyframe_insert(n,frame=f)
def out(w,h,n):
    r=S.render; r.engine='CYCLES'; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; c=S.cycles; c.device='CPU'; c.samples=n; c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=5; c.diffuse_bounces=2; c.glossy_bounces=4; c.transparent_max_bounces=10; c.transmission_bounces=2; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=4; c.blur_glossy=.6; c.use_light_tree=True
    r.use_persistent_data=True; r.threads_mode='AUTO'; r.image_settings.file_format='PNG'; r.image_settings.color_depth='8'; r.image_settings.compression=30; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - High Contrast'; S.view_settings.exposure=.45
def wave(B,film):
    """hello with the right hand, then an open palm toward the gate"""
    pose(B,hsL=(0,0,-pi/2),shR=(-.35,-.16,0),elR=(-1.15,0,-.35),haR=(0,0,0)); curl(B,1,.30); curl(B,-1,.10)
    if not film: pose(B,shL=(-.35,1.05,0),elL=(0,1.75,0),haL=(0,.05,0),head=(.02,0,.0))
if MODE=='film':
    tall=A[2]=='tall'; f0,f1,st=map(int,A[3:6]); w=int(A[6]) if len(A)>6 else (540 if tall else 960); n=int(A[7]) if len(A)>7 else 32
    spin=atrium(); corridor(); room('film'); core((-.12,6.6,2.5),1.6,True) if not tall else core((0,6.6,3.4),1.15,True); B=robot((0 if tall else 1.12,.2,0),0 if tall else -.16); wave(B,1); at=atom(B['ha+1'],(0,-.03,-.35),.115); pl=planet((-3.3,5.2,4.0),.62); nt=net((3.7,4.6,3.9),.62)
    light('d',(-3.2,-4.2,4.6),(1.2,0,1.3),(1.5,1.5),150,(.72,.86,1.)); light('d',(4.2,1.8,3.4),(1.3,0,1.4),(1.2,1.2),420,(.10,.42,1.)); light('d',(-1.2,2.6,3.6),(1.2,0,1.5),(1.,1.),420,(.10,.55,1.))
    for y in (YC+3,YC+7.5): light('r',(0,y,5.7),(0,y+.2,0),(7,1.4),170,(.35,.62,1.))
    # the robot
    R=B['sh-1']; E=B['el-1']; Q=B['ha-1']; h=B['head']; ch=B['chest']
    for f,a,b,d in ((0,(-.35,1.0,0),(0,1.7,0),0),(8,(-.35,1.08,0),(0,2.0,0),.25),(15,(-.35,1.05,0),(0,1.45,0),-.25),(22,(-.35,1.08,0),(0,2.0,0),.25),(29,(-.35,1.05,0),(0,1.62,0),0),(40,(-.35,1.05,0),(0,1.62,0),0),(56,(.45,.95,0),(-.35,.25,0),0),(76,(.5,1.0,0),(-.3,.2,0),0)):
        R.rotation_euler=a;E.rotation_euler=b;Q.rotation_euler=(0,d,0)
        for o in(R,E,Q): key(o,'rotation_euler',f)
    for f,r in ((0,(0,0,0)),(12,(-.02,.09,0)),(28,(-.02,-.06,0)),(36,(0,0,0)),(42,(0,0,0)),(60,(0,0,-.6))): h.rotation_euler=r; key(h,'rotation_euler',f)
    for f,r in ((0,0),(42,0),(64,-.18)): ch.rotation_euler=(0,0,r); key(ch,'rotation_euler',f)
    v=M['face'].node_tree.nodes['eye'].outputs[0]
    for f,x in ((0,1),(4,1),(6,.1),(8,1),(46,1),(48,.1),(50,1)): v.default_value=x; v.keyframe_insert('default_value',frame=f)
    for o,k in((at,.05),(spin,.02),(pl,.012),(nt,.015)):
        o.rotation_euler=(0,0,0); key(o,'rotation_euler',0); o.rotation_euler=(0,0,k*166); key(o,'rotation_euler',166)
    if tall: path=[(0,(0,-3.6,1.45),(0,2,1.45),66,0,-.26),(42,(0,-3.6,1.45),(0,2,1.45),66,0,-.26),(64,(-.62,-1.3,1.6),(-.1,9,1.95),40,0,-.08),(84,(-.35,4.5,1.9),(0,14,2.2),36,0,0),(105,(0,12.5,2.0),(0,24,2.05),32,0,0),(127,(0,23.,1.95),(0,36,2.4),36,0,0),(149,(0,29.5,2.45),(0,36,2.75),44,0,0),(166,(0,32.6,2.75),(0,36,2.75),54,0,0)]
    else: path=[(0,(.10,-3.3,1.45),(.10,2,1.50),34,.0,0),(42,(.10,-3.3,1.45),(.10,2,1.50),34,0,0),(64,(-.35,-1.1,1.6),(0,9,1.95),28,0,0),(84,(-.2,4.5,1.9),(0,14,2.2),24,0,0),(105,(0,12.5,2.0),(0,24,2.05),20,0,0),(127,(0,22.6,1.95),(0,36,2.4),21,0,0),(149,(0,28.6,2.5),(0,36,2.75),25,0,0),(166,(0,30.1,2.75),(0,36,2.75),26,0,0)]
    for p in path: look(p[1],p[2],p[3],p[0],p[4],p[5])
    out(w,round(w*(16/9 if tall else 9/16)/2)*2,n); S.render.use_motion_blur=True; S.render.motion_blur_shutter=.45; S.render.fps=24
    for f in range(f0,f1+1,st):
        p='%s/%s_%03d.png'%(OUT,A[2],f)
        if os.path.exists(p): continue
        S.frame_set(f); S.render.filepath=p; bpy.ops.render.render(write_still=True)

elif MODE=='room':
    role=A[2]; w=int(A[4]) if len(A)>4 else 1280; n=int(A[5]) if len(A)>5 else 48; hall=role in('guest','parent'); atrium() if hall else None; corridor(); room('school'); G=0 if hall else YB
    for y in (YC+3,YC+7.5): light('r',(0,y,5.7),(0,y+.2,0),(7,1.4),130,(.35,.62,1.))
    # where the robot stands, which way it turns, and where the camera is
    P,T,C,V,Z=dict(school=((-.45,YB-4.75,0),.36,(1.15,YB-8.3,1.6),(.0,YB,2.0),27),exam=((.45,YB-4.75,0),-.36,(-1.15,YB-8.3,1.6),(-.0,YB,2.0),27),teacher=((-.75,YB-3.35,0),-2.55,(-2.9,YB-.95,1.75),(1.1,YC+1.2,1.45),24),
      parent=((1.0,.9,0),-.5,(-1.7,-3.6,1.5),(.35,6.,1.8),29),guest=((-.95,.4,0),.42,(1.5,-3.9,1.55),(-.35,8.,2.15),28))[role]
    B=robot(P,T); wave(B,0); p=Vector(P); c=Vector(C); d=(c-p).normalized(); q=Vector((-d.y,d.x,0)); q=q if q.dot(Vector((V[0]-P[0],V[1]-P[1],0)))>0 else -q
    for at,sz,pw,cl in ((p+d*2.6-q*1.6+Vector((0,0,2.4)),1.3,130,(.72,.86,1.)),(p-d*1.5+q*1.3+Vector((0,0,2.)),1.,300,(.10,.42,1.)),(p-d*1.3-q*1.3+Vector((0,0,2.2)),.9,220,(.10,.55,1.))): light('d',at,(p.x,p.y,1.3),(sz,sz),pw,cl).visible_glossy=False
    atom(B['ha+1'],(0,-.03,-.35),.115); F=lambda x,y,z:(x,YB+y,z)
    if role=='school': core(F(.45,-2.4,2.8),.72); planet(F(-3.0,-1.7,3.3),.55); pane(1.4,.95,F(2.65,-1.6,2.6),(0,0,.2),'tri')
    if role=='exam': pane(1.6,1.05,F(-.95,-2.2,2.7),(0,0,-.2),'bars'); pane(1.05,1.05,F(2.6,-1.4,3.1),(0,0,-.2),'ring'); pane(1.1,.9,F(-2.35,-1.5,2.7),(0,0,-.3),'text')
    if role=='teacher': pane(1.9,1.15,F(.95,-3.6,2.45),(0,0,2.75),'wave'); net(F(2.7,-4.6,2.7),.5)
    if role=='parent': core((0,6.6,2.5),1.35)
    if role=='parent': seat((-1.1,3.3,0),-.2); seat((.15,4.1,0),-.1); pane(1.3,.9,(-2.75,5.2,2.3),(0,0,-.05),'bars'); planet((4.7,5.4,3.5),.6)
    if role=='guest':
        for x,y in((.15,3.4),(3.1,4.3)): lathe([(1e-5,.62),(.62,.62),(.66,.58),(.60,.0)],'shell',None,(x,y,0)); tor(.6,.012,'line',None,(x,y,.625))
        core((.15,3.4,1.80),.95); dna((3.1,4.3,.80),1.9,.32); net((-3.6,5.6,3.5),.7)
    look(C,V,Z); out(w,round(w*9/32)*2,n); S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
