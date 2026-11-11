// Original vector room compositions. No downloaded art or runtime dependencies.
import { writeFile } from 'node:fs/promises';
import { roomDesigns } from '../src/levels/room-designs.js';
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const path=(d,fill,stroke='#493e45',sw=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const ellipse=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const group=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
function books(x,y,n=6) { return group(x,y,Array.from({length:n},(_,i)=>{const h=42+(i*17)%35; return rect(i*17,-h,15,h,['#8f6c68','#8b927e','#b69a71','#657a82'][i%4],2)+path(`M${i*17+3} ${-h+8}h9m-9 ${h-17}h9`,'none','#d1b995',2);}).join('')); }
function plant(x,y,s=1) { return group(x,y,path('M-30-45H30L22 0H-22Z','#9b7662')+path('M0-44V-136M0-66Q-58-124-51-93T0-66M0-91Q62-142 48-107T0-91M0-111Q-39-155-28-139T0-111','#657e6b','#53675a',4),s); }
function jar(x,y,s=1,color='#a39b86') { return group(x,y,rect(-21,-57,42,57,color,9)+rect(-23,-64,46,13,'#786556',3)+rect(-13,-37,26,20,'#c9bea1',2)+path('M-7-28H7','none','#777263',2),s); }
function chest(x,y,w=200,h=130) {return group(x,y,ellipse(w/2,h+6,w*.6,15,'#342f3933')+path(`M0 0Q${w/2} -33 ${w} 0V${h}H0Z`,'#7c6556')+path(`M0 17H${w}M24 0v${h}M${w-24} 0v${h}`,'none','#b3996f',7)+rect(w/2-12,17,24,26,'#bda778',3));}
function desk(x,y,w,h=190,color='#896b60') {return group(x,y,ellipse(w/2,h,w*.58,23,'#332c352b')+path(`M20 5v${h}h17L48 5M${w-20} 5v${h}h-17L${w-48} 5`,color)+path(`M-14 0 8-24H${w-10}L${w+14} 0v19H-14Z`,color)+path(`M-12 0H${w+12}M40 35H${w-40}v47H40Z`,'none','#bc9b7c',3)+ellipse(w/2,55,6,4,'#d1b585'));}
function frame(x,y,w,h,content) {return group(x,y,rect(0,0,w,h,'#a78e6b',5)+rect(9,9,w-18,h-18,'#4f5557',3)+content);}
function rug(x,y,w,h,color='#92757b'){return ellipse(x,y,w/2,h/2,'#463b4030')+ellipse(x,y-4,w/2-5,h/2-5,color)+`<ellipse cx="${x}" cy="${y-4}" rx="${w/2-20}" ry="${h/2-16}" fill="none" stroke="#c4aa8c" stroke-width="4" stroke-dasharray="9 5"/>`;}
function arch(x,y,w,h){return path(`M${x} ${y+h}V${y+w/2}Q${x+w/2} ${y-w/2} ${x+w} ${y+w/2}V${y+h}Z`,'#59667b','#9a8991',12)+path(`M${x+w/2} ${y+6}V${y+h}M${x} ${y+h*.55}H${x+w}`,'none','#a39a9f',8);}
const palettes={wizard:['#75687e','#343c58','#7b6a78'],alchemy:['#939b87','#596d69','#817969'],victorian:['#776b76','#49404f','#74626a'],spaceship:['#80939f','#3c5668','#667c8a'],collector:['#8a8272','#414e55','#76695d'],pirate:['#8a6a50','#3e3430','#6d5443'],winter:['#9a7f66','#4a3c36','#a8957e'],egypt:['#c8a874','#6d5236','#b39468'],underwater:['#4f8aa0','#173a52','#b8a47c'],toyshop:['#c9a7a0','#5d4a5a','#9b7f6a'],observatory:['#3a4a6e','#141c32','#5a5462']};
function base(d){const [wall,dark,floor]=palettes[d.theme]; return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="960" viewBox="0 0 1200 960"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="${wall}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="${floor}"/><stop offset="1" stop-color="${dark}"/></linearGradient><radialGradient id="light"><stop stop-color="#f5ddae" stop-opacity=".24"/><stop offset="1" stop-color="#f5ddae" stop-opacity="0"/></radialGradient><pattern id="wallpaper" width="50" height="65" patternUnits="userSpaceOnUse"><path d="M25 4Q6 20 25 40Q44 20 25 4M25 40v21" fill="none" stroke="#d4be9a" opacity=".14"/></pattern></defs><rect width="1200" height="960" fill="url(#wall)"/><path d="M0 650 1200 600V960H0Z" fill="url(#floor)"/><path d="M0 650 1200 600M0 710l1200-39M0 800l1200-29M0 900l1200-9M160 643 30 960M450 632 400 960M750 618 820 960M1030 607 1190 960" stroke="#d0bfa1" stroke-width="2" opacity=".18"/><path d="M0 0 55 40v610L0 700ZM1200 0l-40 40v560l40 72Z" fill="#272c3629"/>`;}
function wizard(){return arch(334,48,430,250)+Array.from({length:17},(_,i)=>ellipse(357+i*22,85+(i*37)%125,2,2,'#e2d5b8')).join('')+
// Crescent and star-chart, tall asymmetric book cabinet, telescope, desk and trunks.
path('M625 92q-58 12-21 62-66-6-42-49Z','#d8c8a1','none')+
rect(55,79,213,454,'#594c60',9)+rect(69,94,185,421,'#3f3e51',5)+path('M66 245h190M66 506h190M82 93v424M242 93v424','none','#a89078',10)+books(79,143,9)+books(172,490,4)+
desk(343,556,497,187,'#8e756c')+path('M329 556 395 497H825L854 556Z','#a48b7b')+rect(670,227,128,12,'#b0a2a0')+books(500,527,6)+jar(726,538,.6,'#8a9e9a')+
path('M963 365v275M985 365l64 275M977 365l-90 275','none','#ac987c',9)+path('M945 305h156l-25 61H930Z','#827a86')+
chest(977,620,166,139)+chest(669,772,180,114)+desk(86,756,147,102)+rug(451,812,421,170,'#877380')+
path('M860 140 1065 185 1040 259 835 218Z','#b5a489')+path('M875 159l153 44m-113-35 12 63m-59-35 137 34','none','#746f80',3)+
plant(1112,825,.7)+plant(44,695,.65)+ellipse(586,400,490,380,'url(#light)');}
function alchemy(){return rect(0,0,1200,650,'url(#wallpaper)')+
arch(510,25,226,195)+rect(73,83,156,169,'#4c605b',20)+rect(73,242,167,16,'#b0aa8d')+
desk(278,316,253,175,'#8c927b')+desk(916,335,222,179,'#8c927b')+
path('M61 489h190v174H61Z','#82786b')+ellipse(155,489,96,25,'#aaa48a')+path('M70 534h173M69 612h175','none','#aeb0a1',9)+
desk(350,567,493,220,'#939881')+path('M336 567 406 498H830L857 567Z','#a7ab93')+books(559,543,5)+jar(492,538,.8)+
path('M259 31v155q0 38 47 38h176M918 43v128q0 49-81 49h-80M785 57v357','none','#ae916e',17)+
path('M300 231v38M456 230v41M833 232v187','none','#c7b597',6)+
ellipse(867,462,68,80,'#a7b8a4')+path('M843 386v-42h45v44M867 542v45','none','#becab4',8)+
rect(989,621,168,22,'#a0ad9f',6)+path('M1006 642v131h139V642','none','#627b76',8)+ellipse(1015,784,15,15,'#465e5c')+ellipse(1139,784,15,15,'#465e5c')+
chest(78,777,175,108)+chest(665,768,178,130)+rug(464,817,290,117,'#7f8d7d')+
plant(307,718,.8)+path('M1093 42v121m48-121v121','none','#9d967d',3)+plant(1117,183,.8)+frame(803,40,126,134,books(18,116,5))+ellipse(608,395,450,390,'url(#light)');}
function victorian(){return rect(0,0,1200,650,'url(#wallpaper)')+
// Fireplace is the architectural focus, with mirror, grandfather clock and moonlit bay.
rect(355,254,450,322,'#88767a',9)+rect(382,290,395,286,'#514550',80)+path('M400 573v-113q155-211 358 0v113Z','#343b47')+path('M448 555q-15-66 46-82-15 42 38 82M589 555q-21-98 27-120-5 54 67 120','#a97e6a','none')+path('M328 248h499v28H328Z','#baa68e')+
frame(470,30,218,192,`<ellipse cx="109" cy="93" rx="85" ry="72" fill="#8b9c9c"/>`)+
rect(77,100,166,315,'#5b5055',27)+ellipse(159,173,57,58,'#c0ae91')+path('M158 138v36l29 16M145 269v98','none','#786957',6)+ellipse(145,345,25,35,'#aa9470')+rect(69,275,177,16,'#ad977f')+
arch(936,62,202,261)+path('M902 47h43v296l-76 53ZM1135 44h48v355l-73-58Z','#886676')+
// Upholstered chairs and curved settee, rather than shelves.
path('M327 558V407q69-59 144 0v155l-16 149h-33l-7-97h-54l-7 97h-30Z','#8b6c78')+path('M321 503q75-26 155 0v57H321Z','#b09495')+
path('M696 581V457q79-45 163 0v113h43v106H672V572Z','#768583')+path('M688 577h185v43H688Z','#9aa39b')+
desk(66,540,195,149,'#786672')+desk(965,620,184,143,'#786672')+chest(73,818,199,101)+rug(631,831,574,192,'#947a7b')+
frame(798,48,96,141,ellipse(48,66,24,39,'#9d8a7c'))+books(283,697,4)+plant(1120,824,.55)+ellipse(614,435,360,300,'url(#light)');}
function spaceship(){return path('M0 0h1200v580H0Z','#627c8b')+
// Panoramic observation window, angled consoles, cockpit seat and exposed service bay.
path('M254 48h653l-76 222H308Z','#213c54','#b0bec4',12)+ellipse(600,168,115,87,'#73979b')+ellipse(573,145,89,64,'#8eafad')+path('M310 66 860 249','none','#d1d8bc',2)+
Array.from({length:24},(_,i)=>ellipse(281+(i*73)%570,69+(i*29)%156,2,2,'#dce2d8')).join('')+
path('M55 226 265 220l36 71H58Z','#a8b9bd')+rect(74,130,176,62,'#345365',7)+
path('M315 303h260l-40 131H292Z','#8b9fa9')+path('M686 199h170l44 164H680Z','#8b9fa9')+
path('M942 331h211v147H937Z','#93a6af')+rect(944,73,205,157,'#355364',16)+path('M958 113h163m-153 28h117m-117 28h143','none','#8eb6b6',7)+
rect(64,386,189,212,'#4b6575',17)+rect(79,489,165,20,'#9dabb1',4)+path('M77 401h155M83 570h142','none','#aec1bd',5)+
path('M370 572V414q95-53 178 0v158l-20 171h-44l-7-111h-69l-6 111h-41Z','#435d71')+path('M366 542h190v57H366Z','#9baeb9')+
desk(684,511,188,221,'#7b94a0')+rect(729,344,122,92,'#314d62',7)+path('M743 386h26l11-23 15 40 14-16h25','none','#95c4b5',4)+
chest(978,623,172,131)+chest(673,768,174,120)+chest(73,779,177,104)+
path('M294 20v503q0 167-29 265H30M918 22v680q0 100 212 100','none','#3c5665',11)+path('M910 30v667q0 120 225 117','none','#bca380',5)+
path('M293 810h256v92H293Z','#526e7b')+path('M308 827h226m-226 17h226m-226 17h226m-226 17h226','none','#8ba2a8',3)+ellipse(612,458,530,460,'url(#light)');}
function collector(){return rect(0,0,1200,650,'url(#wallpaper)')+
// Recessed display niches, giant wall map, globes and a central curiosity table.
arch(58,45,198,216)+arch(640,28,208,206)+rect(58,244,198,20,'#b09d7a')+rect(640,226,208,20,'#b09d7a')+
frame(292,50,295,239,path('M22 26 95 45 154 25 262 80 230 150 163 188 98 170 32 211Z','#a7a083','#797f75',3)+path('M29 93h231M28 155h228M101 20v185M184 22v189','none','#c3b491',2))+
desk(303,314,251,139)+books(459,292,4)+
ellipse(1031,172,102,97,'#8d9d92')+path('M946 117q127 20 166 107M949 225q34-131 141-132','none','#b8b28e',5)+path('M931 58q-32 198 161 214','none','#af9870',9)+desk(944,319,176,230)+
rect(57,369,226,222,'#5d645e',9)+rect(69,509,205,17,'#a29674')+books(78,425,9)+
desk(349,581,490,191,'#8a7b68')+path('M335 581 409 497H824L852 581Z','#a09177')+books(567,550,4)+jar(695,552,.7)+
chest(976,620,177,137)+chest(70,789,181,114)+chest(646,789,201,123)+rug(466,837,348,168,'#927c74')+
frame(868,44,85,142,ellipse(41,62,24,34,'#b1a184'))+plant(1163,895,.7)+plant(21,653,.7)+
path('M317 647 283 718h70ZM297 718v38M338 718v38','#aba48b')+ellipse(610,426,490,365,'url(#light)');}
// Levels 7–12. Same surface grid as the earlier rooms, distinct set pieces per theme.
const stars=(n,x,y,w,h,c='#e6e2cf')=>Array.from({length:n},(_,i)=>ellipse(x+(i*97)%w,y+(i*53)%h,2,2,c)).join('');
const shelf=(x,y,w,c='#a07f58')=>rect(x,y,w,16,c,3)+path(`M${x+14} ${y+16}l10 22M${x+w-14} ${y+16}l-10 22`,'none','#5b4636',5);
const faint=(svg,opacity)=>`<g opacity="${opacity}">${svg}</g>`;
function pirate(){return Array.from({length:20},(_,i)=>path(`M${i*62} 0V630`,'none','#2c241f',3)).join('')+
// Captain's cabin: portholes, hanging lantern, ship wheel, chart table, barrel and sea chests.
[156,744].map(x=>ellipse(x,130,80,80,'#6b5440')+ellipse(x,130,62,62,'#3b6f8a')+path(`M${x-60} 146q30-14 60 0t60 0`,'none','#b7d3dc',3)+path(`M${x} 70V190M${x-62} 130H${x+62}`,'none','#8f7552',6)).join('')+
shelf(60,232,200)+shelf(650,214,190)+shelf(330,300,220)+books(345,298,7)+path('M600 0v52','none','#6d5a44',3)+group(600,52,path('M-18 0h36l-4 46h-28Z','#e7c46e','#6d5a44',3))+
group(1032,160,`<circle r="78" fill="none" stroke="#8a6440" stroke-width="14"/><circle r="22" fill="#b88b52"/>`+path('M0-104V104M-104 0H104M-74-74 74 74M74-74-74 74','none','#8a6440',10))+shelf(940,318,190)+
group(80,480,path('M10 0h130q16 90 0 180H10Q-6 90 10 0Z','#8a6440')+path('M2 40h146M0 140h150','none','#56483a',8))+
desk(349,581,490,191,'#6f4f3a')+path('M335 581 409 497H824L852 581Z','#86624a')+path('M450 512h270l-12 46H438Z','#d9c79a','#8b6b4f',2)+path('M470 530q60-16 120 4t100-6','none','#8b6b4f',2)+
path('M870 360q150 120 320 0','none','#c9b58c',8)+path('M870 360l-20-40M1190 360l10-40','none','#6d5a44',4)+
chest(976,620,177,137)+chest(70,789,181,114)+chest(646,789,201,123)+rug(466,837,348,168,'#7a4f45')+ellipse(610,426,490,365,'url(#light)');}
function winter(){return Array.from({length:11},(_,i)=>path(`M0 ${30+i*58}H1200`,'none','#5a4535',6)).join('')+
// Mountain lodge: snowy window, stone fireplace, armchair, table, woodbox and sled.
arch(300,40,320,250)+stars(26,320,90,280,180,'#f4f4f0')+path('M330 290l50-90 50 90M450 290l60-120 60 120','#5d7a63','none')+rect(290,268,340,18,'#c9b08a',4)+
rect(640,250,320,330,'#8c8478',10)+rect(690,330,220,250,'#3a3432',60)+path('M730 560q-10-60 40-70-10 40 30 70M800 560q-20-80 30-100 0 50 40 100','#d9813f','none')+rect(620,236,360,22,'#a0805e',4)+
shelf(60,222,200,'#a0805e')+shelf(940,340,200,'#a0805e')+books(80,220,8)+path('M1000 60v240M1060 60v240','none','#c9b08a',10)+
path('M70 600V420q90-60 190 0v180l-14 120h-30l-6-80h-90l-6 80h-30Z','#8b5a4c')+path('M64 520q100-30 202 0v60H64Z','#a8746a')+
desk(349,581,490,191,'#7a5a44')+path('M335 581 409 497H824L852 581Z','#91705a')+
group(976,620,rect(0,0,177,137,'#6f5443',6)+Array.from({length:6},(_,i)=>ellipse(30+(i%3)*58,30+Math.floor(i/3)*60,26,24,'#a0805e')).join(''))+
chest(646,772,190,120)+desk(86,756,147,102,'#7a5a44')+rug(451,812,421,170,'#9a5a52')+path('M840 880h220q30 0 30-30','none','#6a5446',8)+ellipse(600,420,500,380,'url(#light)');}
function egypt(){return Array.from({length:11},(_,i)=>path(`M0 ${60+i*56}H1200`,'none','#8f7148',3)).join('')+Array.from({length:60},(_,i)=>path(`M${(i%10)*120+(Math.floor(i/10)%2)*60} ${60+Math.floor(i/10)*112}v56`,'none','#8f7148',3)).join('')+
// Pharaoh tomb: hieroglyph band, columns, niches, painted wall, plinth and burial chests.
Array.from({length:30},(_,i)=>group(20+i*40,14,i%3?path('M0 0h14v14H0Z','none','#3d5a7a',3):ellipse(7,7,7,7,'#3d5a7a'))).join('')+
arch(58,45,198,216)+arch(640,28,208,206)+rect(58,244,198,20,'#9a7a4c')+rect(640,226,208,20,'#9a7a4c')+
frame(292,60,295,229,path('M60 190V80l30-20 30 20v110M160 190V60h40v130','#c9a24f','#2d4f7c',3)+ellipse(230,80,20,20,'#b5463e'))+shelf(320,300,240,'#9a7a4c')+
[900,1140].map(x=>rect(x,40,70,560,'#b39468',6)+path(`M${x-12} 40h94l-14 30H${x+2}Z`,'#6f9a7a')).join('')+shelf(940,318,190,'#9a7a4c')+
rect(57,369,226,222,'#8f7148',9)+rect(69,509,205,17,'#c8a874')+jar(110,500,.9,'#c9a24f')+
rect(349,520,490,80,'#8f7148',4)+path('M380 520q10-60 60-60h300q50 0 60 60Z','#c9a24f','#6d5236',3)+path('M460 470h260','none','#2d4f7c',6)+
rect(976,560,177,90,'#a68a5e',6)+chest(70,789,181,114)+chest(646,789,201,123)+
[0,1,2].map(i=>rect(300+i*40,770+i*40,300-i*80,40,'#b39468',2)).join('')+ellipse(610,426,490,365,'url(#light)');}
function underwater(){return faint(Array.from({length:6},(_,i)=>path(`M${150+i*180} 0h60l-${120-i*10} 640h-40Z`,'#cfeaf0','none')).join(''),.08)+
// Sunken ship: shafts of light, broken hull, mast, rocks, coral, seaweed and bubbles.
path('M300 640 360 300q240-90 520 0l60 340Z','#5c4634')+Array.from({length:6},(_,i)=>path(`M${330+i*10} ${360+i*50}H${910-i*10}`,'none','#3c2e24',6)).join('')+
path('M700 0v520','none','#5c4634',22)+path('M610 160h180','none','#5c4634',12)+
[[150,250,110],[1030,330,100],[1060,630,120]].map(([x,y,r])=>ellipse(x,y,r,r*.45,'#41606e')+ellipse(x,y-10,r*.8,r*.3,'#5b7d88')).join('')+
path('M60 520q60-90 110-10 40-60 80 10Z','#d96a6a','#a64b4b',3)+
[80,260,880,1150].map((x,i)=>path(`M${x} 900q-30-80 0-160t0-160`,'none','#5f8f63',10+i%2*4)).join('')+
chest(70,780,181,114)+group(670,690,path('M0 0h130q14 60 0 120H0q-14-60 0-120Z','#7a5a3e')+path('M-4 30h138M-4 90h138','none','#4a3a2c',6))+
rug(466,837,348,168,'#c2ae84')+stars(40,40,40,1120,560,'#d7eef5')+ellipse(610,426,490,365,'url(#light)');}
function toyshop(){return faint(Array.from({length:24},(_,i)=>rect(i*50,0,25,640,'#d9bdb6')).join(''),.35)+
// Toy workshop: wall shelves, shop window, workbench, toy chest, train track and hanging mobile.
shelf(50,212,220,'#b88b62')+shelf(320,290,240,'#b88b62')+shelf(940,322,210,'#b88b62')+
arch(620,30,250,210)+rect(620,214,250,18,'#b88b62')+
[[110,198,'#d4544a'],[170,198,'#4f8fb0'],[400,276,'#e8c35a'],[460,276,'#7aa86a'],[1000,308,'#d97a5a'],[1080,308,'#8a6f9e']].map(([x,y,c])=>rect(x-18,y-36,36,36,c,4)).join('')+
path('M1000 0v80M960 80h80','none','#8a7f74',3)+[[960,120],[1040,110]].map(([x,y])=>path(`M${x} 80V${y}`,'none','#8a7f74',2)+ellipse(x,y+10,12,12,'#e8c35a')).join('')+
rect(57,369,226,222,'#9b6f5a',9)+rect(69,509,205,17,'#d0a988')+
desk(349,581,490,191,'#a5795a')+path('M335 581 409 497H824L852 581Z','#b88b62')+path('M460 540h40v-24h30v24h40','none','#6a5446',4)+ellipse(720,540,30,10,'#a8a29a')+
chest(976,620,177,137)+group(70,780,rect(0,0,170,110,'#b88b62',4)+path('M0 0l170 110M170 0 0 110','none','#8a5a3a',5))+chest(646,772,190,120)+
`<ellipse cx="466" cy="830" rx="190" ry="70" fill="none" stroke="#6a5446" stroke-width="10"/><ellipse cx="466" cy="830" rx="190" ry="70" fill="none" stroke="#c9b08a" stroke-width="4" stroke-dasharray="6 14"/>`+ellipse(610,426,490,365,'url(#light)');}
function observatory(){return path('M0 0h1200v360Q600 -40 0 360Z','#0f1730')+stars(60,40,20,1120,300,'#f1e9c8')+path('M560 0h80l20 320h-120Z','#1b2a50','#5a6a8e',4)+
// Old observatory: domed ceiling, opening slit, great telescope, star map, globe stand and desks.
path('M0 360Q600 -40 1200 360','none','#8a7a5e',14)+shelf(60,232,200,'#8a7a5e')+shelf(330,300,220,'#8a7a5e')+shelf(640,214,200,'#8a7a5e')+books(345,298,7)+
group(560,520,path('M0 0 300-260 340-220 40 40Z','#a88a5a','#5a4636',4)+ellipse(320,-240,30,46,'#7c95b0'))+path('M560 520l-60 120M600 540l40 100','none','#5a4636',10)+
frame(80,60,190,150,stars(14,20,20,150,110,'#e8d79a')+path('M30 40l40 20 40-10 30 30','none','#e8d79a',2))+
ellipse(1031,172,90,86,'#2f4a74')+path('M946 130q127 20 166 90M949 220q34-120 141-122','none','#d6b24f',4)+path('M931 60q-32 190 161 206','none','#af9870',9)+desk(944,319,176,230,'#6a5a4e')+
rect(57,369,226,222,'#4a4054',9)+rect(69,509,205,17,'#8a7a5e')+books(78,425,9)+
desk(349,581,490,191,'#6a5a4e')+path('M335 581 409 497H824L852 581Z','#7c6a5c')+path('M440 520h160l-10 30H430Z','#d6c89a')+
chest(976,620,177,137)+chest(70,789,181,114)+chest(646,789,201,123)+rug(466,837,348,168,'#4e5a7a')+ellipse(610,426,490,365,'url(#light)');}
const compositions={wizard,alchemy,victorian,spaceship,collector,pirate,winter,egypt,underwater,toyshop,observatory};
for(const design of roomDesigns){
 let art=base(design)+compositions[design.theme]();
 // Small surrounding props add search texture. Keep the authored target center clear.
 for(let i=0;i<design.clutter;i++){
   const [x,y]=design.zones[i%design.zones.length];
   const side=i%2?1:-1;
   const dx=side*(73+(Math.floor(i/12)%2)*20);
   const px=Math.max(24,Math.min(1176,x*1200+dx));
   const py=y*960+41+(Math.floor(i/24))*6;
   const s=.38+(i%3)*.07;
   if(design.theme==='spaceship') art+=group(px,py,rect(-22,-45,44,45,['#8d9e9f','#9ca5a7','#81929c'][i%3],5)+rect(-15,-33,30,17,'#4d6c7d',2)+path('M-12-7H12','none','#bdd0b4',3),s);
   else if(design.theme==='underwater') art+=group(px,py,i%2?ellipse(0,-12,26,14,'#56707a')+ellipse(-4,-16,16,7,'#6f8b94'):path('M0 0-22-20Q0-40 22-20Z','#d9b9a0'),s);
   else if(i%4===0) art+=books(px-17,py,3);
   else if(i%4===1) art+=jar(px,py,s,['#a89b88','#8e9d92','#a796a0'][i%3]);
   else if(i%4===2) art+=group(px,py,path('M-22-27H20L26 0H-26Z','#a89d86')+path('M-22-27 0-39 20-27M0-39V0','none','#796d60',2),s);
   else art+=group(px,py,ellipse(0,-8,26,8,'#b6a68b')+ellipse(0,-9,16,4,'#8a8c7b'),s);
 }
 art+=`<path d="M0 0H1200V960H0Z" fill="none" stroke="#2e3440" stroke-opacity=".22" stroke-width="18"/></svg>`;
 await writeFile(new URL(`../assets/${design.id}.svg`,import.meta.url),art);
}
console.log(`${roomDesigns.length} distinct authored room compositions generated.`);
