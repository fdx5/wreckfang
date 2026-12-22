S=${WORK:?folder with the source models}
echo "$@" | tr ' ' '\n' | xargs -P 6 -I{} python $(dirname "$0")/conv.py $S/glb $S/npz {} 2>&1 | grep -v "^  "
