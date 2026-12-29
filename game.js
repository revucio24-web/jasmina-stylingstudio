const $=s=>document.querySelector(s),p=(d,f='none',s='#502e42',w=1.6)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>',e=(x,y,r,f,h=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'"/>',B=s=>s+'<g transform="translate(300 0) scale(-1 1)">'+s+'</g>',A=(x,y,k,s)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>',svg=(v,s)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+v+'">'+s+'</svg>'
const colors=['#ed87a9','#a893ed','#7ab7e4','#76c9ae','#ffd16c','#fff4df','#be344c','#37344e'],names=['Kleider','Oberteile','Röcke & Hosen','Schuhe','Taschen','Haare','Extras'],items=['Rosalie|Sternennacht|Sommer|Gala|Ballerina|Herzchen','Shirt|Bluse|Pullover|Herzshirt|Rüschen|Hoodie','Faltenrock|Jeans|Maxirock|Tüllrock|Shorts|Schlaghose','Ballerinas|Stiefel|Sneaker|Riemchen|Cowboy|High-Tops','Ohne|Bonbon|City|Perle|Briefchen|Herztasche','Wellen|Dutt|Bob|Locken|Zöpfe|Glatt','Ohne|Schleife|Brille|Krone|Blumen|Herzclip'].map(x=>x.split('|'))
let who=0,t=0,S=[0,1,0,3,1,0,1],T=[0,5,2,6,6,0,0],hair=['#673837','#d58e53','#332536','#9e483b','#eec17c','#eee1d4','#b576a9','#302439'],tones=['#ffead9','#ffe0c5','#ffcea9','#edb78e','#e5a377','#d38a5e','#bf7952','#ac6648','#98503b','#80432f','#673727','#4d2a22'],toneId=()=>T[12]??[2,8,1,5,3,6,4][who],skin=()=>tones[toneId()]
const bow=c=>p('M0 0Q-32 -27 -22 6Q-20 15 0 3Q27 21 24 -7Q22 -20 0 0',c)+e(0,1,6,'#653346')+e(0,0,4,c),heart=c=>p('M0 8C-25 -9 -6 -15 0 -6C6 -15 25 -9 0 8',c,'none'),flower=Array.from({length:5},(_,i)=>'<g transform="rotate('+72*i+')">'+e(0,-5,4,'#fffaf1')+'</g>').join('')+e(0,0,3,'#ffb737')
function back(i,c){
let y=[249,138,155,227,144,266][i]
return (i==1?e(150,28,40,c,28):'')+p('M80 89Q78 12 150 14Q222 12 220 89L226 '+y+'Q150 '+(y+25)+' 74 '+y+'Z',c)+B([0,3,4].includes(i)?Array.from({length:6},(_,j)=>e(86-9*Math.sin(j*1.6),76+j*28,i==3?36:20,c,31)).join(''):'')
}
let mode=4,F,looks=[]
const labels=['Augen','Nase','Mund','Ausdruck'],options=[
['Glanz','Sportlich','Rund','Mandel','Sanft','Groß'],
['Fein','Stups','Gerade','Rund','Klein','Sommersprossen','Breit','Markant','Himmelsnase'],
['Lippen','Lächeln','Lachen','Kuss','Staunen','Schmunzeln'],
['Entspannt','Fröhlich','Zwinkern','Überrascht','Ernst','Verlegen']]
const eyes=['#824d38','#563337','#58818b','#788648','#3073ac','#7160a0','#397455','#33262a']
labels.unshift('Looks')
labels.push(labels.shift())
options[0].push('Sternchen','Katzenblick','Honig','Klar','Rehaugen','Flügel')
options[2].push('Strahlen','Rosé','Grinsen','Pfirsich','Frech','Sanft')
options[3].push('Verträumt','Neugierig','Übermütig','Glücklich','Cool','Nachdenklich')
const looksNames='Sonnig|Zart|Beere|Frisch|Honig|Sternklar|Ruhig|Frech|Sommer|Sanft|Mutig|Morgenrot|Verliebt|Fröhlich|Wach|Zauber|Lässig|Pfirsich|Wolkig|Flieder|Kichernd|Cool|Träumerisch|Funkeln'.split('|')
const presets=[[6,5,6,0,0],[4,1,7,5,2],[7,0,0,0,5],[9,2,1,7,4],[8,5,9,0,0],[6,1,2,3,4],[1,2,11,0,7],[11,4,10,2,1],[10,5,8,9,3],[2,3,7,5,0],[9,0,5,4,6],[3,4,6,0,1],[5,1,3,5,0],[0,0,8,1,2],[10,2,4,3,4],[11,5,7,9,5],[1,0,5,10,1],[8,1,9,5,2],[4,3,11,11,4],[7,4,3,7,5],[2,5,2,8,1],[9,2,8,10,7],[3,1,0,6,6],[6,0,6,2,3]]
function portrait(f){
let i=S[5],c=hair[T[5]]
return (S[7]?'':mane(i,c))+face(i,c,true,f)+(S[7]?part(7):i>=0||S[8]?frontArt(S[8],hair[T[13]??T[5]]):'')+part(6)
}
const noseTypes=[
[4.2,4.6,5.7,5.2,114,4.7],[2.8,5.4,6.8,6.3,112.3,5.4],[6.4,5.5,6.3,5.6,115.5,5],
[3.8,6.8,6.6,8.2,114.4,6.6],[2.4,4.4,4.2,4.8,113.3,4.2],[3.3,5,6,6.1,113.5,5.2],
[5.2,7.5,5.1,8.9,114.8,7.5],[7.3,5.7,7.5,6.5,116,5.5],[3.1,5,7.4,5.7,111.2,5.1]]
function bridge(n,x,y){
let [rise,width,tip,r,cy,wing]=noseTypes[n]
let curve=(a,b,w,h)=>Math.exp(-(((Math.abs(x)-a)/w)**2+((y-b)/h)**2))
return rise*curve(0,103,width,14)+tip*curve(0,cy,r,5.4)+2.5*curve(wing,cy+1.6,3.2,3.4)-.75*curve(wing*.76,cy+3,1.9,1.25)
}
function noseArt(n){
let [rise,width,tip,r,cy,wing]=noseTypes[n]
let freckles=n==5?B([[130,111],[138,114],[135,109],[142,111],[128,115],[133,114],[123,112],[143,108]].map(([x,y],i)=>e(x,y,.58+i%3*.15,'#75361c85')).join('')):''
return freckles+B(e(150-wing*.79,cy+3,wing*.23,'#51212279',.66)+e(150-wing*.79,cy+3,wing*.34,'#7c3b2921',1.1))+e(150,cy-1.6,r*.35,'#fff4db36',1.14)
}
function noseCard(n){
let c=document.createElement('canvas');c.width=240;c.height=154
let ctx=c.getContext('2d'),im=ctx.createImageData(240,154),rgb=skin().slice(1).match(/../g).map(x=>parseInt(x,16))
for(let y=0;y<154;y++)for(let x=0;x<240;x++){
let X=x/6-20,Y=y/6+99
let dx=(bridge(n,X+.25,Y)-bridge(n,X-.25,Y))*2,dy=(bridge(n,X,Y+.25)-bridge(n,X,Y-.25))*2
let light=.73+.27*(1+.33*dx+.62*dy)/Math.hypot(1,dx,dy)
let off=(x+y*240)*4
for(let k=0;k<3;k++)im.data[off+k]=rgb[k]*light
im.data[off+3]=255
}
ctx.putImageData(im,0,0)
return '<span style="display:block;height:74%;aspect-ratio:240/154;max-width:100%;margin:auto auto 4px;overflow:hidden;border-radius:14px;background:center/100% 100% url('+c.toDataURL()+')">'+svg('130 99 40 25.67',noseArt(n)).replace('<svg ','<svg style="width:100%;height:100%" preserveAspectRatio="none" ')+'</span>'
}
function features(c,f=F,plain=false){
let [a,n,m,x,h]=f,ink='#422335',rose=toneId()>=8?'#652c2a':'#ae5a4b',iris=eyes[h]
let brow=lastBrow=['M108 85Q121 78 134 84','M108 85Q120 76 134 83','M108 86Q120 81 134 79','M108 82Q121 73 134 82','M107 80L134 87','M109 87Q126 84 134 79','M109 84Q121 81 134 84','M108 81Q116 77 134 83','M107 84L133 81','M110 84Q119 76 133 81','M109 84L133 85','M108 85Q128 85 134 78'][x]
let lid=['M103 91Q106 97 111 94Q124 85 136 98','M108 94Q120 90 135 95','M109 96Q120 82 135 96','M103 90Q115 89 136 98','M109 98Q122 89 135 98','M105 88Q108 94 111 92Q125 82 138 97','M103 89L109 94Q122 80 136 96','M101 90Q110 94 118 92Q129 90 136 99','M107 92Q123 84 136 97','M108 94Q120 88 136 95','M105 88L110 94Q123 81 136 97','M100 87Q105 96 114 92Q127 87 136 98'][a]
let r=[10,7,10,8,7,12,11,9,10,8,11,9][a],ry=[12,8,11,9,7,13,12,8,11,9,13,10][a]
let contour='M106 99Q121 '+(100-ry*1.77)+' 138 100Q123 '+(100+ry*1.44)+' 106 99Z'
let eye=p(contour,'#fff8f1','#9d635f',.85)+e(123,99,r*.82,'#392330',ry*.81)+e(123,99,r*.74,iris,ry*.72)+e(123,99,r*.47,ink,ry*.54)+e(120,96,r*.22,'white')+e(126,102,1.25,'white')+p('M104 95Q107 99 110 96Q121 '+(100-ry*1.42)+' 138 100','none',ink,a==1?2:2.35)+p('M109 93Q120 '+(96-ry*1.48)+' 136 94','none','#743a453d',1)
eye+=p('M'+(123-r*.6)+' '+(100+ry*.58)+'q'+r*.6+' 4 '+r*1.2+' 0','none','#ffffff66',1.5)
if([6,7,10,11].includes(a))eye+=p('M111 93L106 87M115 91L112 85','none',ink,2)
if(a==6)eye+=p('M127 96L128 100L132 101L128 102L127 106L126 102L122 101L126 100Z','white','none')
if(x==6)eye=p('M108 98Q122 109 136 98','none',ink,3)
if(x==10)eye='<g transform="translate(0 26) scale(1 .74)">'+eye+'</g>'
let shut=p('M108 102Q121 90 135 102','none',ink,3)
let nose=noseArt(n)
let mouth=[p('M136 131Q144 126 150 129Q156 126 164 131Q151 145 136 131','#cf5267','#a64951')+p('M136 131Q150 134 164 131','none','#852241',1)+p('M146 135H153','none','#ffffffaa',1),p('M139 131Q150 139 161 131','none',rose,2.4),p('M136 129Q150 133 164 129Q151 153 136 129','#97354b','none')+p('M139 131Q150 134 161 131','none','white',3),p('M146 128Q159 129 150 133Q159 138 145 138','none','#cb485f',3),e(150,134,5,'#863443',6),p('M140 134Q155 136 160 129','none',rose,2.5),p('M137 130Q150 134 163 130Q150 149 137 130','white','#c64d65',2),p('M140 132Q150 126 160 132Q150 144 140 132','#ea7783','none')+e(150,135,3,'#ffdedb',1),p('M138 131Q155 139 163 127Q156 148 138 131','white',rose),p('M139 131Q150 140 161 131','none','#e77469',4),p('M139 131Q151 138 161 130','none',rose,2)+e(155,136,4,'#e9657d',5),p('M143 133Q150 136 157 133','none',rose,2)][m]
let ocular=v=>'<g transform="translate(126 97) scale(.85 .76) translate(-122 -100)">'+v+'</g>'
return B(Array.from({length:10},(_,i)=>e(118,111,18-i,x==5||x==9?'#e4586a0a':'#d3575905',10-i*.85)).join('')+(plain?'':p(brow,'none','#50303a',a==1?3.3:2.3)))+(x==2||x==8?ocular(shut)+'<g transform="translate(300 0) scale(-1 1)">'+ocular(eye)+'</g>':B(ocular(x==1||x==9?shut:eye)))+nose+(plain&&chosen(0)?.[2]?'':'<g transform="translate(0 -3)">'+mouth+'</g>')
}
function editFace(){
buttons('#modes',labels,mode,i=>{mode=i;$('article').scrollTop=0})
buttons('#colors',mode?[]:eyes.map(()=>''),F[4],i=>F[4]=i)
$('#colors').querySelectorAll('button').forEach((b,i)=>{let label='Augenfarbe '+(i+1);b.style.background=eyes[i];b.title=label;b.setAttribute('aria-label',label)})
if(mode==4)return buttons('article',presets.map((f,i)=>render('53 -8 194 184',portrait(f)).replace('<svg ','<svg style="overflow:hidden" ')+looksNames[i]),presets.findIndex(f=>f.join()==F.slice(0,5).join()),i=>F=[...presets[i],F[5]||[],F[6]??1])
buttons('article',options[mode].map((v,i)=>{
let f=F.slice();f[mode]=i
if(mode==1)return noseCard(i)+v
if(mode==0)f[3]=0
return render(['98 74 104 42','121 103 58 22','125 121 50 26','95 65 110 86'][mode],features(hair[T[5]],f)).replace('<svg ','<svg style="overflow:hidden" ')+v
}),F[mode],i=>{F[mode]=i;if(mode==0&&[1,6,9].includes(F[3]))F[3]=0})
}
function choose(i){
looks[who]={S,T,F}
who=i
if(looks[i])({S,T,F}=looks[i])
else resetLook()
}
function face(i,c,covered=false,style=F){
let f=skin(),iris=['#824d38','#563337','#58818b','#788648'][who]
return B(e(93,105,14,f,17))+p('M90 90C90 -1 210 -1 210 90C210 130 174 156 150 157C126 156 90 130 90 90',f)+features(c,style)+(who==3?'':B(e(90,119,5,'#ffda78')+e(90,126,4,'white',6)))+(covered||i<0?'':p(i%2?'M88 89Q81 14 150 16Q218 15 212 90Q176 78 151 43Q135 75 88 89':'M86 96Q70 19 146 14Q217 10 214 98Q181 80 175 50Q145 87 100 76L90 112Z',c))
}
let serial=0
function render(v,s){
let id='g'+(++serial),defs='',map={}
s=s.replace(/fill="(#[0-9a-f]{6})"/gi,(_,c)=>{
if(!map[c]){
let key=id+'x'+c.slice(1)
map[c]='url(#'+key+')'
let tint=n=>'rgb('+c.slice(1).match(/../g).map(a=>Math.round(parseInt(a,16)*(1-Math.abs(n))+Math.max(0,n)*255)).join(',')+')'
defs+='<radialGradient id="'+key+'" cx="38%" cy="28%" r="74%">'+[.19,.10,.045,0,0].map((n,j)=>'<stop offset="'+[0,38,64,91,100][j]+'%" stop-color="'+tint(n)+'"/>').join('')+'</radialGradient>'
}
return 'fill="'+map[c]+'"'
}).replaceAll('stroke="#502e42"','stroke="none"')
return svg(v,'<defs>'+defs+'</defs>'+s)
}
items[0].push('Wolke','Abendrot','Dahlie','Märchen','Tennis','Satin','Lavendel','Prinzessin','Kirschblüte','Perle','Schneeflocke','Rumba')
items[5].push('Doppeldutt','Pixie','Meerjungfrau','Seitenschopf','Afro','Langer Bob','Flechtzöpfe','Löwenmähne','Ballerina','Pony','Korkenzieher','Rapunzel','Kurz & lockig','Hoher Pferdeschwanz','Halboffen','Fischgrätzopf','Wasserfall-Wellen','Boxer-Braids','Stufenschnitt','Undercut','Messy Bun','Box Braids','Space-Zöpfe','Pagenkopf')
items[1].push('College','Cardigan','Matrosin','Blümchen','Kapuzenpulli','Bolero')
items[2].push('Cargohose','Stufenrock','Capri','Wickelrock','Sternenrock','Ballonrock')
colors.push('#984e68','#bd875e','#41939d','#ec633b')
hair.push('#f9c6c1','#7470b3','#366273','#bc6132')
function mane(i,c){
if(i<0)return ""
if(i==18||i==25)return e(150,72,69,c,61)
if(i<6)return back(i,c)
let j=i-6,y=[140,116,324,145,185,196,145,280,130,165,205,356,275,260,305,295,280,225,112,135,310,255,158][j]??220
let base=p('M82 95Q70 12 150 14Q230 12 218 95L220 '+y+'Q150 '+(y+18)+' 80 '+y+'Z',c)
let chain=(x,y,n,r,step,w)=>Array.from({length:n},(_,a)=>e(x+w*Math.sin(a*2),y+a*step,r-a*.7,c,r*1.24)).join('')
let extras=[B(e(82,40,33,c)), '', B(chain(78,100,8,25,30,10)),chain(219,61,7,30,29,9),B(chain(81,61,4,43,35,5)+e(120,39,42,c)),B(e(85,150,18,c,57)),B(chain(84,130,8,17,20,6)+A(84,282,.6,bow('#eb8caa'))),B(chain(81,79,6,36,36,8)),e(150,17,29,c,20), '',B(chain(75,85,9,19,19,9)),B(e(83,220,22,c,145)),e(150,18,30,c,24),e(150,26,24,c,18)+B(chain(82,110,6,21,26,8)),chain(150,140,9,20,19,4),B(chain(78,105,7,24,28,11)),B(chain(86,110,9,15,20,5)),B(chain(80,95,6,22,24,9)),'',e(150,20,34,c,26),B(chain(80,100,10,12,21,4)),B(e(82,42,26,c)+chain(76,75,7,18,26,8)),B(e(86,136,22,c,44))]
return base+(extras[j]||'')
}
function fringe(i,c){
if(i<0)return ""
if(i==18)return B(e(99,54,21,c)+e(118,38,25,c)+e(143,37,28,c))
if(i==15||i==11)return p('M87 85Q71 12 150 13Q229 12 213 85L184 77L177 58L174 78H119L116 55L111 79Z',c)
if([6,8,12,14,17].includes(i))return B(p('M150 17Q76 8 85 109Q135 85 150 39Z',c)+p('M141 31Q114 36 99 72','none','#ffffff38',6))
return ''
}
function more(k,i,c){
let j=i-6,w='#fffaee'
if(k==1)return part(1,[2,1,0,4,5,3][j],c)+[A(150,207,1.3,heart(c)),p('M150 186V254','none',w,6)+e(150,221,4,'#e6b951'),p('M115 177L150 209L185 177','none','#273656',7),B(A(125,215,1,flower)+A(135,239,.8,flower)),A(150,212,1.1,flower),B(p('M111 178L130 171L141 218L111 224Z',w))][j]
if(k==2&&j==0)return part(2,1,c)+B(p('M98 346H131V387H98Z',c)+p('M98 352L115 363L131 352',w))
if(k==2&&j==2)return B(p('M150 252H114Q91 299 102 441H145L150 312Z',c)+p('M102 429H144','none',w,7))
let y=(k?[0,428,0,391,347,365]:[361,525,410,550,337,464,390,528,355,447,490,405])[j],x=[56,77,64,22,69,87][j%6],hem=j%3==2?68:22
let body=k?'':part(1,[4,3,1,4,0,3,2,1,4,0,2,1][j],c)
let layer=(r,h)=>p('M114 251Q'+(r+9)+' 296 '+r+' '+h+'Q150 '+(h+hem)+' '+(300-r)+' '+h+'Q'+(291-r)+' 296 186 251Z',c)+B(p('M130 263L'+(r+22)+' '+h+'L'+(r+41)+' '+h+'Z','#ffffff38','none'))+p('M'+r+' '+h+'Q150 '+(h+hem)+' '+(300-r)+' '+h,'none',w,5)
body+=layer(x,y)
if([0,1,3,7,11].includes(j))body+=layer(x+9,y-42)
if(j==3||j==7||j==11)body+=layer(x+18,y-86)
if(j==5||j==3)body+=p('M115 255L'+(300-x)+' '+(y-14)+'Q115 349 115 255',w)
for(let a=-2;a<=2;a++)body+=A(150+a*23,y-13+hem*.42-2*a*a,.77,[flower,heart(w),e(0,0,6,w)][j%3])
return body+p('M112 251H188V263H112Z',w)+A(j%2?174:150,257,.85,bow(c))
}
names.push('Kopftücher')
items.push(['Ohne','Jasmina','Nour','Amira','Layla','Salma','Zahra'])
items[0].push('Abaya','Satin-Abaya','Medina','Jasmin','Kaftan','Festkleid')
items[1].push('Tunika','Longbluse','Longshirt')
items[2].push('Palazzo','Maxifalten','Leinenhose')
function scarf(i,c){
if(!i)return ''
let y=[0,214,238,218,285,195,244][i],w='#fff9ed'
let edge='M81 148Q59 7 150 7Q241 7 219 148L235 '+(y-42)+'Q153 '+(y+40)+' 65 '+(y-42)+'Z'
let hole='M150 45Q96 51 98 99Q100 141 150 155Q200 141 202 99Q204 51 150 45Z'
return p(edge+hole,c,'none').replace('<path','<path fill-rule="evenodd"')+
p('M94 111Q83 48 150 39Q213 48 206 111Q197 51 150 46Q103 51 94 111','#ffffff66','none')+
p('M89 123Q117 178 203 174Q109 190 89 123','#ffffff52','none')+
(i==2||i==6?p('M205 132Q155 189 89 188L101 272Q138 239 168 233L157 193Q192 177 205 132',c)+p('M111 250Q132 233 152 228','none',w,3):'')+
(i==3||i==6?B(A(85,157,.85,flower)+A(98,170,.6,flower)):'')+
(i==4||i==1?p('M72 '+(y-45)+'Q153 '+(y+28)+' 228 '+(y-45),'none','#ffffff99',4):'')+
(i==5?e(186,163,6,w):'')
}
function modest(k,i,c){
let w='#fff6df',j=i-(k?12:18)
if(k==2){
if(j==1)return p('M108 248H192L235 542Q150 562 65 542Z',c)+B(p('M131 264L101 544L119 544Z','#ffffff42','none'))+p('M67 532Q150 553 233 532','none',w,4)
return B(p('M150 248H109Q87 312 '+(j?'94 548H146':'64 548H148')+'L150 337Z',c)+p('M117 285L'+(j?110:93)+' 532','none','#ffffff50',5))
}
let y=k?[365,395,349][j]:548,r=k?83:[62,70,44,58,50,33][j]
return B(p('M124 170Q95 162 82 228L54 304L88 315L127 219Z',c)+p('M60 295L89 304','none',w,5))+
p('M133 149H167V164L198 177L196 240L'+(300-r)+' '+y+'Q150 '+(y+19)+' '+r+' '+y+'L104 240L102 177L133 164Z',c)+
B(p('M119 223L'+(r+20)+' '+(y-8)+'L'+(r+37)+' '+(y-6)+'Z','#ffffff2a','none'))+
(j==1||j==4?B(p('M145 164V'+y,'none',w,4)):'')+
(j==3||j==5||k&&j==0?B([0,1,2].map(n=>A(r+18+n*14,y-19-n*18,.86,flower)).join('')):'')+
(j==2||j==5?p('M101 246Q150 257 199 246','none',w,7)+A(150,253,.85,bow(w)):'')+
p('M'+(r+2)+' '+(y-9)+'Q150 '+(y+10)+' '+(298-r)+' '+(y-9),'none',w,3)
}
function resetLook(){F=[who==4?6:who==3?1:0,0,who==3?1:0,0,who];S=[-1,-1,-1,-1,0,[0,3,2,18,8,3,16][who],0,0,[1,5,3,6,4,9,5][who],0,0,0];T=[0,5,2,6,6,[0,2,4,2,4,3,1][who],0,1,0,4,0,4]}
resetLook()
$('#reset').onclick=()=>{let c=toneId();resetLook();T[12]=c;draw()}
items[2].push('Tennisrock','Marlene','Sonnenrock','Jogger','Rosenrock','Denim Wide','Satinstufen','Radlershorts','Jeansrock','Bootcut','Ballettrock','Trackpants','Wiesenrock','Culotte','Karorock','Mom-Jeans','Meerjungfrau','Bermuda')
items[1].push('Collegejacke','Wolkenpulli','Poloshirt','Strickweste','Jeansjacke','Schleifenbluse')
function studio(k,j,c){
let w='#fff9eb',light='#ffffff80',line=(d,b=2,f=light)=>p(d,'none',f,b)
if(k==1){
let sleeve=[0,1,4].includes(j)
let body=B(p(sleeve?'M116 174Q89 163 83 230L53 300L86 312L121 214Z':'M117 174Q91 168 84 216L111 226L125 197Z',j==0||j==3?w:c)+line(sleeve?'M58 292L87 303':'M88 210L111 219',4,j==0?c:w))
body+=p('M106 181L130 169Q150 193 170 169L194 181L191 265Q150 271 109 265Z',c)
let collar=B(p('M130 168L150 184L132 203L117 177Z',w))
return body+[
line('M150 181V266M109 257H191',4,w)+A(173,209,.85,heart(w))+B(line('M118 244L130 232',4,w)),
e(150,217,23,w,9)+e(142,213,10,w)+e(155,209,12,w)+line('M110 251H190',6),
collar+line('M150 186V215',3,w)+B(line('M109 238H150M109 246H150',3,w)),
line('M121 175L150 210L179 175M110 259H190',5,w)+B(p('M129 215L139 229L129 243L119 229Z',light)),
collar+line('M150 191V266M107 210H193')+B(p('M114 211H139V233L126 239L114 233Z',c)+e(126,219,3,w)),
collar+A(150,191,.84,bow('#c04766'))+e(150,215,3,w)+e(150,231,3,w)+e(150,247,3,w)][j]
}
let belt=p('M110 249Q150 255 190 249L194 267Q150 273 106 267Z',c)+line('M110 264Q150 270 190 264')
let a=Math.floor(j/2)
if(j%2){
let y=[540,527,547,371,540,545,443,511,391][a],l=[76,104,86,99,75,92,79,103,88][a],r=[146,138,146,144,141,144,147,138,145][a]
return B(p('M150 256H112Q90 276 96 338L'+(a==4?'108 425L':'')+l+' '+y+'H'+r+'L150 311Z',c)+line('M106 270Q113 293 133 290M'+(l+2)+' '+(y-8)+'H'+(r-2))+[
line('M122 304L111 531',3),line('M104 518H137',12)+line('M103 288L112 500',3),
p('M100 359H129L127 391H99Z','#ffffff42')+line('M99 369L127 365M88 535H145',4),
line('M100 351H143',6,w),A(115,464,.85,flower)+A(104,491,.7,flower),line('M105 273L99 538M112 275L106 538',4,w),
line('M81 424H146',8),line('M105 500H138',15,w)+line('M106 362L129 357M112 366L123 364',3),
p('M99 310H132V348H96Z','#ffffff44')+line('M99 319H132',3)][a])+belt+(a==1?A(150,265,.65,bow(w)):e(150,260,3,w))
}
let y=[350,427,388,533,375,355,493,406,545][a],x=[66,49,71,56,94,50,53,79,49][a]
let layer=(r,h)=>p('M110 255Q'+(a==8?99:r+13)+' '+(a==8?486:288)+' '+r+' '+h+'Q150 '+(h+29)+' '+(300-r)+' '+h+'Q'+(a==8?201:287-r)+' '+(a==8?486:288)+' 190 255Z',c)+line('M'+(r+3)+' '+(h-6)+'Q150 '+(h+21)+' '+(297-r)+' '+(h-6),3,w)
let skirt=layer(x,y)
if(a==3||a==5)skirt+=layer(x+12,y-32)+layer(x+22,y-65)
if([0,1,7,8].includes(a))for(let b=-3;b<=3;b++)skirt+=line('M'+(150+b*11)+' 266L'+(150+b*(143-x)/3)+' '+(y+6-b*b),a==7?4:2)
if(a==7)for(let b=0;b<5;b++)skirt+=line('M'+(102-b*5)+' '+(282+b*26)+'h'+(96+b*10),5)
if(a==2||a==6)for(let b=-2;b<=2;b++)skirt+=A(150+b*26,y-11-b*b*2,.77,flower)+A(150+b*21,y-52-b*b*4,.48,flower)
if(a==4)skirt+=line('M150 268V385',3)+B(line('M105 271Q112 295 133 296',3))+[280,307,334,361].map(h=>e(150,h,3,w)).join('')
return skirt+belt+([2,5,8].includes(a)?A(150,264,.78,bow(w)):'')
}
items[3].push('Mondlicht','Stadtkick','Leinwand','Nebel','Tempo 53','Schachbrett','Kiesel','Badespaß','Kuschel','Federleicht','Turnhalle','Nachtstiefel','Loafer','Ballett','Winterboots','Plateau','Sandalen','Blütenflats')
items[6].push('Basecap','Sonnenbrille','Kopfhörer','Diadem','Perlenreif','Beanie','Sternclips','Herzbrille','Bucket Hat','Schmetterling','Blütenkranz','Baskenmütze','Katzenohren','Sportband','Haarschleifen','Sternbrille','Blumenclips','Wintermütze')
items[2].push('Fallschirmhose','Anzughose','Patchwork','Yoga-Flare','Beachshorts','Skaterjeans')
const seam=(d,col='#fff9ee',n=2)=>p(d,'none',col,n)
function feet(){
return B(p('M106 539H134L138 564Q139 576 120 576Q101 576 102 564Z',skin())+e(130,568,5,skin(),7)+e(120,569,4,skin(),6)+e(112,568,3.8,skin(),5)+e(106,567,3,skin(),4))
}
function shoe(i,c){
if(i<0)return feet()
let w='#fffaf3',tan='#d69d63',gold='#ffd371',dark='#433141',sole=[7,9,12,16].includes(i)?tan:[17,18].includes(i)?dark:w
let top=[552,463,538,552,470,512,532,538,503,536,532,544,543,541,488,530,536,501,540,552,480,529,552,552][i]
let ankle=top<530,boot=ankle?p('M101 552L99 '+top+'Q120 '+(top+(i==4?31:6))+' 141 '+top+'L139 552Z',c)+seam('M106 '+(top+14)+'L107 538','#ffffff69',3):''
let body=p('M102 555L104 '+Math.max(529,top)+'Q120 '+(Math.max(529,top)+5)+' 136 '+Math.max(529,top)+'L138 555Q148 579 120 579Q92 579 102 555Z',c)
let base=p('M99 564Q120 576 141 564L141 574Q120 586 99 574Z',sole)
let lace=(n,y)=>Array.from({length:n},(_,a)=>seam('M111 '+(y+6*a)+'Q120 '+(y+6*a+2)+' 129 '+(y+6*a),w,2.5)).join('')
let cap=p('M102 561Q120 547 138 561L139 566Q120 575 101 566Z',w)
let panel=p('M103 547L110 540L113 558L101 564Z M137 547L130 540L127 558L139 564Z','#ffffff85')
let fur=y=>seam('M101 '+y+'Q120 '+(y+6)+' 139 '+y,w,10)
let checker=Array.from({length:5},(_,a)=>Array.from({length:6},(_,b)=>(a+b)%2?p('M'+(105+b*5)+' '+(545+a*5)+'h5v5h-5Z',w):'').join('')).join('')
let detail=[
A(120,560,.48,bow(w)),fur(470)+seam('M102 537H138',tan,5),lace(3,541)+cap,
seam('M106 542H134',c,6)+e(131,542,3,gold),seam('M103 492L120 509L137 492M103 506L120 523L137 506',tan,3),
lace(6,520)+cap,lace(4,536)+seam('M104 562Q120 549 136 562',w)+[112,120,128].map(x=>e(x,563,1,w)).join(''),
lace(3,541)+seam('M102 565Q120 549 138 565','#ffffff99',5),lace(7,512)+cap+seam('M102 573Q120 581 138 573',c,1.5),
lace(3,540)+panel+seam('M106 538H134',gold),panel+lace(4,535)+seam('M101 564L111 559L120 564L129 559L139 564',w,3),
checker,seam('M105 550H135','#ffffff73',6)+p('M124 545h10v9h-10Z','none',gold,2),
[550,557,564].map(y=>[111,120,129].map(x=>e(x,y,2,'#63364466')).join('')).join('')+seam('M104 542Q120 554 136 542',w,3),
fur(491)+seam('M103 546Q120 538 137 546',w),lace(4,535)+seam('M103 543L137 562M137 543L103 562',w,3),
lace(3,540)+seam('M105 553Q120 561 135 553',w,3),lace(8,508)+seam('M102 570Q120 579 138 570',gold),
seam('M105 552H135',tan,5)+e(120,552,4,gold),seam('M107 514L133 551M133 514L107 551',c,4)+A(120,552,.45,bow(w)),
fur(485)+fur(500)+lace(4,517),lace(4,535)+seam('M102 570Q120 577 138 570',w,10),
seam('M104 546L136 563M136 546L104 563',c,7)+e(120,555,4,gold),A(120,560,.88,flower)][i]
return (top>=550||i==11||i==12||i==13?feet():'')+B(boot+body+base+detail)
}
function accessory(i,c){
let w='#fff6d8',star=p('M0 -14L4 -5L14 -4L7 3L9 13L0 8L-9 13L-7 3L-14 -4L-4 -5Z',c)
let band=seam('M80 96C75 -6 225 -6 220 96',c,9)
let hat=p('M73 69Q76 -2 150 1Q224 -2 227 69Q150 51 73 69Z',c)
let gem=(r,s)=>Array.from({length:11},(_,a)=>A(150+73*Math.sin((a-5)*.27),81-61*Math.cos((a-5)*.27),r,s)).join('')
let bridge=seam('M139 98Q150 92 161 98',c,4)
return [hat+p('M73 67Q145 43 227 67Q194 89 73 67',c)+A(150,39,.7,star),
bridge+B(p('M96 89Q118 84 141 91Q144 117 117 116Q97 116 96 89','#403454d9',c,4)+seam('M104 99L112 93',w)),
band+B(e(81,103,15,c,25)+e(79,103,9,w,15)),gem(.72,star)+A(150,19,1.5,star),band+gem(1,e(0,0,5,w)),
hat+seam('M78 69Q150 49 222 69',c,19)+e(150,4,12,c),
B(A(97,61,1,star)+A(114,45,.55,star)),bridge+B(A(120,102,1.7,heart(c))+e(109,93,3,w)),
p('M66 76L92 13Q150 1 208 13L234 76Q150 57 66 76Z',c)+seam('M84 53Q150 41 216 53',w,6),
A(199,55,1.2,Bfly(c)),gem(1.05,flower),e(139,36,82,c,34)+seam('M80 61Q150 45 212 61',c,10),
B(p('M88 61L82 2Q117 10 128 34Z',c)+p('M94 42L91 15L114 31Z','#ffc2ce'))+band,
seam('M84 72Q150 61 216 72',c,15)+seam('M84 72Q150 61 216 72',w),
B(A(92,46,.86,bow(c))),bridge+B(A(120,100,1.48,star)),B(A(94,71,1.3,flower)+A(108,53,.81,flower)),
hat+e(150,4,16,w)+seam('M77 68Q150 50 223 68',w,18)][i-6]
}
function Bfly(c){return p('M0 0C-34 -42 -36 2 -12 2C-32 19 -7 27 0 5C7 27 32 19 12 2C36 2 34 -42 0 0',c)+e(0,0,3,'#fbd374',10)}
function trousers(j,c){
let w='#fff6e8',light='#ffffff85'
let leg=['M150 255H109Q80 325 92 390Q73 462 103 526H139L150 319Z','M150 255H109Q93 306 97 543H144L150 317Z','M150 255H109Q88 316 98 536H143L150 318Z','M150 255H109Q94 300 106 422L84 548H146L150 319Z','M150 255H109Q96 287 89 381H145L150 307Z','M150 255H109Q82 285 77 550H145L150 314Z'][j]
return B(p(leg,c)+seam('M107 271Q112 292 132 289',light)+[
p('M93 340H129V391H92Z','#ffffff41')+seam('M94 350H128M102 519H139',w,4),
seam('M126 283L120 539',light)+seam('M98 530H144',light,5),
p('M96 334H120V382H96Z M117 396H144V435H117Z M97 461H132V503H97Z','#ffffff63')+seam('M98 525H142',w,6),
seam('M106 281Q119 413 93 542',light,3),
seam('M91 365H144M91 373H144',w,3)+A(119,325,1,flower),
seam('M84 532H144',light,9)+p('M91 326H120V380H86Z','#ffffff3a')+A(107,357,.82,p('M0 -12L4 -4L13 -3L6 3L8 12L0 7L-8 12L-6 3L-13 -3L-4 -4Z',w))
][j])+p('M110 249H190L194 269H106Z',c)+seam('M109 265H191',light)+e(150,259,3,w)
}
const freshTops={
1:['City-Bluse',5],4:['Wolkentanz Tee',7],7:['Welle Zip',10],8:['Zack Trikot',6],9:['Flair Tee',5],11:['Lila Retro',2],18:['Rugbyshirt',3],19:['Jeansjacke',2],20:['Satinbluse',1],
21:['Wolkentanz Hoodie',8],22:['Welle Tee',7],23:['Zack Zip',1],24:['Sprung Sport',5],25:['Denim Dark',7],26:['Boxy Tee',0]}
for(let [id,v] of Object.entries(freshTops))items[1][id]=v[0]
function initialTone(k,i){return k==1&&freshTops[i]?freshTops[i][1]:(i+k)%8}
const sleeves=[1,7,19,20,21,23,25]
function topArt(i=S[1],c=colors[T[1]]){
if(!freshTops[i])return part(1,i,c)
let denim=i==19||i==25,shirt=i==1||i==20,zip=i==7||i==23
let w='#fffaf2',navy='#232944',accent=[colors[5],colors[4]].includes(c)?navy:w
let edging=denim?'#ffe1a3':'#ffffffae'
let ln=(d,width=1.5,color=edging)=>p(d,'none',color,width)
let label=(word,y,size,col=accent,x=150)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+col+'" font-family="Arial,sans-serif" font-weight="900" font-size="'+size+'">'+word+'</text>'
let arm=B(p(sleeves.includes(i)?'M115 170Q92 167 78 222L55 293L84 303L121 210Z':'M120 169Q91 168 73 219L106 232L125 195Z',c)+ln(sleeves.includes(i)?'M59 285L86 294':'M77 213L107 225',denim?1.6:3))
let base=p('M98 180L129 165Q150 185 171 165L202 180L198 261Q150 269 102 261Z',c)
let collar=B(p('M131 164L150 184L132 202L113 173Z',denim?c:w)+ln('M115 174L132 200L148 184'))
let rib=ln('M129 166Q150 190 171 166',5,accent)
let draw=arm+base
if(denim)return draw+p('M127 166L150 199L173 166L166 263H134Z',w)+B(p('M111 171L133 167L144 192L139 264H101Z',c)+ln('M134 261L140 191M107 203L137 205M106 253L138 254M111 208H132V229L122 233L111 229Z')+p('M110 207H133V214L122 219L110 214Z','#ffffff33')+e(122,215,2,'#d7aa69'))+collar+[199,215,231,247].map(y=>e(141-(y-199)*.06,y,2,'#d7ae6f')).join('')
if(shirt)return draw+(i==1?collar+ln('M150 190V263',2,'#b3a5ab')+[203,219,235,251].map(y=>e(150,y,2,'#bc9558')).join('')+ln('M161 204H183V222L172 227L161 222Z',1,'#b3a5ab'):p('M124 165L150 209L176 165Q162 175 150 175Z',w)+ln('M126 166L159 215L190 243M172 170L145 217L114 249',3,'#ffffff8a'))
if(zip)return draw+B(ln('M120 173L111 217M116 241L129 228',3,w))+ln('M150 164V265',3,w)+e(150,188,3,'#cab276')+label(i==7?'Welle':'ZACK',206,8,accent,171)
if(i==4)return draw+rib+label('SKY',215,20)+ln('M126 221H173',2,accent)
if(i==8)return draw+B(p('M110 175L124 170L114 257H102Z',navy))+rib+label('ZACK',202,10)+label('08',235,31)
if(i==9)return draw+rib+p('M120 193H180V216H120Z','#ba2640')+label('Flair',210,15,w)
if(i==11)return draw+rib+p('M103 199H197V225H103Z',w)+ln('M103 201H197',4,'#c0445b')+label('LILA',220,17,navy)
if(i==18)return draw+ln('M103 213H197M104 247H196',16,w)+collar
if(i==21)return draw+B(ln('M139 178V200',2,w))+p('M127 226H173L184 249H116Z','#00000019')+label('SKY',218,15)
if(i==22)return draw+rib+label('Welle',217,18)+B(ln('M111 177L88 208',3,w))
if(i==23)return draw+rib
if(i==24)return draw+rib+label('Sprung',212,15)+ln('M119 222H181',5,'#c94462')
return draw+rib+label('SUNSET',209,15)+label('CLUB',226,11)
}
function part(k,i=S[k],c=(k==5?hair:colors)[T[k]]){
if(k==3)return shoe(i,c)
if(k==6&&i>=6)return accessory(i,c)
if(k==2&&i>=33)return trousers(i-33,c)
if((k==1||k==2)&&i>=15)return studio(k,i-15,c)
if(k==7)return scarf(i,c)
if(k==0&&i>=18||(k==1||k==2)&&i>=12)return modest(k,i,c)
if(i<0){
if(who==3&&k==1)return p('M130 168Q150 185 170 168L199 176L216 220L190 231L193 272H107L110 231L84 220L101 176Z','#fffaf6')
if(k==1)return p('M108 178L128 169Q150 206 172 169L192 178Q181 213 189 263H111Q119 213 108 178Z','#fffaf6')
if(k==2)return p('M107 250H193Q206 280 204 351H152L150 313L148 351H96Q94 280 107 250Z','#7291bc')
return feet()
}
if(i>=6&&k<3)return more(k,i,c)
let w='#fff8ed',long=i==2||i==5
if(k==0||k==2){
let y=(k==0?[378,455,355,544,340,399]:[350,0,510,383])[i],r=y>400?44:62
if(k&&[1,4,5].includes(i))return B(p('M150 255H116Q90 290 100 336L'+(i==4?'99 360H149':i==5?'108 420L82 536H143L150 319':'101 531H137L150 319')+'V255',c)+p('M110 276Q120 303 136 291M111 320L115 '+(i==4?347:510),'none','#ffffff77',4))
let skirt=p('M114 254Q'+r+' 296 '+r+' '+y+'Q150 '+(y+32)+' '+(300-r)+' '+y+'Q'+(300-r)+' 296 186 254Z',c)+B(p('M134 268L99 '+y+'L119 '+y+'Z','#ffffff38','none')+p('M120 275L'+(r+15)+' '+(y-12),'none','#ffffff60',5))+p('M'+r+' '+(y-8)+'Q150 '+(y+23)+' '+(300-r)+' '+(y-8),'none',w,6)
if(i%2==0||i==5)for(let j=-2;j<=2;j++)skirt+=A(150+j*30,y-23-j*j*2,.8,i==5?heart(w):flower)
return (k?'':part(1,[1,3,0,4,4,3][i],c))+skirt+p('M113 250H187V263H113Z',w)+A(150,257,.8,bow(c))
}
if(k==1)return B(p(long?'M117 174Q91 171 86 237L60 296L85 308L127 209Z':'M119 174Q90 167 88 209L114 218L130 193Z',c))+p('M110 178L132 169Q150 196 168 169L190 178Q198 207 183 242L190 257H110L117 242Q102 207 110 178',c)+B(p('M116 191L121 226','none','#ffffff48',5))+[p('M111 232H189','none',w,6),A(150,188,.72,bow(w))+e(150,213,3,w)+e(150,228,3,w),p('M110 205H190M113 220H187M116 235H184','none',w,7),A(150,211,1.5,heart(w)),B(p('M110 179Q110 201 128 191Q137 211 150 188L130 169Z',w)),p('M122 229H178L183 246H117Z',c)+B(p('M140 183V213','none',w,3))][i]

if(k==4)return !i?'':p('M210 364Q227 277 252 364','none','#a36539',5)+(i==5?A(231,377,3,heart(c)):p(i%2?'M204 350H258Q282 405 231 403Q180 405 204 350':'M200 351H262L269 401H193Z',c)+p('M201 353L231 374L261 353','none',w,3))+A(231,375,1,i==1?bow(w):i==3?flower:e(0,0,6,'#ffd267'))
if(k==5)return mane(i,c)+face(i,c)+fringe(i,c)
return ['',A(196,45,1.4,bow(c)),B(p('M150 98H143A21 19 0 1 1 142 97M101 95L91 92','none',c,4)),p('M110 43L97 5L132 23L150 0L168 23L203 5L190 43Z',c)+A(150,27,1,heart(w)),B(A(98,56,1.4,flower)+A(115,38,1,flower)+A(134,29,1,flower))+A(150,26,1,flower),A(102,59,1.5,heart(c))][i]
}
function doll(){
let f=skin()
return e(150,574,125,'#fff5ed',17)+(S[7]?'':mane(S[5],hair[T[5]]))+B(p('M108 288Q96 347 108 432L106 558H133L145 430L150 296Z',f)+p('M116 178Q98 171 92 213L66 304C44 344 79 349 81 312L119 224Z',f))+p('M137 142V166L109 182L118 258H182L191 182L163 166V142',f)+part(3)+(S[0]<0?(S[1]>=12&&S[1]<15?part(2)+topArt():topArt()+part(2)):part(0))+part(4)+face(S[5],hair[T[5]],S[7])+(S[7]?part(7):fringe(S[5],hair[T[5]]))+part(6)
}
function buttons(q,list,n,fn){
let root=$(q);root.innerHTML=''
list.forEach((v,i)=>{let b=document.createElement('button');b.type='button';b.innerHTML=v;b.className=n==i?'on':'';b.setAttribute('aria-pressed',n==i?'true':'false');b.onclick=()=>{fn(i);draw()};root.append(b)})
}
let hairTab=0,thumbnailRenderer
const fronts=['Ohne Pony','Mittelscheitel','Gerader Pony','Seitenscheitel','Wellen','Lockenpony','Kurzpony','Lange Strähnen','Tolle','Stirnlocke','Curtain Bangs','Wispy Pony','Schräger Pony','Flechtkranz','Baby-Locken','Zurückgekämmt']
function frontArt(v,c){
let cap=p('M83 96Q67 12 150 10Q230 13 217 96Q190 47 150 46Q110 47 83 96Z',c)
let parts=['',B(p('M150 31Q147 73 91 89Q83 24 150 31',c)),p('M85 76Q88 15 150 18Q214 19 215 76Q150 83 85 76',c),p('M190 27Q174 77 84 87Q79 9 190 27',c),B(p('M150 35Q95 41 96 111T84 185Q74 162 78 110Q60 37 150 35',c)),Array.from({length:7},(_,i)=>e(94+i*18,53+7*Math.sin(i),18,c)).join(''),p('M85 61Q97 44 150 44T215 61Q151 72 85 61',c),B(p('M148 30Q92 59 95 137L80 216Q55 13 148 30',c)),e(146,31,53,c,29),p('M164 39Q122 51 149 64Q165 71 158 54','none',c,7),B(p('M150 30Q124 62 84 114Q78 46 150 30',c)),Array.from({length:7},(_,i)=>p('M'+(94+i*18)+' 36Q'+(92+i*18)+' 58 '+(95+i*18)+' '+(72+(i%2)*8),'none',c,6)).join(''),p('M84 82Q138 72 212 36Q172 14 88 26Z',c),Array.from({length:9},(_,i)=>e(92+i*14.5,42+Math.abs(i-4)*4,11,c,8)).join(''),Array.from({length:6},(_,i)=>e(98+i*21,54+5*Math.sin(i*1.7),10,c,13)).join(''),e(150,24,62,c,22)]
return cap+(parts[v]||'')
}
function hairOptions(page){return who==3?(page?[0,8,11,19,25,26,28]:[0,2,3,5,6,8,9,10,14,15]):Array.from({length:page?items[5].length+1:fronts.length},(_,i)=>i)}
function hairMenu(){
buttons('#modes',['Vorderhaar','Hinterhaar'],hairTab,i=>{hairTab=i;angle=i?Math.PI:0;$('article').scrollTop=0})
let empty=document.createElement('button');empty.textContent='Ohne Haare';empty.onclick=()=>{S[5]=-1;S[8]=0;S[7]=0;draw()};$('#modes').append(empty)
let slot=hairTab?5:13
buttons('#colors',hair.map(()=>''),T[slot]??T[5],i=>{if(T[13]==null)T[13]=T[5];T[slot]=i;if(!hairTab&&!S[8]&&S[5]<0)S[8]=1})
$('#colors').querySelectorAll('button').forEach((el,i)=>{let label='Haarfarbe '+(i+1);el.style.background=hair[i];el.title=label;el.setAttribute('aria-label',label)})
let all=hairTab?['Ohne Hinterhaar',...items[5]]:fronts,ids=hairOptions(hairTab),choices=ids.map(i=>all[i])
buttons('article',choices.map((name,i)=>{
let b=hairTab?ids[i]-1:S[5],a=hairTab?S[8]:ids[i],c=hair[T[5]]
let art=renderer?'':mane(b,c)+face(b,c,true)+((a||b>=0)?frontArt(a,hair[T[13]??T[5]]):'')
return render(hairTab?'25 -12 250 380':'35 -12 230 237',art).replace('<svg ','<svg style="overflow:hidden" ')+name
}),ids.indexOf(hairTab?S[5]+1:S[8]),i=>{S[7]=0;if(hairTab)S[5]=ids[i]-1;else S[8]=ids[i]})
}
function draw(){
if(who===3){if(![-1,7,10,18,24,25,27].includes(S[5]))S[5]=18;if(![0,2,3,5,6,8,9,10,14,15].includes(S[8]))S[8]=6}
$('#stage').classList.toggle('beauty',t==11);hoverDot.style.display='none'
canvas.style.cursor=t==11?'crosshair':'grab'
if(t==11)angle=0
refresh();build();persist()
buttons('footer',people,who,choose)
buttons('nav',[...names,'Gesicht','Schmuck','Hautfarbe','Schminken'],t,i=>{if(t==5||i==5||i==8)angle=i==5&&hairTab?Math.PI:0;t=i;if(t==8)mode=4;$('article').scrollTop=0})
if(t==11)return cosmeticsUI()
if(t==8)return editFace()
if(t==9)return jewels()
if(t==5)return hairMenu()
if(t==10){
$('#modes').textContent='Hautfarbe für '+people[who]
$('#colors').innerHTML=''
buttons('article',tones.map((c,i)=>render('0 0 100 80',e(50,40,34,c))+'Ton '+(i+1)),toneId(),i=>T[12]=i)
return
}
$('#modes').innerHTML=''
let pal=t==5?hair:colors
buttons('#colors',pal.map(()=>''),T[t],i=>T[t]=i)
$('#colors').querySelectorAll('button').forEach((b,i)=>{let label='Farbe '+(i+1);b.style.background=pal[i];b.title=label;b.setAttribute('aria-label',label)})
buttons('article',items[t].map((v,i)=>render(['30 155 240 420',i>=12&&i<15?'44 140 212 280':'44 157 212 162','30 240 240 310',[1,4,14,20].includes(i)?'84 450 132 140':[5,8,17,19].includes(i)?'84 490 132 100':'86 522 128 65','184 300 94 112','26 -16 248 390','48 -18 204 169','45 0 210 300'][t],t==1?topArt(i,pal[i==S[t]?T[t]:initialTone(t,i)]):part(t,i,pal[i==S[t]?T[t]:initialTone(t,i)]))+v),S[t],i=>{if(i!=S[t])T[t]=initialTone(t,i);S[t]=i==S[t]&&t!=5?(t<4?-1:0):i;if(t==5)S[7]=0;if(t==1||t==2)S[0]=-1;if(t==0)S[1]=S[2]=-1})
if([1,2,3,6].includes(t))Array.from($('article').children||[]).forEach((b,i)=>{b.style.order=t==1&&freshTops[i]?([19,1,4,7,8,21].includes(i)?-4:-3):t==2&&i>=33?-2:i>=(t<3?15:6)?-1:0})
let off=document.createElement('button')
off.textContent=['Kein Kleid','Kein Oberteil','Keine Hose / kein Rock','Keine Schuhe','Keine Tasche','Ohne Haare','Keine Extras','Kein Kopftuch'][t]
let empty=t<4||t==5?-1:0
off.className=S[t]==empty?'on':''
off.onclick=()=>{S[t]=empty;draw()}
$('#modes').append(off)

if([4,6,7].includes(t))$('article').firstElementChild.hidden=true
}
$('#mix').onclick=()=>{S=items.map(a=>Math.floor(Math.random()*a.length)).concat([Math.floor(Math.random()*fronts.length),0,0,0]);if(Math.random()<.5)S[0]=-1;else S[1]=S[2]=-1;T=T.map((v,k)=>k==12?v:Math.floor(Math.random()*12));draw()}
const Q=THREE,stage=$('#model'),canvas=$('#avatar'),scene=new Q.Scene(),cam=new Q.OrthographicCamera(-200,200,310,-310,.1,3000)
cam.position.z=1200
let renderer,body,angle=0,pose=0,showing=false,run=0,zoom=false,studioEnv=null,thumbEnv=null
try{renderer=new Q.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})}catch(err){console.warn('WebGL nicht verfügbar, wechsle zur 2D-Ansicht:',err)}
function buildStudioEnv(targetRenderer){
try{
let pmrem=new Q.PMREMGenerator(targetRenderer)
let envScene=new Q.Scene()
envScene.background=new Q.Color(0xf7eef2)
let addPanel=(w,h,col,x,y,z,rx,ry)=>{
let p=new Q.Mesh(new Q.PlaneGeometry(w,h),new Q.MeshBasicMaterial({color:col,side:Q.DoubleSide}))
p.position.set(x,y,z);p.rotation.set(rx,ry,0);envScene.add(p)
}
addPanel(16,16,0xffffff,0,9,4,Math.PI/2,0)
addPanel(12,14,0xfff3ea,-9,3,6,0,Math.PI/3)
addPanel(12,14,0xedf4ff,9,2,5,0,-Math.PI/3)
addPanel(14,10,0xffe4ee,0,4,-9,0,0)
addPanel(16,16,0xf0ded8,0,-8,0,-Math.PI/2,0)
let rt=pmrem.fromScene(envScene,0.04)
envScene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})
pmrem.dispose()
return rt.texture
}catch(err){console.warn('Studio-Umgebung konnte nicht erstellt werden:',err);return null}
}
function configureRenderer(r){
r.outputColorSpace=Q.SRGBColorSpace
r.toneMapping=Q.ACESFilmicToneMapping
r.toneMappingExposure=0.92
}
function ensureThumbRenderer(){
if(!thumbnailRenderer){
thumbnailRenderer=new Q.WebGLRenderer({antialias:true,alpha:true})
configureRenderer(thumbnailRenderer)
thumbEnv=buildStudioEnv(thumbnailRenderer)
}
return thumbnailRenderer
}
let maxAniso=4
if(renderer){
configureRenderer(renderer)
maxAniso=Math.min(8,renderer.capabilities.getMaxAnisotropy?.()||4)
studioEnv=buildStudioEnv(renderer)
if(studioEnv)scene.environment=studioEnv
}
const procTex=(()=>{
function mkCanvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function toTex(c,srgb=false,rx=1,ry=1){
let tx=new Q.CanvasTexture(c)
tx.wrapS=tx.wrapT=Q.RepeatWrapping
tx.repeat.set(rx,ry)
tx.anisotropy=maxAniso
tx.minFilter=Q.LinearMipmapLinearFilter
tx.magFilter=Q.LinearFilter
if(srgb)tx.colorSpace=Q.SRGBColorSpace
tx.needsUpdate=true
return tx
}
let seed=4217,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
// Hair fiber albedo, bump, and roughness maps (512x512 seamless vertical strands)
let hc=mkCanvas(512,512),hctx=hc.getContext('2d')
let hb=mkCanvas(512,512),hbctx=hb.getContext('2d')
let hr=mkCanvas(512,512),hrctx=hr.getContext('2d')
let rootGrad=hctx.createLinearGradient(0,0,0,512)
rootGrad.addColorStop(0,'#d4d4d4')
rootGrad.addColorStop(0.18,'#ededed')
rootGrad.addColorStop(0.55,'#f5f5f5')
rootGrad.addColorStop(1,'#e2e2e2')
hctx.fillStyle=rootGrad;hctx.fillRect(0,0,512,512)
hbctx.fillStyle='#808080';hbctx.fillRect(0,0,512,512)
let rGrad=hrctx.createLinearGradient(0,0,0,512)
rGrad.addColorStop(0,'#9e9e9e')
rGrad.addColorStop(0.28,'#6a6a6a')
rGrad.addColorStop(0.45,'#555555')
rGrad.addColorStop(0.75,'#7c7c7c')
rGrad.addColorStop(1,'#969696')
hrctx.fillStyle=rGrad;hrctx.fillRect(0,0,512,512)
// Macro hair clumping ridges
for(let i=0;i<64;i++){
let x=i*8+rnd()*4,w=3+rnd()*5,v=Math.round(168+rnd()*78),bv=Math.round(95+rnd()*135)
hctx.fillStyle=`rgba(${v},${v},${v},0.22)`;hctx.fillRect(x,0,w,512)
hbctx.fillStyle=`rgba(${bv},${bv},${bv},0.35)`;hbctx.fillRect(x,0,w,512)
}
// Fine individual flowing hair fibers (seamless in X, silky anti-aliased widths)
for(let i=0;i<720;i++){
let x0=rnd()*512,amp=1.0+rnd()*2.6,freq=1+Math.floor(rnd()*3),ph=rnd()*6.28
let lum=Math.round(175+rnd()*75),bl=Math.round(92+rnd()*92),rl=Math.round(90+rnd()*90)
let lw=1.6+rnd()*2.4
for(let wrap of [-512,0,512]){
hctx.beginPath();hbctx.beginPath();hrctx.beginPath()
for(let y=0;y<=512;y+=32){
let x=x0+wrap+Math.sin(y/512*Math.PI*2*freq+ph)*amp
if(y===0){hctx.moveTo(x,y);hbctx.moveTo(x,y);hrctx.moveTo(x,y)}
else{hctx.lineTo(x,y);hbctx.lineTo(x,y);hrctx.lineTo(x,y)}
}
hctx.strokeStyle=`rgba(${lum},${lum},${lum},0.28)`;hctx.lineWidth=lw;hctx.stroke()
hbctx.strokeStyle=`rgba(${bl},${bl},${bl},0.34)`;hbctx.lineWidth=lw*1.25;hbctx.stroke()
hrctx.strokeStyle=`rgba(${rl},${rl},${rl},0.22)`;hrctx.lineWidth=lw;hrctx.stroke()
}
}
// Subtle skin micro-grain bump + soft tonal map (256x256)
let sb=mkCanvas(256,256),sbctx=sb.getContext('2d'),sImg=sbctx.createImageData(256,256)
let sa=mkCanvas(256,256),sactx=sa.getContext('2d'),saImg=sactx.createImageData(256,256)
for(let y=0;y<256;y++)for(let x=0;x<256;x++){
let n=Math.sin(x*.42+Math.cos(y*.37)*2.2)*0.35+Math.cos(y*.49-Math.sin(x*.31)*2.1)*0.35+(rnd()-.5)*0.6
let bv=Math.max(0,Math.min(255,Math.round(128+n*26)))
let av=Math.max(242,Math.min(255,Math.round(251+n*4)))
let o=(y*256+x)*4
sImg.data[o]=sImg.data[o+1]=sImg.data[o+2]=bv;sImg.data[o+3]=255
saImg.data[o]=av;saImg.data[o+1]=Math.max(238,av-2);saImg.data[o+2]=Math.max(236,av-3);saImg.data[o+3]=255
}
sbctx.putImageData(sImg,0,0)
sactx.putImageData(saImg,0,0)
// Fine woven fabric bump map (256x256)
let fb=mkCanvas(256,256),fbctx=fb.getContext('2d'),fImg=fbctx.createImageData(256,256)
for(let y=0;y<256;y++)for(let x=0;x<256;x++){
let warp=Math.sin(x*Math.PI/2.5),weft=Math.sin(y*Math.PI/2.5)
let twill=Math.sin((x+y)*Math.PI/4)*0.35
let v=Math.max(0,Math.min(255,Math.round(128+(warp*weft*0.55+twill+(rnd()-.5)*0.18)*52)))
let o=(y*256+x)*4
fImg.data[o]=fImg.data[o+1]=fImg.data[o+2]=v;fImg.data[o+3]=255
}
fbctx.putImageData(fImg,0,0)
return {
hairMap:toTex(hc,true,1.6,1),
hairBump:toTex(hb,false,1.6,1),
hairRough:toTex(hr,false,1.6,1),
skinMap:toTex(sa,true,3,3),
skinBump:toTex(sb,false,4,4),
fabricBump:toTex(fb,false,5,5)
}
})()
scene.add(new Q.HemisphereLight(0xfffaf8,0xedd2df,0.92))
for(let [x,y,z,power,col] of [[-4,6,7,1.22,0xfffbf6],[4,4,-5,1.05,0xfff0f8],[5,2,5,.38,0xeef6ff],[0,-3,5,.20,0xffe8dc]]){
let l=new Q.DirectionalLight(col,power);l.position.set(x,y,z);scene.add(l)}
function frame(){
if(!renderer||!body)return
let w=stage.clientWidth||350,h=stage.clientHeight||500
let height=Math.max(zoom?310:632,(zoom?272:343)*h/w),y=zoom?183:9
if(t==11&&brushZoom){height=Math.max(138,144*h/w);y=199}
Object.assign(cam,{top:y+height/2,bottom:y-height/2,left:-height*w/h/2,right:height*w/h/2})
cam.updateProjectionMatrix()
body.rotation.y=angle;body.rotation.z=walking?.012*Math.sin((performance.now()-run)*.005):0
renderer.render(scene,cam)
}
function resize(){if(!renderer)return
renderer.setPixelRatio(Math.min(3,Math.max(2,devicePixelRatio||1)));renderer.setSize(stage.clientWidth,stage.clientHeight,false);frame()}
new ResizeObserver(resize).observe(stage)
let drag
let lastBrow,headMesh=null,brush=0,paintStroke=null,brushZoom=true,paired=true,hoverDot=document.createElement('span')
const brushes=['Lippenstift','Augenbrauen','','Eyeliner','Rouge','','Glitzer','','Radierer']
const shades=[
['#b51f46','#ec4775','#85354d','#ae5c59','#ee8b7b','#8e2044','#731343','#c54f6f','#d42528','#cd836d'],
['#56352e','#261c24','#795343','#ab7041','#b58c69','#eac283','#7f4646','#735261','#40222e','#895c38'],
['#b16e96','#bb84e9','#744588','#b05465','#d58449','#7ab7bb','#6785b9','#d0a658','#c6487c','#6a5369'],
['#261d29','#683820','#70428d','#32436c','#175d51','#763448','#c48924','#ffffff','#c94781','#4c8ad0'],
['#ed7683','#e9546c','#ed9d79','#d88064','#b55561','#bc4778','#ec6d46','#c45c49','#fba8a4','#f084be'],
['#fff2cd','#ffe1c1','#ffe9ef','#fbd395','#ebbc84','#ffffff','#dba26c','#efac94','#feddec','#e3c9f9'],
['#ffdf8a','#ffffff','#ffc4da','#b4edff','#b999ff','#f9af7e','#a6f1db','#fde4b1','#f476b5','#d8c8ff'],
['#d33f62','#fc9c6a','#92448f','#41345c','#588fc4','#5ba787','#ffc342','#ffffff','#312731','#d197ff'],[]]
let shade=brushes.map(()=>0),sizes=[9,4,8,1.4,18,8,4,3,13]
hoverDot.id='dot';stage.append(hoverDot)
let hint=document.createElement('div');hint.id='beautyHint';hint.innerHTML='<button id="far">Gesamtansicht</button><button class="primary" id="accept">Schminken beenden</button>';$('#stage').append(hint)
$('#far').onclick=()=>{brushZoom=!brushZoom;$('#far').textContent=brushZoom?'Gesamtansicht':'Nahansicht';frame()}
$('#accept').onclick=()=>{t=8;mode=4;draw()}
const templates={
0:['Ohne','Matt','Gloss','Verlauf','Kontur','Satin'],
1:['Ohne','Natürlich','Gerade','Bogen','Markant','Fein'],
3:['Ohne','Fein','Cat Eye','Soft Wing','Grafisch','Smokey','Klassisch','Sternchen']}
function chosen(k){return (F[5]||[]).findLast(v=>v[0]==k&&v[5]=='look')}
function useLook(i){
F[5]=[...(F[5]||[]),[brush,shades[brush][shade[brush]],i,false,[],'look']]
showPaint();persist();cosmeticsUI()
}
function styleFace(g,k,i,c,preview=false){
g.save()
g.lineJoin=g.lineCap='round'
function line(path,w,f){g.strokeStyle=f;g.lineWidth=w;g.stroke(new Path2D(path))}
function fill(path,f){g.fillStyle=f;g.fill(new Path2D(path))}
if(k==0){
let fullness=F[6]??1
g.translate(150,130);g.scale(.94+.06*fullness,fullness);g.translate(-150,-130)
let lip=new Path2D('M135 128C141 128 144 123.5 150 126Q154 123.5 160 127L165 128Q150 143 135 128Z')
g.clip(lip,'evenodd')
let color=c
if(i==2||i==3||i==5){
color=g.createLinearGradient(0,125,0,136)
color.addColorStop(0,i==3?'#ffc0b1':c);color.addColorStop(.4,c)
color.addColorStop(.73,i==3?c:i==2?'#ffced2':c+'aa');color.addColorStop(1,i==3?'#ffbfae':c)}
g.fillStyle=color;g.globalAlpha=i==4?.56:1;g.fillRect(130,120,40,25);g.globalAlpha=1
if(i==4){g.lineWidth=2.8;g.strokeStyle=c;g.stroke(lip)}

if(i==2||i==5)line('M145 132Q148 133 152 132',i==2?1.1:.6,'#ffffffaa')
if(i==2)line('M153 127L156 127.5',.7,'#fff8')
}else{
for(let side=0;side<(preview?1:2);side++){
g.save()
if(side){g.translate(300,0);g.scale(-1,1)}
if(k==1){
let path=['','M106 86Q117 76 135 81Q138 82 135 85Q117 80 106 86','M105 85Q110 81 116 81L136 81L136 85L115 84Z','M106 86Q114 76 120 77L136 81L136 85L119 80Q114 80 106 86','M104 86L115 77L137 80L136 86L116 81Z','M105 85Q117 76 136 82L136 84Q117 79 105 85'][i]
fill(path,c)
}else{
let expression=preview?0:F[3],a=preview?0:F[0]
let closed=expression==1||expression==9||(!side&&(expression==2||expression==8))
let h=closed?88:expression==6?105:97-[12,8,11,9,7,13,12,8,11,9,13,10][a]*1.23
let arc='M113 96Q125 '+h+' 139 97'
if(preview){fill('M112 96Q125 81 139 97Q126 109 112 96','#fff9f3');fill('M120 95a6 6 0 1 0 12 0a6 6 0 1 0 -12 0','#553945');line('M124 94L125 94',2,'white')}
if(i==5){g.shadowColor=c;g.shadowBlur=6;line(arc,3.8,c+'a0')}
line(arc,[0,1.3,2.4,1.7,2.2,2.5,3.8,1.9][i],c)
if([2,4,5].includes(i))fill('M111 96L'+(i==2?100:103)+' 88Q111 94 119 92L114 97Z',c)
if(i==3)fill('M108 92Q111 96 119 92L113 97Z',c)
if(i==7)fill('M105 89L106.4 93L110 94L106.4 95L105 99L103.6 95L100 94L103.6 93Z',c)
if(i==4)line('M104 89Q118 82 132 88',1.6,c)
if(i==5)line('M112 96Q120 105 129 103',1.1,c)
}
g.restore()
}}
g.restore()
}
function gallery(){
let k=brush,sel=chosen(k)?.[2]||0
$('#guide').textContent='Wähle eine Vorlage und eine Farbe.'
$('#beautyPanel label').hidden=true
let grid=document.createElement('div')
grid.style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:6px 0'
$('#guide').after(grid)
templates[k].forEach((v,i)=>{
let b=document.createElement('button');b.style='padding:5px 2px;font-size:13px;border-radius:14px;min-width:0';if(i==sel)b.className='selected'
let a=document.createElement('canvas');a.width=260;a.height=100;a.style='display:block;width:100%;height:46px;object-fit:contain;margin:0 auto 4px;border-radius:9px'
let g=a.getContext('2d');g.fillStyle=skin();g.fillRect(0,0,260,100)
if(!i){g.strokeStyle='#754253';g.lineWidth=5;g.beginPath();g.arc(130,50,30,0,7);g.moveTo(109,71);g.lineTo(151,29);g.stroke()}
else{g.translate(130,50);g.scale(5,5);g.translate(k==0?-150:-121,k==0?-130:k==1?-82:-95);styleFace(g,k,i,shades[k][shade[k]],true)}
b.append(a,document.createTextNode(v));b.onclick=()=>useLook(i);grid.append(b)})
}
function cosmeticsUI(){
hoverDot.style.display='none'
canvas.style.cursor=templates[brush]?'default':'crosshair'
$('#colors').innerHTML='';$('#modes').innerHTML=''
$('article').innerHTML='<div id="beautyPanel"><div id="products"></div><hr><div id="pans"></div><p id="guide"></p><label>Pinselgröße　<input type="range" min="1" max="24" step=".5" value="'+sizes[brush]+'"></label><hr><div id="effects"></div></div>'
let btn=(q,label,cb,on=false)=>{let b=document.createElement('button');b.textContent=label;b.className=on?'selected':'';b.onclick=cb;$(q).append(b);return b}
brushes.forEach((v,i)=>v&&btn('#products',v,()=>{brush=i;let record=chosen(i);if(record)shade[i]=Math.max(0,shades[i].indexOf(record[1]));cosmeticsUI()},i===brush))
shades[brush].forEach((col,i)=>{let b=btn('#pans','',()=>{shade[brush]=i;if(templates[brush]&&chosen(brush)?.[2])useLook(chosen(brush)[2]);else cosmeticsUI()});let label=brushes[brush]+' · Farbe '+(i+1);b.style.background=col;b.className='swatch'+(shade[brush]==i?' picked':'');b.title=label;b.setAttribute('aria-label',label)})
if(templates[brush])gallery()
else $('#guide').textContent=({4:'Streiche über die Wangen.',6:'Tippe auf das Gesicht, um Sterne zu setzen.',8:'Entferne Rouge oder Glitzer. Für Vorlagen wähle „Ohne“.'})[brush]
$('#beautyPanel label input').oninput=e=>sizes[brush]=+e.target.value
if(brush===0){
let row=document.createElement('div')
row.style='display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 0;font-size:14px'
row.innerHTML='<span>Dünner</span><input id="lipSize" aria-label="Lippenfülle" type="range" min="0.55" max="1.6" step="0.05" value="'+(F[6]??1)+'" style="flex:1"><span>Voller</span>'
$('#beautyPanel label').before(row)
$('#lipSize').oninput=e=>{
F[6]=+e.target.value
if(!chosen(0)?.[2])F[5]=[...(F[5]||[]),[0,shades[0][shade[0]],1,false,[],'look']]
showPaint();persist()}
$('#lipSize').onchange=()=>cosmeticsUI()
}
if(!templates[brush]&&brush<8)btn('#effects','Beide Seiten',()=>{paired=!paired;cosmeticsUI()},paired)
btn('#effects','↶ Zurück',()=>{F[5]=(F[5]||[]).slice(0,-1);showPaint();persist();cosmeticsUI()})
btn('#effects','Abschminken',()=>{F[5]=[];F[6]=1;showPaint();persist();cosmeticsUI()})
}
function lipstick(m){
return [
'M136 128 Q144 123 150 126 Q156 123 164 128 Q152 142 136 128Z',
'M138 127Q150 133 162 127Q150 141 138 127Z',
'M135 125Q150 128 165 125Q150 150 135 125ZM139 128Q150 132 161 128Q150 144 139 128Z',
'M144 124Q161 124 154 130Q160 137 144 137Q150 130 144 124Z',
'M142 131A8 9 0 1 0 158 131A8 9 0 1 0 142 131ZM146 131A4 5 0 1 0 154 131A4 5 0 1 0 146 131Z',
'M139 129Q153 129 162 124Q157 137 139 133Z',
'M135 125Q150 127 165 125Q150 148 135 125ZM139 128Q150 131 161 128Q150 140 139 128Z',
'M138 129Q150 121 162 129Q150 144 138 129Z',
'M137 126Q155 132 165 122Q155 145 137 126ZM141 129Q155 133 161 126Q153 139 141 129Z',
'M137 126Q150 131 163 126Q150 144 137 126Z',
'M137 126Q150 131 163 125Q150 139 137 126Z',
'M141 129Q150 127 159 129Q150 138 141 129Z'][m]
}
function texturePaint(m){
let data=m.userData,tex=m.material.map
if(!tex||!data.clean)return
let a=tex.image,g=a.getContext('2d'),layer=data.overlay,b=layer.getContext('2d')
b.clearRect(0,0,a.width,a.height)
let scale=a.width/144
b.save();b.setTransform(scale,0,0,scale,-78*scale,-20*scale)
for(let [tool,col,width,mirror,pts] of [...(F[5]||[]),...(paintStroke?[paintStroke]:[])]){
if(!pts.length||chosen(tool)||tool==2||tool==5||tool==7)continue
b.save()
if(tool==0)b.clip(new Path2D(lipstick(F[2])),'evenodd')
if(tool==1){let clip=new Path2D();for(let x of [124,176])clip.ellipse(x,83,18,6,0,0,Math.PI*2);b.clip(clip)}

if(tool==8)b.globalCompositeOperation='destination-out'
for(let side=0;side<=(mirror?1:0);side++){
b.save();if(side){b.translate(300,0);b.scale(-1,1)}
b.strokeStyle=b.fillStyle=col;b.lineJoin=b.lineCap='round';b.lineWidth=width
b.globalAlpha=[.86,.75,.49,.96,.32,.5,.92,.95,1][tool]
if(tool==6){let last
for(let j=0;j<pts.length;j+=2){
let x=pts[j],y=pts[j+1];if(last&&Math.hypot(x-last[0],y-last[1])<width*1.6)continue;last=[x,y]
b.beginPath();for(let k=0;k<8;k++){let l=k%2?width*.19:width*.62;b.lineTo(x+l*Math.cos(k*Math.PI/4),y+l*Math.sin(k*Math.PI/4))}b.closePath();b.fill()
}}else{
if(tool==4)b.filter='blur('+scale*width*.26+'px)'
b.beginPath();b.moveTo(pts[0]-.01,pts[1]);for(let k=0;k<pts.length;k+=2)b.lineTo(pts[k],pts[k+1]);b.stroke()
}
b.restore()
}
b.restore()
}
b.restore();g.drawImage(data.clean,0,0);g.drawImage(layer,0,0)
if(!chosen(0)&&(F[5]||[]).some(z=>z[0]==0)){
g.save();g.setTransform(scale,0,0,scale,-78*scale,-20*scale);g.clip(new Path2D(lipstick(F[2])),'evenodd')
g.strokeStyle='#55152966';g.lineWidth=.85;g.stroke(new Path2D('M137 128Q150 132 163 128'));g.strokeStyle='#ffffff88';g.lineWidth=1;g.stroke(new Path2D('M146 133Q150 134 153 133'));g.restore()}
g.save();g.setTransform(scale,0,0,scale,-78*scale,-20*scale)
for(let k of [0,1,3]){
let selected=chosen(k)
if(selected?.[2])styleFace(g,k,selected[2],selected[1])
else if(k==1&&m.userData.brow){g.strokeStyle='#50303a';g.lineCap='round';g.lineWidth=F[0]==1?3.3:2.3;g.save();for(let i=0;i<2;i++){g.stroke(new Path2D(m.userData.brow));g.translate(300,0);g.scale(-1,1)}g.restore()}
}
g.restore()
tex.needsUpdate=true
}
function showPaint(){if(headMesh){if(headMesh.userData.lip!==!!chosen(0)?.[2]){build();return}texturePaint(headMesh);frame()}}
let ray=new Q.Raycaster(),dotQueued=false
function hitFace(ev){
if(!headMesh||!renderer)return
let rect=canvas.getBoundingClientRect()
ray.setFromCamera(new Q.Vector2((ev.clientX-rect.left)/rect.width*2-1,1-(ev.clientY-rect.top)/rect.height*2),cam)
let hit=ray.intersectObject(headMesh,false)[0]
if(!hit)return
return [78+144*hit.uv.x,164-144*hit.uv.y].map(v=>Math.round(v*10)/10)
}
function daub(e){
let hit=hitFace(e)
if(!hit){hoverDot.style.display='none';return}
let rect=canvas.getBoundingClientRect(),r=sizes[brush]*rect.width*.9/(cam.right-cam.left)
Object.assign(hoverDot.style,{display:'block',width:r+'px',height:r+'px',left:e.clientX-rect.left+'px',top:e.clientY-rect.top+'px',background:(shades[brush][shade[brush]]||'#ffffff')+'55'})
if(!paintStroke)return
let pts=paintStroke[4],n=pts.length
if(n&&Math.hypot(hit[0]-pts[n-2],hit[1]-pts[n-1])<.45)return
pts.push(...hit)
if(!dotQueued){dotQueued=true;requestAnimationFrame(()=>{dotQueued=false;showPaint()})}
}
canvas.onpointerdown=e=>{
if(showing)return
canvas.setPointerCapture(e.pointerId)
if(t==11&&templates[brush])return
if(t==11){paintStroke=[brush,shades[brush][shade[brush]]||'#ffffff',sizes[brush],paired&&brush>0&&brush<8,[]];daub(e)}
else drag=[e.clientX,angle,e.clientY,!!hitFace(e)]
}
canvas.onpointermove=e=>{
if(t==11){if(!templates[brush])daub(e);return}
if(drag){angle=drag[1]+(e.clientX-drag[0])*.014;frame()}
else canvas.style.cursor=hitFace(e)?'zoom-in':'grab'
}
canvas.onpointerup=e=>{
if(paintStroke){if(paintStroke[4].length)F[5]=[...(F[5]||[]),paintStroke];paintStroke=null;showPaint();persist()}
else if(drag&&drag[3]&&Math.hypot(e.clientX-drag[0],e.clientY-drag[2])<6){t=11;angle=0;brushZoom=true;draw()}
drag=null}
canvas.onlostpointercapture=()=>{drag=null;if(paintStroke){paintStroke=null;showPaint()}}
canvas.onpointerleave=()=>hoverDot.style.display='none'
for(let b of document.querySelectorAll('[data-dir]'))b.onclick=()=>{angle=Number(b.dataset.dir)*Math.PI/2;frame()}
$('#zoom').onclick=()=>{zoom=!zoom;frame()}
function build(judgeSeat=false){
if(!judgeSeat){
zoom=t==5&&!hairTab||t==8||t==9&&jtab!=1
if(!renderer){$('#flat').innerHTML=render('0 -12 300 615',doll()+jewelrySVG());canvas.hidden=true;$('#spin').innerText='Für die 3D-Ansicht bitte WebGL aktivieren';return}
if(body){scene.remove(body);body.traverse(o=>{if(o.geometry){o.geometry.dispose();if(o.material.map&&!o.material.userData?.sharedMap)o.material.map.dispose();o.material.dispose()}})}
body=new Q.Group();scene.add(body)
}
let rig=judgeSeat?new Q.Group():body,me=rig,skinC=skin(),H=hair[T[5]],C=k=>colors[T[k]],d=S[0],u=S[1],b=S[2],sh=S[3],ha=S[5],veil=S[7],cloth=d>=0?C(0):u<0?'#fff5ee':C(1),bot=d>=0?C(0):b<0?'#7291bc':C(2)
let target=rig,matMode=null
function makeMat(c,shine=0,kind=matMode){
let resolved=kind||(shine>0?'metal':c===skinC?'skin':'fabric')
let baseCol=new Q.Color(c)
if(resolved==='hair'){
let sheenCol=baseCol.clone().lerp(new Q.Color('#fff2e4'),.42)
let mat=new Q.MeshPhysicalMaterial({color:baseCol,map:procTex.hairMap,bumpMap:procTex.hairBump,bumpScale:1.55,roughnessMap:procTex.hairRough,roughness:.58,metalness:.03,envMapIntensity:.42,sheen:.48,sheenRoughness:.46,sheenColor:sheenCol,clearcoat:.14,clearcoatRoughness:.42,side:Q.DoubleSide})
mat.userData.sharedMap=true
return mat
}
if(resolved==='skin'){
let subCol=baseCol.clone().lerp(new Q.Color('#e87c6c'),.32)
let mat=new Q.MeshPhysicalMaterial({color:baseCol,map:procTex.skinMap,bumpMap:procTex.skinBump,bumpScale:.28,roughness:.60,metalness:0,envMapIntensity:.28,sheen:.26,sheenRoughness:.68,sheenColor:subCol,clearcoat:.03,clearcoatRoughness:.58,side:Q.DoubleSide})
mat.userData.sharedMap=true
return mat
}
if(resolved==='metal'){
return new Q.MeshPhysicalMaterial({color:baseCol,roughness:Math.max(.14,.58-shine*.65),metalness:Math.min(.92,shine*1.45),envMapIntensity:.95,clearcoat:.35,clearcoatRoughness:.18,side:Q.DoubleSide})
}
let fSheen=baseCol.clone().lerp(new Q.Color('#ffffff'),.28)
return new Q.MeshPhysicalMaterial({color:baseCol,bumpMap:procTex.fabricBump,bumpScale:.82,roughness:.82,metalness:.01,envMapIntensity:.25,sheen:.28,sheenRoughness:.74,sheenColor:fSheen,side:Q.DoubleSide})
}
function mesh(g,c,x=150,y=300,z=0,shine=0,kind=matMode){
let m=new Q.Mesh(g,makeMat(c,shine,kind));m.position.set(x-150,300-y,z);target.add(m);return m}
function ball(x,y,z,a,b,r,c,shine=0,kind=matMode){let m=mesh(new Q.SphereGeometry(1,44,28),c,x,y,z,shine,kind);m.scale.set(a,b,r);return m}
function tube(points,r,c,shine=0,kind=matMode){
let pts=points.map(([x,y,z])=>new Q.Vector3(x-150,300-y,z))
return mesh(new Q.TubeGeometry(new Q.CatmullRomCurve3(pts),Math.max(18,points.length*2),r,14,false),c,150,300,0,shine,kind)}
function ring(x,y,z,a,b,r,c,s=0,kind=matMode){return tube(Array.from({length:45},(_,i)=>[x+a*Math.cos(i*Math.PI/22),y,z+b*Math.sin(i*Math.PI/22)]),r,c,s,kind)}
function paint(m,art,rect,base,transparent=false){
let im=new Image(),[x,y,w,h]=rect
im.onload=()=>{if(!judgeSeat&&me!==body)return
let a=document.createElement('canvas');a.width=im.width;a.height=im.height;let ctx=a.getContext('2d')
if(!transparent){ctx.fillStyle=base;ctx.fillRect(0,0,a.width,a.height)}
ctx.drawImage(im,0,0)
let map=new Q.CanvasTexture(a);map.colorSpace=Q.SRGBColorSpace;map.anisotropy=maxAniso;map.minFilter=Q.LinearMipmapLinearFilter;map.magFilter=Q.LinearFilter
if(m.material.map&&!m.material.userData?.sharedMap)m.material.map.dispose()
m.material.map=map;m.material.userData.sharedMap=false
if(m===headMesh){let clean=document.createElement('canvas');clean.width=a.width;clean.height=a.height;clean.getContext('2d').drawImage(a,0,0);m.userData.clean=clean;m.userData.overlay=clean.cloneNode();texturePaint(m)}m.material.color.set(0xffffff);m.material.needsUpdate=true;m.visible=true;if(judgeSeat)juryFrame();else frame()}
if(transparent){m.visible=false;m.material.transparent=true;m.material.alphaTest=.09}
let scaleFactor=w==144?8:5
im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(render(rect.join(' '),art).replace('<svg ','<svg width="'+w*scaleFactor+'" height="'+h*scaleFactor+'" '))
}
function shape(rows,c,art,rect,pleat=0,depth=0,kind=matMode){
let isHairLock=(kind==='hair'&&!rect&&depth>0)
let pos=[],uv=[],idx=[],N=rect?.[2]===144?192:isHairLock?44:76
rows.forEach(([y,a,b,x=150,z=0],j)=>{
let vCoord=rows.length>1?j/(rows.length-1):0
for(let n=0;n<=N;n++){
let phi=(n/N-.5)*Math.PI*2
let flute=isHairLock?(1+.048*Math.cos(6*phi)+.024*Math.cos(12*phi+.6)):1
let f=(1+pleat*Math.cos(14*phi)*j/rows.length)*flute,X=x+a*Math.sin(phi)*f,Z=z+b*Math.cos(phi)*f
pos.push(X-150,300-y,Z)
if(rect)uv.push(Math.cos(phi)<0?.002:(X-rect[0])/rect[2],1-(y-rect[1])/rect[3])
else uv.push((n/N)*(kind==='hair'?2.2:1),1-vCoord)
if(j&&n){let l=j*(N+1)+n;idx.push(l-N-2,l-1,l,l-N-2,l,l-N-1)}
}})
let g=new Q.BufferGeometry();g.setAttribute('position',new Q.Float32BufferAttribute(pos,3));g.setAttribute('uv',new Q.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
let obj=mesh(g,c,150,300,0,0,kind);if(art)paint(obj,art,rect,c)
return obj
}
function panel(art,x,y,w,h,z){let obj=mesh(new Q.PlaneGeometry(w,h),'white',x+w/2,y+h/2,z,0,'fabric')
paint(obj,art,[x,y,w,h],'white',true)}
const gold='#f5b854',pearl='#fff6ea'
function ribbon(x,y,z,c){for(let s of [-1,1])ball(x+s*10,y,z,12,8,5,c,0,'fabric').rotation.z=s*.3;ball(x,y,z+3,5,6,5,c,0,'fabric')}
let headStart=rig.children.length
function adjustHead(from){
for(let m of target.children.slice(from)){
m.scale.multiply(new Q.Vector3(.84,.9,.86))
m.position.x*=.84;m.position.y=150+(m.position.y-150)*.9;m.position.z*=.86
}}
let faceRows=[]
for(let j=0;j<=136;j++){
let q=Math.PI*j/136,cy=88-68*Math.cos(q),r=Math.sin(q)
let jaw=Math.max(0,cy-109)/45
faceRows.push([cy,62*r*(1-.16*jaw+.048*Math.exp(-((cy-143)**2)/54)),60*r,150,4+11*jaw])}
let faceObject=shape(faceRows,skinC,features(H,F,!judgeSeat),[78,20,144,144],0,0,'skin');if(!judgeSeat){headMesh=faceObject;headMesh.userData.brow=lastBrow;headMesh.userData.lip=!!chosen(0)?.[2]}let facial=faceObject.geometry
let fp=facial.attributes.position
for(let k=0;k<fp.count;k++){
let x=fp.getX(k),y=300-fp.getY(k),z=fp.getZ(k)
if(z<=5)continue
let bump=(cx,cy,w,h)=>Math.exp(-((Math.abs(x)-cx)**2/(w*w)+(y-cy)**2/(h*h)))
let depth=bridge(F[1],x,y)+3.5*bump(24,111,15,12)+1.4*bump(34,108,14,10)-2.4*bump(21,96,12,7)+2.2*bump(20,84,13,4.5)+3.4*bump(0,130,15,4.2)+3.8*bump(0,135,13,4.5)-1.2*bump(0,124,4,4)+4.2*bump(0,145,13,7)
fp.setZ(k,z+depth*.96)}
facial.computeVertexNormals()
for(let s of [-1,1]){
ball(150+61*s,103,14,10,15,10,skinC,0,'skin')
ball(150+63*s,102,22,5,8,2,new Q.Color(skinC).multiplyScalar(.78),0,'skin')
ball(150+61*s,113,19,6,6,6,skinC,0,'skin')}
let front=S[8]||0
function makeHair(ha,front,veil){
let FC=hair[T[13]??T[5]]
if(veil||ha>=0||front){
let prevMode=matMode
matMode=veil?'fabric':'hair'
try{
let hc=veil?C(7):H
let tint=(n,col=H)=>new Q.Color(col).multiplyScalar(n)
ball(150,80,-16,veil?78:72,78,68,hc)
let cap=[]
for(let i=0;i<17;i++){let q=i/16*1.46;cap.push([78-75*Math.cos(q),76*Math.sin(q),75*Math.sin(q),150,-3])}
let crownN=76
let crown=shape(cap,hc,null,null,0,0,matMode),scalp=crown.geometry,shades=[]
let verts=scalp.attributes.position
for(let k=0;k<verts.count;k++){
let x=verts.getX(k)/76,z=verts.getZ(k)/75,a=Math.floor(k/(crownN+1))/16
let mix=Math.max(0,Math.min(1,(z+.1)*5))
let shade=new Q.Color(hc).lerp(new Q.Color(veil?hc:FC),mix)
shades.push(shade.r,shade.g,shade.b)
let bang=veil?15:([18,16-14*Math.abs(x),-3+27*x*x,7+24*x,15,14,9+22*x*x,18,19,17,15-12*Math.abs(x),10+18*x*x,6+22*x,16,15,20][front]??16)
let lift=(bang-30*x*x)*Math.pow(a,4)
verts.setY(k,verts.getY(k)+lift)
if(z>0)verts.setZ(k,verts.getZ(k)-Math.pow(a,12)*19*z)
}
scalp.setAttribute('color',new Q.Float32BufferAttribute(shades,3))
crown.material.vertexColors=true;crown.material.color.set(0xffffff)
scalp.computeVertexNormals()

if(veil){
for(let s of [-1,1])tube([[150,39,47],[150+45*s,52,47],[150+65*s,99,26],[150+52*s,142,27],[150,169,40]],14,hc)
let end=[0,214,238,218,285,195,244][veil]
shape([[105,75,53,150,-15],[143,74,48,150,-11],[160,73,53,150,-3],[175,75,55],[Math.max(180,end-32),81,55],[end-10,81,56],[end,70,53],[end+1,0,0]],hc,part(7),[50,85,200,220],.025,0,'fabric')
tube([[85,127,33],[121,165,57],[187,175,53],[216,159,36]],4,hc)
}else{
function lock(y1,y2,path,c=H,steps=28){
let rows=[]
for(let j=0;j<=steps;j++){
let q=j/steps,[x,z,w,d]=path(q)
rows.push([y1+q*(y2-y1),Math.max(.2,w),Math.max(.2,d),x,z])}
return shape(rows,c,null,null,0,1,'hair')
}
function sculptedBun(cx,cy,cz,rx,ry,rz,col=H,coils=5){
ball(cx,cy,cz,rx*.86,ry*.82,rz*.86,tint(.94,col))
for(let k=0;k<coils;k++){
let pts=[],ang0=k*Math.PI*2/coils
for(let j=0;j<=22;j++){
let q=j/22,a=ang0+q*Math.PI*2.4,elev=(q-.5)*ry*1.45,rad=Math.sqrt(Math.max(.12,1-(elev/(ry*1.05))**2))
pts.push([cx+Math.cos(a)*rx*rad*.94,cy+elev,cz+Math.sin(a)*rz*rad*.94])
}
tube(pts,Math.max(4.5,rx*.22),tint(.92+(k%3)*.07,col))
}
}
function braidStrand(xFn,y1,y2,zFn,w0,w1,turns,col=H,tieColor='#d58b7a'){
for(let i=0;i<3;i++){
let ph=i*2.094
lock(y1,y2,q=>{
let r=(w0+(w1-w0)*q)
return [xFn(q)+r*.72*Math.sin(q*turns+ph),zFn(q)+r*.55*Math.cos(q*turns+ph),r*.62,r*.56]
},tint(.9+i*.08,col),34)
}
let ex=xFn(1),ez=zFn(1)
ring(ex,y2-6,ez,w1*1.15,w1,2.8,tieColor,.25,'fabric')
for(let k=-1;k<=1;k++){
lock(y2-3,y2+34,q=>[ex+k*4*q,ez-2*q,(w1*.85)*(1-q*q),(w1*.75)*(1-q*q)],tint(.95+k*.05,col),12)
}
}
function ponytailCascade(bx,by,bz,len,spread,dirX,col=H,bandCol='#e5af85'){
ball(bx,by,bz,20,18,19,tint(.94,col))
ring(bx,by,bz,21,19,3.4,bandCol,.25,'fabric')
let nStrands=7
for(let i=0;i<nStrands;i++){
let u=(i/(nStrands-1)-.5)*2,ph=i*1.15
lock(by-4,by+len-Math.abs(u)*24,q=>{
let arc=Math.sin(q*Math.PI*.85)
let sx=bx+dirX*(14*arc+18*q)+u*spread*(.35+.75*q)+7*Math.sin(q*7+ph)*q
let sz=bz-14*arc-12*q+Math.cos(u*1.8)*12*arc+4*Math.cos(q*7+ph)*q
let w=(13-Math.abs(u)*2.5)*(1-q**3.2)*Math.min(1,Math.sqrt(q*9)+.25)
return [sx,sz,w,w*.95]
},tint(.91+(i%3)*.07,col),28)
}
}

if(ha>=0){
// 0..18 existing styles + 19..29 brand new styles
const ends=[257,118,155,228,124,269,118,107,326,128,172,198,130,281,118,164,215,356,112,275,265,305,295,280,225,112,135,310,255,158]
let L=ends[ha]??240
let wave=[10,0,1,13,0,1,0,0,14,0,4,0,0,15,0,1,9,2,3,8,10,0,17,0,7,0,0,0,9,2][ha]??4
let vol=[3,10,13,16,18,22,24,29].includes(ha)
let customShort=[1,4,6,7,9,12,14,18,19,21,23,25,26,27,28].includes(ha)

if(!customShort){
let radius=ha==10?92:ha==29?72:vol?78:69
let innerLen=ha==24?L-18:L
lock(27,innerLen,q=>[150,-40-14*q,radius*(.85+.14*Math.sin(Math.PI*q))*(1-.32*q**8)*Math.sqrt(1-(1-q)**12),26-7*q],tint(.93))
// Main layered outer hair locks (13 strands for richer silhouette & structure)
let count=ha==16||ha==3?7:6
for(let i=-count;i<=count;i++){
let a=i/count,side=Math.abs(a)
let layerCut=ha==24?(i%2===0?-38:10):ha==2||ha==11||ha==29?-6*side:-22*side
let l=L+layerCut+5*Math.cos(2.1*i)
let amount=ha==16?24:ha==3?17:ha==22?13:ha==8?11:7.5
lock(14,l,q=>{
let blend=Math.sin(1.5708*Math.min(1,q*(l-14)/76))
let phase=ha==22?0.18*i:i*.55
let ripple=wave*Math.sin(amount*q+phase)*Math.sin(q*Math.PI*.88)
let flick=ha==24?14*Math.pow(q,4)*Math.sign(a||1):ha==29?-14*Math.pow(q,3.2)*Math.sign(a||1):0
let width=ha==16?12.5:vol?17:13.5
let tip=Math.sqrt(Math.max(0,1-q**(ha==2||ha==11||ha==29?28:7)))
let x=150+a*radius*(.87+.14*Math.sin(Math.PI*q))*blend+ripple+flick
let z=-43+(-30+33*side**2)*blend-10*q+wave*.48*Math.cos(q*amount+phase)+(ha==29?14*Math.pow(q,3.2):0)
return [x,z,width*tip*blend,tip*(vol?21:15)*blend]},tint(.91+.12*Math.cos(i*1.9)))
}
// Secondary fine surface depth strands for realistic layered movement
if([0,3,5,8,13,16,17,20,22,24].includes(ha)){
for(let i=-4;i<=4;i++){
let a=i/4.3,l=L-26-14*Math.abs(a)+(i%2)*16
lock(22,l,q=>{
let blend=Math.sin(1.5708*Math.min(1,q*2.6))
let sw=(wave+3)*Math.sin((ha==16?22:11)*q+i*.9)*Math.sin(q*Math.PI*.9)
let x=150+a*(radius+5)*blend+sw
let z=-49+(-28+28*Math.abs(a))*blend-14*q+(wave*.35)*Math.cos(10*q+i)
let w=9.5*Math.sqrt(Math.max(0,1-q**5))*blend
return [x,z,w,w*.88]},tint(1.04+.05*Math.sin(i*3)),22)
}
}
}

// Style-specific sculpted details:
// 1: High Dutt, 6: Twin Space Buns, 14: Ballerina Bun
for(let s of [-1,1]){
if([1,6,14].includes(ha)&&(s==1||ha==6)){
let x=150+(ha==6?s*58:0),y=ha==6?30:ha==14?24:15,r=ha==14?27:34
sculptedBun(x,y,-39,r,r*.84,r,H,ha==14?6:5)
ring(x,y+11,-39,r*.88,r*.92,2.4,ha==14?pearl:tint(1.16),ha==14?.35:0,'fabric')
}
// 4: Twin Zöpfe, 9: Side Ponytail, 12: Twin Flechtzöpfe
if([4,9,12].includes(ha)&&(ha!=9||s==1)){
let y=ha==9?59:96,x=150+s*(ha==9?63:62)
if(ha==12){
ball(x+s*8,y+6,-40,16,15,15,tint(.95))
braidStrand(q=>x+s*(10+6*Math.sin(q*3)),y,274,q=>-43-4*q,13,7,24,H,'#d58b7a')
}else{
ponytailCascade(x+s*10,y+8,-40,192,ha==9?24:20,s*(ha==9?1.2:0.75),H,'#e5af85')
}
}
}

// 7: Textured Layered Pixie Cut
if(ha==7){
for(let i=-4;i<=4;i++){
let a=i/4
lock(24,112-Math.abs(a)*16,q=>[150+a*64*(.75+.25*q),-30-32*(1-Math.abs(a)*.6)+6*q,12*(1-q**3),11*(1-q**3)],tint(.93+(i%2)*.09),18)
}
}

// 10: Natural Afro & 18: Short Curly Crop
if(ha==10||ha==18){
let r=ha==10?90:73,cy=ha==10?72:60,cz=ha==10?-26:-22
let puff=ball(150,cy,cz,r,ha==10?88:64,r,tint(.92))
let puffPos=puff.geometry.attributes.position
for(let j=0;j<puffPos.count;j++){
let v=new Q.Vector3().fromBufferAttribute(puffPos,j)
let f=1+.065*Math.cos(17*v.x)*Math.cos(16*v.y)*Math.sin(18*v.z)+.03*Math.sin(29*v.x+23*v.y)
puffPos.setXYZ(j,v.x*f,v.y*f,v.z*f)}
puff.geometry.computeVertexNormals()
// Sculpted individual curl clusters along silhouette
let clusterCount=ha==10?34:22
for(let k=0;k<clusterCount;k++){
let phi=Math.acos(1-2*(k+.5)/clusterCount),th=k*2.39996
let sx=Math.sin(phi)*Math.cos(th),sy=Math.cos(phi),sz=Math.sin(phi)*Math.sin(th)
if(sz>.42&&sy<.25)continue
let rad=ha==10?(14+(k%4)*3.2):(10+(k%3)*2.5)
ball(150+sx*r*.93,cy-sy*(ha==10?86:62)*.9,cz+sz*r*.93,rad,rad*.92,rad,tint(.88+(k%4)*.06))
}
}

// 19: Hoher Pferdeschwanz (High Sleek Ponytail)
if(ha==19){
ponytailCascade(150,24,-48,255,34,0,H,tint(1.12))
ring(150,26,-48,22,20,4.5,tint(.96))
}

// 20: Halboffen (Half-Up Top Knot + Flowing Waves)
if(ha==20){
sculptedBun(150,22,-22,23,19,22,H,4)
ring(150,30,-22,20,20,2.6,gold,.38,'fabric')
}

// 21: Fischgrätzopf (Central Thick Fishtail Braid)
if(ha==21){
for(let s of [-1,1])lock(52,118,q=>{let env=Math.sin(q*Math.PI*.85)+.25;return [150+s*(44*(1-q*.78)),-42-10*q,13*env,11*env]},tint(.95),18)
for(let k=0;k<22;k++){
let y=104+k*8.6,t=k/22,w=22*(1-t*.52)
for(let s of [-1,1]){
tube([[150+s*w*1.1,y-4,-46],[150+s*w*.45,y+2,-53],[150,y+7,-50]],Math.max(4.5,8.5-t*3.8),tint(.91+((k+(s>0?1:0))%3)*.06))
}
}
ring(150,292,-49,12,11,3.2,'#e5af85',.25,'fabric')
for(let k=-1;k<=1;k++)lock(290,328,q=>[150+k*5*q,-49-2*q,10*(1-q*q),9*(1-q*q)],tint(.95+k*.05),12)
}

// 23: Boxer-Braids (Twin Dutch Braids hugging head & falling down back)
if(ha==23){
for(let s of [-1,1]){
for(let k=0;k<9;k++){
let q=k/8,ang=q*1.65
let x=150+s*(22+22*Math.sin(q*2.2)),y=18+98*q,z=26-74*Math.sin(ang*.95)
ball(x,y,z,11,10,11,tint(.92+(k%2)*.09))
}
braidStrand(q=>150+s*(44+7*Math.sin(q*2.4)),106,294,q=>-48-4*q,13,7,26,H,'#c86384')
}
}

// 25: Undercut / Modern Structured Fade
if(ha==25){
for(let i=-4;i<=4;i++){
let a=i/4
tube([[150+a*38,24,26],[150+a*42+6,8,-4],[150+a*34+4,16,-42],[150+a*28,44,-66]],11.5-Math.abs(a)*2.8,tint(.93+(i%3)*.06))
}
}

// 26: Messy Bun + Loose Neck Tendrils
if(ha==26){
sculptedBun(150,16,-30,36,30,34,H,7)
for(let k=0;k<4;k++){
let a=k*1.57+.4
tube([[150+Math.cos(a)*26,18,-30+Math.sin(a)*22],[150+Math.cos(a+.7)*40,5,-30+Math.sin(a+.7)*34],[150+Math.cos(a+1.4)*24,26,-30+Math.sin(a+1.4)*20]],5.5,tint(1.06))
}
for(let s of [-1,1])lock(92,188,q=>[150+s*(52+10*Math.sin(q*6)),-26-8*q+16*q,5.5*(1-q**2.5),5*(1-q**2.5)],tint(1.04),20)
}

// 27: Box Braids (18 individual sculpted braided strands with subtle gold cuffs)
if(ha==27){
let nBraids=16
for(let i=0;i<nBraids;i++){
let a=(i/(nBraids-1)-.5)*2,side=Math.abs(a)
let len=288+Math.sin(i*1.9)*26-side*18
let bx=150+a*74,bz=-38+side*34
let pts=[]
for(let j=0;j<=18;j++){
let q=j/18
pts.push([bx+Math.sin(q*18+i)*2.4+a*12*q,34+q*(len-34),bz-14*(1-side)+Math.cos(q*18+i)*2.2-6*q])
}
tube(pts,5.2,tint(.88+(i%4)*.06))
if(i%3===0){
let cuffY=160+(i%5)*22
let q=(cuffY-34)/(len-34)
ring(bx+a*12*q,cuffY,bz-14*(1-side)-6*q,5.9,5.9,1.8,gold,.55,'metal')
}
}
}

// 28: Space-Zöpfe (High Twin Energetic Pigtails)
if(ha==28){
for(let s of [-1,1]){
ponytailCascade(150+s*56,34,-34,218,22,s*1.05,H,'#ee7ca4')
}
}
}

// --- FRONT HAIRSTYLES (0..15) with sculpted 3D strands ---
// 2: Gerader Pony (Structured Multi-Strand Full Bangs)
if(front==2){
for(let i=-4;i<=4;i++){
let a=i/4,cx=150+a*50
lock(24,78+Math.cos(a*1.4)*5,q=>[cx+a*6*q,48-Math.abs(a)*16+16*Math.sin(q*1.6)-4*q*q,11.5*(1-q**4),6.5*(1-q**3)],tint(.93+(i%3)*.06,FC),16)
}
}
// 6: Kurzpony (Feathered Short Micro-Bangs)
if(front==6){
for(let i=-4;i<=4;i++){
let a=i/4,cx=150+a*49
lock(25,63+(i%2)*4,q=>[cx+a*5*q,49-Math.abs(a)*15+15*Math.sin(q*1.5),10*(1-q**3.5),5.8*(1-q**3)],tint(.94+(i%3)*.06,FC),14)
}
}
// 9: Stirnlocke
if(front==9)tube(Array.from({length:28},(_,j)=>{let q=j/27;return [152+Math.cos(q*7)*16*(1-.58*q),47+20*q+6*Math.sin(q*7),59+5*q]}),4.2,FC)
// 5: Lockenpony (9 sculpted bouncing spiral curls)
if(front==5)for(let j=-4;j<=4;j++){
lock(26,72-5*Math.cos(j),q=>{
let r=9.8*(1-q**4)
return [150+j*13.5+6*Math.sin(q*8+j),47-2.2*Math.abs(j)+11*q+4.5*Math.cos(q*8+j),r+.2,r+.2]
},tint(.93+(j%3)*.06,FC),22)
}
// 8: Tolle (Structured Multi-Strand Voluminous Quiff)
if(front==8){
for(let i=-3;i<=3;i++){
let a=i/3
tube([[150+a*34,48,48-Math.abs(a)*12],[146+a*30,22,56-Math.abs(a)*10],[144+a*28,16,28],[148+a*26,28,-12]],11.5-Math.abs(a)*2.2,tint(.94+(i%3)*.06,FC))
}
}
// 1, 3, 4, 7: Parted / Wavy / Long Face-Framing Strands (upgraded with layered inner+outer strands)
if([1,3,4,7].includes(front))for(let side of [-1,1]){
let L=front==7?236:front==4?180:front==3?128:116
for(let layer of [0,1]){
lock(34,L-layer*18,q=>{
let y=34+(L-layer*18-34)*q,g=Math.min(1,(y-34)/57)
let sw=front==4?(10+layer*3)*Math.sin(q*10+layer):front==7?5*Math.sin(q*6+layer):0
let x=150+side*(20+layer*6+39*Math.sin(g*1.57)+sw)+(front==3?18*(1-g):0)
let r=(front==7?10.5:13.5)*(1-layer*.28)*(1-q**3)*Math.min(1,Math.sqrt(q*10))+.3
let tuck=Math.max(0,Math.min(1,(y-63)/32));tuck=tuck*tuck*(3-2*tuck)
return [x+side*(4*Math.sin(tuck*Math.PI)-sw*tuck*(y<122?1:Math.max(0,1-(y-122)/28))),49+layer*4-15*g+9*Math.sin(g*Math.PI)-53*tuck,r,r*.88]
},tint(layer?1.05:.95,FC),30)
}
}
// 10: Curtain Bangs (Layered sweeping cheekbone-framing curtain bangs)
if(front==10){
for(let side of [-1,1])for(let k=0;k<3;k++){
let len=102+k*24
lock(30,len,q=>{
let flare=Math.sin(q*Math.PI*.85)
let x=150+side*(6+k*7+56*Math.pow(q,.72)+8*Math.sin(q*4))
let z=56-k*4-18*q-26*Math.pow(q,2.4)+8*flare
let r=(10.5-k*1.6)*(1-q**2.8)*Math.min(1,Math.sqrt(q*8)+.2)
return [x,z,r,r*.75]
},tint(.93+k*.07,FC),24)
}
}
// 11: Wispy Pony (Airy Korean-style feathered bangs)
if(front==11){
for(let i=-3;i<=3;i++){
let a=i/3
lock(28,79+(i%2===0?6:-4),q=>[150+a*44+Math.sin(q*3+i)*2.5,52-Math.abs(a)*14+14*Math.sin(q*1.5),5.6*(1-q**2.2),4.2*(1-q**2.2)],tint(.94+(i%3)*.06,FC),16)
}
}
// 12: Schräger Pony (Sleek Diagonal Side-Swept Fringe)
if(front==12){
for(let k=0;k<5;k++){
let yEnd=64+k*12
lock(24,yEnd,q=>{
let x=116+k*10+q*(86-k*7)
let z=49+16*Math.sin(q*Math.PI*.75)-Math.abs(x-150)*.34
let r=(10.5-k*.9)*(1-q**3.2)*Math.min(1,Math.sqrt(q*9)+.25)
return [x,z,r,r*.7]
},tint(.92+(k%3)*.07,FC),20)
}
}
// 13: Flechtkranz (3D Braided Halo Headband across front hairline)
if(front==13){
for(let i=0;i<3;i++){
let pts=[],ph=i*2.094
for(let j=0;j<=36;j++){
let q=j/36,ang=(q-.5)*Math.PI*1.12
let bx=150+Math.sin(ang)*67,by=32+Math.pow(Math.abs(q-.5)*2,1.8)*42,bz=42*Math.cos(ang)+12
pts.push([bx+Math.cos(q*26+ph)*3.2,by+Math.sin(q*26+ph)*4.2,bz+Math.cos(q*26+ph)*2.8])
}
tube(pts,5.4,tint(.91+i*.08,FC))
}
}
// 14: Baby-Locken (Sculpted spiral curls framing temples & forehead)
if(front==14){
for(let i=-3;i<=3;i++){
let a=i/3,side=i<0?-1:1,len=64+Math.abs(a)*38
let pts=[]
for(let j=0;j<=24;j++){
let q=j/24
pts.push([150+a*52+Math.cos(q*11+i)*5.5*(1-q*.4),34+q*(len-34),55-Math.abs(a)*16+Math.sin(q*11+i)*4.5-10*q*Math.abs(a)])
}
tube(pts,3.6,tint(.94+(i%3)*.06,FC))
}
}
// 15: Zurückgekämmt (Slicked-back structured volume)
if(front==15){
for(let i=-4;i<=4;i++){
let a=i/4
tube([[150+a*42,46,45-Math.abs(a)*14],[150+a*45,22,22-Math.abs(a)*10],[150+a*40,14,-18],[150+a*34,36,-56]],9.5-Math.abs(a)*1.5,tint(.92+(i%3)*.07,FC))
}
}
}
}finally{matMode=prevMode}
}
}
let headEnd=rig.children.length
makeHair(ha,front,veil)
adjustHead(headStart)
if(t==5){
let page=hairTab,idx=0
function nextThumb(){
if(t!=5||me!==rig||page!=hairTab)return
let btn=$('article').children[idx]
if(!btn)return
if(!rig.children[headStart].material.map){requestAnimationFrame(nextThumb);return}
let tr=ensureThumbRenderer()
let temp=new Q.Group(),world=new Q.Scene()
if(thumbEnv)world.environment=thumbEnv
for(let light of scene.children)if(light.isLight)world.add(light.clone())
world.add(temp)
for(let m of rig.children.slice(headStart,headEnd))temp.add(m.clone())
target=temp
try{makeHair(page?hairOptions(1)[idx]-1:ha,page?front:hairOptions(0)[idx],0);adjustHead(headEnd-headStart)}
finally{target=rig}
temp.rotation.y=page?Math.PI:0
let bounds=new Q.Box3().setFromObject(temp),top=bounds.max.y+8,low=bounds.min.y-7
let h=page?Math.max(189,top-low):196,mid=page?(top+low)/2:top-98
let smallCam=new Q.OrthographicCamera(-h/2,h/2,mid+h/2,mid-h/2,1,1600)
smallCam.position.z=800
tr.setSize(320,320)
tr.render(world,smallCam)
let img=document.createElement('canvas');img.width=img.height=320;img.style='height:75%;max-width:100%;display:block;margin:0 auto 3px;object-fit:contain'
img.getContext('2d').drawImage(tr.domElement,0,0)
btn.firstElementChild.replaceWith(img)
for(let m of temp.children.slice(headEnd-headStart)){m.geometry.dispose();m.material.dispose()}
idx++;requestAnimationFrame(nextThumb)
}
requestAnimationFrame(nextThumb)
}

shape([[134,13.5,14],[152,13.5,14],[164,18,16.5],[172,36,22],[178,42,24]],skinC,null,null,0,0,'skin')
let skirt=d>=0||[0,2,3,7,9,10,11,13].includes(b)||(b>=15&&b<=32&&b%2==1)
let end=d>=0?([390,468,367,553,353,412,375,535,426,552,349,480,403,541,370,461,505,422][d]||550):([363,530,520,395,362,545,530,438,442,399,359,375,548,548,548,360,540,435,527,399,547,545,371,386,540,365,545,500,443,415,511,551,391,528,543,536,548,381,550][b]||335)
let width=d>=0?([87,106,88,106,88,88,94,73,86,125,81,63,94,73,86,63,81,101,88,80,106,92,100,117][d]):([87,0,106,88,0,0,0,89,0,72,81,65,0,85,0,84,0,101,0,79,0,94,0,56,0,100,0,97,0,71,0,101][b]||70)
let longTop=d<0&&u>=12&&u<15,hem=longTop?[365,395,349][u-12]:267
let armLong=d>=18||[6,12].includes(d)||d<0&&[2,5,6,10,12,13,14,15,16,...sleeves].includes(u)
let art=d>=0?part(0):topArt()
let roomy=d<0&&freshTops[u],denimTop=roomy&&[19,25].includes(u)
shape([[161,16,17],[170,41,26],[181,53,31],[206,roomy?51:47,roomy?35:33],[241,roomy?50:40,roomy?35:28],[hem,longTop?71:roomy?49:42,longTop?54:roomy?35:26],[hem+1,0,0]],cloth,art,[36,140,228,270])
if(denimTop||roomy&&u==1){
for(let side of [-1,1]){
let points=[0,19,29,side*32,29,23,side*17,1,35]
let geo=new Q.BufferGeometry();geo.setAttribute('position',new Q.Float32BufferAttribute(points,3));geo.computeVertexNormals()
mesh(geo,denimTop?cloth:'#fffaf3',150,200,2)
}}
if(roomy&&u==21)ball(150,175,-22,47,22,29,cloth)
if(!skirt&&b>=0){
shape([[247,41,29],[257,48,35],[280,55,37],[294,52,36],[299,40,25],[299,0,0]],bot,part(2),[42,230,216,340])
if(!longTop){ring(150,254,0,46,33,2,bot);if(b>=0)ball(150,256,35,3.8,3.8,2,gold,.4)}
}
if(skirt){
shape([[248,41,29],[264,47,35],[292,Math.min(width,58),41],[end-7,width,width*.67],[end,width,width*.67],[end+1,0,0]],bot,d>=0?art:part(2),[10,235,280,345],.044)
ring(150,end-5,0,width,width*.67,2.4,bot)
}
let style=showing||replay?pose:0
rig.userData.limbs=[]
for(let s of [-1,1]){
let armIndex=rig.children.length
let x=150+s*29,sx=150+s*46,ax=150+s*79
let hand=judgeSeat?[150+s*29,245,80]:style==1&&s==1?[243,102,34]:style==2||style==3&&s<0?[150+s*65,252,42]:[ax,318,15]
let elbow=judgeSeat?[150+s*58,245,27]:hand[1]<200?[260,212,15]:hand[1]<300?[150+s*98,238,0]:[150+s*68,248,3]
let shoulder=[sx,188,0],cuff=hand.map((v,i)=>v*.86+elbow[i]*.14)
tube([shoulder,elbow,hand],10,skinC)
if(hand[1]>300)shape([[181,2,3,sx],[193,13,14,sx+s*3],[215,12.5,13,sx+s*11],[245,10.6,11,elbow[0],3],[261,11.3,12,elbow[0]+s*2,5],[302,8.5,9,ax,13]],skinC)
if(d>=0||u>=0||who==3){
let tip=armLong?cuff:shoulder.map((v,i)=>v*.53+elbow[i]*.47)
tube(armLong?[shoulder,elbow,tip]:[shoulder,tip],armLong?16:18,cloth)
ball(sx,190,0,18,18,18,cloth)
if(roomy&&armLong)ball(...tip,16.3,6,16.3,denimTop?new Q.Color(cloth).multiplyScalar(.77):cloth)
if(roomy&&[7,22,23].includes(u))tube([[sx,177,7],[sx+s*10,190,13],[tip[0],tip[1],tip[2]+15]],2.2,pearl)
}
let wrist=rig.children.length
shape([[290,9,8],[296,10,8],[303,10.6,8.4],[311,9.5,7.8],[316,7,6],[318,4,4],[319,0,0]],skinC)
ball(150-s*8,303,4,4,8,4,skinC).rotation.z=-s*.32
if(S[10]){
let j=S[10],cc=C(10),r=armLong?16:12
for(let k=0;k<(j==3?3:1);k++)ring(150,287+k*3.6,0,r,r,j==4?3:1.55,j==2||j==3&&k!=1?gold:cc,.42)
if(j==4){ball(150,288,r,7,7,3,gold,.5);ball(150,288,r+2,5.8,5.8,2,pearl);tube([[150,284,r+4],[150,288,r+4],[153,289,r+4]],.65,'#623643')}
if(j==5)ribbon(150,289,r+1,cc)
if(j==1||j==2||j==3)for(let k=0;k<14;k++)ball(150+r*Math.sin(.449*k),j==3?291:287,r*Math.cos(.449*k),2.8,2.8,2.8,j==1?pearl:k%2?gold:cc,.17)
if(j==2){ball(150,292,r+2,5,5,3,gold,.5);ball(150,292,r+4,3.4,3.4,2,cc)}
}
let group=new Q.Group()
for(let m of rig.children.slice(wrist))group.add(m)
group.position.set(hand[0]-150,300-hand[1],hand[2])
group.quaternion.setFromUnitVectors(new Q.Vector3(0,-1,0),new Q.Vector3(hand[0]-elbow[0],elbow[1]-hand[1],hand[2]-elbow[2]).normalize())
rig.add(group)
let arm=walking&&!judgeSeat?joint(armIndex,s*46,190):null,legIndex=rig.children.length
if(!judgeSeat){
if(end<548){let start=end-14,legs=[[start,19,19,x]];if(start<396)legs.push([400,15,16,x],[438,17,17,x],[473,16,16,x]);legs.push([540,12,13,x]);if(sh>=0)legs.push([554,13,14,x]);shape(legs,skinC)}
if(!skirt&&b<0){
let pos=[],tri=[],N=64
let rows=[[250,43,30,0],[259,46,32,0],[274,50,34,0],[289,53,35,.035],[301,54,34,.18],[313,54,32,.59],[325,54,30,.93],[337,54,29,1],[350,54,29,1],[351,53,28,1]]
rows.forEach(([y,w,r,taper],j)=>{
for(let k=0;k<=N;k++){
let a=k*Math.PI/N
let dx=(1-taper)*(w*Math.sin(a)-.45)+taper*(28-26*Math.cos(2*a))-1.4*Math.sin(taper*Math.PI)
let z=r*((1-taper)*Math.cos(a)+taper*Math.sin(2*a))
pos.push(s*dx,300-y,z)
if(j&&k){let q=j*(N+1)+k;tri.push(q-N-2,q-1,q,q-N-2,q,q-N-1)}
}})
let g=new Q.BufferGeometry();g.setAttribute('position',new Q.Float32BufferAttribute(pos,3));g.setIndex(tri);g.computeVertexNormals();mesh(g,bot)
ball(150+s*28,350,0,25.9,1,29,bot)
}else if(!skirt){
let wide=[5,12,16,20,25,26,28,32,33,36,38].includes(b),r=wide?26:b==18?17:21
shape([[264,22,25,150+s*22],[277,27,32,150+s*26],[306,27,30,x],[end-12,r,r+2,x],[end,r,r+2,x],[end+1,0,0,x]],bot,part(2),[42,230,216,340])
}
if(sh<0){
shape([[530,11.8,12.7,x],[541,12,13,x],[550,12.5,15,x,1],[556,13,19,x,5],[562,14,24,x,10],[568,15,27,x,13],[573,14,25,x,13],[575,11,21,x,12],[576,0,0,x,12]],skinC)
for(let j=0;j<5;j++)ball(x+s*[-10,-3,3,8,12][j],569+j*.36,[38,38,36,33,30][j],4.7-.49*j,5.6-.42*j,7-j*.8,skinC)
}else{
let sc=C(3),high=[1,4,14,17,20,8,5].includes(sh),sy=high?([1,4,14,20].includes(sh)?477:511):538
if(!skirt||end<529)sy=Math.min(545,Math.max(sy,end-6))
if(sh==14||sh==20)ring(x,sy+8,0,18,21,5,pearl)
shape([[sy,18,21,x],[552,19,23,x,4],[565,21,35,x,10],[575,19,32,x,11],[576,0,0,x]],sc,part(3),[88,448,124,145])
ball(x,560,23,20,14,26,sc)
ball(x,572,12,21,6,37,[7,9,12,16].includes(sh)?'#c99866':sh==17?'#423146':pearl)
if([0,19,23].includes(sh))ribbon(x,549,33,sh==23?gold:pearl)
else if(![1,3,4,12,13,14,18,20,22].includes(sh))for(let k=0;k<3;k++)tube([[x-9,540+5*k,24+6*k],[x,541+5*k,26+6*k],[x+9,540+5*k,24+6*k]],1.5,pearl)
else ring(x,sy+4,0,18,21,3,sh==14||sh==20?pearl:gold)
}
if(walking&&!judgeSeat){let leg=joint(legIndex,s*29,292);rig.userData.limbs.push({s,arm,leg})}
let bagStart=rig.children.length
if(s==1&&S[4]){
let bx=hand[0]+19,by=hand[1]+54,bz=hand[2]+25
tube([[bx-24,by-9,bz],[hand[0],hand[1],hand[2]],[bx+23,by-9,bz]],3,gold)
let bag=C(4)
if(S[4]==5){for(let side of [-1,1])ball(bx+side*11,by,bz,20,26,13,bag).rotation.z=-side*.49}
else if(S[4]%2)ball(bx,by,bz,34,26,14,bag)
else shape([[by-25,0,0,bx,bz],[by-24,31,12,bx,bz],[by+22,37,14,bx,bz],[by+23,0,0,bx,bz]],bag)
if(S[4]==1)ribbon(bx,by,bz+15,pearl)
else{tube([[bx-27,by-16,bz+9],[bx,by+2,bz+15],[bx+27,by-16,bz+9]],1.5,pearl);ball(bx,by+2,bz+17,5,5,3,gold,.45)}
}
if(walking&&arm)for(let o of rig.children.slice(bagStart)){o.position.sub(arm.position);arm.add(o)}
}
if(S[9]){
let startEar=rig.children.length
let j=S[9],cc=j==2?gold:j==1?pearl:C(9),xx=150+s*(veil?77:62),zz=veil?42:29
ball(xx,116,zz,5,5,5,cc,.25)
if(j==2||j==4)mesh(new Q.TorusGeometry(j==2?9:6,2,10,32),cc,xx,127,zz,.4)
if(j==3||j==5){tube([[xx,116,zz],[xx,131,zz]],1.4,gold);ball(xx,132,zz,6,j==5?9:6,6,j==5?cc:pearl)}
if(j==6){for(let k=0;k<5;k++)ball(xx+7*Math.sin(k*1.257),124+7*Math.cos(k*1.257),zz+1,4,4,3,cc);ball(xx,124,zz+4,4,4,3,gold,.4)}
if(j==7)for(let k=0;k<2;k++)mesh(new Q.TorusGeometry(7-k,1.6,10,30),k?gold:cc,xx,123+k*11,zz,.45)
if(j==8)for(let k=0;k<3;k++)ball(xx,122+k*8,zz,3+k,4,4,k==1?cc:pearl)
adjustHead(startEar)
}
}
if(S[11]){
let j=S[11],cc=C(11),y=veil?177:171,z=veil?52:36
let path=Array.from({length:25},(_,i)=>[110+i*80/24,y+Math.sin(i*Math.PI/24)*(18+j*5),z-12*Math.pow((i-12)/12,2)])
tube(path,2,j==2?gold:cc,.35)
if(j==1||j==4)path.forEach(v=>ball(...v,3,3,3,j==1?pearl:cc))
if(j!=1)ball(150,y+24+j*5,z,6,j==3?10:6,5,j==2?gold:cc,.25)
if(j==5)ribbon(150,y+23+j*5,z+3,cc)
}
let headExtras=rig.children.length,extra=S[6]
if(extra&&t!=11){
let cc=C(6)
if([2,7,13,21].includes(extra)){panel(part(6),80,72,140,60,67);for(let s of [-1,1])tube([[150+s*51,96,66],[150+s*66,95,42],[150+s*72,97,2]],2,cc)}
else if([6,11,14,17,23].includes(extra)){
ball(150,33,-2,84,43,83,cc);ring(150,55,0,80,80,6,extra==23?pearl:cc)
if(extra==6||extra==14)ball(150,57,extra==6?68:0,extra==6?71:97,5,extra==6?48:97,cc)
if(extra==23)ball(150,-9,0,15,15,15,pearl)
}else if(extra==8){for(let s of [-1,1])ball(150+s*78,97,0,17,25,26,cc);tube(Array.from({length:23},(_,i)=>[150+80*Math.cos(i*Math.PI/22),92-92*Math.sin(i*Math.PI/22),0]),6,cc)}
else if(extra==1||extra==20){ribbon(209,46,53,cc);if(extra==20)ribbon(91,46,53,cc)}
else panel(part(6),45,-22,210,155,72)
}
adjustHead(headExtras)
if(judgeSeat){
let chair='#552548'
ball(150,216,-51,75,95,16,chair)
ball(150,193,-51,74,60,15,'#ae6a84')
for(let s of [-1,1])tube([[150+s*28,284,0],[150+s*28,303,57],[150+s*28,380,67]],21,'#38334b')
let desk=mesh(new Q.BoxGeometry(171,16,110),'#9a5964',150,267,95)
desk.rotation.y=-rig.rotation.y
return rig}
if(game.pet){
let x=18,c=game.pet==1?'#e7a666':'#fff7ef'
ball(x,549,55,20,29,19,c);ball(x,511,59,25,23,22,c)
for(let s of [-1,1]){ball(x+14*s,491,52,8,game.pet==2?27:13,7,c);ball(x+9*s,509,79,3,4,3,'#38233a');ball(x+11*s,571,67,9,6,10,c)}
ball(x,517,81,4,3,3,'#b57375')
}
frame()
}
const people=['Jasmina','Leyla','Amira','Tarek','Leonie','Mia','Nockle'],themes=['Freies Styling','Hochzeit','Schule','Zuckerfest','Winter','Sommerurlaub','Geburtstag','Prinzessin','Alles in Schwarz','Pink Party','Sport','Ramadan','Luxus-Shopping']
const SAVE_VERSION=1
function defaultGameState(){
return {stars:0,boxes:0,gold:0,purchases:0,unlocked:[],album:[],theme:0,bg:0,glitter:0,pet:0,deco:0,pose:0,walk:0,claimed:[],lastRemarks:[],seenTip:false}
}
let jtab=0,game=defaultGameState()
const key='lumi.world.v3'
function clampInt(v,min,max,fallback=min){
return Number.isFinite(v)?Math.max(min,Math.min(max,Math.trunc(v))):fallback
}
function isValidLook(entry){
return !!(entry&&typeof entry==='object'&&Array.isArray(entry.S)&&entry.S.length>=8&&Array.isArray(entry.T)&&entry.T.length>=8&&Array.isArray(entry.F)&&entry.F.length>=5)
}
function sanitizeSaveData(raw){
if(!raw||typeof raw!=='object')return null
let g=defaultGameState()
if(raw.game&&typeof raw.game==='object'){
let src=raw.game
g.stars=clampInt(src.stars,0,999999,0)
g.boxes=clampInt(src.boxes,0,9999,0)
g.gold=clampInt(src.gold,0,9999,0)
g.purchases=clampInt(src.purchases,0,9999,0)
g.theme=clampInt(src.theme,0,themes.length-1,0)
g.bg=clampInt(src.bg,0,5,0)
g.glitter=clampInt(src.glitter,0,2,0)
g.pet=clampInt(src.pet,0,2,0)
g.deco=clampInt(src.deco,0,2,0)
g.pose=clampInt(src.pose,0,3,0)
g.walk=clampInt(src.walk,0,2,0)
g.seenTip=Boolean(src.seenTip)
if(Array.isArray(src.unlocked))g.unlocked=[...new Set(src.unlocked.filter(i=>Number.isInteger(i)&&i>=0&&i<32))]
if(Array.isArray(src.claimed))g.claimed=src.claimed.filter(v=>typeof v==='string').slice(-500)
if(Array.isArray(src.lastRemarks))g.lastRemarks=src.lastRemarks.filter(a=>Array.isArray(a)).slice(0,3)
if(Array.isArray(src.album))g.album=src.album.filter(o=>o&&typeof o==='object'&&Array.isArray(o.S)&&Array.isArray(o.T)&&Array.isArray(o.F)&&typeof o.src==='string').map(o=>({...o,who:clampInt(o.who,0,people.length-1,0),theme:clampInt(o.theme,0,themes.length-1,0),bg:clampInt(o.bg,0,13,0),border:clampInt(o.border,0,4,0),score:clampInt(o.score,0,10,0),tags:Array.isArray(o.tags)?o.tags:[]}))
}
let nextLooks=[]
if(Array.isArray(raw.looks)){
for(let i=0;i<people.length;i++){
if(isValidLook(raw.looks[i]))nextLooks[i]={S:raw.looks[i].S.slice(),T:raw.looks[i].T.slice(),F:structuredClone(raw.looks[i].F)}
}
}
let nextWho=clampInt(raw.who,0,people.length-1,0)
return {version:SAVE_VERSION,game:g,looks:nextLooks,who:nextWho}
}
function applySaveData(clean){
game=clean.game
looks=clean.looks
who=clean.who
if(isValidLook(looks[who]))({S,T,F}=looks[who])
else resetLook()
}
function persist(){
looks[who]={S,T,F}
try{
localStorage.setItem(key,JSON.stringify({version:SAVE_VERSION,game,looks,who}))
$('#warning').textContent=''
}catch(err){
console.warn('Speichern im Browser fehlgeschlagen:',err)
$('#warning').textContent='Speichern im Browser nicht möglich. Bitte deine Bilder herunterladen oder ein Backup exportieren.'
}
}
try{
let rawText=localStorage.getItem(key)
if(rawText){
let parsed=sanitizeSaveData(JSON.parse(rawText))
if(parsed)applySaveData(parsed)
else console.warn('Ungültiger Spielstand ignoriert, verwende Standardwerte.')
}
}catch(err){
console.warn('Spielstand konnte nicht geladen werden:',err)
}
const addOns=[['Perlen','Creolen','Tropfen','Goldring','Kristall','Blüten','Doppelreif','Perlenkette'],['Perlenband','Goldreif','Drei Reifen','Uhr','Schleife'],['Perlenkette','Goldkette','Kristall','Korallen','Schleife']]
function jewelrySVG(){
return (S[9]?B(e(89,125,6,colors[T[9]])):'')+(S[10]?B(p('M65 298L84 304','none',colors[T[10]],6)):'')+(S[11]?p('M110 174Q150 239 190 174','none',colors[T[11]],4):'')
}
function jewels(){
buttons('#modes',['Ohrringe','Armbänder','Ketten'],jtab,i=>jtab=i)
let k=9+jtab
buttons('#colors',colors.map(()=>' '),T[k],i=>T[k]=i)
$('#colors').querySelectorAll('button').forEach((el,i)=>{let label='Farbe '+(i+1);el.style.background=colors[i];el.title=label;el.setAttribute('aria-label',label)})
buttons('article',['Ohne',...addOns[jtab]].map((v,i)=>{
let c=i==2?'#e4ad43':i==1?'#eedabe':colors[T[k]],circle=(x,y,r)=>p('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0','none',c,4)
let art=jtab==0?B(e(125,27,6,c)+(i==6?A(125,43,1.8,flower):i==7?circle(125,41,12)+circle(125,59,9):i==8?[37,49,61].map(y=>e(125,y,5,c)).join(''):i==2||i==4?circle(125,49,i==2?16:11):i>1?e(125,49,9,c,14):'')):jtab==1?circle(150,44,30)+(i==4?e(150,73,11,'white'):i==5?A(150,69,.65,bow(c)):i==3?circle(150,44,24)+circle(150,44,18):''):p('M112 12Q150 104 188 12','none',c,4)+(i==5?A(150,61,.64,bow(c)):e(150,63,7,c,i==3?13:7))
return render('94 0 112 90',i?art:'')+v
}),S[k],i=>S[k]=S[k]==i?0:i)
}
$('#theme').innerHTML=themes.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')
$('#theme').value=game.theme
$('#theme').onchange=e=>{game.theme=+e.target.value;persist()}
let modal=$('#modal'),content=$('#content')
function popup(html){content.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close()
const gradients=[['#fff5df','#efb7cc'],['#dcfaff','#80b8de'],['#ffeecc','#ee996b'],['#c9bffe','#58489e'],['#d5ffe8','#7cb8aa'],['#ffddf7','#cf77b2']]
const prizes=[['Himmelblau','bg',1],['Sternenglanz','glitter',1],['Kätzchen','pet',1],['Winken','pose',1],['Blumen im Zimmer','deco',1],['Goldener Laufsteg','walk',1],['Sonnenuntergang','bg',2],['Herzfunken','glitter',2],['Häschen','pet',2],['Hände an die Hüfte','pose',2],['Disco im Zimmer','deco',2],['Eislaufsteg','walk',2],['Lavendel','bg',3],['Modelpose','pose',3],['Minze','bg',4],['Rosa Wolken','bg',5]]
function level(){return Math.min(50,1+Math.floor(game.stars/100))}
function title(){let l=level();return l>=50?'Fashion-Legende':l>=30?'Superstar':l>=20?'Modedesigner':l>=10?'Fashion-Profi':l>=5?'Stylist':'Modeanfänger'}
function refresh(){
$('#hud').textContent='★ '+game.stars+' · Level '+level()
$('#rewards').textContent='🎁 '+(game.boxes+game.gold)
$('#stage').style.background='radial-gradient('+gradients[game.bg].join(',')+')'
$('#stage').dataset.deco=['','🌸','🪩'][game.deco]
$('#walk').style.background=['','#ffcd63','#9be8ff'][game.walk]
$('#spark').innerHTML=game.glitter||showing?Array.from({length:24},(_,i)=>'<i style="left:'+((i*37)%99)+'%;top:'+((i*29)%87)+'%;animation-delay:-'+i*.21+'s">'+(game.glitter==2?'♡':'✦')+'</i>').join(''):''
}
function gifts(note=''){
popup('<h2>Deine Belohnungen</h2><strong>Level '+level()+' · '+title()+' · '+game.stars+' ★</strong><p><progress id=level max=100 value="'+(level()==50?100:game.stars%100)+'"></progress></p><p id=giftNote></p><button id=openBox class=primary>🎁 Öffnen ('+game.boxes+')</button><button id=openGold>👑 Goldbox ('+game.gold+')</button><h3>Dein Studio</h3><p>Tippe auf eine Belohnung, um sie ein- oder auszuschalten. Posen siehst du auf dem Laufsteg und im Fotostudio.</p><div id=prizes></div><div class="backup-section"><h3>Spielstand sichern</h3><p>Speichere deinen Fortschritt als Datei oder lade ein vorhandenes Backup.</p><div class="backup-actions"><button type="button" id="exportSave">↓ Backup exportieren</button><button type="button" id="importSaveBtn">↑ Backup laden</button><input type="file" id="importSaveFile" accept="application/json,.json" hidden></div><div id="backupStatus" aria-live="polite"></div></div>')
$('#giftNote').textContent=note
for(let [id,type] of [['openBox','boxes'],['openGold','gold']]){
let el=$('#'+id);el.disabled=!game[type];el.style.opacity=el.disabled?.45:1
el.onclick=()=>{
if(!game[type])return
game[type]--
let available=prizes.map((_,i)=>i).filter(i=>!game.unlocked.includes(i))
let list=[]
for(let n=0;n<(type=='gold'?2:1);n++){
if(!available.length){game.stars+=50;list.push('50 ★');continue}
let id=available.splice(Math.floor(Math.random()*available.length),1)[0]
game.unlocked.push(id);list.push(prizes[id][0]);game[prizes[id][1]]=prizes[id][2]}
draw();gifts('Erhalten · '+list.join(' + '))}
}
prizes.forEach(([name,k,v],i)=>{
let owned=game.unlocked.includes(i),b=document.createElement('button')
b.textContent=name+(owned?'':' · 100 ★');b.className=game[k]==v?'active':''
b.onclick=()=>{if(!owned){if(game.stars<100*(game.purchases||0)+100)return gifts('Für diesen Bonus brauchst du noch Sterne. Auch Geschenke enthalten Boni.')
game.purchases=(game.purchases||0)+1;game.unlocked.push(i)}
game[k]=game[k]==v?0:v;draw();gifts()}
$('#prizes').append(b)})
if(showing){let next=document.createElement('button');next.className='primary';next.textContent='Weiter zum Fotostudio';next.onclick=()=>studioPhoto(result?result.score:0);content.querySelector('h2').after(next)}
$('#prizes').prepend('Verfügbar · '+(game.stars-100*(game.purchases||0))+' ★ ')
$('#exportSave').onclick=()=>{
looks[who]={S,T,F}
let blob=new Blob([JSON.stringify({version:SAVE_VERSION,game,looks,who},null,2)],{type:'application/json'})
let url=URL.createObjectURL(blob),a=document.createElement('a')
a.href=url;a.download='jasmina-spielstand.json';a.click()
setTimeout(()=>URL.revokeObjectURL(url),1500)
$('#backupStatus').textContent='✓ Backup heruntergeladen.'
}
$('#importSaveBtn').onclick=()=>$('#importSaveFile').click()
$('#importSaveFile').onchange=async e=>{
let file=e.target.files?.[0];if(!file)return
try{
let clean=sanitizeSaveData(JSON.parse(await file.text()))
if(!clean)throw new Error('Ungültiges Format')
applySaveData(clean);$('#theme').value=game.theme;draw();gifts('✓ Backup erfolgreich geladen!')
}catch(err){
console.warn('Backup-Import fehlgeschlagen:',err)
$('#backupStatus').textContent='Die Datei ist kein gültiges Jasmina-Backup.'
}
}
}
$('#hud').onclick=$('#rewards').onclick=()=>gifts()
function judge(){
let d=S[0]>=0,clothes=d?[0]:[1,2].filter(k=>S[k]>=0),shoes=S[3]>=0,acc=[4,6,9,10,11].filter(k=>S[k]>0),keys=[...clothes,...(shoes?[3]:[]),...acc,...(S[7]?[7]:[])]
let cols=keys.map(k=>T[k]),count=new Set(cols).size,repeat=count<cols.length,complete=d||clothes.length==2
let score=1+(complete?3:clothes.length?1:0)+(shoes?2:0)+Math.min(2,acc.length)+(cols.length>1&&count<=4?1:0)+(repeat?1:0)
let match=[true,d||S[11],!d&&shoes,S[7]||d||S[11],[1,4,14,20].includes(S[3])||[2,5,16].includes(S[1]),d||[4,18,31,37].includes(S[2]),acc.length>=1,S[6]==3||d,cols.includes(7),cols.includes(0),[2,5,6,7,10,15].includes(S[3]),d||S[7]||S[1]>=12,S[4]>0][game.theme]
if(game.theme&&match&&complete)score++
score=Math.min(10,score)
let text=!complete?'Wähle noch ein Kleid oder kombiniere Oberteil und Hose oder Rock.':!shoes?'Ein Paar Schuhe könnte deinen Look abrunden.':!acc.length?'Wie wäre es mit einem Schmuckstück oder einer Tasche?':repeat?'Die wiederkehrende Farbe verbindet deine Teile besonders schön.':'Du hast verschiedene Farben mutig kombiniert.'
return {score,text:text+(game.theme&&match&&complete?' Dazu passt dein Look zum Motto „'+themes[game.theme]+'“.':'')}
}
let result=null,replay=false
const jury=document.createElement('div')
jury.id='jury'
jury.innerHTML='<div class="juryTitle">✦　J U R Y　✦</div><div class="theatre"><div id="remarks" aria-live="polite"></div><canvas id="judges" width="1540" height="612"></canvas><div class="desk"><div id="juryNames"><span>Sofia</span><span>Max</span><span>Mia</span><span>Laura</span><span>Lina</span></div><div id="votes"></div><em>Jasmina</em></div></div>'
$('main').append(jury)
let juryScene,judgeCamera,renderPending=false
function juryFrame(){
if(renderPending||!juryScene)return
renderPending=true
requestAnimationFrame(()=>{
renderPending=false
if(!showing||!juryScene)return
let tr=ensureThumbRenderer()
tr.setSize(1540,612)
tr.render(juryScene,judgeCamera)
let c=$('#judges').getContext('2d');c.clearRect(0,0,1540,612);c.drawImage(tr.domElement,0,0)
tr.setSize(320,320)
})}
function openJury(){
$('main').classList.add('live')
$('#remarks').replaceChildren();$('#votes').innerHTML='<span>✦</span>'.repeat(5)
if(juryScene){juryFrame();return}
let saved=[who,S,T,F],cast=[
[1,3,3,0,0,1,1,4,0,1],
[3,18,6,2,0,15,7,0,0,0],
[2,14,1,4,0,20,6,3,0,2],
[0,2,3,0,2,17,3,0,0,3],
[4,0,0,2,0,19,5,0,3,4]]
try{
if(renderer){
ensureThumbRenderer()
juryScene=new Q.Scene()
if(thumbEnv)juryScene.environment=thumbEnv
for(let lamp of scene.children)if(lamp.isLight)juryScene.add(lamp.clone())
judgeCamera=new Q.OrthographicCamera(-423,423,324,-12,1,1800);judgeCamera.position.z=1000
}
cast.forEach(([person,haircut,bang,hue,extras,top,color,ear,scarf,chain],i)=>{
who=person;resetLook();S[5]=haircut;S[8]=bang;T[5]=hue;S[6]=extras;S[1]=top;T[1]=color;S[7]=scarf;T[7]=9;S[9]=ear;S[11]=chain;T[6]=i==2?4:7;T[9]=4;T[11]=4;F[2]=[7,1,6,9,0][i]
if(!renderer){let im=new Image();im.onload=()=>$('#judges').getContext('2d').drawImage(im,i*308,0,308,612);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(render('55 -15 190 350',doll()).replace('<svg ','<svg width="308" height="612" '));return}
let member=build(true)
member.position.x=(i-2)*165;member.rotation.y=(2-i)*.063-.085
juryScene.add(member)
})
}finally{[who,S,T,F]=saved}
juryFrame()
}
function remarksFor(points){
const groups=[
'Nur Mut!|Bleib dran!|Du schaffst das!|Versuch’s nochmal!|Gib nicht auf!|Du hast noch viele Möglichkeiten!|Der nächste Versuch zählt!|Probier etwas Neues!|Trau dich!|Auf zum nächsten Look!|Ein Anfang ist gemacht!|Spiel mit deinen Lieblingsfarben!|Hab Spaß beim Ausprobieren!|Schritt für Schritt!|Eine neue Runde wartet!|Finde deinen eigenen Stil!|Weiter geht’s!|Nächstes Mal klappt’s!|Lass dich überraschen!|Nur weiter so!',
'Guter Anfang!|Spiel mit Farben!|Probier neue Details!|Die Richtung stimmt!|Welche Farbe magst du?|Du bist auf dem Weg!|Versuch mal einen Kontrast!|Ich sehe Potenzial!|Teste einen anderen Schnitt!|Wie wäre es mit Schmuck?|Probier einen Farbtupfer!|Du hast gute Ideen!|Die Basis steht!|Mach mutig weiter!|Eine Idee fehlt noch!|Zeig deinen Stil!|Lust auf neue Farben?|Das wird was!|Da steckt mehr drin!|Trau dich zu experimentieren!',
'Schön!|Tolle Idee!|Das passt!|Cooler Stil!|Mach weiter so!|Interessante Mischung!|Mir gefällt dein Stil!|Eine schöne Kombination!|Sieht gut aus!|Das hat was!|Gut gemacht!|Hübsche Idee!|Richtig kreativ!|Dein Look gefällt mir!|Das wirkt lässig!|Mutig kombiniert!|Gute Wahl!|Sehr charmant!|Schön zusammengestellt!|Das steht dir!',
'Wow!|Richtig schön!|Super Look!|Stark kombiniert!|Gefällt mir sehr!|Das fällt auf!|Sehr elegant!|Was für ein Stil!|Du hast ein gutes Auge!|Gelungener Auftritt!|Alles passt zusammen!|Das ist richtig schick!|Ein echter Hingucker!|So viel Charme!|Deine Farben harmonieren!|Klasse gestylt!|Einfach toll!|So stimmig!|Du hast Stil!|Großartig kombiniert!',
'Fantastisch!|Was für ein Auftritt!|Ein Traum!|Du strahlst!|Mein Favorit!|Einfach umwerfend!|Ich bin begeistert!|Applaus für dich!|Ein echtes Highlight!|Das hat Starqualität!|Wie aus einem Modemagazin!|Was für ein Talent!|Dieser Look bleibt im Kopf!|Einfach zauberhaft!|Ein Volltreffer!|Genau mein Geschmack!|Du hast mich überzeugt!|Das ist große Klasse!|Einfach wunderschön!|Ich liebe diesen Look!']
let history=game.lastRemarks||[],used=new Set(history.flat()),out=[]
for(let p of points){
let pool=groups[Math.max(0,Math.min(groups.length-1,Math.floor((p-1)/2)))].split('|')
let options=pool.filter(x=>!used.has(x))
if(!options.length)options=pool
let msg=options[Math.floor(Math.random()*options.length)]
used.add(msg);out.push(msg)}
game.lastRemarks=[out,...history].slice(0,3)
persist()
return out}
function vote(score){
let points=[score,score,score,score,score]
if(score>1&&score<10){points[0]--;points[3]++}
let comments=remarksFor(points)
Array.from($('#votes').children).forEach((el,i)=>setTimeout(()=>{
if(!el.isConnected)return
el.textContent=points[i];el.className='lit'
setTimeout(()=>{
if(!showing||!el.isConnected)return
let bubble=document.createElement('span')
bubble.textContent=comments[i].trim().split(/\s+/).slice(0,5).join(' ')
bubble.style.gridColumn=String(i+1);$('#remarks').append(bubble)
setTimeout(()=>{bubble.classList.add('leaving');setTimeout(()=>bubble.remove(),320)},6000)
},1045*i)
},155*i))
}
let walking=false,backdrop=0
let stageEl=$('#stage'),bar=document.createElement('div')
bar.id='runBtns';stageEl.append(bar)
const scenes=['Kirschblüten','Sonnenstrand','Sternennacht','Rosengala','Skyline','Bambusgarten','Winterzauber','Ballsaal']
function scenery(id){
let a=document.createElement('canvas');a.width=750;a.height=1050
let c=a.getContext('2d'),g=c.createLinearGradient(0,0,0,1050)
let palette=[['#ffbbd5','#fff5dc','#f8bbc9'],['#80daff','#ffe7ad','#ffc988'],['#242255','#9075d4','#ebcfff'],['#742445','#ff93ac','#fdd699'],['#523d9e','#f59ab1','#31315c'],['#80c9ae','#ecf7c7','#619c77'],['#506caa','#b7dafa','#f7fbff'],['#602947','#db9871','#f5cd9f']][id]
palette.forEach((v,i)=>g.addColorStop(i*.5,v));c.fillStyle=g;c.fillRect(0,0,750,1050)
let rand=17,R=()=>((rand=rand*16807%2147483647)/2147483647)
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
if(id==5){
for(let i=0;i<38;i++){let x=i%2?R()*180:750-R()*180,y=R()*890;c.fillStyle='#387c6233';c.fillRect(x,y-900,8+R()*11,1100)}
for(let s of [-1,1])for(let i=0;i<5;i++){
let x=375+s*(220+i*34);c.save();c.translate(x,990);c.rotate(s*(R()-.5)*.24)
for(let j=0;j<9;j++){c.fillStyle=i%2?'#488967':'#30715f';c.fillRect(0,-130*j,18,-126)
for(let k=0;k<4;k++){c.fillStyle=k%2?'#67ab76':'#368762';c.beginPath();c.ellipse(9+s*(R()-.5)*105,-130*j-45,11,54,(R()-.5)*2.8,0,7);c.fill()}}
c.restore()}
}
if(id==6){
dot(559,140,68,'#fffbea')
for(let i=0;i<25;i++){let x=R()*750,y=755+R()*110,h=60+R()*160
for(let j=0;j<3;j++){c.fillStyle=['#6784ad','#84a4c6','#a5c9e6'][j];c.beginPath();c.moveTo(x-h*.46,y-j*h*.32);c.lineTo(x,y-h-j*h*.22);c.lineTo(x+h*.46,y-j*h*.32);c.fill()}}
for(let i=0;i<210;i++)dot(R()*750,R()*950,R()*5,'#fff')
}
if(id==7){
for(let x of [51,151,599,699]){c.fillStyle='#ffe2ad';c.fillRect(x-18,0,36,820);c.fillStyle='#c68157';c.fillRect(x+5,0,10,820);for(let y of [114,770]){c.fillStyle='#f6c471';c.fillRect(x-29,y,58,27)}}
for(let j=0;j<4;j++)for(let i=0;i<=70;i++){let x=750*i/70;dot(x,26+Math.sin(Math.PI*i/70)*(65+46*j),i%7?3:9,'#ffecb6')}
for(let x of [99,650]){c.fillStyle='#e6ac63';c.fillRect(x,0,4,284);dot(x,284,31,'#fff3c9');dot(x,284,67,'#fff1c344')}
c.fillStyle='#a1504d';c.beginPath();c.moveTo(238,810);c.lineTo(512,810);c.lineTo(711,1050);c.lineTo(39,1050);c.fill()
}
if(id==1){dot(555,353,79,'#fffede');c.fillStyle='#57c6d6';c.fillRect(0,550,750,268)
for(let i=0;i<130;i++){c.fillStyle='#ffffff88';c.fillRect(R()*750,555+R()*252,R()*85,3)}
for(let j=0;j<3;j++){c.beginPath();c.moveTo(0,795+j*15);c.quadraticCurveTo(420,720+j*18,750,815+j*10);c.lineTo(750,1050);c.lineTo(0,1050);c.fillStyle=['#a6edec','#fff6e6','#ffe2ad'][j];c.fill()}}
if(id==0)for(let s of [0,750])for(let i=0;i<390;i++){let x=s+(R()-.5)*410,y=R()*410-Math.abs(x-s)*.82;dot(x,y,5+R()*21,['#ffe3ed','#f687ac','#ffe9f0','#ffb9cf'][i%4])}
if(id==3)for(let i=0;i<6;i++){c.strokeStyle='#ffdc9b';c.lineWidth=4;c.beginPath();c.roundRect(15+i*19,28+i*27,720-i*38,1100,325-i*15);c.stroke()}
if(id==2||id==4){dot(563,205,64,'#fff2bf');for(let i=0;i<125;i++)dot(R()*750,R()*630,R()*3,'#fff9ed')
for(let i=0;i<18;i++){let h=R()*250+60;c.fillStyle=id==4?'#393660':'#625399';c.fillRect(i*43,820-h,44,h);for(let y=829-h;y<800;y+=20)if(R()>.4){c.fillStyle='#fce7ac';c.fillRect(i*43+8,y,9,10)}}}
for(let i=0;i<77;i++)dot(R()*750,R()*1000,2+R()*9,'#ffffff70')
c.fillStyle='#ffffff55';c.beginPath();c.ellipse(375,945,360,61,0,0,7);c.fill()
return a}
let skies=scenes.map((_,i)=>scenery(i))
function joint(from,x,y){
let g=new Q.Group();g.position.set(x,300-y,0)
for(let o of body.children.slice(from)){o.position.sub(g.position);g.add(o)}
body.add(g);return g}
let activeMove=-1,danceId=0
const moveNames=['Hände hoch','Hände runter','Hüpfen','Winken','Drehung','Tanzen']
function movementMenu(){
bar.innerHTML='<div id="dance"></div><small id="danceHint" aria-live="polite"></small>'
let icons=['🙌','👇','↟','👋','↻','♫']
moveNames.forEach((v,i)=>{
let b=document.createElement('button');b.title=v;b.setAttribute('aria-label',v);b.style.cssText='font-size:20px;padding:5px clamp(4px,1.3vw,10px);margin:2px';b.textContent=icons[i]
b.onclick=()=>{if(!walking&&activeMove<0&&showing)perform(i)}
$('#dance').append(b)})
moveState()}
function moveState(){
Array.from($('#dance').children).forEach((b,i)=>{b.disabled=walking||activeMove>=0;b.classList.toggle('primary',activeMove===i);b.style.opacity=activeMove===i?'1':''})
$('#danceHint').textContent=walking?'Gleich kannst du eine Bewegung wählen':activeMove<0?'Wähle eine Bewegung':moveNames[activeMove]+' …'
if($('#judge'))$('#judge').disabled=!backdrop||activeMove>=0
}
function flexKnee(leg,bend){
if(!leg.userData.rest){
leg.userData.rest=leg.children.map(m=>{
m.updateMatrix()
let attr=m.geometry.attributes.position
return {attr,raw:attr.array.slice(),m,inv:m.matrix.clone().invert()}})
}
let point=new Q.Vector3(),cs=Math.cos(bend),sn=Math.sin(bend)
for(let {m,raw,attr,inv} of leg.userData.rest){
if(!bend)attr.array.set(raw)
else for(let j=0;j<attr.count;j++){
point.fromArray(raw,3*j).applyMatrix4(m.matrix)
let y=point.y+126,z=point.z
if(y<0){point.y=y*cs-z*sn-126;point.z=y*sn+z*cs}
point.applyMatrix4(inv);attr.setXYZ(j,point.x,point.y,point.z)
}
attr.needsUpdate=true
}}
function perform(move){
activeMove=move;moveState()
let id=++danceId,began=performance.now()
function play(now){
if(id!==danceId||!showing)return
let q=(now-began)/1550,i=q<1?move:undefined,f=q%1,v=Math.sin(f*Math.PI)**2
if(i===undefined)v=0
if(body){
let rhythm=2*Math.PI*f,beat=i===5?Math.sin(rhythm):0
let jump=i===2?Math.max(0,1-((f-.5)*3.1)**2):0
body.position.set(beat*19,jump*43-5*beat*beat,0)
body.scale.setScalar(1-jump*.085)
angle=i===4?Math.PI*2*(f*f*(3-2*f)):i===5?.47*Math.sin(f*4*Math.PI)*v:0
for(let {s,arm,leg} of body.userData.limbs||[]){
let a=[2.39,1.5,1.18,s==1?2.16+.31*Math.sin(f*7*Math.PI):.15, .55,1.1+s*.68*Math.sin(f*4*Math.PI)][i]||0
arm.rotation.z=s*a*v;arm.rotation.x=i==1?-.3*v:0
let lift=Math.max(0,-s*beat)**2
leg.rotation.z=i===2?s*.15*v:i===5?-.064*beat+s*.12*lift:0
leg.rotation.x=-.34*lift
leg.scale.y=1-.017*beat*beat
if(move===5)flexKnee(leg,.7*lift)
}
frame()}
if(i!==undefined)requestAnimationFrame(play);else{activeMove=-1;moveState()}
}
play(began)}
function step(time){
if(!walking)return
let q=Math.min(1,Math.max(0,(time-run-420)/5700)),phase=q*Math.PI*10,fade=Math.min(1,q*10,(1-q)*10)
let size=.60+.4*q
if(body){
let swing=Math.sin(phase)*fade
body.scale.setScalar(size)
body.position.set(44*(1-q)+5*swing,14*(1-q)+size*(4*Math.cos(2*phase)*fade+1.3*Math.sin((time-run)*.006)*(1-fade)),0)
angle=-.24*(1-q)+.05*swing
for(let {s,arm,leg} of body.userData.limbs||[]){
arm.rotation.x=.32*s*swing
leg.rotation.x=-.26*s*swing
leg.rotation.z=-s*.026*fade
let bend=Math.max(0,s*Math.cos(phase))*fade
leg.position.y=8+17*bend
leg.position.z=-14*bend
leg.scale.y=1-.033*bend
}
frame()}
if(q<1)return requestAnimationFrame(step)
walking=false;angle=0
if(body){body.position.set(0,0,0);body.scale.setScalar(1)}
frame()
stageEl.classList.add('selecting')
bar.insertAdjacentHTML('beforeend','<div id=skies></div><button id=judge class=primary disabled>Hintergrund auswählen</button>')
moveState()
skies.forEach((sky,i)=>{let b=document.createElement('button');b.title=scenes[i];b.setAttribute('aria-label',scenes[i]);b.className='pic'
let url='url('+sky.toDataURL('image/jpeg',.91)+')'
b.style.backgroundImage=url;b.onclick=()=>{backdrop=i+1;stageEl.style.setProperty('--back',url);stageEl.classList.add('chosen');for(let a of $('#skies').children)a.classList.toggle('active',a===b);$('#judge').disabled=activeMove>=0;$('#judge').textContent='Zur Jury ✦'}
$('#skies').append(b)})
$('#judge').onclick=award
}
function finish(){
if(showing)return
showing=true;walking=true;backdrop=0;angle=0;pose=0
stageEl.classList.add('show');$('aside').inert=true;$('body>header').inert=true
activeMove=-1;movementMenu()
t=0;draw();openJury();$('main').scrollIntoView({block:'nearest'});zoom=false;resize()
run=performance.now();requestAnimationFrame(step)}
function endShow(){$('main').classList.remove('live');danceId++;stageEl.classList.remove('selecting');
showing=walking=false;angle=0;backdrop=0;bar.innerHTML='';stageEl.classList.remove('show','chosen');$('aside').inert=false;$('body>header').inert=false;draw()}
function award(){
danceId++;stageEl.classList.remove('selecting')
angle=0;if(body){body.position.set(0,0,0);body.scale.setScalar(1);for(let {arm,leg} of body.userData.limbs||[]){arm.rotation.set(0,0,0);leg.rotation.set(0,0,0)}frame()}
let {score,text}=judge(),stars=score==10?200:score==9?100:score>=7?50:score>=4?30:10,boxes=score==9?2:score>=7&&score<9?1:0
let code=JSON.stringify([who,S,T,F,game.theme]),again=game.claimed.includes(code)
if(!again){game.claimed.push(code);game.stars+=stars;game.boxes+=boxes;if(score==10)game.gold++}
result={score,text,bonus:again?'Für diesen Look hast du die Belohnung schon abgeholt.': '+'+stars+' ★ '+(score==10?' · 👑 Goldbox':boxes?' · '+boxes+' 🎁':'')}
refresh();persist();vote(score)
bar.innerHTML='<strong>'+(score>=5?'👑':'😢')+' '+score+'/10</strong>'
setTimeout(()=>{
if(!showing)return
bar.insertAdjacentHTML('beforeend','<div><button class=primary id=photoGo>Fotostudio</button><button id=back>Weiter stylen</button></div>')
$('#photoGo').onclick=()=>studioPhoto(score);$('#back').onclick=endShow
},900)
}
modal.onclose=()=>{if(replay){replay=false;draw()}}
$('#done').onclick=finish
let shot
function studioPhoto(score=0,old=null){
let bg=old?.bg??(showing&&backdrop?5+backdrop:game.bg),border=old?.border||0,tags=old?structuredClone(old.tags):[],selected=tags.length-1
let photo=document.createElement('canvas');photo.width=750;photo.height=1050
let ctx=photo.getContext('2d'),base=new Image()
function compose(){
if(bg>=6)ctx.drawImage(skies[bg-6],0,0);else{
let gradient=ctx.createLinearGradient(0,0,450,1050)
gradient.addColorStop(0,gradients[bg][0]);gradient.addColorStop(1,gradients[bg][1]);ctx.fillStyle=gradient;ctx.fillRect(0,0,750,1050)
ctx.fillStyle='#ffffff44';ctx.beginPath();ctx.roundRect(89,80,572,900,275);ctx.fill()}
ctx.fillStyle='#8c436830';ctx.beginPath();ctx.ellipse(375,946,209,22,0,0,7);ctx.fill()
if(base.naturalWidth)ctx.drawImage(base,0,0,750,1050)
if(border){
ctx.strokeStyle=['','#fff9ec','#f5bd4b','#b84275','#fff'][border];ctx.lineWidth=border==1?42:16;ctx.setLineDash(border==4?[6,20]:[]);ctx.strokeRect(21,21,708,1008);ctx.setLineDash([])
ctx.lineWidth=3;ctx.strokeRect(39,39,672,972)
ctx.textAlign='center';ctx.font='52px Segoe UI Emoji';for(let x of [51,699])for(let y of [65,1015])ctx.fillText(['','♡','⭐','🌸','✨'][border],x,y)}
ctx.textAlign='center';ctx.lineJoin='round'
for(let tag of tags){ctx.font='bold italic 46px Georgia';ctx.strokeStyle='white';ctx.lineWidth=12;ctx.strokeText(tag.s,tag.x,tag.y,620);ctx.fillStyle='#ae2861';ctx.fillText(tag.s,tag.x,tag.y,620)}
}
popup('<h2>Fotostudio '+(score?'· '+score+'/10':'')+'</h2><div id=studio><div id=picture></div><div id=tools><h4>Hintergrund</h4><div id=backgrounds></div><h4>Rahmen</h4><div id=frames></div><h4>Spruch auswählen und im Bild ziehen</h4><div id=tags></div><input id=custom placeholder="Eigener Spruch" aria-label="Eigener Spruch" maxlength=22><button id=add type="button" aria-label="Spruch hinzufügen">＋</button><button id=undo type="button">Entfernen</button><hr><button class=primary id=keep type="button">Ins Album</button><button id=download type="button">↓ Bild</button><button id=share type="button" hidden>Teilen</button><div id=msg aria-live="polite"></div></div></div>')
photo.id='photo';$('#picture').append(photo);base.onload=compose
let ready=false
function capture(){
if(renderer){
let z=zoom;zoom=false;let w=canvas.width,h=canvas.height
renderer.setSize(750/renderer.getPixelRatio(),1050/renderer.getPixelRatio(),false)
Object.assign(cam,{top:345,bottom:-335,left:-243,right:243});cam.updateProjectionMatrix();renderer.render(scene,cam)
base.src=canvas.toDataURL();zoom=z;resize()
}else base.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(render('-93 -45 486 680',doll()+jewelrySVG()).replace('<svg ','<svg width="750" height="1050" '))
}
base.onload=()=>{compose();ready=true}
capture()
function row(q,labels,n,fn){let root=$(q);root.innerHTML='';labels.forEach((v,i)=>{let b=document.createElement('button');b.textContent=v;b.className=n==i?'active':'';b.onclick=()=>{fn(i);compose();controls()};root.append(b)})}
function controls(){
row('#backgrounds',['Pfirsich','Himmel','Abend','Lila','Minze','Rosa',...scenes],bg,i=>bg=i)
row('#frames',['Ohne','Herz','Gold','Blüten','Glitzer'],border,i=>border=i)
}
controls()
function add(s){if(!s.trim()||tags.length>=12)return;tags.push({s:s.trim().slice(0,22),x:375,y:120+tags.length*70});selected=tags.length-1;compose()}
let words=['Wow!','Schön!','Cool!','Perfekt!','Love it!','♡']
row('#tags',words,-1,i=>add(words[i]))
$('#add').onclick=()=>{add($('#custom').value);$('#custom').value=''}
$('#undo').onclick=()=>{if(tags.length)tags.splice(selected,1);selected=tags.length-1;compose()}
let dragging=false
function point(ev){let r=photo.getBoundingClientRect();return [(ev.clientX-r.left)*750/r.width,(ev.clientY-r.top)*1050/r.height]}
photo.onpointerdown=ev=>{let [x,y]=point(ev);selected=tags.findLastIndex(t=>Math.abs(t.y-16-y)<39&&Math.abs(t.x-x)<Math.min(330,t.s.length*15+38));if(selected>=0){dragging=true;photo.setPointerCapture(ev.pointerId)}}
photo.onpointermove=ev=>{if(!dragging)return;let [x,y]=point(ev),tag=tags[selected],r=Math.min(315,ctx.measureText(tag.s).width/2+9);tag.x=Math.max(r,Math.min(750-r,x));tag.y=Math.max(54,Math.min(1030,y+16));compose()}
photo.onlostpointercapture=()=>dragging=false
$('#download').onclick=()=>{if(!ready)return;let a=document.createElement('a');a.download='Jasmina-'+people[who]+'.png';a.href=photo.toDataURL();if(window.JasminaSave){JasminaSave.photo(a.href)}else a.click()}
if(navigator.share&&navigator.canShare){
try{
let probe=new File([new Uint8Array([1])],'test.png',{type:'image/png'})
if(navigator.canShare({files:[probe]})){
let shareBtn=$('#share')
shareBtn.hidden=false
shareBtn.onclick=()=>{
if(!ready)return
photo.toBlob(async blob=>{
if(!blob)return
try{
let file=new File([blob],'Jasmina-'+people[who]+'.png',{type:'image/png'})
await navigator.share({title:'Jasmina – Stylingstudio',text:'Mein Look für '+people[who]+'!',files:[file]})
$('#msg').textContent='✓ Look geteilt'
}catch(err){
if(err?.name!=='AbortError'){
console.warn('Teilen fehlgeschlagen:',err)
$('#msg').textContent='Teilen nicht möglich – nutze bitte „↓ Bild“.'
}
}
},'image/png')
}
}
}catch{}
}
$('#keep').onclick=()=>{
if(!ready)return
let thumb=document.createElement('canvas');thumb.width=210;thumb.height=294;thumb.getContext('2d').drawImage(photo,0,0,210,294)
game.album.unshift(structuredClone({who,S,T,F,score,bg,border,tags,theme:game.theme,pet:game.pet,pose:showing?pose:0,src:thumb.toDataURL('image/jpeg',.84)}));persist()
$('#msg').textContent=$('#warning').textContent||'✓ Im Album gespeichert';$('#keep').disabled=true}
}
$('#save').onclick=()=>studioPhoto()
$('#album').onclick=()=>{
popup('<h2>Mein Fotoalbum</h2><div id=albumGrid></div>')
if(!game.album.length)$('#albumGrid').textContent='Drücke nach dem Anziehen auf „Fertig ✦“ und speichere dein Bild im Fotostudio.'
game.album.forEach((o,i)=>{
let card=document.createElement('div'),image=new Image();image.src=o.src;card.append(image,document.createTextNode(people[o.who]+(o.score?' · '+o.score+'/10':'')),document.createElement('br'))
for(let [label,action] of [['Anziehen',()=>{choose(o.who);S=o.S.slice();T=o.T.slice();F=o.F.slice();game.theme=o.theme;$('#theme').value=o.theme;game.pet=o.pet;t=0;angle=0;draw();modal.close()}],['Deko',()=>{choose(o.who);S=o.S.slice();T=o.T.slice();F=o.F.slice();game.pet=o.pet;t=0;angle=0;pose=o.pose||0;replay=true;draw();setTimeout(()=>{if(modal.open)studioPhoto(o.score,o)},240)}],['Entfernen',()=>{if(confirm('Nur dieses Bild aus dem Album entfernen?')){game.album.splice(i,1);persist();$('#album').click()}}]]){
let b=document.createElement('button');b.textContent=label;b.onclick=action;card.append(b)}
$('#albumGrid').append(card)})
}
if($('#help'))$('#help').onclick=()=>{
popup('<h2>Kurzanleitung</h2><ul class="help-list"><li><strong>Figur wählen:</strong> Unten auf der Bühne kannst du zwischen Jasmina, Leyla, Amira, Tarek, Leonie, Mia und Nockle wechseln.</li><li><strong>Anziehen &amp; Styling:</strong> Wähle rechts Kleidung, Haare, Gesicht, Schmuck, Hautfarbe oder Schminke und passe Farben an.</li><li><strong>3D-Ansicht:</strong> Ziehe direkt auf der Figur, um sie zu drehen, oder nutze die Tasten für Vorne, Seite, Hinten und Zoom.</li><li><strong>Laufsteg &amp; Jury:</strong> Wähle oben ein Motto und tippe auf „Fertig ✦“ – die Jury bewertet deinen Look und vergibt Sterne und Geschenke.</li><li><strong>Fotostudio &amp; Backup:</strong> Speichere Looks im Album, lade Fotos herunter oder sichere deinen Spielstand unter „Geschenke“ als Backup-Datei.</li></ul>')
}
if($('#tipBar')&&!game.seenTip&&game.stars===0&&!game.album.length){
$('#tipBar').hidden=false
}
if($('#closeTip'))$('#closeTip').onclick=()=>{
$('#tipBar').hidden=true
game.seenTip=true
persist()
}
resize();draw()
