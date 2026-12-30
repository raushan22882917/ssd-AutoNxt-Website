#!/bin/zsh
# Gallery covers and photos: real frames from the company's YouTube videos, saved as 1280x720 WebP.
# Usage: scripts/film/gallery.sh <folder with <youtube id>.mp4>
Y=$1; O=public/images/gallery; T=$(mktemp -d); mkdir -p $O
webp() { python3 -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=84,method=6)" $1 $O/$2.webp }
# frame <name> <video id> <second> [crop w:h:x:y]
frame() { ffmpeg -v error -y -ss $3 -i "$Y/$2.mp4" -frames:v 1 -vf "${4:+crop=$4,}scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" $T/$1.png && webp $T/$1.png $1 }
# trim <name> <picture> <crop>: removes burned-in text or black bars from a site picture
trim() { ffmpeg -v error -y -i $2 -vf "crop=$3" $T/$1.png && webp $T/$1.png $1 }
frame across-india -ke2qicRxOM 149 & frame puddling 9Px1KnfeBdY 26.4 & frame pumping 5zs9u3kO3Ws 27.6 1080:600:0:180 & frame arena De6GILDqbEI 23.4 1080:600:0:376 &
frame flag P0BaIDY3roY 23.3 1080:600:0:240 & frame tonnes-35 ba5zCMSQ-B8 11.3 1080:600:0:660 & wait
frame tug gTJTeoHxGgo 20.3 1080:600:0:660 & frame farmer iCzCNzaD6K0 23.8 1080:590:0:240 & frame road u2a1EoXayrk 12.5 1080:600:0:240 & frame round-bales we5u_QjR63o 20 1080:608:0:480 &
frame climb e1iwC60gzqw 3 1080:600:0:660 & frame tow e_EoIdlBdsk 36.9 & wait
frame dairy SfTdjd0yn6U 4 1080:608:0:620 & frame container UHtiUSmO27I 51 & frame jaywant-delivery kia8cxkaUJc 20 & frame bridge xY3O6NbLW98 143 1080:590:0:240 & frame demo 49l-9nTQ13Q 14 &
frame self-driving _Kb_Q-A--vI 40 480:266:0:106 & wait
frame tough IcpLfqWgpCY 36.7 720:405:0:300 & frame farmers vtemcJLL54k 58 600:338:240:330 & frame teaser oCO6Wqxv0yQ 1.2 1080:608:0:700 &
trim sugarcane-road public/images/products/x45h2/sideviewdoubletrolleyzoomed.webp 1143:470:0:0 & trim sugarcane-drone public/images/doubletrolleysidedroneview.webp 1100:440:20:40 & trim farmer-seat public/images/x45h2Image2.webp 1144:545:0:0 & trim backhoe public/images/videos/loader-backhoe-thumbnail.webp 560:315:80:60 & wait
