set -e
cam(){ # clip de cámara 4K -> 1080x1920
  ffmpeg -v error -y -i src/$1.mov -vf "scale=1080:1920:flags=lanczos,fps=30$2" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p clip/c$1.mp4; }
scr(){ # grabación de pantalla -> 720 de ancho, con difuminado opcional "x:y:w:h"
  if [ -n "$2" ]; then IFS=: read x y w h <<< "$2"
    ffmpeg -v error -y ${3:+-t $3} -i src/$1.mp4 -filter_complex "[0:v]split[a][b];[b]crop=$w:$h:$x:$y,boxblur=luma_radius=20:luma_power=3:chroma_radius=10:chroma_power=3[bl];[a][bl]overlay=$x:$y,scale=720:-2,fps=30[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p clip/s$1.mp4
  else ffmpeg -v error -y ${3:+-t $3} -i src/$1.mp4 -vf "scale=720:-2,fps=30" -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p clip/s$1.mp4; fi; }
# (cámara ya convertida)
# 04: celular en trípode con el número en pantalla
# (04 ya convertido)
# (14 ya convertido)
scr 15 10:745:670:90
scr 16
scr 17 25:515:570:200
scr 18 270:440:350:120 20
echo listo
