"""kit.py · the wood's plants made light (Poly Haven, CC0: fern_02, dry_branches_medium_01, fetched by tools/props/ph.mjs): each one thing, its foot at nought, for pack.mjs"""
import bpy,sys,os
from mathutils import Matrix
O='/home/user/gm/wood/kit/'; P='/home/user/ph/'
W=[('fern_02',None,{'fern_02_b':('ferna',620),'fern_02_c':('fernb',600),'fern_02_a':('fernc',420),'fern_02_d':('fernd',430)}),('dry_branches_medium_01',None,'each:twig:420')]
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def out(objs,name,tri):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
    if len(objs)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; n=sum(len(p.vertices)-2 for p in o.data.polygons)
    if n>tri: m=o.modifiers.new('d','DECIMATE'); m.ratio=tri/n; bpy.ops.object.modifier_apply(modifier='d')
    co=[v.co for v in o.data.vertices]; lo=[min(c[i] for c in co) for i in range(3)]; hi=[max(c[i] for c in co) for i in range(3)]; o.data.transform(Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2])))
    bpy.ops.export_scene.gltf(filepath=O+name+'.glb',export_format='GLB',use_selection=True,export_yup=True,export_animations=False); print('kit',name,n,'->',sum(len(p.vertices)-2 for p in o.data.polygons),[round(hi[i]-lo[i],2) for i in range(3)])
def bring(id):
    reset(); bpy.ops.import_scene.gltf(filepath=P+id+'/'+id+'.gltf'); M=[o for o in bpy.data.objects if o.type=='MESH']; bpy.context.view_layer.update()
    for o in M: w=o.matrix_world.copy(); o.parent=None; o.data=o.data.copy(); o.data.transform(w); o.matrix_world=Matrix()
    for o in list(bpy.data.objects):
        if o.type!='MESH': bpy.data.objects.remove(o)
    return [o for o in bpy.data.objects if o.type=='MESH']
for k,(nm,tri) in {'fern_02_b':('ferna',620),'fern_02_c':('fernb',600),'fern_02_a':('fernc',420),'fern_02_d':('fernd',430)}.items():
    M=bring('fern_02'); out([o for o in M if o.name.startswith(k)],nm,tri)
for i in range(3): M=sorted(bring('dry_branches_medium_01'),key=lambda o:o.name); out([M[i]],'twig%d'%i,420)
M=bring('pachira_aquatica_01'); print([(o.name,len(o.data.polygons),[round(v,2) for v in o.dimensions]) for o in M])
print('SPLIT_DONE')
