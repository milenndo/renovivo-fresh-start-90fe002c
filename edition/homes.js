// Nominal clear areas in metres. Diagram only, wall thickness is symbolic.
// Coordinates are in the XZ plane. Rooms use their minimum corner and
// furniture uses its centre, clockwise in plan from +Z towards +X.
const labels={living:'Дневна и трапезария',kitchen:'Кухня',bedroom:'Спалня',kids:'Детска стая',bathroom:'Баня',bathroom2:'Втора баня',hall:'Антре',closet:'Дрешник',laundry:'Перално',study:'Кабинет',bedroom2:'Втора спалня',bedroom3:'Спалня за гости',gallery:'Галерия',library:'Библиотека',store:'Килер',sauna:'Сауна',gym:'Зала за спорт',lounge:'Семейна стая',pantry:'Килер',bathroom3:'Баня за гости',bathroom4:'Баня към стаята',closet2:'Втори дрешник',studio:'Ателие'}
const descriptions={
 living:['Мястото на масата определя и положението на осветлението.','Проверяваме пътя покрай изтеглените столове.'],
 kitchen:['Работната зона е близо до трапезарията.','Сверяваме схемите на уредите с ВиК изводите и контактите.'],
 bedroom:['Четенето и почивката имат отделни светлинни сценарии.','Сверяваме нощните лампи с ширината на таблата.'],
 kids:['Бюрото е до естествената светлина, а центърът остава за игра.','Проверяваме отварянето на прозореца спрямо плота.'],
 bathroom:['Подбираме облицовката според светлината и размера на помещението.','Проверяваме отводняването и хидроизолацията преди облицовките.'],
 hall:['От входа се стига до дневната и личните помещения.','Сверяваме отворените врати с местата за съхранение.'],
 laundry:['Пералнята и консумативите остават извън банята.','Проверяваме достъпа до връзките и пространството за обслужване.'],
 closet:['Съхранението е отделено от мястото за сън.','Проверяваме дълбочината на рафтовете и достъпа до тях.'],
 study:['Бюрото и шкафовете оформят самостоятелна работна зона.','Проверяваме осветлението и местата на мрежовите изводи.']
}
const fix=n=>Math.round(n*1e4)/1e4
export const homes=[]
function project(id,title,area,style,intro,materials,palette){
 const [wood,stone,wall,accent,fabric,floor]=palette.split(' ').map(c=>'#'+c)
 const h={id,title,area,style,intro,materials,colors:{wood,stone,wall,accent,fabric,floor},rooms:[],openings:[],furniture:[],outdoor:[],width:0,depth:0}
 homes.push(h)
 function room(id,x,z,w,d,title=labels[id],description,check){
   const def=descriptions[id.replace(/\d+$/,'')]||['Разпределението следва начина на ползване.','Проверяваме размерите на място преди поръчката.']
   const a={id,title,x,z,w,d,area:fix(w*d),description:description||def[0],check:check||def[1]}
   h.rooms.push(a);h.width=Math.max(h.width,fix(x+w));h.depth=Math.max(h.depth,fix(z+d))
   const put=(kind,cx,cz,w,d,r=0)=>h.furniture.push({kind,x:fix(x+cx),z:fix(z+cz),w,d,r,room:id})
   const door=(edge,pos,width=.92,kind='door')=>{
     const flat=edge==='n'||edge==='s'
     h.openings.push({kind,axis:flat?'x':'z',x:fix(x+(flat?pos:edge==='e'?w:0)),z:fix(z+(flat?(edge==='s'?d:0):pos)),w:width})
   }
   const window=(edge,pos,width)=>door(edge,pos,width,'window')
   const terrace=(edge,pos,width)=>door(edge,pos,width,'french')
   return {...a,put,door,window,terrace}
 }
 function yard(kind,x,z,w,d){h.outdoor.push({kind,x,z,w,d})}
 return {room,yard,h}
}
function table(a,x,z,n=6,round=false){
 const w=n>6?2.54:n===6?2.02:1.28
 a.put(round?'roundTable':'table',x,z,round?1.12:w,round?1.12:.94)
 for(const s of [-1,1]){
   if(round)a.put('chair',x+s*.91,z,.44,.47,-s*90)
   let k=round?1:n/2
   for(let j=0;j<k;j++)a.put('chair',x+(j-(k-1)/2)*.62,z+s*(round?.91:.8),.44,.47,s>0?180:0)
 }
}
function kitchen(a,length=3.6,x=.45,z=.47){
 let start=x
 for(const [type,w] of [['fridge',.66],['counter',.46],['sink',.74],['counter',fix(length-2.9)],['stove',.64],['counter',.4]]){
   a.put(type,start+w/2,z,w,.62);start+=w
 }
}
function westKitchen(a,z,length){
 let start=z
 for(const [type,w] of [['sink',.78],['counter',fix(length-2.52)],['stove',.65],['counter',.42],['fridge',.67]]){
   a.put(type,.45,start+w/2,w,.62,90);start+=w
 }
}
function sleep(a,child=false){
 a.put('bed',a.w-1.08,child?a.d-0.8:a.d-1.58,child?1:1.65,1.92,-90)
 a.put('wardrobe',.42,1.15,2,.56,90)
 if(child){a.put('desk',.52,a.d-.86,1.28,.6,90);a.put('chair',1.22,a.d-.86,.46,.48,-90)}
}
function shower(a){
 a.put('shower',a.w/2,a.d-.6,fix(a.w-.26),.96,180)
 a.put('toilet',a.w-.4,a.d-1.56,.42,.6,-90)
 a.put('basin',.29,.62,.9,.37,90)
}
function laundry(a,side='w'){
 if(a.w<1.5){a.put('washer',.5,a.d-.44,.64,.65,180);return}
 const east=side==='e'
 a.put('washer',east?.45:a.w-.45,.54,.67,.65,east?90:-90)
 a.put('counter',east?.45:a.w-.45,1.42,.97,.61,east?90:-90)
}

