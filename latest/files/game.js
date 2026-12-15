'use strict';
{
const GAME_VERSION = "1.4.2";
/* ---- data.js ---- */
/* ===================== DİL ===================== */
let LANG='tr';
const T={
 tagline:['İki ninja, süzülen arenalar, tek kural: rakibini arenadan uçur.','Ninjas, floating arenas, one rule: knock your rival off the stage.'],
 versus:['Hızlı Dövüş','Versus'],versusD:['2–4 dövüşçü, yerel ya da bilgisayara karşı','2–4 fighters, local or vs CPU'],
 path:['Ninja Yolu','Ninja Path'],pathD:['Art arda dövüşler, her zafer XP kazandırır. Yenilince yol biter','Back-to-back fights, every win earns XP. One loss ends the run'],
 dojo:['Dojo','Dojo'],dojoD:['XP harca, yeni karakter aç','Spend XP, unlock fighters'],
 xp:['XP','XP'],xpEarned:['Kazanılan XP','XP earned'],xpWin:['Zafer','Victory'],xpKO:['KO','KOs'],xpPerfect:['Kusursuz','Flawless'],xpCombo:['Kombo bonusu','Combo bonus'],xpStreak:['Seri bonusu','Streak bonus'],xpBoss:['Boss ×2','Boss ×2'],
 buy:['Aç','Unlock'],owned:['Açık','Unlocked'],needXP:['XP yetmiyor','Not enough XP'],totalXP:['Toplam kazanılan','Total earned'],rank:['Rütbe','Rank'],
 pathFight:['Dövüş','Fight'],pathOver:['YOL BİTTİ','RUN OVER'],pathRun:['Bu yolda','This run'],pathWins:['zafer','wins'],pathRestart:['Yeni yol','New run'],pathNext:['Sonraki dövüş','Next fight'],pathBest:['En uzun seri','Best streak'],
 startLvl:['Başlangıç zorluğu','Starting difficulty'],pathHint:['Zorluk her 2 zaferde artar. Her 5. dövüş boss: çift XP. Zor rakip = daha çok XP.','Difficulty rises every 2 wins. Every 5th fight is a boss: double XP. Harder rivals = more XP.'],
 inviteJoin:['Davet kabul edildi, odaya giriliyor…','Invite accepted, joining…'],verMismatch:['Oda sahibinin oyunu farklı sürümde. İkiniz de oyunu son sürüme güncelleyin (ana menüde v1.4.x yazmalı).','The host runs a different version. Both of you should update (main menu should show v1.4.x).'],
 verOld:['eski sürüm kullanıyor, oyunu güncellemeli','is on an old version and must update'],
 searching:['Oda aranıyor…','Searching for a room…'],roomFull:['Oda dolu','Room is full'],playerJoined:['odaya katıldı','joined'],playerLeft:['ayrıldı','left'],playerLeftBot:['ayrıldı, yerine bot geçti','left, a bot took over'],
 quick:['⚡ Hızlı eşleşme (2v2)','⚡ Quick match (2v2)'],quickD:['Boş yeri olan bir 2v2 odasına girersin; yoksa oda kurulur ve gelenleri beklersin (boş yerlerde botlar oynar).','Joins an open 2v2 room, or creates one and waits (bots fill empty seats).'],
 friendsRoom:['Arkadaşlarla oda kur','Create friends room'],publicRoom:['Herkese açık oda kur','Create public room'],bots:['Boş yerlere bot','Bots fill seats'],botLvl:['Bot zorluğu','Bot difficulty'],
 joinTeam:['Bu takıma geç','Join this team'],emptySeat:['Boş','Empty'],botSeat:['Bot','Bot'],onlineMode:['Mod','Mode'],inGameWait:['Odada maç sürüyor, bitince sen de katılırsın.','A match is in progress, you will join the next one.'],
 teamTip:['İpucu: arkadaşınla aynı takıma geçin; karşı takımı başka oyuncular ya da botlar doldurur.','Tip: get on the same team as your friend; other players or bots fill the other side.'],
 teams:['Takım modu','Teams'],ffa:['Herkes tek','Free for all'],t2v2:['2v2 takım','2v2 teams'],teamRed:['Kırmızı Takım','Red Team'],teamBlue:['Mavi Takım','Blue Team'],
 teamWins:['kazandı!','wins!'],preset2v2:['⚡ 2v2: biz ikimiz vs botlar','⚡ 2v2: us two vs bots'],preset2v2b:['⚡ 2v2: ben + bot vs botlar','⚡ 2v2: me + bot vs bots'],needTeams:['Her takımda en az 1 dövüşçü olmalı','Each team needs at least 1 fighter'],
 whatsNew:['Yenilikler','What’s new'],updDone:['Oyun güncellendi:','Game updated:'],updNeed:['Yeni sürüm var','New version available'],updNeedD:['Bu güncelleme için oyunu bir kez yeniden indirmen gerekiyor.','This update needs a one-time full download.'],
 packs:['XP paketleri','XP packs'],packsD:['Tüm karakterler oynayarak da açılır. Paketler sadece hızlandırır.','Every fighter can be unlocked by playing. Packs only speed things up.'],
 packBuy:['Steam’de satın al','Buy on Steam'],packOwned:['Alındı','Owned'],packSoon:['Yakında','Coming soon'],packNoSteam:['Steam açık olmalı','Steam must be running'],
 packGot:['XP paketi eklendi','XP pack added'],packWait:['Satın alma Steam’de tamamlanınca XP otomatik eklenir.','XP is added automatically once the purchase completes on Steam.'],
 newChar:['Yeni karakter açıldı!','New fighter unlocked!'],
 arcade:['Arcade','Arcade'],arcadeD:['6 rakip ve son boss. Bitirirsen gizli karakter açılır','6 rivals and a final boss. Clear it to unlock a secret fighter'],
 survival:['Hayatta Kalma','Survival'],survivalD:['Bitmeyen rakipler. Kaç KO yapabilirsin?','Endless rivals. How many KOs can you score?'],
 training:['Antrenman','Training'],trainingD:['Kombo ve hareket çalış','Practice combos and moves'],
 online:['Online','Online'],onlineD:['Arkadaşınla internetten dövüş (beta)','Fight a friend over the internet (beta)'],
 howto:['Nasıl oynanır','How to play'],settings:['Ayarlar','Settings'],controls:['Kontroller','Controls'],achievements:['Başarımlar','Achievements'],
 download:['Oyunu indir (.html)','Download game (.html)'],fullscreen:['Tam ekran','Fullscreen'],quit:['Çıkış','Quit'],
 back:['Geri','Back'],start:['Başlat','Start'],fight:['SAVAŞ!','FIGHT!'],
 p1:['1. Oyuncu','Player 1'],p2:['2. Oyuncu','Player 2'],cpu:['Bilgisayar','CPU'],off:['Kapalı','Off'],
 lvl0:['Kolay','Easy'],lvl1:['Normal','Normal'],lvl2:['Zor','Hard'],lvl3:['Usta','Master'],
 stocks:['Can hakkı','Stocks'],time:['Süre','Time'],min:['dk','min'],rules:['Kural','Rules'],ruleStock:['Can hakkı','Stock'],ruleTime:['Süreli','Timed'],
 stage:['Arena','Stage'],random:['Rastgele','Random'],items:['Eşyalar (bomba)','Items (bombs)'],onS:['Açık','On'],offS:['Kapalı','Off'],
 difficulty:['Zorluk','Difficulty'],color:['Renk','Color'],locked:['Kilitli','Locked'],lockedD:['Dojo’da XP ile aç','Unlock with XP in the Dojo'],
 pause:['Duraklatıldı','Paused'],resume:['Devam','Resume'],mainMenu:['Ana menü','Main menu'],rematch:['Rövanş','Rematch'],changeSetup:['Karakter seç','Change fighters'],
 wins:['kazandı!','wins!'],draw:['Berabere!','Draw!'],kos:['KO','KOs'],falls:['Düşüş','Falls'],dmgDone:['Verilen hasar','Damage dealt'],bestCombo:['En iyi kombo','Best combo'],
 combo:['KOMBO','COMBO'],timeUp:['SÜRE DOLDU','TIME!'],suddenDeath:['ANİ ÖLÜM','SUDDEN DEATH'],
 opp:['Rakip','Rival'],next:['Sıradaki dövüş','Next fight'],retry:['Tekrar dene','Retry'],arcadeClear:['ARCADE TAMAMLANDI!','ARCADE CLEARED!'],unlocked:['Yeni karakter açıldı: ','New fighter unlocked: '],gameOver:['Oyun bitti','Game over'],finalBoss:['SON BOSS','FINAL BOSS'],victory:['Zafer!','Victory!'],defeat:['Yenildin','Defeated'],
 survKOs:['KO','KOs'],best:['Rekor','Best'],newBest:['Yeni rekor!','New best!'],
 trainHint:['R: hasarı sıfırla · T: kukla davranışı','R: reset damage · T: dummy behaviour'],dummy:['Kukla','Dummy'],dStand:['Duruyor','Standing'],dJump:['Zıplıyor','Jumping'],dDodge:['Kaçınıyor','Dodging'],dFight:['Dövüşüyor','Fighting'],lastDmg:['Son kombo','Last combo'],
 master:['Ana ses','Master volume'],music:['Müzik','Music'],sfx:['Efektler','Effects'],shake:['Ekran sarsıntısı','Screen shake'],dmgNums:['Hasar sayıları','Damage numbers'],hitboxes:['Vuruş kutularını göster','Show hitboxes'],language:['Dil','Language'],
 left:['Sol','Left'],right:['Sağ','Right'],up:['Yukarı','Up'],down:['Aşağı','Down'],jump:['Zıpla','Jump'],light:['Hafif saldırı','Light attack'],heavy:['Ağır saldırı','Heavy attack'],dodge:['Kaçın','Dodge'],throw:['Fırlat','Throw'],
 pressKey:['Tuşa bas…','Press…'],resetDef:['Varsayılana dön','Reset to defaults'],
 ctlHelp:['Bir kutuya tıkla, sonra yeni tuşa ya da oyun kolu düğmesine bas. Esc iptal eder, Delete siler.','Click a box, then press a key or gamepad button. Esc cancels, Delete clears.'],
 padNote:['Oyun kolu: sol çubuk ve yön tuşları hareket ettirir. 1. kol 1. oyuncuya, 2. kol 2. oyuncuya bağlanır. Menülerde A seçer, B geri döner.','Gamepad: left stick and d-pad move. Pad 1 is player 1, pad 2 is player 2. In menus A selects, B goes back.'],
 nick:['Takma ad','Nickname'],createRoom:['Oda kur','Create room'],joinRoom:['Katıl','Join'],roomCode:['Oda kodu','Room code'],openRooms:['Açık odalar','Open rooms'],
 noRooms:['Şu an açık oda yok. Oda kur ve kodu arkadaşına gönder.','No open rooms. Create one and send the code to a friend.'],
 waitGuest:['Rakip bekleniyor. Arkadaşına bu kodu gönder:','Waiting for a rival. Send your friend this code:'],waitHost:['Oda sahibinin başlatması bekleniyor…','Waiting for the host to start…'],
 oppLeft:['Rakip ayrıldı','Rival left'],hostLeft:['Oda sahibi ayrıldı','Host left'],
 onlineNA:['Online mod yalnızca oyun Claude bağlantısından açıldığında çalışır. Arkadaşının da bağlantıyı açabilmesi için sayfayı onunla paylaşman gerekir. İndirilen dosyada online yoktur.','Online only works when the game is opened from its Claude link, shared with your friend. The downloaded file has no online mode.'],
 connecting:['Bağlanıyor…','Connecting…'],leave:['Odadan çık','Leave room'],onlineNote:['Beta: oda sahibi maçı yönetir, misafir küçük bir gecikmeyle oynar.','Beta: the host runs the match, the guest plays with a small delay.'],
 you:['Sen','You'],host:['Oda sahibi','Host'],guest:['Misafir','Guest'],inRoom:['Odadakiler','In room'],
 ach:['Başarım açıldı','Achievement unlocked'],dlDone:['İndirildi! Dosyaya çift tıkla, oyun açılır.','Downloaded! Double-click the file to play.'],dlFail:['İndirme tamamlanmadı, tekrar dene.','Download did not finish, try again.'],
 moves:['Hareketler','Moves'],stats:['Özellikler','Stats'],spd:['Hız','Speed'],pow:['Güç','Power'],wgt:['Ağırlık','Weight'],rng:['Menzil','Range'],
 onlineWin:['Online zafer','Online win'],sel:['Seç','Select'],ready:['Hazır','Ready'],
};
const t=k=>T[k]?T[k][LANG==='en'?1:0]:k;
const tn=o=>Array.isArray(o)?o[LANG==='en'?1:0]:o;

/* ===================== HAREKETLER (temel = katana) ===================== */
/* su=hazırlık, act=aktif, rec=toparlanma, hb=[ileri x, y, gen, yük], ang=fırlatma açısı, arc=silah yayı */
const BASE_MOVES={
 nL:{su:4,act:4,rec:10,hb:[4,-60,56,28],dmg:6,kb:3.6,gr:.062,ang:35,arc:[-50,25]},
 sL:{su:6,act:5,rec:14,hb:[6,-54,64,28],dmg:8,kb:4,gr:.075,ang:28,vx:7.5,arc:[-110,35]},
 dL:{su:5,act:5,rec:14,hb:[2,-22,68,22],dmg:7,kb:4.4,gr:.062,ang:74,vx:3,arc:[15,45]},
 nAL:{su:5,act:7,rec:10,hb:[-46,-86,92,84],dmg:7,kb:4,gr:.066,ang:55,both:true,arc:[-180,180]},
 sAL:{su:5,act:5,rec:12,hb:[6,-64,62,36],dmg:8,kb:4.2,gr:.076,ang:35,arc:[-95,40]},
 dAL:{su:7,act:10,rec:12,hb:[-20,-16,40,34],dmg:9,kb:4,gr:.08,ang:-70,vy:10,arc:[95,95]},
 nH:{su:14,act:6,rec:20,hb:[-8,-130,62,120],dmg:15,kb:7,gr:.14,ang:84,charge:true,arc:[60,-105],heavy:true},
 sH:{su:16,act:6,rec:22,hb:[8,-64,84,42],dmg:17,kb:7.5,gr:.15,ang:35,vx:9.5,charge:true,arc:[-150,40],heavy:true},
 dH:{su:14,act:6,rec:22,hb:[-78,-26,156,28],dmg:14,kb:7,gr:.13,ang:40,both:true,charge:true,arc:[-200,200],heavy:true},
 nAH:{su:6,act:16,rec:14,hb:[-42,-104,84,104],dmg:10,kb:5.5,gr:.1,ang:80,vy:-14.5,both:true,arc:[-180,540],heavy:true},
 sAH:{su:8,act:10,rec:16,hb:[0,-66,74,46],dmg:12,kb:6.5,gr:.12,ang:30,vx:13,vy:-4,arc:[0,0],thrust:true,heavy:true},
 dAH:{su:10,act:22,rec:16,hb:[-26,-22,52,40],dmg:13,kb:6,gr:.11,ang:-75,vy:16,arc:[90,90],heavy:true}
};
const MK=Object.keys(BASE_MOVES);
const MOVE_NAMES={nL:['Hızlı kesik','Quick cut'],sL:['Atılan kesik','Lunge cut'],dL:['Alçak süpürme','Low sweep'],nAL:['Dönen kesik','Spin cut'],sAL:['Hava kesiği','Air slash'],dAL:['Dalış tekmesi','Dive kick'],
 nH:['Yükselen ay','Rising moon'],sH:['Gölge yarığı','Shadow cleave'],dH:['Fırtına çemberi','Storm ring'],nAH:['Kasırga (dönüş)','Cyclone (recovery)'],sAH:['Rüzgâr hamlesi','Gale rush'],dAH:['Meteor düşüşü','Meteor drop']};

const WEAPONS={
 katana:{n:['Katana','Katana'],reach:1,speed:1,dmg:1,kb:1,ov:{}},
 daggers:{n:['İkiz hançer','Twin daggers'],reach:.82,speed:.72,dmg:.8,kb:.94,ov:{dL:{vx:9,act:7},sAH:{vx:15,vy:-5}}},
 gauntlets:{n:['Demir eldiven','Iron gauntlets'],reach:.86,speed:1.14,dmg:1.22,kb:1.12,ov:{sH:{ang:22,kb:8.3}}},
 chain:{n:['Zincirli orak','Chain sickle'],reach:1.45,speed:1.12,dmg:.95,kb:1,sideOnly:true,ov:{sH:{ang:180,kb:6,gr:0,dmg:9,pull:true}}},
 staff:{n:['Bo sopası','Bo staff'],reach:1.22,speed:1.02,dmg:.92,kb:1.05,ov:{nL:{both:true,hb:[-58,-70,116,30],arc:[-200,20]},dL:{both:true,hb:[-70,-22,140,22]}}},
 spear:{n:['Mızrak','Spear'],reach:1.32,speed:1.08,dmg:1,kb:1.08,ov:{sL:{thrust:true,arc:[0,0]},nH:{hb:[-12,-150,44,140],arc:[-90,-90],thrust:true}}},
 club:{n:['Dikenli gürz','Spiked club'],reach:1.15,speed:1.22,dmg:1.36,kb:1.18,ov:{}}
};

const CHARS=[
 {id:'kizil',n:['Kızıl Gölge','Crimson Shade'],w:'katana',weight:1,run:6.6,air:6.2,jump:13.6,dj:12.2,jumps:2,fall:12,scale:1,body:'#1d1a2b',skin:'#f2c9a0',pal:['#ff4a3d','#ffb020','#9b5cff'],
  d:['Dengeli kılıç ustası. Ağır saldırıları şarj ettiğinde çok sert vurur.','Balanced swordsman. Charged heavies hit very hard.'],st:[3,3,3,3]},
 {id:'ak',n:['Ak Rüzgâr','White Gale'],w:'daggers',weight:.84,run:7.5,air:7.1,jump:14,dj:12.6,jumps:3,fall:11,scale:.95,body:'#ece6d8',skin:'#f2d2b0',pal:['#4fb3ff','#55e0a0','#ff7eb6'],
  d:['En hızlı ninja. Havada 3 kez zıplar ama hafiftir, kolay uçar.','Fastest ninja with 3 air jumps, but light and easy to launch.'],st:[5,2,1,2]},
 {id:'demir',n:['Demir Pençe','Iron Claw'],w:'gauntlets',weight:1.3,run:5.7,air:5.5,jump:12.9,dj:11.5,jumps:2,fall:14,scale:1.12,body:'#3a3f4a',skin:'#d9a77c',pal:['#ff8a2a','#e0e0e0','#47d16c'],armor:true,
  d:['Ağır ve yavaş. Ağır saldırı hazırlarken darbelerle geri itilmez (zırh).','Heavy and slow. Cannot be knocked back while winding up heavies (armor).'],st:[1,5,5,1]},
 {id:'engerek',n:['Yeşil Engerek','Jade Viper'],w:'chain',weight:.95,run:6.4,air:6.2,jump:13.4,dj:12,jumps:2,fall:12,scale:1,body:'#16261f',skin:'#e8c29a',pal:['#3ddc84','#e6d94a','#ff5e5e'],locked:true,cost:300,
  d:['Uzun menzilli zincir. Yan ağır saldırısı rakibi kendine çeker: kombo başlatır.','Long-range chain. Side heavy pulls rivals in to start combos.'],st:[3,3,3,5]},
 {id:'hilal',n:['Mor Hilal','Violet Crescent'],w:'staff',weight:.95,run:6.2,air:6.5,jump:13.4,dj:12,jumps:2,fall:9.5,scale:1,body:'#221a33',skin:'#f0c8a8',pal:['#b67bff','#4fe3d6','#ffd166'],float:true,locked:true,cost:600,
  d:['Sopasıyla iki yana birden vurur. Yavaş düşer, havada uzun kalır.','Staff hits both sides. Falls slowly and stays airborne long.'],st:[3,3,2,4]},
 {id:'kaplan',n:['Altın Kaplan','Golden Tiger'],w:'spear',weight:1.1,run:6.3,air:6,jump:13.4,dj:12,jumps:2,fall:12.5,scale:1.05,body:'#2b2117',skin:'#d8a070',pal:['#ffc23a','#ff5a36','#6fd0ff'],locked:true,cost:1000,
  d:['Mızrakla uzaktan dürter. Güçlü fırlatmalar, orta ağırlık.','Pokes from range with a spear. Strong launches, medium weight.'],st:[3,4,4,4]},
 {id:'oni',n:['Kara Oni','Black Oni'],w:'club',weight:1.45,run:5.4,air:5.2,jump:12.6,dj:11,jumps:2,fall:14,scale:1.25,body:'#3b1214',skin:'#c0392b',pal:['#ff2a2a','#7a5cff','#e0e0e0'],armor:true,horns:true,locked:true,cost:2000,
  d:['Ninja Yolu ve Arcade’in bossu. Devasa, zırhlı ve ezici güçte. Arcade’i bitirmek de onu açar.','Boss of Ninja Path and Arcade. Huge, armored and crushing. Clearing Arcade also unlocks him.'],st:[1,5,5,2]}
];
CHARS.forEach((c,i)=>c.idx=i);

function buildMoves(ch){
 const W=WEAPONS[ch.w],out={};
 for(const k of MK){
  const m=Object.assign({},BASE_MOVES[k],W.ov[k]||{});
  const r=(W.sideOnly&&k[0]!=='s')?1:W.reach;
  let [x,y,w,h]=m.hb;
  if(m.both){const cx=x+w/2;w*=r;x=cx-w/2;}else w*=r;
  const s=ch.scale;
  m.hb=[x*s,y*s,w*s,h*s];
  m.su=Math.max(2,Math.round(m.su*W.speed));m.rec=Math.max(4,Math.round(m.rec*W.speed));
  m.dmg*=W.dmg;m.kb*=W.kb;m.gr*=W.kb;m.reach=r*s;m.k=k;
  out[k]=m;
 }
 return out;
}

/* ===================== ARENALAR ===================== */
const STAGES=[
 {id:'tapinak',n:['Ay Tapınağı','Moon Shrine'],main:{x1:-400,x2:400,y1:0,y2:300},
  soft:[{x1:-330,x2:-150,y:-165},{x1:150,x2:330,y:-165},{x1:-95,x2:95,y:-320}],
  th:{sky:['#0b0820','#2a1745','#5b2548'],orb:'#fde9d6',orbY:.26,glow:'rgba(255,220,200,.22)',r1:'#2b1838',r2:'#1a0f26',part:'petal',pc:'rgba(255,170,200,.8)',
   rockA:'#4a3d5c',rockB:'#2a2139',floorA:'#8a4b2c',floorB:'#b4683d',plA:'#6f3a24',plB:'#c0723f',deco:'lantern',stars:true,silh:'pagoda'}},
 {id:'bambu',n:['Bambu Ormanı','Bamboo Grove'],main:{x1:-470,x2:470,y1:0,y2:260},
  soft:[{x1:-280,x2:-70,y:-150},{x1:70,x2:280,y:-150},{x1:-120,x2:120,y:-300}],
  th:{sky:['#2f6b5e','#8cc4a1','#f2e6b8'],orb:'#fff6d0',orbY:.2,glow:'rgba(255,250,200,.35)',r1:'#3c7a5a',r2:'#24563f',part:'leaf',pc:'rgba(120,190,90,.85)',
   rockA:'#5d6b4f',rockB:'#38432f',floorA:'#7a5a2c',floorB:'#a98446',plA:'#5f7d2e',plB:'#9cc25a',deco:'bamboo',stars:false,silh:'bamboo'}},
 {id:'kar',n:['Kar Geçidi','Snow Pass'],main:{x1:-330,x2:330,y1:0,y2:280},ice:true,
  soft:[{x1:-430,x2:-280,y:-120},{x1:280,x2:430,y:-120},{x1:-85,x2:85,y:-255}],
  th:{sky:['#1c2a4a','#5a78a8','#c9d8ee'],orb:'#ffffff',orbY:.22,glow:'rgba(220,235,255,.3)',r1:'#7f97bf',r2:'#4d6390',part:'snow',pc:'rgba(255,255,255,.9)',
   rockA:'#8a9bb8',rockB:'#56667f',floorA:'#dfe9f5',floorB:'#ffffff',plA:'#6b4a33',plB:'#e8f0fa',deco:'pine',stars:true,silh:'torii'}},
 {id:'volkan',n:['Volkan Kalesi','Volcano Keep'],main:{x1:-390,x2:390,y1:0,y2:300},
  soft:[{x1:-300,x2:-150,y:-160},{x1:150,x2:300,y:-160},{x1:-85,x2:85,y:-310,move:{ax:230,sp:.011}}],
  th:{sky:['#1a0606','#5a1408','#d2491c'],orb:'#ffb347',orbY:.3,glow:'rgba(255,120,40,.3)',r1:'#3a0d08',r2:'#220604',part:'ember',pc:'rgba(255,150,60,.9)',
   rockA:'#4a2a26',rockB:'#2a1412',floorA:'#3d3434',floorB:'#6a5a5a',plA:'#3d3434',plB:'#ff7a2a',deco:'torch',stars:false,silh:'castle'}}
];
STAGES.forEach(s=>s.soft.forEach(p=>{p.soft=true;p.bx1=p.x1;p.bx2=p.x2;p.dx=0;}));

/* ===================== BAŞARIMLAR ===================== */
/* Ana menü ipuçları */
const TIPS=[
 ['Ağır saldırıyı basılı tutarak şarj et: tam şarj neredeyse iki kat sert vurur.','Hold heavy to charge it: a full charge hits almost twice as hard.'],
 ['Havada kaçınma her zıplayışta bir kez kullanılır. Yere değmeden ikinciyi bekleme.','You get one air dodge per airtime. Don’t count on a second before landing.'],
 ['Duvara doğru basılı tut: yapışırsın ve tekrar zıplayabilirsin.','Hold toward a wall to cling and jump again.'],
 ['Rakip kenardan dönerken aşağı ağır saldırı onu dikine yere çakar.','Down heavy on a recovering rival spikes them straight down.'],
 ['Yeşil Engerek’in yan ağır saldırısı rakibi çeker: hemen ardından hafif saldırıyla kombo yap.','Jade Viper’s side heavy pulls rivals in: follow up with a light for a combo.'],
 ['Demir Pençe ağır saldırı hazırlarken geri itilmez. Ona karşı kaçın, sonra cezalandır.','Iron Claw can’t be knocked back while winding up. Dodge, then punish.'],
 ['Ninja Yolu’nda her 5. dövüş boss: kazanırsan çift XP alırsın.','Every 5th Ninja Path fight is a boss worth double XP.'],
 ['Bombayı alınca Fırlat tuşuyla yay çizerek atarsın.','Pick up a bomb and press Throw to lob it in an arc.'],
 ['Süzülen platformda aşağı basılı tutarsan içinden aşağı inersin.','Hold down on a floating platform to drop through it.'],
 ['Hasar yüzdesi yükseldikçe daha uzağa uçarsın. 100%’den sonra dikkatli ol.','The higher your %, the farther you fly. Be careful past 100%.']
];
/* Güncelleme notları: oyun bu sürüme güncellenince "Yenilikler" olarak gösterilir */
const NOTES={
 '1.4.2':['Online ekranı artık Steam bağlantısını kendisi yeniliyor','Online screen now refreshes the Steam connection','Steam bağlanamazsa nedeni ve Tekrar dene düğmesi gösteriliyor','Shows the reason and a Try again button if Steam fails'],
 '1.4.1':['Steam daveti düzeltildi: daveti kabul eden arkadaşın artık odaya giriyor','Steam invites fixed: friends who accept now join the room','Farklı sürüm kullananlar için uyarı','Warning when versions differ'],
 '1.4.0':['YENİ: 2v2 takım modu! Hızlı Dövüş’te arkadaşınla botlara karşı','NEW: 2v2 teams! Team up with a friend vs bots in Versus','Online artık 4 kişilik: arkadaşınla takım ol, boş yerleri botlar doldursun','Online now has 4 players: team up, bots fill empty seats','Hızlı eşleşme ve herkese açık odalar (Steam)','Quick match and public rooms (Steam)'],
 '1.3.1':['Ana menüde her açılışta yeni bir ipucu','A new tip on the main menu every launch','Güncellemeden sonra yenilikler gösteriliyor','What’s new is shown after an update']
};
const ACH=[
 {id:'win1',n:['İlk kan','First blood'],d:['İlk maçını kazan','Win your first match']},
 {id:'hard',n:['Çelik irade','Steel will'],d:['Zor bilgisayarı yen','Beat a Hard CPU']},
 {id:'master',n:['Usta avcısı','Master hunter'],d:['Usta bilgisayarı yen','Beat a Master CPU']},
 {id:'arcade',n:['Gölgelerin efendisi','Lord of shadows'],d:['Arcade modunu bitir','Clear Arcade mode']},
 {id:'perfect',n:['Kusursuz','Flawless'],d:['Hiç can kaybetmeden bilgisayarı yen','Beat a CPU without losing a stock']},
 {id:'combo3',n:['Zincirleme','Chain'],d:['3 vuruşluk kombo yap','Land a 3-hit combo']},
 {id:'combo5',n:['Gölge dansı','Shadow dance'],d:['5 vuruşluk kombo yap','Land a 5-hit combo']},
 {id:'meteor',n:['Meteor','Meteor'],d:['Aşağı saldırıyla KO yap','Score a KO with a down attack']},
 {id:'bomb',n:['Barut ustası','Powder master'],d:['Bombayla KO yap','Score a KO with a bomb']},
 {id:'surv10',n:['Yıkılmaz','Unbreakable'],d:['Hayatta Kalma’da 10 KO yap','Score 10 KOs in Survival']},
 {id:'dojo',n:['Yeni öğrenci','New pupil'],d:['Dojo’da XP ile bir karakter aç','Unlock a fighter with XP in the Dojo']},
 {id:'path5',n:['Yolun ustası','Master of the path'],d:['Ninja Yolu’nda 5 dövüş üst üste kazan','Win 5 fights in a row on the Ninja Path']},
 {id:'allchars',n:['Bin yüz','Thousand faces'],d:['Altı karakterle de maç kazan','Win a match with all six fighters']},
 {id:'online',n:['Uzak diyarlar','Far lands'],d:['Online maç kazan','Win an online match']}
];

/* ---- audio.js ---- */
/* ===================== KAYIT ===================== */
const store={
 get(k,d){try{const v=localStorage.getItem('ga_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
 set(k,v){try{localStorage.setItem('ga_'+k,JSON.stringify(v));}catch(e){}}
};
const SET=Object.assign({master:.8,music:.55,sfx:.8,shake:true,dmgNums:true,hitboxes:false,lang:'tr',fullscreen:true},store.get('settings',{}));
LANG=SET.lang;
function saveSet(){store.set('settings',SET);applyVolumes();}

/* ===================== SES ===================== */
let ac=null,nbuf=null,gMaster=null,gMusic=null,gSfx=null,DEMO=false;
function initAudio(){
 try{
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)();
   nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   gMaster=ac.createGain();gMusic=ac.createGain();gSfx=ac.createGain();
   gMusic.connect(gMaster);gSfx.connect(gMaster);gMaster.connect(ac.destination);applyVolumes();
  }
  if(ac.state==='suspended')ac.resume();
 }catch(e){ac=null;}
}
function applyVolumes(){if(!ac)return;gMaster.gain.value=SET.master;gMusic.gain.value=SET.music*.5;gSfx.gain.value=DEMO?0:SET.sfx;}
function tone(f,d,type,v,f2,dest,when){if(!ac)return;const t=when||ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2!==0)o.frequency.exponentialRampToValueAtTime(f2||Math.max(30,f*.5),t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dest||gSfx);o.start(t);o.stop(t+d+.05);}
function noise(d,v,f,q,dest,when){if(!ac)return;const t=when||ac.currentTime,s=ac.createBufferSource(),bf=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;bf.type='bandpass';bf.frequency.value=f;bf.Q.value=q||1;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bf);bf.connect(g);g.connect(dest||gSfx);s.start(t,Math.random()*.5);s.stop(t+d+.05);}
const SFX={
 swish:()=>noise(.13,.12,3200,1.5),heavySwish:()=>noise(.22,.16,1800,1),
 hit:()=>{tone(180,.12,'square',.07,70);noise(.08,.22,1500);},
 bigHit:()=>{tone(110,.3,'sawtooth',.1,40);noise(.2,.35,900);},
 armor:()=>{tone(900,.15,'triangle',.06,600);noise(.05,.15,4000);},
 jump:()=>tone(420,.09,'sine',.04,700),land:()=>noise(.06,.08,500),
 dodge:()=>noise(.15,.06,5000,.7),throw:()=>noise(.1,.08,6000,2),
 ko:()=>{tone(90,1,'sawtooth',.14,30);noise(.7,.4,400,.6);},
 boom:()=>{tone(70,.6,'sawtooth',.14,30);noise(.5,.5,300,.5);},
 pick:()=>tone(880,.12,'triangle',.06,1320),
 tick:()=>tone(660,.12,'triangle',.06,0),
 go:()=>{tone(523,.15,'triangle',.07,0);setTimeout(()=>tone(784,.35,'triangle',.08,0),120);},
 ui:()=>tone(700,.05,'triangle',.04,0),uiBack:()=>tone(400,.06,'triangle',.04,0),
 ach:()=>{tone(660,.12,'triangle',.06,0);setTimeout(()=>tone(990,.25,'triangle',.07,0),100);}
};

