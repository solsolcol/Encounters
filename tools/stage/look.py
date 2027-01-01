"""bpy: look.py -- <out folder> <glb> ...: each model photographed from three-quarters in front, by Cycles on this processor, with its real size, triangles and pictures written beside it"""
import bpy,sys,os,math,time,mathutils
A=sys.argv[sys.argv.index('--')+1:]; out=A[0]; os.makedirs(out,exist_ok=True)
for f in A[1:]:
    t=time.time(); n=os.path.basename(f)[:-4]; 
    if os.path.exists(out+'/'+n+'.jpg'): continue
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
    try: bpy.ops.import_scene.gltf(filepath=f)
    except Exception as e: print(n,'NO',str(e)[:80]); continue
    M=[o for o in s.objects if o.type=='MESH']; dg=bpy.context.evaluated_depsgraph_get(); lo=mathutils.Vector((1e9,)*3); hi=-lo; tri=0
    for o in M:
        e=o.evaluated_get(dg); m=e.to_mesh(); m.calc_loop_triangles(); tri+=len(m.loop_triangles); e.to_mesh_clear()
        for c in o.bound_box:
            p=o.matrix_world@mathutils.Vector(c)
            for i in range(3): lo[i]=min(lo[i],p[i]); hi[i]=max(hi[i],p[i])
    d=hi-lo; c=(lo+hi)/2; r=d.length/2 or 1
    cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera=cam; cam.data.angle=math.radians(35); v=mathutils.Vector((0.75,-1.0,0.45)).normalized(); cam.location=c+v*r/math.sin(math.radians(16.5)); cam.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler(); cam.data.clip_end=1e6; cam.data.clip_start=r*0.01
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0.75,0.85,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=0.7
    L=bpy.data.objects.new('l',bpy.data.lights.new('l','SUN')); L.data.energy=3.2; L.rotation_euler=(0.7,0.35,0.5); s.collection.objects.link(L)
    s.render.engine='CYCLES'; s.cycles.samples=24; s.cycles.use_denoising=True; s.cycles.max_bounces=4; s.render.resolution_x=480; s.render.resolution_y=300; s.view_settings.view_transform='AgX'; s.render.image_settings.file_format='JPEG'; s.render.filepath=out+'/'+n+'.jpg'; bpy.ops.render.render(write_still=True)
    print('LOOK',n,'size %.2f x %.2f x %.2f'%tuple(d),'tri',tri,'meshes',len(M),'mats',len(bpy.data.materials),'pics',[tuple(i.size) for i in bpy.data.images if i.size[0]][:6],'%.0fs'%(time.time()-t),flush=True)
