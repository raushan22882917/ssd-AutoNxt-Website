#!/bin/zsh
# Cuts the silent loops of real footage used on the site from AutoNxt's own YouTube videos.
#   zsh scripts/film/footage.sh <folder with the downloaded <video id>.mp4 files>
# To download one: yt-dlp -f "bv*[height<=1080][ext=mp4]" -o "%(id)s.%(ext)s" "https://www.youtube.com/watch?v=<id>"
src=${1:?folder with the videos}; out=public/videos/real; pics=public/images/film/real
mkdir -p $out $pics
# name, poster second (in the loop), crop filter, then video:start:end for each shot
cut_clip() {
  local name=$1 at=$2 crop=$3; shift 3
  local -a ins; local f="" n=0
  for s in $@; do local p=(${(s.@.)s}); ins+=(-ss $p[2] -to $p[3] -i "$src/$p[1].mp4"); f+="[$n:v]${crop},scale=1280:720:flags=lanczos,setsar=1,fps=30,format=yuv420p[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do f+="[v$i]"; done
  f+="concat=n=$n:v=1,unsharp=5:5:0.4,split[a][b];[b]scale=854:480[c]"
  ffmpeg -v error -y $ins -filter_complex "$f" -map "[a]" -an -c:v libx264 -preset slow -crf 23 -movflags +faststart $out/$name.mp4 -map "[c]" -an -c:v libx264 -preset slow -crf 25 -movflags +faststart $out/$name-mobile.mp4 || return 1
  ffmpeg -v error -y -ss $at -i $out/$name.mp4 -frames:v 1 -c:v libwebp -quality 86 $pics/$name.webp
  ffmpeg -v error -y -ss $at -i $out/$name.mp4 -frames:v 1 -vf scale=854:-2 -c:v libwebp -quality 80 $pics/$name-mobile.webp
}
W="crop=iw:iw*9/16"          # already widescreen
Q="crop=720:405:280"         # square clip inside a wide frame, x offset; y is added per clip
cut_clip bales 0.6 $W UHtiUSmO27I@20.4@22.8 UHtiUSmO27I@23.0@26.2 &
cut_clip compost 3.6 $W UHtiUSmO27I@30.05@31.35 UHtiUSmO27I@31.5@33.0 UHtiUSmO27I@33.2@34.35 UHtiUSmO27I@34.5@38.2 &
cut_clip container 1.0 $W UHtiUSmO27I@50.2@53.6 &
cut_clip loader 1.0 $W UHtiUSmO27I@58.5@61.35 &
wait
cut_clip briquettes 1.2 "$Q:110" UHtiUSmO27I@61.5@64.8 UHtiUSmO27I@67.1@69.3 &
cut_clip grabber 2.6 $W ./-ke2qicRxOM@152.0@153.9 ./-ke2qicRxOM@154.0@155.8 &
cut_clip sugarcane 1.0 $W ./-ke2qicRxOM@148.05@150.6 ./-ke2qicRxOM@150.75@151.9 &
cut_clip tow 8.3 $W e_EoIdlBdsk@27.95@33.0 e_EoIdlBdsk@33.15@34.7 e_EoIdlBdsk@36.9@38.45 e_EoIdlBdsk@40.8@43.0 &
wait

# Home page hero
H=(UHtiUSmO27I@50.2@53.6 UHtiUSmO27I@20.4@22.8 UHtiUSmO27I@34.5@38.2 ./-ke2qicRxOM@154.0@155.8 UHtiUSmO27I@23.0@26.2)
cut_clip hero 1.2 $W $H
ffmpeg -v error -y -i $out/hero.mp4 -vf "crop=576:720,scale=720:900" -c:v libx264 -preset slow -crf 26 -movflags +faststart $out/hero-mobile.mp4
ffmpeg -v error -y -ss 1.2 -i $out/hero-mobile.mp4 -frames:v 1 -c:v libwebp -quality 80 $pics/hero-mobile.webp