/* ===================== MÜZİK (yordamsal taiko + in ölçeği) ===================== */
const SCALE=[0,1,5,7,8,12,13,17,19,20,24];
const MUS={on:false,step:0,next:0,tempo:96,mode:'menu',root:146.83,timer:null,seed:1,pat:null,bassPat:null};
function mrand(){MUS.seed=(MUS.seed*16807)%2147483647;return MUS.seed/2147483647;}
function makePatterns(){
 MUS.pat=[];MUS.bassPat=[];
 for(let bar=0;bar<4;bar++){const ph=[];for(let s=0;s<16;s++){ph.push(mrand()<(s%4===0?.7:s%2===0?.35:.15)?SCALE[Math.floor(mrand()*8)]:null);}MUS.pat.push(ph);}
 for(let bar=0;bar<4;bar++)MUS.bassPat.push([0,0,5,7][bar]);
}
function musicStart(mode){
 initAudio();if(!ac)return;
 if(MUS.on&&MUS.mode===mode)return;
 MUS.mode=mode;MUS.tempo=mode==='fight'?138:mode==='boss'?150:92;MUS.root=mode==='boss'?130.81:146.83;
 MUS.seed=mode==='menu'?7:Math.floor(Math.random()*1e6)+1;makePatterns();
 if(!MUS.on){MUS.on=true;MUS.step=0;MUS.next=ac.currentTime+.1;MUS.timer=setInterval(musicSched,25);}
}
function musicStop(){MUS.on=false;clearInterval(MUS.timer);}
function musicSched(){
 if(!ac||!MUS.on)return;
 const sd=60/MUS.tempo/4;
 while(MUS.next<ac.currentTime+.12){
  const s=MUS.step%16,bar=Math.floor(MUS.step/16)%4,w=MUS.next,f=MUS.mode!=='menu';
  // taiko
  if(s===0||s===8||(f&&(s===10||s===14&&bar%2)))drum(w,s===0?1:.7);
  if(f&&(s===4||s===12))noise(.12,.18,1800,.8,gMusic,w);
  if(f&&s%2===0)noise(.03,.05,8000,1,gMusic,w);
  if(!f&&s===12)drum(w,.5);
  // bas
  if(s===0||s===6||(f&&s===10)){tone(MUS.root/2*Math.pow(2,MUS.bassPat[bar]/12),sd*3,'triangle',.11,0,gMusic,w);}
  // melodi (koto benzeri)
  const n=MUS.pat[bar][s];
  if(n!=null&&(f||s%2===0)){const fr=MUS.root*2*Math.pow(2,n/12);tone(fr,sd*(f?2.5:5),'triangle',f?.045:.035,0,gMusic,w);tone(fr*2,sd*1.2,'sine',.015,0,gMusic,w);}
  MUS.step++;MUS.next+=sd;
  if(MUS.step%64===0&&f){MUS.seed+=MUS.step;makePatterns();}
 }
}
function drum(w,v){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(140,w);o.frequency.exponentialRampToValueAtTime(45,w+.25);g.gain.setValueAtTime(.32*v,w);g.gain.exponentialRampToValueAtTime(.0001,w+.35);o.connect(g);g.connect(gMusic);o.start(w);o.stop(w+.4);noise(.06,.12*v,600,.7,gMusic,w);}

/* ---- input.js ---- */
/* ===================== GİRDİ ===================== */
const ACTIONS=['left','right','up','down','jump','light','heavy','dodge','throw'];
const PRESS_ACTS=['jump','light','heavy','dodge','throw'];
const DEF_BINDS=[
 {left:['KeyA','','P14'],right:['KeyD','','P15'],up:['KeyW','','P12'],down:['KeyS','','P13'],jump:['Space','KeyW','P0'],light:['KeyJ','','P2'],heavy:['KeyK','','P1'],dodge:['KeyL','','P7'],throw:['KeyH','','P3']},
 {left:['ArrowLeft','','P14'],right:['ArrowRight','','P15'],up:['ArrowUp','','P12'],down:['ArrowDown','','P13'],jump:['ArrowUp','Numpad5','P0'],light:['Numpad1','Comma','P2'],heavy:['Numpad2','Period','P1'],dodge:['Numpad3','Slash','P7'],throw:['Numpad0','ShiftRight','P3']}
];
let BINDS=JSON.parse(JSON.stringify(DEF_BINDS));
(function(){const s=store.get('binds',null);if(s&&s.length===2)for(let p=0;p<2;p++)for(const a of ACTIONS)if(Array.isArray(s[p][a])&&s[p][a].length===3)BINDS[p][a]=s[p][a];})();
function saveBinds(){store.set('binds',BINDS);}

const keys={};
const PADN=['A','B','X','Y','LB','RB','LT','RT','Back','Start','LS','RS','D↑','D↓','D←','D→'];
let layoutMap=null;
try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>layoutMap=m).catch(()=>{});}catch(e){}
function keyLabel(c){
 if(!c)return '—';
 if(/^P\d+$/.test(c))return '🎮 '+(PADN[+c.slice(1)]||c);
 const fixed={Space:LANG==='en'?'Space':'Boşluk',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',ShiftLeft:LANG==='en'?'L Shift':'Sol Shift',ShiftRight:LANG==='en'?'R Shift':'Sağ Shift',
  ControlLeft:LANG==='en'?'L Ctrl':'Sol Ctrl',ControlRight:LANG==='en'?'R Ctrl':'Sağ Ctrl',AltLeft:'Alt',Enter:'Enter',Tab:'Tab',Backspace:'⌫'};
 if(fixed[c])return fixed[c];
 if(c.startsWith('Numpad'))return 'Num '+c.slice(6).replace('Add','+').replace('Subtract','-').replace('Multiply','*').replace('Divide','/').replace('Decimal','.');
 if(layoutMap&&layoutMap.get(c))return layoutMap.get(c).toUpperCase();
 if(c.startsWith('Key'))return c.slice(3);
 if(c.startsWith('Digit'))return c.slice(5);
 return c;
}

/* --- oyun kolları --- */
let pads=[],padPrev=[];
function pollPads(){
 const raw=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[];
 pads=raw.map(g=>({b:g.buttons.map(b=>b.pressed||b.value>.5),ax:Array.from(g.axes)}));
 const edges=[];
 pads.forEach((p,i)=>{
  const pr=padPrev[i]||{b:[],ax:[0,0]};
  p.b.forEach((v,n)=>{if(v&&!pr.b[n])edges.push({pad:i,btn:n});});
  const dirs=[['L',p.ax[0]<-.6,pr.ax[0]<-.6],['R',p.ax[0]>.6,pr.ax[0]>.6],['U',p.ax[1]<-.6,pr.ax[1]<-.6],['D',p.ax[1]>.6,pr.ax[1]>.6]];
  for(const [d,now,was] of dirs)if(now&&!was)edges.push({pad:i,dir:d});
 });
 padPrev=pads;
 return edges;
}
const padOf=p=>pads[p]||null;

function bindActive(c,p){
 if(!c)return false;
 if(c[0]==='P'&&/^P\d+$/.test(c)){const pd=padOf(p);return !!(pd&&pd.b[+c.slice(1)]);}
 return !!keys[c];
}
function isHeld(p,a,merge){
 if(BINDS[p][a].some(c=>bindActive(c,p)))return true;
 if(merge&&BINDS[1-p][a].some(c=>c&&c[0]!=='P'&&keys[c]))return true;
 const pd=padOf(p);
 if(pd&&pd.ax.length>=2){
  if(a==='left'&&pd.ax[0]<-.45)return true;if(a==='right'&&pd.ax[0]>.45)return true;
  if(a==='up'&&pd.ax[1]<-.55)return true;if(a==='down'&&pd.ax[1]>.55)return true;
 }
 return false;
}
/* bir tuş/kol düğmesi hangi oyuncunun hangi eylemleri? */
function actionsFor(code,p,merge){
 const out=[];
 for(const a of PRESS_ACTS){
  if(BINDS[p][a].includes(code))out.push(a);
  else if(merge&&code[0]!=='P'&&BINDS[1-p][a].includes(code))out.push(a);
 }
 return out;
}

/* --- tuş atama dinleyicisi --- */
let rebind=null; // {p,a,slot,done}
function assignBind(code){
 const {p,a,slot}=rebind;
 if(code){for(const x of ACTIONS)for(let s=0;s<3;s++)if(BINDS[p][x][s]===code&&!(x===a&&s===slot)&&!(code==='KeyW'||code==='ArrowUp'))BINDS[p][x][s]='';}
 BINDS[p][a][slot]=code;saveBinds();
 const d=rebind.done;rebind=null;d&&d();
}

/* ---- engine.js ---- */
/* ===================== MOTOR ===================== */
const G=.62,HW0=16,HH0=72,BX=1250,BY=820,BT=-1080;
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,x)=>a+(b-a)*x;
let ST=STAGES[0],MAIN=ST.main,SOFT=ST.soft;
let state='menu',paused=false,match=null,fighters=null,projs=[],items=[],parts=[],texts=[],kofx=[];
let freeze=0,shake=0,cd=0,endT=0,frameN=0,itemT=0,timeLeft=0,sudden=false,dummyMode=0,lastCombo={n:0,d:0};
const cam={x:0,y:-120,z:.8};
const SHUR={dmg:3,kb:3.2,gr:.035,ang:18,k:'shur'};
const BOMB={dmg:16,kb:8,gr:.13,ang:50,k:'bomb'};

/* ---------- takımlar ---------- */
const TEAMC=['#ff4a3d','#4fb3ff'];
const sideOf=f=>match&&match.teams?f.team:100+f.i;          // takım modunda takım, değilse herkes kendi tarafı
const foe=(a,b)=>a!==b&&sideOf(a)!==sideOf(b);              // takım arkadaşına hasar yok
function sideRep(s){ // bir tarafın "temsilcisi": önce yerel oyuncu, sonra en çok KO yapan
 const m=fighters.filter(f=>sideOf(f)===s);
 return m.find(f=>f.human&&!f.remote)||m.sort((a,b)=>(b.kos-b.falls)-(a.kos-a.falls))[0]||null;
}
function setStage(i){
 ST=STAGES[i];MAIN=ST.main;SOFT=ST.soft;
 for(const s of SOFT){s.x1=s.bx1;s.x2=s.bx2;s.dx=0;}
}
function mkF(i,slot){
 const ch=CHARS[slot.ch],sc=ch.scale,human=slot.type==='p1'||slot.type==='p2';
 return{i,slot,ch,moves:buildMoves(ch),col:ch.pal[slot.pal||0],team:match.teams?(slot.team|0):-1,ui:match.teams?TEAMC[slot.team|0]:ch.pal[slot.pal||0],body:ch.body,skin:ch.skin,
  ai:slot.type==='cpu'||slot.type==='dummy',lvl:slot.lvl==null?2:slot.lvl,dummy:slot.type==='dummy',remote:slot.type==='remote',human,
  pidx:slot.type==='p2'?1:0,merge:false,tag:slot.tag||'',
  hw:HW0*sc,hh:HH0*sc,x:0,y:0,vx:0,vy:0,facing:1,onGround:false,plat:null,jumps:ch.jumps,pct:0,stocks:match.rules.stocks,dead:false,deadT:0,
  inv:0,hitstun:0,dodge:0,dodgeCD:0,airDodge:false,airDodgeUsed:false,recUsed:false,atk:null,lag:0,dropT:0,downT:0,wall:0,ammo:2,ammoT:0,item:null,t:0,
  buf:{jump:0,light:0,heavy:0,dodge:0,throw:0},aiHeld:{},aiT:0,rHeld:0,rCnt:[0,0,0,0,0],
  kos:0,falls:0,dmgDone:0,flash:0,combo:0,comboDmg:0,bestCombo:0,lastHitBy:null,lastHitT:-999,lastMove:null,armorFlash:0,name:tn(ch.n)};
}
function placeSpawn(f,i,n){
 const xs=n<=2?[-240,240]:[-260,260,-90,90],k=(MAIN.x2-MAIN.x1)/800;
 if(match.teams){const mates=fighters.filter(g=>g.team===f.team),j=mates.indexOf(f);f.x=(f.team?1:-1)*(j?90:260)*k;}
 else f.x=xs[i]*k;f.y=MAIN.y1;f.vx=f.vy=0;f.facing=f.x<0?1:-1;f.onGround=true;f.plat=MAIN;
}
function startMatch(cfg){
 initAudio();
 match=cfg;
 match.teams=!!cfg.teams;
 match.stage=cfg.stageI<0?Math.floor(Math.random()*STAGES.length):cfg.stageI;
 setStage(match.stage);
 const act=cfg.slots.filter(s=>s.type!=='off');
 const humans=act.filter(s=>s.type==='p1'||s.type==='p2').length;
 fighters=act.map((s,i)=>{const f=mkF(i,s);f.merge=humans===1&&s.type==='p1';return f;});
 fighters.forEach((f,i)=>placeSpawn(f,i,fighters.length));
 projs=[];items=[];parts=[];texts=[];kofx=[];freeze=0;shake=0;cd=190;endT=0;itemT=500;sudden=false;lastCombo={n:0,d:0};
 timeLeft=cfg.rules.mode==='time'?cfg.rules.time*3600:0;
 if(cfg.rules.mode==='time'||cfg.type==='training')fighters.forEach(f=>f.stocks=99);
 if(cfg.type==='training')cd=61;
 if(cfg.type==='survival'){match.surv={kos:0};fighters.forEach(f=>{if(f.ai)f.stocks=99;});}
 state='countdown';paused=false;
 DEMO=!!cfg.demo;applyVolumes();
 musicStart(cfg.demo?'menu':cfg.boss?'boss':'fight');
 cam.x=0;cam.y=-120;
 if(!cfg.demo&&typeof uiHide==='function')uiHide();
}
const blankCtl={left:0,right:0,up:0,down:0,heavyHeld:0,jump:0,light:0,heavy:0,dodge:0,throw:0};
function held(f,a){
 if(f.ai)return !!f.aiHeld[a];
 if(f.remote)return !!(f.rHeld&(1<<ACTIONS.indexOf(a)));
 return isHeld(f.pidx,a,f.merge);
}
function ctrl(f){
 if(state!=='fight'||f.dead)return blankCtl;
 return{left:held(f,'left'),right:held(f,'right'),up:held(f,'up'),down:held(f,'down'),heavyHeld:held(f,'heavy'),
  jump:f.buf.jump>0,light:f.buf.light>0,heavy:f.buf.heavy>0,dodge:f.buf.dodge>0,throw:f.buf.throw>0};
}

