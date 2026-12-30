#!/bin/zsh
# Cuts one showcase film per product from AutoNxt's own YouTube videos and photos. Nothing here is rendered or generated.
#   zsh scripts/film/showcase.sh <folder with the downloaded <video id>.mp4 files> [product...]
src=${1:?folder with the videos}; shift; only=($@); out=public/videos/real; pics=public/images/film/real
mkdir -p $out $pics
A=-ke2qicRxOM U=UHtiUSmO27I C=e_EoIdlBdsk D=we5u_QjR63o E=e1iwC60gzqw H=SfTdjd0yn6U I=-B81fpYZZqg K=oCO6Wqxv0yQ L=u2a1EoXayrk
# film <name> <poster second> <video:start:end[:crop]>...   crop: a number is the top edge of a widescreen window in an upright video
film() {
  local name=$1 at=$2 f="" n=0 l=""; shift 2; [[ -n $only && ${only[(r)$name]} != $name ]] && return
  local -a ins
  for s in $@; do
    local p=(${(s.:.)s}) c="crop=iw:iw*9/16"
    [[ $p[4] == <-> ]] && c="crop=1080:606:0:$p[4]"; [[ -n $p[4] && $p[4] != <-> ]] && c="crop=${p[4]//,/:}"
    ins+=(-ss $p[2] -to $p[3] -i "$src/$p[1].mp4")
    f+="[$n:v]$c,scale=1600:900:flags=lanczos,setsar=1,fps=30,format=yuv420p,eq=contrast=1.03:saturation=1.04[v$n];"; l+="[v$n]"; n=$((n+1))
  done
  encode $name $at "$f${l}concat=n=$n:v=1,unsharp=5:5:0.35" $ins
}
# photo <name> <poster second> <picture> <seconds a shot> <x:y:zoom:x:y:zoom>...: slow camera moves over a real photograph
photo() {
  local name=$1 at=$2 pic=$3 sec=$4 f="" n=0 l=""; shift 4; [[ -n $only && ${only[(r)$name]} != $name ]] && return
  local -a ins; local N=$((sec*30))
  for s in $@; do
    local p=(${(s.:.)s}) e="(0.5-0.5*cos(PI*on/${N}))"
    ins+=(-i $pic)
    local z="($p[3]+($p[6]-$p[3])*$e)"
    f+="[$n:v]crop='min(iw,ih*16/9)':'min(ih,iw*9/16)':0:0,scale=6400:3600:flags=lanczos,zoompan=z='$z':x='iw*($p[1]+($p[4]-$p[1])*$e)-iw/zoom/2':y='ih*($p[2]+($p[5]-$p[2])*$e)-ih/zoom/2':d=${N}:s=1600x900:fps=30,trim=end_frame=${N},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[v$n];"; l+="[v$n]"; n=$((n+1))
  done
  encode $name $at "$f${l}concat=n=$n:v=1" $ins
}
encode() {
  local name=$1 at=$2 graph=$3; shift 3
  ffmpeg -v error -y $@ -filter_complex "$graph,split[a][b];[b]scale=960:540[c]" -map "[a]" -an -c:v libx264 -preset medium -crf ${q:-23} -movflags +faststart $out/$name.mp4 -map "[c]" -an -c:v libx264 -preset medium -crf $((${q:-23}+3)) -movflags +faststart $out/$name-mobile.mp4 || { echo "FAILED $name"; return 1; }
  ffmpeg -v error -y -ss $at -i $out/$name.mp4 -frames:v 1 -c:v libwebp -quality 86 $pics/$name.webp
  ffmpeg -v error -y -ss $at -i $out/$name.mp4 -frames:v 1 -vf scale=960:-2 -c:v libwebp -quality 80 $pics/$name-mobile.webp
}

