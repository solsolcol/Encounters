import sys
R=sys.argv[1].rstrip('/')+'/'; p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read()
i=s.index("  /* (is his face in this picture at all?"); j=s.index("  /* A PICTURE THAT IS NOT HIS EYES (src/films/over.mjs",i)
s=s[:i]+"""  /* (so far off that his lighter body is drawn alone, nothing of his face is worked out: a third of what he takes of a picture) */
  function faced() { if (!P.head) return true; const E = K.camera.matrixWorld.elements; P.head.getWorldPosition(_v); return Math.tan((K.camera.fov || 72) * Math.PI / 360) / Math.tan(36 * Math.PI / 180) * Math.hypot(E[12] - _v.x, E[13] - _v.y, E[14] - _v.z) < 7.4; }
"""+s[j:]; open(p,'w',encoding='utf-8').write(s); print('ok')