/* ---------- efektler ---------- */
function dust(x,y,n,s){for(let i=0;i<n;i++)parts.push({x:x+rand(-14,14),y:y-2,vx:rand(-2.5,2.5)*(s||1),vy:rand(-2.2,-.3),life:rand(16,28),max:28,c:'rgba(220,210,200,.7)',s:rand(3,6),k:'dot',g:-.02});}
function sparks(x,y,col,n,sp){for(let i=0;i<n;i++){const a=rand(0,6.283),v=rand(.3,1)*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(10,22),max:22,c:col,s:rand(2,4),k:'line',g:.12});}}
function ring(x,y,col,r){parts.push({x,y,vx:0,vy:0,life:16,max:16,c:col,s:r,k:'ring',g:0});}
function smoke(x,y,n){for(let i=0;i<n;i++)parts.push({x:x+rand(-30,30),y:y+rand(-30,30),vx:rand(-1.5,1.5),vy:rand(-2,-.5),life:rand(30,50),max:50,c:'rgba(60,55,70,.55)',s:rand(10,20),k:'dot',g:-.01});}
function wtext(x,y,s,c,size){texts.push({x,y,t:s,c,size:size||22,life:50});}
function fxHit(hx,hy,spd,col,dmg,tx,ty,combo){
 sparks(hx,hy,'#fff6d8',spd>12?18:10,spd>12?9:6);ring(hx,hy,col,spd>12?40:24);
 if(SET.dmgNums)wtext(tx,ty,Math.round(dmg)+'',spd>12?'#ffd166':'#fff',spd>12?26:18);
 if(combo>=2)wtext(tx,ty-28,combo+' '+t('combo'),'#ff7ab0',20);
 spd>13?SFX.bigHit():SFX.hit();
}
function fxKO(ex,ey,col){
 kofx.push({x:ex,y:ey,ang:Math.atan2(-120-ey,-ex),life:50,c:col});
 sparks(ex,ey,col,40,16);shake=26;SFX.ko();
 wtext(clamp(ex,cam.x-300,cam.x+300),clamp(ey,cam.y-200,cam.y+200),'KO!','#ffd166',64);
}
function fxBoom(x,y){ring(x,y,'#ffb347',90);ring(x,y,'#fff',50);sparks(x,y,'#ffb347',30,12);smoke(x,y,14);shake=Math.max(shake,14);SFX.boom();}

/* ---------- dövüşçü adımı ---------- */
function stepFighter(f){
 if(f.dead){f.deadT--;if(f.deadT<=0&&f.stocks>0)respawn(f);return;}
 f.t++;
 if(f.inv>0)f.inv--;if(f.dodgeCD>0)f.dodgeCD--;if(f.dropT>0)f.dropT--;if(f.flash>0)f.flash--;if(f.armorFlash>0)f.armorFlash--;
 if(f.ammo<2&&++f.ammoT>=110){f.ammo++;f.ammoT=0;}
 const c=ctrl(f),ch=f.ch;
 let grav=G,maxf=ch.fall,free=false;
 if(f.hitstun>0){
  f.hitstun--;f.vx*=.99;
  if(f.hitstun===0){if(f.combo>=2&&f.lastHitBy){lastCombo={n:f.combo,d:f.comboDmg};}f.combo=0;f.comboDmg=0;}
  if(Math.hypot(f.vx,f.vy)>12&&f.t%2===0)parts.push({x:f.x,y:f.y-f.hh/2,vx:0,vy:0,life:18,max:18,c:f.col,s:9*ch.scale,k:'dot',g:0});
  maxf=Math.max(maxf,14);
 }else if(f.dodge>0){
  f.dodge--;
  if(f.airDodge){grav=0;f.vx*=.9;f.vy*=.9;if(f.dodge===0)f.lag=5;}else f.vx*=.84;
 }else if(f.atk){stepAttack(f,c);}
 else if(f.lag>0){f.lag--;f.vx*=f.onGround?(ST.ice?.95:.8):.97;}
 else free=true;
 if(free)freeControl(f,c);
 if(free&&!f.onGround&&c.down&&f.vy>0){grav=G*1.7;maxf=Math.max(17,ch.fall+5);}
 if(f.wall&&free)maxf=2.2;
 if(f.atk&&f.atk.k==='dAH'&&f.atk.fr>=f.atk.d.su)maxf=18;
 f.vy=Math.min(f.vy+grav,maxf);
 moveCollide(f);
 if(free)checkWall(f,c);else f.wall=0;
 for(const k in f.buf)if(f.buf[k]>0)f.buf[k]--;
}
function use(f,a){f.buf[a]=0;}
function freeControl(f,c){
 const ch=f.ch,dir=(c.right?1:0)-(c.left?1:0);
 if(f.onGround){
  const acc=ST.ice&&f.plat===MAIN?.09:.35;
  f.vx+=(dir*ch.run-f.vx)*acc;if(dir)f.facing=dir;
  if(c.down&&f.plat&&f.plat.soft&&!dir){if(++f.downT>5){f.dropT=14;f.onGround=false;f.plat=null;f.y+=3;f.downT=0;}}else f.downT=0;
 }else{
  if(dir){const nv=f.vx+dir*.7;if(Math.abs(nv)<=ch.air||Math.sign(nv)!==dir)f.vx=nv;else if(Math.abs(f.vx)<ch.air)f.vx=dir*ch.air;}
  else f.vx*=.95;
 }
 if(c.jump){
  use(f,'jump');
  if(f.onGround){f.vy=-ch.jump;f.onGround=false;f.plat=null;dust(f.x,f.y,6);SFX.jump();}
  else if(f.wall){f.vx=-f.wall*7.5;f.vy=-12.5;f.facing=-f.wall;f.wall=0;f.jumps=Math.max(f.jumps,1);dust(f.x-f.facing*14,f.y-30,5);SFX.jump();}
  else if(f.jumps>0){f.jumps--;f.vy=-ch.dj;ring(f.x,f.y-6,'rgba(255,255,255,.7)',22);SFX.jump();}
  return;
 }
 if(c.light||c.heavy){
  const heavy=c.heavy;use(f,heavy?'heavy':'light');
  if(dir)f.facing=dir;
  let k=(c.down?'d':(dir?'s':'n'))+(f.onGround?'':'A')+(heavy?'H':'L');
  if((k==='nAH'||k==='sAH')&&f.recUsed)k=k==='nAH'?'nAL':'sAL';
  startAtk(f,k);return;
 }
 if(c.throw){
  use(f,'throw');
  if(f.item==='bomb'){
   f.item=null;f.lag=12;
   projs.push({type:'bomb',x:f.x+f.facing*20,y:f.y-f.hh*.7,vx:f.facing*10+f.vx*.4,vy:c.up?-11:c.down?3:-7,owner:f,life:110,rot:0,arm:10});SFX.throw();
  }else if(f.ammo>0){
   f.ammo--;f.lag=10;
   projs.push({type:'shur',x:f.x+f.facing*22,y:f.y-f.hh*.66,vx:f.facing*15+f.vx*.3,vy:0,owner:f,life:70,rot:0});SFX.throw();
  }
  return;
 }
 if(c.dodge&&f.dodgeCD<=0){
  use(f,'dodge');
  if(f.onGround){f.dodge=18;f.inv=18;f.airDodge=false;f.dodgeCD=40;f.vx=dir?dir*10:0;}
  else if(!f.airDodgeUsed){const dy=(c.down?1:0)-(c.up?1:0),l=Math.hypot(dir,dy);f.airDodge=true;f.airDodgeUsed=true;f.dodge=16;f.inv=16;f.vx=l?dir/l*10:0;f.vy=l?dy/l*10:0;f.dodgeCD=16;}
  else return;
  SFX.dodge();
 }
}
function startAtk(f,k){f.atk={k,d:f.moves[k],fr:0,chg:0,hit:new Set()};if(k==='nAH'||k==='sAH')f.recUsed=true;f.wall=0;}
function stepAttack(f,c){
 const A=f.atk,a=A.d;
 if(a.charge&&A.fr===Math.max(2,a.su-6)&&c.heavyHeld&&A.chg<45){A.chg++;if(A.chg%6===0)sparks(f.x,f.y-f.hh*.7,'#ffd166',2,3);}
 else A.fr++;
 if(A.fr===a.su){if(a.vx!=null)f.vx=a.vx*f.facing;if(a.vy!=null)f.vy=a.vy;a.heavy?SFX.heavySwish():SFX.swish();}
 if(f.onGround)f.vx*=ST.ice?.94:.86;else f.vx*=.985;
 if(A.fr>=a.su+a.act+a.rec)f.atk=null;
}
function onPlat(f,p){return f.x+f.hw*.4>=p.x1&&f.x-f.hw*.4<=p.x2;}
function moveCollide(f){
 const px=f.x,py=f.y,was=f.onGround,landV=f.vy,HW=f.hw,HH=f.hh;
 f.onGround=false;
 f.x+=f.vx;
 if(f.y>MAIN.y1+1&&f.y-HH<MAIN.y2&&f.x+HW>MAIN.x1&&f.x-HW<MAIN.x2){
  f.x=px<(MAIN.x1+MAIN.x2)/2?MAIN.x1-HW:MAIN.x2+HW;
  f.vx=f.hitstun>0?-f.vx*.4:0;
 }
 f.y+=f.vy;
 let land=null;
 if(f.vy>=0&&py<=MAIN.y1+.01&&f.y>=MAIN.y1&&f.x+HW*.4>MAIN.x1&&f.x-HW*.4<MAIN.x2)land={y:MAIN.y1,p:MAIN};
 else if(f.vy<0&&py-HH>=MAIN.y2&&f.y-HH<MAIN.y2&&f.x+HW>MAIN.x1&&f.x-HW<MAIN.x2){f.y=MAIN.y2+HH;f.vy=0;}
 if(!land&&f.dropT<=0&&f.vy>=0)for(const s of SOFT)if(py<=s.y+.01&&f.y>=s.y&&onPlat(f,s)){land={y:s.y,p:s};break;}
 if(land){
  if(f.hitstun>0&&landV>9){f.y=land.y;f.vy=-landV*.45;f.vx*=.8;dust(f.x,f.y,8,1.5);SFX.land();return;}
  f.y=land.y;f.vy=0;f.onGround=true;f.plat=land.p;
  if(!was){
   f.jumps=f.ch.jumps;f.airDodgeUsed=false;f.recUsed=false;f.wall=0;
   if(landV>5){dust(f.x,f.y,landV>12?12:5);SFX.land();}
   if(f.atk&&f.atk.k.includes('A')){
    if(f.atk.k==='dAH'){f.lag=12;dust(f.x,f.y,16,2.2);shake=Math.max(shake,6);}else f.lag=5;
    f.atk=null;
   }
   if(f.airDodge&&f.dodge>0){f.dodge=0;f.lag=4;}
   if(f.hitstun>0)f.hitstun=Math.min(f.hitstun,6);
  }
 }
}
function checkWall(f,c){
 f.wall=0;
 if(f.onGround||f.vy<-1)return;
 const inY=f.y>MAIN.y1+24&&f.y-f.hh<MAIN.y2;
 if(inY&&c.right&&f.x<MAIN.x1&&f.x+f.hw>=MAIN.x1-3)f.wall=1;
 else if(inY&&c.left&&f.x>MAIN.x2&&f.x-f.hw<=MAIN.x2+3)f.wall=-1;
 if(f.wall){f.recUsed=false;f.airDodgeUsed=false;f.facing=-f.wall;if(f.t%6===0)dust(f.x+f.wall*f.hw,f.y-20,1,.3);}
}
function hitbox(f){
 const A=f.atk;if(!A)return null;const a=A.d;
 if(A.fr<a.su||A.fr>=a.su+a.act)return null;
 const [hx,hy,hw,hh]=a.hb;
 return{x:f.facing>0?f.x+hx:f.x-hx-hw,y:f.y+hy,w:hw,h:hh};
}
function hurtOverlap(tg,b){return b.x<tg.x+tg.hw&&b.x+b.w>tg.x-tg.hw&&b.y<tg.y&&b.y+b.h>tg.y-tg.hh;}

function applyHit(att,tgt,a,mult,dirOverride,hx,hy){
 if(tgt.inv>0||tgt.dead)return;
 const dmg=a.dmg*mult;
 tgt.lastHitBy=att;tgt.lastHitT=frameN;tgt.lastMove=a.k;
 if(tgt.ch.armor&&tgt.atk&&tgt.atk.d.heavy&&tgt.atk.fr<tgt.atk.d.su&&a.k!=='bomb'){
  tgt.pct=Math.min(999,tgt.pct+dmg*.8);att.dmgDone+=dmg*.8;tgt.armorFlash=8;freeze=Math.max(freeze,4);
  sparks(hx,hy,'#ffb347',8,5);SFX.armor();netEv({k:'a',x:hx|0,y:hy|0});return;
 }
 tgt.pct=Math.min(999,tgt.pct+dmg);att.dmgDone+=dmg;
 let spd=(a.kb+tgt.pct*a.gr*1.35)*(1+(mult-1)*.7)/Math.sqrt(tgt.ch.weight);
 let dir=dirOverride||att.facing;if(a.both&&!dirOverride)dir=tgt.x>=att.x?1:-1;
 if(a.pull){
  tgt.vx=(att.x-tgt.x)*.09;tgt.vx=clamp(tgt.vx,-9,9);tgt.vy=-4;tgt.hitstun=24;spd=6;
 }else{
  let ang=a.ang;if(ang<0&&tgt.onGround)ang=50;
  const r=ang*Math.PI/180;
  tgt.vx=Math.cos(r)*spd*dir;tgt.vy=-Math.sin(r)*spd;
  tgt.hitstun=Math.floor(8+spd*1.55);
 }
 if(tgt.vy<0)tgt.onGround=false;
 if(tgt.hitstun>0&&tgt.combo>0){tgt.combo++;tgt.comboDmg+=dmg;}else{tgt.combo=1;tgt.comboDmg=dmg;}
 att.bestCombo=Math.max(att.bestCombo,tgt.combo);
 if(att.human&&!att.remote){if(tgt.combo>=3)unlockAch('combo3');if(tgt.combo>=5)unlockAch('combo5');}
 tgt.atk=null;tgt.dodge=0;tgt.lag=0;tgt.wall=0;tgt.facing=-dir;tgt.flash=6;
 tgt.jumps=Math.max(tgt.jumps,1);tgt.recUsed=false;tgt.airDodgeUsed=false;
 freeze=Math.max(freeze,Math.min(16,Math.floor(4+dmg*.45+(spd>14?4:0))));
 shake=Math.max(shake,Math.min(22,spd*.75));
 const tx=tgt.x,ty=tgt.y-tgt.hh-14;
 fxHit(hx,hy,spd,att.col,dmg,tx,ty,tgt.combo);
 netEv({k:'h',x:hx|0,y:hy|0,s:Math.round(spd),c:att.i,d:Math.round(dmg),tx:tx|0,ty:ty|0,n:tgt.combo});
}
function checkHits(){
 for(const f of fighters){
  if(f.dead)continue;
  const b=hitbox(f);if(!b)continue;
  for(const tg of fighters){
   if(!foe(f,tg)||tg.dead||tg.inv>0||f.atk.hit.has(tg))continue;
   if(hurtOverlap(tg,b)){
    f.atk.hit.add(tg);
    const mult=1+(f.atk.chg||0)/45*.55;
    applyHit(f,tg,f.atk.d,mult,0,(Math.max(b.x,tg.x-tg.hw)+Math.min(b.x+b.w,tg.x+tg.hw))/2,(Math.max(b.y,tg.y-tg.hh)+Math.min(b.y+b.h,tg.y))/2);
    if(!f.atk)break;
   }
  }
 }
}
function inMain(x,y){return x>MAIN.x1&&x<MAIN.x2&&y>MAIN.y1&&y<MAIN.y2;}
function explode(x,y,owner){
 fxBoom(x,y);netEv({k:'x',x:x|0,y:y|0});
 for(const f of fighters){
  if(f.dead||f.inv>0||(owner&&owner!==f&&!foe(owner,f)))continue;
  const cy=f.y-f.hh/2;
  if(Math.hypot(f.x-x,cy-y)<95+f.hw)applyHit(owner,f,BOMB,1,Math.sign(f.x-x)||1,(f.x+x)/2,(cy+y)/2);
 }
}
function stepProjs(){
 for(let i=projs.length-1;i>=0;i--){
  const p=projs[i];let gone=false;
  if(p.type==='shur'){
   p.x+=p.vx;p.life--;p.rot+=.5;
   if(p.life<=0||inMain(p.x,p.y))gone=true;
   if(!gone)for(const tg of fighters){
    if(tg===p.owner||(p.owner&&!foe(p.owner,tg))||tg.dead||tg.inv>0)continue;
    if(Math.abs(tg.x-p.x)<tg.hw+8&&p.y>tg.y-tg.hh&&p.y<tg.y){applyHit(p.owner,tg,SHUR,1,Math.sign(p.vx),p.x,p.y);freeze=3;gone=true;break;}
   }
   if(gone){sparks(p.x,p.y,'#cfd6e6',5,4);projs.splice(i,1);}
  }else{
   const py=p.y;p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vx*.06;p.life--;if(p.arm>0)p.arm--;
   if(p.vy>0&&py<=MAIN.y1-6&&p.y>=MAIN.y1-6&&p.x>MAIN.x1&&p.x<MAIN.x2){p.y=MAIN.y1-6;p.vy*=-.45;p.vx*=.7;}
   for(const s of SOFT)if(p.vy>0&&py<=s.y-6&&p.y>=s.y-6&&p.x>s.x1&&p.x<s.x2){p.y=s.y-6;p.vy*=-.45;p.vx*=.7;}
   if(inMain(p.x,p.y)){p.vx*=-.5;p.x+=p.vx*2;}
   let boom=p.life<=0;
   if(!boom)for(const tg of fighters){
    if(tg.dead||tg.inv>0||(tg===p.owner&&p.arm>0)||(p.owner&&tg!==p.owner&&!foe(p.owner,tg)))continue;
    if(Math.abs(tg.x-p.x)<tg.hw+8&&p.y>tg.y-tg.hh-6&&p.y<tg.y+4){boom=true;break;}
   }
   if(boom){projs.splice(i,1);explode(p.x,p.y,p.owner);}
   else if(p.y>BY)projs.splice(i,1);
  }
 }
}
function stepItems(){
 if(match.items&&state==='fight'&&match.type!=='training'&&--itemT<=0){
  itemT=700+Math.random()*600;
  items.push({x:rand(MAIN.x1+60,MAIN.x2-60),y:-950,vy:0,life:1300});
 }
 for(let i=items.length-1;i>=0;i--){
  const it=items[i],py=it.y;it.vy=Math.min(it.vy+.3,8);it.y+=it.vy;it.life--;
  if(py<=MAIN.y1&&it.y>=MAIN.y1&&it.x>MAIN.x1&&it.x<MAIN.x2){it.y=MAIN.y1;it.vy=0;}
  for(const s of SOFT)if(py<=s.y&&it.y>=s.y&&it.x>s.x1&&it.x<s.x2){it.y=s.y;it.vy=0;it.x+=s.dx;}
  let taken=false;
  for(const f of fighters){
   if(f.dead||f.item||f.hitstun>0)continue;
   if(Math.abs(f.x-it.x)<f.hw+14&&it.y>f.y-f.hh-10&&it.y<f.y+10){f.item='bomb';taken=true;SFX.pick();ring(it.x,it.y-10,'#ffd166',20);break;}
  }
  if(taken||it.life<=0||it.y>BY)items.splice(i,1);
 }
}
function stepStage(){
 for(const s of SOFT){
  if(!s.move)continue;
  const off=Math.sin(frameN*s.move.sp)*s.move.ax,nx=s.bx1+off;
  s.dx=nx-s.x1;s.x1=nx;s.x2=s.bx2+off;
  if(fighters)for(const f of fighters)if(!f.dead&&f.onGround&&f.plat===s)f.x+=s.dx;
 }
}
function checkKO(f){
 if(f.dead)return;
 if(!(f.x<-BX||f.x>BX||f.y>BY||f.y<BT))return;
 f.dead=true;f.deadT=80;f.falls++;f.atk=null;f.hitstun=0;f.item=null;f.combo=0;
 if(match.type!=='training')f.stocks--;
 const killer=f.lastHitBy&&f.lastHitBy!==f&&frameN-f.lastHitT<420?f.lastHitBy:null;
 if(killer){
  killer.kos++;
  if(killer.human&&!killer.remote){if(f.lastMove==='dAL'||f.lastMove==='dAH')unlockAch('meteor');if(f.lastMove==='bomb')unlockAch('bomb');}
 }
 const ex=clamp(f.x,-BX,BX),ey=clamp(f.y-36,BT,BY);
 fxKO(ex,ey,f.col);freeze=Math.max(freeze,10);
 netEv({k:'k',x:ex|0,y:ey|0,c:f.i});
 if(match.type==='survival'){
  if(f.ai){match.surv.kos++;const h=fighters.find(g=>g.human);if(h){h.pct=Math.max(0,h.pct-25);wtext(h.x,h.y-h.hh-40,'-25%','#7dffa8',24);}if(match.surv.kos>=10)unlockAch('surv10');}
  else if(f.stocks<=0){state='end';endT=110;}
  return;
 }
 const sides=new Set(fighters.filter(g=>g.stocks>0).map(sideOf));
 if(match.rules.mode!=='time'||sudden){if(sides.size<=1&&state==='fight'){state='end';endT=110;}}
}
function respawn(f){
 if(match.type==='survival'&&f.ai){
  const pool=CHARS.filter(c=>c.id!=='oni');
  const nc=pool[Math.floor(Math.random()*pool.length)];
  const lv=Math.min(3,1+Math.floor(match.surv.kos/3));
  const nf=mkF(f.i,{type:'cpu',ch:nc.idx,pal:Math.floor(Math.random()*3),lvl:lv});
  nf.stocks=99;Object.assign(f,nf);
 }
 Object.assign(f,{dead:false,x:(match.teams?f.team:f.i%2)?120:-120,y:-520,vx:0,vy:0,pct:0,inv:120,hitstun:0,atk:null,lag:0,dodge:0,jumps:f.ch.jumps,recUsed:false,airDodgeUsed:false,onGround:false,plat:null,ammo:2,ammoT:0,lastHitBy:null});
 ring(f.x,f.y-36,f.col,50);
}
function sideScores(){const sc=new Map();for(const f of fighters){const s=sideOf(f);sc.set(s,(sc.get(s)||0)+f.kos-f.falls);}return sc;}
function timeUp(){
 const sc=sideScores(),best=Math.max(...sc.values()),top=[...sc.keys()].filter(s=>sc.get(s)===best);
 if(top.length===1){state='end';endT=110;wtext(cam.x,cam.y-60,t('timeUp'),'#ffd166',70);return;}
 sudden=true;wtext(cam.x,cam.y-60,t('suddenDeath'),'#ff4a3d',64);
 for(const f of fighters){if(top.includes(sideOf(f))){f.stocks=1;f.pct=150;f.dead=false;}else{f.stocks=0;f.dead=true;f.deadT=99999;}}
}

/* ---------- maç sonu ---------- */
function winSide(){
 if(match.rules.mode==='time'&&!sudden){const sc=sideScores(),b=Math.max(...sc.values()),top=[...sc.keys()].filter(s=>sc.get(s)===b);return top.length===1?top[0]:null;}
 const sides=new Set(fighters.filter(f=>f.stocks>0).map(sideOf));return sides.size===1?[...sides][0]:null;
}
function winnerOf(){const s=winSide();return s==null?null:sideRep(s);}
function finishMatch(){
 state='over';
 const w=winnerOf();
 const info={winner:w,type:match.type,winTeam:match.teams&&w?w.team:null};
 const locals=fighters.filter(f=>f.human&&!f.remote);
 if(w&&w.human&&!w.remote&&match.type!=='training'){
  const cpus=fighters.filter(f=>f.ai);
  if(cpus.length||match.type==='online'||locals.length<fighters.length){
   unlockAch('win1');
   const maxL=Math.max(-1,...cpus.map(f=>f.lvl));
   if(maxL>=2)unlockAch('hard');if(maxL>=3)unlockAch('master');
   if(cpus.length&&w.falls===0)unlockAch('perfect');
   const won=store.get('wonChars',[]);if(!won.includes(w.ch.id)){won.push(w.ch.id);store.set('wonChars',won);}
   if(CHARS.filter(c=>c.id!=='oni').every(c=>won.includes(c.id)))unlockAch('allchars');
  }
  if(match.type==='online')unlockAch('online');
 }
 if(match.type==='survival'){const b=store.get('survBest',0);info.kos=match.surv.kos;info.newBest=match.surv.kos>b;if(info.newBest)store.set('survBest',match.surv.kos);info.best=Math.max(b,match.surv.kos);}
 if(match.type==='arcade'){
  const me=fighters.find(f=>f.human);
  info.arcWin=!!(w&&w===me);
  if(info.arcWin){match.arc.i++;if(match.arc.i>=match.arc.list.length){info.arcClear=true;unlockAch('arcade');if(!isUnlocked('oni')){unlock('oni');info.unlocked=CHARS.find(c=>c.id==='oni');}}}
 }
 if(match.type==='path')pathResult(w,info);
 if(!match.demo)musicStart('menu');
 netEv({k:'over'});
 if(typeof showResults==='function')showResults(info);
}

