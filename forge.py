import bpy as b, os, json, math
from mathutils import Vector
root=os.path.dirname(os.path.abspath(__file__))
b.ops.wm.read_factory_settings(use_empty=True)
out={}
mats={}
def part(x,y,z,w,h,d,col,limb='body',tilt=0,tip=False):
    if tip:b.ops.mesh.primitive_cone_add(vertices=7,radius1=1,depth=2)
    else:b.ops.mesh.primitive_ico_sphere_add(subdivisions=2)
    o=b.context.object
    o.name=name+' '+limb
    o.location=(x+offset,z,y)
    o.scale=(w,d,h)
    o.rotation_euler[1]=tilt
    if col not in mats:
        m=b.data.materials.new(col)
        m.diffuse_color=tuple((int(col[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
        mats[col]=m
    o.data.materials.append(mats[col])
    b.context.view_layer.update()
    vs=[o.matrix_world@v.co for v in o.data.vertices]
    arr=out[name].setdefault(limb,[])
    arr.append([col,[round(a,4) for v in vs for a in (v.x-offset,v.z,-v.y)],[i for f in o.data.polygons for k in range(1,len(f.vertices)-1) for i in (f.vertices[0],f.vertices[k],f.vertices[k+1])]])
gold='edaf43'
black='171423'
cream='ffe4af'
for j,(name,c) in enumerate(zip('Loogan Shadow Fox Raccoon Boar Hyena Snake Eagle'.split(),'382935 21182f cd5222 777680 65352a ab7438 488345 533623'.split())):
    offset=j*4
    out[name]={}
    if j<2:
        trim='7833b3' if j else '007d78'
        part(0,1.17,0,.64,.83,.46,c)
        part(0,1.54,0,.91,.5,.48,c)
        part(0,1.98,-.18,.47,.51,.45,c)
        part(0,1.91,-.51,.39,.34,.19,'554044')
        part(0,1.79,-.65,.27,.17,.14,black)
        part(0,1.72,0,.65,.16,.59,trim)
        part(-.26,1.32,.48,.15,.52,.07,trim,tilt=-.42)
        part(0,1.5,.5,.18,.2,.06,gold)
        part(0,.85,0,.61,.14,.47,'844324')
        part(.44,.86,.32,.26,.24,.22,'a5562b')
        for s in [-1,1]:
            a='arm'+str(s)
            l='leg'+str(s)
            part(.82*s,1.31,0,.34,.58,.35,c,a,-s*.34)
            part(1*s,.78,-.12,.32,.48,.35,c,a)
            part(1*s,.48,-.24,.29,.27,.28,black,a)
            part(.76*s,1.65,0,.42,.22,.44,gold if not j else trim,a)
            part(.76*s,1.72,0,.4,.2,.42,'67402f',a)
            part(.33*s,.49,0,.27,.5,.3,c,l)
            part(.33*s,.15,-.14,.26,.16,.38,black,l)
            part(.16*s,2,-.69,.077,.052,.039,'ff2840' if j else gold)
            part(.19*s,2.09,-.65,.23,.08,.09,black,tilt=s*-.25)
            if j:part(.35*s,2.39,0,.16,.42,.16,gold,tilt=s*.4,tip=True)
    elif j==6:
        for i in range(13):part(math.sin(i*.7)*.24,.11+i*.054,math.cos(i*.7)*.24,.16,.14,.16,c if i%3 else gold)
        part(0,.9,-.26,.26,.19,.3,c)
        for s in [-1,1]:part(s*.13,.95,-.51,.05,.05,.05,gold)
    elif j==7:
        part(0,0,0,.21,.22,.52,c)
        part(0,.13,-.41,.21,.22,.23,cream)
        part(0,.09,-.64,.1,.1,.17,gold)
        for s in [-1,1]:
            for i in range(6):part(s*(.53+i*.09),0,i*.1-.24,.52,.055,.13,c if i<4 else black,'wing'+str(s))
    else:
        part(0,.59,0,.37,.41,.66,c)
        part(0,.79,-.53,.35,.34,.36,c)
        part(0,.7,-.83,.22,.16,.21,cream if j==2 else black)
        part(0,.74,-1,.11,.08,.08,black)
        for s in [-1,1]:
            part(.22*s,1.09,-.5,.16,.24,.14,c,tilt=s*.25,tip=True)
            if j==3:part(.16*s,.86,-.79,.18,.11,.09,black)
            part(.16*s,.87,-.87,.05,.05,.05,gold)
            for z in [-.36,.36]:part(s*.22,.29,z,.115,.3,.13,c,'leg'+str(s if z<0 else -s))
            if j==4:part(s*.23,.74,-.91,.069,.21,.07,cream,tilt=s*.3,tip=True)
            if j==5:
                for i in range(4):part(.33*s,.67,.17*i-.3,.06,.08,.07,black)
        if j in (2,3):
            for i in range(6):part(0,.55+i*.08,.55+i*.11,.16,.17,.17,(cream if j==2 else black) if i%2 else c)
b.ops.wm.save_as_mainfile(filepath=root+'/Hunters.blend',compress=True)
open(root+'/models.js','w').write('const models='+json.dumps(out,separators=(',',':')))
