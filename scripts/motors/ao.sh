# ao.sh p|b keys
S=${WORK:?folder with the source models}; M=$1; shift; B="/c/Program Files/Blender Foundation/Blender 5.2/blender.exe"
n=$(( ($#+2)/3 )); echo "$@" | tr ' ' '\n' | xargs -P 3 -n $n "$B" -b --factory-startup -P "$(cd "$(dirname "$0")" && pwd -W)"/ao.py -- $S/npz $M 2>&1 | grep -i "^AO\|error\|Trace\|assert"
[ $M = p ] && python - "$@" <<'P'
import sys
from PIL import Image,ImageDraw
k=sys.argv[1:];d=__import__('os').environ['WORK']+'/';s=Image.new('RGB',(1920,-(-len(k)//3)*195));w=ImageDraw.Draw(s)
for i,n in enumerate(k):
    for j in(0,1): s.paste(Image.open(d+f'npz/{n}{j}.jpg').resize((320,180)),((i%3)*640+j*320,i//3*195))
    w.text((i%3*640+4,i//3*195+182),n,fill='white')
s.save(d+'pv.jpg')
P