/* ---------- XP ---------- */
const RANKS=[[0,['Çırak','Apprentice']],[300,['Genin','Genin']],[1000,['Chunin','Chunin']],[2500,['Jonin','Jonin']],[5000,['Gölge Usta','Shadow Master']]];
function getXP(){return store.get('xp',0);}
function addXP(n,bought){store.set('xp',getXP()+n);if(!bought)store.set('xpTotal',store.get('xpTotal',0)+n);} // satın alınan XP rütbeyi etkilemez
function rankOf(total){let r=RANKS[0];for(const x of RANKS)if(total>=x[0])r=x;return tn(r[1]);}
function buyChar(id){const c=CHARS.find(x=>x.id===id);if(!c||!c.cost||isUnlocked(id)||getXP()<c.cost)return false;store.set('xp',getXP()-c.cost);unlock(id);unlockAch('dojo');return true;}
const PATH_MUL=[.6,1,1.6,2.4];
function pathResult(w,info){
 const me=fighters.find(f=>f.slot.type==='p1'),opp=fighters.find(f=>f!==me),P=match.path,m=PATH_MUL[opp.lvl]*(match.boss?2:1);
 const win=!!(w&&w===me),rows=[];
 if(me.kos)rows.push([t('xpKO')+' ×'+me.kos,Math.round(me.kos*20*m)]);
 if(win){rows.push([t('xpWin'),Math.round(60*m)]);
  if(me.falls===0)rows.push([t('xpPerfect'),Math.round(40*m)]);
  if(P.streak>0)rows.push([t('xpStreak')+' ('+P.streak+')',Math.min(P.streak,10)*10]);}
 if(me.bestCombo>=4)rows.push([t('xpCombo'),me.bestCombo*5]);
 const xp=rows.reduce((a,r)=>a+r[1],0);
 addXP(xp);P.xpRun+=xp;
 if(win){P.streak++;P.fight++;if(P.streak>=5)unlockAch('path5');if(P.streak>store.get('pathBest',0))store.set('pathBest',P.streak);}
 Object.assign(info,{pathWin:win,xpRows:rows,xp,xpRun:P.xpRun,streak:P.streak,bal:getXP(),boss:!!match.boss});
}

/* ---------- başarımlar / kilitler ---------- */
function isUnlocked(id){return store.get('unlocks',[]).includes(id);}
function unlock(id){const u=store.get('unlocks',[]);if(!u.includes(id)){u.push(id);store.set('unlocks',u);}}
function unlockAch(id){
 const got=store.get('ach',[]);if(got.includes(id))return;
 got.push(id);store.set('ach',got);
 const a=ACH.find(x=>x.id===id);if(a&&typeof toastAch==='function')toastAch(a);
 if(NATIVE)NATIVE.steamAch(id);
}

/* ---------- ana adım ---------- */
function updCam(){
 let x1=MAIN.x1-70,x2=MAIN.x2+70,y1=-400,y2=170;
 if(fighters)for(const f of fighters){if(f.dead)continue;x1=Math.min(x1,f.x-200);x2=Math.max(x2,f.x+200);y1=Math.min(y1,f.y-f.hh-170);y2=Math.max(y2,f.y+130);}
 x1=Math.max(x1,-BX-80);x2=Math.min(x2,BX+80);y1=Math.max(y1,BT-60);y2=Math.min(y2,BY+60);
 const z=clamp(Math.min(W/(x2-x1),(H-110)/(y2-y1)),.28,1.25);
 cam.x=lerp(cam.x,(x1+x2)/2,.08);cam.y=lerp(cam.y,(y1+y2)/2+30/z,.08);cam.z=lerp(cam.z,z,.06);
}
function stepFx(){
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.95;if(--p.life<=0)parts.splice(i,1);}
 for(let i=texts.length-1;i>=0;i--){const x=texts[i];x.y-=.8;if(--x.life<=0)texts.splice(i,1);}
 for(let i=kofx.length-1;i>=0;i--)if(--kofx[i].life<=0)kofx.splice(i,1);
 shake*=.88;if(shake<.3)shake=0;
}
function simTick(){
 if(state==='countdown'){
  const prev=Math.ceil(cd/60);cd--;const now=Math.ceil(cd/60);
  if(now!==prev&&now>0)SFX.tick();
  if(cd<=0){state='fight';SFX.go();wtext(cam.x,cam.y-40,t('fight'),'#ff4a3d',80);}
 }
 if(state==='fight'&&match.rules.mode==='time'&&!sudden&&match.type!=='training'){if(--timeLeft<=0){timeLeft=0;timeUp();}}
 if(freeze>0){freeze--;stepFx();updCam();return;}
 stepStage();
 for(const f of fighters)if(f.ai)aiThink(f);
 for(const f of fighters)stepFighter(f);
 checkHits();stepProjs();stepItems();
 for(const f of fighters)checkKO(f);
 stepFx();updCam();
 if(state==='end'&&--endT<=0)finishMatch();
}

/* ---- ai.js ---- */
/* ===================== YAPAY ZEKÂ ===================== */
const AIL=[
 {react:22,acc:.55,dodge:.05,edge:0,combo:.1,space:70,throw:.05,kill:.2},
 {react:12,acc:.78,dodge:.18,edge:.3,combo:.35,space:52,throw:.08,kill:.4},
 {react:6,acc:.92,dodge:.36,edge:.6,combo:.7,space:42,throw:.1,kill:.65},
 {react:3,acc:1,dodge:.55,edge:.85,combo:.92,space:36,throw:.12,kill:.85}
];
function aiTarget(f){
 let best=null,bd=1e9;
 for(const o of fighters){if(!foe(f,o)||o.dead)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<bd){bd=d;best=o;}}
 return best;
}
function aiRecover(f,h,press){
 let toward=f.x<0?'right':'left';
 if(f.x>MAIN.x1-f.hw-4&&f.x<MAIN.x2+f.hw+4&&f.y>MAIN.y2-10)toward=f.x<0?'left':'right';
 h[toward]=true;
 const edgeX=f.x<0?MAIN.x1:MAIN.x2,hd=Math.abs(f.x-edgeX);
 if(f.wall){if(f.t%8===0)press('jump');return;}
 if(f.vy>-2){
  if(f.jumps>0&&(f.y>-30||hd>260)){press('jump');return;}
  if(!f.recUsed&&f.y>-20){
   if(hd>200&&f.y<MAIN.y1+140){press('heavy');return;}
   h.left=h.right=false;h.up=true;press('heavy');return;
  }
  if(!f.airDodgeUsed&&f.dodgeCD<=0&&f.y>30){h.up=true;press('dodge');}
 }
}
function aiThink(f){
 const h=f.aiHeld={};
 if(f.dead||state!=='fight')return;
 const press=a=>{f.buf[a]=3;};
 const off=f.x<MAIN.x1-4||f.x>MAIN.x2+4||(f.y>30&&!f.onGround);
 if(off){if(f.hitstun<=0&&!f.atk)aiRecover(f,h,press);else h[f.x<0?'right':'left']=true;return;}
 if(f.dummy&&dummyMode!==3){
  if(dummyMode===1&&f.onGround&&f.t%45===0)press('jump');
  if(dummyMode===2){const o=aiTarget(f);if(o&&o.atk&&Math.abs(o.x-f.x)<150&&f.dodgeCD<=0)press('dodge');}
  return;
 }
 const L=AIL[clamp(f.dummy?1:f.lvl,0,3)];
 const o=aiTarget(f);
 if(!o){if(Math.abs(f.x)>60)h[f.x>0?'left':'right']=true;return;}
 const dx=o.x-f.x,dy=o.y-f.y,adx=Math.abs(dx),ady=Math.abs(dy),dir=dx>0?1:-1;
 const oOff=o.x<MAIN.x1-10||o.x>MAIN.x2+10||o.y>40;
 const reach=50+50*f.moves.sL.reach;

 // hedef nokta
 let wantX=oOff?clamp(o.x,MAIN.x1+30,MAIN.x2-30):o.x-dir*reach*.55;
 if(!f.item){for(const it of items){if(Math.abs(it.x-f.x)<320&&it.y>f.y-160&&it.y<f.y+60){wantX=it.x;break;}}}
 // mermiden kaç
 for(const p of projs){
  if(p.owner===f)continue;
  const ddx=f.x-p.x;
  if(Math.sign(ddx)===Math.sign(p.vx)&&Math.abs(ddx)<150&&Math.abs(p.y-(f.y-f.hh/2))<60&&Math.random()<L.dodge*.6){
   if(f.onGround)press('jump');else if(f.dodgeCD<=0)press('dodge');
  }
 }
 const mdx=wantX-f.x;
 if(Math.abs(mdx)>L.space*.6)h[mdx>0?'right':'left']=true;
 if(f.onGround&&f.plat===MAIN&&((f.x<MAIN.x1+25&&h.left)||(f.x>MAIN.x2-25&&h.right)))h.left=h.right=false;
 if(f.onGround&&f.plat&&f.plat.soft&&dy>70&&adx<240&&!h.left&&!h.right)h.down=true;
 if(!f.onGround&&dy>60&&f.vy>0&&f.x>MAIN.x1+20&&f.x<MAIN.x2-20&&!f.atk)h.down=true;

 if(--f.aiT>0)return;
 f.aiT=L.react+((Math.random()*L.react)|0);
 if(Math.random()>L.acc+.05)return;

 // tehdit: kaçın
 if(o.atk&&o.atk.fr<o.atk.d.su+o.atk.d.act&&adx<o.moves.sL.reach*95&&ady<110&&f.dodgeCD<=0&&Math.random()<L.dodge){
  h.left=h.right=false;if(f.onGround&&Math.random()<.5)h[dx>0?'left':'right']=true;
  press('dodge');return;
 }
 const oVul=(o.atk&&o.atk.fr>=o.atk.d.su+o.atk.d.act)||o.lag>0;
 const killPct=105*Math.sqrt(o.ch.weight);

 // kenar savunması
 if(oOff&&Math.random()<L.edge){
  const nearEdge=Math.abs(f.x-(o.x<0?MAIN.x1:MAIN.x2))<100;
  if(f.onGround&&f.plat===MAIN&&nearEdge){
   if(adx<120&&dy>-30&&dy<110){f.facing=dir;h.left=h.right=false;h.down=true;press(Math.random()<.5?'heavy':'light');return;}
   if(adx<300&&f.ammo>0&&ady<70){f.facing=dir;press('throw');return;}
   if(f.jumps>0&&adx<240&&L.edge>.5&&o.y>f.y-60&&Math.random()<.45){press('jump');return;}
  }
  if(!f.onGround&&adx<105&&ady<95&&f.jumps>0){
   h.left=h.right=false;if(dy>20)h.down=true;else h[dx>0?'right':'left']=true;
   press('light');return;
  }
 }
 // kombo takibi
 if(o.hitstun>0&&Math.random()<L.combo){
  const px=o.x+o.vx*8,py=o.y+o.vy*8,pdx=px-f.x,pdy=py-f.y;
  h.left=h.right=false;if(Math.abs(pdx)>30)h[pdx>0?'right':'left']=true;
  if(pdy<-70&&(f.onGround||f.jumps>0)&&Math.abs(pdx)<220){press('jump');return;}
  if(Math.abs(pdx)<reach&&Math.abs(pdy)<90){
   f.facing=pdx>0?1:-1;
   if(!f.onGround){if(pdy<-30){h.left=h.right=false;}press('light');}
   else{if(pdy<-40){h.left=h.right=false;press(o.pct>killPct?'heavy':'light');}else press('light');}
   return;
  }
 }
 // menzilde: saldır
 if(adx<reach+10&&ady<75){
  f.facing=dir;h.left=h.right=false;
  const heavy=(o.pct>killPct&&Math.random()<L.kill)||(oVul&&Math.random()<.65)||Math.random()<.14;
  if(!f.onGround){
   if(dy>30)h.down=true;else if(dy>-30)h[dir>0?'right':'left']=true;
   const overStage=f.x>MAIN.x1&&f.x<MAIN.x2;
   press(heavy&&overStage&&!h.down?'heavy':'light');
  }else{
   const r=Math.random(),nreach=50+50*f.moves.nL.reach;
   if(adx>nreach)h[dir>0?'right':'left']=true;
   else if(dy<-40){}else if(r<.5)h[dir>0?'right':'left']=true;else if(r>.78)h.down=true;
   press(heavy?'heavy':'light');
  }
  return;
 }
 if(adx<130&&dy<-50&&dy>-260&&!f.onGround){h.left=h.right=false;press('light');return;}
 if(adx<70&&dy>40&&!f.onGround){h.left=h.right=false;h.down=true;press('light');return;}
 if(dy<-90&&adx<260&&(f.onGround||f.jumps>0)&&Math.random()<.7){press('jump');return;}
 if(f.item==='bomb'&&adx<380&&adx>80){f.facing=dir;h.left=h.right=false;if(dy<-60)h.up=true;press('throw');return;}
 if(adx>230&&f.ammo>0&&ady<50&&Math.random()<L.throw*4){f.facing=dir;press('throw');return;}
 if(adx>160&&adx<320&&f.onGround&&f.dodgeCD<=0&&Math.random()<L.acc*.12){h.left=h.right=false;h[dir>0?'right':'left']=true;press('dodge');return;}
 if(adx<260&&f.onGround&&Math.random()<.12)press('jump');
}

/* ---- render.js ---- */
/* ===================== ÇİZİM ===================== */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';}
addEventListener('resize',resize);resize();
const FONT="Kanit,'Segoe UI',system-ui,sans-serif",TFONT="Shojumaru,Kanit,serif";

/* --- arka plan --- */
function mkRidge(n,amp,seed){const pts=[];let s=seed;for(let i=0;i<=n;i++){s=(s*9301+49297)%233280;pts.push(-amp*(.4+.6*Math.abs(Math.sin(i*.9+seed))*(s/233280)));}return pts;}
const R1=mkRidge(24,260,3),R2=mkRidge(30,180,11);
const stars=Array.from({length:120},()=>({x:Math.random(),y:Math.random()*.65,s:Math.random()*1.6+.3,t:Math.random()*6}));
const amb=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),v:rand(.0006,.0016),w:rand(0,6),s:rand(3,6)}));
const bamboo=Array.from({length:22},(_,i)=>({x:i/22+Math.random()*.03,w:rand(8,16),d:Math.random()}));
function stepAmbient(){
 const k=ST.th.part;
 for(const p of amb){
  if(k==='ember'){p.y-=p.v*1.2;p.x+=Math.sin(p.w+frameN*.03)*.0008;if(p.y<-.05){p.y=1.05;p.x=Math.random();}}
  else{p.y+=p.v*(k==='snow'?.9:1);p.x+=Math.sin(p.w+frameN*.02)*.0006+(k==='snow'?.0001:.0004);if(p.y>1.05){p.y=-.05;p.x=Math.random();}if(p.x>1.05)p.x=-.05;}
 }
}
function ridge(pts,base,col,par,wid){
 const span=W*wid,off=(-cam.x*par)%span-W*(wid-1)/2,step=span/(pts.length-1);
 ctx.fillStyle=col;
 for(const o of[off-span,off,off+span]){ctx.beginPath();ctx.moveTo(o,H);for(let i=0;i<pts.length;i++)ctx.lineTo(o+i*step,base+pts[i]);ctx.lineTo(o+span,H);ctx.fill();}
 ctx.fillRect(0,base,W,H);
}
function drawBg(){
 const th=ST.th,g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,th.sky[0]);g.addColorStop(.55,th.sky[1]);g.addColorStop(1,th.sky[2]);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(th.stars)for(const s of stars){ctx.globalAlpha=.4+.6*Math.abs(Math.sin(s.t+frameN*.02));ctx.fillStyle='#fff';ctx.fillRect(s.x*W,s.y*H,s.s,s.s);}
 ctx.globalAlpha=1;
 const mx=W*.74-cam.x*.03,my=H*th.orbY-cam.y*.02,mr=Math.min(W,H)*.12;
 const mg=ctx.createRadialGradient(mx,my,mr*.8,mx,my,mr*3.2);mg.addColorStop(0,th.glow);mg.addColorStop(1,'rgba(0,0,0,0)');
 ctx.fillStyle=mg;ctx.fillRect(0,0,W,H);
 ctx.fillStyle=th.orb;ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fill();
 if(ST.id==='tapinak'){ctx.fillStyle='rgba(230,190,170,.35)';ctx.beginPath();ctx.arc(mx-mr*.3,my-mr*.2,mr*.18,0,7);ctx.arc(mx+mr*.35,my+mr*.25,mr*.12,0,7);ctx.fill();}
 ridge(R1,H*.78-cam.y*.05,th.r1,.06,1.3);
 silhouette(th);
 ridge(R2,H*.9-cam.y*.09,th.r2,.11,1.15);
 if(ST.id==='volkan'){const lg=ctx.createLinearGradient(0,H*.75,0,H);lg.addColorStop(0,'rgba(255,90,20,0)');lg.addColorStop(1,'rgba(255,90,20,.45)');ctx.fillStyle=lg;ctx.fillRect(0,H*.75,W,H*.25);}
 for(const p of amb){
  const x=p.x*W,y=p.y*H;ctx.fillStyle=th.pc;
  if(th.part==='snow'){ctx.beginPath();ctx.arc(x,y,p.s*.45,0,7);ctx.fill();}
  else if(th.part==='ember'){ctx.globalAlpha=.5+.5*Math.sin(p.w+frameN*.1);ctx.fillRect(x,y,p.s*.5,p.s*.5);ctx.globalAlpha=1;}
  else{ctx.save();ctx.translate(x,y);ctx.rotate(p.w+frameN*.03);ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*(th.part==='leaf'?.35:.55),0,0,7);ctx.fill();ctx.restore();}
 }
}
function silhouette(th){
 const base=H*.78-cam.y*.05;ctx.fillStyle=th.r1;
 if(th.silh==='pagoda'){
  const px=W*.22-cam.x*.06,py=base-150;ctx.fillStyle='#24142f';
  for(let i=0;i<4;i++){const w=110-i*22,y=py-i*42;ctx.fillRect(px-w*.32,y-30,w*.64,32);ctx.beginPath();ctx.moveTo(px-w/2-14,y-26);ctx.quadraticCurveTo(px,y-56,px+w/2+14,y-26);ctx.lineTo(px+w/2,y-20);ctx.lineTo(px-w/2,y-20);ctx.fill();}
  ctx.fillRect(px-2,py-200,4,40);
 }else if(th.silh==='bamboo'){
  for(const b of bamboo){const x=((b.x*W*1.3-cam.x*(.05+b.d*.08))%(W*1.3)+W*1.3)%(W*1.3)-W*.15;ctx.fillStyle=b.d>.5?'#2f6a4a':'#43865f';ctx.fillRect(x,0,b.w,H);ctx.fillStyle='rgba(0,0,0,.18)';for(let y=40;y<H;y+=90)ctx.fillRect(x,y+b.d*40,b.w,4);}
 }else if(th.silh==='torii'){
  const px=W*.25-cam.x*.06,py=base-40;ctx.fillStyle='#8a2a2a';
  ctx.fillRect(px-70,py-120,12,120);ctx.fillRect(px+58,py-120,12,120);ctx.fillRect(px-90,py-128,180,12);ctx.fillRect(px-75,py-100,150,8);
 }else if(th.silh==='castle'){
  const px=W*.2-cam.x*.06,py=base-60;ctx.fillStyle='#1a0504';
  ctx.fillRect(px-80,py-90,160,90);ctx.fillRect(px-50,py-150,100,60);ctx.fillRect(px-25,py-200,50,50);
  ctx.beginPath();ctx.moveTo(px-100,py-90);ctx.lineTo(px,py-120);ctx.lineTo(px+100,py-90);ctx.moveTo(px-65,py-150);ctx.lineTo(px,py-175);ctx.lineTo(px+65,py-150);ctx.fill();
  ctx.fillStyle='rgba(255,140,50,.7)';for(let i=0;i<4;i++)ctx.fillRect(px-60+i*36,py-60,10,14);
 }
}

/* --- arena --- */
function drawStage(){
 const th=ST.th;
 ctx.fillStyle=th.rockB;
 ctx.beginPath();ctx.moveTo(MAIN.x1,MAIN.y2-10);ctx.lineTo(MAIN.x2,MAIN.y2-10);ctx.lineTo(MAIN.x2-90,MAIN.y2+80);ctx.lineTo(120,MAIN.y2+150);ctx.lineTo(10,MAIN.y2+250);ctx.lineTo(-90,MAIN.y2+140);ctx.lineTo(MAIN.x1+70,MAIN.y2+90);ctx.fill();
 const rg=ctx.createLinearGradient(0,MAIN.y1,0,MAIN.y2);rg.addColorStop(0,th.rockA);rg.addColorStop(1,th.rockB);
 ctx.fillStyle=rg;ctx.fillRect(MAIN.x1,MAIN.y1+14,MAIN.x2-MAIN.x1,MAIN.y2-MAIN.y1-14);
 ctx.fillStyle='rgba(255,255,255,.06)';
 for(let r=0;r<6;r++)for(let i=0;i<9;i++){const x=MAIN.x1+((i*97+r*53)%(MAIN.x2-MAIN.x1-60))+10,y=MAIN.y1+34+r*40;if(y<MAIN.y2-20)ctx.fillRect(x,y,50+(i*13%30),18);}
 ctx.fillStyle=th.floorA;ctx.fillRect(MAIN.x1-14,MAIN.y1,MAIN.x2-MAIN.x1+28,16);
 ctx.fillStyle=th.floorB;ctx.fillRect(MAIN.x1-14,MAIN.y1,MAIN.x2-MAIN.x1+28,5);
 if(ST.ice){ctx.fillStyle='rgba(180,220,255,.5)';for(let x=MAIN.x1;x<MAIN.x2;x+=70)ctx.fillRect(x+10,MAIN.y1+5,30,3);
  ctx.fillStyle='#e9f3ff';for(let x=MAIN.x1-10;x<MAIN.x2;x+=34){ctx.beginPath();ctx.moveTo(x,MAIN.y1+16);ctx.lineTo(x+10,MAIN.y1+16);ctx.lineTo(x+5,MAIN.y1+30+((x*7)%12));ctx.fill();}}
 else{ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=2;ctx.beginPath();for(let x=MAIN.x1;x<MAIN.x2;x+=56){ctx.moveTo(x,MAIN.y1+5);ctx.lineTo(x,MAIN.y1+16);}ctx.stroke();}
 for(const lx of[MAIN.x1+55,MAIN.x2-55])drawDeco(th.deco,lx);
 for(const s of SOFT){
  const w=s.x2-s.x1;
  ctx.strokeStyle='rgba(200,170,140,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s.x1+12,s.y);ctx.lineTo(s.x1+12,s.y-900);ctx.moveTo(s.x2-12,s.y);ctx.lineTo(s.x2-12,s.y-900);ctx.stroke();
  ctx.fillStyle=th.plA;ctx.fillRect(s.x1,s.y,w,12);ctx.fillStyle=th.plB;ctx.fillRect(s.x1,s.y,w,4);
  ctx.fillStyle='#a12b2b';ctx.fillRect(s.x1-6,s.y-2,8,16);ctx.fillRect(s.x2-2,s.y-2,8,16);
  if(th.deco==='lantern'||th.deco==='torch'){
   const lx=(s.x1+s.x2)/2,sw=Math.sin(frameN*.03+s.bx1)*4;
   ctx.strokeStyle='#4a2a1c';ctx.beginPath();ctx.moveTo(lx,s.y+12);ctx.lineTo(lx+sw,s.y+30);ctx.stroke();
   ctx.fillStyle='rgba(255,110,80,.25)';ctx.beginPath();ctx.arc(lx+sw,s.y+44,26,0,7);ctx.fill();
   ctx.fillStyle='#e8553f';ctx.beginPath();ctx.ellipse(lx+sw,s.y+44,10,14,0,0,7);ctx.fill();
   ctx.fillStyle='#2a1410';ctx.fillRect(lx+sw-6,s.y+29,12,3);ctx.fillRect(lx+sw-6,s.y+57,12,3);
  }
 }
}
function drawDeco(k,lx){
 if(k==='lantern'){
  ctx.fillStyle='#5a5168';ctx.fillRect(lx-6,-46,12,46);ctx.fillRect(lx-16,-6,32,6);
  ctx.fillRect(lx-15,-70,30,24);ctx.beginPath();ctx.moveTo(lx-24,-70);ctx.lineTo(lx,-88);ctx.lineTo(lx+24,-70);ctx.fill();
  const fl=.75+Math.sin(frameN*.1+lx)*.15,lg=ctx.createRadialGradient(lx,-58,2,lx,-58,70);
  lg.addColorStop(0,'rgba(255,190,90,'+.45*fl+')');lg.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=lg;ctx.fillRect(lx-70,-128,140,140);
  ctx.fillStyle='rgba(255,200,110,'+fl+')';ctx.fillRect(lx-9,-66,18,16);
 }else if(k==='bamboo'){
  ctx.fillStyle='#5f9a3a';for(const o of[-14,0,12]){ctx.fillRect(lx+o-4,-150+Math.abs(o)*3,8,150-Math.abs(o)*3);}
  ctx.fillStyle='rgba(0,0,0,.2)';for(const o of[-14,0,12])for(let y=-130;y<0;y+=36)ctx.fillRect(lx+o-4,y,8,3);
 }else if(k==='pine'){
  ctx.fillStyle='#4b3524';ctx.fillRect(lx-5,-30,10,30);
  for(let i=0;i<3;i++){const w=44-i*10,y=-30-i*26;ctx.fillStyle='#2f5a4a';ctx.beginPath();ctx.moveTo(lx-w,y);ctx.lineTo(lx,y-40);ctx.lineTo(lx+w,y);ctx.fill();ctx.fillStyle='#f4f8ff';ctx.beginPath();ctx.moveTo(lx-w*.5,y-20);ctx.lineTo(lx,y-40);ctx.lineTo(lx+w*.5,y-20);ctx.fill();}
 }else if(k==='torch'){
  ctx.fillStyle='#3a3030';ctx.fillRect(lx-4,-60,8,60);ctx.fillRect(lx-10,-66,20,8);
  const fl=Math.sin(frameN*.3+lx)*3,lg=ctx.createRadialGradient(lx,-80,2,lx,-80,80);
  lg.addColorStop(0,'rgba(255,150,50,.5)');lg.addColorStop(1,'rgba(255,150,50,0)');ctx.fillStyle=lg;ctx.fillRect(lx-80,-160,160,160);
  ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.moveTo(lx-9,-66);ctx.quadraticCurveTo(lx+fl,-104,lx+9,-66);ctx.fill();
  ctx.fillStyle='#ffe066';ctx.beginPath();ctx.moveTo(lx-4,-66);ctx.quadraticCurveTo(lx+fl*.5,-88,lx+4,-66);ctx.fill();
 }
}

