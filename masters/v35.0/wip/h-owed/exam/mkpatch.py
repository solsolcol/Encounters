import pathlib
K=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/exam'); out=''
def new(f,q):
    L=f.read_text(encoding='utf-8').split('\n'); end=L[-1]==''; L=L[:-1] if end else L
    return f'diff --git a/{q} b/{q}\nnew file mode 100644\n--- /dev/null\n+++ b/{q}\n@@ -0,0 +1,{len(L)} @@\n'+''.join('+'+l+'\n' for l in L)+('' if end else '\\ No newline at end of file\n')
for f in sorted((K/'src').iterdir()): out+=new(f,'tools/exam/'+f.name)
(K/'exam-tools.patch').write_text(out,encoding='utf-8'); print(len(out))
