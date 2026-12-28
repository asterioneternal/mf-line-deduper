import subprocess, sys, time, os, resource, shutil
prog, test, exp = sys.argv[1], sys.argv[2], sys.argv[3]
for d in ('/input','/output'):
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
shutil.copy(test, '/input/')
before = resource.getrusage(resource.RUSAGE_CHILDREN)
t0=time.time()
p = subprocess.run(['node', prog])
after = resource.getrusage(resource.RUSAGE_CHILDREN)
cpu = (after.ru_utime-before.ru_utime)+(after.ru_stime-before.ru_stime)
id_ = os.path.basename(test)[:-3]
ok = open(f'/output/{id_}.out','rb').read() == open(exp,'rb').read()
print(f"{'OK ' if ok else 'WRONG'} cpu={cpu:.3f}s wall={time.time()-t0:.3f}s")