/* --- ninja --- */
function limb(g,x1,y1,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function drawWeapon(g,f,ang,hx,hy,active){
 const w=f.ch.w,ca=Math.cos(ang),sa=Math.sin(ang),P=(d)=>[hx+ca*d,hy+sa*d];
 if(w==='katana'){const a=P(8),b=P(50);limb(g,hx,hy,a[0],a[1],5,'#3a2a1a');limb(g,a[0],a[1],b[0],b[1],3.5,'#e9eef5');}
 else if(w==='daggers'){const a=P(6),b=P(28);limb(g,hx,hy,a[0],a[1],4,'#3a2a1a');limb(g,a[0],a[1],b[0],b[1],3,'#e9eef5');
  const c2=Math.cos(ang+2.4),s2=Math.sin(ang+2.4);limb(g,hx-4,hy+6,hx-4+c2*22,hy+6+s2*22,3,'#cfd6e6');}
 else if(w==='gauntlets'){g.fillStyle='#9aa3b5';g.beginPath();g.arc(hx,hy,8,0,7);g.fill();for(const o of[-.35,0,.35]){const c=Math.cos(ang+o),s=Math.sin(ang+o);limb(g,hx+c*6,hy+s*6,hx+c*18,hy+s*18,2.5,'#dfe5ef');}}
 else if(w==='chain'){
  const a=P(10);limb(g,hx,hy,a[0],a[1],4,'#5a3a1a');
  g.strokeStyle='#dfe5ef';g.lineWidth=3;g.beginPath();g.arc(a[0]+(-sa)*8,a[1]+ca*8,10,ang-2.2,ang+.2);g.stroke();
  if(active){const L=50+40*f.moves.sL.reach,e=P(L);g.setLineDash([4,4]);limb(g,hx,hy,e[0],e[1],2,'#b8c0cc');g.setLineDash([]);g.fillStyle='#7a828e';g.beginPath();g.arc(e[0],e[1],6,0,7);g.fill();}
 }
 else if(w==='staff'){const a=P(-42),b=P(72);limb(g,a[0],a[1],b[0],b[1],5,'#8b5a2b');g.fillStyle='#cfd6e6';g.beginPath();g.arc(a[0],a[1],3.5,0,7);g.arc(b[0],b[1],3.5,0,7);g.fill();}
 else if(w==='spear'){const a=P(-30),b=P(74),tp=P(92);limb(g,a[0],a[1],b[0],b[1],4,'#6b4a2a');g.fillStyle='#e9eef5';g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(b[0]-sa*6,b[1]+ca*6);g.lineTo(b[0]+sa*6,b[1]-ca*6);g.fill();g.fillStyle=f.col;g.beginPath();g.arc(b[0],b[1],4,0,7);g.fill();}
 else if(w==='club'){const b=P(62);g.fillStyle='#4a2f1c';g.beginPath();g.moveTo(hx-sa*3,hy+ca*3);g.lineTo(b[0]-sa*9,b[1]+ca*9);g.lineTo(b[0]+sa*9,b[1]-ca*9);g.lineTo(hx+sa*3,hy-ca*3);g.fill();g.fillStyle='#cfd6e6';for(let d=28;d<62;d+=11){const p=P(d);g.beginPath();g.arc(p[0]-sa*8,p[1]+ca*8,2.5,0,7);g.arc(p[0]+sa*8,p[1]-ca*8,2.5,0,7);g.fill();}}
}
function drawBackGear(g,f){
 const w=f.ch.w;
 if(w==='katana'){limb(g,-14,-62,12,-26,4,'#3a2a1a');limb(g,-14,-62,-20,-70,3,'#c9c3b8');}
 else if(w==='daggers'){limb(g,-8,-30,-16,-14,3,'#cfd6e6');limb(g,8,-30,14,-14,3,'#cfd6e6');}
 else if(w==='chain'){g.strokeStyle='#9aa3b5';g.lineWidth=2;g.beginPath();g.arc(-10,-30,7,0,7);g.stroke();}
 else if(w==='staff'){limb(g,-24,-82,18,-14,5,'#8b5a2b');}
 else if(w==='spear'){limb(g,-22,-14,16,-92,4,'#6b4a2a');g.fillStyle='#e9eef5';g.beginPath();g.moveTo(20,-104);g.lineTo(12,-88);g.lineTo(22,-86);g.fill();}
}
function drawNinja(g,f){
 if(f.dead)return;
 const ch=f.ch,sc=ch.scale;
 g.save();
 if(f.inv>0&&f.dodge<=0&&(f.t>>2)%2)g.globalAlpha=.45;
 if(f.dodge>0)g.globalAlpha=.4;
 const body=f.flash>0?'#ffffff':f.armorFlash>0?'#ffb347':f.body,t=f.t;
 g.translate(f.x,f.y);
 if(f.onGround){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,1,20*sc,5,0,0,7);g.fill();}
 g.scale(f.facing*sc,sc);
 const A=f.atk,run=f.onGround&&Math.abs(f.vx)>.8&&!A,air=!f.onGround;
 let lean=0,bob=0,lA=.15,lB=-.15,lk=0;
 if(run){const p=t*.38;lA=Math.sin(p)*.9;lB=-Math.sin(p)*.9;lean=.18;bob=Math.abs(Math.sin(p))*-3;}
 else if(air){lA=f.vy<0?-.7:-.3;lB=f.vy<0?.5:.35;lk=1;}
 else bob=Math.sin(t*.08)*1.2;
 if(f.hitstun>0)lean=-.35;if(f.wall)lean=-.1;
 let sw=null,slash=null;
 if(A&&A.d){
  const a=A.d,[s0,s1]=a.arc;let p;
  if(A.fr<a.su)p=0;else if(A.fr<a.su+a.act)p=(A.fr-a.su)/Math.max(1,a.act-1);else p=1;
  sw=lerp(s0,s1,p);
  const act=A.fr>=a.su&&A.fr<a.su+a.act;
  if(act)slash=a.thrust?{thrust:true,ang:s0}:{a0:s0,a1:sw};
  if(A.k[0]==='d'&&f.onGround)bob=10;
 }
 g.translate(0,bob);g.rotate(lean);
 const hipY=-30,shY=-54;
 const flow=Math.min(1,Math.abs(f.vx)/7+(air?.4:0)),tail=18+flow*20;
 g.strokeStyle=f.col;g.lineWidth=4;g.lineCap='round';
 for(const k of[0,1]){g.beginPath();g.moveTo(-8,-68);g.quadraticCurveTo(-8-tail*.5,-68+Math.sin(t*.25+k)*5+k*5,-8-tail,-64+Math.sin(t*.25+k+1)*7+k*8);g.stroke();}
 const holds=ch.w==='gauntlets'||ch.w==='club';
 if(!A&&!holds)drawBackGear(g,f);
 const leg=(a,k)=>{const kx=Math.sin(a)*13,ky=hipY+13,fx=kx+Math.sin(a+(k?.9:.25))*14,fy=ky+15;limb(g,0,hipY,kx,ky,8,body);limb(g,kx,ky,fx,fy-(k?4:0),7,body);};
 leg(lB,lk);
 g.fillStyle=body;g.beginPath();g.roundRect(-11,shY-4,22,30,8);g.fill();
 g.fillStyle=f.col;g.fillRect(-11,hipY-6,22,5);
 leg(lA,lk);
 g.fillStyle=body;g.beginPath();g.arc(1,-68,11,0,7);g.fill();
 if(ch.horns){g.fillStyle='#e8dcc0';g.beginPath();g.moveTo(-6,-76);g.lineTo(-12,-94);g.lineTo(-1,-78);g.moveTo(6,-77);g.lineTo(10,-96);g.lineTo(11,-74);g.fill();}
 g.fillStyle=f.col;g.fillRect(-10,-76,22,5);
 g.fillStyle=ch.skin;g.fillRect(2,-70,10,6);
 g.fillStyle=f.hitstun>0?'#c0392b':ch.horns?'#ffe066':'#14101c';g.fillRect(6,-69,3,f.hitstun>0?2:3);
 g.fillStyle=f.col;g.fillRect(-11,-58,22,4);
 const ang=(sw!=null?sw:(f.hitstun>0?-120:air?-20:holds?(ch.w==='club'?-115:30):35))*Math.PI/180;
 const hx=Math.cos(ang)*18,hy=shY+Math.sin(ang)*18;
 limb(g,0,shY,hx,hy,6,body);
 if(A||holds)drawWeapon(g,f,ang,hx,hy,!!slash);
 if(A&&A.chg>0){const b=[hx+Math.cos(ang)*40,hy+Math.sin(ang)*40];g.fillStyle='rgba(255,209,102,'+(.3+A.chg/60)+')';g.beginPath();g.arc(b[0],b[1],6+A.chg/5,0,7);g.fill();}
 if(slash){
  const R=66*(A.d.reach/sc);
  g.globalAlpha=.85;
  if(slash.thrust){const a=slash.ang*Math.PI/180;g.save();g.translate(0,shY);g.rotate(a);const gr=g.createLinearGradient(0,0,R*1.4,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.9)');g.fillStyle=gr;g.beginPath();g.moveTo(10,-14);g.lineTo(R*1.45,0);g.lineTo(10,14);g.fill();g.restore();}
  else{
   let a0=slash.a0*Math.PI/180,a1=slash.a1*Math.PI/180;
   if(Math.abs(a1-a0)>6.28)a0=a1-6.28;
   const cw=a1<a0;
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=7;g.beginPath();g.arc(0,shY,R,a0,a1,cw);g.stroke();
   g.strokeStyle=f.col;g.globalAlpha=.6;g.lineWidth=14;g.beginPath();g.arc(0,shY,R-8,a0,a1,cw);g.stroke();
  }
 }
 if(f.item==='bomb'){g.globalAlpha=1;g.fillStyle='#222';g.beginPath();g.arc(-14,-40,7,0,7);g.fill();g.fillStyle='#ffb347';g.fillRect(-15,-50,2,4);}
 g.restore();
}
function portraitF(ci,pal){const ch=CHARS[ci];return{ch,col:ch.pal[pal||0],body:ch.body,facing:1,t:frameN,onGround:true,vx:0,vy:0,atk:null,hitstun:0,dodge:0,inv:0,flash:0,armorFlash:0,wall:0,dead:false,x:0,y:0,item:null,moves:null};}
function drawPortrait(canvas,ci,pal,locked){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
 const f=portraitF(ci,pal);
 const s=h/118;g.save();g.translate(w/2,h*.94);g.scale(s,s);
 if(locked)g.filter='brightness(0)';
 drawNinja(g,f);g.restore();
}
function drawProj(p){
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
 if(p.type==='bomb'){ctx.fillStyle='#1d1d24';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.fillStyle='#ffb347';ctx.fillRect(-1.5,-14,3,6);if(frameN%6<3){ctx.fillStyle='#fff3a0';ctx.beginPath();ctx.arc(0,-15,3,0,7);ctx.fill();}}
 else{ctx.fillStyle='#cfd6e6';ctx.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/2;ctx.lineTo(Math.cos(a)*11,Math.sin(a)*11);ctx.lineTo(Math.cos(a+.78)*3.5,Math.sin(a+.78)*3.5);}ctx.fill();ctx.fillStyle='#333';ctx.beginPath();ctx.arc(0,0,2,0,7);ctx.fill();}
 ctx.restore();
}
function drawItem(it){
 if(it.life<120&&frameN%8<4)return;
 const y=it.y-10+Math.sin(frameN*.08+it.x)*2;
 ctx.fillStyle='rgba(255,209,102,.25)';ctx.beginPath();ctx.arc(it.x,y,18,0,7);ctx.fill();
 ctx.fillStyle='#1d1d24';ctx.beginPath();ctx.arc(it.x,y,9,0,7);ctx.fill();ctx.fillStyle='#ffb347';ctx.fillRect(it.x-1.5,y-14,3,6);
}

/* --- arayüz (HUD) --- */
function pctColor(p){const x=clamp(p/160,0,1);if(x<.4)return'rgb(255,'+Math.round(255-x*2.5*90)+','+Math.round(255-x*2.5*200)+')';const u=(x-.4)/.6;return'rgb('+Math.round(255-u*90)+','+Math.round(165-u*150)+','+Math.round(55-u*40)+')';}
function toScreen(x,y){return{x:(x-cam.x)*cam.z+W/2,y:(y-cam.y)*cam.z+H/2};}
function fLabel(f){return f.tag||(f.ai?(f.dummy?t('dummy'):'CPU'):f.remote?'P2':'P'+(f.pidx+1));}
function drawHud(){
 const n=fighters.length,cw=Math.min(230,(W-40)/n-10),tot=n*cw+(n-1)*14,sx=(W-tot)/2,y=H-92;
 fighters.forEach((f,i)=>{
  const x=sx+i*(cw+14);
  ctx.fillStyle='rgba(10,6,20,.8)';ctx.beginPath();ctx.roundRect(x,y,cw,78,12);ctx.fill();
  ctx.fillStyle=f.ui;ctx.fillRect(x,y+10,5,58);
  ctx.fillStyle='#d9cfe9';ctx.font='600 14px '+FONT;ctx.textAlign='left';
  ctx.fillText((fLabel(f)+' · '+f.name).slice(0,26),x+16,y+22);
  const sh=f.flash>0?rand(-3,3):0;
  ctx.fillStyle=f.dead?'#666':pctColor(f.pct);ctx.font='800 36px '+FONT;ctx.fillText(f.dead?'—':Math.floor(f.pct)+'%',x+16+sh,y+62+sh);
  if(f.stocks<20)for(let s=0;s<f.stocks;s++){ctx.fillStyle=f.ui;ctx.beginPath();ctx.arc(x+cw-18-s*16,y+38,5.5,0,7);ctx.fill();}
  else if(match.rules.mode==='time'&&!sudden){ctx.fillStyle='#ffd166';ctx.font='700 16px '+FONT;ctx.textAlign='right';ctx.fillText((f.kos-f.falls>=0?'+':'')+(f.kos-f.falls),x+cw-12,y+44);ctx.textAlign='left';}
  for(let a=0;a<2;a++){ctx.fillStyle=a<f.ammo?'#cfd6e6':'rgba(255,255,255,.15)';ctx.save();ctx.translate(x+cw-20-a*18,y+62);ctx.rotate(.4);ctx.fillRect(-5,-1.5,10,3);ctx.fillRect(-1.5,-5,3,10);ctx.restore();}
  if(f.item){ctx.fillStyle='#1d1d24';ctx.beginPath();ctx.arc(x+cw-62,y+62,7,0,7);ctx.fill();ctx.fillStyle='#ffb347';ctx.fillRect(x+cw-63,y+51,2,5);}
 });
 for(const f of fighters){
  if(f.dead)continue;
  const s=toScreen(f.x,f.y-f.hh/2);
  if(s.x<0||s.x>W||s.y<0||s.y>H){
   const ex=clamp(s.x,30,W-30),ey=clamp(s.y,30,H-120);
   ctx.fillStyle='rgba(10,6,20,.85)';ctx.beginPath();ctx.arc(ex,ey,20,0,7);ctx.fill();
   ctx.strokeStyle=f.ui;ctx.lineWidth=3;ctx.stroke();
   ctx.fillStyle=f.ui;ctx.font='800 13px '+FONT;ctx.textAlign='center';ctx.fillText(Math.floor(f.pct)+'%',ex,ey+5);
  }
 }
 ctx.textAlign='center';
 let top='';
 if(match.rules.mode==='time'&&!sudden&&match.type!=='training'){const s=Math.ceil(timeLeft/60);top=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
 if(match.type==='survival')top=t('survKOs')+': '+match.surv.kos+'   ·   '+t('best')+': '+Math.max(store.get('survBest',0),match.surv.kos);
 if(match.type==='arcade')top=(match.boss?t('finalBoss'):t('opp')+' '+(match.arc.i+1)+'/'+match.arc.list.length);
 if(match.type==='path')top=(match.boss?'BOSS · ':'')+t('pathFight')+' '+(match.path.fight+1)+'   ·   +'+match.path.xpRun+' XP';
 if(match.online)top='ONLINE';
 if(top){ctx.font='700 22px '+FONT;ctx.fillStyle='rgba(10,6,20,.6)';const tw=ctx.measureText(top).width+30;ctx.beginPath();ctx.roundRect(W/2-tw/2,12,tw,36,10);ctx.fill();ctx.fillStyle=timeLeft>0&&timeLeft<600&&frameN%30<15?'#ff4a3d':'#fff';ctx.fillText(top,W/2,38);}
 if(match.type==='training'){
  ctx.textAlign='left';ctx.fillStyle='rgba(10,6,20,.75)';ctx.beginPath();ctx.roundRect(14,14,300,92,10);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='700 15px '+FONT;
  const d=fighters.find(f=>f.dummy);
  ctx.fillText(t('combo')+': '+(d&&d.combo?d.combo:0)+'   '+t('lastDmg')+': '+lastCombo.n+' / '+Math.round(lastCombo.d)+'%',26,40);
  ctx.fillText(t('dummy')+': '+t(['dStand','dJump','dDodge','dFight'][dummyMode]),26,64);
  ctx.fillStyle='#b9adc9';ctx.font='13px '+FONT;ctx.fillText(t('trainHint'),26,88);
 }
 if(state==='countdown'){
  const n2=Math.ceil(cd/60),p=(cd%60)/60;
  ctx.textAlign='center';ctx.font='400 '+Math.round(90+p*40)+'px '+TFONT;ctx.fillStyle='rgba(255,209,102,'+(.4+p*.6)+')';
  if(n2>0)ctx.fillText(n2,W/2,H*.42);
 }
}
function render(){
 ctx.setTransform(DPR,0,0,DPR,0,0);
 drawBg();
 ctx.save();
 const k=SET.shake?shake:0,sx=k?rand(-k,k):0,sy=k?rand(-k,k):0;
 ctx.translate(W/2+sx,H/2+sy);ctx.scale(cam.z,cam.z);ctx.translate(-cam.x,-cam.y);
 drawStage();
 for(const kf of kofx){
  ctx.save();ctx.globalAlpha=kf.life/50;ctx.translate(kf.x,kf.y);ctx.rotate(kf.ang);
  const g=ctx.createLinearGradient(0,0,1400,0);g.addColorStop(0,kf.c);g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g;const w=60*(kf.life/50)+10;ctx.beginPath();ctx.moveTo(0,-w);ctx.lineTo(1400,0);ctx.lineTo(0,w);ctx.fill();ctx.restore();
 }
 for(const it of items)drawItem(it);
 if(fighters){
  for(const f of fighters){
   if(f.dead)continue;
   ctx.fillStyle=f.ui;ctx.font='700 14px '+FONT;ctx.textAlign='center';
   ctx.fillText(fLabel(f),f.x,f.y-f.hh-30);
   if(match&&match.teams){ctx.strokeStyle=f.ui;ctx.globalAlpha=.55;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y+2,f.hw+12,6,0,0,7);ctx.stroke();ctx.globalAlpha=1;}
   ctx.beginPath();ctx.moveTo(f.x-6,f.y-f.hh-24);ctx.lineTo(f.x+6,f.y-f.hh-24);ctx.lineTo(f.x,f.y-f.hh-17);ctx.fill();
  }
  for(const f of fighters)drawNinja(ctx,f);
  if(SET.hitboxes)for(const f of fighters){if(f.dead)continue;ctx.strokeStyle='rgba(80,200,255,.8)';ctx.lineWidth=2;ctx.strokeRect(f.x-f.hw,f.y-f.hh,f.hw*2,f.hh);const b=f.atk&&f.atk.d?hitbox(f):null;if(b){ctx.fillStyle='rgba(255,60,60,.35)';ctx.fillRect(b.x,b.y,b.w,b.h);}}
 }
 for(const p of projs)drawProj(p);
 for(const p of parts){
  const a=p.life/p.max;ctx.globalAlpha=a;
  if(p.k==='line'){ctx.strokeStyle=p.c;ctx.lineWidth=p.s;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2,p.y-p.vy*2);ctx.stroke();}
  else if(p.k==='ring'){ctx.strokeStyle=p.c;ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1.6-a),0,7);ctx.stroke();}
  else{ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,7);ctx.fill();}
 }
 ctx.globalAlpha=1;
 for(const x of texts){ctx.globalAlpha=Math.min(1,x.life/20);ctx.fillStyle=x.c;ctx.font='800 '+x.size+'px '+FONT;ctx.textAlign='center';ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=4;ctx.strokeText(x.t,x.x,x.y);ctx.fillText(x.t,x.x,x.y);}
 ctx.globalAlpha=1;
 ctx.restore();
 if(fighters&&match&&!match.demo&&state!=='menu')drawHud();
}

/* ---- online.js ---- */
/* ===================== ONLINE (oda sahibi yönetir, en fazla 4 oyuncu) ===================== */
// Masaüstü köprüsü (preload, kabuk 2): genel kanallar üzerinden
const NB=window.native&&window.native.invoke?window.native:null;
const NATIVE=NB?{
 quit:()=>NB.send('app:quit'),setFullscreen:on=>NB.send('app:fs',!!on),openUrl:u=>NB.send('app:open',u),
 steamAch:id=>NB.send('steam:ach',id),steamPacks:()=>NB.invoke('steam:packs'),steamBuy:d=>NB.invoke('steam:buy',d),
 steamInfo:()=>NB.invoke('steam:info'),lanHost:p=>NB.invoke('net:lanHost',p),lanJoin:(ip,p)=>NB.invoke('net:lanJoin',ip,p),
 send:(str,unrel,to)=>NB.send('net:send',str,!!unrel,to==null?null:to),close:()=>NB.send('net:close'),kick:id=>NB.send('net:kick',id),
 steamHost:(pub,data)=>NB.invoke('steam:host',!!pub,data||{}),steamJoin:id=>NB.invoke('steam:join',id),steamInvite:()=>NB.send('steam:invite'),
 steamLobbies:()=>NB.invoke('steam:lobbies'),steamSetData:d=>NB.send('steam:setData',d),
 onMsg:cb=>NB.on('net:msg',cb),onStatus:cb=>NB.on('net:status',cb),onSteamJoinReq:cb=>NB.on('steam:joinReq',cb)
}:null;

const NET={role:null,kind:null,connected:false,myId:0,lastRx:0,lastTx:0,seq:0,evId:0,events:[],lastEv:0,lastSnap:-1,
 me:{nick:store.get('nick','Ninja'),ch:0,pal:0,team:0},
 peers:new Map(),          // oda sahibi: id → {id,nick,ch,pal,team,lastRx}
 players:[],               // lobi listesi (herkes görür): [{id,nick,ch,pal,team}]
 set:Object.assign({mode:'teams',bots:true,botLvl:2,stocks:3,stage:-1},store.get('netSet',{})),
 pub:true,cnt:[0,0,0,0,0],lastIn:'',status:'',ips:[],port:7777,lobbies:null,steam:null,myIdx:-1,busy:false};
