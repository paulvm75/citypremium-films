# Maisons v7: full render of both formats with the MAGI-2 inserts (gallery m6, jet takeoff m9), mix, 1.05x, compress.
set -e
cd /home/claude/mz
N=$(python3 -c "import json;print(int(json.load(open('mzmix_render.json'))['end']*30))")
one(){ m=$1
  python3 dumpmix.py $m
  python3 rseg.py $m 0 $N && mv seg_$m.mp4 mzvideo_$m.mp4
  python3 mix.py $m
}
one render & one render-portrait & wait
mkdir -p send
for s in 16x9 9x16; do ffmpeg -y -v error -i CityPremium_maisons_v3_$s.mp4 -filter_complex "[0:v]setpts=PTS/1.05,fps=30[v];[0:a]atempo=1.05[a]" -map "[v]" -map "[a]" -c:v libx264 -b:v 2000k -maxrate 2600k -bufsize 4000k -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart send/CityPremium_maisons_v7_$s.mp4; done
ls -la send/*v7*
echo PIPELINE_DONE