{
 const {room,yard}=project('01','Двустаен с обща лоджия',56,'Scandinavian Warm','Две врати към обща лоджия и една пейка в края на кухненския ред освобождават място за движение в компактното жилище.',['Ясен','Матови бели фронтове','Теракота','Лен'],'cda379 e2d1bd f9f2e7 a45436 b35837 e2c7a6')
 const a=room('living',3.5,1.5,4,7,'Дневна и кухня','Пейката под прозореца позволява кръглата маса да остане извън пътя към лоджията.')
 a.terrace('n',2.84,1.45);a.window('n',1,.98);for(const [kind,z,w] of [['sink',2.83,.62],['counter',3.31,.34],['stove',3.77,.58],['counter',4.17,.22],['fridge',4.57,.58]])a.put(kind,.43,z,w,.62,90)
 a.put('bench',.48,1.34,1.76,.52,90);a.put('roundTable',1.31,1.34,1,1)
 a.put('chair',1.31,.48,.46,.48);a.put('chair',1.31,2.20,.46,.48,180)
 a.put('sofa',3.4,3.4,2.55,.96,-90);a.put('coffee',2.37,3.6,.59,1.04)
 const b=room('bedroom',0,1.5,3.5,4)
 b.terrace('n',2.2,1.85);b.put('bed',2.42,2,1.6,1.96,-90);b.put('wardrobe',.37,2,3.28,.53,90)
 const c=room('hall',0,5.5,3.5,2)
 c.door('w',1,1,'entry');c.door('n',1.5);c.door('e',1.4,.94,'open');c.door('s',1.49,.86);c.door('s',3,.78)
 c.put('bench',.55,.27,.76,.32);c.put('wardrobe',2.67,.33,1.2,.46)
 const bath=room('bathroom',0,7.5,2.5,2)
 bath.put('shower',.57,1, .9,1.76,0);bath.put('toilet',2.03,1.55,.43,.65,180);bath.put('basin',2.16,.63,.87,.44,-90)
 laundry(room('laundry',2.5,7.5,1,2))
 yard('terrace',1.15,.5,6,1)
}
{
 const {room,yard}=project('02','Светлина и тишина',78,'Japandi','Вместо остров кухнята има свободен център. Кръглата маса до широкия отвор събира двете стаи, а ниският диван оставя прозорците открити.',['Светъл дъб','Лен','Матово черно','Варова мазилка'],'d2ba92 d0caba f3eddf 302f2b e7dfcd dfcaa6')
 const a=room('living',0,1.5,5,6)
 a.window('n',1.2,1.8);a.terrace('n',3.65,2.1);a.window('w',1.7,1.65)
 a.put('sofa',.67,2.17,2.7,.96,90);a.put('coffee',1.88,2.1,.64,1.16)
 a.put('bench',4.68,1.46,1.64,.4,-90);a.put('plant',.51,4.61,.54,.54)
 table(a,2.94,3.8,4,true)
 const k=room('kitchen',5,3.5,3,4,'Кухня','Линейната кухня оставя свободен път към масата и прозореца.')
 k.door('w',2.24,2.18,'open');k.window('n',1.1,1.6)
 for(const [kind,z,w] of [['sink',.55,.76],['counter',1.4,.94],['stove',2.2,.66],['counter',2.85,.64],['fridge',3.5,.66]])k.put(kind,2.56,z,w,.62,-90)
 const hall=room('hall',0,7.5,5,2)
 hall.door('w',1,1,'entry');hall.door('n',1.23,1.35,'open');hall.door('s',1.63);hall.door('s',4.37,.86);hall.door('e',1)
 hall.put('wardrobe',3.24,.4,2.18,.56)
 const b=room('bedroom',0,9.5,3.75,4);b.window('s',1.9,2.68);sleep(b)
 const bath=room('bathroom',3.75,9.5,2,3)
 bath.put('shower',1,2.39,1.76,.94);bath.put('toilet',1.53,1.37,.42,.64,-90);bath.put('basin',1.63,.57,.76,.44,-90)
 const utility=room('laundry',5,7.5,2.5,2);laundry(utility);utility.window('e',.86,1)
 yard('terrace',.4,0,4.6,1.5)
}
{
 const {room,yard}=project('03','Теракота и зелен мрамор',96,'Contemporary Italian','Зеленият камък на острова и керемидената тапицерия разделят кухнята и дневната по цвят. До спалнята има работна стая със собствен прозорец.',['Зелен мрамор','Орех','Теракота','Опушено стъкло'],'97694b 4f6858 efe4d5 873e2b b95837 c39c7c')
 const a=room('living',0,0,6,5)
 a.window('n',1.54,2.6);a.window('n',4.6,2.14);a.window('w',2.3,2.4)
 a.put('sofa',.63,2.35,2.9,1,90);a.put('coffee',1.96,2.35,.67,1.3)
 a.put('armchair',1.65,.71,.88,.86);a.put('plant',.48,4.5,.54,.54)
 table(a,4.19,2.2)
 const k=room('kitchen',6,1,4,4)
 k.door('w',2.47,2.45,'open');k.window('e',2.33,2)
 kitchen(k,3.66,.16);k.put('island',2,2.29,1.75,.84)
 const c=room('hall',2,5,7,2)
 c.door('w',1,1,'entry');c.door('e',.67,.84);c.door('n',.99,1.4,'open');c.door('s',1.25)
 c.door('s',4.11,.88);c.door('s',6.26)
 c.put('wardrobe',3.29,.4,2.43,.56);c.put('bench',5.38,.33,1.29,.43)
 const b=room('bedroom',1,7,4,4)
 b.window('s',1.81,2.66);sleep(b)
 const bath=room('bathroom',5,7,2,3)
 bath.put('shower',1,2.39,1.7,.95);bath.put('toilet',1.6,1.4,.42,.59,-90);bath.put('basin',.30,.72,.95,.38,90)
 const study=room('study',7,7,3,4);study.window('s',1.5,2.24)
 study.put('desk',.52,2.79,1.76,.75,90);study.put('chair',1.33,2.79,.52,.52,-90);study.put('wardrobe',2.66,1.76,2.4,.44,-90)
 laundry(room('laundry',9,5,1,2))
}
{
 const {room,yard}=project('04','Тристаен с гледка към планината',126,'Quiet Luxury','Южна дневна с място за шестима и отделен родителски кът с дрешник и баня. Ореховият фурнир се повтаря по стената на кухнята и зад леглото.',['Орех','Дъбова рибена кост','Травертин','Бордо'],'785136 cbb296 f7eee0 742939 e9ddc9 b48b67')
 const a=room('living',2,2,9,6,'Дневна и кухня','Мивката и котлоните остават на стената. Приготвянето и сервирането се пренасят на каменния остров.')
 a.terrace('n',4.15,3.4);a.window('n',1.37,1.67);a.window('n',7.29,2.27);a.window('e',2.86,3.68)
 westKitchen(a,1,4.6);a.put('island',2.35,3.34,2.48,1,90)
 table(a,4.96,2.01)
 a.put('sofa',8.24,3.32,3.56,1.08,-90);a.put('coffee',6.79,3.6,.88,1.29)
 a.put('armchair',6,4.96,.97,.94,180);a.put('plant',8.48,.57,.7,.7)
 const hall=room('hall',4,8,8.5,2)
 hall.door('e',1,1.1,'entry');hall.door('w',1);hall.door('n',2.46,1.62,'open');hall.door('s',1.36)
 hall.door('s',5.49,.9);hall.door('s',7.64)
 hall.put('wardrobe',4.98,.41,2.6,.58);hall.put('bench',7.14,.28,1.25,.34)
 const bed=room('bedroom',2,10,4.5,4,'Родителска спалня')
 bed.window('s',2.02,2.85);bed.door('w',1.77);bed.door('e',.79)
 bed.put('bed',3.34,2.69,1.77,2.04,-90)
 const wardrobe=room('closet',0,11,2,3);wardrobe.put('wardrobe',.43,1.49,2.69,.61,90);wardrobe.put('bench',1.42,2.64,.8,.42,180)
 const bath=room('bathroom',6.5,10,1.5,4,'Баня към спалнята')
 bath.put('shower',.75,3.39,1.25,.95);bath.put('toilet',1.11,2.38,.42,.56,-90);bath.put('basin',1.12,1,.98,.46,-90)
 const common=room('bathroom2',8,10,2,2.5,'Обща баня')
 common.put('shower',.61,1.88,.97,1);common.put('toilet',1.56,1.94,.43,.65,180);common.put('basin',.39,.7,.94,.46,90)
 const kids=room('kids',10,10,4,4);kids.window('s',1.87,2.36);sleep(kids,true)
 laundry(room('laundry',2,8,2,2),'e')
 yard('terrace',2.6,0,7.5,2)
}
// For larger homes separate the dining route from the group of seats.
function salon(a,sofa='left'){
 const left=sofa==='left', x=left?.73:a.w-.73,sign=left?1:-1
 a.put('sofa',x,a.d*.5,Math.min(3.6,a.d-.99),1.02,left?90:-90)
 a.put('coffee',x+sign*1.8,a.d*.5,.92,1.18)
 a.put('armchair',x+sign*1.76,1.09,.98,.91)
 a.put('armchair',x+sign*1.76,a.d-.62,.98,.91,180)
 if(a.d>5.4)a.put('plant',x,.48,.54,.54)
 table(a,left?a.w*.715:a.w*.285,a.d*.52,a.w>8?8:6)
}
function islandKitchen(a){
 kitchen(a,fix(a.w-.4),.2)
 a.put('island',a.w/2,a.d*.495,Math.min(3.35,a.w-2.38),1)
}
function work(a){
 a.put('desk',a.w*.55,.74,Math.min(2,a.w-.6),.82)
 a.put('chair',a.w*.55,1.58,.51,.51,180)
 a.put('wardrobe',.34,a.d-.99,1.55,.44,90)
}
function suiteBath(a){
 a.put('shower',a.w-.78,a.d-.73,1.3,1.22,180)
 a.put('basin',a.w*.59,.39,1.36,.52)
 a.put('toilet',.63,a.d-.49,.47,.68,180)
}
{
 const {room,yard}=project('05','Дневна със симетрични оси',148,'Modern Classic','Тъмносиня мека мебел и месингови детайли оживяват светлите стени. Трапезарията е близо до кухнята, а кабинетът е крачка встрани от семейната зона.',['Дъбова рибена кост','Месинг','Среднощно синьо','Стенни профили'],'aa825e e0d7c7 f5eee3 b79251 304869 bc936b')
 const a=room('living',3,1.6,8,5,'Дневна и трапезария','Профилите разделят стената на полета, съгласувани с размера на дивана и мястото на картините.','Сверяваме симетрията на корнизите спрямо осветлението и вратите.')
 a.window('n',1.45,2.1);a.terrace('n',4,2.2);a.window('n',6.55,2.1);salon(a)
 const k=room('kitchen',11,1.6,4,5)
 k.door('w',3.31,2.65,'open');k.window('e',2.45,2.85);islandKitchen(k)
 const study=room('study',0,2.6,3,4);study.window('n',1.45,1.78);work(study)
 const hall=room('hall',1,6.6,12,2)
 hall.door('w',1,1.1,'entry');hall.door('n',1.1);hall.door('n',5.81,1.53,'open');hall.door('e',1)
 hall.door('s',1.5);hall.door('s',6.72,.88);hall.door('s',9.34)
 hall.put('wardrobe',2.95,.4,2.1,.56);hall.put('bench',7.46,.32,1.68,.42);hall.put('wardrobe',10,.35,2.41,.45)
 laundry(room('laundry',13,6.6,3,2))
 const bed=room('bedroom',0,8.6,4.5,4,'Родителска спалня');bed.window('s',2.21,2.68);bed.door('e',.73)
 bed.put('bed',3.34,2.65,1.75,2.04,-90);bed.put('wardrobe',.43,1.92,2.9,.61,90)
 const bath=room('bathroom',4.5,8.6,2,3,'Лична баня')
 bath.put('shower',1,2.39,1.76,.94);bath.put('toilet',1.53,1.37,.42,.64,-90);bath.put('basin',1.63,.57,.76,.44,-90)
 shower(room('bathroom2',6.5,8.6,2,3,'Обща баня'))
 const kids=room('kids',8.5,8.6,4,4);kids.window('s',1.9,2.1);sleep(kids,true)
 yard('terrace',5.1,0,3.8,1.6)
}
{
 const {room,yard}=project('06','Пентхаус над София',185,'Sofia Penthouse','Дневната следва дългата тераса по фасадата. Кухнята е прибрана в дълбочина, а от кабинета се вижда градът.',['Опушен дъб','Графит','Вълна','Бронзово стъкло'],'5e4d44 605d5a edebe6 60483b e9e4dc 9c806b')
 const a=room('living',0,3,9,6,'Панорамна дневна','Диванът е перпендикулярен на витрината, за да остане пряк излаз от трапезарията към терасата.','Сверяваме нивото при плъзгащата врата с настилките от двете страни.')
 a.terrace('n',4.5,4.32);a.window('n',1.2,1.82);a.window('n',7.8,1.82);a.window('w',3,3.68);salon(a)
 const k=room('kitchen',9,4,5,5)
 k.door('w',3.24,2.8,'open');k.window('e',1.17,1.2);islandKitchen(k)
 const study=room('study',14,6,4,3);study.window('n',1.94,2.78);work(study)
 const hall=room('hall',3,9,13,2)
 hall.door('e',1,1.08,'entry');hall.door('w',1);hall.door('n',1.65,1.8,'open');hall.door('n',12.15)
 hall.door('s',1.85);hall.door('s',5.28,.92);hall.door('s',10.38)
 hall.put('wardrobe',4.26,.41,2.48,.57);hall.put('bench',7.64,.33,1.81,.42);hall.put('wardrobe',10,.41,2.32,.57)
 laundry(room('laundry',0,9,3,3),'e')
 const bed=room('bedroom',12,11,5,4,'Родителска спалня')
 bed.window('s',2.56,3.38);bed.door('w',1.17);bed.door('e',.79)
 bed.put('bed',3.8,2.6,1.89,2.07,-90);bed.put('armchair',.74,3.24,.92,.89,180)
 const closet=room('closet',17,11,2,4);closet.put('wardrobe',1.56,2,3.6,.6,-90)
 const bath=room('bathroom',9,11,3,3,'Лична баня')
 bath.put('bath',.66,1.18,1.86,.87,90);bath.put('toilet',1.65,2.48,.46,.64,180);bath.put('basin',1.96,.4,1.12,.51)
 shower(room('bathroom2',7,11,2,3,'Обща баня'))
 const kids=room('kids',3,11,4,4)
 kids.window('s',2,2.55);sleep(kids,true)
 yard('terrace',0,0,14,3);yard('terrace',9,3,5,1)
}
{
 const {room,yard}=project('07','Вила с градина',240,'Modern Villa','Покритата тераса следва стъпаловидната фасада до басейна. Голямата дневна събира семейството, а спалните гледат към тихата страна на градината.',['Светъл дъб','Травертин','Натурален лен','Маслинен текстил'],'c99a68 d6c0a1 f8f3e8 757953 e1d2b8 d6ba8f')
 const a=room('living',0,10,10,7,'Дневна към градината','При отворени витрини от масата се излиза директно на терасата.','Проверяваме линията на настилката спрямо витрината преди поръчката на камъка.')
 a.terrace('n',5,4.42);a.window('n',1.35,2.08);a.window('n',8.65,2.08);a.window('w',3.46,4.71);salon(a)
 const k=room('kitchen',10,12,6,5,'Кухня с остров','Целият остров е свободен за сервиране. Изходът е към терасата отстрани на кухнята.')
 k.door('w',3,3.24,'open');k.terrace('n',2.76,3.8)
 for(const [kind,z,w] of [['sink',.84,1.18],['counter',2,1.14],['stove',2.92,.7],['counter',3.65,.76],['fridge',4.41,.76]])k.put(kind,5.55,z,w,.62,-90)
 k.put('island',3.37,2.4,2.45,1.13,90)
 const study=room('study',16,13,4,4);study.window('n',2,2.9);work(study)
 const hall=room('hall',0,17,18,2,'Антре и коридор')
 hall.door('w',1,1.14,'entry');hall.door('n',4.7,1.98,'open');hall.door('n',17.27);hall.door('e',1)
 hall.door('s',5);hall.door('s',10);hall.door('s',13.37);hall.door('s',16.72)
 hall.put('wardrobe',1.86,.4,2.48,.56);hall.put('bench',7.4,.32,1.52,.42);hall.put('wardrobe',14,.4,3.27,.56)
 laundry(room('laundry',18,17,3.5,2))
 const bed=room('bedroom',3,19,5,5,'Родителска спалня');bed.window('s',2.43,3.39);bed.door('w',1.54);bed.door('w',3.9)
 bed.put('bed',3.76,2.58,1.92,2.1,-90);bed.put('armchair',1.56,4.18,.92,.96,180)
 const closet=room('closet',0,22,3,2);closet.put('wardrobe',1.15,.43,1.91,.6)
 const bath=room('bathroom',0,19,3,3,'Лична баня')
 bath.put('bath',.69,1.51,1.84,.92,90);bath.put('toilet',1.97,2.49,.47,.64,180);bath.put('basin',1.95,.36,1.29,.49)
 const kids=room('kids',8,19,4,4);kids.window('s',2,2.56);sleep(kids,true)
 const common=room('bathroom2',12,19,3,3,'Обща баня')
 common.put('shower',.81,2.22,1.36,1.22);common.put('toilet',2.3,2.52,.42,.64,180);common.put('basin',2.61,.91,1.34,.46,-90)
 const guest=room('bedroom3',15,19,4,4);guest.window('s',2,2.3);sleep(guest)
 yard('garden',0,0,20,8);yard('pool',1.5,2.1,8.34,3.86)
 yard('terrace',0,8,10,2);yard('terrace',10,8,6,4);yard('terrace',16,8,4,5)
}
{
 const {room,yard}=project('08','Къща около японски двор',310,'Japanese Courtyard','От входа до трапезарията има два пътя покрай засадения двор. По едната галерия се стига до библиотеката, по другата се влиза в кухнята.',['Кедър','Тъмен камък','Матова мазилка','Оризова хартия'],'a6774c 585751 ece5d8 42483d c7bba4 b89066')
 const a=room('living',5,0,10,5,'Дневна към двора','Дворът е в центъра на къщата. Масата и ниският диван стоят в двата края на дневната и оставят открита гледката към дървото.','Проверяваме осите на плъзгащите крила и свободния преход към галериите.')
 a.terrace('s',5,5.2);a.window('s',1.14,1.85);a.window('s',8.86,1.85)
 a.window('n',2,2.84);a.window('n',7.9,2.84)
 a.put('sofa',2.38,.67,3.2,1.02);a.put('coffee',2.27,1.98,1.65,.9)
 a.put('armchair',3.81,2.14,.86,.92,-90);a.put('plant',.46,.54,.58,.58)
 table(a,7.44,2.37,8)
 const k=room('kitchen',15,0,5,5,'Каменен остров','Сервирането става през широкия отвор до масата. Кухнята има и отделен вход откъм източната галерия.')
 k.door('w',2.77,3.44,'open');k.window('e',2.51,2.74);islandKitchen(k)
 const lib=room('library',0,0,5,5,'Библиотека','Ниска маса и две места за четене гледат към двора през остъклената галерия.','Оставяме свободен преход от дневната към рафтовете.')
 lib.door('e',2.64,2.1,'open');lib.window('n',2.59,3.55)
 lib.put('wardrobe',.35,2.6,4.35,.44,90);lib.put('armchair',1.65,1.23,.84,.83)
 lib.put('armchair',3.41,1.23,.84,.83);lib.put('coffee',2.54,2.53,1.78,.76)
 const west=room('gallery',3,5,2,9,'Западна галерия','Покрай градината се стига до библиотеката и работната стая.')
 west.door('n',1,1.61,'open');west.door('s',1,1.61,'open');west.window('e',2,3.66);west.terrace('e',6.5,4.38)
 west.door('w',1.48);west.door('w',5.38);west.door('w',7.95)
 const east=room('gallery2',15,5,2,9,'Източна галерия','Тази връзка води от антрето до кухнята и ателието.')
 east.door('n',1,1.61,'open');east.door('s',1,1.61,'open');east.window('w',2,3.66);east.terrace('w',6.5,4.38)
 east.door('e',1.52);east.door('e',5.46);east.door('e',8.06)
 const study=room('study',0,5,3,4);study.window('w',1.85,2.35)
 study.put('desk',.62,1.57,1.92,.76,90);study.put('chair',1.42,1.57,.58,.56,-90)
 study.put('wardrobe',1.5,3.61,2.39,.46,180)
 const showerRoom=room('bathroom2',0,9,3,3,'Обща баня')
 showerRoom.put('shower',.78,2.17,1.31,1.35);showerRoom.put('toilet',1.97,2.46,.46,.64,180);showerRoom.put('basin',1.37,.39,1.52,.46)
 laundry(room('laundry',0,12,3,2),'e')
 const studio=room('studio',17,5,3,4,'Ателие','Страничният прозорец осветява дълъг работен плот.','Избираме местата на контактите след уточняване на работните зони.')
 studio.window('e',2,2.89);studio.put('desk',2.39,1.86,2.4,.84,-90);studio.put('chair',1.54,1.86,.59,.56,90)
 const bath3=room('bathroom3',17,9,3,3)
 suiteBath(bath3)
 const store=room('store',17,12,3,2);store.put('wardrobe',2.58,1,1.68,.56,-90)
 const hall=room('hall',0,14,20,2,'Антре към двора','Светлият двор се вижда още от главния вход.')
 hall.door('e',1,1.24,'entry');hall.door('s',2.28);hall.door('s',7.22);hall.door('s',12.22)
 hall.window('n',7,3.72);hall.terrace('n',10,1.86);hall.window('n',13,3.72)
 hall.put('wardrobe',1.47,.39,2.53,.56);hall.put('bench',17.87,.28,1.35,.36)
 hall.put('wardrobe',17.12,1.58,3.27,.55,180)
 const guest=room('bedroom3',0,16,5,4);guest.window('s',2.53,3.47);sleep(guest)
 const kids=room('kids',5,16,5,4);kids.window('s',2.55,3.48);sleep(kids,true)
 const bed=room('bedroom',10,16,5,4,'Родителска спалня')
 bed.window('s',2.53,3.72);bed.door('e',.97)
 bed.put('bed',3.86,2.66,1.84,2.01,-90);bed.put('bench',.46,2.18,1.82,.54,90)
 const closet=room('closet',15,16,2,4);closet.door('e',1);closet.put('wardrobe',.42,2.74,2.14,.61,90);closet.put('wardrobe',1.56,2.74,2.14,.6,-90)
 const bath=room('bathroom',17,16,3,4,'Баня към дрешника')
 bath.put('bath',.71,2.75,1.84,.93,90);bath.put('toilet',2.44,1.76,.46,.71,-90);bath.put('basin',1.83,.41,1.74,.51);bath.put('shower',2.09,3.15,1.42,1.39)
 yard('garden',5,5,10,9)
}