const MAXP=4;
function netEv(e){if(NET.role!=='host'||!match||!match.online)return;e.i=++NET.evId;NET.events.push(e);if(NET.events.length>16)NET.events.shift();}
function nsend(o,unrel,to){if(!NATIVE)return;NET.lastTx=performance.now();NATIVE.send(JSON.stringify(o),unrel,to);}
function netReset(){if(NATIVE)NATIVE.close();NET.peers.clear();Object.assign(NET,{role:null,kind:null,connected:false,myId:0,players:[],events:[],lastEv:0,lastSnap:-1,seq:0,evId:0,status:'',busy:false,myIdx:-1});}
function cleanNick(s){return String(s||'').replace(/[\u0000-\u001f<>&"']/g,'').trim().slice(0,16)||'Ninja';}
function clampCh(c){c=c|0;if(c<0||c>=CHARS.length)return 0;return c;}
const inOnlineGame=()=>!!(match&&match.online&&(state==='countdown'||state==='fight'||state==='end'||state==='guest'));

if(NATIVE){
 NATIVE.onMsg(ev=>{let m;try{m=JSON.parse(ev.data);}catch(e){return;}if(!m||typeof m!=='object')return;onNetMsg(m,ev.from|0);});
 NATIVE.onStatus(s=>{
  if(s.ev==='joined'&&NET.role==='host')hostPeerJoined(s.id|0);
  if(s.ev==='left'){if(NET.role==='host')hostPeerLeft(s.id|0);else netHostLost();}
 });
 NATIVE.onSteamJoinReq(id=>acceptInvite(id));
 setTimeout(()=>NB.invoke('steam:bootJoin').then(id=>{if(id)acceptInvite(id);}).catch(()=>{}),800);
}

/* ---------- Steam durumu ---------- */
// Online ekranı açıkken Steam bilgisi yoksa/başarısızsa tekrar sorulur; cevap gelmezse 5 sn sonra hata gösterilir
let steamAsk=0,steamBusy=false;
function steamCheck(force){
 if(!NATIVE||steamBusy)return;
 if(!force&&NET.steam&&NET.steam.ok)return;
 const now=performance.now();if(!force&&now-steamAsk<4000)return;
 steamAsk=now;steamBusy=true;
 let done=false;
 const fin=r=>{if(done)return;done=true;steamBusy=false;const was=NET.steam&&NET.steam.ok;NET.steam=r;uiRefreshOnline();if(r.ok&&(!was||force))ACTS.steamList();};
 setTimeout(()=>fin({ok:false,err:'zaman aşımı'}),5000);
 NATIVE.steamInfo().then(r=>fin(r&&typeof r==='object'?r:{ok:false,err:'?'})).catch(e=>fin({ok:false,err:String(e&&e.message||e)}));
}
/* ---------- bağlantı kurma ---------- */
// Steam daveti kabul edildi: ne yapıyorsak bırak, Online ekranına geç ve odaya gir
function acceptInvite(id){
 if(NET.role==='guest'&&NET.connected&&NET.joinedLobby===String(id))return;
 if(NET.role)netLeave();
 if(match&&state!=='menu'){state='menu';paused=false;fighters=null;match=null;startDemo();}
 uiStack=[['title']];uiShow('online');
 toast(t('inviteJoin'));
 netSteamJoin(id);
}
function lobbyData(){return{mode:NET.set.mode,n:String(1+NET.peers.size),busy:NET.busy?'1':'0'};}
async function netLanHost(){
 netReset();NET.status=t('connecting');uiRefreshOnline();
 const r=await NATIVE.lanHost(NET.port);
 if(!r.ok){NET.status='Hata: '+r.err;uiRefreshOnline();return;}
 NET.role='host';NET.kind='lan';NET.ips=r.ips;NET.status='';NET.connected=true;hostBroadcastLobby();uiRefreshOnline();
}
async function netLanJoin(ip){
 netReset();NET.status=t('connecting');uiRefreshOnline();
 const r=await NATIVE.lanJoin(ip,NET.port);
 if(!r.ok){NET.status=(LANG==='en'?'Could not connect: ':'Bağlanılamadı: ')+r.err;uiRefreshOnline();return;}
 NET.role='guest';NET.kind='lan';NET.connected=true;NET.lastRx=performance.now();NET.status='';sendHello();uiRefreshOnline();
}
async function netSteamHost(pub){
 netReset();NET.status=t('connecting');uiRefreshOnline();
 NET.pub=!!pub;
 const r=await NATIVE.steamHost(pub,lobbyData());
 if(!r.ok){NET.status='Steam: '+r.err;uiRefreshOnline();return;}
 NET.role='host';NET.kind='steam';NET.status='';NET.connected=true;hostBroadcastLobby();uiRefreshOnline();
 if(!pub)NATIVE.steamInvite();
}
async function netSteamJoin(id){
 netReset();NET.status=t('connecting');uiRefreshOnline();
 const r=await NATIVE.steamJoin(id);
 if(!r.ok){NET.status=r.err==='VERSION'?t('verMismatch'):'Steam: '+r.err;uiRefreshOnline();return;}
 NET.joinedLobby=String(id);
 NET.role='guest';NET.kind='steam';NET.connected=true;NET.lastRx=performance.now();NET.status='';sendHello();uiRefreshOnline();
}
// Hızlı eşleşme: boş yeri olan herkese açık bir 2v2 odasına katıl, yoksa yenisini kur
async function netQuick(){
 if(!NATIVE)return;
 NET.status=t('searching');uiRefreshOnline();
 const ls=await NATIVE.steamLobbies();
 const ok=(ls||[]).filter(l=>l.v==='2'&&l.mode==='teams'&&!l.busy&&l.n<(l.max||4)).sort((a,b)=>b.n-a.n);
 if(ok.length)netSteamJoin(ok[0].id);
 else{NET.set.mode='teams';NET.set.bots=true;netSteamHost(true);}
}
function netLeave(){if(NET.role)nsend({t:'bye'});netReset();}
function netHostLost(){
 if(!NET.role)return;
 const inGame=inOnlineGame();
 toast(t('hostLeft'));
 netReset();
 if(inGame){state='menu';fighters=null;match=null;startDemo();}
 uiStack=[['title']];uiShow('online');
}
function sendHello(){nsend({t:'hello',v:2,nick:NET.me.nick,ch:NET.me.ch,pal:NET.me.pal,team:NET.me.team});}

/* ---------- oda sahibi: lobi ---------- */
function teamCount(team,exceptId){let n=NET.me.team===team&&exceptId!==0?1:0;for(const p of NET.peers.values())if(p.hello&&p.team===team&&p.id!==exceptId)n++;return n;}
function hostPeerJoined(id){
 if(NET.peers.size>=MAXP-1){NATIVE.kick(id);return;}
 NET.peers.set(id,{id,nick:'…',ch:0,pal:0,team:0,lastRx:performance.now(),hello:false});
 NET.busy=inOnlineGame();if(NATIVE&&NET.kind==='steam')NATIVE.steamSetData(lobbyData());
}
function hostPeerLeft(id){
 const p=NET.peers.get(id);if(!p)return;
 NET.peers.delete(id);
 toast(p.nick+' '+t('playerLeft'));
 if(inOnlineGame())hostNoteLeft(p.nick);
 // maçtaysa yerine bot geçer
 if(fighters&&match&&match.online){const f=fighters.find(g=>g.slot.pid===id);if(f){f.remote=false;f.ai=true;f.lvl=NET.set.botLvl;f.tag='Bot';f.aiHeld={};}}
 hostBroadcastLobby();uiRefreshOnline();
}
function lobbyList(){
 const L=[{id:0,nick:NET.me.nick,ch:NET.me.ch,pal:NET.me.pal,team:NET.me.team}];
 for(const p of NET.peers.values())if(p.hello)L.push({id:p.id,nick:p.nick,ch:p.ch,pal:p.pal,team:p.team});
 return L;
}
function hostBroadcastLobby(){
 if(NET.role!=='host')return;
 NET.players=lobbyList();NET.busy=inOnlineGame();
 nsend({t:'lobby',v:2,players:NET.players,set:NET.set,busy:NET.busy});
 if(NATIVE&&NET.kind==='steam')NATIVE.steamSetData(lobbyData());
}
function sendLobby(){hostBroadcastLobby();}

/* ---------- mesajlar ---------- */
function onNetMsg(m,from){
 NET.lastRx=performance.now();
 if(NET.role==='host'){
  const p=NET.peers.get(from);if(!p)return;
  p.lastRx=performance.now();
  if(m.t==='bye'){NATIVE.kick(from);hostPeerLeft(from);return;}
  if(m.t==='hello'&&!(m.v>=2)){toast(cleanNick(m.nick)+': '+t('verOld'));nsend({t:'bye'},false,from);setTimeout(()=>NATIVE.kick(from),300);NET.peers.delete(from);return;}
  if(m.t==='hello'||m.t==='pick'){
   p.nick=cleanNick(m.nick);p.ch=clampCh(m.ch);p.pal=clamp(m.pal|0,0,2);
   let team=m.team===1?1:0;
   if(!p.hello){ // yeni gelen: kalabalık olmayan takıma
    team=teamCount(0,from)<=teamCount(1,from)?0:1;
    p.hello=true;nsend({t:'welcome',id:from},false,from);toast(p.nick+' '+t('playerJoined'));
   }else if(NET.set.mode==='teams'&&team!==p.team&&teamCount(team,from)>=2)team=p.team; // dolu takıma geçilemez
   p.team=team;
   hostBroadcastLobby();uiRefreshOnline();
  }
  else if(m.t==='in'&&match&&match.online&&fighters){
   const f=fighters.find(g=>g.slot.pid===from&&g.remote);if(!f)return;
   f.rHeld=m.h|0;
   if(Array.isArray(m.c))for(let k=0;k<5;k++){const v=m.c[k]|0;if(v>f.rCnt[k]){f.buf[PRESS_ACTS[k]]=6;f.rCnt[k]=v;}}
  }
 }else if(NET.role==='guest'){
  if(m.t==='bye'||m.t==='full'){if(m.t==='full')NET.status=t('roomFull');netHostLost();return;}
  if(m.t==='welcome'){NET.myId=m.id|0;uiRefreshOnline();}
  else if(m.t==='lobby'){
   NET.players=(Array.isArray(m.players)?m.players:[]).slice(0,MAXP).map(p=>({id:p.id|0,nick:cleanNick(p.nick),ch:clampCh(p.ch),pal:clamp(p.pal|0,0,2),team:p.team===1?1:0}));
   if(m.set)NET.set=Object.assign(NET.set,{mode:m.set.mode==='ffa'?'ffa':'teams',bots:!!m.set.bots,botLvl:clamp(m.set.botLvl|0,0,3),stocks:clamp(m.set.stocks|0,1,9),stage:clamp(m.set.stage|0,-1,STAGES.length-1)});
   const mine=NET.players.find(p=>p.id===NET.myId);if(mine)NET.me.team=mine.team;
   NET.busy=!!m.busy;
   if(state!=='guest')uiRefreshOnline();
  }
  else if(m.t==='start')guestStart(m);
  else if(m.t==='s'&&state==='guest')applySnap(m);
  else if(m.t==='res'&&state==='guest')guestResults(m);
  else if(m.t==='note'&&m.k==='left')toast(cleanNick(m.nick)+' '+t('playerLeftBot'));
 }
}

/* ---------- oda sahibi: maç ---------- */
function buildSlots(){
 const S=NET.set,hum=lobbyList(),slots=[];
 const human=h=>({type:h.id===0?'p1':'remote',pid:h.id,ch:h.ch,pal:h.pal,tag:h.nick,team:h.team});
 const pool=CHARS.filter(c=>c.id!=='oni');
 const bot=team=>({type:'cpu',pid:-1,ch:pool[Math.floor(Math.random()*pool.length)].idx,pal:Math.floor(Math.random()*3),lvl:S.botLvl,tag:'Bot',team});
 if(S.mode==='teams'){
  for(const team of [0,1]){
   const mem=hum.filter(h=>h.team===team).slice(0,2);
   for(const h of mem)slots.push(human(h));
   if(S.bots)for(let k=mem.length;k<2;k++)slots.push(bot(team));
  }
 }else{
  for(const h of hum.slice(0,MAXP))slots.push(human(Object.assign({},h,{team:0})));
  if(S.bots)while(slots.length<MAXP)slots.push(bot(0));
 }
 slots.forEach((s,i)=>{for(let j=0;j<i;j++)if(slots[j].ch===s.ch&&slots[j].pal===s.pal)s.pal=(s.pal+1)%3;});
 return slots;
}
function canStart(){
 if(NET.role!=='host')return false;
 const sl=buildSlots();
 if(sl.length<2)return false;
 if(NET.set.mode==='teams')return sl.some(s=>s.team===0)&&sl.some(s=>s.team===1);
 return true;
}
function hostStartMatch(){
 if(!canStart())return;
 const slots=buildSlots();
 const cfg={type:'online',online:true,teams:NET.set.mode==='teams',rules:{mode:'stock',stocks:NET.set.stocks,time:3},stageI:NET.set.stage,items:true,slots};
 NET.events=[];NET.evId=0;
 startMatch(cfg);
 nsend({t:'start',stage:match.stage,rules:cfg.rules,teams:cfg.teams,slots:slots.map(s=>({ch:s.ch,pal:s.pal,tag:s.tag,team:s.team,pid:s.pid}))});
 hostBroadcastLobby();
}
function snapshot(){
 const r=v=>Math.round(v),r1=v=>Math.round(v*10)/10;
 return{t:'s',q:++NET.seq,st:state,cd,tl:timeLeft,fn:frameN,sd:sudden?1:0,
  F:fighters.map(f=>[r(f.x),r(f.y),r1(f.vx),r1(f.vy),f.facing,r1(f.pct),f.stocks,f.dead?1:0,f.atk?MK.indexOf(f.atk.k):-1,f.atk?f.atk.fr:0,f.atk?f.atk.chg:0,
   (f.hitstun>0?1:0)|(f.dodge>0?2:0)|(f.inv>0?4:0)|(f.onGround?8:0)|(f.wall?16:0)|(f.flash>0?32:0)|(f.armorFlash>0?64:0),f.t,f.ammo,f.item?1:0,f.kos,f.falls,f.combo]),
  P:projs.map(p=>[p.type==='bomb'?1:0,r(p.x),r(p.y),r1(p.rot)]),I:items.map(i=>[r(i.x),r(i.y)]),E:NET.events};
}
function hostSend(){
 if(NET.role!=='host'||!match||!match.online||!NET.peers.size)return;
 if(frameN%2===0&&(state==='countdown'||state==='fight'||state==='end'))nsend(snapshot(),true);
}
function hostResults(info){
 const w=info.winner?info.winner.i:-1;
 nsend({t:'res',w,wt:info.winTeam,st:fighters.map(f=>[f.kos,f.falls,Math.round(f.dmgDone),f.bestCombo])});
 hostBroadcastLobby();
}

/* ---------- misafir ---------- */
function guestStart(m){
 initAudio();
 const raw=(Array.isArray(m.slots)?m.slots:[]).slice(0,MAXP);
 if(raw.length<2)return;
 const teams=!!m.teams;
 const slots=raw.map(s=>{const mine=(s.pid|0)===NET.myId&&s.pid!=null&&s.pid>=0;return{type:mine?'p1':'remote',pid:s.pid|0,ch:clampCh(s.ch),pal:clamp(s.pal|0,0,2),tag:mine?t('you'):cleanNick(s.tag),team:s.team===1?1:0};});
 match={type:'online',online:true,guest:true,teams,rules:m.rules||{mode:'stock',stocks:3},stage:clamp(m.stage|0,0,STAGES.length-1),items:true,slots};
 setStage(match.stage);
 fighters=slots.map((s,i)=>{const f=mkF(i,s);f.human=s.type==='p1';f.remote=!f.human;f.ai=false;return f;});
 fighters.forEach((f,i)=>placeSpawn(f,i,fighters.length));
 NET.myIdx=fighters.findIndex(f=>f.human);
 projs=[];items=[];parts=[];texts=[];kofx=[];NET.lastEv=0;NET.lastSnap=-1;NET.cnt=[0,0,0,0,0];
 state='guest';paused=false;DEMO=false;applyVolumes();musicStart('fight');uiStack=[];uiHide();
}
function applySnap(s){
 if(!Array.isArray(s.F)||s.q<=NET.lastSnap)return;NET.lastSnap=s.q;
 NET.gst=s.st;cd=s.cd|0;timeLeft=s.tl|0;frameN=s.fn|0;sudden=!!s.sd;
 s.F.forEach((a,i)=>{
  const f=fighters[i];if(!f||!Array.isArray(a))return;
  const [x,y,vx,vy,fc,pct,stocks,dead,ak,fr,chg,fl,tt,ammo,item,kos,falls,combo]=a;
  if(Math.abs(f.x-x)>220||!!dead!==f.dead){f.x=x;f.y=y;}
  f.tx=x;f.ty=y;f.vx=vx;f.vy=vy;f.facing=fc>0?1:-1;f.pct=pct;f.stocks=stocks;f.dead=!!dead;
  const k=MK[ak];
  if(k){const prev=f.atk;f.atk={k,d:f.moves[k],fr,chg,hit:new Set()};if((!prev||prev.k!==k||prev.fr>fr)&&fr<=f.moves[k].su)f._sw=false;if(!f._sw&&fr>=f.moves[k].su){f._sw=true;f.moves[k].heavy?SFX.heavySwish():SFX.swish();}}
  else f.atk=null;
  f.hitstun=fl&1?1:0;f.dodge=fl&2?1:0;f.inv=fl&4?1:0;f.onGround=!!(fl&8);f.wall=fl&16?1:0;f.flash=fl&32?1:0;f.armorFlash=fl&64?1:0;
  f.t=tt;f.ammo=ammo;f.item=item?'bomb':null;f.kos=kos;f.falls=falls;f.combo=combo;
 });
 projs=(s.P||[]).map(p=>({type:p[0]?'bomb':'shur',x:p[1],y:p[2],rot:p[3]}));
 items=(s.I||[]).map(i=>({x:i[0],y:i[1],life:999}));
 for(const e of(s.E||[]))if(e.i>NET.lastEv){NET.lastEv=e.i;playEv(e);}
 if(s.st==='countdown'){const n=Math.ceil(cd/60);if(n!==NET._lastCd&&n>0)SFX.tick();NET._lastCd=n;}
 if(s.st==='fight'&&NET._prevSt==='countdown'){SFX.go();wtext(cam.x,cam.y-40,t('fight'),'#ff4a3d',80);}
 NET._prevSt=s.st;
}
function playEv(e){
 if(e.k==='h'){const f=fighters[e.c];fxHit(e.x,e.y,e.s,f?f.col:'#fff',e.d,e.tx,e.ty,e.n);shake=Math.max(shake,Math.min(22,e.s*.75));}
 else if(e.k==='k'){const f=fighters[e.c];fxKO(e.x,e.y,f?f.col:'#fff');}
 else if(e.k==='x')fxBoom(e.x,e.y);
 else if(e.k==='a'){sparks(e.x,e.y,'#ffb347',8,5);SFX.armor();}
}
function guestTick(){
 for(const f of fighters){if(f.tx==null)continue;f.x=lerp(f.x,f.tx+f.vx,.5);f.y=lerp(f.y,f.ty+f.vy,.5);}
 stepFx();updCam();
 let h=0;ACTIONS.forEach((a,i)=>{if(isHeld(0,a,true))h|=1<<i;});
 const sig=h+'|'+NET.cnt.join(',');
 if(sig!==NET.lastIn||frameN%10===0){NET.lastIn=sig;nsend({t:'in',h,c:NET.cnt},true);}
}
function guestResults(m){
 const w=m.w>=0?fighters[m.w]:null;
 if(Array.isArray(m.st))m.st.forEach((a,i)=>{const f=fighters[i];if(f&&Array.isArray(a)){f.kos=a[0];f.falls=a[1];f.dmgDone=a[2];f.bestCombo=a[3];}});
 const me=fighters[NET.myIdx];
 if(w&&me&&(match.teams?w.team===me.team:w===me))unlockAch('online');
 state='over';musicStart('menu');
 showResults({winner:w,type:'online',guest:true,winTeam:match.teams&&w?w.team:null});
}
function netTick(){
 if(!NET.role)return;
 const now=performance.now();
 if(now-NET.lastTx>1000)nsend({t:'ping'});
 if(NET.role==='host'){
  if(!inOnlineGame()&&frameN%90===0)hostBroadcastLobby();
  for(const p of [...NET.peers.values()])if(now-p.lastRx>8000){NATIVE.kick(p.id);hostPeerLeft(p.id);}
 }else if(NET.connected&&now-NET.lastRx>8000)netHostLost();
}
// maç içinde oyuncu ayrılınca misafirlere bildir
function hostNoteLeft(nick){nsend({t:'note',k:'left',nick});}

/* ---- ui.js ---- */
/* ===================== MENÜLER ===================== */
const UI=document.getElementById('ui'),TOASTS=document.getElementById('toasts');
let uiScreen=null,uiArg=null,uiStack=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const charOK=c=>!c.locked||isUnlocked(c.id);
const VS=Object.assign({slots:[{type:'p1',ch:0,pal:0,lvl:2},{type:'cpu',ch:1,pal:0,lvl:2},{type:'off',ch:2,pal:0,lvl:2},{type:'off',ch:3,pal:0,lvl:2}],rules:{mode:'stock',stocks:3,time:3},stageI:-1,items:true,teams:false},store.get('vs',{}));
VS.slots.forEach((s,i)=>{if(s.team==null)s.team=i<2?0:1;});
const SG=Object.assign({ch:0,pal:0,lvl:2,stageI:-1},store.get('sg',{}));
let ARC=null,PATH=null,lastCfg=null;
if(!charOK(CHARS[SG.ch]||{}))SG.ch=0;
VS.slots.forEach(s=>{if(!charOK(CHARS[s.ch]||{}))s.ch=nextCh(-1,1);});

function uiShow(name,arg){
 uiScreen=name;uiArg=arg;UI.classList.add('on');UI.dataset.s=name;
 UI.innerHTML=SCREENS[name](arg);afterRender();focusFirst();
}
function uiHide(){UI.classList.remove('on');UI.innerHTML='';uiScreen=null;}
function uiRefresh(){
 if(!uiScreen)return;
 const a=document.activeElement,fid=a&&UI.contains(a)?a.dataset.fid||((a.dataset.act||'')+'|'+(a.dataset.arg||'')):null;
 UI.innerHTML=SCREENS[uiScreen](uiArg);afterRender();
 if(fid){const el=[...UI.querySelectorAll('[data-act],[data-fid]')].find(e=>(e.dataset.fid||((e.dataset.act||'')+'|'+(e.dataset.arg||'')))===fid);if(el){el.focus();return;}}
}
function uiRefreshOnline(){if(uiScreen==='online')uiRefresh();}
function go(name,arg){uiStack.push([uiScreen,uiArg]);uiShow(name,arg);}
function back(){const p=uiStack.pop();if(p&&p[0])uiShow(p[0],p[1]);else uiShow('title');}
function afterRender(){
 for(const c of UI.querySelectorAll('canvas[data-por]')){const [ci,pal,lk]=c.dataset.por.split(',').map(Number);drawPortrait(c,ci,pal,!!lk);}
}
function focusFirst(){const el=UI.querySelector('[autofocus]')||UI.querySelector('button:not([disabled])');if(el)el.focus({preventScroll:true});}
function toast(msg,sub){const d=document.createElement('div');d.className='toast';d.innerHTML='<b>'+esc(msg)+'</b>'+(sub?'<span>'+esc(sub)+'</span>':'');TOASTS.appendChild(d);setTimeout(()=>d.classList.add('out'),3200);setTimeout(()=>d.remove(),3800);}
function toastAch(a){SFX.ach();toast(t('ach'),tn(a.n));}

/* ---------- yardımcı parçalar ---------- */
const hdr=(title)=>`<div class="hd"><button class="bk" data-act="back" data-back>← ${t('back')}</button><h2>${esc(title)}</h2></div>`;
const stepper=(label,val,act,arg)=>`<div class="stp"><span>${esc(label)}</span><button data-act="${act}" data-arg="${arg},-1" aria-label="-">◀</button><b>${esc(val)}</b><button data-act="${act}" data-arg="${arg},1" aria-label="+">▶</button></div>`;
const bars=v=>`<i class="bar"><i style="width:${v*20}%"></i></i>`;
function stageCards(sel,act){
 const one=(i,name,sky)=>`<button class="stc ${sel===i?'sel':''}" data-act="${act}" data-arg="${i}" style="background:linear-gradient(${sky[0]},${sky[1]},${sky[2]})"><span>${esc(name)}</span></button>`;
 return `<div class="stages">${one(-1,t('random'),['#333','#555','#777'])}${STAGES.map((s,i)=>one(i,tn(s.n),s.th.sky)).join('')}</div>`;
}
function nextCh(ci,d){let n=ci;for(let k=0;k<CHARS.length;k++){n=(n+d+CHARS.length)%CHARS.length;if(charOK(CHARS[n]))return n;}return ci;}
function charInfo(ci,pal,act){
 const c=CHARS[ci];
 return `<div class="cinfo"><canvas data-por="${ci},${pal}" width="220" height="230"></canvas><div>
  <h3 style="color:${c.pal[pal]}">${esc(tn(c.n))}</h3><div class="wn">${esc(tn(WEAPONS[c.w].n))}</div><p>${esc(tn(c.d))}</p>
  <div class="statg"><span>${t('spd')}</span>${bars(c.st[0])}<span>${t('pow')}</span>${bars(c.st[1])}<span>${t('wgt')}</span>${bars(c.st[2])}<span>${t('rng')}</span>${bars(c.st[3])}</div>
  <div class="pals">${c.pal.map((p,k)=>`<button class="pd ${k===pal?'sel':''}" style="background:${p}" data-act="${act}" data-arg="${k}" aria-label="${t('color')} ${k+1}"></button>`).join('')}</div></div></div>`;
}
function charGrid(sel,act){
 return `<div class="cgrid">${CHARS.map(c=>{const ok=charOK(c);return `<button class="cg ${sel===c.idx?'sel':''} ${ok?'':'lk'}" data-act="${ok?act:'go'}" data-arg="${ok?c.idx:'dojo'}" ${ok?'':'title="'+esc(t('lockedD'))+'"'}><canvas data-por="${c.idx},0${ok?'':',1'}" width="96" height="100"></canvas><span>${ok?esc(tn(c.n)):'🔒 '+c.cost+' XP'}</span></button>`;}).join('')}</div>`;
}
const lvlName=l=>t('lvl'+l);

/* ---------- ekranlar ---------- */
const SCREENS={
 title:()=>`<div class="title">
  <div class="logo"><h1>Gölge Arena</h1><p>${t('tagline')}</p></div>
  <nav class="menu">
   ${[['versus','versusD'],['path','pathD'],['arcade','arcadeD'],['survival','survivalD'],['training','trainingD'],['online','onlineD']].map(([k,d])=>`<button class="mb" data-act="go" data-arg="${k}"><b>${t(k)}</b><span>${t(d)}</span></button>`).join('')}
   <div class="mrow"><button class="ms dj" data-act="go" data-arg="dojo">⛩ ${t('dojo')}</button>${['howto','controls','settings','achievements'].map(k=>`<button class="ms" data-act="go" data-arg="${k}">${t(k)}</button>`).join('')}${NATIVE?`<button class="ms quit" data-act="quit">${t('quit')}</button>`:''}</div>
  </nav>
  <p class="tip">💡 ${esc(tn(TIP))}</p>
  <div class="foot"><span class="xpb">⭐ ${getXP()} XP · ${esc(rankOf(store.get('xpTotal',0)))}</span><span>v${GAME_VERSION}</span>${UPD.need?`<button class="ms upd" data-act="openPage">⬇ ${t('updNeed')} v${esc(UPD.need)}</button>`:''}<button class="ms" data-act="lang">${LANG==='tr'?'English':'Türkçe'}</button></div>
 </div>`,

 versus:()=>`<div class="panel wide">${hdr(t('versus'))}
  <div class="slots">${VS.slots.map((s,i)=>{
   const c=CHARS[s.ch],lab=s.type==='p1'?t('p1'):s.type==='p2'?t('p2'):s.type==='cpu'?t('cpu'):t('off');
   return `<div class="slot ${s.type}" ${VS.teams&&s.type!=='off'?`style="border-color:${TEAMC[s.team]};box-shadow:inset 0 -5px 0 ${TEAMC[s.team]}"`:''}><button class="stype" data-act="slotType" data-arg="${i}">${lab}</button>
    ${VS.teams&&s.type!=='off'?`<button class="tbtn" data-act="slotTeam" data-arg="${i}" style="background:${TEAMC[s.team]}">${s.team?t('teamBlue'):t('teamRed')} ⇄</button>`:''}
    ${s.type==='off'?`<div class="empty">+</div>`:`<canvas data-por="${s.ch},${s.pal}" width="150" height="160"></canvas>
    <div class="cn"><button data-act="slotCh" data-arg="${i},-1" aria-label="prev">◀</button><b style="color:${c.pal[s.pal]}">${esc(tn(c.n))}</b><button data-act="slotCh" data-arg="${i},1" aria-label="next">▶</button></div>
    <div class="wn">${esc(tn(WEAPONS[c.w].n))}</div>
    <div class="pals">${c.pal.map((p,k)=>`<button class="pd ${k===s.pal?'sel':''}" style="background:${p}" data-act="slotPal" data-arg="${i},${k}" aria-label="${t('color')}"></button>`).join('')}</div>
    ${s.type==='cpu'?`<div class="cn sm"><button data-act="slotLvl" data-arg="${i},-1">◀</button><b>${lvlName(s.lvl)}</b><button data-act="slotLvl" data-arg="${i},1">▶</button></div>`:''}`}
   </div>`;}).join('')}</div>
  <div class="rules">
   <div class="seg"><span>${t('teams')}</span><button class="${!VS.teams?'sel':''}" data-act="vsTeams" data-arg="0">${t('ffa')}</button><button class="${VS.teams?'sel':''}" data-act="vsTeams" data-arg="1">${t('t2v2')}</button></div>
   <button class="ms" data-act="vsPreset" data-arg="p2">${t('preset2v2')}</button><button class="ms" data-act="vsPreset" data-arg="bot">${t('preset2v2b')}</button>
  </div>
  <div class="rules">
   <div class="seg"><button class="${VS.rules.mode==='stock'?'sel':''}" data-act="vsMode" data-arg="stock">${t('ruleStock')}</button><button class="${VS.rules.mode==='time'?'sel':''}" data-act="vsMode" data-arg="time">${t('ruleTime')}</button></div>
   ${VS.rules.mode==='stock'?stepper(t('stocks'),VS.rules.stocks,'vsNum','stocks'):stepper(t('time'),VS.rules.time+' '+t('min'),'vsNum','time')}
   <div class="seg"><span>${t('items')}</span><button class="${VS.items?'sel':''}" data-act="vsItems" data-arg="1">${t('onS')}</button><button class="${!VS.items?'sel':''}" data-act="vsItems" data-arg="0">${t('offS')}</button></div>
  </div>
  <div class="lbl">${t('stage')}</div>${stageCards(VS.stageI,'vsStage')}
  <div class="row end"><button class="go" data-act="vsStart" ${VS.slots.filter(s=>s.type!=='off').length<2?'disabled':''}>${t('fight')}</button></div>
 </div>`,

 single:(mode)=>`<div class="panel wide">${hdr(t(mode))}
  <div class="two">${charGrid(SG.ch,'sgCh')}${charInfo(SG.ch,SG.pal,'sgPal')}</div>
  <div class="rules">
   ${mode!=='training'?stepper(mode==='path'?t('startLvl'):t('difficulty'),lvlName(SG.lvl),'sgLvl','x'):''}
   ${mode==='path'?`<span class="xpb">⭐ ${getXP()} XP</span>`:''}
  </div>
  ${mode==='path'?`<p class="muted sm">${t('pathHint')}</p>`:''}
  ${mode!=='arcade'&&mode!=='path'?`<div class="lbl">${t('stage')}</div>${stageCards(SG.stageI,'sgStage')}`:''}
  <div class="row end"><button class="go" data-act="sgStart" data-arg="${mode}">${t('start')}</button></div>
 </div>`,

 arcNext:()=>{const o=ARC.list[ARC.i],me=CHARS[ARC.ch],oc=CHARS[o.ch];
  return `<div class="panel center">
   <div class="lbl">${o.boss?t('finalBoss'):t('opp')+' '+(ARC.i+1)+' / '+ARC.list.length} · ${lvlName(o.lvl)}</div>
   <div class="vs"><div><canvas data-por="${ARC.ch},${ARC.pal}" width="200" height="210"></canvas><b style="color:${me.pal[ARC.pal]}">${esc(tn(me.n))}</b></div><span class="vsx">VS</span>
   <div><canvas data-por="${o.ch},${o.pal}" width="200" height="210" class="flip"></canvas><b style="color:${oc.pal[o.pal]}">${esc(tn(oc.n))}</b></div></div>
   <p class="muted">${esc(tn(STAGES[o.stage].n))}</p>
   <div class="row center"><button class="go" data-act="arcFight" autofocus>${t('fight')}</button><button class="ms" data-act="toTitle" data-back>${t('mainMenu')}</button></div>
  </div>`;},

 online:()=>{
  if(!NATIVE)return `<div class="panel">${hdr(t('online'))}<p>${t('onlineNA')}</p></div>`;
  if(!NET.role){
   const st=NET.steam;steamCheck(false);
   return `<div class="panel wide">${hdr(t('online'))}
    <div class="stp"><span>${t('nick')}</span><input id="nick" data-inp="nick" maxlength="16" value="${esc(NET.me.nick)}"></div>
    ${NET.status?`<p class="warn">${esc(NET.status)}</p>`:''}
    <div class="cols2">
     <div class="box"><h3>Steam</h3>
      ${st==null?`<p class="muted">${t('connecting')}</p>`:st.ok?`<p class="muted">${esc(st.name)}${st.appId===480?' · test AppID 480':''}</p>
       <button class="go" data-act="netQuick">${t('quick')}</button><p class="muted sm">${t('quickD')}</p>
       <div class="row" style="margin-top:6px"><button class="ms" data-act="steamHost" data-arg="0">${t('friendsRoom')}</button><button class="ms" data-act="steamHost" data-arg="1">${t('publicRoom')}</button></div>
       <div class="lbl">${t('openRooms')} <button class="ms" data-act="steamList">↻</button></div>
       ${(NET.lobbies||[]).filter(l=>l.v==='2').length?NET.lobbies.filter(l=>l.v==='2').map(l=>`<button class="ms row" data-act="steamJoin" data-arg="${esc(l.id)}" ${l.n>=(l.max||4)?'disabled':''}>${esc(l.name)} · ${l.mode==='ffa'?t('ffa'):t('t2v2')} · ${l.n}/${l.max||4}${l.busy?' · ⚔':''}</button>`).join(''):`<p class="muted">${t('noRooms')}</p>`}`
       :`<p class="muted">${LANG==='en'?'Could not connect to Steam. Make sure Steam is open and you are logged in, then restart the game.':'Steam’e bağlanılamadı. Steam’in açık ve hesabına girişli olduğundan emin ol, sonra oyunu kapatıp yeniden aç.'}</p>${st.err?`<p class="muted sm">(${esc(String(st.err).slice(0,140))})</p>`:''}<button class="ms" data-act="steamRetry">↻ ${LANG==='en'?'Try again':'Tekrar dene'}</button>`}
     </div>
     <div class="box"><h3>${LANG==='en'?'Direct IP / LAN':'IP ile / yerel ağ'}</h3>
      <button class="go sm" data-act="lanHost">${t('createRoom')} (port ${NET.port})</button>
      <div class="lbl">${LANG==='en'?'Host IP address':'Oda sahibinin IP adresi'}</div>
      <div class="stp"><input id="ip" data-inp="ip" value="${esc(store.get('lastIp','127.0.0.1'))}" placeholder="192.168.1.20"><button class="ms" data-act="lanJoin">${t('joinRoom')}</button></div>
      <p class="muted sm">${LANG==='en'?'Same Wi-Fi works directly. Over the internet the host must forward TCP port 7777.':'Aynı Wi-Fi ağında doğrudan çalışır. İnternet üzerinden oda sahibinin modeminde TCP 7777 portunu açması gerekir.'}</p>
     </div>
    </div><p class="muted sm">${t('onlineNote')}</p></div>`;
  }
  const host=NET.role==='host',S=NET.set,P=NET.players.length?NET.players:lobbyList(),me=CHARS[NET.me.ch];
  const seat=p=>p?`<div class="seat ${p.id===NET.myId?'me':''}"><canvas data-por="${p.ch},${p.pal}" width="64" height="68"></canvas><div><b>${esc(p.nick)}${p.id===NET.myId?' ('+t('you')+')':''}${p.id===0?' 👑':''}</b><span>${esc(tn(CHARS[p.ch].n))}</span></div></div>`
   :`<div class="seat open">${S.bots?'🤖 '+t('botSeat')+' · '+lvlName(S.botLvl):t('emptySeat')}</div>`;
  let body;
  if(S.mode==='teams'){
   body=`<div class="cols2 teams">${[0,1].map(tm=>{const mem=P.filter(p=>p.team===tm);
    return `<div class="box tcol" style="border-color:${TEAMC[tm]}"><h3 style="color:${TEAMC[tm]}">${tm?t('teamBlue'):t('teamRed')}</h3>${seat(mem[0])}${seat(mem[1])}
     ${NET.me.team!==tm&&mem.length<2?`<button class="ms" data-act="netTeam" data-arg="${tm}">${t('joinTeam')}</button>`:''}</div>`;}).join('')}</div>
    <p class="muted sm">${t('teamTip')}</p>`;
  }else{
   body=`<div class="box">${[0,1,2,3].map(k=>seat(P[k])).join('')}</div>`;
  }
  return `<div class="panel wide"><div class="hd"><button class="bk" data-act="netLeave" data-back>← ${t('leave')}</button><h2>${t('online')} · ${P.length}/4</h2></div>
   ${NET.status?`<p class="warn">${esc(NET.status)}</p>`:''}
   ${host?`<p>${NET.kind==='lan'?`${t('waitGuest')} <b class="code">${esc((NET.ips||[]).join('  /  ')||'127.0.0.1')} : ${NET.port}</b>`:`<button class="ms" data-act="steamInvite">${LANG==='en'?'Invite friends':'Arkadaş davet et'}</button> <span class="muted sm">${NET.pub?t('publicRoom'):t('friendsRoom')}</span>`}</p>`
    :`<p class="muted">${NET.busy?t('inGameWait'):t('waitHost')}</p>`}
   <div class="rules">
    <div class="seg"><span>${t('onlineMode')}</span><button class="${S.mode==='teams'?'sel':''}" data-act="netSet" data-arg="mode,teams" ${host?'':'disabled'}>${t('t2v2')}</button><button class="${S.mode==='ffa'?'sel':''}" data-act="netSet" data-arg="mode,ffa" ${host?'':'disabled'}>${t('ffa')}</button></div>
    <div class="seg"><span>${t('bots')}</span><button class="${S.bots?'sel':''}" data-act="netSet" data-arg="bots,1" ${host?'':'disabled'}>${t('onS')}</button><button class="${!S.bots?'sel':''}" data-act="netSet" data-arg="bots,0" ${host?'':'disabled'}>${t('offS')}</button></div>
    ${host?stepper(t('botLvl'),lvlName(S.botLvl),'netSet','botLvl')+stepper(t('stocks'),S.stocks,'netSet','stocks'):`<span class="muted">${t('botLvl')}: ${lvlName(S.botLvl)} · ${t('stocks')}: ${S.stocks}</span>`}
   </div>
   ${body}
   <div class="mypick"><canvas data-por="${NET.me.ch},${NET.me.pal}" width="90" height="96"></canvas>
    <div class="cn"><button data-act="netCh" data-arg="-1">◀</button><b style="color:${me.pal[NET.me.pal]}">${esc(tn(me.n))}</b><button data-act="netCh" data-arg="1">▶</button></div>
    <div class="pals">${me.pal.map((p,k)=>`<button class="pd ${k===NET.me.pal?'sel':''}" style="background:${p}" data-act="netPal" data-arg="${k}"></button>`).join('')}</div></div>
   ${host?`<div class="lbl">${t('stage')}</div>${stageCards(S.stage,'netStage')}
   <div class="row end"><button class="go" data-act="netStart" ${canStart()?'':'disabled'}>${t('fight')}</button></div>`:''}
  </div>`;
 },
 dojo:()=>{const bal=getXP(),tot=store.get('xpTotal',0);
  return `<div class="panel wide">${hdr('⛩ '+t('dojo'))}
  <div class="xpbar"><b>⭐ ${bal} XP</b><span>${t('rank')}: <b>${esc(rankOf(tot))}</b> · ${t('totalXP')}: ${tot} XP · ${t('pathBest')}: ${store.get('pathBest',0)}</span></div>
  <div class="dojo">${CHARS.map(c=>{const ok=charOK(c);return `<div class="dc ${ok?'own':''}"><canvas data-por="${c.idx},0${ok?'':',1'}" width="120" height="126"></canvas>
   <b style="color:${ok?c.pal[0]:'#cfc4df'}">${esc(tn(c.n))}</b><span class="wn">${esc(tn(WEAPONS[c.w].n))}</span><p class="sm muted">${esc(tn(c.d))}</p>
   ${ok?`<span class="ownb">✓ ${t('owned')}</span>`:`<button class="go sm" data-act="buy" data-arg="${c.id}" ${bal<c.cost?'disabled':''}>🔒 ${t('buy')} · ${c.cost} XP</button>`}</div>`;}).join('')}</div>
  ${packsHtml()}
  <div class="row end"><button class="go" data-act="go" data-arg="path">${t('path')} →</button></div></div>`;},

 settings:()=>`<div class="panel">${hdr(t('settings'))}
  ${[['master','master'],['music','music'],['sfx','sfx']].map(([k,l])=>`<label class="sl"><span>${t(l)}</span><input type="range" min="0" max="100" value="${Math.round(SET[k]*100)}" data-inp="vol" data-k="${k}"><b>${Math.round(SET[k]*100)}</b></label>`).join('')}
  ${[['shake','shake'],['dmgNums','dmgNums'],['hitboxes','hitboxes']].concat(NATIVE?[['fullscreen','fullscreen']]:[]).map(([k,l])=>`<div class="seg"><span>${t(l)}</span><button class="${SET[k]?'sel':''}" data-act="setTog" data-arg="${k},1">${t('onS')}</button><button class="${!SET[k]?'sel':''}" data-act="setTog" data-arg="${k},0">${t('offS')}</button></div>`).join('')}
  <div class="seg"><span>${t('language')}</span><button class="${LANG==='tr'?'sel':''}" data-act="setLang" data-arg="tr">Türkçe</button><button class="${LANG==='en'?'sel':''}" data-act="setLang" data-arg="en">English</button></div>
 </div>`,

 controls:()=>`<div class="panel wide">${hdr(t('controls'))}<p class="muted">${t('ctlHelp')}</p>
  <div class="cols2">${[0,1].map(p=>`<div class="box"><h3>${p?t('p2'):t('p1')}</h3><table class="kt"><tr><th></th><th>1</th><th>2</th><th>🎮</th></tr>
   ${ACTIONS.map(a=>`<tr><td>${t(a)}</td>${[0,1,2].map(s=>{const on=rebind&&rebind.p===p&&rebind.a===a&&rebind.slot===s;return `<td><button class="key ${on?'listen':''}" data-act="bind" data-arg="${p},${a},${s}">${on?t('pressKey'):esc(keyLabel(BINDS[p][a][s]))}</button></td>`;}).join('')}</tr>`).join('')}
   </table><button class="ms" data-act="bindReset" data-arg="${p}">${t('resetDef')}</button></div>`).join('')}</div>
  <p class="muted sm">${t('padNote')}</p></div>`,

 howto:()=>`<div class="panel wide scroll">${hdr(t('howto'))}
  <div class="cols2"><div class="box"><h3>${LANG==='en'?'Basics':'Temeller'}</h3><ul class="hl">
   ${(LANG==='en'?['Each hit raises the target’s damage %. The higher it is, the farther they fly.','Knock rivals past the edges of the screen to score a KO and take a stock.','You have 1 ground jump and 2 air jumps (White Gale has 3). Hold toward a wall to cling and jump again.','Dodge makes you briefly invincible; in the air you can dodge once in any direction.','Heavy attacks can be charged by holding the button. Air heavies are your recovery: they launch you back up.','Shuriken recharge over time. Bombs drop from the sky when items are on.','Hold down on a floating platform to drop through it. Hold down in the air to fast-fall.']
    :['Her vuruş rakibin hasar yüzdesini artırır. Yüzde yükseldikçe daha uzağa uçar.','Rakibi ekranın kenarlarından dışarı fırlat: KO olur ve bir canı gider.','1 yer + 2 hava zıplaman var (Ak Rüzgâr’ın 3). Duvara doğru basılı tutarak yapışır ve tekrar zıplarsın.','Kaçınma seni kısa süre hasarsız yapar. Havada bir kez istediğin yöne kaçınabilirsin.','Ağır saldırıyı tuşu basılı tutarak şarj edebilirsin. Havada ağır saldırı seni yukarı fırlatır: arenaya dönüş hamlen budur.','Shurikenler zamanla dolar. Eşyalar açıksa gökten bomba düşer.','Süzülen platformda aşağı basılı tut: aşağı inersin. Havada aşağı: hızlı düşüş.']).map(x=>`<li>${x}</li>`).join('')}
  </ul></div><div class="box"><h3>${t('moves')}</h3><table class="kt mv">
   ${MK.map(k=>`<tr><td>${esc(tn(MOVE_NAMES[k]))}</td><td>${(k[1]==='A'?(LANG==='en'?'Air ':'Hava '):'')+({n:LANG==='en'?'neutral':'nötr',s:LANG==='en'?'side':'yan',d:LANG==='en'?'down':'aşağı'})[k[0]]} + ${k.endsWith('H')?t('heavy'):t('light')}</td></tr>`).join('')}
  </table></div></div>
  <h3>${LANG==='en'?'Fighters':'Karakterler'}</h3><div class="clist">${CHARS.map(c=>`<div class="box"><canvas data-por="${c.idx},0${charOK(c)?'':',1'}" width="90" height="94"></canvas><div><b style="color:${c.pal[0]}">${charOK(c)?esc(tn(c.n)):t('locked')}</b> · ${esc(tn(WEAPONS[c.w].n))}<p class="sm">${charOK(c)?esc(tn(c.d)):t('lockedD')}</p></div></div>`).join('')}</div>
 </div>`,

 achievements:()=>{const got=store.get('ach',[]);return `<div class="panel wide">${hdr(t('achievements'))}<p class="muted">${got.length} / ${ACH.length}</p>
  <div class="achg">${ACH.map(a=>`<div class="ach ${got.includes(a.id)?'got':''}"><b>${got.includes(a.id)?'★':'☆'} ${esc(tn(a.n))}</b><span>${esc(tn(a.d))}</span></div>`).join('')}</div></div>`;},

 pause:()=>`<div class="panel center narrow"><h2>${t('pause')}</h2>
  ${match&&match.online?`<p class="muted sm">${LANG==='en'?'The match keeps running online.':'Online maç arka planda sürüyor.'}</p>`:''}
  <div class="col"><button class="go" data-act="resume" data-back autofocus>${t('resume')}</button>
  <button class="ms" data-act="go" data-arg="controls">${t('controls')}</button><button class="ms" data-act="go" data-arg="settings">${t('settings')}</button>
  ${match&&match.type==='training'?`<button class="ms" data-act="trainReset">${LANG==='en'?'Reset damage (R)':'Hasarı sıfırla (R)'}</button>`:''}
  <button class="ms" data-act="${match&&match.online?'netLeaveGame':'toTitle'}">${match&&match.online?t('leave'):t('mainMenu')}</button></div></div>`,

 results:(info)=>{
  const w=info.winner;let title,col='#ffd166';
  if(info.type==='survival'){title=t('survKOs')+': '+info.kos;col='#ff4a3d';}
  else if(info.type==='arcade'){title=info.arcClear?t('arcadeClear'):info.arcWin?t('victory'):t('defeat');col=info.arcWin?'#ffd166':'#ff6b6b';}
  else if(info.type==='path'){title=info.pathWin?(info.boss?'BOSS! '+t('victory'):t('victory')):t('pathOver');col=info.pathWin?'#ffd166':'#ff6b6b';}
  else if(w&&match.teams){title=(w.team?t('teamBlue'):t('teamRed'))+' '+t('teamWins');col=TEAMC[w.team];}
  else if(w){title=(w.tag&&match.online?w.tag:w.name)+' '+t('wins');col=w.col;}
  else title=t('draw');
  const rows=fighters.map(f=>`<tr><td><i class="dot" style="background:${f.ui}"></i>${esc(fLabel(f))} · ${esc(f.name)}</td><td>${f.kos}</td><td>${f.falls}</td><td>${Math.round(f.dmgDone)}%</td><td>${f.bestCombo}</td></tr>`).join('');
  let btns='';
  if(info.type==='versus')btns=`<button class="go" data-act="rematch" autofocus>${t('rematch')}</button><button class="ms" data-act="toSetup" data-arg="versus">${t('changeSetup')}</button>`;
  else if(info.type==='survival')btns=`<button class="go" data-act="rematch" autofocus>${t('retry')}</button><button class="ms" data-act="toSetup" data-arg="survival">${t('changeSetup')}</button>`;
  else if(info.type==='arcade')btns=info.arcClear?'':info.arcWin?`<button class="go" data-act="arcNext" autofocus>${t('next')}</button>`:`<button class="go" data-act="rematch" autofocus>${t('retry')}</button>`;
  else if(info.type==='path')btns=info.pathWin?`<button class="go" data-act="pathNext" autofocus>${t('pathNext')}</button>`:`<button class="go" data-act="pathRestart" autofocus>${t('pathRestart')}</button><button class="ms" data-act="toDojo">⛩ ${t('dojo')}</button>`;
  else if(info.type==='online')btns=info.guest?`<span class="muted">${t('waitHost')}</span><button class="ms" data-act="netLobby">${t('online')}</button>`:`<button class="go" data-act="netRematch" autofocus>${t('rematch')}</button><button class="ms" data-act="netLobby">${t('online')}</button>`;
  return `<div class="panel center">
   <h2 style="color:${col}">${esc(title)}</h2>
   ${info.type==='survival'?`<p>${info.newBest?'🏆 '+t('newBest'):t('best')+': '+info.best}</p>`:''}
   ${info.type==='path'?`<div class="xpres"><table class="kt">${info.xpRows.map(r=>`<tr><td>${esc(r[0])}</td><td>+${r[1]}</td></tr>`).join('')}<tr class="tot"><td>${t('xpEarned')}</td><td>+${info.xp} XP</td></tr></table>
    <p>${info.pathWin?t('pathFight')+' '+info.streak+' ✓':t('pathRun')+': '+info.streak+' '+t('pathWins')+', +'+info.xpRun+' XP'} · ⭐ ${info.bal} XP</p>
    ${(()=>{const c=CHARS.find(c=>!charOK(c)&&c.cost<=info.bal);return c?`<p class="unl">🔓 ${t('dojo')}: <b style="color:${c.pal[0]}">${esc(tn(c.n))}</b> (${c.cost} XP)</p>`:'';})()}</div>`:''}
   ${info.unlocked?`<p class="unl">${t('unlocked')}<b style="color:${info.unlocked.pal[0]}">${esc(tn(info.unlocked.n))}</b></p>`:''}
   ${w?`<canvas data-por="${w.ch.idx},${w.slot.pal||0}" width="180" height="190"></canvas>`:''}
   <table class="kt res"><tr><th></th><th>${t('kos')}</th><th>${t('falls')}</th><th>${t('dmgDone')}</th><th>${t('bestCombo')}</th></tr>${rows}</table>
   <div class="row center">${btns}<button class="ms" data-act="${match&&match.online?'netLeaveGame':'toTitle'}" ${btns?'':'autofocus'}>${match&&match.online?t('leave'):t('mainMenu')}</button></div></div>`;
 }
};

/* ---------- eylemler ---------- */
function saveVS(){store.set('vs',VS);}
const ACTS={
 go:a=>{if(a==='dojo')refreshPacks();if(a==='path'||a==='arcade'||a==='survival'||a==='training')go('single',a);else{go(a);if(a==='online')steamCheck(true);}},
 back:()=>{SFX.uiBack();rebind=null;if(uiScreen==='single'||uiScreen==='versus'){}back();},
 quit:()=>{if(NATIVE)NATIVE.quit();},
 lang:()=>{SET.lang=LANG=LANG==='tr'?'en':'tr';saveSet();uiRefresh();},
 toTitle:()=>{state='menu';paused=false;uiStack=[];startDemo();uiShow('title');},
 slotType:a=>{const i=+a,s=VS.slots[i];const order=i===0?['p1','cpu']:['cpu','p2','off'];let n=order[(order.indexOf(s.type)+1)%order.length];
  if(n==='p2'&&VS.slots.some((x,j)=>j!==i&&x.type==='p2'))n=order[(order.indexOf(n)+1)%order.length];s.type=n;saveVS();uiRefresh();},
 slotCh:a=>{const [i,d]=a.split(',').map(Number);VS.slots[i].ch=nextCh(VS.slots[i].ch,d);saveVS();uiRefresh();},
 slotPal:a=>{const [i,k]=a.split(',').map(Number);VS.slots[i].pal=k;saveVS();uiRefresh();},
 slotLvl:a=>{const [i,d]=a.split(',').map(Number);VS.slots[i].lvl=clamp(VS.slots[i].lvl+d,0,3);saveVS();uiRefresh();},
 vsMode:a=>{VS.rules.mode=a;saveVS();uiRefresh();},
 vsTeams:a=>{VS.teams=a==='1';saveVS();uiRefresh();},
 slotTeam:a=>{const s=VS.slots[+a];s.team=s.team?0:1;saveVS();uiRefresh();},
 vsPreset:a=>{ // hazır 2v2 kurulumları
  const lv=VS.slots[2].lvl==null?2:VS.slots[2].lvl;
  VS.teams=true;
  VS.slots[0]=Object.assign(VS.slots[0],{type:'p1',team:0});
  VS.slots[1]=Object.assign(VS.slots[1],{type:a==='p2'?'p2':'cpu',team:0,lvl:lv});
  VS.slots[2]=Object.assign(VS.slots[2],{type:'cpu',team:1,lvl:lv});
  VS.slots[3]=Object.assign(VS.slots[3],{type:'cpu',team:1,lvl:lv});
  saveVS();uiRefresh();
 },
 vsNum:a=>{const [k,d]=a.split(',');const n=+d;if(k==='stocks')VS.rules.stocks=clamp(VS.rules.stocks+n,1,9);else{const opts=[1,2,3,5,7,10],i=opts.indexOf(VS.rules.time);VS.rules.time=opts[clamp((i<0?2:i)+n,0,opts.length-1)];}saveVS();uiRefresh();},
 vsItems:a=>{VS.items=a==='1';saveVS();uiRefresh();},
 vsStage:a=>{VS.stageI=+a;saveVS();uiRefresh();},
 vsStart:()=>{
  const slots=VS.slots.map(s=>Object.assign({},s));
  // aynı karakter + renk çakışmasını düzelt
  slots.forEach((s,i)=>{if(s.type==='off')return;for(let j=0;j<i;j++)if(slots[j].type!=='off'&&slots[j].ch===s.ch&&slots[j].pal===s.pal)s.pal=(s.pal+1)%3;});
  if(VS.teams){const on=slots.filter(s=>s.type!=='off');if(!on.some(s=>s.team===0)||!on.some(s=>s.team===1)){toast(t('needTeams'));return;}}
  lastCfg={type:'versus',teams:VS.teams,slots,rules:Object.assign({},VS.rules),stageI:VS.stageI,items:VS.items};startMatch(lastCfg);
 },
 sgCh:a=>{SG.ch=+a;SG.pal=0;store.set('sg',SG);uiRefresh();},
 sgPal:a=>{SG.pal=+a;store.set('sg',SG);uiRefresh();},
 sgLvl:a=>{SG.lvl=clamp(SG.lvl+(+a.split(',')[1]),0,3);store.set('sg',SG);uiRefresh();},
 sgStage:a=>{SG.stageI=+a;store.set('sg',SG);uiRefresh();},
 sgStart:mode=>{
  if(mode==='arcade'){startArcade();return;}
  if(mode==='path'){startPath();return;}
  if(mode==='survival'){
   const pool=CHARS.filter(c=>charOK(c)&&c.idx!==SG.ch);const o=pool[Math.floor(Math.random()*pool.length)];
   lastCfg={type:'survival',slots:[{type:'p1',ch:SG.ch,pal:SG.pal},{type:'cpu',ch:o.idx,pal:1,lvl:Math.max(1,SG.lvl-1)}],rules:{mode:'stock',stocks:3},stageI:SG.stageI,items:true};
   startMatch(lastCfg);return;
  }
  lastCfg={type:'training',slots:[{type:'p1',ch:SG.ch,pal:SG.pal},{type:'dummy',ch:SG.ch===1?0:1,pal:2,lvl:1}],rules:{mode:'stock',stocks:99},stageI:SG.stageI,items:false};
  startMatch(lastCfg);
 },
 arcFight:()=>startArcadeFight(),
 arcNext:()=>uiShow('arcNext'),
 openPage:()=>{if(NATIVE&&NATIVE.openUrl&&UPD.page)NATIVE.openUrl(UPD.page);},
 buyPack:a=>{if(!NATIVE)return;NATIVE.steamBuy(+a).then(ok=>{if(ok)toast(t('packBuy'),t('packWait'));setTimeout(refreshPacks,1500);});},
 pathNext:()=>startPathFight(),pathRestart:()=>startPath(),
 buy:a=>{const c=CHARS.find(x=>x.id===a);if(buyChar(a)){toast(t('newChar'),tn(c.n));uiRefresh();}else{SFX.uiBack();toast(t('needXP'));}},
 rematch:()=>{if(match&&match.type==='arcade'){startArcadeFight();return;}if(lastCfg)startMatch(lastCfg);},
 toDojo:()=>{state='menu';paused=false;uiStack=[['title']];startDemo();refreshPacks();uiShow('dojo');},
 toSetup:a=>{state='menu';paused=false;uiStack=[['title']];startDemo();if(a==='versus')uiShow('versus');else uiShow('single',a);},
 resume:()=>{paused=false;uiHide();},
 trainReset:()=>{trainingReset();paused=false;uiHide();},
 setTog:a=>{const [k,v]=a.split(',');SET[k]=v==='1';saveSet();if(k==='fullscreen'&&NATIVE)NATIVE.setFullscreen(SET.fullscreen);uiRefresh();},
 setLang:a=>{SET.lang=LANG=a;saveSet();uiRefresh();},
 bind:a=>{const [p,act,s]=a.split(',');rebind={p:+p,a:act,slot:+s,done:()=>uiRefresh()};uiRefresh();},
 bindReset:a=>{BINDS[+a]=JSON.parse(JSON.stringify(DEF_BINDS[+a]));saveBinds();uiRefresh();},
 steamHost:a=>netSteamHost(a==='1'),netQuick:()=>netQuick(),
 netTeam:a=>{const tm=+a?1:0;if(NET.role==='host'){if(teamCount(tm,0)>=2)return;NET.me.team=tm;hostBroadcastLobby();}else{NET.me.team=tm;netPick();}uiRefresh();},
 netSet:a=>{if(NET.role!=='host')return;const [k,v]=a.split(',');const S=NET.set;
  if(k==='mode')S.mode=v==='ffa'?'ffa':'teams';else if(k==='bots')S.bots=v==='1';else if(k==='botLvl')S.botLvl=clamp(S.botLvl+(+v),0,3);else if(k==='stocks')S.stocks=clamp(S.stocks+(+v),1,9);
  store.set('netSet',S);hostBroadcastLobby();uiRefresh();},steamInvite:()=>NATIVE&&NATIVE.steamInvite(),
 steamRetry:()=>{NET.steam=null;uiRefreshOnline();steamCheck(true);},
 steamList:()=>{if(!NATIVE)return;NATIVE.steamLobbies().then(l=>{NET.lobbies=l;uiRefreshOnline();});},
 steamJoin:a=>netSteamJoin(a),
 lanHost:()=>netLanHost(),
 lanJoin:()=>{const ip=(document.getElementById('ip')||{}).value||'';if(!/^[\w.:-]{1,64}$/.test(ip.trim())){NET.status=LANG==='en'?'Enter a valid IP address':'Geçerli bir IP adresi yaz';uiRefresh();return;}store.set('lastIp',ip.trim());netLanJoin(ip.trim());},
 netLeave:()=>{netLeave();uiRefresh();},
 netLeaveGame:()=>{netLeave();state='menu';fighters=null;match=null;paused=false;uiStack=[['title']];startDemo();uiShow('online');},
 netLobby:()=>{state='menu';paused=false;match=null;fighters=null;startDemo();uiStack=[['title']];uiShow('online');},
 netCh:a=>{NET.me.ch=nextCh(NET.me.ch,+a);NET.me.pal=0;netPick();uiRefresh();},
 netPal:a=>{NET.me.pal=+a;netPick();uiRefresh();},
 netStage:a=>{NET.set.stage=+a;store.set('netSet',NET.set);hostBroadcastLobby();uiRefresh();},
 netStart:()=>hostStartMatch(),
 netRematch:()=>hostStartMatch()
};
function netPick(){if(NET.role==='guest')nsend({t:'pick',nick:NET.me.nick,ch:NET.me.ch,pal:NET.me.pal,team:NET.me.team});else hostBroadcastLobby();}

UI.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled||!UI.contains(el))return;
 const f=ACTS[el.dataset.act];if(!f)return;
 initAudio();if(el.dataset.act!=='back')SFX.ui();
 f(el.dataset.arg,el);
});
UI.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.inp==='vol'){SET[el.dataset.k]=el.value/100;saveSet();const b=el.parentElement.querySelector('b');if(b)b.textContent=el.value;}
 if(el.dataset.inp==='nick'){NET.me.nick=cleanNick(el.value);store.set('nick',NET.me.nick);}
});