film film-x45h2 0.7 $A:174.25:175.45 $U:50.2:53.6 $A:5.1:6.5 $A:6.7:7.55 $E:0.5:3.5:655 $H:6:9:420 $U:20.4:22.8 $U:34.5:38.2 &
film film-x45c2 1.5 $A:45.6:49.3 $I:11.05:12.2:560 $I:20.25:21.4:300 $I:36.5:37.6:90 $I:9.5:10.9:240 $I:42.35:43.5:60 $I:37.8:39.5:400 $I:43.7:46.1:430 $I:48.9:51.3:130 &
photo film-h55c2 0.1 scripts/film/photos/h55c2.png 4 0.5:0.5:1:0.5:0.5:1.12 0.2:0.35:1.8:0.36:0.38:1.8 0.36:0.4:1.7:0.4:0.42:2 0.72:0.62:1.8:0.7:0.6:1.6 0.27:0.74:1.8:0.4:0.7:1.7 0.5:0.5:1.25:0.5:0.5:1 &
film film-x55c2 8.3 $C:27.95:33.0 $C:33.15:34.7 $C:36.9:38.45 $C:40.8:43.0 &
wait
film film-x55s2 0.4 $A:174.25:175.45 $U:51:53.6 $A:148.05:150.6 $K:13.3:16:655 $U:20.4:22.8 &
film film-x55s4 2 $E:0.5:4.6:655 $E:9:12:655 $U:30.05:31.35 $U:34.5:38.2 &
film film-x27v4 1 $H:28:33.2:420 $H:6:12:420 &
film film-x42c2 3 $L:12:23.8:236 $U:23:26.2 &
wait
film film-x42v2 1 $U:23:26.2 $U:50.2:53.6 $U:31.5:33 $U:33.2:34.35 $U:34.5:38.2 &
film film-bucket 2.4 $A:152:153.9 $A:154:156.2 &
film film-loader 1 $U:61.5:64.8:720,405,280,110 $U:58.5:61.35 $U:67.1:69.3:720,405,280,110 &
film film-catcher 1 $D:2:5.7:480 $D:6:11:480 $D:22:25:480 $D:30:38:480 &
wait
film charging 1 $A:157.6:160.9:1360,765,300,200 & 
film wheel 1 $K:6.2:7.9:200 & film lights 1 $H:6:12:420 &
photo fleet 0 scripts/film/dashboard.jpg 8 0.5:0.5:1:0.5:0.5:1.06 &
wait
# Industry pages
film industry 1 $U:50.2:53.6 $A:154:156.2 $A:45.6:49.3 $U:61.5:64.8:720,405,280,110 $C:36.9:38.45 $E:0.5:3.5:655 &
film ind-biomass 1 $A:154:156.2 $U:61.5:64.8:720,405,280,110 $A:152:153.9 $U:20.4:22.8 &
film ind-cement 0.8 $U:67.1:69.3:720,405,280,110 $U:61.5:64.8:720,405,280,110 &
film ind-construction 1 $U:58.5:61.35 $E:0.5:4.6:655 $E:9:12:655 &
photo ind-metal 0 scripts/film/photos/yard.webp 7 0.5:0.5:1:0.54:0.52:1.18 &
wait
# Dealer page: the handover at Jaywant Sugar Mill, Karad
J=kia8cxkaUJc
q=31 film handover 1 $J:18.95:21.7 $J:29.5:32.6 $J:17.72:18.4 $J:23.2:26.6 $J:33.5:37.2 &
wait
# About page: dated footage from the channel (2018, 2022, 2023)
Y18=49l-9nTQ13Q Y22=xY3O6NbLW98 Y23=_Kb_Q-A--vI
q=33 film about-2018 0.6 $Y18:92.3:95 $Y18:97:101.5 &
q=30 film about-2018-demo 1 $Y18:110.5:114.5 $Y18:116:121 &
q=28 film about-2022 1 $Y22:139:143:232 $Y22:126:130:232 $Y22:145:148:232 &
q=28 film about-2023 5 $Y23:28:40:480,266,0,107 $Y23:54:58:480,266,0,107 &   # the source is only 480p, so the page shows it small
wait
