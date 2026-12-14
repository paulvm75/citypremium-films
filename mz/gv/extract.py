# Grades the two Higgsfield MAGI-2 inserts and writes frame sequences.
# r/<k>/f%04d.jpg full rate (25 fps source) for renders, p/<k>/f%04d.jpg half rate, smaller, for the page.
import subprocess, os, json
D = os.path.dirname(os.path.abspath(__file__))
G = {'g6': ('gal.mp4', 'huesaturation=colors=r+y:saturation=-0.85:strength=60,colorbalance=rs=-.04:bs=.05:rm=-.03:bm=.04', 900, 900),
     'p9s': ('jetB_72.mp4', 'huesaturation=colors=r+y:saturation=-0.5:strength=40,colorbalance=bs=.02', 1920, 1080),
     'p9c': ('jetB_24.mp4', 'huesaturation=colors=r+y:saturation=-0.5:strength=40,colorbalance=bs=.02', 1920, 1080),
     'p9f': ('jet.mp4', 'huesaturation=colors=r+y:saturation=-0.6:strength=40,colorbalance=bs=.03', 1080, 1080),
     'p9': ('jet.mp4', 'crop=1440:502:0:540,huesaturation=colors=r+y:saturation=-0.6:strength=40,colorbalance=bs=.03', 1032, 360)}
meta = {}
for k, (src, vf, w, h) in G.items():
    for sub, sc, fps, q in ((('r', 1, 72, 3),) if k == 'p9s' else (('r', 1, 24, 3),) if k == 'p9c' else (('r', 1, 25, 3), ('p', .62, 12.5, 6))):
        o = os.path.join(D, sub, k); os.makedirs(o, exist_ok=True)
        for f in os.listdir(o): os.remove(os.path.join(o, f))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'src', src), '-vf', f'{vf},fps={fps},scale={int(w*sc)//2*2}:{int(h*sc)//2*2}:flags=lanczos', '-q:v', str(q), os.path.join(o, 'f%04d.jpg')], check=True)
        meta.setdefault(k, {})[sub] = {'n': len(os.listdir(o)), 'fps': fps}
os.makedirs(os.path.join(D, 'v'), exist_ok=True)
vs = G['p9s'][1] + ',fps=48,scale=1280:720:flags=lanczos'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'src', 'jetB_72.mp4'), '-vf', vs, '-an', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-g', '12', '-movflags', '+faststart', os.path.join(D, 'v', 'p9s.mp4')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'src', 'jetB_72.mp4'), '-vf', vs, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-g', '12', os.path.join(D, 'v', 'p9s.webm')], check=True)
vf = G['p9c'][1] + ',scale=1280:720:flags=lanczos'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'src', 'jetB_24.mp4'), '-vf', vf, '-an', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-g', '12', '-movflags', '+faststart', os.path.join(D, 'v', 'p9c.mp4')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'src', 'jetB_24.mp4'), '-vf', vf, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-g', '12', os.path.join(D, 'v', 'p9c.webm')], check=True)
json.dump(meta, open(os.path.join(D, 'clips.json'), 'w'))
print(meta)