/* ---------- arcade ---------- */
function startArcade(){
 const d=SG.lvl,others=CHARS.filter(c=>c.id!=='oni'&&c.idx!==SG.ch).sort(()=>Math.random()-.5).slice(0,5);
 const list=others.map((c,i)=>({ch:c.idx,pal:SG.ch===c.idx?1:0,lvl:i<2?Math.max(0,d-1):i<4?d:Math.min(3,d+1),stocks:i<3?2:3,stage:i%STAGES.length}));
 list.push({ch:CHARS.findIndex(c=>c.id==='oni'),pal:0,lvl:Math.min(3,d+1),stocks:3,stage:3,boss:true});
 ARC={list,i:0,ch:SG.ch,pal:SG.pal,diff:d};
 uiStack=[['title']];uiShow('arcNext');
}
function startArcadeFight(){
 const o=ARC.list[ARC.i];
 lastCfg={type:'arcade',arc:ARC,boss:!!o.boss,slots:[{type:'p1',ch:ARC.ch,pal:ARC.pal},{type:'cpu',ch:o.ch,pal:o.pal===ARC.pal&&o.ch===ARC.ch?(o.pal+1)%3:o.pal,lvl:o.lvl}],rules:{mode:'stock',stocks:3},stageI:o.stage,items:false};
 startMatch(lastCfg);fighters[1].stocks=o.stocks;
}
/* ---------- güncelleme bildirimi ---------- */
const UPD=(()=>{const q=new URLSearchParams(location.search);return {done:q.get('updated'),need:q.get('needFull'),page:q.get('page')||''};})();
if(UPD.done)setTimeout(()=>{toast(t('updDone')+' v'+UPD.done);const n=NOTES[UPD.done];if(n)for(let i=0;i<n.length;i+=2)setTimeout(()=>toast('✨ '+t('whatsNew'),LANG==='en'?n[i+1]:n[i]),700*(i/2+1));},900);
const TIP=TIPS[Math.floor(Math.random()*TIPS.length)];
if(UPD.need)setTimeout(()=>toast(t('updNeed')+' v'+UPD.need,t('updNeedD')),900);

/* ---------- XP paketleri (Steam DLC) ---------- */
let PACKS=null;
function refreshPacks(){
 if(!NATIVE||!NATIVE.steamPacks)return;
 NATIVE.steamPacks().then(list=>{
  const before=JSON.stringify(PACKS);PACKS=list||[];
  const g=store.get('dlcGranted',[]);let got=0;
  for(const p of PACKS)if(p.owned&&p.dlc&&!g.includes(p.dlc)){g.push(p.dlc);addXP(p.xp,true);got+=p.xp;}
  if(got){store.set('dlcGranted',g);SFX.ach();toast(t('packGot'),'+'+got+' XP');}
  if((got||before!==JSON.stringify(PACKS))&&(uiScreen==='dojo'||uiScreen==='title'))uiRefresh();
 }).catch(()=>{});
}
setInterval(()=>{if(uiScreen==='dojo')refreshPacks();},4000);
function packsHtml(){
 if(!PACKS||!PACKS.length)return '';
 const g=store.get('dlcGranted',[]);
 return `<h3 class="pkh">💰 ${t('packs')}</h3><p class="muted sm">${t('packsD')}</p><div class="packs">${PACKS.map(p=>{
  const own=p.owned||g.includes(p.dlc);
  const btn=own?`<span class="ownb">✓ ${t('packOwned')}</span>`:p.canBuy?`<button class="go sm" data-act="buyPack" data-arg="${p.dlc}">${t('packBuy')}</button>`:`<span class="muted sm">${p.dlc?t('packNoSteam'):t('packSoon')}</span>`;
  return `<div class="pk ${own?'own':''}"><b>+${p.xp} XP</b><span>${esc(LANG==='en'?p.en:p.tr)}</span>${btn}</div>`;}).join('')}</div>`;
}

/* ---------- Ninja Yolu ---------- */
function startPath(){PATH={fight:0,streak:0,xpRun:0,ch:SG.ch,pal:SG.pal,start:SG.lvl};startPathFight();}
function startPathFight(){
 const P=PATH,boss=(P.fight+1)%5===0,base=Math.min(3,P.start+Math.floor(P.fight/2)),lvl=boss?Math.min(3,base+1):base;
 const pool=CHARS.filter(c=>c.id!=='oni'),oc=boss?CHARS.find(c=>c.id==='oni'):pool[Math.floor(Math.random()*pool.length)];
 const opal=oc.idx===P.ch?(P.pal+1)%3:Math.floor(Math.random()*3);
 lastCfg={type:'path',path:P,boss,slots:[{type:'p1',ch:P.ch,pal:P.pal},{type:'cpu',ch:oc.idx,pal:opal,lvl}],rules:{mode:'stock',stocks:2},stageI:-1,items:true};
 startMatch(lastCfg);fighters[1].stocks=boss?3:2;
}
function trainingReset(){if(!fighters)return;for(const f of fighters){f.pct=0;f.combo=0;}lastCombo={n:0,d:0};}

/* ---------- sonuç ---------- */
let lastInfo=null;
function showResults(info){
 lastInfo=info;
 if(match&&match.demo){startDemo();return;}
 if(match&&match.online&&NET.role==='host')hostResults(info);
 uiStack=[];uiShow('results',info);
}

/* ---- main.js ---- */
/* ===================== AÇILIŞ / DÖNGÜ ===================== */
function startDemo(){
 const pool=CHARS.filter(c=>c.id!=='oni'),a=pool[Math.floor(Math.random()*pool.length)];
 let b=pool[Math.floor(Math.random()*pool.length)];if(b===a)b=pool[(pool.indexOf(a)+1)%pool.length];
 startMatch({type:'versus',demo:true,slots:[{type:'cpu',ch:a.idx,pal:0,lvl:2},{type:'cpu',ch:b.idx,pal:1,lvl:3}],rules:{mode:'stock',stocks:3},stageI:-1,items:true});
}
function openPause(){
 if(!match||match.demo||uiScreen)return;
 if(!match.online)paused=true;
 uiStack=[];uiShow('pause');
}
function navMove(d){
 const els=[...UI.querySelectorAll('button:not([disabled]),input')].filter(e=>e.offsetParent!==null);
 if(!els.length)return;
 const cur=document.activeElement;
 if(!els.includes(cur)){els[0].focus();return;}
 const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 const v={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]}[d];
 let best=null,bs=1e9;
 for(const e of els){if(e===cur)continue;const q=e.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy;
  const p=dx*v[0]+dy*v[1];if(p<=4)continue;const s=p+Math.abs(dx*v[1]+dy*v[0])*2.2;if(s<bs){bs=s;best=e;}}
 if(best){best.focus();best.scrollIntoView({block:'nearest'});SFX.ui();}
 else if(cur.type==='range'){cur.value=+cur.value+(d==='R'?5:d==='L'?-5:0);cur.dispatchEvent(new Event('input',{bubbles:true}));}
}
function pressGame(code,padIdx){
 if(state==='guest'){for(const a of actionsFor(code,0,padIdx==null))NET.cnt[PRESS_ACTS.indexOf(a)]++;return;}
 if(!fighters||!match||match.demo)return;
 for(const f of fighters){
  if(!f.human||f.remote)continue;
  if(padIdx!=null&&f.pidx!==padIdx)continue;
  for(const a of actionsFor(code,f.pidx,padIdx==null&&f.merge))f.buf[a]=6;
 }
}
addEventListener('keydown',e=>{
 if(e.code==='Space'||e.code.startsWith('Arrow')||e.code==='Slash'||e.code==='Tab'&&!uiScreen)e.preventDefault();
 initAudio();
 if(rebind){e.preventDefault();if(e.code==='Escape'){rebind=null;uiRefresh();}else if(e.code==='Delete'||e.code==='Backspace')assignBind('');else assignBind(e.code);return;}
 keys[e.code]=true;
 if(e.code==='F11'){e.preventDefault();SET.fullscreen=!SET.fullscreen;saveSet();if(NATIVE)NATIVE.setFullscreen(SET.fullscreen);return;}
 if(uiScreen){
  const a=document.activeElement,typing=a&&a.tagName==='INPUT'&&a.type!=='range';
  if(typing){if(e.code==='Escape')a.blur();if(e.code==='Enter'&&a.id==='ip')ACTS.lanJoin();return;}
  if(e.code.startsWith('Arrow')){navMove(e.code.slice(5,6));return;}
  if(e.code==='Escape'&&!e.repeat){const b=UI.querySelector('[data-back]');if(b)b.click();}
  return;
 }
 if(e.repeat)return;
 if(e.code==='Escape'){openPause();return;}
 if(match&&match.type==='training'){if(e.code==='KeyR'){trainingReset();return;}if(e.code==='KeyT'){dummyMode=(dummyMode+1)%4;return;}}
 pressGame(e.code,null);
});
addEventListener('keyup',e=>{keys[e.code]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(state==='fight'||state==='countdown')openPause();});
addEventListener('pointerdown',()=>initAudio());
cv.addEventListener('contextmenu',e=>e.preventDefault());

function handlePadEdges(edges){
 for(const ed of edges){
  if(rebind){if(ed.btn!=null)assignBind('P'+ed.btn);continue;}
  if(uiScreen){
   const dmap={12:'U',13:'D',14:'L',15:'R'};
   if(ed.dir)navMove(ed.dir);
   else if(dmap[ed.btn])navMove(dmap[ed.btn]);
   else if(ed.btn===0){const a=document.activeElement;if(a&&UI.contains(a))a.click();}
   else if(ed.btn===1||ed.btn===9&&uiScreen==='pause'){const b=UI.querySelector('[data-back]');if(b)b.click();}
   continue;
  }
  if(ed.btn===9){openPause();continue;}
  if(ed.btn!=null)pressGame('P'+ed.btn,ed.pad);
 }
}
function tick(){
 handlePadEdges(pollPads());
 stepAmbient();
 netTick();
 if(state==='guest'){guestTick();return;}
 frameN++;
 if(!match||paused||!(state==='countdown'||state==='fight'||state==='end'))return;
 simTick();
 hostSend();
}
let acc=0,lastT=performance.now();
function frame(ts){
 acc+=Math.min(100,ts-lastT);lastT=ts;
 let n=0;while(acc>=1000/60&&n<5){tick();acc-=1000/60;n++;}
 if(n>=5)acc=0;
 render();requestAnimationFrame(frame);
}
if(NATIVE)NATIVE.setFullscreen(SET.fullscreen);
startDemo();uiShow('title');
setTimeout(refreshPacks,1500); // açılışta önceden alınmış paketleri say
requestAnimationFrame(frame);
window.__ga={refreshPacks,get PACKS(){return PACKS},getXP,buyChar,isUnlocked,get lastInfo(){return lastInfo},get state(){return state},get match(){return match},get fighters(){return fighters},startMatch,simTick,tick,render,ACTS,uiShow,get uiScreen(){return uiScreen},NET,CHARS,STAGES,set dummy(v){dummyMode=v}};

}
