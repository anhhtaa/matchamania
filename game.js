/* ===== data.js : all game data (ingredients, lines, prices) ===== */
const START_BUDGET = 10, LOW_BUDGET = 2, SAVE_VERSION = 1;

const TIN_ROWS = [
 ['saemidori','Kagoshima','Saemidori','Everyday usucha / latte','#BFE0D6','#8DB77A','bright, sweet, a little tangy',4,2,3,2,4,0.40,0],
 ['yabukita','Shizuoka','Yabukita','Latte & baking','#A9C79B','#7FB35A','herbal, bittersweet, bold in milk',3,4,2,3,5,0.35,0],
 ['asahi','Nishio','Asahi','Usucha','#F6E7C8','#B9D69A','creamy, soft, mild umami',4,2,3,5,2,0.55,0],
 ['samidori','Uji','Samidori','Usucha','#D5E6B8','#84AA62','umami, sweet, hint of citrus',4,2,4,3,3,0.65,0],
 ['gokou','Uji','Gokou','Top-grade usucha','#E4DDF5','#A6CF7E','elegant sweet, long finish, barely bitter',5,1,4,4,2,0.80,0],
 ['okumidori','Uji','Okumidori','Koicha (thick tea)','#F6D5D8','#7C9F5E','rich, creamy, savory like nori',4,2,5,5,2,1.00,0],
 ['hikari','Uji','Hikari','Limited, first harvest','#EDE8F7','#9CCB86','silky, floral, sweet',5,1,4,5,1,1.20,60],
 ['ichibancha','Uji','Ichibancha','Sample, 15 g','#DDF0C8','#8FC770','bright, sweet, fresh-cut grass',4,2,3,3,4,1.20,40]];
const TINS = TIN_ROWS.map(([id,region,cult,grade,tin,pow,note,sweet,bitter,umami,creamy,grassy,price,unlock]) =>
  ({id,region,cult,name:region+' · '+cult,grade,tin,pow,note,sweet,bitter,umami,creamy,grassy,price,unlock}));

/* id, name, short, color, band, sweet, creamy, foam, $/100ml, line */
const MILK_ROWS = [
 ['water','Cold water','Water','#E4EEF2','#BFE0D6',0,0,.35,0,'clean, little foam'],
 ['whole','Whole milk','Whole','#FBF6EA','#9CC3E6',1.5,3,1,.45,'rich and creamy'],
 ['nonfat','Non-fat milk','Non-fat','#EEF3F6','#CFE6F7',1.2,1,.8,.45,'light, bitter shows'],
 ['lf','Lactose-free','Lact-free','#FFF8E1','#F2C879',1.8,3,1,.45,'creamy, a bit sweeter'],
 ['oat','Oat milk','Oat','#EBDDBF','#E3C48E',2.5,3,.9,.60,'sweet and round'],
 ['almond','Almond milk','Almond','#F3E3D3','#E8B7A0',.8,1.2,.55,.70,'light and nutty'],
 ['soy','Soy milk','Soy','#F2EBC8','#E6D58C',.8,2,.85,.60,'earthy, foams well'],
 ['coconut','Coconut milk','Coconut','#F7F7F2','#D8EBD0',1.5,3.5,.5,.70,'rich and tropical']];
const MILKS = MILK_ROWS.map(([id,name,short,color,band,sweet,creamy,foam,price,line]) => ({id,name,short,color,band,sweet,creamy,foam,price,line}));
const milkById = id => MILKS.find(m => m.id === id);

/* id, name, group, color, sweet, tag, $/pump */
const SYRUP_ROWS = [
 ['earlgrey','Earl Grey','Tea & floral','#B9A98E',1,'bergamot, citrusy',.20],['lavender','Lavender','Tea & floral','#CDB8E6',.9,'soft floral calm',.15],
 ['rose','Rose','Tea & floral','#F4B6C8',.9,'perfumey petals',.15],['osmanthus','Osmanthus','Tea & floral','#F2C879',1,'apricot blossom',.20],
 ['sakura','Sakura','Tea & floral','#F8C9D6',.9,'cherry blossom',.20],['jasmine','Jasmine','Tea & floral','#E8F0C8',.9,'light and fragrant',.15],
 ['honey','Honey','Sweet classics','#EBC252',1,'golden, floral',.15],['hothoney','Hot honey','Sweet classics','#E58B3A',1,'sweet with heat',.20],
 ['brownsugar','Brown sugar','Sweet classics','#B8865B',1.1,'caramel, molasses',.15],['kuromitsu','Kuromitsu','Sweet classics','#6E4E3A',1.1,'black sugar, smoky',.20],
 ['vanilla','Vanilla','Sweet classics','#F6E7C8',1,'warm, creamy',.15],['caramel','Caramel','Sweet classics','#D29A4E',1.2,'buttery',.15],
 ['maple','Maple','Sweet classics','#C98A4B',1.1,'woody sweet',.15],['whitechoc','White chocolate','Sweet classics','#F3E8D6',1.2,'very sweet, milky',.15],
 ['hazelnut','Hazelnut','Sweet classics','#B98B63',1,'toasty nutty',.20],
 ['cinnamon','Cinnamon','Warm spice','#C77B4A',.9,'warm, cozy',.15],['cardamom','Cardamom','Warm spice','#C9B48A',.9,'sweet spice',.20],['gingerhoney','Ginger honey','Warm spice','#E2B04A',1,'zingy, warming',.20],
 ['ube','Ube','Asian favorites','#B9A0D8',1,'creamy purple yam',.20],['pandan','Pandan','Asian favorites','#9BC98B',1,'vanilla-coconut',.20],
 ['sesame','Black sesame','Asian favorites','#6E6A66',.9,'nutty roasted',.20],['redbean','Red bean','Asian favorites','#B5655B',.9,'mellow, sweet beans',.15],
 ['yuzu','Yuzu','Asian favorites','#F2DE7A',.9,'bright citrus',.20],['lychee','Lychee','Asian favorites','#F6D9DD',1,'floral fruity',.15],['hojicha','Hojicha','Asian favorites','#A67B5B',.8,'roasty, toasty',.20],
 ['strawberry','Strawberry','Fruit','#F2A7B5',1,'jammy, sweet',.15],['blueberry','Blueberry','Fruit','#8C94D6',1,'tart berry',.15],['mango','Mango','Fruit','#F6B64A',1,'tropical, ripe',.15],
 ['banana','Banana','Fruit','#F4E08A',1,'creamy, candy-like',.15],['peach','Peach','Fruit','#F8C3A0',1,'soft and juicy',.15],['coconutsyr','Coconut','Fruit','#F4F1E8',.9,'sunny, creamy',.15]];
const SYRUPS = SYRUP_ROWS.map(([id,name,group,color,sweet,tag,price]) => ({id,name,group,color,sweet,tag,price}));
const syrById = id => SYRUPS.find(s => s.id === id);

/* id, name, short, color, sweet, creamy, tag */
const FOAM_ROWS = [
 ['matchafoam','Matcha foam','Matcha','#CFE3B5',1,2.5,'earthy, sweet cream'],['seasalt','Sea salt cream','Sea Salt Cream','#F6F1E1',.8,3,'salty-sweet'],
 ['vanillacream','Vanilla sweet cream','Vanilla Cream','#FBF3DA',1.3,3,'vanilla, silky'],['earlgreycream','Earl Grey cream','Earl Grey Cream','#E2D8C4',1.1,3,'bergamot cream'],
 ['honeycream','Honey cream','Honey Cream','#F4E3B0',1.3,3,'golden, silky'],['ubefoam','Ube foam','Ube','#D9C3EE',1.2,3,'purple yam, nutty'],
 ['strawfoam','Strawberry foam','Strawberry','#F8C9D2',1.4,2.5,'fruity cream'],['cookiefoam','Cookie butter foam','Cookie Butter','#E3C097',1.5,3,'spiced biscuit'],
 ['cocofoam','Coconut cream (vegan)','Coconut Cream','#F7F7F2',.9,3.5,'tropical, rich'],['whitecfoam','White chocolate foam','White Choc','#F3E8D6',1.6,3,'dessert sweet'],
 ['chocfoam','Chocolate cream foam','Chocolate Cream','#9A6B4F',1.4,3,'cocoa cream'],
 ['softserve','Vanilla soft-serve','Vanilla Soft-serve','#FFF4D6',1.4,3.2,'cold, creamy swirl'],['matchaserve','Matcha soft-serve','Matcha Soft-serve','#B5D98A',1.2,3.2,'green, creamy swirl'],
 ['whipcream','Whipped cream','Whipped Cream','#FFFDF6',1.2,3.2,'light, airy swirl'],['matchawhip','Matcha whipped cream','Matcha Whip','#B5D98A',1.1,3.2,'green, soft swirl'],
 ['strawwhip','Strawberry whipped cream','Strawberry Whip','#F8C9D2',1.4,3,'pink, fruity swirl'],['chocwhip','Chocolate whipped cream','Choc Whip','#B48565',1.4,3,'cocoa swirl'],['honeywhip','Honey whipped cream','Honey Whip','#F6E3A8',1.3,3,'golden swirl']];
const FOAMS = FOAM_ROWS.map(([id,name,short,color,sweet,creamy,tag]) => ({id,name,short,color,sweet,creamy,tag}));
const foamById = id => FOAMS.find(f => f.id === id);

/* id, name, short, color, tag */
const TOP_ROWS = [
 ['cinnamonpow','Cinnamon powder','Cinnamon','#B5683C','warm spice'],['cocoa','Cocoa dust','Cocoa','#5A3A2A','bittersweet cocoa'],['dust','Matcha dust','Matcha Dust','#8DB77A','grassy finish'],
 ['coconut','Toasted coconut','Toasted Coconut','#EFE2C2','toasty coconut'],['sesame','Black sesame','Black Sesame','#4A4543','nutty'],['salt','Sea salt flakes','Sea Salt','#FFFFFF','salty pop'],
 ['cookie','Cookie crumbs','Cookie Crumbs','#B98B5E','spiced biscuit'],['choccookie','Chocolate cookie crumbs','Choc Crumbs','#4B3F3A','chocolatey crunch'],
 ['strawdry','Freeze-dried strawberry','Dried Strawberry','#E86F83','tart fruit'],['pistachio','Crushed pistachio','Pistachio','#9DBE6A','green, nutty'],
 ['rosepetal','Dried rose petals','Rose Petals','#D96A8A','floral'],['bananachip','Banana chips','Banana Chips','#E8C95A','crunchy sweet'],['boba','Boba pearls','Boba','#3B2F2B','chewy brown sugar']];
const TOPS = TOP_ROWS.map(([id,name,short,color,tag]) => ({id,name,short,color,tag}));
const topById = id => TOPS.find(t => t.id === id);

/* Extras tray. kind pour = hold to pour (ml per second), pump = tap (ml per tap). price per ml-unit noted in cost() */
const EXTRA_ROWS = [
 ['espresso','Espresso shot','Espresso','#4A3226','pour',30,.02,'bold coffee, bitter'],['tonic','Tonic water','Tonic','#E9F2F4','pour',50,.003,'fizzy, bittersweet'],
 ['coconutwater','Coconut water','Coconut Water','#F0F0E6','pour',50,.004,'light, sweet, tropical'],
 ['strawpuree','Strawberry puree','Strawberry Puree','#F0657A','pump',15,.013,'real fruit, jammy'],['mangopuree','Mango puree','Mango Puree','#F6B64A','pump',15,.013,'ripe, tropical'],
 ['blueberrypuree','Blueberry puree','Blueberry Puree','#6C6FD0','pump',15,.013,'tart berry'],['bananapuree','Banana puree','Banana Puree','#F4E08A','pump',15,.013,'creamy, candy-like'],
 ['pistachiosauce','Pistachio sauce','Pistachio Sauce','#A9C97B','pump',10,.02,'nutty, sweet'],['chocsauce','Chocolate sauce','Chocolate Sauce','#5A3A2A','pump',10,.015,'rich cocoa'],
 ['lemonade','Lemonade','Lemonade','#F6E58A','pour',50,.004,'tart, sunny'],['orangejuice','Orange juice','Orange Juice','#F5A53B','pour',50,.005,'sweet citrus'],
 ['watermelon','Watermelon juice','Watermelon','#F0657A','pour',30,.006,'fresh, juicy'],['sparkling','Sparkling water','Sparkling Water','#EAF4F6','pour',30,.002,'fizzy, clean']];
const EXTRAS = EXTRA_ROWS.map(([id,name,short,color,kind,amt,price,tag]) => ({id,name,short,color,kind,amt,price,tag}));
const extraById = id => EXTRAS.find(e => e.id === id);

/* ---------- voice lines (random, 6+ each) ---------- */
const STAR_LINES = {
 5:["Perfect!","Best matcha ever!","Café-level magic!","I'm framing this one.","Ten out of five!","Chef's kiss!"],
 4:["So good.","Really nice!","Ooh, yes.","That hits the spot.","Smooth and tasty.","Almost perfect!"],
 3:["Nice!","Pretty good.","Solid cup.","Not bad at all.","I'd drink it again.","Getting there!"],
 2:["Hmm.","It's okay...","Needs a little work.","Close, but not yet.","Interesting...","Room to improve."],
 1:["Water, please?","Uh... wow.","We don't speak of this.","Back to practice.","Brave attempt.","My tastebuds are confused."]};
const CAUSE_LINES = {
 clash:["Those flavors are fighting each other.","Hmm, that combination is confusing.","The flavors do not go together for me."],
 busy:["So many flavors! Keep it simple next time.","Too much going on in this cup.","Pick one or two flavors and let them shine."],
 pairs:["The flavors go so well together!","What a lovely combination.","Matcha and that flavor are a perfect match."],
 needsweet:["It is a bit too bitter. A little sweetness would help.","Strong and bitter. Add some syrup next time.","The bitterness needs some sweet to balance it."],
 toosweet:["That is too sweet for this matcha.","The sweetness is covering the matcha.","Less syrup, please. It is too sweet."],
 hot:["Tastes scorched. Use cooler water.","A bit burnt. Aim for about 80°C water.","Too hot, so the matcha turned bitter."],
 off:["Not quite what I wanted.","It is okay, but not a great matcha.","Needs better balance. Try about 3 g matcha, 100 ml water, 100 ml milk."],
 bitter:["Too bitter!","Whoa, so bitter!","Bitter face activated.","Add milk next time.","Bitter bite!","Ouch, bitter!"],
 sweet:["So sweet!","Sugar overload!","My teeth hurt!","Sweet tooth won.","Way too sweet!","Dessert, not tea!"],
 weak:["Tastes like milk.","Where's the matcha?","Needs more matcha.","So mild...","A whisper of green.","Pale and shy."],
 strong:["Whoa, strong!","Matcha punch!","Bold! Very bold.","That woke me up.","Intense!","Strong like thunder."],
 lumps:["Chunky! Sift it.","Crunchy bits?!","Was this sifted?","Lumps everywhere!","Powder clumps!","Furui next time!"],
 silky:["Silky!","Smooth as silk.","So velvety!","What a foam!","Creamy cloud!","Silky perfection."]};
const WASTE_TITLES = ["WAIT!","HEY!","REALLY?","NOOO!","OH NO!"];
const WASTE_LINES = ["A tea farmer sighed.","The whisk is judging you.","Uji grandma gasped.","The tin is crying.","Matcha will remember this.","The sifter is shocked.","Somewhere, a tea leaf wept.","That was a good scoop!"];
const NAMES = ['Zuri','Amara','Mateo','Priya','Kai','Noor','Sofia','Hiro','Lina','Omar','Aiko','Tariq','Mei','Joon','Ana','Kofi','Yara','Leo','Ines','Dev'];
if(typeof module !== 'undefined') module.exports = {START_BUDGET, LOW_BUDGET, TINS, MILKS, SYRUPS, FOAMS, TOPS, EXTRAS, STAR_LINES, CAUSE_LINES, WASTE_LINES, milkById, syrById, foamById, topById, extraById};

/* ===== logic.js : costs, flavor engine, real-drink recipes, rewards, save files (no DOM) ===== */
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const rnd = a => a[Math.floor(Math.random()*a.length)];
const money = n => '$' + (Math.round(n*100)/100).toFixed(2);
const STARTERS = {chawan:'raku', furui:'steel', chasen:'natural', chashaku:'bamboo'};

/* ---------- costs (only wasted things are charged) ---------- */
const COST = {
  matcha:(g,tin) => g*tin.price,
  milk:(id,ml) => ml/100*milkById(id).price,
  syrup:id => syrById(id).price,
  foam:d => d*0.40,
  top:n => n/17*0.10,
  extra:(id,amt) => { const e = extraById(id); return e.kind === 'pump' ? e.price*e.amt : e.price*amt; }
};

/* ---------- describing a drink from the glass ---------- */
function describe(gl, w, tin){
  const poured = gl.poured, total = gl.layers.reduce((a,l) => a+l.ml, 0);
  const milkMl = {...gl.milkMl}; const bm = w.mode === 'cold' && w.liquid !== 'water' ? w.liquid : null;
  if(bm) milkMl[bm] = (milkMl[bm]||0) + poured;
  const milk = Object.values(milkMl).reduce((a,b) => a+b, 0);
  const ex = gl.extras || {}, pumps = gl.pumps || {};
  const pumpsTotal = Object.values(pumps).reduce((a,b) => a+b, 0);
  const grams = w.grams*(w.ml ? poured/w.ml : 0);
  const foamIds = Object.entries(gl.foamParts||{}).filter(([,v]) => v > 0.05).map(([k]) => k);
  const onlyBase = milk < 1 && !pumpsTotal && !Object.keys(ex).length && gl.foamDepth < .05 && !Object.keys(gl.tops||{}).length && !(gl.layers.some(l => l.type.startsWith('milk')));
  return {tin, w, mode:gl.mode, grams, poured, total, milk, milkMl, pumps, pumpsTotal, ex, tops:gl.tops||{}, ice:gl.ice, foamD:gl.foamDepth, foamIds, foamParts:gl.foamParts||{},
          hot:w.mode === 'hot', avgTemp:w.avgTemp||0, conc:total ? grams/(total + (gl.mode==='iced' ? gl.ice*8 : 0))*100 : 0, onlyBase, order:gl.layers.map(l => l.type), lumps:w.lumps||0, fine:w.fine||0, bitterHot:w.bitter||0};
}
const pc = (D,id) => D.pumps[id]||0, ex = (D,id) => D.ex[id]||0, hasFoam = (D,id) => D.foamIds.includes(id) && D.foamD >= .3;
const SWEET_SYR = ['honey','vanilla','brownsugar','maple','caramel','kuromitsu','hothoney'];

/* ---------- real drinks: first check is the signature, the rest are tolerances ---------- */
const IC = D => D.mode === 'iced', NOMILK = D => D.milk < 1, ICE2 = D => D.ice >= 2, ANYWHIP = D => D.foamD >= .5 && D.foamIds.some(f => /whip|serve/.test(f));
const RECIPES = [
 {id:'watermelon', name:'Watermelon Sparkling Matcha', era:'cafe', hint:'watermelon + sparkling water + matcha', checks:[['watermelon juice',D => ex(D,'watermelon') >= 60],['sparkling water',D => ex(D,'sparkling') >= 60],['no milk',NOMILK],['ice',ICE2]]},
 {id:'mangotonic', name:'Mango Matcha Tonic', era:'cafe', hint:'tonic + mango + matcha, no milk', checks:[['tonic water',D => ex(D,'tonic') >= 100],['mango',D => ex(D,'mangopuree') >= 15 || pc(D,'mango') >= 2],['no milk',NOMILK],['ice',ICE2]]},
 {id:'lemonade', name:'Matcha Lemonade', era:'cafe', hint:'matcha over lemonade and ice', checks:[['lemonade',D => ex(D,'lemonade') >= 100],['no milk',NOMILK],['ice',ICE2]]},
 {id:'orange', name:'Matcha Orange', era:'cafe', hint:'matcha over orange juice and ice', checks:[['orange juice',D => ex(D,'orangejuice') >= 80],['no milk',NOMILK],['ice',ICE2]]},
 {id:'yuzuginger', name:'Matcha Yuzu Ginger Tea', era:'cafe', hint:'hot tea with yuzu and ginger honey', checks:[['yuzu',D => pc(D,'yuzu') >= 1],['ginger honey',D => pc(D,'gingerhoney') >= 1],['no milk',NOMILK],['hot',D => D.mode === 'hot']]},
 {id:'float', name:'Matcha Float', era:'cafe', hint:'soft-serve floating on iced matcha', checks:[['soft-serve on top',D => D.foamD >= .5 && (hasFoam(D,'softserve') || hasFoam(D,'matchaserve'))],['iced',IC]]},
 {id:'oreo', name:"Cookies & Cream Matcha", era:'cafe', hint:'whipped cream + chocolate cookie crumbs', checks:[['whipped cream',ANYWHIP],['chocolate cookie crumbs',D => (D.tops.choccookie||0) > 0],['milk',D => D.milk >= 100]]},
 {id:'frappe', name:'Matcha Frapp\u00E9', era:'cafe', hint:'icy, creamy, topped with whipped cream', checks:[['whipped cream on top',ANYWHIP],['lots of ice',D => D.ice >= 4],['milk',D => D.milk >= 100]]},
 {id:'bobalatte', name:'Brown Sugar Boba Matcha Latte', era:'cafe', styled:true, hint:'brown sugar + boba + milk', checks:[['boba',D => (D.tops.boba||0) > 0],['brown sugar',D => pc(D,'brownsugar') >= 1 || pc(D,'kuromitsu') >= 1],['milk',D => D.milk >= 100]]},
 {id:'brownsugar', name:'Brown Sugar Matcha Latte', era:'cafe', styled:true, hint:'brown sugar syrup + milk + matcha', checks:[['brown sugar',D => pc(D,'brownsugar') >= 2 || pc(D,'kuromitsu') >= 2],['milk',D => D.milk >= 100],['matcha',D => D.grams > .5]]},
 {id:'mango', name:'Mango Matcha Latte', era:'cafe', styled:true, hint:'mango puree + milk + matcha', checks:[['mango',D => ex(D,'mangopuree') >= 15 || pc(D,'mango') >= 2],['milk',D => D.milk >= 100]]},
 {id:'blueberry', name:'Blueberry Matcha Latte', era:'cafe', styled:true, hint:'blueberry puree + milk + matcha', checks:[['blueberry',D => ex(D,'blueberrypuree') >= 15 || pc(D,'blueberry') >= 2],['milk',D => D.milk >= 100]]},
 {id:'sesame', name:'Black Sesame Matcha Latte', era:'cafe', styled:true, hint:'black sesame + milk + matcha', checks:[['black sesame',D => pc(D,'sesame') >= 2 || (D.tops.sesame||0) > 0],['milk',D => D.milk >= 100]]},
 {id:'hojicha', name:'Hojicha Matcha Latte', era:'cafe', styled:true, hint:'roasty hojicha + milk + matcha', checks:[['hojicha',D => pc(D,'hojicha') >= 2],['milk',D => D.milk >= 100]]},
 {id:'lavender', name:'Lavender Matcha Latte', era:'cafe', styled:true, hint:'lavender + milk + matcha', checks:[['lavender',D => pc(D,'lavender') >= 2],['milk',D => D.milk >= 100]]},
 {id:'banana', name:'Banana Matcha Latte', era:'cafe', styled:true, hint:'banana + milk + matcha', checks:[['banana',D => pc(D,'banana') >= 2 || ex(D,'bananapuree') >= 15],['milk',D => D.milk >= 100]]},
 {id:'oatlatte', name:'Matcha Oat Latte', era:'cafe', styled:true, hint:'plain matcha with oat milk', checks:[['oat milk',D => (D.milkMl.oat||0) >= 100],['plain',D => !D.pumpsTotal && !Object.keys(D.ex).length && D.foamD < .3]]},
 {id:'dubai', name:'Dubai-Style Matcha', era:'trend', styled:true, hint:'pistachio + chocolate cream', checks:[['pistachio sauce (2 pumps)',D => ex(D,'pistachiosauce') >= 20],['chocolate cream foam',D => hasFoam(D,'chocfoam')],['milk',D => D.milk >= 100],['iced',D => D.mode === 'iced']]},
 {id:'dirty', name:'Dirty Matcha', era:'trend', styled:true, hint:'matcha latte + espresso on top', checks:[['espresso',D => ex(D,'espresso') >= 30],['milk',D => D.milk >= 100],['matcha',D => D.grams > .5]]},
 {id:'tonic', name:'Matcha Tonic', era:'trend', hint:'matcha over tonic and ice, no milk', checks:[['tonic water',D => ex(D,'tonic') >= 100],['no milk',D => D.milk < 1],['ice',D => D.ice >= 2],['matcha on top',D => D.order[D.order.length-1] === 'matcha' || D.order.includes('matcha')]]},
 {id:'strawberry', name:'Strawberry Matcha', era:'trend', styled:true, hint:'strawberry + milk + matcha', checks:[['strawberry',D => ex(D,'strawpuree') >= 15 || pc(D,'strawberry') >= 2 || hasFoam(D,'strawfoam')],['milk',D => D.milk >= 100],['matcha',D => D.grams > .5]]},
 {id:'ube', name:'Ube Matcha Latte', era:'trend', styled:true, hint:'ube + matcha latte', checks:[['ube',D => pc(D,'ube') >= 2 || hasFoam(D,'ubefoam')],['milk',D => D.milk >= 100]]},
 {id:'earlgrey', name:'Earl Grey Matcha Latte', era:'trend', styled:true, hint:'Earl Grey + matcha latte', checks:[['Earl Grey',D => pc(D,'earlgrey') >= 2 || hasFoam(D,'earlgreycream')],['milk',D => D.milk >= 100]]},
 {id:'honeycin', name:'Honey Cinnamon Matcha', era:'trend', styled:true, hint:'honey + cinnamon on top', checks:[['honey',D => pc(D,'honey') >= 1],['cinnamon',D => (D.tops.cinnamonpow||0) > 0 || pc(D,'cinnamon') >= 1],['milk',D => D.milk >= 100]]},
 {id:'cloud', name:'Cloud Matcha', era:'trend', styled:true, hint:'a floating cream on top', checks:[['cream on top',D => D.foamD >= .5 && D.foamIds.some(f => ['cocofoam','ubefoam','vanillacream','honeycream','whitecfoam','earlgreycream','matchafoam','seasalt','whipcream','matchawhip','honeywhip'].includes(f))],['base',D => D.milk >= 100 || ex(D,'coconutwater') >= 100]]},
 {id:'coconut', name:'Coconut Matcha', era:'trend', styled:true, hint:'coconut milk or water', checks:[['coconut',D => (D.milkMl.coconut||0) >= 100 || ex(D,'coconutwater') >= 100 || pc(D,'coconutsyr') >= 2],['matcha',D => D.grams > .5]]},
 {id:'pistachio', name:'Pistachio Matcha Latte', era:'cafe', styled:true, hint:'pistachio + milk + matcha', checks:[['pistachio',D => ex(D,'pistachiosauce') >= 10 || (D.tops.pistachio||0) > 0],['milk',D => D.milk >= 100]]},
 {id:'sweetlatte', name:'Sweet Matcha Latte', era:'classic', styled:true, hint:'a latte with one sweet syrup', checks:[['sweet syrup',D => SWEET_SYR.some(s => pc(D,s) >= 1)],['milk',D => D.milk >= 100],['no extras',D => !Object.keys(D.ex).length]]},
 {id:'icedlatte', name:'Iced Matcha Latte', era:'classic', hint:'matcha, cold milk and ice', checks:[['iced',D => D.mode === 'iced' && D.ice >= 2],['milk',D => D.milk >= 120],['plain',D => !D.pumpsTotal && !Object.keys(D.ex).length && D.foamD < .3]]},
 {id:'hotlatte', name:'Hot Matcha Latte', era:'classic', hint:'matcha and steamed milk', checks:[['hot',D => D.mode === 'hot'],['milk',D => D.milk >= 150],['plain',D => !D.pumpsTotal && !Object.keys(D.ex).length && D.foamD < .3]]},
 {id:'shot', name:'Matcha Shot', era:'classic', hint:'a small, strong concentrate', checks:[['only matcha',D => D.onlyBase],['small',D => D.total <= 45],['grams',D => D.grams >= .8 && D.grams <= 2.6]]},
 {id:'koicha', name:'Koicha (thick tea)', era:'traditional', hint:'4 g in 30-40 ml, hot, no milk', checks:[['only matcha',D => D.onlyBase],['thick',D => D.total <= 60 && D.grams >= 3],['hot whisk',D => D.hot]]},
 {id:'usucha', name:'Usucha (thin tea)', era:'traditional', hint:'2 g in 70 ml, hot, no milk', checks:[['only matcha',D => D.onlyBase],['thin',D => D.total >= 55 && D.total <= 115 && D.grams >= 1.2 && D.grams <= 3.3],['hot whisk',D => D.hot]]}
];
function matchRecipe(D){
  if(!D || D.grams < .3) return {recipe:null, hint:null};
  for(const r of RECIPES){ if(r.checks.every(([,f]) => f(D))) return {recipe:r, hint:null}; }
  let best = null;                                           // almost-match: signature passes, exactly one other check fails
  for(const r of RECIPES){ const fails = r.checks.filter(([,f]) => !f(D)); if(r.checks[0][1](D) && fails.length === 1 && !best) best = `${r.name} ${(typeof G !== 'undefined' && G && G.lang === 'vi') ? 'cần' : 'needs'} ${fails[0][0]}`; }
  return {recipe:null, hint:best};
}
const REAL_SETS = {traditional:['usucha','koicha'], classic:['hotlatte','icedlatte','sweetlatte','shot'], trend:['dirty','tonic','strawberry','ube','earlgrey','honeycin','cloud','coconut','dubai'],
  cafe:['watermelon','mangotonic','lemonade','orange','yuzuginger','float','oreo','frappe','bobalatte','brownsugar','mango','blueberry','sesame','hojicha','lavender','banana','oatlatte','pistachio']};
const SET_BONUS = {traditional:2, classic:3, trend:6, cafe:12};

/* ---------- naming ---------- */
function drinkName(D, rec, lang){
  const vi = (lang || (typeof G !== 'undefined' && G && G.lang)) === 'vi';
  const style = D.mode === 'iced' ? 'Iced' : 'Hot', styleVi = D.mode === 'iced' ? 'đá' : 'nóng';
  if(rec) return rec.styled ? (vi ? (/\)\s*$/.test(rec.name) ? `${rec.name} – ${styleVi}` : `${rec.name} (${styleVi})`) : `${style} ${rec.name}`) : rec.name;
  if(D.onlyBase) return vi ? (D.hot ? 'Trà matcha' : 'Matcha đá') : (D.hot ? 'Matcha Tea' : `${style} Matcha`);
  const syr = Object.entries(D.pumps).sort((a,b) => b[1]-a[1]).slice(0,2).map(([id]) => syrById(id).name);
  const mk = Object.entries(D.milkMl).sort((a,b) => b[1]-a[1])[0], mkn = mk && mk[0] !== 'whole' ? milkById(mk[0]).short + ' ' : '';
  const foam = D.foamD > .1 ? foamById(Object.entries(D.foamParts).sort((a,b) => b[1]-a[1])[0][0]) : null;
  const top = Object.entries(D.tops).sort((a,b) => b[1]-a[1])[0]; const tp = top ? topById(top[0]) : null;
  if(vi){
    let n = `Matcha${D.milk >= 5 ? ' Latte' : ''} ${mkn}${syr.length ? syr.join(' & ') + ' ' : ''}(${styleVi})`.replace(/\s+/g, ' ');
    if(foam) n += /^kem/i.test(foam.short) ? ` với ${foam.short}` : ` với bọt ${foam.short}`;
    if(tp) n += ` & ${tp.short}`;
    return n;
  }
  let n = `${style} ${syr.length ? syr.join(' & ')+' ' : ''}${mkn}Matcha${D.milk >= 5 ? ' Latte' : ''}`;
  if(foam) n += ` with ${foam.short}${/Cream$/.test(foam.short) ? '' : ' Foam'}`;
  if(tp) n += ` & ${tp.short}`;
  return n;
}
/* a drink is named in both languages when it is made, so the journal can show either one later */
const namesBoth = (D, rec) => (typeof G === 'undefined' || !G)
  ? {en:drinkName(D, rec, 'en'), vi:drinkName(D, rec, 'en')}
  : {en:withLang('en', () => drinkName(D, rec, 'en')), vi:withLang('vi', () => drinkName(D, rec, 'vi'))};

/* ---------- flavor engine (0-10 scores) ---------- */
function flavor(D){
  const t = D.tin, total = Math.max(1,D.total), cN = D.conc/1.1, share = D.milk/total, f = D.foamD;
  let sw = 0, cr = 0; Object.entries(D.milkMl).forEach(([id,ml]) => { const k = milkById(id); sw += k.sweet*ml; cr += k.creamy*ml; });
  const aSw = D.milk ? sw/D.milk : 0, aCr = D.milk ? cr/D.milk : 0;
  const syrSweet = Object.entries(D.pumps).reduce((a,[id,n]) => a+n*syrById(id).sweet, 0);
  const pt = Object.values(D.foamParts).reduce((a,b) => a+b, 0) || 1;
  const fSw = Object.entries(D.foamParts).reduce((a,[id,v]) => a+foamById(id).sweet*v/pt, 0), fCr = Object.entries(D.foamParts).reduce((a,[id,v]) => a+foamById(id).creamy*v/pt, 0);
  const esp = ex(D,'espresso')/30, tonic = ex(D,'tonic')/100 + (ex(D,'lemonade') + ex(D,'orangejuice') + ex(D,'watermelon'))/110, purees = Object.entries(D.ex).filter(([id]) => /puree/.test(id)).reduce((a,[,v]) => a+v, 0)/15, sauces = (ex(D,'pistachiosauce')+ex(D,'chocsauce'))/10;
  const traditional = D.onlyBase;
  const sweet = clamp(t.sweet*0.5*cN*(traditional ? .5 : 1) + share*aSw*1.6 + syrSweet*0.9 + f*fSw*2 + purees*0.8 + sauces*0.9 + tonic*0.8, 0, 10);
  const bitter = clamp(t.bitter*1.3*cN*(traditional ? .6 : 1) + D.bitterHot*3 + esp*2.2 + tonic*0.6 + (D.milkMl.nonfat ? .8*D.milkMl.nonfat/total : 0) - share*aCr*0.8 - Math.min(2.5, (syrSweet+purees)*0.35) + (D.lumps > 1 ? .5 : 0), 0, 10);
  const umami = clamp(t.umami*1.2*cN*(traditional ? .6 : 1) - share*0.8, 0, 10);
  const creamy = clamp(t.creamy*0.5*cN*(traditional ? .6 : 1) + share*aCr*2.2 + f*fCr*2.5 + D.fine*0.8, 0, 10);
  const grassy = clamp(t.grassy*1.3*cN*(traditional ? .6 : 1) - share*1.4 - Math.min(1.5, syrSweet*0.2), 0, 10);
  const bitterRaw = clamp(bitter + Math.min(2.5, (syrSweet+purees)*0.35), 0, 10);
  return {sweet,bitter,bitterRaw,umami,creamy,grassy};
}
const strengthWord = c => c < .5 ? 'very weak' : c < .8 ? 'mild' : c <= 1.6 ? 'balanced' : c < 2.2 ? 'strong' : 'very strong';

/* ---------- judging the finished drink ---------- */
/* ---------- flavor harmony ----------
   Every ingredient belongs to a flavor family. Real matcha guides say: pick one star flavor and one supporting flavor,
   vanilla, berries, lavender, coconut, honey, brown sugar, rose and yuzu suit matcha, and clashing or unrelated
   flavors (strawberry with chocolate, citrus with milk, fruit with coffee) fight each other. */
const FLAVOR_FAM = {
  'syr:honey':['honey'], 'syr:hothoney':['honey','spice'], 'syr:brownsugar':['caramel'], 'syr:kuromitsu':['caramel'], 'syr:maple':['caramel'], 'syr:vanilla':['vanilla'], 'syr:caramel':['caramel'],
  'syr:whitechoc':['choc'], 'syr:hazelnut':['nutty'], 'syr:cinnamon':['spice'], 'syr:cardamom':['spice'], 'syr:gingerhoney':['honey','spice'], 'syr:ube':['asian'], 'syr:pandan':['asian','coconut'],
  'syr:sesame':['nutty','asian'], 'syr:redbean':['asian'], 'syr:yuzu':['citrus'], 'syr:lychee':['tropical','floral'], 'syr:hojicha':['tea'], 'syr:strawberry':['berry'], 'syr:blueberry':['berry'],
  'syr:mango':['tropical'], 'syr:banana':['tropical'], 'syr:peach':['tropical'], 'syr:coconutsyr':['coconut'], 'syr:earlgrey':['tea'], 'syr:lavender':['floral'], 'syr:rose':['floral'],
  'syr:osmanthus':['floral'], 'syr:sakura':['floral'], 'syr:jasmine':['floral','tea'],
  'foam:matchafoam':['matcha'], 'foam:seasalt':['salty'], 'foam:vanillacream':['vanilla'], 'foam:earlgreycream':['tea'], 'foam:honeycream':['honey'], 'foam:ubefoam':['asian'], 'foam:strawfoam':['berry'],
  'foam:cookiefoam':['caramel'], 'foam:cocofoam':['coconut'], 'foam:whitecfoam':['choc'], 'foam:chocfoam':['choc'],
  'top:cinnamonpow':['spice'], 'top:cocoa':['choc'], 'top:dust':['matcha'], 'top:coconut':['coconut'], 'top:sesame':['nutty','asian'], 'top:salt':['salty'], 'top:cookie':['caramel'], 'top:choccookie':['choc'],
  'top:strawdry':['berry'], 'top:pistachio':['nutty'], 'top:rosepetal':['floral'], 'top:bananachip':['tropical'], 'top:boba':['boba'],
  'ex:espresso':['coffee'], 'ex:tonic':['tonic'], 'ex:lemonade':['citrus'], 'ex:orangejuice':['citrus'], 'ex:watermelon':['tropical'], 'ex:sparkling':['tonic'], 'ex:coconutwater':['coconut'], 'ex:strawpuree':['berry'], 'ex:mangopuree':['tropical'], 'ex:blueberrypuree':['berry'], 'ex:bananapuree':['tropical'],
  'ex:pistachiosauce':['nutty'], 'ex:chocsauce':['choc'], 'milk:almond':['nutty'], 'milk:coconut':['coconut']
};
const FAM_BASE = {matcha:2, vanilla:2, honey:2, caramel:1.6, berry:2, floral:2, coconut:2, citrus:1.6, nutty:1.6, choc:1.1, spice:1.1, tea:1.6, asian:1.5, tropical:1.2, salty:1, boba:1.2, coffee:.5, tonic:.6};
const FAM_PAIR = (() => {
  const t = {}, rows = `vanilla|berry 2.5
vanilla|coconut 2
vanilla|floral 2
vanilla|nutty 2
vanilla|caramel 2.5
vanilla|choc 1.5
vanilla|honey 2
vanilla|tea 2
vanilla|spice 1.5
vanilla|asian 2
vanilla|tropical 1.5
vanilla|coffee 2
vanilla|salty 1
vanilla|citrus 1
vanilla|boba 1.5
honey|floral 2.5
honey|citrus 2.5
honey|spice 2
honey|nutty 2
honey|tea 2
honey|berry 1.5
honey|caramel 1.5
honey|coconut 1.5
honey|tropical 1
honey|salty 1
honey|boba 1.5
honey|coffee 1
honey|asian 1
honey|choc 0
berry|floral 2.5
berry|coconut 2
berry|citrus 1
berry|tropical 1.5
berry|choc -1.5
berry|spice -2
berry|nutty .5
berry|coffee -2.5
berry|tea -1.5
berry|asian -1.5
berry|salty -1.5
berry|caramel -.5
berry|tonic .5
berry|boba 1.5
floral|citrus 2
floral|nutty 1.5
floral|tea 2
floral|coconut 1
floral|tropical 1.5
floral|spice -1.5
floral|choc -2
floral|caramel -1.5
floral|coffee -2
floral|salty -2
floral|asian .5
floral|boba 1
floral|tonic .5
citrus|coconut 2
citrus|tropical 2
citrus|tonic 2.5
citrus|tea 1.5
citrus|spice .5
citrus|choc -2
citrus|caramel -1.5
citrus|coffee .5
citrus|nutty -.5
citrus|asian -1
citrus|salty -1
citrus|boba .5
coconut|tropical 2.5
coconut|asian 2
coconut|choc 1
coconut|caramel 1
coconut|nutty 1
coconut|spice 0
coconut|salty 1
coconut|boba 1.5
coconut|coffee 1
coconut|tea .5
coconut|tonic -1.5
nutty|caramel 2.5
nutty|choc 2.5
nutty|coffee 2
nutty|spice 1
nutty|asian 1.5
nutty|tea 1
nutty|salty 1
nutty|tropical -1
nutty|boba 1
nutty|tonic -2
caramel|choc 2
caramel|coffee 2.5
caramel|spice 2
caramel|salty 2.5
caramel|boba 2
caramel|tea 1
caramel|asian .5
caramel|tropical -1
caramel|tonic -2
choc|coffee 2.5
choc|spice 1.5
choc|salty 2
choc|boba 1.5
choc|tea -.5
choc|asian -1
choc|tropical -2
choc|tonic -3
spice|tea 2
spice|coffee 1.5
spice|asian .5
spice|boba 1
spice|tropical -1.5
spice|salty 0
spice|tonic -2
tea|coffee -1
tea|asian 1
tea|boba 1
tea|tropical -.5
tea|salty 0
tea|tonic .5
asian|boba 2
asian|tropical 0
asian|salty 1
asian|coffee -1
asian|tonic -2
tropical|boba 1.5
tropical|coffee -2.5
tropical|salty -1
tropical|tonic 1.5
salty|coffee 1
salty|boba 1
salty|tonic -1
coffee|boba 1.5
coffee|tonic 2.5
boba|tonic -.5`;
  rows.split('\n').forEach(l => { const m = l.trim().match(/^(\w+)\|(\w+) (-?[\d.]+)$/); if(m){ t[m[1] + '|' + m[2]] = +m[3]; t[m[2] + '|' + m[1]] = +m[3]; } });
  return t;
})();
const pairWeight = (a, b) => a === b ? 1 : (FAM_PAIR[a + '|' + b] ?? (a === 'matcha' || b === 'matcha' ? 1 : -1.2));
function flavorItems(D){
  const out = [], add = (cat, id, name) => { const fam = FLAVOR_FAM[cat + ':' + id]; if(fam) out.push({id, fam, name}); };
  Object.entries(D.pumps).forEach(([id, n]) => { if(n > 0) add('syr', id, syrById(id).name); });
  Object.entries(D.ex).forEach(([id, ml]) => { if(ml > 0) add('ex', id, extraById(id).name); });
  if(D.foamD >= .3){ const tot = Object.values(D.foamParts).reduce((a, b) => a + b, 0) || 1; Object.entries(D.foamParts).forEach(([id, v]) => { if(v/tot >= .25) add('foam', id, foamById(id).name); }); }
  Object.entries(D.tops).forEach(([id, n]) => { if(n >= 3) add('top', id, topById(id).name); });
  Object.entries(D.milkMl).forEach(([id, ml]) => { if(ml > 0 && (id === 'almond' || id === 'coconut')) add('milk', id, milkById(id).name); });
  return out;
}
function pairing(D, recipe){
  const items = flavorItems(D), uniq = [], echoes = [];
  items.forEach(it => { if(uniq.find(u => u.fam[0] === it.fam[0])) echoes.push(it); else uniq.push(it); });
  const n = uniq.length, base = it => Math.max(...it.fam.map(f => FAM_BASE[f] ?? 1)), w = (a, b) => Math.max(...a.fam.flatMap(x => b.fam.map(y => pairWeight(x, y))));
  let score = 62, best = null, worst = null;
  if(n > 0){
    const avgBase = uniq.reduce((a, it) => a + base(it), 0)/n; let sum = 0, pairs = 0;
    for(let i = 0; i < n; i++) for(let j = i + 1; j < n; j++){ const x = w(uniq[i], uniq[j]); sum += x; pairs++; if(!best || x > best.w) best = {w:x, a:uniq[i], b:uniq[j]}; if(!worst || x < worst.w) worst = {w:x, a:uniq[i], b:uniq[j]}; }
    score = n === 1 ? 40 + 21*avgBase + Math.min(4, echoes.length*2) : 40 + 15*avgBase + 8*sum/pairs + Math.min(4, echoes.length*2);   /* one star flavor can be great, a good pair is better */
    if(n > 2) score -= 7*(n - 2); if(n > 4) score -= 10*(n - 4);
  }
  const dairy = ['whole','nonfat','lf','soy'].filter(id => (D.milkMl[id] || 0) > 30)[0];
  let milkClash = null;
  const cit = uniq.find(it => it.fam.includes('citrus')), ton = uniq.find(it => it.fam.includes('tonic'));
  if(dairy && cit) milkClash = {a:cit, b:{name:milkById(dairy).name}}; else if(D.milk > 30 && ton) milkClash = {a:ton, b:{name:'milk'}};
  if(milkClash) score -= 14;
  let kind = n === 0 ? 'plain' : 'good';
  if(milkClash || (worst && worst.w <= -1.4)) kind = 'clash'; else if(n > 3) kind = 'busy'; else if(worst && worst.w <= -.9) kind = 'unrelated'; else if(best && best.w >= 2) kind = 'great';
  if(recipe && kind !== 'clash' && !['sweetlatte','icedlatte','hotlatte'].includes(recipe.id)){ score = Math.max(score, 90); kind = 'great'; }   /* a named recipe is a tested combination */
  return {score:clamp(score, 0, 100), kind, n, best, worst, milkClash};
}
/* sweet and bitter are judged together: a bitter drink needs more sweetness to taste balanced */
const sweetNeed = bitter => clamp(3 + .75*bitter, 3, 7.5);
function balanceOf(e, trad){
  if(trad) return {need:null, diff:0, score:clamp(100 - 20*Math.max(0, e.bitter - 5.5), 0, 100), label:'balanced'};
  const need = sweetNeed(e.bitterRaw ?? e.bitter), diff = e.sweet - need;   /* judged on the bitterness before sweetener softens it */
  return {need, diff, score:clamp(100 - 20*Math.max(0, Math.abs(diff) - 1.4), 0, 100), label:diff < -1.8 ? 'needsSweet' : diff > 1.8 ? 'tooSweet' : 'balanced'};
}

/* ---------- judging the finished drink ----------
   Score = 34% sweet/bitter balance + 30% how well the flavors go together + 28% technique (water temperature, lumps, strength) + 8% looks.
   Serious mistakes (boiling water, heavy lumps, far too strong or weak) also limit the stars. */
function evaluate(D){
  const {recipe, hint} = matchRecipe(D), e = flavor(D), trad = recipe && ['traditional','classic'].includes(recipe.era) && D.onlyBase;
  let strengthOk, strengthIdeal, strengthTip, extreme = false;
  if(trad){ const mlg = D.total/Math.max(.1,D.grams); strengthOk = recipe.id === 'koicha' ? mlg >= 7 && mlg <= 13 : recipe.id === 'shot' ? mlg >= 20 && mlg <= 40 : mlg >= 25 && mlg <= 45; strengthIdeal = recipe.id === 'koicha' ? mlg >= 8 && mlg <= 12 : recipe.id === 'shot' ? mlg >= 24 && mlg <= 36 : mlg >= 28 && mlg <= 40; strengthTip = mlg < 20 ? 'Add more water.' : 'Use less water.'; if(!strengthOk && mlg > 45) strengthTip = 'Use less water.'; }
  else { strengthOk = D.conc >= .8 && D.conc <= 1.6; strengthIdeal = D.conc >= 1 && D.conc <= 1.5; strengthTip = D.conc < .8 ? 'Use more matcha.' : 'Use less matcha.'; extreme = D.conc < .6 || D.conc > 2.2; }
  const foamed = D.foamD > .1 || D.fine >= .45, topped = Object.keys(D.tops).length > 0;
  const bal = balanceOf(e, trad), pair = pairing(D, recipe), hotWater = D.hot && D.avgTemp;
  let tech = 100;
  tech -= Math.min(40, 12*Math.max(0, D.lumps - 1));
  if(hotWater && D.avgTemp > 85) tech -= Math.min(35, 4*(D.avgTemp - 85));
  if(hotWater && D.avgTemp < 65) tech -= Math.min(30, 3*(65 - D.avgTemp));
  tech -= strengthOk ? (strengthIdeal ? 0 : 10) : (extreme ? 45 : 30);
  if(D.fine < .45 && !foamed) tech -= 8;
  tech = clamp(tech, 0, 100);
  const look = recipe ? 100 : 50 + (foamed ? 25 : 0) + (topped ? 25 : 0);
  const total = .34*bal.score + .30*pair.score + .28*tech + .08*look;
  let stars = total >= 88 ? 5 : total >= 74 ? 4 : total >= 58 ? 3 : total >= 42 ? 2 : 1, cap = 5;
  const lim = n => { cap = Math.min(cap, n); };
  if(D.lumps > 3) lim(2); else if(D.lumps > 1) lim(3);
  if(e.bitter > 8) lim(2);
  if(e.sweet > 9) lim(1); else if(e.sweet > 8) lim(2);
  if(!trad){ if(extreme) lim(2); else if(!strengthOk) lim(4); } else if(!strengthOk) lim(3);
  if(hotWater && D.avgTemp > 88) lim(3);
  if(hotWater && D.avgTemp < 60) lim(3);
  if(pair.kind === 'clash') lim(3); else if(pair.kind === 'busy') lim(3);
  if(pair.score < 35) lim(2);                                                              /* a random pile of flavors */
  if(!(strengthOk && D.lumps <= 1 && !(hotWater && D.avgTemp > 85))) lim(4);
  stars = Math.max(1, Math.min(stars, cap));
  const pn = pair.worst || pair.best, na = pn ? pn.a.name : '', nb = pn ? pn.b.name : '';
  const checks = [
    {ok:strengthOk, good:'Strength is right.', tip:strengthTip},
    {ok:bal.label === 'balanced', good:'Sweet and bitter are in balance.', tip:bal.label === 'needsSweet' ? 'Too bitter for this sweetness. Add syrup or milk.' : 'Too sweet for this bitterness. Use less syrup.'},
    {ok:['plain','good','great'].includes(pair.kind), good:pair.kind === 'great' ? 'The flavors go well together.' : pair.kind === 'plain' ? 'Simple and clean.' : 'A tasty flavor choice.',
      tip:pair.kind === 'busy' ? 'Too many flavors at once. Keep it to one or two.' : pair.kind === 'unrelated' ? '{a} and {b} do not really go together.' : (pair.milkClash ? '{a} and {b} clash.' : 'Those flavors clash: {a} and {b}.'),
      vars:pair.milkClash ? {a:pair.milkClash.a.name, b:pair.milkClash.b.name} : {a:na, b:nb}},
    {ok:tech >= 80, good:'Smooth and silky.', tip:D.lumps > 1 ? 'Sift next time.' : (hotWater && D.avgTemp > 85) ? 'The water was too hot. Aim for about 80°C.' : 'Whisk faster for foam.'},
    {ok:foamed || topped || !!recipe, good:'Looks lovely.', tip:'Try a foam or topping.'}];
  return {D, e, recipe, hint, checks, stars, score:Math.round(total), bal, pair, name:drinkName(D, recipe), names:namesBoth(D, recipe), strength:strengthWord(D.conc), caffeine:Math.round(D.grams*30), trad};
}
/* The customer pays a share of what the ingredients cost: a very bad drink loses money, a weak drink breaks even,
   a good drink earns a little, a perfect drink earns a bit more. The price has a small floor and a ceiling. */
const PRICE_X = {1:.5, 2:1, 3:1.3, 4:1.65, 5:2};
const PRICE_MIN = {1:0, 2:.75, 3:1.1, 4:1.6, 5:2.1};
const bonusFor = (stars, firstDrink, firstReal, cost = 0) => +(Math.min(7, Math.max(PRICE_MIN[stars], cost*PRICE_X[stars])) + (firstDrink ? .5 : 0) + (firstReal ? 1 : 0)).toFixed(2);

/* ---------- reactions ---------- */
function reactionFor(res){
  const {D, e, stars} = res; let bad = null, good = null;
  const diff = res.trad ? 0 : e.sweet - sweetNeed(e.bitterRaw ?? e.bitter), kind = res.pair || 'plain';
  if(D.lumps > 1) bad = 'lumps'; else if(D.hot && D.avgTemp > 88) bad = 'hot'; else if(kind === 'clash') bad = 'clash'; else if(diff < -1.8) bad = 'needsweet'; else if(diff > 1.8) bad = 'toosweet'; else if(!res.trad && D.conc < .8) bad = 'weak'; else if(!res.trad && D.conc > 1.6) bad = 'strong'; else if(kind === 'busy') bad = 'busy';
  if(kind === 'great') good = 'pairs'; else if(D.fine >= .7) good = 'silky';
  /* what they say and how they look always follow the stars: happy guests praise, unhappy guests point at the problem */
  const cause = stars >= 4 ? (good || null) : (bad || 'off');
  const mood = {1:'yuck', 2:'meh', 3:'ok', 4:'happy', 5:'love'}[stars] || 'ok';
  const mi = Math.floor(Math.random()*STAR_LINES[stars].length), ci = cause ? Math.floor(Math.random()*CAUSE_LINES[cause].length) : 0;
  return {mood, cause, stars, mi, ci, main:STAR_LINES[stars][mi], extra:cause ? CAUSE_LINES[cause][ci] : null};
}

/* ---------- game state & save file ---------- */
function defaultGame(){
  return {lang: 'en',app:'matcha-game', v:SAVE_VERSION, player:null, budget:START_BUDGET, stage:0, screen:0, staff:false, sound:true, seen:{how:false},
    cost:{bowl:0, whisk:0, glass:0}, owned:{chawan:[STARTERS.chawan], furui:[STARTERS.furui], chasen:[STARTERS.chasen], chashaku:[STARTERS.chashaku]}, equip:{...STARTERS},
    tinsOwned:TINS.filter(t => !t.unlock).map(t => t.id), journal:[], collection:[], recipesMade:0, bowl:null, whisk:null, glass:null, drink:null, served:false};
}
const SAVE_KEYS = ['budget','stage','screen','owned','equip','tinsOwned','journal','collection','recipesMade','player'];
function serializeGame(G){ return JSON.stringify({app:'matcha-game', v:SAVE_VERSION, savedAt:new Date().toISOString(), game:G}, null, 1); }
function parseSave(text){
  let o; try{ o = JSON.parse(text); }catch(e){ return {ok:false, error:'That file is not a save file.'}; }
  if(!o || o.app !== 'matcha-game' || !o.game) return {ok:false, error:'That is not a Matcha Game save.'};
  if(o.v > SAVE_VERSION) return {ok:false, error:'Save is from a newer version.'};
  const base = defaultGame(), g = {...base, ...o.game};
  for(const k of SAVE_KEYS) if(g[k] === undefined || g[k] === null) g[k] = base[k];
  if(typeof g.budget !== 'number' || !isFinite(g.budget)) g.budget = START_BUDGET;
  if(!Array.isArray(g.journal)) g.journal = []; if(!Array.isArray(g.collection)) g.collection = [];
  g.owned = {...base.owned, ...(g.owned||{})}; g.equip = {...base.equip, ...(g.equip||{})}; g.cost = {...base.cost, ...(g.cost||{})};
  return {ok:true, game:g};
}
if(typeof module !== 'undefined') module.exports = {COST, describe, matchRecipe, evaluate, reactionFor, bonusFor, defaultGame, serializeGame, parseSave, RECIPES, REAL_SETS, drinkName, flavor, STARTERS};

/* ===== designs.js : 12 designs for each of the 4 tools (pure SVG strings) ===== */
const D_INK = '#8A6F5A';
const TIER_COLOR = {Starter:'#E9E4D8', Common:'#E4F0D8', Rare:'#CFE7F3', Epic:'#E4DDF5', Legendary:'#FFE7A8'};
const dStar = (x,y,s=1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6l1.8 4 4.2.5-3.1 3 .8 4.3L0 3.6l-3.7 2.2.8-4.3-3.1-3 4.2-.5z" fill="#F2C94C" stroke="none"/>`;
const dFlower = (x,y,c='#F4A6BE') => [0,1,2,3,4].map(a => `<circle cx="${(x+6*Math.cos(a*1.2566)).toFixed(1)}" cy="${(y+6*Math.sin(a*1.2566)).toFixed(1)}" r="4" fill="${c}" stroke="none"/>`).join('') + `<circle cx="${x}" cy="${y}" r="2.6" fill="#F2C94C" stroke="none"/>`;

/* ---------- chawan (tea bowl) ---------- */
const CHAWAN = [
 ['raku','Everyday Raku','Starter',0,'#8A6A52','#7A5A44','drip'], ['sakura','Sakura Bloom','Common',10,'#FADADD','#F6C6CE','flowers'],
 ['shino','Shino Speckle','Common',12,'#F3EEE2','#E6DFCF','speckle'], ['hagi','Hagi Blush','Common',15,'#F4D9D0','#EBC9BE','crackle1'],
 ['indigo','Indigo Waves','Rare',25,'#4F6FA0','#46628E','waves'], ['celadon','Celadon Crackle','Rare',30,'#BFD9C4','#A8C9B0','crackle2'],
 ['koi','Koi Pond','Rare',35,'#F6F2E8','#E9E2D0','koi'], ['fuji','Mount Fuji','Rare',40,'#9DB9DD','#8AA8CE','fuji'],
 ['tenmoku','Tenmoku Oil Spot','Epic',60,'#3B2B25','#30231E','oilspot'], ['kintsugi','Kintsugi Gold','Epic',80,'#F3E9D6','#EADFC6','kintsugi'],
 ['neko','Neko Cat Bowl','Legendary',110,'#F3E3C9','#EAD6B6','neko'], ['starry','Starry Night','Legendary',150,'#2F3B5A','#3A4870','starry']];
const CHAWAN_DECO = {
 drip:()=>'<path d="M-40 -8Q-36 14 -30 6Q-26 22 -20 8Q-14 20 -8 4" fill="#C9A27A" stroke="none" opacity=".75"/><path d="M14 0Q18 20 24 8Q30 24 36 4" fill="#C9A27A" stroke="none" opacity=".75"/>',
 flowers:()=>dFlower(-30,10)+dFlower(8,22)+dFlower(34,2)+dFlower(-8,-4,'#FFFFFF'),
 speckle:()=>[[-40,4],[-26,18],[-10,8],[6,24],[22,10],[38,20],[-34,28],[12,-2],[30,30],[-18,32],[0,14],[44,6]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#D98A4E" stroke="none"/>`).join(''),
 crackle1:()=>'<path d="M-36 0l12 8l-4 12M-6 -4l8 10l12 -4M24 2l-4 12l12 6M-26 26l14 -2M12 28l10 -4" fill="none" stroke="rgba(176,122,106,.6)" stroke-width="1.1"/>',
 waves:()=>[[2,0],[14,10],[26,0]].map(([y,o]) => [0,1,2,3,4].map(j => `<path d="M${-44+o+j*20} ${y}a10 10 0 0 1 20 0" fill="none" stroke="#DDE8F5" stroke-width="1.6"/>`).join('')).join(''),
 crackle2:()=>'<path d="M-40 0l14 8l-6 14M-10 -6l8 12l14 -4M24 0l-6 14l14 8M-30 24l16 -2M10 28l12 -6M-4 18l6 10" fill="none" stroke="rgba(70,100,80,.55)" stroke-width="1.1"/>',
 koi:()=>'<ellipse cx="-4" cy="12" rx="22" ry="9" fill="#F28A3C" stroke="none"/><path d="M18 12l14 -8v16z" fill="#F28A3C" stroke="none"/><circle cx="-18" cy="10" r="2" fill="#4A3B2F" stroke="none"/><circle cx="-6" cy="14" r="5" fill="#fff" stroke="none" opacity=".8"/><path d="M-44 26q10 6 20 0M20 28q10 6 20 0" fill="none" stroke="#9DB9DD" stroke-width="1.4"/>',
 fuji:()=>'<path d="M-40 34L-8 0L6 14L20 4L48 34Z" fill="#fff" stroke="none" opacity=".9"/><path d="M-22 14L-8 0L6 14Z" fill="#E9F1FA" stroke="none"/><circle cx="26" cy="-4" r="7" fill="#E8625A" stroke="none"/>',
 oilspot:()=>[[-30,6,6],[-4,18,8],[24,6,7],[34,24,5],[-22,28,5],[8,-2,4]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8A5A3A" stroke="none" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r*.5}" fill="#C9A27A" stroke="none" opacity=".8"/>`).join(''),
 kintsugi:()=>'<path d="M-20 -6L-12 8L-24 20L-8 34M14 -4L24 10L12 22L26 36" fill="none" stroke="#D4A72C" stroke-width="2.8"/><path d="M-58 -18Q0 -6 58 -18" fill="none" stroke="#D4A72C" stroke-width="2.4"/>',
 neko:()=>'<circle cx="-16" cy="12" r="3" fill="#4A3B2F" stroke="none"/><circle cx="16" cy="12" r="3" fill="#4A3B2F" stroke="none"/><path d="M-3 18l3 3 3-3z" fill="#F4A6BE"/><path d="M-30 16l-14 -3M-30 22l-14 3M30 16l14 -3M30 22l14 3" fill="none" stroke-width="1.5"/><ellipse cx="-30" cy="24" rx="7" ry="4" fill="rgba(244,150,160,.55)" stroke="none"/><ellipse cx="30" cy="24" rx="7" ry="4" fill="rgba(244,150,160,.55)" stroke="none"/>',
 starry:()=>dStar(-30,8,1.2)+dStar(6,22,1)+dStar(34,4,1.3)+dStar(-8,-4,.8)+'<circle cx="22" cy="28" r="1.6" fill="#F2C94C" stroke="none"/><circle cx="-34" cy="28" r="1.4" fill="#F2C94C" stroke="none"/>'};
/* bowl body only (foot, body, deco, rim, inside). inside = color of what is in the bowl */
function chawanSVG(id, inside = '#BFD8A5'){
  const r = CHAWAN.find(x => x[0] === id) || CHAWAN[0], [,, , , C, R, deco] = r;
  const ears = deco === 'neko' ? `<path d="M-52 -14L-46 -42L-22 -22Z" fill="${C}"/><path d="M52 -14L46 -42L22 -22Z" fill="${C}"/><path d="M-47 -24L-45 -36L-32 -26Z M47 -24L45 -36L32 -26Z" fill="#F4A6BE" stroke="none"/>` : '';
  return `<path d="M-24 40h48v8q0 4-4 4h-40q-4 0-4-4z" fill="${C}"/>${ears}<path d="M-58 -18Q-60 34 0 44Q60 34 58 -18Z" fill="${C}"/>${CHAWAN_DECO[deco]()}`
       + `<ellipse cy="-18" rx="58" ry="12" fill="${R}"/><ellipse cy="-17" rx="50" ry="8" fill="${inside}"/><ellipse cy="-18" rx="30" ry="3.6" fill="#EEF5DF" stroke="none"/>`;
}

/* ---------- furui (sifter). beads = shake it instead of using the press spoon ---------- */
const FURUI = [
 ['steel','Steel Mesh','Starter',0,'#C9D1D6','round',0,''], ['bamboo','Bamboo Rim','Common',10,'#D9C29A','round',0,'bamboo'],
 ['pink','Pastel Enamel','Common',12,'#F4B6C8','round',0,'dots'], ['mint','Mint Polka','Common',14,'#BFE3D0','round',0,'dots'],
 ['copper','Copper Rim','Rare',28,'#C98A5A','round',0,''], ['gold','Gold Rim','Rare',40,'#E0B03A','round',0,'gem'],
 ['heart','Heart Sifter','Rare',45,'#F6B0C0','heart',0,''], ['flower','Flower Sifter','Epic',70,'#F4A6BE','flower',0,''],
 ['cat','Cat-Ear Sifter','Epic',85,'#E9E4D8','cat',0,''], ['beadsteel','Bead Sifter, steel','Rare',55,'#C9D1D6','round',1,'#9AA4AB'],
 ['beadpastel','Bead Sifter, pastel','Epic',90,'#F4B6C8','round',1,'pastel'], ['beadgold','Bead Sifter, gold','Legendary',130,'#E0B03A','round',1,'#E0B03A']];
const furuiBeads = id => !!(FURUI.find(x => x[0] === id) || [])[6];
const MESH = '<pattern id="meshp" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0L5 5M5 0L0 5" stroke="#8A6F5A" stroke-width=".7" opacity=".55"/></pattern>';
/* centered on the mesh; handle points right. seed lets beads move while shaking */
function furuiSVG(id, seed = 0){
  const r = FURUI.find(x => x[0] === id) || FURUI[0], [, , , , ring, shape, beads, extra] = r;
  const handle = `<path d="M54 -2L100 -14" stroke="${D_INK}" stroke-width="13"/><path d="M54 -2L100 -14" stroke="${ring}" stroke-width="8"/>`
    + (extra === 'bamboo' ? '<path d="M72 -6v-9M86 -10v-9" stroke="#8C6A4A" stroke-width="1.6" fill="none"/>' : '')
    + (extra === 'dots' ? '<circle cx="74" cy="-8" r="2" fill="#fff" stroke="none"/><circle cx="86" cy="-12" r="2" fill="#fff" stroke="none"/>' : '')
    + (extra === 'gem' ? '<circle cx="96" cy="-14" r="5" fill="#B5523B"/>' : '');
  let body;
  if(shape === 'heart'){ const h = 'M0 24C-44 -4 -56 -38 -28 -38C-12 -38 0 -26 0 -18C0 -26 12 -38 28 -38C56 -38 44 -4 0 24Z';
    return `<path d="M0 24L0 52" stroke="${D_INK}" stroke-width="12"/><path d="M0 24L0 52" stroke="${ring}" stroke-width="7"/><path d="${h}" fill="rgba(255,255,255,.5)"/><path d="${h}" fill="url(#meshp)"/><path d="${h}" fill="none" stroke="${ring}" stroke-width="5"/>`; }
  if(shape === 'flower'){ const pet = [0,1,2,3,4,5].map(i => { const a = i*Math.PI/3; return [(30*Math.cos(a)).toFixed(1), (13*Math.sin(a)).toFixed(1)]; });
    body = pet.map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="14" fill="rgba(255,255,255,.5)"/><ellipse cx="${x}" cy="${y}" rx="26" ry="14" fill="url(#meshp)"/>`).join('') + `<circle r="9" fill="#F2C94C"/>`; return handle + body; }
  const ears = shape === 'cat' ? `<path d="M-46 -6L-42 -34L-18 -18Z" fill="${ring}"/><path d="M46 -6L42 -34L18 -18Z" fill="${ring}"/><path d="M-30 -12l4 -8M30 -12l-4 -8" fill="none" stroke-width="1.6"/>` : '';
  body = `<ellipse rx="56" ry="18" fill="rgba(255,255,255,.5)"/><ellipse rx="56" ry="18" fill="url(#meshp)"/>`;
  if(beads){ const cols = extra === 'pastel' ? ['#F4A6BE','#B8A1E3','#9ED08A','#F6D58A','#8DB7D6','#F4A6BE','#B8A1E3'] : [extra,extra,extra,extra,extra,extra,extra];
    body += [[-30,0],[-12,-6],[8,4],[26,-4],[-20,8],[2,-2],[18,8]].map(([x,y],i) => { const dx = Math.sin(seed*5+i*2.1)*5, dy = Math.cos(seed*4+i*1.7)*2.5; return `<circle cx="${(x+dx).toFixed(1)}" cy="${(y+dy).toFixed(1)}" r="6.5" fill="${cols[i]}"/><circle cx="${(x+dx-2).toFixed(1)}" cy="${(y+dy-2).toFixed(1)}" r="1.6" fill="#fff" stroke="none" opacity=".8"/>`; }).join(''); }
  return `${ears}${handle}${body}<ellipse rx="56" ry="18" fill="none" stroke="${D_INK}" stroke-width="9"/><ellipse rx="56" ry="18" fill="none" stroke="${ring}" stroke-width="5"/>`;
}

/* ---------- chasen (whisk): handle and tines are separate pieces, every tine is its own stroke ---------- */
const CHASEN = [
 ['natural','Natural Bamboo','Starter',0,'#E2CB9C','#F0E2BD',''], ['smoked','Smoked Bamboo','Common',10,'#8C6A4A','#C9A97A',''],
 ['sakura','Sakura Dyed','Common',12,'#F6C6CE','#FAD9DE',''], ['mint','Mint Dyed','Common',14,'#BFE3D0','#DDF1E6',''],
 ['moss','Moss Green','Rare',25,'#9ED08A','#C8E6B8',''], ['lavender','Lavender','Rare',30,'#CDB8E6','#E6DCF3',''],
 ['ink','Ink Black','Rare',35,'#3F3A44','#8A8490',''], ['indigo','Indigo','Rare',40,'#4F6FA0','#A9BEDD',''],
 ['ribbon','Ribbon White','Epic',60,'#F4EEDD','#FBF6EA','ribbon'], ['sunset','Sunset Tips','Epic',75,'#E2CB9C','#F6B07A','tips'],
 ['rosegold','Rose Gold Band','Epic',90,'#E8B7A0','#F3D9CC','band'], ['gold','Gold Tip','Legendary',120,'#E2CB9C','#F0E2BD','gold']];
function chasenSVG(id){
  const r = CHASEN.find(x => x[0] === id) || CHASEN[0], [, , , , H, T, deco] = r, Hd = '#8A6F5A';
  const outer = [-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => `M${i*2.8} -2Q${i*9.6} 18 ${i*5.8} 56`), inner = [-3,-2,-1,0,1,2,3].map(i => `M${i*2} -2Q${i*4.6} 24 ${i*3.4} 40Q${i*2.2} 49 ${i*1.2} 44`);
  const tines = outer.concat(inner).map(d => `<path d="${d}" stroke="${D_INK}" stroke-width="5.4" fill="none"/>`).join('') + outer.concat(inner).map(d => `<path d="${d}" stroke="${T}" stroke-width="3" fill="none"/>`).join('');
  const tips = deco === 'gold' ? [-5,-3,-1,0,1,3,5].map(i => `<circle cx="${i*5.8}" cy="56" r="2.8" fill="#E0B03A" stroke="none"/>`).join('') : deco === 'tips' ? [-5,-3,-1,0,1,3,5].map(i => `<circle cx="${i*5.8}" cy="56" r="3" fill="#F4A6BE" stroke="none"/>`).join('') : '';
  const band = deco === 'ribbon' ? '<rect x="-14" y="-32" width="28" height="7" fill="#F4A6BE"/><path d="M0 -29l-10 -10v14zM0 -29l10 -10v14z" fill="#F4A6BE"/>' : deco === 'band' ? '<rect x="-14" y="-56" width="28" height="8" rx="4" fill="#D9A27A"/>' : deco === 'gold' ? '<rect x="-14" y="-56" width="28" height="9" rx="4" fill="#E0B03A"/>' : '';
  return `${tines}<rect x="-16" y="-12" width="32" height="9" rx="4" fill="${H}"/><rect x="-13" y="-56" width="26" height="46" rx="9" fill="${H}"/><path d="M-6 -44v22" stroke="rgba(255,255,255,.4)" stroke-width="3" fill="none"/>${band}${tips}`;
}

/* ---------- chashaku (scoop). drawn in a 200 x 100 box, tip of the curl near (22,44) ---------- */
const CHASHAKU = [
 ['bamboo','Bamboo','Starter',0,'#E2CB9C',''], ['smoked','Smoked Bamboo','Common',8,'#8C6A4A',''], ['maple','Maple Wood','Common',10,'#D9A66B','grain'],
 ['cherry','Cherry Wood','Rare',22,'#B96A4A','grain'], ['mint','Mint Lacquer','Rare',25,'#BFE3D0',''], ['rose','Rose Lacquer','Rare',28,'#F4A6BE','sparkle'],
 ['ebony','Ebony','Rare',32,'#3F3A44',''], ['silver','Silver Inlay','Epic',50,'#C9D1D6','stripeS'], ['inlay','Gold Inlay','Epic',55,'#E2CB9C','stripeG'],
 ['sakura','Sakura Inlay','Epic',65,'#F6C6CE','petals'], ['leaf','Leaf Curl','Legendary',90,'#9ED08A','leaf'], ['heartc','Heart Curl','Legendary',110,'#F4A6BE','heart']];
const CHASHAKU_PATH = 'M190 62L78 22Q36 6 18 28Q8 48 34 54';
function chashakuSVG(id){
  const r = CHASHAKU.find(x => x[0] === id) || CHASHAKU[0], [, , , , col, deco] = r;
  const ex = {grain:`<path d="${CHASHAKU_PATH}" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3" stroke-dasharray="16 10"/>`,
    sparkle:'<circle cx="120" cy="40" r="2" fill="#fff" stroke="none"/><circle cx="150" cy="50" r="2" fill="#fff" stroke="none"/><circle cx="96" cy="30" r="2" fill="#fff" stroke="none"/>',
    stripeS:'<path d="M190 62L90 26" fill="none" stroke="#8A949B" stroke-width="3.4"/>', stripeG:'<path d="M190 62L90 26" fill="none" stroke="#E0B03A" stroke-width="4"/>',
    petals:'<circle cx="130" cy="42" r="3.4" fill="#F4A6BE" stroke="none"/><circle cx="160" cy="52" r="3" fill="#F4A6BE" stroke="none"/><circle cx="104" cy="32" r="3" fill="#fff" stroke="none"/>',
    leaf:'<path d="M18 28Q2 42 26 58Q42 40 18 28Z" fill="#7DBB63"/><path d="M18 30L26 56" fill="none" stroke-width="1.4"/>',
    heart:'<path d="M20 52C4 44 4 28 16 28C22 28 24 32 24 34C24 32 28 28 33 30C42 33 38 46 20 52Z" fill="#E8809C"/>'}[deco] || '';
  return `<path d="${CHASHAKU_PATH}" fill="none" stroke="${D_INK}" stroke-width="17"/><path d="${CHASHAKU_PATH}" fill="none" stroke="${col}" stroke-width="12"/>${ex}`;
}

/* ---------- registry used by the shop ---------- */
const TOOLS = [
 {id:'chawan',  label:'Chawan',   sub:'tea bowl',      rows:CHAWAN,   draw:id => `<g transform="translate(0 4) scale(.8)">${chawanSVG(id)}</g>`},
 {id:'furui',   label:'Furui',    sub:'sifter',        rows:FURUI,    draw:id => `<g transform="translate(-14 4) scale(.62)">${furuiSVG(id)}</g>`},
 {id:'chasen',  label:'Chasen',   sub:'bamboo whisk',  rows:CHASEN,   draw:id => `<g transform="translate(0 0) scale(.62)">${chasenSVG(id)}</g>`},
 {id:'chashaku',label:'Chashaku', sub:'bamboo scoop',  rows:CHASHAKU, draw:id => `<g transform="translate(-72 -40) scale(.72)">${chashakuSVG(id)}</g>`}];
const designRow = (tool, id) => TOOLS.find(t => t.id === tool).rows.find(r => r[0] === id);
const designName = (tool, id) => designRow(tool, id)[1];
if(typeof module !== 'undefined') module.exports = {CHAWAN, FURUI, CHASEN, CHASHAKU, TOOLS, chawanSVG, furuiSVG, chasenSVG, chashakuSVG, TIER_COLOR, MESH, furuiBeads};

/* ===== character.js : the chibi barista drawing (hair, face, outfit) + customizer panel helpers (extracted from the tested customizer) ===== */
const SKIN  = ['#FDE7D6','#F9D5BC','#F3C3A0','#E9B089','#D99B6F','#C68656','#B0724A','#98603C','#7F4E31','#6A3F28','#553220','#3F2418'];
const HAIRC = ['#1E1715','#3E322E','#6B4A3A','#8C5A32','#B5793C','#D9B26A','#E8D9B0','#B5523B','#9AA0A6','#F4F1EA','#F4A6BE','#B8A1E3','#7FC8C0','#8DB7D6'];
const SHIRT = ['#FBF6EA','#CDE7F2','#F6D5D8','#E9D9B5','#D9D2EC','#DDEFD0'];
const APRON = ['#A9C79B','#F6D5D8','#CDE7F2','#E9D9B5','#D9D2EC','#F2C879'];
const COVER = ['#B8A1E3','#F2C879','#8DB7D6','#F6D5D8','#A9C79B','#E9E4D8'];
const EYEC = ['#3A2E2A','#6B4A3A','#8C6A3A','#4F7F5A','#4E7FB5','#7C8A94'];
const HAIRS = [['short','Short','straight'],['bob','Bob','straight'],['long','Long','straight'],['wavy','Wavy','wavy'],['curly','Curly','curly'],['afro','Afro','coily'],['puffs','Puffs','coily'],['braids','Braids','coily'],['locs','Locs','coily'],
  ['sweep','Side sweep','straight'],['longcurly','Long curly','curly'],['cornrows','Cornrows','coily'],['knots','Bantu knots','coily'],['buns','Buns','any'],['pigtails','Pigtails','any'],['topknot','Top knot','any'],['undercut','Undercut','any'],['pony','Ponytail','any'],['fade','Fade','any'],['bald','Bald','any'],['hijab','Hijab','any'],['turban','Turban','any']];
const PRESETS = {
  girl:{hair:'bob', hairC:2, shirt:0, apron:0, acc:'clip'},
  boy:{hair:'short', hairC:1, shirt:1, apron:0, acc:'none'}
};
/* ---------- drawing the character ---------- */
const hx = c => [1,3,5].map(i => parseInt(c.slice(i,i+2),16));
const mix = (a,b,t) => '#'+hx(a).map((v,i) => Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const skinColor = () => { const b = SKIN[P.skin], u = P.under; return u < 50 ? mix(b,'#E8A9B0',(50-u)/50*0.14) : mix(b,'#E6B46A',(u-50)/50*0.14); };
const INK = '#3A2E2A';
const Ci = (x,y,r,f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const Pa = (d,f,x='') => `<path d="${d}" fill="${f}" ${x}/>`;
const BANGS = 'M-50 -12Q-34 -44 0 -42Q34 -44 50 -12Q34 -26 14 -22Q0 -34 -16 -22Q-34 -26 -50 -12Z';
const CAP = 'M-52 -8Q-58 -60 0 -60Q58 -60 52 -8Q44 -30 24 -30Q10 -22 -6 -32Q-30 -26 -52 -8Z';
function hairParts(k, h, cov){
  switch(k){
    case 'short':  return ['', Pa(CAP,h) + '<path d="M-4 -58Q4 -76 16 -64" fill="none"/>'];
    case 'bob':    return [Pa('M-56 6Q-62 -58 0 -60Q62 -58 56 6Q58 40 46 50L38 20H-38L-46 50Q-58 40 -56 6Z',h), Pa(BANGS,h)];
    case 'long':   return [Pa('M-58 4Q-64 -60 0 -62Q64 -60 58 4L62 96Q40 104 36 70H-36Q-40 104 -62 96Z',h), Pa(BANGS,h)];
    case 'wavy':   return [Pa('M-58 4Q-64 -60 0 -62Q64 -60 58 4Q66 30 52 46Q62 62 46 74Q40 56 38 40H-38Q-40 56 -46 74Q-62 62 -52 46Q-66 30 -58 4Z',h), Pa(BANGS,h)];
    case 'curly':  return [[[-50,-8,16],[-56,18,14],[-46,42,12],[50,-8,16],[56,18,14],[46,42,12],[-30,-48,16],[0,-56,18],[30,-48,16],[-48,-30,15],[48,-30,15]].map(([x,y,r]) => Ci(x,y,r,h)).join(''),
                          [[-30,-30],[-10,-36],[10,-36],[30,-30]].map(([x,y]) => Ci(x,y,9,h)).join('')];
    case 'afro':   return [Ci(0,-12,78,h), Pa('M-46 -16Q-30 -40 0 -38Q30 -40 46 -16Q30 -24 0 -26Q-30 -24 -46 -16Z',h)];
    case 'puffs':  return [Ci(-46,-50,26,h)+Ci(46,-50,26,h), Pa('M-50 -12Q-40 -48 0 -46Q40 -48 50 -12Q30 -26 0 -26Q-30 -26 -50 -12Z',h)];
    case 'braids': return [[-66,-54,-42,31,43,55].map(x => `<rect x="${x}" y="-16" width="11" height="116" rx="5.5" fill="${h}"/><path d="M${x+5.5} -4V92" stroke="rgba(0,0,0,.35)" stroke-dasharray="2 5" fill="none"/>`).join(''), Pa(CAP,h)];
    case 'locs':   return [[[-68,104],[-54,118],[-40,96],[26,96],[40,118],[54,104]].map(([x,l]) => `<rect x="${x}" y="-16" width="14" height="${l}" rx="7" fill="${h}"/>`).join(''), Pa(CAP,h)];
    case 'buns':   return [Ci(-36,-58,17,h)+Ci(36,-58,17,h), Pa(CAP,h)];
    case 'pony':   return [Pa('M30 -42Q74 -34 66 22Q58 76 40 66Q56 22 28 -20Z',h), Pa(CAP,h) + '<circle cx="40" cy="-34" r="5" fill="#F6D5D8"/>'];
    case 'fade':   return ['', `<path d="M-46 -12Q-40 -44 0 -42Q40 -44 46 -12Q36 -26 0 -26Q-36 -26 -46 -12Z" fill="${h}" fill-opacity=".9"/>`];
    case 'bald':   return ['', '<path d="M-22 -34Q-10 -42 6 -40" stroke="rgba(255,255,255,.7)" stroke-width="3" fill="none"/>'];
    case 'hijab':  return ['', `<path fill-rule="evenodd" d="M-66 24Q-72 -72 0 -74Q72 -72 66 24Q68 76 44 98Q0 112 -44 98Q-68 76 -66 24ZM-40 -4Q-38 -40 0 -42Q38 -40 40 -4Q42 30 24 44Q0 54 -24 44Q-42 30 -40 -4Z" fill="${cov}"/>`];
    case 'turban': return ['', Pa('M-54 -6Q-58 -64 0 -66Q58 -64 54 -6Q40 -22 0 -22Q-40 -22 -54 -6Z',cov) + '<path d="M-42 -40Q0 -24 42 -50M-48 -20Q0 -6 48 -34" fill="none"/>'];
    case 'sweep':    return [Pa('M-56 6Q-62 -58 0 -60Q62 -58 56 6Q56 30 48 36L40 14H-40L-48 36Q-56 30 -56 6Z',h), Pa('M-52 -4Q-40 -50 8 -46Q40 -44 52 -10Q30 -30 6 -26Q-20 -22 -52 -4Z',h)];
    case 'pigtails': return [Pa('M-44 -6Q-80 -10 -74 40Q-70 70 -54 62Q-60 30 -40 10Z',h)+Pa('M44 -6Q80 -10 74 40Q70 70 54 62Q60 30 40 10Z',h), Pa(CAP,h)+Ci(-50,2,5,'#F6D5D8')+Ci(50,2,5,'#F6D5D8')];
    case 'topknot':  return [Ci(0,-70,18,h), Pa(CAP,h)+'<rect x="-9" y="-62" width="18" height="6" rx="3" fill="#F6D5D8"/>'];
    case 'cornrows': return ['', Pa(CAP,h)+'<path d="M-36 -34Q-30 -10 -34 -2M-18 -40Q-14 -16 -16 -6M0 -42V-8M18 -40Q14 -16 16 -6M36 -34Q30 -10 34 -2" stroke="rgba(0,0,0,.4)" fill="none"/>'];
    case 'knots':    return [[[-40,-46],[-14,-58],[14,-58],[40,-46],[-54,-20],[54,-20]].map(([x,y]) => Ci(x,y,11,h)+`<path d="M${x-5} ${y}h10" stroke="rgba(0,0,0,.3)" fill="none"/>`).join(''), Pa(CAP,h)];
    case 'undercut': return ['', Pa('M-40 -20Q-30 -54 0 -52Q30 -54 40 -20Q24 -32 0 -32Q-24 -32 -40 -20Z',h)];
    case 'longcurly':return [[[-58,10,16],[-62,36,15],[-56,62,14],[-46,84,13],[58,10,16],[62,36,15],[56,62,14],[46,84,13],[-30,-48,16],[0,-56,18],[30,-48,16],[-48,-30,15],[48,-30,15]].map(([x,y,r]) => Ci(x,y,r,h)).join(''),
                            [[-30,-30],[-10,-36],[10,-36],[30,-30]].map(([x,y]) => Ci(x,y,9,h)).join('')];
  } return ['',''];
}
function eyesSVG(m){ const ec = EYEC[P.eyeC] || INK;
  if(m === 'love') return '<path d="M-28 10Q-20 -2 -12 10M12 10Q20 -2 28 10" fill="none" stroke-width="3"/>';
  if(m === 'yuck') return '<path d="M-28 2L-12 8L-28 14M28 2L12 8L28 14" fill="none" stroke-width="3"/>';
  if(m === 'meh') return '<path d="M-28 10H-12M12 10H28" fill="none" stroke-width="3.2"/><path d="M-30 1L-9 -3M9 -3L30 1" fill="none" stroke-width="2"/>';
  switch(P.eyes){
    case 'almond': return `<path d="M-30 8Q-20 -4 -10 8Q-20 18 -30 8Z" fill="${ec}"/><path d="M10 8Q20 -4 30 8Q20 18 10 8Z" fill="${ec}"/><circle cx="-18" cy="6" r="2" fill="#fff" stroke="none"/><circle cx="22" cy="6" r="2" fill="#fff" stroke="none"/>`;
    case 'curved': return '<path d="M-29 11Q-20 -3 -11 11M11 11Q20 -3 29 11" fill="none" stroke-width="3.2"/>';
    case 'sleepy': return `<path d="M-29 6H-11Q-13 18 -20 18Q-27 18 -29 6Z" fill="${ec}"/><path d="M11 6H29Q27 18 20 18Q13 18 11 6Z" fill="${ec}"/><path d="M-31 6H-9M9 6H31" fill="none" stroke-width="2"/>`;
    default: return `<ellipse cx="-20" cy="8" rx="6.5" ry="8.5" fill="${ec}" stroke="none"/><ellipse cx="20" cy="8" rx="6.5" ry="8.5" fill="${ec}" stroke="none"/><circle cx="-18" cy="5" r="2.4" fill="#fff" stroke="none"/><circle cx="22" cy="5" r="2.4" fill="#fff" stroke="none"/>`;
  }
}
function headShape(skin){
  if(P.face === 'oval') return `<ellipse rx="46" ry="54" fill="${skin}"/>`;
  if(P.face === 'square') return `<rect x="-50" y="-46" width="100" height="94" rx="32" fill="${skin}"/>`;
  return `<ellipse rx="52" ry="48" fill="${skin}"/>`;
}
function charSVG(m, bust = true, tag = true){
  const skin = skinColor(), isCov = P.hair === 'hijab' || P.hair === 'turban';
  const h = HAIRC[P.hairC], cov = COVER[P.cover], [bk, fr] = hairParts(P.hair, h, cov);
  const nm = (P.name || '').trim(), fs = Math.max(5.5, Math.min(11, 11 - Math.max(0, nm.length-5)*0.9));
  const tagS = nm ? `<rect x="-6" y="92" width="44" height="17" rx="3" fill="#fff" stroke-width="1.2"/><text x="16" y="104.2" font-size="${fs}" text-anchor="middle" fill="#4A3B2F" stroke="none" font-family="Itim">${nm.replace(/[<>&]/g,'')}</text>` : '<rect x="12" y="98" width="18" height="11" rx="2" fill="#fff" stroke-width="1.2"/>';
  const bs = {slim:.88, avg:1, broad:1.14}[P.build] || 1, sh = SHIRT[P.shirt];
  const pat = P.pattern === 'stripes' ? '<g stroke="rgba(255,255,255,.75)" stroke-width="3"><path d="M-20 96V124M-8 96V124M4 96V124M16 96V124"/></g>'
            : P.pattern === 'dots' ? [[-18,102],[-4,98],[10,104],[22,98],[-12,116],[4,114],[18,118]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="rgba(255,255,255,.8)" stroke="none"/>`).join('') : '';
  const topS = P.top === 'collar' ? '<path d="M-18 63L-3 80L-16 84Z M18 63L3 80L16 84Z" fill="#fff" stroke-width="1.6"/>' : P.top === 'turtle' ? `<rect x="-15" y="50" width="30" height="18" rx="7" fill="${sh}"/>` : '';
  const body = bust ? `<rect x="-10" y="46" width="20" height="22" fill="${skin}"/><g transform="scale(${bs} 1)"><path d="M-64 124Q-64 66 0 62Q64 66 64 124Z" fill="${sh}"/><path d="M-32 124L-28 80Q0 92 28 80L32 124Z" fill="${APRON[P.apron]}"/>${pat}<path d="M-28 80L-22 64M28 80L22 64"/></g>${topS}${tag ? tagS : ''}` : '';
  const noEars = P.hair === 'hijab';
  const ears = noEars ? '' : `<circle cx="-52" cy="8" r="8" fill="${skin}"/><circle cx="52" cy="8" r="8" fill="${skin}"/>`;
  const ear2 = noEars ? '' : P.ear === 'studs' ? '<circle cx="-52" cy="19" r="3" fill="#F2C94C"/><circle cx="52" cy="19" r="3" fill="#F2C94C"/>' : P.ear === 'hoops' ? '<circle cx="-53" cy="25" r="7" fill="none" stroke="#E0B03A" stroke-width="2.4"/><circle cx="53" cy="25" r="7" fill="none" stroke="#E0B03A" stroke-width="2.4"/>' : '';
  const aid = P.hearing && !noEars ? '<path d="M58 0Q72 6 66 26Q60 32 55 22Z" fill="#E9D9B5"/><circle cx="62" cy="14" r="2" fill="#B8A98A" stroke="none"/>' : '';
  const beard = P.fhair === 'beard' ? Pa('M-40 14Q-38 48 0 54Q38 48 40 14Q30 34 0 34Q-30 34 -40 14Z', h) : '';
  const stub = P.fhair === 'stubble' ? [[-16,36],[-8,40],[0,42],[8,40],[16,36],[-22,30],[22,30],[0,36]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="rgba(60,40,35,.55)" stroke="none"/>`).join('') : '';
  const must = P.fhair === 'mustache' ? Pa('M-14 20Q-7 14 0 19Q7 14 14 20Q7 25 0 22Q-7 25 -14 20Z', h) : '';
  const blush = P.blush ? '<ellipse cx="-34" cy="22" rx="9" ry="5.5" fill="rgba(244,150,160,.55)" stroke="none"/><ellipse cx="34" cy="22" rx="9" ry="5.5" fill="rgba(244,150,160,.55)" stroke="none"/>' : '';
  const mouth = m === 'love' ? '<path d="M-10 22Q0 38 10 22Z" fill="#E08A8A"/>' : m === 'yuck' ? '<path d="M-14 28q5 -6 9 0q5 6 9 0q5 -6 9 0" fill="none"/>' : m === 'meh' ? '<path d="M-9 31Q0 23 9 31" fill="none"/>' : m === 'ok' ? '<path d="M-8 27H8" fill="none"/>' : '<path d="M-8 24Q0 33 8 24" fill="none"/>';
  const mblush = m === 'love' ? '<ellipse cx="-34" cy="22" rx="10" ry="6" fill="rgba(244,130,160,.6)" stroke="none"/><ellipse cx="34" cy="22" rx="10" ry="6" fill="rgba(244,130,160,.6)" stroke="none"/>' : m === 'yuck' ? '<ellipse cx="-34" cy="22" rx="10" ry="6" fill="rgba(160,205,120,.7)" stroke="none"/><ellipse cx="34" cy="22" rx="10" ry="6" fill="rgba(160,205,120,.7)" stroke="none"/>' : '';
  const extra = m === 'love' ? '<path d="M46 -30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#F2C94C" stroke="#C9A227" stroke-width="1.2"/><path d="M-50 -34c-4 -8 -14 -2 -8 5l8 8 8 -8c6 -7 -4 -13 -8 -5z" fill="#F4A6BE" stroke="#D77B93" stroke-width="1.5"/>' : m === 'happy' ? '<path d="M50 -26l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#F7DE6A" stroke="#C9A227" stroke-width="1.2"/>' : m === 'meh' ? '<path d="M52 -10q6 11 0 15q-6 -4 0 -15z" fill="#CFE8F3" stroke-width="1.3"/>' : m === 'yuck' ? '<path d="M46 -8q7 12 0 17q-7 -5 0 -17z" fill="#CFE8F3" stroke-width="1.3"/><path d="M-60 -20q-6 -6 0 -12M-68 -16q-6 -6 0 -12" fill="none" stroke="#8FB86A" stroke-width="2.5"/>' : '';
  const fr2 = P.freckles ? [[-38,16],[-31,20],[-26,14],[26,14],[31,20],[38,16]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="rgba(150,90,60,.7)" stroke="none"/>`).join('') : '';
  const mark = P.mark ? `<circle cx="27" cy="27" r="1.9" fill="${INK}" stroke="none"/>` : '';
  const vit = P.vitiligo ? '<g fill="rgba(255,246,238,.78)" stroke="none"><ellipse cx="-30" cy="-4" rx="10" ry="6"/><ellipse cx="27" cy="31" rx="7" ry="5"/><path d="M-8 -26q8 -5 13 2q-5 8 -13 -2z"/></g>' : '';
  const scar = P.scar ? '<path d="M24 -2L35 13M26 9L33 4" stroke="rgba(150,80,70,.75)" stroke-width="1.8" fill="none"/>' : '';
  const glasses = P.glasses === 'round' ? '<g fill="rgba(255,255,255,.25)"><circle cx="-20" cy="8" r="13"/><circle cx="20" cy="8" r="13"/></g><path d="M-7 8h14" fill="none"/>'
                : P.glasses === 'square' ? '<g fill="rgba(255,255,255,.25)"><rect x="-34" y="-3" width="26" height="22" rx="5"/><rect x="8" y="-3" width="26" height="22" rx="5"/></g><path d="M-8 6h16" fill="none"/>' : '';
  const acc = P.acc === 'clip' && !isCov ? '<path d="M34 -34l6 -6 6 6-6 6z" fill="#F6D5D8"/>' : P.acc === 'bow' && !isCov ? '<path d="M30 -40l11 -7v14zM52 -40l-11 -7v14z" fill="#F6D5D8"/><circle cx="41" cy="-40" r="3.6" fill="#E8A0B0"/>' : '';
  const hc = COVER[P.hatC], hdk = mix(hc,'#4A3B2F',.25);
  const hat = isCov ? '' : P.hat === 'beanie' ? `<path d="M-56 -8Q-62 -68 0 -70Q62 -68 56 -8Q0 -24 -56 -8Z" fill="${hc}"/><path d="M-56 -8Q0 -24 56 -8L54 2Q0 -14 -54 2Z" fill="${hdk}"/>${Ci(0,-72,9,hdk)}`
    : P.hat === 'cap' ? `<path d="M-54 -8Q-58 -64 0 -66Q58 -64 54 -8Z" fill="${hc}"/><path d="M-6 -14Q36 -22 68 -6Q36 -2 -6 -4Z" fill="${hdk}"/>`
    : P.hat === 'headband' ? `<path d="M-52 -18Q0 -42 52 -18L50 -6Q0 -30 -50 -6Z" fill="${hc}"/>`
    : P.hat === 'crown' ? [[-46,-22,'#F4A6BE'],[-30,-37,'#FFFFFF'],[-12,-43,'#F2C94C'],[6,-44,'#F4A6BE'],[24,-39,'#FFFFFF'],[40,-28,'#F2C94C']].map(([x,y,c]) => `<ellipse cx="${x+5}" cy="${y+3}" rx="8" ry="3.5" fill="#9ED08A"/>${Ci(x,y,6.5,c)}`).join('') : '';
  const brows = {soft:'<path d="M-30 -6Q-20 -12 -10 -6M10 -6Q20 -12 30 -6" fill="none" stroke-width="2"/>', thick:'<path d="M-31 -6Q-20 -13 -9 -6M9 -6Q20 -13 31 -6" fill="none" stroke-width="4.2"/>',
                 arched:'<path d="M-30 -3Q-22 -16 -10 -6M10 -6Q22 -16 30 -3" fill="none" stroke-width="2.4"/>', none:''}[P.brows] || '';
  return `${bk}${body}${ears}${ear2}${aid}${headShape(skin)}${vit}${beard}${fr}${hat}${acc}${blush}${mblush}${eyesSVG(m)}${brows}${mouth}${stub}${must}${fr2}${mark}${scar}${glasses}${extra}`;
}
const SVGA = 'fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const sw = (k,i,c) => `<i class="sw ${P[k] === i ? 'on' : ''}" data-k="${k}" data-n="${i}" style="background:${c}"></i>`;
const chip = (k,v,l) => `<span class="chip ${P[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}">${l}</span>`;
const tgl = (k,l) => `<span class="chip ${P[k] ? 'on' : ''}" data-t="${k}">${l}</span>`;
function hairThumb(k){
  const [bk, fr] = hairParts(k, k === 'hijab' || k === 'turban' ? COVER[P.cover] : HAIRC[P.hairC], COVER[P.cover]);
  return `<svg width="64" height="50" viewBox="-32 -32 64 50" ${SVGA} stroke-width="3"><g transform="scale(.3) translate(0 20)">${bk}${headShape(skinColor())}${fr}</g></svg>`;
}
function eyeThumb(k){ const q = P.eyes; P.eyes = k; const s = `<svg width="60" height="34" viewBox="-32 -10 64 34" ${SVGA}><g transform="scale(.9)">${eyesSVG('happy')}</g></svg>`; P.eyes = q; return s; }
function faceThumb(k){ const sh = k === 'oval' ? '<ellipse rx="17" ry="21"/>' : k === 'square' ? '<rect x="-19" y="-17" width="38" height="34" rx="12"/>' : '<ellipse rx="20" ry="18"/>';
  return `<svg width="60" height="34" viewBox="-30 -20 60 40" ${SVGA}><g fill="${skinColor()}">${sh}</g></svg>`; }
function panelHTML(){
  if(tab === 'Skin') return `<h4>Skin tone</h4><div class="row" style="gap:8px">${SKIN.map((c,i) => sw('skin',i,c)).join('')}</div>
    <h4>Undertone <span style="font-weight:400;opacity:.7;font-family:var(--body);font-size:12px">(cooler &larr; &rarr; warmer)</span></h4><input type="range" id="under" min="0" max="100" value="${P.under}" aria-label="Undertone">
    <div style="font-size:12px;opacity:.7;margin-top:8px">Twelve tones from very fair to very deep. Skin details like freckles, vitiligo and scars are in the Face tab.</div>`;
  if(tab === 'Hair'){
    const isCov = P.hair === 'hijab' || P.hair === 'turban';
    return `<div class="row" style="margin-top:6px">${['all','straight','wavy','curly','coily'].map(t => `<span class="chip ${tex === t ? 'on' : ''}" data-tex="${t}">${t[0].toUpperCase()+t.slice(1)}</span>`).join('')}</div>
      <div class="row" style="margin-top:8px;gap:6px">${HAIRS.filter(([,,x]) => tex === 'all' || x === tex || x === 'any').map(([k,l]) => `<div class="tile ${P.hair === k ? 'on' : ''}" data-k="hair" data-v="${k}">${hairThumb(k)}<span>${tr('hair', k, null, l)}</span></div>`).join('')}</div>
      <h4>${isCov ? 'Fabric color' : 'Hair color'}</h4><div class="row" style="gap:7px">${isCov ? COVER.map((c,i) => sw('cover',i,c)).join('') : HAIRC.map((c,i) => sw('hairC',i,c)).join('')}</div>`;
  }
  if(tab === 'Face') return `<h4>Face shape</h4><div class="row">${['round','oval','square'].map(k => `<div class="tile ${P.face === k ? 'on' : ''}" data-k="face" data-v="${k}" style="height:52px">${faceThumb(k)}<span>${k}</span></div>`).join('')}</div>
    <h4>Eyes</h4><div class="row">${['round','almond','curved','sleepy'].map(k => `<div class="tile ${P.eyes === k ? 'on' : ''}" data-k="eyes" data-v="${k}" style="height:52px">${eyeThumb(k)}<span>${k}</span></div>`).join('')}</div>
    <h4>Eye color</h4><div class="row" style="gap:8px">${EYEC.map((c,i) => sw('eyeC',i,c)).join('')}</div>
    <h4>Brows</h4><div class="row">${[['soft','Soft'],['thick','Thick'],['arched','Arched'],['none','None']].map(([v,l]) => chip('brows',v,l)).join('')}</div>
    <h4>Facial hair</h4><div class="row">${[['none','None'],['stubble','Stubble'],['mustache','Mustache'],['beard','Beard']].map(([v,l]) => chip('fhair',v,l)).join('')}</div>
    <h4>Skin details</h4><div class="row">${tgl('freckles','Freckles')}${tgl('mark','Beauty mark')}${tgl('blush','Blush')}${tgl('vitiligo','Vitiligo')}${tgl('scar','Scar')}</div>`;
  if(tab === 'Outfit') return `<h4>Shirt</h4><div class="row" style="gap:8px">${SHIRT.map((c,i) => sw('shirt',i,c)).join('')}</div>
    <h4>Neckline</h4><div class="row">${[['crew','Crew'],['collar','Collar'],['turtle','Turtleneck']].map(([v,l]) => chip('top',v,l)).join('')}</div>
    <h4>Apron</h4><div class="row" style="gap:8px">${APRON.map((c,i) => sw('apron',i,c)).join('')}</div>
    <h4>Apron pattern</h4><div class="row">${[['plain','Plain'],['stripes','Stripes'],['dots','Dots']].map(([v,l]) => chip('pattern',v,l)).join('')}</div>
    <h4>Shoulders</h4><div class="row">${[['slim','Slim'],['avg','Average'],['broad','Broad']].map(([v,l]) => chip('build',v,l)).join('')}</div>`;
  const isCov = P.hair === 'hijab' || P.hair === 'turban';
  return `<h4>Glasses</h4><div class="row">${[['none','None'],['round','Round'],['square','Square']].map(([v,l]) => chip('glasses',v,l)).join('')}</div>
    <h4>Hat</h4><div class="row">${isCov ? '<span style="font-size:12px;opacity:.7">Your head covering is the hat.</span>' : [['none','None'],['beanie','Beanie'],['cap','Cap'],['headband','Headband'],['crown','Flower crown']].map(([v,l]) => chip('hat',v,l)).join('')}</div>
    ${!isCov && P.hat !== 'none' && P.hat !== 'crown' ? `<div class="row" style="gap:8px;margin-top:6px">${COVER.map((c,i) => sw('hatC',i,c)).join('')}</div>` : ''}
    <h4>Hair accessory</h4><div class="row">${[['none','None'],['clip','Clip'],['bow','Bow']].map(([v,l]) => chip('acc',v,l)).join('')}</div>
    <h4>Earrings</h4><div class="row">${[['none','None'],['studs','Studs'],['hoops','Hoops']].map(([v,l]) => chip('ear',v,l)).join('')}</div>
    <h4>Assistive</h4><div class="row">${tgl('hearing','Hearing aid')}</div>`;
}



/* ===== core.js : state, sound, shell (menus, bars), popups, journal, shop, save files, navigation ===== */
const $ = id => document.getElementById(id);
const isVi = () => !!(typeof G !== 'undefined' && G && G.lang === 'vi' && typeof VI !== 'undefined' && VI && VI.ui);
/* t(): English text in, current language out. "Word#hint" lets two meanings share one English word. */
const t = (text, vars = {}) => {
  const key = String(text);
  const s = isVi() && VI.ui[key] ? VI.ui[key] : key.replace(/#[a-z]+$/, '');
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
};
let lastT = null, lastSay = null, RELANG = false, TOUR = null;
const _t = (...a) => { const out = t(...a); lastT = {out, text:a[0], vars:a[1]}; return out; };   /* same as t(), for places where a local variable named t hides it */
const tl = label => { const m = String(label).match(/^(&larr; )?(.*?)( &rarr;)?$/); return (m[1] || '') + t(m[2]) + (m[3] || ''); };   /* button labels with an arrow */
const tr = (group, id, field, fallback) => {
  if(!isVi()) return fallback;
  const value = VI[group] && VI[group][id];
  return field ? ((value && value[field]) ?? fallback) : (value ?? fallback);
};
const line = (group, key, fallback) => {
  if(!isVi()) return fallback;
  const src = VI[group], opts = key == null ? src : (src && src[key]);
  return Array.isArray(opts) && opts.length ? pick(opts) : fallback;
};
const pick = rnd;
const esc = s => String(s == null ? '' : s).replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const DEFAULT_PLAYER = {preset:'girl', name:'', skin:3, under:50, hair:'bob', hairC:2, cover:0, eyes:'round', eyeC:0, face:'round', brows:'soft', fhair:'none', freckles:false, mark:false, blush:true, vitiligo:false, scar:false,
  glasses:'none', acc:'clip', hat:'none', hatC:0, ear:'none', hearing:false, shirt:0, apron:0, top:'crew', pattern:'plain', build:'avg'};
let G, P, tab = 'Hair', tex = 'all', scale = 1, cur = -1, curScreen = null, rootEl = null, toastT = 0, tinyKey = 0;
const SCREENS = [], STEPS = ['Barista','Scoop','Whisk','Build','Serve'], KEY = 'matchaGame1';

/* ---------- saving ---------- */
function loadGame(){ try{ const t = localStorage.getItem(KEY); if(t){ const r = parseSave(JSON.stringify({app:'matcha-game', v:SAVE_VERSION, game:JSON.parse(t)})); if(r.ok) return r.game; } }catch(e){} return defaultGame(); }
/* The game saves in two places in this browser (localStorage + an IndexedDB backup copy).
   Save file and Save code move it to another device. */
let idbTimer = 0;
const idbOpen = () => new Promise((res, rej) => { try{ const q = indexedDB.open('matcha-game-db', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }catch(e){ rej(e); } });
const idbPut = val => idbOpen().then(db => new Promise(res => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(val, KEY); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
const idbGet = () => idbOpen().then(db => new Promise(res => { const r = db.transaction('kv').objectStore('kv').get(KEY); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); })).catch(() => null);
function persist(){
  let text = ''; try{ text = JSON.stringify(G); }catch(e){ return; }
  try{ localStorage.setItem(KEY, text); }catch(e){}
  try{ const np = nativePrefs(); if(np) np.set({key:KEY, value:text}); }catch(e){}
  clearTimeout(idbTimer); idbTimer = setTimeout(() => idbPut(text), 500);
}
const IS_NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
const nativePrefs = () => (window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Preferences) || null;
const idbDel = () => idbOpen().then(db => new Promise(res => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').delete(KEY); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
async function restoreBackup(){
  try{
    if(localStorage.getItem(KEY)) return;
    const np = nativePrefs(); if(np){ const r = await np.get({key:KEY}); if(r && r.value){ localStorage.setItem(KEY, r.value); return; } }
    const text = await idbGet(); if(text) localStorage.setItem(KEY, text);
  }catch(e){}
}
async function wipeSave(){ try{ localStorage.removeItem(KEY); }catch(e){} await idbDel(); try{ const np = nativePrefs(); if(np) await np.remove({key:KEY}); }catch(e){} }
const CODE_PREFIX = 'MG1:';
const makeCode = () => CODE_PREFIX + btoa(unescape(encodeURIComponent(serializeGame(G))));
function readCode(c){ c = String(c || '').replace(/\s+/g, ''); if(c.indexOf(CODE_PREFIX) !== 0) return null; try{ return decodeURIComponent(escape(atob(c.slice(CODE_PREFIX.length)))); }catch(e){ return null; } }
function openCodeBox(){
  const m = openModal('', {w:470});
  m.card.innerHTML = `${mhead('Save code')}
    <div style="font-size:13px;margin-bottom:4px">${t('Copy this code to move your game to another device, then paste it there.')}</div>
    <textarea class="codebox" id="cbOut" readonly></textarea>
    <div class="row" style="margin:6px 0 12px"><button class="btn b-main" id="cbCopy">${t('Copy code')}</button></div>
    <textarea class="codebox" id="cbIn" placeholder="${t('Paste a save code here')}"></textarea>
    <div class="row" style="margin-top:6px"><button class="btn" id="cbLoad">${t('Load code')}</button></div>`;
  const out = m.card.querySelector('#cbOut'), inp = m.card.querySelector('#cbIn'); out.value = makeCode();
  m.card.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); m.close(); });
  m.card.querySelector('#cbCopy').onclick = () => { snd.click(); out.select(); const done = () => toast('Copied!'); if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(done, () => { try{ document.execCommand('copy'); done(); }catch(e){} }); else { try{ document.execCommand('copy'); done(); }catch(e){} } };
  m.card.querySelector('#cbLoad').onclick = () => { snd.click(); const text = readCode(inp.value); if(!text){ toast('That code does not work.'); snd.err(); return; } applyLoaded(text); };
}
function downloadSave(){
  if(IS_NATIVE){ openCodeBox(); return; }   /* phones cannot download files from the game: use the save code */
  const blob = new Blob([serializeGame(G)], {type:'application/json'}), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'matcha-game-save.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast('Save file downloaded'); snd.ding();
}
function loadFromFile(){
  if(IS_NATIVE){ openCodeBox(); return; }
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => { const f = inp.files && inp.files[0]; if(!f) return; const r = new FileReader(); r.onload = () => applyLoaded(String(r.result)); r.readAsText(f); };
  inp.click();
}
function applyLoaded(text){
  const res = parseSave(text); if(!res.ok){ toast(res.error); snd.err(); return false; }
  G = res.game; P = G.player || {...DEFAULT_PLAYER}; persist(); updateBudget(); drawChip(); closeAllModals(); goto(clamp(G.screen, 0, G.stage)); toast('Game loaded'); snd.ding(); return true;
}

/* ---------- sound: tiny syntheSsized sounds (no sound files, nothing to license) ---------- */
const snd = {
  ctx:null, buf:null, master:null, musicGain:null, musicTimer:0, unlocked:false,
  init(){
    try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){}   /* iPhone: play even with the silent switch on */
    if(this.ctx) return;
    try{
      const A = window.AudioContext || window.webkitAudioContext; if(!A) return;
      const c = this.ctx = new A();
      this.master = c.createGain(); this.master.gain.value = 1;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 5;
      this.master.connect(comp); comp.connect(c.destination);
      this.musicGain = c.createGain(); this.musicGain.gain.value = .5; this.musicGain.connect(this.master);
      const n = c.sampleRate*.5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for(let i = 0; i < n; i++) d[i] = Math.random()*2-1; this.buf = b;
    }catch(e){}
  },
  unlock(){
    this.init(); const c = this.ctx; if(!c) return;
    if(!this.unlocked){ this.unlocked = true; try{ const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); }catch(e){} }
    if(c.state !== 'running') c.resume().then(() => this.startMusic()).catch(() => {}); else this.startMusic();
  },
  ok(){ return !!(G && G.sound !== false && this.ctx); },
  tone(f, d = .1, type = 'sine', v = .06, f2, out){ if(!this.ok()) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if(f2) o.frequency.exponentialRampToValueAtTime(f2, t+d); g.gain.setValueAtTime(v*3, t); g.gain.exponentialRampToValueAtTime(.0001, t+d); o.connect(g); g.connect(out || this.master); o.start(t); o.stop(t+d+.02); },
  noise(d = .1, v = .04, fc = 1500, type = 'bandpass', fc2){ if(!this.ok() || !this.buf) return; const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; f.type = type; f.frequency.setValueAtTime(fc, t); if(fc2) f.frequency.exponentialRampToValueAtTime(fc2, t+d); g.gain.setValueAtTime(v*3, t); g.gain.exponentialRampToValueAtTime(.0001, t+d); s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t+d+.02); },
  seq(notes, step = 110, type = 'sine', v = .06, d = .24){ notes.forEach((f, i) => setTimeout(() => this.tone(f, d, type, v), i*step)); },
  click(){ this.tone(520, .06, 'triangle', .05); this.tone(780, .05, 'sine', .025); },
  pop(){ this.tone(300, .09, 'sine', .08, 760); },
  scoop(){ this.noise(.16, .06, 2200, 'bandpass', 900); },
  sift(){ this.noise(.05, .045, 5200, 'highpass'); },
  pour(){ this.noise(.2, .05, 600 + Math.random()*350, 'bandpass'); if(Math.random() < .35) this.tone(220 + Math.random()*120, .08, 'sine', .02, 330); },
  whisk(){ this.noise(.06, .045, 2600 + Math.random()*1800, 'bandpass'); },
  ice(){ this.tone(2300, .07, 'sine', .05); setTimeout(() => this.tone(3100, .06, 'sine', .04), 45); this.noise(.05, .05, 6500, 'highpass'); },
  pump(){ this.noise(.14, .05, 520, 'bandpass', 260); this.tone(170, .12, 'sine', .07, 85); },
  lid(){ this.tone(190, .07, 'square', .03, 300); this.noise(.06, .04, 1500); },
  whoosh(){ this.noise(.28, .05, 400, 'bandpass', 2400); },
  sip(){ this.tone(230, .12, 'sine', .08, 140); setTimeout(() => this.tone(210, .12, 'sine', .07, 120), 170); },
  ding(){ this.tone(880, .25, 'sine', .07); this.tone(1320, .35, 'sine', .04); },
  coin(){ this.tone(988, .08, 'square', .03); setTimeout(() => this.tone(1319, .18, 'square', .03), 70); },
  err(){ this.tone(200, .24, 'sawtooth', .05, 100); },
  sparkle(){ this.seq([1046, 1318, 1568, 2093], 70, 'sine', .04, .16); },
  jingle(stars){ this.seq({1:[330, 262, 196], 2:[392, 330], 3:[523, 659], 4:[523, 659, 784], 5:[523, 659, 784, 1047, 1319]}[stars] || [523, 659], 120, 'triangle', .07, .3); },
  startMusic(){
    if(this.musicTimer || !this.ctx || this.ctx.state !== 'running' || !G || G.sound === false || G.music === false) return;
    const sc = [262, 294, 330, 392, 440, 523, 587, 659], pat = [0,2,4,2, 3,5,4,2, 0,2,4,6, 5,4,2,1]; let i = 0;
    this.musicTimer = setInterval(() => {
      if(!G || G.sound === false || G.music === false || document.hidden) return;
      const k = i++ % pat.length, f = sc[pat[k]];
      this.tone(f, 1.1, 'triangle', .02, null, this.musicGain);
      if(k % 4 === 0) this.tone(f/2, 1.6, 'sine', .028, null, this.musicGain);
    }, 520);
  },
  stopMusic(){ clearInterval(this.musicTimer); this.musicTimer = 0; }
};
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => snd.unlock(), {passive:true}));

/* ---------- small ui helpers ---------- */
const say = message => {
  const h = $('hint');
  lastSay = (lastT && lastT.out === message) ? {text:lastT.text, vars:lastT.vars} : {text:message};
  if (h){ h.textContent = t(message); fitEl(h); }
};
/* after a language switch: say the same hint again in the new language (only when we know its English text) */
function resay(){
  if(!lastSay || !$('hint')) return;
  const k = lastSay.text; if(!(window.VI && VI.ui && VI.ui[k]) && !/\{\w+\}/.test(k)) return;
  const h = $('hint'); h.textContent = t(k, lastSay.vars || {}); fitEl(h);
}

function toast(message, ms = 1700) {
  const el = $('toast');
  if (!el) return;

  el.textContent = t(message);
  el.classList.add('on');
  fitEl(el);

  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), ms);
}

function updateBudget(){ const n = $('budN'); if(n) n.textContent = money(G.budget); }
function shakeBudget(){ const b = $('bud'); if(!b) return; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
function dust(x, y, n, o = {}){
  const fx = $('fx'); if(!fx) return;
  for(let i = 0; i < n; i++){
    const d = document.createElement('div'), sz = 3 + Math.random()*6, c = o.color || '#8DB77A';
    d.className = 'puff'; d.style.cssText = `left:${x+(Math.random()-.5)*(o.sx||40)}px;top:${y+(Math.random()-.5)*(o.sy||10)}px;width:${sz}px;height:${sz}px;background:${Math.random() < .35 ? (o.light || 'rgba(238,246,224,.85)') : c}`;
    fx.appendChild(d);
    const dx = (Math.random()-.5)*(o.dx||34), dy = o.dy !== undefined ? o.dy*(.7+Math.random()*.6) : -(22+Math.random()*34);
    if(d.animate) d.animate([{transform:'translate(0,0) scale(.6)', opacity:.8}, {transform:`translate(${dx}px,${dy}px) scale(${1.5+Math.random()})`, opacity:0}], {duration:650+Math.random()*550, easing:'ease-out'}).onfinish = () => d.remove(); else setTimeout(() => d.remove(), 800);
  }
}
function toStage(e){ const r = $('stage').getBoundingClientRect(); return {x:(e.clientX-r.left)/scale, y:(e.clientY-r.top)/scale}; }
const METER_TXT = {needsSweet:'needs more sweet', tooSweet:'a bit too sweet', balanced:'balanced', plain:'simple', good:'good', great:'great together', unrelated:'unrelated', clash:'clashing', busy:'too many'};
const METER_COL = {needsSweet:'#B5792F', tooSweet:'#B5792F', balanced:'#2F6B2F', plain:'#6B5A4A', good:'#2F6B2F', great:'#2F6B2F', unrelated:'#B5792F', clash:'#B5523B', busy:'#B5792F'};
const meterHTML = ev => `<div class="meter"><span>${t('Balance')}</span><b style="color:${METER_COL[ev.bal.label]}">${t(METER_TXT[ev.bal.label])}</b></div><div class="meter"><span>${t('Flavors')}</span><b style="color:${METER_COL[ev.pair.kind]}">${t(METER_TXT[ev.pair.kind])}</b></div>`;
const starsHTML = n => `<span class="star">${'\u2605'.repeat(n)}</span><span class="dim">${'\u2605'.repeat(5-n)}</span>`;
const barsHTML = e => [['Sweet','sweet','#F2C879'],['Bitter','bitter','#A9876B'],['Umami','umami','#8DB77A'],['Creamy','creamy','#E9D9B5'],['Grassy','grassy','#7FB35A']]
  .map(([l,k,c]) => `<div class="srow"><span>${t(l)}</span><div class="bar"><div style="width:${clamp((e[k]||0)*10,0,100)}%;background:${c}"></div></div></div>`).join('');
/* ---------- popups ---------- */
const modals = [];
function openModal(html, o = {}){
  if(TOUR) tourEnd(true);   /* a popup closes the guide so the two never stack */
  const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="mcard" style="width:${o.w || 520}px">${html}</div>`;
  $('layer').appendChild(m);
  const api = {el:m, card:m.firstChild, close(){ const i = modals.indexOf(api); if(i >= 0) modals.splice(i, 1); if(m.parentNode){ m.remove(); if(o.onClose) o.onClose(); } }};
  m.addEventListener('pointerdown', e => { if(e.target === m && o.dismiss !== false) api.close(); });
  m.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); api.close(); });
  modals.push(api); return api;
}
function closeAllModals(){ modals.slice().forEach(m => m.close()); }
document.addEventListener('keydown', e => { if(e.key === 'Escape' && modals.length) modals[modals.length-1].close(); });
const mhead = (title, sub = '') => `<div class="mhead"><span>${t(title)}</span><small>${t(sub)}</small><button class="btn" data-close>${t('Close')}</button></div>`;

function faceSVG(fill, size = 58){ return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linecap="round"><circle cx="32" cy="34" r="24" fill="${fill}"/><path d="M17 22L27 27M47 22L37 27"/><circle cx="24" cy="32" r="2.5" fill="#4A3B2F"/><circle cx="40" cy="32" r="2.5" fill="#4A3B2F"/><path d="M24 47Q32 40 40 47"/><path d="M12 12Q16 6 20 12M44 10Q48 4 52 10" stroke-width="2"/></svg>`; }
/* the "what a waste" popup: asks first, then takes the money */
function wasteDialog(cost, then){
  if(cost < 0.01){ then(); return; }

  const tin = (G.bowl && TINS.find(t => t.id === G.bowl.tin)) || TINS[0];
  const wasteTitle = line('wasteTitles', null, pick(WASTE_TITLES));
  const wasteLine = line('wasteLines', null, pick(WASTE_LINES));

  const m = openModal(`<div class="wcard">${faceSVG(tin.tin)}<div class="wtitle">${wasteTitle}</div><div class="wmsg">-${money(cost)}. ${wasteLine}</div><div class="row" style="justify-content:center"><button class="btn b-main" id="wKeep">${t('Keep it')}</button><button class="btn b-danger" id="wDump">${t('Dump it')}</button></div></div>`, {w:340, dismiss:false});

  snd.err();
  m.el.querySelector('#wKeep').onclick = () => { snd.click(); m.close(); };
  m.el.querySelector('#wDump').onclick = () => {
    m.close();
    G.budget = Math.max(0, +(G.budget-cost).toFixed(2));
    if(G.budget < LOW_BUDGET) G.staff = true;
    persist();
    updateBudget();
    shakeBudget();
    then();
    say('Fresh start.');
    if(G.staff) toast('Staff shift: free practice');
  };
}

/* ---------- character chip in the top bar ---------- */
function drawChip(){
  const keep = P; P = G.player || DEFAULT_PLAYER;
  const rawName = (P.name || '').trim();
  const name = esc(rawName || t('Barista'));
  const svg = `<svg width="30" height="30" viewBox="-78 -88 156 150" fill="none" stroke="#8A6F5A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${charSVG('happy', false)}</svg>`;
  P = keep;
  if($('chip')) $('chip').innerHTML = svg + `<span>${name}</span>`;
}
/* ---------- menu, how to play, new game ---------- */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function openMenu(){
  const half = (a, label) => `<button class="btn" style="flex:1" data-a="${a}">${label}</button>`;
  const m = openModal(`${mhead('Menu')}<div style="display:flex;flex-direction:column;gap:8px">
    <button class="btn b-main" data-close>${t('Resume')}</button>
    <div class="row" style="flex-wrap:nowrap">${half('journal', t('Journal'))}${half('how', t('How to play'))}</div>
    <div class="row" style="flex-wrap:nowrap">${half('padm', t('Smaller game'))}${half('padp', t('Bigger game'))}</div>
    <div class="row" style="flex-wrap:nowrap">${half('full', t(isFull() ? 'Zoom out' : 'Zoom in'))}${half('lang', t('Language') + ': ' + (G.lang === 'vi' ? 'VI' : 'EN'))}</div>
    <div class="row" style="flex-wrap:nowrap">${half('sound', `${t('Sound')}: ${t(G.sound ? 'On' : 'Off')}`)}${half('music', `${t('Music')}: ${t(G.music !== false ? 'On' : 'Off')}`)}</div>
    <div style="font-size:12px;opacity:.75;line-height:1.3">${IS_NATIVE ? t('Your progress saves automatically on this phone.') : t('Your progress saves automatically in this browser. Keep playing in the same browser and do not clear site data.')}</div>
    <button class="btn b-danger" data-a="new">${t('New game')}</button>
  </div>`, {w:420});

  m.el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    snd.click();

    if(a === 'journal'){ m.close(); openJournal(); }
    else if(a === 'how'){ m.close(); tourStart(PAGE); }
      else if(a === 'padm' || a === 'padp'){ G.pad = Math.max(0, Math.min(56, (G.pad || 0) + (a === 'padm' ? 8 : -8))); persist(); applyPad(); toast(t('Screen margin') + ': ' + (G.pad / 8)); }
      else if(a === 'full'){ m.close(); toggleFull(); }
      else if(a === 'lang'){ m.close(); setLang(G.lang === 'vi' ? 'en' : 'vi'); }
    else if(a === 'lang'){ m.close(); setLang(G.lang === 'vi' ? 'en' : 'vi'); }
    else if(a === 'sound'){
      G.sound = !G.sound;
      persist();
      b.textContent = `${t('Sound')}: ${t(G.sound ? 'On' : 'Off')}`;
      if(G.sound){ snd.ding(); snd.startMusic(); } else snd.stopMusic();
    }
    else if(a === 'music'){
      G.music = G.music === false;
      persist();
      b.textContent = `${t('Music')}: ${t(G.music !== false ? 'On' : 'Off')}`;
      if(G.music !== false) snd.startMusic(); else snd.stopMusic();
    }
    else if(a === 'save'){ downloadSave(); }
    else if(a === 'load'){ m.close(); loadFromFile(); }
    else if(a === 'code'){ m.close(); openCodeBox(); }
    else if(a === 'install'){ m.close(); if(installEvt){ installEvt.prompt(); installEvt = null; } }
    else if(a === 'new'){ m.close(); confirmNew(); }
  });
}

function openHow(){
  const ico = {
    scoop:'<path d="M10 52L50 28Q62 22 66 32Q64 42 52 38" stroke="#8A6F5A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="62" cy="36" r="3" fill="#8DB77A"/><circle cx="72" cy="28" r="2" fill="#8DB77A"/>',
    whisk:'<path d="M10 40L22 20L34 44L46 18L58 46L70 22" stroke="#8A6F5A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    build:'<path d="M26 14H58L54 58H30Z" fill="#F6E7C8" stroke="#8A6F5A" stroke-width="4" stroke-linejoin="round"/><path d="M29 30H55L54 40H30Z" fill="#BFD8A5"/>',
    serve:'<circle cx="42" cy="36" r="20" fill="#FBDDC9" stroke="#8A6F5A" stroke-width="4"/><path d="M34 42Q42 50 50 42" stroke="#8A6F5A" stroke-width="3" fill="none"/><circle cx="35" cy="32" r="2.5" fill="#4A3B2F"/><circle cx="49" cy="32" r="2.5" fill="#4A3B2F"/>'
  };

  const card = (k, title, description) =>
    `<div style="text-align:center;width:112px">
      <svg width="84" height="68" viewBox="0 0 84 68" style="background:#FBF6EA;border:2px solid #8A6F5A;border-radius:12px">${ico[k]}</svg>
      <div style="font-family:var(--head);font-size:16px;margin-top:4px">${t(title)}</div>
      <div style="font-size:12px;opacity:.8">${t(description)}</div>
    </div>`;

  const hm = openModal(`${mhead(t('How to play'))}
    <div class="row" style="justify-content:center;gap:12px">
      ${card('scoop','1 Scoop','Scoop, sift')}
      ${card('whisk','2 Whisk','Zigzag fast')}
      ${card('build','3 Build','Pour, layer')}
      ${card('serve','4 Serve','Sip, earn $')}
    </div>
    <p style="text-align:center;margin:12px 0 8px;font-size:14px">${t('Waste costs money. Good drinks pay a bonus.')}</p>
    <div class="row" style="justify-content:center"><button class="btn b-main" id="hTour">${t('Show me around')}</button><button class="btn" data-close>${t('Skip')}</button></div>
  `, {w:520});
  hm.el.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); hm.close(); });
  hm.el.querySelector('#hTour').onclick = () => { snd.click(); hm.close(); tourStart(PAGE); };
}

/* ---------- guided tour: where to tap, what to drag, with a Skip box ---------- */
const TOURS = {
  0:[{sel:'#preset', text:'Start here: pick Girl or Boy.'},
     {sel:'#tabs', text:'Tap these tabs to change skin, hair, face and clothes. Tap any choice to try it.'},
     {sel:'#nm', text:'Type a name for your barista. Any language works.'},
     {sel:'#tRandom', text:'No idea what to pick? Tap Random for a surprise.'},
     {sel:'#bMain', text:'Happy with your barista? Press Start brewing.'}],
  1:[{sel:'#box', text:'Tap the matcha box to choose a tin. Every tin tastes different.'},
     {sel:'#iSifter', to:'#zS', drag:1, text:'Drag the furui (sifter) onto the bowl.'},
     {sel:'#iScoop', to:'#zT', drag:1, text:'Drag the scoop into the tin.'},
     {sel:'#tinHit', text:'Now press and hold the tin to fill the scoop. Let go when it looks right.'},
     {sel:'#iScoop', to:'#zS', drag:1, text:'Drag the full scoop onto the sifter.'},
     {sel:['#iSpoon', '#iSifter'], text:'Rub the spoon (or shake the sifter) over the bowl so the powder falls through.'},
     {sel:'#gtxt', text:'This shows how much matcha is in the bowl. Aim for about 2 g.'},
     {sel:'#bMain', text:'Done? Press Next.'}],
  2:[{sel:'#tSeg', text:'Hot whisk uses the kettle. Cold whisk uses milk.'},
     {sel:'#iKettle', to:'#bowlHit', drag:1, text:'Hot whisk: the kettle heats on its base. At 70 to 80 degrees, drag it over the bowl.'},
     {sel:'#bowlHit', text:'Press and hold the bowl to pour. Let go when there is enough.'},
     {sel:'#iChasen', to:'#bowlHit', drag:1, text:'Drag the whisk into the bowl and zigzag fast. Keep going until the foam turns silky.'},
     {sel:'#tMilk', text:'Cold whisk: choose your milk here, then drag the milk over the bowl.'},
     {sel:'#bMain', text:'Smooth enough? Press Next.'}],
  3:[{sel:'#tools', text:'Choose an iced or hot glass first. Stir mixes the layers.'},
     {sel:'#iBowl', text:'Press and hold your bowl to pour the matcha into the glass.'},
     {sel:'#iMilk', text:'Press and hold the milk carton to pour. Tap the name under it to pick another milk.'},
     {sel:'#iSyr', text:'Tap the bottle to pump syrup. Tap the name under it to pick a flavor.'},
     {sel:'#iIce', text:'Tap the ice to drop in cubes. Iced glass only.'},
     {sel:'#iFoam', text:'Press and hold the pitcher to add foam on top.'},
     {sel:'#iTop', text:'Press and hold the jar to sprinkle a topping.'},
     {sel:'#stats', text:'This card tells you how your drink is doing.'},
     {sel:'#bMain', text:'All set? Press the green button to serve it.'}],
  4:[{sel:'#drink', to:'#zone', drag:1, text:'Drag your drink to the customer.'},
     {sel:'#bubble', text:'The customer tells you what they think here.'},
     {sel:'#bud', text:'Good drinks earn coins. Waste costs coins.'},
     {sel:'#bMain', text:'Then press Make another to keep playing.'}]
};
function tourRect(sel){
  const st = $('stage'); if(!st) return null;
  for(const q of [].concat(sel)){
    const el = st.querySelector(q); if(!el) continue;
    const r = el.getBoundingClientRect(); if(r.width < 2 || r.height < 2) continue;
    const b = st.getBoundingClientRect();
    return {x:(r.left-b.left)/scale, y:(r.top-b.top)/scale, w:r.width/scale, h:r.height/scale};
  }
  return null;
}
function tourStart(page, i0){
  tourEnd(true); closeAllModals();
  const steps = (TOURS[page] || []).filter(s => tourRect(s.sel));
  if(!steps.length) return;
  if(!G.seen) G.seen = {}; G.seen['tour' + page] = true; persist();
  TOUR = {page, steps, i:Math.max(0, Math.min(i0 || 0, steps.length-1))};
  tourDraw();
}
function tourEnd(silent){
  const el = $('coach'); if(el) el.remove();
  TOUR = null; if(!silent) snd.click();
}
function tourDraw(){
  const T = TOUR; if(!T) return;
  const st = T.steps[T.i], r = tourRect(st.sel);
  if(!r){ if(T.i < T.steps.length-1){ T.i++; tourDraw(); } else tourEnd(true); return; }
  let el = $('coach'); if(!el){ el = document.createElement('div'); el.id = 'coach'; $('layer').appendChild(el); }
  const last = T.i === T.steps.length-1, pad = 6, hx = r.x-pad, hy = r.y-pad, hw = r.w+pad*2, hh = r.h+pad*2;
  let drag = '';
  const q = st.to && tourRect(st.to);
  if(q){
    const x1 = r.x + r.w/2, y1 = r.y + r.h/2, x2 = q.x + q.w/2, y2 = q.y + q.h/2, cx = (x1+x2)/2, cy = Math.min(y1, y2) - 46, d = `M${x1.toFixed(0)} ${y1.toFixed(0)}Q${cx.toFixed(0)} ${cy.toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}`;
    drag = `<svg width="800" height="500" viewBox="0 0 800 500" style="position:absolute;left:0;top:0;pointer-events:none"><defs><marker id="cah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M1 1L7 4L1 7Z" fill="#FFFDF2"/></marker></defs>
      <path d="${d}" fill="none" stroke="#FFFDF2" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" marker-end="url(#cah)"/>
      <circle r="10" fill="#8FC77F" stroke="#FFFDF2" stroke-width="3"><animateMotion dur="1.7s" repeatCount="indefinite" path="${d}"/></circle></svg>`;
  }
  const dots = T.steps.map((_, k) => `<i class="${k === T.i ? 'on' : ''}"></i>`).join('');
  el.innerHTML = `<div class="cdim"></div><div class="cspot" style="left:${hx}px;top:${hy}px;width:${hw}px;height:${hh}px"></div>${drag}
    <div class="ccard" id="ccard" style="left:0;top:0;width:276px">
      <div class="chead"><span>${t('Quick guide')} ${T.i+1}/${T.steps.length}</span><button class="btn b-danger" id="cSkip">${t(last ? 'End' : 'Skip')}</button></div>
      <div class="ctext">${esc(t(st.text))}</div>
      <div class="crow"><div class="cdots">${dots}</div><div class="row" style="flex-wrap:nowrap;gap:6px">${T.i > 0 ? `<button class="btn" id="cBack">${t('Back')}</button>` : ''}<button class="btn b-main" id="cNext">${t(last ? 'Got it!' : 'Next')}</button></div></div>
    </div>`;
  const card = $('ccard'), CW = 276, CH = card.offsetHeight; let cx, cy;
  if(hy + hh + 12 + CH <= 442){ cy = hy + hh + 12; cx = hx + hw/2 - CW/2; }
  else if(hy - CH - 12 >= 8){ cy = hy - CH - 12; cx = hx + hw/2 - CW/2; }
  else { cy = Math.max(8, Math.min(442-CH, hy)); cx = hx > CW + 20 ? hx - CW - 12 : hx + hw + 12; }
  card.style.left = Math.max(8, Math.min(792-CW, cx)) + 'px'; card.style.top = Math.max(8, cy) + 'px';
  $('cSkip').onclick = () => tourEnd();
  $('cNext').onclick = () => { snd.click(); if(last) tourEnd(true); else { T.i++; tourDraw(); } };
  if($('cBack')) $('cBack').onclick = () => { snd.click(); T.i--; tourDraw(); };
  fitAll(card);
}
document.addEventListener('keydown', e => { if(e.key === 'Escape' && TOUR) tourEnd(); });
/* ---------- journal (recipes, real drinks, save file) ---------- */
function openJournal(which = 'recipes'){
  const m = openModal('', {w:640});
  let tab = which;

  const draw = () => {
    const tabs = [
      ['recipes', 'My drinks'],
      ['real', 'Real drinks']
    ].map(([k, label]) =>
      `<button class="chip ${tab === k ? 'on' : ''}" data-t="${k}">${t(label)}</button>`
    ).join('');

    let body = '';

    if(tab === 'recipes'){
      body = G.journal.length
        ? G.journal.map(e => `
          <div class="entry">
            <div>
              <b>${esc((e.names && e.names[G.lang]) || e.name)}</b>
              ${e.real ? ` <span class="chip on" style="font-size:11px;padding:0 7px">${t('Real drink')}</span>` : ''}
              <br>${starsHTML(e.stars)}
              <br>${esc(e.tin)} · ${t(e.mode === 'iced' ? 'iced' : 'hot')}
            </div>
            <div>${barsHTML(e)}</div>
          </div>
        `).join('')
        : `<p>${t('No drinks yet. Serve one and it appears here.')}</p>`;
    }

    else if(tab === 'real'){
      body = Object.entries(REAL_SETS).map(([set, ids]) => {
        const got = ids.filter(i => G.collection.includes(i)).length;

        return `
          <h4>${t(set[0].toUpperCase() + set.slice(1))}: ${got}/${ids.length}
            <span style="opacity:.6;font-family:var(--body);font-size:12px">
              (${t('set bonus')} ${money(SET_BONUS[set])})
            </span>
          </h4>
          <div class="row">
            ${ids.map(i => {
              const r = RECIPES.find(x => x.id === i);
              const ok = G.collection.includes(i);
              return `<span class="chip ${ok ? 'on' : ''}" data-rid="${ok ? i : ''}" style="${ok ? 'cursor:pointer' : ''}" title="${esc(r.hint)}">${ok ? '\u2713 ' : '\u25CB '}${esc(r.name)}</span>`;
            }).join('')}
          </div>
        `;
      }).join('');
    }

    else {
      body = `
        <p>${t('Your game saves itself in this browser. To keep a copy or move to another device, save a file.')}</p>
        <div class="row" style="gap:10px">
          <button class="btn b-main" data-a="save">${t('Save to file')}</button>
          <button class="btn" data-a="load">${t('Load from file')}</button>
          <button class="btn" data-a="code">${t('Save code')}</button>
        </div>
        <p style="font-size:13px;opacity:.75">
          ${t('File name')}: matcha-game-save.json.
          ${t('It holds your barista, budget, shop items and journal.')}
        </p>
      `;
    }

    m.card.innerHTML = `
      ${mhead(t('Journal'), t('{n} drinks', {n:G.journal.length}))}
      <div class="row" style="margin-bottom:8px">${tabs}</div>
      <div>${body}</div>
    `;

    m.card.querySelectorAll('[data-close]').forEach(b =>
      b.onclick = () => {
        snd.click();
        m.close();
      }
    );

    m.card.querySelectorAll('[data-t]').forEach(b =>
      b.onclick = () => {
        snd.click();
        tab = b.dataset.t;
        draw();
      }
    );

    m.card.querySelectorAll('[data-rid]').forEach(c => { if(c.dataset.rid) c.onclick = () => { snd.click(); openRealCard(c.dataset.rid); }; });
    m.card.querySelectorAll('[data-a]').forEach(b =>
      b.onclick = () => {
        snd.click();
        if(b.dataset.a === 'save'){
          downloadSave();
        } else if(b.dataset.a === 'code'){
          m.close();
          openCodeBox();
        } else {
          m.close();
          loadFromFile();
        }
      }
    );
  };

  draw();
  return m;
}
/* ---------- tool shop (first and last page only) ---------- */
function shopState(tool, row){
  const id = row[0], price = row[3], tier = row[2];
  if(G.equip[tool] === id) return 'eq';
  if(G.owned[tool].includes(id)) return 'own';
  if(tier === 'Legendary' && G.recipesMade < 10) return 'lock';
  return G.budget >= price ? 'buy' : 'poor';
}
function openShop(startTool = 'chawan'){
  const m = openModal('', {w:720});
  let tl = startTool;

  const draw = () => {
    const T = TOOLS.find(x => x.id === tl);
    const toolLabel = tr('tools', tl, 'label', T.label);
    const toolSub = tr('tools', tl, 'sub', T.sub);

    const tabs = TOOLS.map(x => `
      <button class="chip ${x.id === tl ? 'on' : ''}" data-tool="${x.id}">
        ${tr('tools', x.id, 'label', x.label)}
      </button>
    `).join('');

    const cards = T.rows.map(r => {
      const st = shopState(tl, r);

      const label = {
        eq: t('Equipped'),
        own: t('Equip'),
        buy: '$' + r[3],
        poor: '$' + r[3],
        lock: t('Needs 10 recipes')
      }[st];

      const extra = st === 'poor'
        ? `<div style="font-size:10px;color:#B5523B">${t('Save {n} more', {n:money(r[3]-G.budget)})}</div>`
        : '';

      const designName = G.lang === 'vi'
        ? (window.VI?.designs?.[tl]?.[r[0]] || r[1])
        : r[1];

      return `
        <div class="tcard ${st === 'eq' ? 'eq' : ''}">
          <span class="tier" style="background:${TIER_COLOR[r[2]]}">
            ${tr('tiers', r[2], null, r[2])}
          </span>
          <svg width="140" height="72" viewBox="-72 -38 144 76" fill="none" stroke="#8A6F5A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="margin-top:12px">
            <defs>${MESH}</defs>${T.draw(r[0])}
          </svg>
          <div class="nm">${esc(designName)}</div>
          <button class="btn ${st === 'buy' ? 'b-main' : ''} ${st === 'poor' || st === 'lock' ? 'poor' : ''}"
            data-id="${r[0]}"
            ${st === 'eq' || st === 'poor' || st === 'lock' ? 'disabled' : ''}>
            ${label}
          </button>
          ${extra}
        </div>
      `;
    }).join('');

    m.card.innerHTML = `
      ${mhead(t('Tool shop'), `${toolLabel} (${toolSub}) · ${t('Budget')} ${money(G.budget)}`)}
      <div class="row" style="margin-bottom:8px">${tabs}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${cards}</div>
    `;

    m.card.querySelectorAll('[data-close]').forEach(b =>
      b.onclick = () => {
        snd.click();
        m.close();
      }
    );

    m.card.querySelectorAll('[data-tool]').forEach(b =>
      b.onclick = () => {
        snd.click();
        tl = b.dataset.tool;
        draw();
      }
    );

    m.card.querySelectorAll('.tcard .btn').forEach(b =>
      b.onclick = () => {
        const row = T.rows.find(r => r[0] === b.dataset.id);
        const st = shopState(tl, row);

        if(st === 'own'){
          G.equip[tl] = row[0];
          snd.pop();
          toast(t('{item} equipped', {
            item: G.lang === 'vi'
              ? (window.VI?.designs?.[tl]?.[row[0]] || row[1])
              : row[1]
          }));
        }
        else if(st === 'buy'){
          G.budget = +(G.budget-row[3]).toFixed(2);
          G.owned[tl].push(row[0]);
          G.equip[tl] = row[0];
          snd.coin();
          updateBudget();
          toast(t('New {tool}! Equipped.', {tool: toolLabel}));
        }

        persist();
        draw();
      }
    );
  };

  draw();
  return m;
}
/* ---------- shell: top bar, hint, bottom bar ---------- */
const SHELL = `<div id="scr"></div><div id="fx"></div>
<div id="topbar"><div id="track"></div><button id="chip" aria-label="Your barista"></button>
 <div id="bud"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#F2C94C" stroke="#8A6F5A" stroke-width="1.8"/><path d="M8 4.5v7M5.8 6.5h4.4" stroke="#8A6F5A" stroke-width="1.5" stroke-linecap="round"/></svg><span id="budN">$0.00</span></div>
 <button class="btn" id="bHelp" aria-label="How to play">?</button>
 <button class="btn" id="bFull" aria-label="Full screen"></button>
 <button class="btn" id="bLang" aria-label="Language"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#8A6F5A" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5c2.6 2.4 2.6 10.6 0 13M8 1.5c-2.6 2.4-2.6 10.6 0 13"/></svg><span id="langTxt">EN</span></button>
 <button class="btn" id="bJour">Journal</button><button class="btn" id="bMenu" aria-label="Menu"><svg width="18" height="14" viewBox="0 0 18 14"><path d="M1 2h16M1 7h16M1 12h16" stroke="#8A6F5A" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>
<div id="hint" class="card"></div>
<div id="bottom"><button class="btn" id="bBack">&larr; Back</button><div id="tools"></div><button class="btn b-danger" id="bOver">Start over</button><button class="btn b-main" id="bMain">Next &rarr;</button></div>
<div id="layer"></div><div id="toast"></div>`;

function renderTracker(){
  $('track').innerHTML = STEPS.map((n, i) =>
    `<button class="pill ${i === cur ? 'on' : i < G.stage ? 'done' : i > G.stage ? 'off' : ''}" data-i="${i}">${i < G.stage && i !== cur ? '\u2713 ' : ''}${t(n)}</button>`
  ).join('');

  $('track').querySelectorAll('.pill').forEach(b =>
    b.onclick = () => {
      const i = +b.dataset.i;
      if(i <= G.stage && i !== cur){
        snd.click();
        go(i);
      }
    }
  );
}

const PAGES = ['barista.html','scoop.html','whisk.html','build.html','serve.html'];
let PAGE = 0;
/* add a page's file name here when its html is added to the game */
const PAGES_READY = ['barista.html','scoop.html','whisk.html','build.html','serve.html'];
function go(i){   /* every step is its own html page; the game state is saved first */
  if(i === cur) return;
  if(!PAGES_READY.includes(PAGES[i])){ snd.click(); toast(`${STEPS[i]} page is coming next`); return; }
  if(isFull()){ G.screen = i; persist(); softGo(i); return; }   /* a new html page would drop full screen, so switch inside this page */
  if(curScreen && curScreen.leave) curScreen.leave();
  G.screen = i; persist(); location.href = PAGES[i];
}
function softGo(i){
  closeAllModals(); if(TOUR) tourEnd(true);
  PAGE = i; document.body.dataset.page = i; document.title = `Matcha Game \u00B7 Page ${i+1} \u00B7 ${STEPS[i]}`;
  if(!SCREENS[i]) SCREENS[i] = placeholder(i);
  try{ history.replaceState(null, '', PAGES[i]); }catch(e){}
  enterPage(i); firstTime(i);
}
function firstTime(i){
  if(!G.seen) G.seen = {};
  if(i === 0 && !G.seen.how){ G.seen.how = true; persist(); setTimeout(openHow, 450); }   /* first-time players see How to play */
  else if(!G.seen['tour' + i]) setTimeout(() => { if(!modals.length && !TOUR) tourStart(i); }, 700);   /* every page explains itself once */
}
/* ---------- full screen and exit full screen, any time ---------- */
const FS_IN = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8A6F5A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>';
const FS_OUT = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8A6F5A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v4H2M14 6h-4V2M10 14v-4h4M2 10h4v4"/></svg>';
function applyPad(){ document.documentElement.style.setProperty('--pad', ((G && G.pad) || 0) + 'px'); try{ fit(); }catch(e){} }
const IN_APP = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
const fsRoot = document.documentElement;
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const canFull = () => !!(fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen);
function toggleFull(){
  try{
    if(isFull()){ try{ sessionStorage.setItem('mmFull', '0'); }catch(e){} (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    if(!canFull()){ toast('Full screen is not available in this browser. On iPhone: tap Share, then Add to Home Screen, and open the game from there.', 5200); return; }
    const p = (fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen).call(fsRoot);
    try{ sessionStorage.setItem('mmFull', '1'); }catch(e){}
    Promise.resolve(p).then(() => { try{ screen.orientation.lock('landscape').catch(() => {}); }catch(e){} }).catch(() => {});
  }catch(e){}
}
function syncFull(){
  const b = $('bFull'); if(!b) return; const f = isFull();
  b.innerHTML = f ? FS_OUT : FS_IN; b.setAttribute('aria-label', t(f ? 'Zoom out' : 'Zoom in')); b.title = t(f ? 'Zoom out' : 'Zoom in'); b.dataset.tip = t(f ? 'Zoom out' : 'Zoom in'); b.hidden = IN_APP;
}
function onFull(){
  syncFull(); fit(); setTimeout(fit, 250);
  /* leaving full screen on purpose is remembered; a page change kills this timer, so the choice survives page changes */
  if(!isFull()) setTimeout(() => { try{ sessionStorage.setItem('mmFull', '0'); }catch(e){} }, 60);
}
function goto(i){ if(i === cur) enterPage(i); else go(i); }
function enterPage(i){
  if(curScreen && curScreen.leave) curScreen.leave();
  cur = i; G.screen = i; persist(); curScreen = SCREENS[i]; rootEl.innerHTML = ''; $('fx').innerHTML = '';
  rootEl.className = (i >= 1 && i < G.stage) ? 'locked' : '';
  setBar({tools:'', main:{label:'Next &rarr;', enabled:true}, over:{label:'Start over', enabled:false}, back:{enabled:i > 0}});
  curScreen.enter(rootEl); if(curScreen.bar){ const bc = curScreen.bar(); setBar(bc); if(bc.init) bc.init(); }
  renderTracker(); updateBudget(); labelShell(); if(!RELANG) snd.whoosh();
}
function setBar(c = {}){
  if(c.tools !== undefined) $('tools').innerHTML = c.tools;

  if(c.main){
    const b = $('bMain');
    if(c.main.label !== undefined) b.innerHTML = tl(c.main.label);
    if(c.main.enabled !== undefined) b.disabled = !c.main.enabled;
  }

  if(c.over){
    const b = $('bOver');
    if(c.over.label !== undefined) b.innerHTML = tl(c.over.label);
    if(c.over.enabled !== undefined) b.disabled = !c.over.enabled;
  }

  if(c.back) $('bBack').disabled = !c.back.enabled;
  refit();
}
/* ---------- customers: a random person (built from the same body parts as the barista) or an animal ---------- */
const ANIMALS = ['cat','dog','bunny','bear','panda','frog','fox','pig'];
const CUSTOMER_NAMES = ['Mochi','Boba','Pudding','Nori','Kiwi','Biscuit','Miso','Yuzu','Taro','Sesame','Peach','Cocoa'];
function randomLook(){
  const r = Math.random, n = a => Math.floor(r()*a.length);
  return {skin:Math.floor(r()*12), under:Math.floor(r()*101), hair:pick(HAIRS)[0], hairC:n(HAIRC), cover:n(COVER), eyes:pick(['round','almond','curved','sleepy']), eyeC:n(EYEC), face:pick(['round','oval','square']),
    brows:pick(['soft','thick','arched','soft']), fhair:r() < .2 ? pick(['stubble','mustache','beard']) : 'none', freckles:r() < .25, mark:r() < .2, blush:r() < .8, vitiligo:r() < .08, scar:r() < .08,
    glasses:r() < .3 ? pick(['round','square']) : 'none', acc:r() < .25 ? pick(['clip','bow']) : 'none', hat:r() < .2 ? pick(['beanie','cap','headband','crown']) : 'none', hatC:n(COVER),
    ear:r() < .3 ? pick(['studs','hoops']) : 'none', hearing:r() < .06, shirt:n(SHIRT), apron:n(APRON), top:pick(['crew','crew','collar','turtle']), pattern:pick(['plain','plain','stripes','dots']), build:pick(['slim','avg','broad'])};
}
function makeCustomer(){
  if(Math.random() < .45) return {kind:'animal', type:pick(ANIMALS), name:pick(CUSTOMER_NAMES)};
  return {kind:'person', name:pick(NAMES), look:randomLook()};
}
function animalSVG(type, mood){
  const SK = {cat:['#F2C894','#FFF1DC'], dog:['#D9B38C','#F7E6D0'], bunny:['#F4F0EA','#FFD9E0'], bear:['#B98A62','#E8CFAE'], panda:['#FFFFFF','#FFFFFF'], frog:['#9ED08A','#E4F4C8'], fox:['#E8924A','#FFF1DC'], pig:['#F7B6C2','#FFD9E0']};
  const [fur, light] = SK[type] || SK.cat, ink = '#4A3B2F', dark = type === 'dog' ? '#A9805A' : fur;
  const ears = {
    cat:`<path d="M-46 -18L-42 -68L-8 -40Z" fill="${fur}"/><path d="M46 -18L42 -68L8 -40Z" fill="${fur}"/><path d="M-40 -30L-38 -54L-22 -41Z" fill="#F7B6C2" stroke="none"/><path d="M40 -30L38 -54L22 -41Z" fill="#F7B6C2" stroke="none"/>`,
    dog:`<ellipse cx="-50" cy="-2" rx="15" ry="30" fill="${dark}" transform="rotate(12 -50 -2)"/><ellipse cx="50" cy="-2" rx="15" ry="30" fill="${dark}" transform="rotate(-12 50 -2)"/>`,
    bunny:`<ellipse cx="-22" cy="-70" rx="12" ry="34" fill="${fur}"/><ellipse cx="22" cy="-70" rx="12" ry="34" fill="${fur}"/><ellipse cx="-22" cy="-68" rx="5.5" ry="24" fill="${light}" stroke="none"/><ellipse cx="22" cy="-68" rx="5.5" ry="24" fill="${light}" stroke="none"/>`,
    bear:`<circle cx="-38" cy="-38" r="15" fill="${fur}"/><circle cx="38" cy="-38" r="15" fill="${fur}"/><circle cx="-38" cy="-38" r="7" fill="${light}" stroke="none"/><circle cx="38" cy="-38" r="7" fill="${light}" stroke="none"/>`,
    panda:`<circle cx="-40" cy="-38" r="15" fill="${ink}"/><circle cx="40" cy="-38" r="15" fill="${ink}"/>`,
    frog:`<circle cx="-26" cy="-40" r="16" fill="${fur}"/><circle cx="26" cy="-40" r="16" fill="${fur}"/>`,
    fox:`<path d="M-48 -14L-46 -72L-8 -42Z" fill="${fur}"/><path d="M48 -14L46 -72L8 -42Z" fill="${fur}"/><path d="M-46 -58L-46 -72L-33 -63Z" fill="#fff" stroke="none"/><path d="M46 -58L46 -72L33 -63Z" fill="#fff" stroke="none"/>`,
    pig:`<path d="M-44 -26L-52 -58L-18 -42Z" fill="${fur}"/><path d="M44 -26L52 -58L18 -42Z" fill="${fur}"/>`}[type] || '';
  const body = `<path d="M-60 124Q-60 70 0 66Q60 70 60 124Z" fill="${fur}"/><ellipse cx="0" cy="118" rx="30" ry="30" fill="${light}" stroke="none"/>`;
  const head = `<ellipse cx="0" cy="2" rx="54" ry="46" fill="${fur}"/>`;
  const patches = type === 'panda' ? `<ellipse cx="-21" cy="-6" rx="12" ry="16" fill="${ink}" transform="rotate(-18 -21 -6)"/><ellipse cx="21" cy="-6" rx="12" ry="16" fill="${ink}" transform="rotate(18 21 -6)"/>`
    : type === 'fox' ? `<path d="M-54 8Q-30 30 0 24Q30 30 54 8Q40 40 0 44Q-40 40 -54 8Z" fill="#fff" stroke="none"/>` : '';
  const muzzle = type === 'pig' ? `<ellipse cx="0" cy="14" rx="20" ry="14" fill="#FFB5C2"/><circle cx="-7" cy="14" r="2.6" fill="#8A6F5A" stroke="none"/><circle cx="7" cy="14" r="2.6" fill="#8A6F5A" stroke="none"/>`
    : type === 'frog' ? '' : `<ellipse cx="0" cy="16" rx="20" ry="14" fill="${light}" stroke="none"/><ellipse cx="0" cy="9" rx="5" ry="3.6" fill="${ink}" stroke="none"/>`;
  const ey = type === 'frog' ? [[-26,-40],[26,-40]] : [[-20,-8],[20,-8]];
  const eyes = mood === 'yuck' ? ey.map(([x,y]) => `<path d="M${x-7} ${y-6}L${x+7} ${y+5}M${x-7} ${y+5}L${x+7} ${y-6}" stroke="${ink}" stroke-width="3"/>`).join('')
    : mood === 'meh' ? ey.map(([x,y]) => `<path d="M${x-7} ${y+2}H${x+7}" stroke="${ink}" stroke-width="3"/><path d="M${x-8} ${y-5}L${x+7} ${y-9}" stroke="${ink}" stroke-width="2"/>`).join('')
    : mood === 'love' ? ey.map(([x,y]) => `<path d="M${x-8} ${y+3}Q${x} ${y-9} ${x+8} ${y+3}" stroke="${ink}" stroke-width="3"/>`).join('')
    : ey.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="${type === 'frog' ? 6 : 5}" fill="${ink}" stroke="none"/><circle cx="${x+1.8}" cy="${y-2}" r="1.7" fill="#fff" stroke="none"/>`).join('');
  const my = type === 'frog' ? 18 : 28;
  const mouth = mood === 'yuck' ? `<path d="M-11 ${my+3}q4 -5 7 0q4 5 7 0q4 -5 7 0" stroke-width="2.5"/>`
    : mood === 'meh' ? `<path d="M-8 ${my+6}Q0 ${my} 8 ${my+6}" stroke-width="2.5"/>`
    : mood === 'ok' ? `<path d="M-7 ${my+2}H7" stroke-width="2.5"/>`
    : mood === 'love' ? `<path d="M-10 ${my-3}Q0 ${my+14} 10 ${my-3}Z" fill="#E58A8A"/>`
    : `<path d="M-9 ${my-1}Q-4 ${my+6} 0 ${my}Q4 ${my+6} 9 ${my-1}" stroke-width="2.5"/>`;
  const blush = mood === 'love' ? `<circle cx="-36" cy="10" r="6" fill="#F4A6BE" stroke="none" opacity=".8"/><circle cx="36" cy="10" r="6" fill="#F4A6BE" stroke="none" opacity=".8"/>`
    : mood === 'happy' ? `<circle cx="-36" cy="10" r="5" fill="#F4A6BE" stroke="none" opacity=".45"/><circle cx="36" cy="10" r="5" fill="#F4A6BE" stroke="none" opacity=".45"/>`
    : mood === 'yuck' ? `<circle cx="-36" cy="10" r="6" fill="#B8D88A" stroke="none" opacity=".75"/><circle cx="36" cy="10" r="6" fill="#B8D88A" stroke="none" opacity=".75"/>` : '';
  const heart = '<path d="M46 -44c-4 -8 -14 -2 -8 5l8 8 8 -8c6 -7 -4 -13 -8 -5z" fill="#F4A6BE" stroke="#D77B93" stroke-width="1.5"/>';
  const extras = mood === 'love' ? heart + '<path d="M-50 -42l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#F7DE6A" stroke="#C9A227" stroke-width="1.2"/>'
    : mood === 'happy' ? '<path d="M48 -38l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#F7DE6A" stroke="#C9A227" stroke-width="1.2"/>'
    : mood === 'meh' ? '<path d="M48 -6q6 10 0 14q-6 -4 0 -14z" fill="#CFE8F3" stroke-width="1.3"/>'
    : mood === 'yuck' ? '<path d="M48 -10q6 10 0 14q-6 -4 0 -14z" fill="#CFE8F3" stroke-width="1.3"/><path d="M-58 -30q-6 -6 0 -12M-66 -26q-6 -6 0 -12" fill="none" stroke="#8FB86A" stroke-width="2.5"/>' : '';
  const whisk = type === 'cat' ? `<path d="M-30 14L-54 10M-30 20L-54 22M30 14L54 10M30 20L54 22" stroke-width="2"/>` : '';
  return `<g>${ears}${body}${head}${patches}${muzzle}${eyes}${mouth}${blush}${whisk}${extras}</g>`;
}

/* ---------- matcha tin sketches: every tin has its own shape and emblem ---------- */
const TIN_LOOK = {saemidori:['round','volcano'], yabukita:['tall','fuji'], asahi:['wide','wave'], samidori:['hex','torii'], gokou:['oval','sun'], okumidori:['cube','leaf'], hikari:['bottle','sparkle'], ichibancha:['pouch','sprout']};
const TIN_MARK = {
  volcano:'<path d="M4 34L14 18L18 14H22L26 18L36 34Z"/><path d="M20 10Q16 6 20 2M25 11Q22 8 25 5" fill="none"/>',
  fuji:'<path d="M2 34L20 8L38 34Z"/><path d="M13 19L20 8L27 19L23 17L20 20L17 17Z" fill="#fff"/>',
  wave:'<path d="M3 26Q10 12 18 24Q24 14 32 22Q36 18 38 24" fill="none"/><path d="M3 33H37" fill="none"/>',
  torii:'<path d="M5 12H35M10 8V34M30 8V34M12 19H28" fill="none" stroke-width="3.4"/>',
  sun:'<circle cx="20" cy="20" r="8"/><path d="M20 4V8M20 32V36M4 20H8M32 20H36M9 9L12 12M28 28L31 31M31 9L28 12M12 28L9 31" fill="none"/>',
  leaf:'<path d="M8 30Q8 8 32 8Q32 30 8 30Z"/><path d="M10 28L28 12" fill="none"/>',
  sparkle:'<path d="M20 3L24 16L37 20L24 24L20 37L16 24L3 20L16 16Z"/>',
  sprout:'<path d="M20 35V18" fill="none"/><path d="M20 24Q7 24 7 10Q20 10 20 24Z"/><path d="M20 19Q33 19 33 5Q20 5 20 19Z"/>'};
function tinSketch(x, size){
  const [shape, mark] = TIN_LOOK[x.id] || ['round', 'leaf'], body = x.tin, lid = mixHex(x.tin, '#8A6F5A', .28), cream = '#FBF6EA';
  let g = '', cx = 50, cy = 72, sc = .8;
  if(shape === 'round'){ g = `<rect x="10" y="30" width="80" height="82" rx="16" fill="${body}"/><rect x="14" y="14" width="72" height="22" rx="9" fill="${lid}"/><circle cx="50" cy="74" r="25" fill="${cream}"/>`; cy = 74; }
  else if(shape === 'tall'){ g = `<rect x="26" y="20" width="48" height="92" rx="9" fill="${body}"/><rect x="23" y="8" width="54" height="18" rx="7" fill="${lid}"/><rect x="32" y="44" width="36" height="56" rx="7" fill="${cream}"/>`; cy = 72; sc = .75; }
  else if(shape === 'wide'){ g = `<rect x="4" y="58" width="92" height="54" rx="14" fill="${body}"/><rect x="2" y="44" width="96" height="20" rx="10" fill="${lid}"/><ellipse cx="50" cy="88" rx="32" ry="16" fill="${cream}"/>`; cy = 88; sc = .62; }
  else if(shape === 'hex'){ g = `<path d="M20 38L80 38L94 56V104Q94 112 86 112H14Q6 112 6 104V56Z" fill="${body}"/><rect x="16" y="22" width="68" height="20" rx="7" fill="${lid}"/><rect x="22" y="58" width="56" height="42" rx="9" fill="${cream}"/>`; cy = 79; sc = .75; }
  else if(shape === 'oval'){ g = `<ellipse cx="50" cy="74" rx="44" ry="38" fill="${body}"/><rect x="24" y="20" width="52" height="20" rx="8" fill="${lid}"/><ellipse cx="50" cy="76" rx="25" ry="21" fill="${cream}"/>`; cy = 76; sc = .8; }
  else if(shape === 'cube'){ g = `<path d="M10 36L26 18H92L88 36Z" fill="${lid}"/><path d="M88 36L92 18V94L88 112Z" fill="${mixHex(body, '#4A3B2F', .18)}"/><rect x="8" y="36" width="80" height="76" rx="4" fill="${body}"/><rect x="22" y="54" width="52" height="46" rx="5" fill="${cream}"/>`; cx = 48; cy = 77; sc = .75; }
  else if(shape === 'bottle'){ g = `<rect x="34" y="3" width="32" height="12" rx="4" fill="#E6C25A"/><rect x="38" y="14" width="24" height="16" fill="${lid}"/><path d="M38 30Q10 34 10 62V104Q10 112 18 112H82Q90 112 90 104V62Q90 34 62 30Z" fill="${body}"/><path d="M10 52H90" fill="none" stroke="#E6C25A" stroke-width="4"/><ellipse cx="50" cy="82" rx="26" ry="24" fill="${cream}"/>`; cy = 82; sc = .8; }
  else { g = `<path d="M18 18L82 18L88 112L12 112Z" fill="${body}"/><path d="M18 30H82" fill="none" stroke-dasharray="4 3"/><path d="M18 18L26 12L34 18L42 12L50 18" fill="none"/><path d="M14 62Q22 58 16 52M86 70Q78 66 84 60" fill="none" opacity=".4"/><rect x="26" y="50" width="48" height="52" rx="6" fill="${cream}"/>`; cy = 76; sc = .75; }
  const w = size || 84;
  return `<svg viewBox="0 0 100 120" width="${w}" height="${(w*1.2).toFixed(0)}" fill="none" stroke="#8A6F5A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="display:block;margin:0 auto">${g}<g transform="translate(${cx-20*sc} ${cy-20*sc}) scale(${sc})" fill="${x.pow}" stroke="#4A3B2F" stroke-width="2.6">${TIN_MARK[mark]}</g></svg>`;
}
const powderDish = x => `<span class="dish" style="background:radial-gradient(circle at 35% 30%,${mixHex(x.pow, '#FFFFFF', .45)},${x.pow} 55%,${mixHex(x.pow, '#4A3B2F', .25)})"></span>`;

/* ---------- drink art shared by Build and Serve ---------- */
const mixHex = (a, b, t) => { const h = c => [1,3,5].map(i => parseInt(c.slice(i, i+2), 16)); return '#' + h(a).map((v, i) => Math.round(v + (h(b)[i]-v)*t).toString(16).padStart(2, '0')).join(''); };
const DRINK_DEFS = `<linearGradient id="iceGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".8"/><stop offset="1" stop-color="#BFE0EE" stop-opacity=".45"/></linearGradient>
<linearGradient id="depthGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".2"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#4A3B2F" stop-opacity=".2"/></linearGradient>
<linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".6"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity=".14"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".45"/></linearGradient>`;
const iceCubeArt = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x-12}" y="${y-12}" width="24" height="24" rx="5" fill="url(#iceGrad)" stroke="rgba(255,255,255,.95)" stroke-width="1.6"/><rect x="${x-12}" y="${y-12}" width="24" height="24" rx="5" fill="none" stroke="rgba(138,111,90,.38)" stroke-width="1"/><path d="M${x-8} ${y-5}V${y+2}M${x-8} ${y-8}H${x-1}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".95"/><path d="M${x+5} ${y+7}L${x+9} ${y+3}" stroke="#fff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".65"/></g>`;
function foamArt(ft, xl, xr, px, color){
  if(px <= .5) return '';
  const lt = mixHex(color, '#FFFFFF', .5), n = Math.max(4, Math.round((xr-xl)/14)), w = (xr-xl)/n; let bumps = '', dots = '';
  for(let i = 0; i < n; i++){ const bx = xl + w*(i+.5), br = w*.62 + (i*7)%3; bumps += `<circle cx="${bx.toFixed(1)}" cy="${(ft+1).toFixed(1)}" r="${br.toFixed(1)}" fill="${color}"/><circle cx="${(bx-br*.3).toFixed(1)}" cy="${(ft-br*.3).toFixed(1)}" r="${(br*.26).toFixed(1)}" fill="#fff" opacity=".55"/>`; }
  for(let i = 0; i < Math.min(10, Math.round(px/3) + 3); i++) dots += `<circle cx="${(xl + 8 + ((i*37)%100)/100*(xr-xl-16)).toFixed(1)}" cy="${(ft + 2 + ((i*53)%100)/100*Math.max(px-4, 2)).toFixed(1)}" r="${(1.2 + ((i*5)%3)*.5).toFixed(1)}" fill="${lt}" opacity=".9"/>`;
  return `<rect x="300" y="${(ft+2).toFixed(1)}" width="200" height="${px.toFixed(1)}" fill="${color}"/>${bumps}<ellipse cx="400" cy="${(ft+1).toFixed(1)}" rx="${((xr-xl)/2).toFixed(1)}" ry="6" fill="${lt}" opacity=".55"/>${dots}`;
}
const strawArt = () => `<path d="M424 396L452 166" stroke="#8A6F5A" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M424 396L452 166" stroke="#F4A6BE" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M424 396L452 166" stroke="#FFFFFF" stroke-width="8" stroke-dasharray="9 13" fill="none" opacity=".85"/>`;
const steamArt = mode => mode === 'hot' ? `<g class="steam" fill="none" stroke-linecap="round"><path d="M380 238Q370 220 382 206Q394 192 384 176" stroke="#E4D8C2" stroke-width="7"/><path d="M404 234Q394 216 406 202Q418 188 408 172" stroke="#E4D8C2" stroke-width="7"/><path d="M428 238Q418 220 430 206Q442 192 432 178" stroke="#E4D8C2" stroke-width="7"/><path d="M380 238Q370 220 382 206Q394 192 384 176" stroke="#fff" stroke-width="3"/><path d="M404 234Q394 216 406 202Q418 188 408 172" stroke="#fff" stroke-width="3"/><path d="M428 238Q418 220 430 206Q442 192 432 178" stroke="#fff" stroke-width="3"/></g>` : '';
const shineArt0 = mode => mode === 'iced'
  ? `<path d="M344 234L357 380" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/><path d="M455 242L449 296" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".45"/>`
  : `<path d="M357 268V372" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/><path d="M444 274V328" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".45"/>`;

/* little kawaii face, glass glints and drops on the cup */
function shineArt(mode, mood){
  const iced = mode === 'iced', m = mood || 'happy', ink = '#4A3B2F';
  const eyes = m === 'love' ? `<path d="M373 326Q379 318 385 326M415 326Q421 318 427 326" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : m === 'yuck' ? `<path d="M373 321L385 326L373 331M427 321L415 326L427 331" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    : m === 'meh' ? `<path d="M373 328H385M415 328H427" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M372 321L386 318M414 318L428 321" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="379" cy="326" rx="3.6" ry="4.6" fill="${ink}"/><ellipse cx="421" cy="326" rx="3.6" ry="4.6" fill="${ink}"/><circle cx="380.4" cy="324.2" r="1.3" fill="#fff"/><circle cx="422.4" cy="324.2" r="1.3" fill="#fff"/>`;
  const mouth = m === 'love' ? `<path d="M391 335Q400 347 409 335Z" fill="#E98FA8" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`
    : m === 'yuck' ? `<path d="M390 341Q395 335 400 341Q405 347 410 341" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : m === 'meh' ? `<path d="M392 342Q400 335 408 342" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : m === 'ok' ? `<path d="M393 338H407" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : `<path d="M392 335Q400 343 408 335" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const face = `<g opacity=".92"><ellipse cx="364" cy="336" rx="8" ry="5" fill="#F4A6BE" opacity=".6"/><ellipse cx="436" cy="336" rx="8" ry="5" fill="#F4A6BE" opacity=".6"/>${eyes}${mouth}</g>`;
  const drops = iced ? `<g fill="rgba(255,255,255,.55)" stroke="rgba(138,111,90,.28)" stroke-width="1"><ellipse cx="350" cy="262" rx="2.6" ry="4"/><ellipse cx="452" cy="300" rx="2.2" ry="3.4"/><ellipse cx="357" cy="356" rx="2.4" ry="3.6"/><ellipse cx="446" cy="236" rx="2" ry="3"/></g>` : '';
  const glint = iced ? `<path d="M346 212Q366 206 388 208" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M360 392H440" stroke="rgba(255,255,255,.6)" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M356 247Q374 243 392 245" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M362 398H438" stroke="rgba(255,255,255,.6)" stroke-width="3" stroke-linecap="round"/>`;
  const sweat = (m === 'meh' || m === 'yuck') ? `<path d="M474 246q7 12 0 17q-7 -5 0 -17z" fill="#CFE8F3" stroke="${ink}" stroke-width="1.6"/>` : '';
  const star1 = m === 'happy' ? `<path d="M480 236L482 242L488 244L482 246L480 252L478 246L472 244L478 242Z" fill="#F7DE6A" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>` : '';
  const spark = m === 'love' ? `<g fill="#F7DE6A" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"><path d="M480 232L483 240L491 243L483 246L480 254L477 246L469 243L477 240Z"/><path d="M322 262L324 268L330 270L324 272L322 278L320 272L314 270L320 268Z"/></g>` : '';
  return shineArt0(mode) + glint + drops + face + spark + sweat + star1;
}
/* ---------- cups: the vessel changes with the drink ---------- */
const CUPS = {
  glass:{g:{top:215,bot:395,xlT:335,xrT:465,xlB:352,xrB:448,inTop:225,cap:400}},
  slim:{g:{top:205,bot:395,xlT:347,xrT:453,xlB:360,xrB:440,inTop:215,cap:400}},
  jar:{g:{top:224,bot:395,xlT:338,xrT:462,xlB:340,xrB:460,inTop:234,cap:400}},
  dome:{g:{top:215,bot:395,xlT:337,xrT:463,xlB:356,xrB:444,inTop:225,cap:400}},
  mug:{g:{top:250,bot:395,xlT:345,xrT:455,xlB:345,xrB:455,inTop:258,cap:300}},
  bowl:{g:{top:262,bot:395,xlT:316,xrT:484,xlB:350,xrB:450,inTop:270,cap:300}},
  latte:{g:{top:255,bot:395,xlT:332,xrT:468,xlB:354,xrB:446,inTop:263,cap:300}}
};
const CUP_HANDLE = {mug:'M455 278Q496 278 496 322Q496 364 452 364', latte:'M464 282Q502 280 500 320Q498 356 460 354'};
const isWhip = id => /whip|serve/.test(id || '');
const domFoam = gl => Object.entries((gl && gl.foamParts) || {}).sort((a, b) => b[1]-a[1]).map(x => x[0])[0] || '';
function cupOf(mode, recipeId, name, whip){
  const n = String(name || '').toLowerCase();
  if(mode === 'hot'){
    if(['usucha','koicha','shot','yuzuginger'].includes(recipeId) || /usucha|koicha|ceremon|shot|thin tea|thick tea|yuzu/.test(n)) return 'bowl';
    if(['hotlatte','sweetlatte','earlgrey','honeycin','hojicha','oatlatte','brownsugar','mango','blueberry','sesame','lavender','banana','pistachio'].includes(recipeId) || /latte|earl grey|honey/.test(n)) return 'latte';
    return 'mug';
  }
  if(whip || ['frappe','float','oreo'].includes(recipeId)) return 'dome';
  if(['strawberry','ube','tonic','dubai','dirty','mangotonic','watermelon','mango','blueberry','sesame','bobalatte','brownsugar','lavender','banana','hojicha'].includes(recipeId) || /strawberry|ube|tonic|dubai|dirty|layer|watermelon|mango|blueberry|boba/.test(n)) return 'slim';
  if(['cloud','coconut','lemonade','orange'].includes(recipeId) || /cloud|coconut|jar|lemonade|orange/.test(n)) return 'jar';
  return 'glass';
}
const cupD = name => {
  const g = CUPS[name].g;
  if(name === 'mug') return 'M345 250V382Q345 402 365 402H435Q455 402 455 382V250';
  if(name === 'bowl') return 'M316 262Q320 336 352 396Q356 402 366 402H434Q444 402 448 396Q480 336 484 262';
  return `M${g.xlT} ${g.top}L${g.xlB} 395Q${g.xlB} 402 ${g.xlB+8} 402H${g.xrB-8}Q${g.xrB} 402 ${g.xrB} 395L${g.xrT} ${g.top}`;
};
const cupBack = name => name === 'latte' ? '<ellipse cx="400" cy="408" rx="94" ry="9" fill="#FBF6EA" stroke="#8A6F5A" stroke-width="2.5"/><ellipse cx="400" cy="406" rx="54" ry="5" fill="#EFE4D0" stroke="none"/>'
  : name === 'bowl' ? '<path d="M372 402H428L424 410Q400 414 376 410Z" fill="#E6D8BE" stroke="#8A6F5A" stroke-width="2.5"/>' : '';
function cupFront(name, whip){
  const g = CUPS[name].g;
  if(name === 'jar') return `<rect x="${g.xlT-4}" y="${g.top-9}" width="${g.xrT-g.xlT+8}" height="14" rx="4" fill="#E2CB9C" stroke="#8A6F5A" stroke-width="2.5"/><path d="M${g.xlT+10} ${g.top-5}V${g.top+1}M${g.xlT+24} ${g.top-5}V${g.top+1}M${g.xrT-10} ${g.top-5}V${g.top+1}M${g.xrT-24} ${g.top-5}V${g.top+1}" stroke="#B8A076" stroke-width="2" fill="none"/><path d="M342 300H458M341 372H459" stroke="rgba(255,255,255,.5)" stroke-width="3" fill="none"/>`;
  if(name === 'dome'){ const h = whip ? 100 : 54; return `<path d="M${g.xlT-3} ${g.top}Q400 ${g.top-h} ${g.xrT+3} ${g.top}Z" fill="rgba(255,255,255,.26)" stroke="#8A6F5A" stroke-width="2.5"/><rect x="${g.xlT-5}" y="${g.top-3}" width="${g.xrT-g.xlT+10}" height="8" rx="3" fill="#F4F0E8" stroke="#8A6F5A" stroke-width="2.5"/><path d="M360 ${g.top-h*.32}Q374 ${g.top-h*.5} 392 ${g.top-h*.48}" stroke="#fff" stroke-width="3" fill="none" opacity=".85" stroke-linecap="round"/>`; }
  if(name === 'slim') return '<path d="M356 388H444" stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-linecap="round"/><path d="M349 232L360 372" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linecap="round" fill="none"/>';
  return '';
}
function whipArt(ft, xl, xr, depth, color){
  const w = xr-xl, cx = (xl+xr)/2, h = 14 + clamp(depth, 0, 1)*46, lt = mixHex(color, '#FFFFFF', .6), dk = mixHex(color, '#8A6F5A', .25);
  const tiers = h > 40 ? 3 : h > 26 ? 2 : 1; let out = '';
  for(let i = 0; i < tiers; i++){
    const rw = Math.max(8, w*.5*(1 - .27*i) - 2), th = Math.max(6, h/tiers*.78), y = ft - 2 - (h/tiers)*i*.92;
    out += `<ellipse cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rw.toFixed(1)}" ry="${th.toFixed(1)}" fill="${color}" stroke="${dk}" stroke-width="1.6"/><path d="M${(cx-rw*.7).toFixed(1)} ${(y-th*.15).toFixed(1)}Q${cx.toFixed(1)} ${(y+th*.6).toFixed(1)} ${(cx+rw*.7).toFixed(1)} ${(y-th*.15).toFixed(1)}" fill="none" stroke="${dk}" stroke-width="1.2" opacity=".5"/>`;
  }
  const tipY = ft - h*.96 - 6;
  out += `<path d="M${(cx-7).toFixed(1)} ${(tipY+9).toFixed(1)}Q${(cx-2).toFixed(1)} ${(tipY-12).toFixed(1)} ${(cx+4).toFixed(1)} ${(tipY-4).toFixed(1)}Q${(cx+10).toFixed(1)} ${(tipY+4).toFixed(1)} ${(cx+6).toFixed(1)} ${(tipY+10).toFixed(1)}Z" fill="${color}" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${(cx-w*.18).toFixed(1)}" cy="${(ft-h*.32).toFixed(1)}" rx="${(w*.1).toFixed(1)}" ry="2.6" fill="${lt}" opacity=".85"/>`;
  return out;
}
/* ---------- real drinks: the finished menu version ---------- */
const MG = '#78B143', ML = '#FBF6EA';
const SHOW = {   /* layers bottom to top [color, share]; foam [color, whipped?, depth]; garnish list; menu price */
  usucha:{L:[[MG,1]], price:3.5, desc:'Whisked thin tea: just matcha and hot water, silky and bright.'},
  koicha:{L:[['#5E9A31',1]], price:5, desc:'Thick, glossy ceremonial tea. Rich, sweet and deep green.'},
  shot:{L:[['#5E9A31',1]], price:3, desc:'A small, strong concentrate of whisked matcha.'},
  hotlatte:{L:[[ML,.7],[MG,.3]], garn:['dust'], price:5, desc:'Steamed milk and whisked matcha. Warm and cozy.'},
  icedlatte:{L:[[ML,.62],[MG,.38]], ice:4, price:5, desc:'Cold milk over ice with whisked matcha poured on top.'},
  sweetlatte:{L:[['#EBC252',.12],[ML,.5],[MG,.38]], ice:2, price:5.5, desc:'A matcha latte with one sweet syrup.'},
  dirty:{L:[[ML,.5],[MG,.28],['#4A3226',.22]], ice:3, price:6, desc:'Matcha latte with a shot of espresso floating on top.'},
  tonic:{L:[['#E9F2F4',.62],[MG,.38]], ice:5, garn:['lemon'], price:6, desc:'Whisked matcha over bubbly tonic and ice. Bright and zingy.'},
  strawberry:{L:[['#F0657A',.2],[ML,.5],[MG,.3]], ice:3, foam:['#F8C9D2',1,.55], garn:['strawberry'], price:7.5, desc:'In-house strawberry puree, cold milk and matcha, finished with strawberry cream.'},
  ube:{L:[['#B9A0D8',.2],[ML,.48],[MG,.32]], ice:3, foam:['#D9C3EE',0,.5], price:7.5, desc:'Purple yam syrup, milk and matcha under ube cold foam.'},
  earlgrey:{L:[['#B9A98E',.18],[ML,.5],[MG,.32]], ice:3, foam:['#E2D8C4',0,.5], garn:['petal'], price:7, desc:'Bergamot Earl Grey with matcha and a soft Earl Grey cream.'},
  honeycin:{L:[['#EBC252',.14],[ML,.52],[MG,.34]], ice:3, garn:['cinnamon','dust'], price:6.5, desc:'Golden honey, milk and matcha with a cinnamon stick.'},
  cloud:{L:[[ML,.5],[MG,.5]], ice:3, foam:['#FFFDF6',1,.9], garn:['dust'], price:7, desc:'A floating cloud of cream on top of iced matcha.'},
  coconut:{L:[['#F4F1E8',.55],[MG,.45]], ice:3, garn:['coconut'], price:7, desc:'Coconut milk or water with matcha and toasted coconut.'},
  dubai:{L:[['#5A3A2A',.1],['#A9C97B',.14],[ML,.42],[MG,.34]], ice:3, foam:['#9A6B4F',1,.6], garn:['pistachio','drizzle'], price:9.5, desc:'Pistachio sauce, matcha and chocolate cream, finished with crushed pistachio.'},
  watermelon:{L:[['#F0657A',.36],['#EAF4F6',.26],[MG,.38]], ice:4, garn:['wmelon'], price:7.5, desc:'Fresh watermelon juice and sparkling water, topped with matcha.'},
  mangotonic:{L:[['#F6B64A',.24],['#E9F2F4',.4],[MG,.36]], ice:5, garn:['orange'], price:7.5, desc:'Mango, tonic and matcha. Tropical and fizzy.'},
  lemonade:{L:[['#F6E58A',.62],[MG,.38]], ice:5, garn:['lemon'], price:6, desc:'Tart lemonade over ice with matcha swirling on top.'},
  orange:{L:[['#F5A53B',.62],[MG,.38]], ice:5, garn:['orange'], price:6, desc:'Fresh orange juice and ice with a matcha float.'},
  yuzuginger:{L:[['#F2DE7A',1]], garn:['dust'], price:6, desc:'A hot tea with yuzu, ginger honey and matcha. Bright and warming.'},
  float:{L:[[ML,.5],[MG,.5]], ice:3, foam:['#FFF4D6',1,.95], garn:['wafer','dust'], price:8.5, desc:'A scoop of soft-serve floating on iced matcha.'},
  oreo:{L:[['#5A3A2A',.1],[ML,.52],[MG,.38]], ice:3, foam:['#FFFDF6',1,.8], garn:['cookie'], price:8, desc:'Matcha latte with whipped cream and chocolate cookie crumbs.'},
  frappe:{L:[['#B5D98A',1]], ice:0, foam:['#FFFDF6',1,.9], garn:['dust'], price:7.5, desc:'Icy blended matcha with a tall swirl of whipped cream.'},
  bobalatte:{L:[['#6E4E3A',.2],[ML,.46],[MG,.34]], ice:2, garn:['boba'], price:7.5, desc:'Brown sugar syrup, boba pearls, milk and matcha.'},
  brownsugar:{L:[['#8A5A3A',.18],[ML,.5],[MG,.32]], ice:3, price:7, desc:'Brown sugar streaks, cold milk and cold-whisked matcha.'},
  mango:{L:[['#F6B64A',.24],[ML,.44],[MG,.32]], ice:3, garn:['mango'], price:7.5, desc:'Cold-whisked matcha with in-house mango puree.'},
  blueberry:{L:[['#6C6FD0',.22],[ML,.46],[MG,.32]], ice:3, garn:['blueberry'], price:7.5, desc:'Homemade blueberry puree, milk and matcha.'},
  sesame:{L:[['#6E6A66',.24],[ML,.44],[MG,.32]], ice:3, garn:['sesameseed'], price:7.5, desc:'Roasted black sesame, milk and matcha.'},
  hojicha:{L:[['#A67B5B',.24],[ML,.44],[MG,.32]], ice:3, price:7, desc:'Roasty hojicha with milk and matcha.'},
  lavender:{L:[['#CDB8E6',.22],[ML,.46],[MG,.32]], ice:3, garn:['petal'], price:7, desc:'Soft floral lavender, milk and matcha.'},
  banana:{L:[['#F4E08A',.24],[ML,.44],[MG,.32]], ice:3, foam:['#FFFDF6',1,.5], garn:['bananachip'], price:7.5, desc:'Creamy banana, milk and matcha with a crunchy banana chip.'},
  oatlatte:{L:[['#EADFC8',.6],[MG,.4]], ice:3, price:5.75, desc:'Plain matcha with creamy oat milk.'},
  pistachio:{L:[['#A9C97B',.2],[ML,.46],[MG,.34]], ice:3, garn:['pistachio'], price:8, desc:'Nutty pistachio, milk and matcha with crushed pistachio.'}
};
const lerpHex = (a, b, t) => mixHex(a, b, t);
function garnArt(kind, g, cx, y0, h){   /* little decorations: on the rim, on top, or inside the glass */
  const R = g.xrT - 4;
  switch(kind){
    case 'lemon': case 'orange': { const c = kind === 'lemon' ? ['#F9E27D','#F4D24E','#D1A02A'] : ['#F7A844','#F58B2B','#D9822B'];
      return `<g transform="translate(${R} ${g.top-2}) rotate(-12)"><path d="M-20 0A20 20 0 1 1 20 0A20 20 0 1 1 -20 0Z" fill="${c[1]}" stroke="${c[2]}" stroke-width="2.5"/><circle r="14.5" fill="${c[0]}"/><path d="M0 -14V14M-14 0H14M-10 -10L10 10M10 -10L-10 10" stroke="#fff" stroke-width="1.6" opacity=".85"/><path d="M-20 0H-4" stroke="${c[2]}" stroke-width="2.5" opacity="0"/></g>`; }
    case 'strawberry': return `<g transform="translate(${cx+22} ${y0-h*.7-8})"><path d="M0 12C-16 0 -13 -13 -4 -11Q0 -10 0 -7Q0 -10 4 -11C13 -13 16 0 0 12Z" fill="#E5465B" stroke="#B3293F" stroke-width="2"/><path d="M-6 -11L0 -17L6 -11Z" fill="#6BA343" stroke="#4E7F2F" stroke-width="1.5" stroke-linejoin="round"/><g fill="#FFE3A8"><circle cx="-5" cy="-2" r="1.2"/><circle cx="4" cy="-3" r="1.2"/><circle cx="0" cy="3" r="1.2"/><circle cx="-3" cy="7" r="1"/></g></g>`;
    case 'blueberry': return `<g transform="translate(${cx} ${y0-4})" stroke="#3A3F9C" stroke-width="1.6"><circle cx="-16" cy="-2" r="7.5" fill="#5560C8"/><circle cx="-2" cy="-9" r="8" fill="#5A66D4"/><circle cx="13" cy="-3" r="7.5" fill="#4C57BD"/><g fill="#2D3180" stroke="none"><circle cx="-16" cy="-4" r="1.6"/><circle cx="-2" cy="-11" r="1.6"/><circle cx="13" cy="-5" r="1.6"/></g></g>`;
    case 'mango': return `<g transform="translate(${cx} ${y0-4})" stroke="#D98A1E" stroke-width="1.6"><rect x="-20" y="-12" width="14" height="14" rx="3" fill="#FFC857" transform="rotate(-12 -13 -5)"/><rect x="-2" y="-16" width="14" height="14" rx="3" fill="#FFB938" transform="rotate(8 5 -9)"/><rect x="12" y="-8" width="12" height="12" rx="3" fill="#FFC857" transform="rotate(20 18 -2)"/></g>`;
    case 'boba': { let o = ''; const pts = [[-22,0],[-9,-3],[6,0],[20,-3],[-15,-12],[0,-11],[14,-12],[-6,-21],[8,-21]]; pts.forEach(([x,y], i) => o += `<circle cx="${cx+x}" cy="${388+y}" r="6.2" fill="#3A2A22" stroke="#241812" stroke-width="1"/><circle cx="${cx+x-2}" cy="${388+y-2}" r="1.6" fill="#8A6A58"/>`); return o; }
    case 'cookie': { let o = ''; [[-22,-4,'#4A3226'],[-8,-9,'#6B4A38'],[8,-7,'#4A3226'],[22,-3,'#6B4A38'],[-1,-2,'#8A5A3A']].forEach(([x,y,c], i) => o += `<rect x="${cx+x-4}" y="${y0-h*.5+y-3}" width="${7+i%2*2}" height="${5+i%3}" rx="1.8" fill="${c}" transform="rotate(${i*23-30} ${cx+x} ${y0-h*.5+y})"/>`); return o; }
    case 'dust': { let o = ''; for(let i = 0; i < 16; i++){ const x = cx - 26 + (i*37)%52, y = y0 - h*.55 + ((i*53)%14) - 7; o += `<circle cx="${x}" cy="${y}" r="${1.2 + (i%3)*.5}" fill="#5E9A31" opacity=".85"/>`; } return o; }
    case 'gold': return `<g fill="#F7DE6A" stroke="#C9A227" stroke-width=".8"><path d="M${cx-10} ${y0-h*.6}l4 -3 3 4z"/><path d="M${cx+8} ${y0-h*.4}l3 -4 4 3z"/></g>`;
    case 'cinnamon': return `<g transform="translate(${cx+14} ${g.top-28}) rotate(18)"><rect x="-5" y="-30" width="10" height="64" rx="5" fill="#A8673A" stroke="#7B4A27" stroke-width="2"/><path d="M-1 -26V28" stroke="#7B4A27" stroke-width="1.4" opacity=".6"/></g>`;
    case 'petal': return `<g stroke="#8A6F5A" stroke-width="1.3"><circle cx="${cx-14}" cy="${y0-h*.55}" r="6" fill="#F4B6C8"/><circle cx="${cx+4}" cy="${y0-h*.7}" r="6.5" fill="#CDB8E6"/><circle cx="${cx+18}" cy="${y0-h*.5}" r="5.5" fill="#F4B6C8"/><circle cx="${cx+4}" cy="${y0-h*.7}" r="2" fill="#F7DE6A" stroke="none"/></g>`;
    case 'wmelon': return `<g transform="translate(${R-2} ${g.top-1}) rotate(-16)"><path d="M-22 0A22 22 0 0 0 22 0Z" fill="#F0657A" stroke="#6BA343" stroke-width="4" stroke-linejoin="round"/><g fill="#3A2A22"><ellipse cx="-9" cy="8" rx="1.6" ry="2.6"/><ellipse cx="2" cy="12" rx="1.6" ry="2.6"/><ellipse cx="11" cy="7" rx="1.6" ry="2.6"/></g></g>`;
    case 'wafer': return `<g transform="translate(${cx+20} ${y0-h*.9}) rotate(24)"><rect x="-6" y="-30" width="12" height="54" rx="2" fill="#E2B96E" stroke="#B88A3E" stroke-width="2"/><path d="M-6 -20H6M-6 -8H6M-6 4H6M-6 16H6" stroke="#B88A3E" stroke-width="1.2" opacity=".7"/></g>`;
    case 'pistachio': { let o = ''; for(let i = 0; i < 10; i++){ o += `<rect x="${cx-24+(i*31)%48}" y="${y0-h*.55+((i*19)%12)-6}" width="5" height="4" rx="1.5" fill="${i%2 ? '#9CC66A' : '#7DAE4A'}"/>`; } return o; }
    case 'drizzle': return `<path d="M${cx-24} ${y0-h*.4}q8 -10 16 0t16 0t16 0" fill="none" stroke="#5A3A2A" stroke-width="3" stroke-linecap="round"/>`;
    case 'coconut': { let o = ''; for(let i = 0; i < 12; i++){ o += `<rect x="${cx-26+(i*29)%52}" y="${g.top-3+((i*17)%6)}" width="6" height="2.6" rx="1.3" fill="#FFFDF2" stroke="#E2D6BC" stroke-width=".6" transform="rotate(${i*31} ${cx-26+(i*29)%52} ${g.top})"/>`; } return o; }
    case 'sesameseed': { let o = ''; for(let i = 0; i < 14; i++){ o += `<ellipse cx="${cx-26+(i*37)%52}" cy="${y0-3+((i*23)%7)}" rx="1.8" ry="1.1" fill="#2E2A28"/>`; } return o; }
    case 'bananachip': return `<g transform="translate(${cx+12} ${y0-h*.8})" stroke="#C9A227" stroke-width="1.6"><circle r="9" fill="#F4D96A"/><circle r="3" fill="#E6C34A" stroke="none"/></g>`;
  }
  return '';
}
/* rim and top decorations used on the live cup in Build and Serve (inside-the-glass items are only in the menu card) */
const RIM_GARN = {tonic:['lemon'], lemonade:['lemon'], orange:['orange'], mangotonic:['orange'], watermelon:['wmelon'], honeycin:['cinnamon'], float:['wafer'], earlgrey:['petal'], lavender:['petal'], strawberry:['strawberry'], mango:['mango'], blueberry:['blueberry'], oreo:['cookie'], banana:['bananachip'], dubai:['pistachio','drizzle'], coconut:['coconut']};
function rimGarn(id, g, ft, depth){ const list = RIM_GARN[id]; if(!list) return ''; const cx = (g.xlT+g.xrT)/2, h = 14 + clamp(depth || 0, 0, 1)*46; return list.map(k => garnArt(k, g, cx, ft, h)).join(''); }
function showArt(id, mode){
  const sp = SHOW[id] || SHOW.icedlatte, whip = !!(sp.foam && sp.foam[1]), style = cupOf(mode, id, '', whip), g = CUPS[style].g, FL = 396;
  const y0 = g.inTop + (sp.foam ? 22 : 12), hh = FL - y0, xl = y => g.xlT + (g.xlB-g.xlT)*(y-g.top)/(FL-g.top), xr = y => g.xrT + (g.xrB-g.xrT)*(y-g.top)/(FL-g.top);
  let defs = '', rects = '', y = FL;
  sp.L.forEach(([c, sh], i) => { const hgt = hh*sh; y -= hgt; rects += `<rect x="290" y="${y.toFixed(1)}" width="220" height="${(hgt+1).toFixed(1)}" fill="${c}"/>`; if(i < sp.L.length-1){ const up = sp.L[i+1][0]; defs += `<linearGradient id="sg${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${up}"/></linearGradient>`; rects += `<rect x="290" y="${(y-7).toFixed(1)}" width="220" height="14" fill="url(#sg${i})" opacity=".9"/>`; } });
  let ice = ''; for(let i = 0; i < (sp.ice || 0); i++){ const ix = 372 + ((i*37)%52) - 10, iy = y0 + 12 + ((i*29)%50), r = 8 + (i%3); ice += `<rect x="${ix}" y="${iy}" width="${r*2}" height="${r*2}" rx="4" fill="rgba(235,248,252,.55)" stroke="rgba(255,255,255,.9)" stroke-width="1.6" transform="rotate(${i*17-20} ${ix+r} ${iy+r})"/>`; }
  const surf = `<ellipse cx="400" cy="${y0}" rx="${(xr(y0)-xl(y0))/2}" ry="5.5" fill="rgba(255,255,255,.3)"/>`;
  const foam = sp.foam ? (sp.foam[1] ? foamArt(y0-6, xl(y0)+2, xr(y0)-2, 6, sp.foam[0]) : foamArt(y0-sp.foam[2]*20, xl(y0), xr(y0), sp.foam[2]*20, sp.foam[0])) : '';
  const wh = sp.foam && sp.foam[1] ? whipArt(y0-6, xl(y0)+4, xr(y0)-4, sp.foam[2], sp.foam[0]) : '';
  const h = 14 + (sp.foam ? sp.foam[2] : 0)*46, gx = (g.xlT+g.xrT)/2;
  const inside = (sp.garn || []).filter(k => k === 'boba').map(k => garnArt(k, g, gx, y0, h)).join(''), outside = (sp.garn || []).filter(k => k !== 'boba').map(k => garnArt(k, g, gx, y0 - (sp.foam ? 6 : 0), h)).join('');
  const hot = mode === 'hot', straw = hot || style === 'bowl' ? '' : '<path d="M432 392L452 150" stroke="#F4A6BE" stroke-width="9" stroke-linecap="round" opacity=".95"/><path d="M432 392L452 150" stroke="#fff" stroke-width="3" stroke-dasharray="7 11" stroke-linecap="round" opacity=".7"/>';
  return `<svg viewBox="290 120 220 300" width="100%" height="100%" fill="none" stroke="#8A6F5A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <defs>${defs}<clipPath id="shc"><path d="${cupD(style)}Z"/></clipPath><linearGradient id="shg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs>
    <ellipse cx="400" cy="406" rx="70" ry="8" fill="rgba(74,59,47,.18)" stroke="none"/>${cupBack(style)}
    <path d="${cupD(style)}Z" fill="rgba(255,255,255,.55)" stroke="none"/>
    <g clip-path="url(#shc)" stroke="none">${rects}${surf}${ice}${inside}${sp.foam && !sp.foam[1] ? foam : (whip ? foamArt(y0-6, xl(y0)+2, xr(y0)-2, 6, sp.foam[0]) : '')}</g>
    ${CUP_HANDLE[style] ? `<path d="${CUP_HANDLE[style]}" stroke-width="8"/>` : ''}${straw}
    <path d="${cupD(style)}Z" fill="url(#shg)" stroke="none"/><path d="${cupD(style)}" fill="none"/>${wh}${outside}${cupFront(style, whip)}
    <g stroke="none">${shineArt(mode, 'love')}</g>${hot ? steamArt('hot') : ''}
  </svg>`;
}
const REAL_TAGS = {traditional:'Traditional', classic:'Classic', trend:'Trending', cafe:'Cafe menu'};
function openRealCard(id, o = {}){
  const r = RECIPES.find(x => x.id === id); if(!r) return;
  const sp = SHOW[id] || SHOW.icedlatte, hot = ['usucha','koicha','shot','hotlatte','yuzuginger','hojicha'].includes(id) || (o.mode === 'hot'), mode = o.mode || (hot ? 'hot' : 'iced');
  const isNew = !G.collection.includes(id), nm = r.styled ? drinkName({mode, onlyBase:false, pumps:{}, milkMl:{}, foamD:0, foamParts:{}, tops:{}, milk:100}, r) : r.name;
  const made = o.made ? `<div class="rmade"><b>${t('Made with')}</b> ${esc(o.made)}</div>` : '';
  const m = openModal(`<div class="rcard"><div class="rban">${isNew ? '\u2605 ' + t('New real drink!') + ' \u2605' : '\u2605 ' + t('Real drink!') + ' \u2605'}</div>
    <div class="rbody"><div class="rart"><div class="rglow"></div>${showArt(id, mode)}</div>
    <div class="rinfo"><div class="rtag">${t(REAL_TAGS[r.era] || 'Menu')}</div><div class="rname">${esc(nm)}</div>
      <p class="rdesc">${esc(t(sp.desc))}</p>${made}
      <div class="rprice">${t('Menu price')} <b>${money(sp.price)}</b></div>
      <div class="row" style="gap:8px;margin-top:8px">${o.fromBuild ? `<button class="btn" data-close>${t('Keep building')}</button><button class="btn b-main" id="rServe">${t('Serve it')} &rarr;</button>` : `<button class="btn b-main" data-close>${t('Close')}</button>`}</div>
    </div></div></div>`, {w:560});
  m.el.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); m.close(); });
  const sv = m.el.querySelector('#rServe'); if(sv) sv.onclick = () => { snd.click(); m.close(); const b = $('bMain'); if(b && !b.disabled) b.click(); };
  snd.ding(); const fx = $('fx'); if(fx) for(let i = 0; i < 10; i++){ const e = document.createElement('div'); e.className = 'rfx'; e.innerHTML = '<svg width="22" height="22" viewBox="-12 -12 24 24"><path d="M0 -10l2.8 6.6 7 .6-5.3 4.6 1.6 7-6.1-3.7-6.1 3.7 1.6-7-5.3-4.6 7-.6z" fill="#F7DE6A" stroke="#C9A227" stroke-width="1.3"/></svg>'; e.style.left = (60 + Math.random()*680) + 'px'; e.style.top = (260 + Math.random()*160) + 'px'; e.style.animationDelay = (i*110) + 'ms'; e.style.zIndex = 50; fx.appendChild(e); setTimeout(() => e.remove(), 2800); }
}
/* ---------- language: data lists follow G.lang, so every .name/.tag/.line shows the right words ---------- */
const EN_LINES = {};
function applyLang(){
  const vi = isVi();
  const swap = (list, group, fields) => list.forEach(o => {
    o._en = o._en || {};
    const v = vi && VI[group] && VI[group][o.id];
    fields.forEach(f => { if(!(f in o._en)) o._en[f] = o[f]; o[f] = (v && v[f]) || o._en[f]; });
  });
  swap(TINS, 'tins', ['grade', 'note']); swap(MILKS, 'milks', ['name', 'short', 'line']); swap(SYRUPS, 'syrups', ['name', 'tag']);
  swap(FOAMS, 'foams', ['name', 'short', 'tag']); swap(TOPS, 'tops', ['name', 'short', 'tag']); swap(EXTRAS, 'extras', ['name', 'short', 'tag']);
  swap(RECIPES, 'recipes', ['name', 'hint']);
  RECIPES.forEach(r => r.checks.forEach(c => { if(c._en === undefined) c._en = c[0]; c[0] = (vi && VI.recipeChecks && VI.recipeChecks[c._en]) || c._en; }));
  if(!EN_LINES.star){ EN_LINES.star = {...STAR_LINES}; EN_LINES.cause = {...CAUSE_LINES}; }
  Object.keys(EN_LINES.star).forEach(k => { STAR_LINES[k] = (vi && VI.starLines && VI.starLines[k]) || EN_LINES.star[k]; });
  Object.keys(EN_LINES.cause).forEach(k => { CAUSE_LINES[k] = (vi && VI.causeLines && VI.causeLines[k]) || EN_LINES.cause[k]; });
}
function withLang(l, fn){ const old = G.lang; if(old === l) return fn(); G.lang = l; applyLang(); try{ return fn(); } finally { G.lang = old; applyLang(); } }
function refit(){ ['hint','toast','bMain','bOver','bBack','bud','chip'].forEach(id => fitEl($(id))); }
function labelShell(){
  const set = (id, html) => { const e = $(id); if(e) e.innerHTML = html; };
  set('bJour', t('Journal')); syncFull(); if($('rotate')){ $('rotate').querySelector('.rt1').textContent = t('Please rotate your device to play'); $('rotate').querySelector('.rt2').textContent = t('Matcha Game plays best sideways (landscape).'); } if($('bHelp')) $('bHelp').setAttribute('aria-label', t('How to play')); set('langTxt', G.lang === 'vi' ? 'VI' : 'EN'); set('bBack', '&larr; ' + t('Back'));
}
function setLang(l){
  G.lang = l === 'vi' ? 'vi' : 'en'; try{ localStorage.setItem('matchaLang', G.lang); }catch(e){} persist(); applyLang();
  document.documentElement.lang = G.lang;
  const keepTour = TOUR ? TOUR.i : -1; if(TOUR) tourEnd(true);
  closeAllModals(); labelShell(); drawChip(); renderTracker();
  if(cur >= 0){
    RELANG = true; try{ enterPage(cur); } finally { RELANG = false; }
    resay(); rootEl.classList.remove('relang'); void rootEl.offsetWidth; rootEl.classList.add('relang');
  }
  if(keepTour >= 0) tourStart(PAGE, keepTour);
}
/* safety net: any plain English label that was not wrapped in t() is swapped when its exact text is in VI.ui */
function viSweep(node){
  if(!isVi() || !node) return;
  const fix = n => { const p = n.parentNode; if(!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return; const raw = n.nodeValue, txt = raw.trim(); if(!txt) return; const v = VI.ui[txt]; if(v && v !== txt) n.nodeValue = raw.replace(txt, v); };
  if(node.nodeType === 3){ fix(node); return; }
  if(node.nodeType !== 1) return;
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), list = []; let n; while((n = w.nextNode())) list.push(n); list.forEach(fix);
  [node, ...node.querySelectorAll('[placeholder],[aria-label]')].forEach(el => ['placeholder', 'aria-label'].forEach(a => { const v = el.getAttribute(a); if(v && VI.ui[v] && VI.ui[v] !== v) el.setAttribute(a, VI.ui[v]); }));
}
function startLangWatch(){
  const st = $('stage'); viSweep(st);
  new MutationObserver(recs => { recs.forEach(r => { if(r.type === 'characterData'){ if(isVi()) viSweep(r.target); } else r.addedNodes.forEach(n => { if(isVi()) viSweep(n); if(n.nodeType === 1) queueFit(n); }); }); }).observe(st, {childList:true, subtree:true, characterData:true});
  queueFit(st);
}
function fit(){
  const ad = (window.MatchaAds && MatchaAds.reserved && MatchaAds.reserved()) || 0;
  document.documentElement.style.setProperty('--ad', ad + 'px');
  const cs = getComputedStyle(document.body), px = k => parseFloat(cs[k]) || 0;
  const de = document.documentElement, vw = Math.min(window.innerWidth || 9999, de.clientWidth || 9999), vh = Math.min(window.innerHeight || 9999, de.clientHeight || 9999);   /* the real visible size, even while a phone's bars are still moving */
  const aw = vw - px('paddingLeft') - px('paddingRight'), ah = vh - px('paddingTop') - px('paddingBottom');
  scale = Math.max(.3, Math.min(aw/800, ah/500, 2.6));
  $('stage').style.transform = `scale(${scale})`; $('wrap').style.width = 800*scale + 'px'; $('wrap').style.height = 500*scale + 'px';
  /* small screens: text a little bigger so it stays readable after the whole game is scaled down */
  const sm = scale < .9, xs = scale < .66, st = $('stage');
  if(st.classList.contains('sm') !== sm || st.classList.contains('xs') !== xs){ st.classList.toggle('sm', sm); st.classList.toggle('xs', xs); queueFit(st); }
}
/* text that is too wide or too tall for its box gets a smaller font until it fits */
const FIT_SEL = '.btn,.pill,.chip,.cap,.tile span,.tcard .nm,#chip span,#toast,.tfit,.opt,.opt b,.entry b,.tin .lbl,#temp,.mhead span,#bud,.tabbtn,.seg button,.b-pick';
function fitEl(el){
  if(!el || !el.isConnected) return;
  el.style.fontSize = '';
  let fs = parseFloat(getComputedStyle(el).fontSize) || 14, n = 0;
  const over = () => el.scrollWidth > el.clientWidth + 1 || (el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 1);
  while(n++ < 14 && fs > 8.5 && over()){ fs -= .75; el.style.fontSize = fs + 'px'; }
}
function fitAll(root){
  const r = root || $('stage'); if(!r) return;
  if(r.nodeType === 1 && r.matches && r.matches(FIT_SEL)) fitEl(r);
  if(r.querySelectorAll) r.querySelectorAll(FIT_SEL).forEach(fitEl);
  ['hint'].forEach(id => fitEl($(id)));
}
let fitQueue = new Set(), fitTimer = 0;
function queueFit(node){ fitQueue.add(node); if(fitTimer) return; fitTimer = requestAnimationFrame(() => { fitTimer = 0; const q = [...fitQueue]; fitQueue.clear(); q.forEach(n => { if(n.isConnected) fitAll(n); }); }); }
async function boot(){
  if(/[?&]new=1/.test(location.search)){ await wipeSave(); history.replaceState(null, '', location.pathname); } else await restoreBackup();
  const hadSave = !!localStorage.getItem(KEY);
  G = loadGame(); P = G.player || {...DEFAULT_PLAYER};
  if(P.preset !== 'girl' && P.preset !== 'boy') P.preset = 'girl';   /* old saves had a Blank preset */
  let ml = null; try{ ml = localStorage.getItem('matchaLang'); }catch(e){}
  if(ml === 'vi' || ml === 'en') G.lang = ml; else if(!hadSave && /^vi/i.test(navigator.language || '')) G.lang = 'vi';
  if(G.lang !== 'vi') G.lang = 'en';
  document.documentElement.lang = G.lang; applyLang();
  const stage = $('stage'); stage.innerHTML = SHELL; rootEl = $('scr');
  PAGE = +(document.body.dataset.page || 0);
  if(PAGE > G.stage){ location.replace(PAGES[G.stage]); return; }   /* cannot skip ahead */
  if(!SCREENS[PAGE]) SCREENS[PAGE] = placeholder(PAGE);
  $('bBack').onclick = () => { snd.click(); if(curScreen.back) curScreen.back(); else go(cur-1); };
  $('bMain').onclick = () => { snd.click(); if(curScreen.main) curScreen.main(); };
  $('bOver').onclick = () => { snd.click(); if(curScreen.over) curScreen.over(); };
  $('bJour').onclick = () => { snd.click(); openJournal(); }; $('bLang').onclick = () => { snd.click(); setLang(G.lang === 'vi' ? 'en' : 'vi'); }; $('bHelp').onclick = () => { snd.click(); tourStart(PAGE); }; $('bMenu').onclick = () => { snd.click(); openMenu(); };
  $('chip').onclick = () => { if(G.stage >= 0 && cur !== 0){ snd.click(); go(0); } };
  /* on phones the 800px stage must never widen the page: lock the viewport to the device width */
  const vm = document.querySelector('meta[name=viewport]'); if(vm) vm.setAttribute('content', 'width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');
  $('bFull').onclick = () => { snd.click(); toggleFull(); };
  document.addEventListener('fullscreenchange', onFull); document.addEventListener('webkitfullscreenchange', onFull);
  try{ if(sessionStorage.getItem('mmFull') === '1' && canFull() && !isFull()) document.addEventListener('pointerup', () => { try{ (fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen).call(fsRoot); }catch(e){} }, {once:true}); }catch(e){}
  document.body.insertAdjacentHTML('beforeend', '<div id="rotate" role="alert"><svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="#8A6F5A" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><g class="rphone"><rect x="40" y="14" width="40" height="76" rx="9" fill="#FBF6EA"/><path d="M50 62a10 9 0 0 0 20 0z" fill="#FFFDF2"/><ellipse cx="60" cy="62" rx="10" ry="4" fill="#8FC77F"/><path d="M54 24h12" /></g><path d="M92 100Q108 96 108 80M102 84l6-4 4 7" stroke-width="3.5"/></svg><div class="rt1"></div><div class="rt2"></div></div>');
  G.pad = G.pad || 0; applyPad();
  /* sizing follows the device: refit now, shortly after (phones report their size late) and on every change */
  const refit = () => { fit(); [60, 250, 700, 1500].forEach(ms => setTimeout(fit, ms)); };
  addEventListener('resize', fit); addEventListener('orientationchange', refit); addEventListener('load', refit); addEventListener('pageshow', refit);
  document.addEventListener('visibilitychange', () => { if(!document.hidden) refit(); });
  if(window.visualViewport) visualViewport.addEventListener('resize', fit);
  if(window.ResizeObserver) try{ new ResizeObserver(() => fit()).observe(document.documentElement); }catch(e){}
  refit(); addEventListener('pagehide', persist);
  document.addEventListener('visibilitychange', () => { if(document.hidden) persist(); });
  fit(); labelShell(); syncFull(); drawChip(); updateBudget(); startLangWatch(); enterPage(PAGE);
  if(window.MatchaAds) MatchaAds.start('game', fit);
  firstTime(PAGE);
  try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}
  if(!IS_NATIVE && 'serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
}

/* ===== screen_barista.js : page 1, make your barista ===== */
const BARISTA = (() => {
  let mood = 'happy';
  const SVGA2 = 'fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const keep = () => { G.player = P; persist(); drawChip(); };
  function drawPreview(){
    $('prev').innerHTML = `<svg width="330" height="206" viewBox="0 0 330 206" ${SVGA2}><defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
      <ellipse cx="165" cy="198" rx="104" ry="8" fill="rgba(0,0,0,.06)" stroke="none"/><g transform="translate(165 98) scale(.95)" filter="url(#wob)">${charSVG(mood)}</g></svg>`;
  }
  function renderPanel(){
    $('tabs').innerHTML = ['Skin','Hair','Face','Outfit','Extras'].map(t => `<button class="tabbtn ${t === tab ? 'on' : ''}" data-tab="${t}">${t}</button>`).join('');
    $('panel').innerHTML = panelHTML();
  }
  function render(){ drawPreview(); renderPanel(); root().querySelectorAll('#preset button').forEach(b => b.classList.toggle('on', b.dataset.p === P.preset)); }
  const root = () => $('scr');
  function randomize(){
    const r = Math.random, n = a => Math.floor(r()*a.length);
    Object.assign(P, {skin:Math.floor(r()*12), under:Math.floor(r()*101), hair:pick(HAIRS)[0], hairC:n(HAIRC), cover:n(COVER), eyes:pick(['round','almond','curved','sleepy']), eyeC:n(EYEC), face:pick(['round','oval','square']),
      brows:pick(['soft','thick','arched','soft']), fhair:r() < .2 ? pick(['stubble','mustache','beard']) : 'none', freckles:r() < .25, mark:r() < .2, blush:r() < .8, vitiligo:r() < .08, scar:r() < .08,
      glasses:r() < .3 ? pick(['round','square']) : 'none', acc:r() < .25 ? pick(['clip','bow']) : 'none', hat:r() < .2 ? pick(['beanie','cap','headband','crown']) : 'none', hatC:n(COVER),
      ear:r() < .3 ? pick(['studs','hoops']) : 'none', hearing:r() < .06, shirt:n(SHIRT), apron:n(APRON), top:pick(['crew','crew','collar','turtle']), pattern:pick(['plain','plain','stripes','dots']), build:pick(['slim','avg','broad'])});
    P.touched = Object.fromEntries(Object.keys(PRESETS.girl).map(k => [k, true]));
    keep(); render();
  }
  return {
    name:'Barista',
    enter(r){
      P = G.player || (G.player = {...DEFAULT_PLAYER}); mood = 'happy';
      r.innerHTML = `<div class="card" style="left:24px;top:106px;width:340px;height:336px"></div>
        <div class="seg sm" id="preset" style="position:absolute;left:44px;top:114px;width:300px"><button data-p="girl">Girl</button><button data-p="boy">Boy</button></div>
        <div id="prev" style="position:absolute;left:29px;top:146px;width:330px;height:206px"></div>
        <div class="seg sm" id="mood" style="position:absolute;left:104px;top:356px;width:200px;height:24px"><button data-m="happy" class="on">happy</button><button data-m="love">loves it</button><button data-m="yuck">yuck</button></div>
        <input class="txt" id="nm" maxlength="16" placeholder="Name your barista" aria-label="Character name" autocomplete="off" style="position:absolute;left:44px;top:388px;width:300px;height:32px">
        <div style="position:absolute;left:46px;top:424px;font-size:11px;opacity:.7">Any name, any language. Up to 16 letters.</div>
        <div class="card" style="left:378px;top:54px;width:398px;height:388px"></div>
        <div id="tabs" style="position:absolute;left:392px;top:62px;display:flex;gap:6px"></div>
        <div id="panel" style="position:absolute;left:392px;top:98px;width:372px;height:336px;overflow-y:auto;padding-right:4px"></div>`;
      $('nm').value = P.name || '';
      $('tabs').onclick = e => { const t = e.target.closest('[data-tab]'); if(t){ snd.click(); tab = t.dataset.tab; renderPanel(); } };
      $('panel').onclick = e => {
        const el = e.target.closest('[data-k],[data-t],[data-tex]'); if(!el) return; snd.pop();
        if(el.dataset.tex){ tex = el.dataset.tex; renderPanel(); return; }
        if(el.dataset.t) P[el.dataset.t] = !P[el.dataset.t]; else if(el.dataset.n !== undefined) P[el.dataset.k] = +el.dataset.n; else P[el.dataset.k] = el.dataset.v;
        (P.touched = P.touched || {})[el.dataset.t || el.dataset.k] = true;   /* remember what the player changed */
        keep(); render();
      };
      $('panel').oninput = e => { if(e.target.id === 'under'){ P.under = +e.target.value; keep(); drawPreview(); } };
      $('preset').onclick = e => { const b = e.target.closest('[data-p]'); if(!b) return; snd.pop(); P.preset = b.dataset.p; const tc = P.touched || {}; Object.keys(PRESETS[P.preset]).forEach(k => { if(!tc[k]) P[k] = PRESETS[P.preset][k]; }); keep(); render(); };
      $('mood').onclick = e => { const b = e.target.closest('[data-m]'); if(!b) return; snd.click(); mood = b.dataset.m; $('mood').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); drawPreview(); };
      $('nm').oninput = e => { P.name = e.target.value; keep(); drawPreview(); };
      render(); say('Any look. Any name.');
    },
    bar(){
      return {tools:`<button class="btn" id="tRandom">Random</button><button class="btn b-pick" id="tShop" style="min-width:104px">Shop <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8A6F5A" stroke-width="1.8" stroke-linejoin="round"><path d="M2 5h12l-1 9H3zM5.5 5V4a2.5 2.5 0 0 1 5 0v1"/></svg></button>`,
        main:{label:'Start brewing &rarr;', enabled:true}, init(){
          $('tRandom').onclick = () => { snd.pop(); randomize();P.name = pick(NAMES);$('nm').value = P.name;keep(); render()  };
          $('tShop').onclick = () => { snd.click(); openShop(); };
        }};
    },
    main(){ G.player = P; G.stage = Math.max(G.stage, 1); persist(); snd.ding(); go(1); }
  };
})();
SCREENS[0] = BARISTA;

/* ===== screen_scoop.js : page 2, scoop and sift ===== */
const SCOOP = (() => {
  const CAP = 3, TIN_C = {x:170, y:372}, BOWL_C = {x:410, y:322};
  const TICKETS = [{n:'regular', g:2}];   /* one regular amount: no light or strong orders */
  const IDS = {scoop:'iScoop', spoon:'iSpoon', sifter:'iSifter'};
  const HOT = {scoop:{x:22, y:44, rot:-55}, spoon:{x:30, y:26, rot:-22}, sifter:{x:62, y:40, rot:0}};
  const REST = {scoop:{x:570, y:348, rot:-6}, spoon:{x:630, y:292, rot:-4}, sifter:{x:598, y:212, rot:-4}};
  const NAMES_FIRST = {scoop:'Chashaku · bamboo scoop', spoon:'Press spoon', sifter:'Furui · sifter'};
  let tools = {}, filling = false, raf = 0, ft = 0, ph = 0, lastPuff = 0, lastFall = 0, spillWarned = false, settle = 0, lastG = -1, beadTimer = 0, sprinkled = 0;
  const A = 'fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const inEll = (p, cx, cy, rx, ry) => ((p.x-cx)/rx)**2 + ((p.y-cy)/ry)**2 <= 1;
  const overTin = p => inEll(p, TIN_C.x, TIN_C.y+1, 84, 27), overBowl = p => inEll(p, 410, 326, 88, 28);
  const B = () => G.bowl, locked = () => G.stage > 1, beads = () => furuiBeads(G.equip.furui);
  const newBowl = () => ({tin:G.tinsOwned[0] || 'saemidori', grams:0, mesh:0, stuck:0, raw:0, loaded:0, sifterOn:false, docked:false, dens:.88+Math.random()*.24, ticket:pick(TICKETS)});
  const tinOf = () => TINS.find(t => t.id === B().tin) || TINS[0];
  const addCost = c => { if(!G.staff) G.cost.bowl = +(G.cost.bowl + c).toFixed(4); };
  const pendingAll = () => G.staff ? 0 : G.cost.bowl + G.cost.whisk + G.cost.glass;
  const usedAny = () => { const b = B(); return b.grams + b.mesh + b.stuck + b.loaded > .05; };
  const first = k => { if(!G.seen[k]){ G.seen[k] = true; persist(); toast(NAMES_FIRST[k]); } };
  const moundSize = g => g > .02 ? [Math.min(46, 6+g*12), Math.min(8, 1.5+g*1.6)] : [0, 0];

  /* ----- drawing ----- */
  function sceneSVG(){
    const grain = [-200,0,200,330,470,600,800,1000].map(x => `<path d="M400 232L${x} 500"/>`).join('');
    return `<svg width="800" height="500" viewBox="0 0 800 500" ${A} style="position:absolute;left:0;top:0">
      <rect width="800" height="232" fill="#F3EBDD" stroke="none"/><rect y="232" width="800" height="268" fill="#E3C9A8" stroke="none"/>
      <g stroke="#C9A98A" stroke-width="1.5" opacity=".6">${grain}</g><path d="M0 232H800"/><path d="M30 206H400" stroke-width="4"/>
      <g id="box" class="boxBtn ${locked() ? '' : 'bob'}"><title>${t('Open the matcha box')}</title><rect x="262" y="146" width="118" height="60" rx="8" fill="#D9B99B"/><rect x="256" y="136" width="130" height="18" rx="6" fill="#C9A98A"/>
        <path d="M270 170H372M270 188H372" stroke="#B89878" stroke-width="1.5"/><rect x="283" y="160" width="76" height="30" rx="6" fill="#FBF6EA"/><text x="321" y="181" text-anchor="middle" font-size="17" fill="#8A6F5A" stroke="none" font-family="Itim">Matcha</text></g>
      <text x="321" y="224" text-anchor="middle" font-size="13" fill="#8A6F5A" stroke="none" font-family="Mali">tap the box to pick a tin</text>
      <path d="M260 405L560 405L520 340L300 340Z" fill="#FBF6EA"/><path d="M260 405V428H560V405" fill="#EFE4D0"/>
      <g transform="translate(410 350) scale(1.05)">${chawanSVG(G.equip.chawan, '#EDE3D0')}</g>
      <rect x="352" y="406" width="116" height="20" rx="6" fill="#EAF3E3" stroke-width="2"/><text id="gtxt" x="410" y="422" text-anchor="middle" font-size="18" fill="#3C5A3A" stroke="none" font-family="Itim">0.0 g</text>
      <ellipse id="mound" cx="410" cy="331" rx="0" ry="0" stroke-width="2"/><ellipse id="zS" class="zone" cx="410" cy="326" rx="90" ry="29"/>
      <path id="tbody" d="M90 372V420Q170 446 250 420V372" stroke-width="2.5"/><ellipse cx="170" cy="372" rx="80" ry="24" fill="#FBF6EA"/>
      <ellipse id="tpow" cx="170" cy="374" rx="66" ry="16" stroke-width="2"/><text id="tlabel" x="170" y="422" text-anchor="middle" font-size="16" fill="#8A6F5A" stroke="none" font-family="Itim"></text>
      <ellipse id="zT" class="zone" cx="170" cy="373" rx="84" ry="27"/></svg>`;
  }
  const scoopSVG = () => `<svg width="200" height="98" viewBox="0 0 200 100" ${A}>${chashakuSVG(G.equip.chashaku)}<path id="dab" d="M24 46Q32 52 40 50" stroke="#8DB77A" stroke-width="6" opacity="0"/></svg>`;
  const sifterSVG = seed => `<svg width="170" height="80" viewBox="-62 -40 170 80" ${A}><defs>${MESH}</defs>${furuiSVG(G.equip.furui, seed)}<ellipse id="smound" cx="0" cy="-3" rx="0" ry="0" stroke-width="2"/></svg>`;
  const spoonSVG = () => `<svg width="150" height="50" viewBox="0 0 150 56" ${A}><path d="M52 30L140 34" stroke="#8A6F5A" stroke-width="12"/><path d="M52 30L140 34" stroke="#EFE4D0" stroke-width="7"/><ellipse cx="30" cy="28" rx="24" ry="17" fill="#EFE4D0" stroke="#8A6F5A" stroke-width="2.5"/></svg>`;

  function render(){
    const b = B(), t = tinOf(), set = (id, o) => { const e = $(id); if(e) for(const k in o) e.setAttribute(k, o[k]); };
    set('tbody', {fill:t.tin}); set('tpow', {fill:t.pow}); set('mound', {fill:t.pow}); set('smound', {fill:t.pow}); set('dab', {stroke:t.pow, 'stroke-width':3 + b.loaded*5, opacity:b.loaded ? 1 : 0});
    if($('tlabel')) $('tlabel').textContent = t.cult;
    let [rx, ry] = moundSize(b.grams); set('mound', {rx, ry});
    [rx, ry] = moundSize((b.mesh + b.stuck)*.8); set('smound', {rx:rx*.9, ry:ry*1.2});
    const g = $('gtxt');
    if(g && b.grams !== lastG){ lastG = b.grams; clearTimeout(settle); if(b.grams < .05) g.textContent = '0.0 g'; else { g.textContent = Math.max(0, b.grams + (Math.random()-.5)*.4).toFixed(1) + ' g'; settle = setTimeout(() => { if($('gtxt')) $('gtxt').textContent = b.grams.toFixed(1) + ' g'; }, 350); } }
    $('tinPrompt').style.display = b.docked && !locked() ? 'block' : 'none';
    $('fillbar').style.display = (b.docked || b.loaded) && !locked() ? 'block' : 'none'; $('fillin').style.width = Math.min(100, b.loaded/CAP*100) + '%';
    if(b.ticket.n !== 'regular') b.ticket = TICKETS[0];
    $('ticket').innerHTML = `<div style="display:flex;gap:8px;align-items:center;height:100%"><div style="flex:0 0 30px;width:30px;height:34px;overflow:hidden;display:flex;align-items:center;justify-content:center">${tinSketch(t, 26)}</div><div class="tfit" style="flex:1;min-width:0;max-height:66px;overflow:hidden;overflow-wrap:anywhere;line-height:1.15;font-size:12.5px"><b style="font-family:var(--head);font-size:1.2em;font-weight:400">${esc(t.name)}</b><br><span style="font-size:.92em">${esc(t.grade)}</span><br><b>${_t('Regular')}</b> · ${b.ticket.g.toFixed(1)} g</div></div>`;
    setBar({main:{enabled:b.grams >= .5 || locked()}, over:{enabled:usedAny() || pendingAll() > 0}});
  }

  /* ----- generic draggable tool ----- */
  const setZones = (kind, on, p) => { $('zT').classList.toggle('show', on && kind === 'scoop'); $('zS').classList.toggle('show', on && kind !== 'spoon'); $('zT').classList.toggle('hot', on && kind === 'scoop' && overTin(p)); $('zS').classList.toggle('hot', on && overBowl(p)); };
  function place(el, x, y, anim){ el.style.transition = anim ? 'left .25s ease, top .25s ease, transform .2s ease' : 'transform .12s ease'; el.style.left = x + 'px'; el.style.top = y + 'px'; }
  function makeTool(kind, cb){
    const el = $(IDS[kind]), h = HOT[kind], r = REST[kind];
    el.style.transformOrigin = `${h.x}px ${h.y}px`;
    const home = () => { place(el, r.x, r.y, true); el.style.transform = `rotate(${r.rot}deg)`; };
    const dock = () => { place(el, TIN_C.x-h.x, TIN_C.y-h.y, true); el.style.transform = 'rotate(-38deg)'; };
    const seat = () => { place(el, BOWL_C.x-h.x, BOWL_C.y-h.y, true); el.style.transform = 'rotate(0deg)'; };
    tools[kind] = {home, dock, seat, el};
    let held = false, last = null, tipP = {x:0, y:0};
    const move = e => {
      const p = toStage(e), dt = Math.max(1, e.timeStamp - (last ? last.t : e.timeStamp-16)), dist = last ? Math.hypot(p.x-last.x, p.y-last.y) : 0;
      place(el, p.x-h.x, p.y-h.y, false); tipP = p; setZones(kind, true, p);
      if(cb.move) cb.move(p, dist, dist/dt); last = {x:p.x, y:p.y, t:e.timeStamp};
    };
    el.addEventListener('pointerdown', e => { if(locked()) return; if(el.setPointerCapture) try{ el.setPointerCapture(e.pointerId); }catch(x){} held = true; last = null; first(kind); if(cb.grab) cb.grab(); el.style.transform = `rotate(${h.rot}deg)`; move(e); });
    el.addEventListener('pointermove', e => { if(held) move(e); });
    const up = () => { if(!held) return; held = false; setZones(kind, false, tipP); const res = cb.drop ? cb.drop(tipP) : null; if(res === 'dock') dock(); else if(res === 'seat') seat(); else home(); render(); persist(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    if(kind === 'sifter' && B().sifterOn) seat(); else if(kind === 'scoop' && B().docked) dock(); else home();
  }
  function redrawSifter(){ const el = tools.sifter && tools.sifter.el; if(el){ el.innerHTML = sifterSVG(performance.now()/180); render(); } }

  /* ----- the three tools ----- */
  function setupTools(){
    makeTool('scoop', {
      grab(){ B().docked = false; },
      move(p, dist, speed){ const b = B(); if(b.loaded && speed > 1.4){ b.loaded *= 1 - Math.min(.06, (speed-1.4)*.03); if(!spillWarned){ spillWarned = true; say('Too fast! Spilled.'); } } },
      drop(p){
        const b = B(); spillWarned = false; b.docked = false;
        if(overTin(p)){ b.docked = true; dust(TIN_C.x, TIN_C.y+14, 7, {sx:90, sy:8, color:tinOf().pow}); snd.scoop(); say('Hold the tin to scoop.'); return 'dock'; }
        if(overBowl(p)){
          if(!b.loaded){ say('Scoop is empty.'); return; }
          if(!b.sifterOn){ b.grams += b.loaded; b.raw += b.loaded; b.loaded = 0; dust(410, 330, 10, {sx:100, color:tinOf().pow}); snd.pop(); say('Unsifted! Lumps later.'); }
          else { const sf = .06 + Math.random()*.12; b.mesh += b.loaded*(1-sf); b.stuck += b.loaded*sf; b.loaded = 0; dust(410, 318, 9, {sx:100, color:tinOf().pow}); snd.pop(); say(beads() ? 'Shake the sifter.' : 'Rub the spoon.'); }
        } else say('Drop it on the mesh.');
      }
    });
    makeTool('spoon', {
      move(p, dist){
        const b = B(); if(beads() || !b.sifterOn || !overBowl(p) || dist <= 0 || b.mesh <= 0) return;
        const pass = Math.min(b.mesh, dist*.01); b.mesh -= pass; b.grams += pass;
        const now = performance.now(); if(now-lastFall > 55){ lastFall = now; dust(p.x, 330, 2, {sx:30, sy:4, dy:26, dx:12, color:tinOf().pow}); snd.sift(); }
        if(b.mesh < .02) say(b.stuck > .05 ? 'A few bits stay.' : 'All through!'); render();
      }
    });
    makeTool('sifter', {
      grab(){ const b = B(); b.sifterOn = false; if(beads()){ clearInterval(beadTimer); beadTimer = setInterval(redrawSifter, 70); } },
      move(p, dist){
        const b = B(); if(!beads() || !overBowl(p) || dist <= 0 || b.mesh <= 0) return;
        const pass = Math.min(b.mesh, dist*.016); b.mesh -= pass; b.grams += pass;
        const now = performance.now(); if(now-lastFall > 55){ lastFall = now; dust(p.x, 334, 2, {sx:50, sy:4, dy:24, dx:12, color:tinOf().pow}); snd.sift(); }
        if(b.mesh < .02) say(b.stuck > .05 ? 'A few bits stay.' : 'All through!'); render();
      },
      drop(p){
        clearInterval(beadTimer); if(beads()) redrawSifter(); const b = B();
        if(overBowl(p)){ b.sifterOn = true; say(b.docked || b.loaded || b.mesh > 0 ? (beads() ? 'Shake it over the bowl.' : 'Rub the spoon.') : 'Now scoop the matcha.'); snd.pop(); return 'seat'; }
        b.sifterOn = false; say('Set the furui on the bowl.');
      }
    });
    $('iSpoon').style.display = beads() ? 'none' : 'block';
  }

  /* ----- hold the tin to fill the scoop ----- */
  function fillLoop(){
    if(!filling) return; const b = B(), now = performance.now(), dt = Math.min(.05, (now-ft)/1000); ft = now;
    const wob = .65 + .7*(.5 + .5*Math.sin(now/1000*4.3 + ph)), d = Math.min(CAP - b.loaded, .8*b.dens*wob*dt);
    b.loaded += d; addCost(COST.matcha(d, tinOf()));
    if(now-lastPuff > 70){ lastPuff = now; dust(TIN_C.x, TIN_C.y+12, 2, {sx:80, sy:8, color:tinOf().pow}); if(now-sprinkled > 220){ sprinkled = now; snd.scoop(); } }
    render(); raf = requestAnimationFrame(fillLoop);
  }
  function stopFill(){
    if(!filling) return; filling = false; cancelAnimationFrame(raf); const b = B(), extra = Math.min(CAP - b.loaded, Math.random()*.15); b.loaded += extra; addCost(COST.matcha(extra, tinOf()));
    say(b.loaded >= CAP ? 'Overflowing! Drop it on the mesh.' : b.loaded > 1.15 ? 'A big, heaped scoop!' : b.loaded < .5 ? 'A shallow scoop.' : 'Nice scoop. To the mesh.'); render(); persist();
  }

  /* ----- the matcha box: scroll the tins, hover or tap for details ----- */
  function openTinBox(){
    snd.lid(); let selId = B().tin; const m = openModal('', {w:660});
    const dots = n => '\u25CF'.repeat(n) + '\u25CB'.repeat(5-n);
    const draw = () => {
      const t = TINS.find(x => x.id === selId), own = G.tinsOwned.includes(t.id), inUse = t.id === B().tin;
      const tiles = TINS.map(x => `<div class="tin ${G.tinsOwned.includes(x.id) ? '' : 'locked'} ${x.id === selId ? 'sel' : ''}" data-id="${x.id}">${tinSketch(x, 88)}<div class="nm">${esc(x.cult)}</div>${G.tinsOwned.includes(x.id) ? '' : '<div class="tag">Locked</div>'}</div>`).join('');
      const btn = locked() ? '<button class="btn" disabled>Start over to change</button>' : inUse ? '<button class="btn" disabled>In use</button>' : own ? '<button class="btn b-main" id="tUse">Use this matcha</button>' : G.budget >= t.unlock ? `<button class="btn b-main" id="tBuy">${_t('Unlock {x}', {x:money(t.unlock)})}</button>` : `<button class="btn" disabled>${_t('Unlock {x}', {x:money(t.unlock)})} (${_t('save {x} more', {x:money(t.unlock-G.budget)})})</button>`;
      m.card.innerHTML = `${mhead('Matcha box', 'Scroll, hover or tap a tin')}<div class="tins" id="tins">${tiles}</div>
        <div style="border:2px solid var(--line);border-radius:12px;background:#FBF6EA;padding:10px 14px;margin-top:6px;display:grid;grid-template-columns:104px 1fr 190px;gap:12px;align-items:center">
          <div>${tinSketch(t, 100)}</div>
          <div><div style="font-family:var(--head);font-size:20px">${esc(t.name)}</div><div style="font-size:13px;opacity:.8">${esc(t.grade)} · ${_t('{x} per gram', {x:money(t.price)})}</div><div style="margin-top:4px">${esc(t.note)}</div>
            <div style="margin-top:8px;display:flex;align-items:center;gap:8px">${powderDish(t)}<span style="font-size:12px;opacity:.8">${_t('Powder color')}</span><span>${TINS.map(y => `<i class="cmp ${y.id === t.id ? 'on' : ''}" style="background:${y.pow}"></i>`).join('')}</span></div></div>
          <div style="font-size:13px"><div>Sweet <span class="dots">${dots(t.sweet)}</span></div><div>Bitter <span class="dots">${dots(t.bitter)}</span></div><div>Umami <span class="dots">${dots(t.umami)}</span></div><div>Creamy <span class="dots">${dots(t.creamy)}</span></div><div>Grassy <span class="dots">${dots(t.grassy)}</span></div></div></div>
        <div style="margin-top:10px;text-align:right">${btn}</div>`;
      m.card.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); m.close(); });
      m.card.querySelectorAll('.tin').forEach(el => { el.onclick = () => { snd.click(); selId = el.dataset.id; const sc = m.card.querySelector('#tins').scrollLeft; draw(); m.card.querySelector('#tins').scrollLeft = sc; }; });
      const use = m.card.querySelector('#tUse'), buy = m.card.querySelector('#tBuy');
      if(use) use.onclick = () => { m.close(); chooseTin(t.id); };
      if(buy) buy.onclick = () => { G.budget = +(G.budget - t.unlock).toFixed(2); G.tinsOwned.push(t.id); snd.coin(); updateBudget(); persist(); toast(_t('{name} unlocked!', {name:t.name})); draw(); };
    };
    draw();
  }
  function chooseTin(id){
    const swap = () => { const keep = G.bowl; G.bowl = newBowl(); G.bowl.tin = id; G.bowl.ticket = keep ? keep.ticket : G.bowl.ticket; G.cost.bowl = 0; persist(); enterPage(1); say(`${tinOf().name}. ` + _t('Set the furui on the bowl.')); snd.pop(); };
    if(usedAny() || G.cost.bowl > 0) wasteDialog(pendingAll(), swap); else swap();
  }

  /* ----- screen ----- */
  return {
    name:'Scoop',
    enter(r){
      if(!G.bowl) G.bowl = newBowl(); if(!G.seen) G.seen = {};
      if(!locked() && !usedAny() && G.cost.bowl === 0 && G.budget < LOW_BUDGET && !G.staff){ G.staff = true; toast('Staff shift: free practice'); }
      r.innerHTML = sceneSVG() + `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 62%,rgba(138,111,90,.2));pointer-events:none"></div>
        <div class="card" id="ticket" style="left:540px;top:54px;width:236px;height:84px;padding:5px 10px;font-size:13px;line-height:1.2;overflow:hidden"></div>
        <div id="tinHit" style="left:86px;top:346px;width:168px;height:90px" aria-label="Hold to scoop matcha"></div>
        <div id="tinPrompt" style="left:28px;top:300px">${t('Hold the tin to scoop')} &darr;</div>
        <div id="fillbar" style="left:90px;top:438px;width:160px"><div id="fillin"></div></div>
        <div id="iSifter" class="tool" style="width:170px;height:80px" role="img" aria-label="Furui, the sifter. Drag it onto the bowl.">${sifterSVG(0)}</div>
        <div id="iSpoon" class="tool" style="width:150px;height:50px" role="img" aria-label="Press spoon. Rub it over the sifter.">${spoonSVG()}</div>
        <div id="iScoop" class="tool" style="width:200px;height:98px" role="img" aria-label="Chashaku, the bamboo scoop.">${scoopSVG()}</div>`;
      lastG = -1; setupTools();
      $('box').onclick = () => { snd.click(); openTinBox(); };
      const hit = $('tinHit');
      hit.addEventListener('pointerdown', e => {
        if(locked()) return; const b = B();
        if(!b.docked){ say('Drop the scoop in the tin.'); return; }
        if(hit.setPointerCapture) try{ hit.setPointerCapture(e.pointerId); }catch(x){}
        filling = true; ph = Math.random()*6.28; ft = performance.now(); fillLoop();
      });
      hit.addEventListener('pointerup', stopFill); hit.addEventListener('pointercancel', stopFill);
      render();
      say(locked() ? 'Done. Start over to redo.' : B().grams > 0 || B().mesh > 0 ? 'Keep going.' : 'Set the furui on the bowl.');
    },
    leave(){ cancelAnimationFrame(raf); filling = false; clearInterval(beadTimer); clearTimeout(settle); persist(); },
    bar(){
      return {
        main:{label:'Next &rarr;', enabled:B().grams >= .5 || locked()}, over:{label:'Start over', enabled:usedAny() || pendingAll() > 0},
        };
    },
    main(){
      const b = B();
      if(!locked()){
        if(b.grams < .5){ toast('Scoop some matcha first'); snd.err(); return; }
        if(b.mesh > .15){ toast('Press the rest through'); snd.err(); return; }
        const d = b.grams - b.ticket.g; say(`${b.grams.toFixed(1)} g: ` + _t(Math.abs(d) <= .3 ? 'Perfect!' : d < 0 ? 'A bit light.' : 'Too strong.')); snd.ding();
        G.stage = Math.max(G.stage, 2); persist();
      }
      go(2);
    },
    over(){
      wasteDialog(pendingAll(), () => { G.bowl = newBowl(); G.cost = {bowl:0, whisk:0, glass:0}; G.whisk = null; G.glass = null; G.drink = null; G.stage = 1; persist(); enterPage(1); });
    }
  };
})();
SCREENS[1] = SCOOP;

/* ===== screen_whisk.js : page 3, hot or cold whisk ===== */
const WHISK = (() => {
  const DOCK = {x:468, y:292}, BX = 400, BY = 350, BS = 1.8, LCY = 319;
  const HOT = {chasen:{x:45, y:112, rot:-8}, kettle:{x:6, y:36, rot:-30, dock:-24}, bottle:{x:14, y:26, rot:-35, dock:-58}};
  const REST = {chasen:{x:70, y:300}, kettle:{x:610, y:270}, bottle:{x:650, y:300}};
  const IDS = {chasen:'iChasen', kettle:'iKettle', bottle:'iBottle'};
  const STAGE = ['no foam', 'bubbly', 'foamy', 'silky microfoam'];
  const A = 'fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  let S, temp = 45, onBase = true, docked = false, tools = {}, pouring = false, pt = 0, ph = 0, raf = 0, ticker = 0, steamT = 0, dirty = true, wx = null, ws = 0, swing = 0, ymin = 0, ymax = 0, splashT = 0, badT = 0, times = [], lastStage = 0, lastPourSnd = 0, lastWhiskSnd = 0;
  const inEll = (p, cx, cy, rx, ry) => ((p.x-cx)/rx)**2 + ((p.y-cy)/ry)**2 <= 1;
  const overBowl = p => inEll(p, BX, 320, 122, 40), overLiq = p => inEll(p, BX, LCY, 94, 24);
  const hot = () => S.mode === 'hot', locked = () => G.stage > 2, milk = () => milkById(S.milk), tin = () => TINS.find(t => t.id === G.bowl.tin) || TINS[0];
  const curTemp = () => hot() ? temp : 5, capMl = () => hot() ? 120 : 260;
  const stageOf = () => S.foam < .06 ? 0 : S.fine < .35 ? 1 : S.fine < .7 ? 2 : 3;
  const TGT = () => hot() ? Math.round(S.grams*35/5)*5 : Math.round(S.grams*80/10)*10;
  const addCost = c => { if(!G.staff) G.cost.whisk = +(G.cost.whisk + c).toFixed(4); };
  const pendingAll = () => G.staff ? 0 : G.cost.bowl + G.cost.whisk + G.cost.glass;
  const first = (k, label) => { if(!G.seen[k]){ G.seen[k] = true; persist(); toast(label); } };
  const hx2 = c => [1,3,5].map(i => parseInt(c.slice(i, i+2), 16)), mixc = (a, b, t) => '#' + hx2(a).map((v, i) => Math.round(v + (hx2(b)[i]-v)*t).toString(16).padStart(2, '0')).join('');
  const FP = Array.from({length:26}, (_, i) => { const a = i*2.399, r = Math.sqrt((i+.5)/26); return [BX + r*78*Math.cos(a), LCY + r*12*Math.sin(a), 5+(i%4)*1.6]; });
  const DP = Array.from({length:80}, (_, i) => { const a = i*2.399+.5, r = Math.sqrt((i+.5)/80); return [BX + r*84*Math.cos(a), LCY + r*13*Math.sin(a), 1.2+(i%5)*.28]; });
  const LP = Array.from({length:14}, (_, i) => { const a = i*2.399+1, r = Math.sqrt((i+.7)/15)*.85; return [BX + r*76*Math.cos(a), LCY + r*11*Math.sin(a)]; });

  function newWhisk(){ const b = G.bowl, L = Math.min(14, Math.round((b.raw || 0)*4)); return {mode:'hot', ml:0, tsum:0, lumps:L, L0:L, diss:0, foam:0, fine:0, milk:'whole', strokes:0, grams:b.grams, tin:b.tin}; }

  /* ----- art ----- */
  function milkArt(k){
    const lbl = (x, y, w, h, tx, ty) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#FFFDF2" stroke-width="1.5"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="10" fill="#8A6F5A" stroke="none" font-family="Itim">${esc(k.short)}</text>`;
    if(['whole','nonfat','lf'].includes(k.id)) return `<path d="M14 36H72V104Q72 108 68 108H18Q14 108 14 104Z" fill="#FBF6EA"/><path d="M14 36L26 16H60L72 36Z" fill="#EFE4D0"/><path d="M26 16V8H60V16" fill="#E2D6BF"/><path d="M11 30L24 16L31 25Z" fill="#FBF6EA"/><rect x="15" y="90" width="56" height="17" rx="3" fill="${k.band}" stroke="none"/>${lbl(22, 46, 42, 28, 43, 64)}`;
    if(k.id === 'water') return `<rect x="16" y="8" width="14" height="10" rx="3" fill="#A9C79B"/><rect x="17" y="18" width="12" height="14" fill="#E4EEF2"/><rect x="10" y="30" width="62" height="78" rx="16" fill="#E4EEF2"/><rect x="11" y="88" width="60" height="19" rx="8" fill="${k.band}" stroke="none"/>${lbl(22, 50, 38, 24, 41, 66)}`;
    return `<rect x="16" y="26" width="56" height="82" rx="6" fill="#FBF6EA"/><rect x="16" y="20" width="56" height="10" rx="4" fill="#EFE4D0"/><rect x="16" y="9" width="16" height="13" rx="3" fill="#A9C79B"/><rect x="17" y="91" width="54" height="16" rx="4" fill="${k.band}" stroke="none"/>${lbl(24, 42, 40, 30, 44, 61)}`;
  }
  const kettleSVG = () => `<svg width="150" height="110" viewBox="0 0 150 110" ${A}><path d="M34 50L6 36" stroke="#8A6F5A" stroke-width="12"/><path d="M34 50L6 36" stroke="#E4EEF2" stroke-width="7"/><path d="M112 58Q146 54 140 84Q136 98 112 92" stroke="#8A6F5A" stroke-width="5"/><path d="M26 50Q22 102 70 104Q118 102 114 50Q70 36 26 50Z" fill="#E4EEF2" stroke-width="2.5"/><circle cx="70" cy="40" r="6" fill="#F6D5D8" stroke-width="2"/><rect x="52" y="66" width="36" height="18" rx="5" fill="#FBF6EA" stroke-width="1.5"/></svg>`;
  const chasenTool = () => `<svg width="90" height="120" viewBox="-45 -58 90 120" ${A}>${chasenSVG(G.equip.chasen)}</svg>`;
  function sceneSVG(){
    const grain = [-200,0,200,330,470,600,800,1000].map(x => `<path d="M400 232L${x} 500"/>`).join('');
    return `<svg width="800" height="500" viewBox="0 0 800 500" ${A} style="position:absolute;left:0;top:0">
      <rect width="800" height="232" fill="#F3EBDD" stroke="none"/><rect y="232" width="800" height="268" fill="#E3C9A8" stroke="none"/><g stroke="#C9A98A" stroke-width="1.5" opacity=".6">${grain}</g><path d="M0 232H800"/>
      <g id="baseG"><path d="M748 380Q782 388 782 424" stroke-width="3"/><rect x="770" y="424" width="24" height="14" rx="3" fill="#E2CB9C" stroke-width="2"/><ellipse cx="685" cy="382" rx="68" ry="15" fill="#EFE4D0"/><circle id="led" cx="634" cy="384" r="4.5" fill="#CFC8BC" stroke-width="1.5"/></g>
      <g transform="translate(${BX} ${BY}) scale(${BS})">${chawanSVG(G.equip.chawan, '#EDE3D0')}</g>
      <ellipse id="liq" cx="${BX}" cy="${LCY}" rx="0" ry="0" fill="#D6E8D2" stroke-width="2"/><ellipse id="pow" cx="${BX}" cy="${LCY+1}" rx="0" ry="0" stroke-width="2"/>
      <ellipse id="fdisc" cx="${BX}" cy="${LCY}" rx="0" ry="0" fill="#EEF5DF" stroke="none" opacity="0"/><g id="fdots" fill="#FFFFFF" stroke="none" opacity=".9"></g><g id="foam" fill="#F1F7E4" stroke="#8FB38A" stroke-width="1"></g><g id="lumps" fill="#6E9A5C" stroke="#5F8A50" stroke-width="1"></g>
      <path id="stream" d="M${DOCK.x} ${DOCK.y}Q456 308 432 ${LCY}" stroke="#BFDDE8" stroke-width="6" opacity="0"/><ellipse id="zB" class="zone" cx="${BX}" cy="320" rx="124" ry="42"/></svg>`;
  }

  /* ----- drawing the bowl contents ----- */
  function render(){
    dirty = false; const wet = S.ml > 5, set = (id, o) => { const e = $(id); if(e) for(const k in o) e.setAttribute(k, o[k]); };
    const pr = Math.min(52, 8 + S.grams*12)*(1 - S.diss); set('pow', {rx:pr > 1 ? pr : 0, ry:pr > 1 ? pr*.2 : 0, fill:tin().pow});
    const full = hot() ? 90 : 200, lr = wet ? 18 + 68*Math.min(1, S.ml/full) : 0, base = hot() ? '#D6E8D2' : milk().color;
    set('liq', {rx:lr, ry:lr*.17, fill:mixc(base, '#9CC86A', S.diss*.88)});
    const nB = Math.round(S.foam*26*(1-S.fine)), nD = Math.round(S.fine*80), nL = wet ? Math.round(S.lumps) : 0;
    $('foam').innerHTML = FP.slice(0, nB).map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*(1-S.fine*.5)).toFixed(1)}"/>`).join('');
    $('fdots').innerHTML = DP.slice(0, nD).map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`).join('');
    set('fdisc', {rx:lr*.96, ry:lr*.96*.17, opacity:wet ? clamp(S.fine*1.1, 0, 1)*Math.min(1, S.foam*2) : 0});
    $('lumps').innerHTML = LP.slice(0, nL).map(([x, y]) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4.5" ry="2.8"/>`).join('');
    $('bs').style.width = (wet ? S.diss*(S.L0 ? 1 - .7*S.lumps/S.L0 : 1)*100 : 0) + '%'; $('bf').style.width = S.foam*100 + '%'; $('fl').textContent = _t('Foam') + ': ' + (wet ? _t(STAGE[stageOf()]) : '-');
    $('aim').textContent = `${esc(tin().cult)} · ${S.grams.toFixed(1)} g · ${_t('aim ~{n} ml', {n:TGT()})}`; chip();
    const sg = stageOf();
    if(wet && sg > lastStage){ lastStage = sg; say(sg === 1 ? 'Bubbly! Zigzag faster.' : sg === 2 ? 'Foamy! Almost silky.' : 'Silky! Stop anytime.'); if(sg === 3) snd.sparkle(); }
    setBar({main:{enabled:(S.ml >= 5 && S.diss >= .15) || locked()}, over:{enabled:S.ml > 0 || G.cost.bowl > 0 || pendingAll() > 0}});
  }
  function chip(){
    const t = $('temp'); if(!t) return;
    t.textContent = (hot() ? _t(onBase ? 'Kettle {t}°C · heating' : 'Kettle {t}°C · cooling', {t:Math.round(temp)}) : `${milk().short} 5°C`) + (S.ml > 5 ? ` · ~${Math.round(S.ml/5)*5} ml` : '');
    const led = $('led'); if(led) led.setAttribute('fill', hot() && onBase && temp < 99.5 ? '#E86A5A' : '#CFC8BC');
  }
  function kettleSpout(){ return docked ? DOCK : {x:REST.kettle.x + HOT.kettle.x, y:REST.kettle.y + HOT.kettle.y}; }

  /* ----- draggable tools ----- */
  function place(el, x, y, anim){ el.style.transition = anim ? 'left .25s ease, top .25s ease, transform .2s ease' : 'transform .12s ease'; el.style.left = x + 'px'; el.style.top = y + 'px'; }
  function makeTool(kind, cb){
    const el = $(IDS[kind]), h = HOT[kind], r = REST[kind]; el.style.transformOrigin = `${h.x}px ${h.y}px`;
    const home = () => { place(el, r.x, r.y, true); el.style.transform = 'rotate(0deg)'; }, dock = () => { place(el, DOCK.x-h.x, DOCK.y-h.y, true); el.style.transform = `rotate(${h.dock || -24}deg)`; };
    tools[kind] = {home, dock, el}; let held = false, last = null, tipP = {x:0, y:0};
    const move = e => {
      const p = toStage(e), dt = Math.max(1, e.timeStamp - (last ? last.t : e.timeStamp-16)), dist = last ? Math.hypot(p.x-last.x, p.y-last.y) : 0;
      place(el, p.x-h.x, p.y-h.y, false); tipP = p; if(kind !== 'chasen'){ $('zB').classList.add('show'); $('zB').classList.toggle('hot', overBowl(p)); }
      if(cb.move) cb.move(p, dist, dist/dt); last = {x:p.x, y:p.y, t:e.timeStamp};
    };
    el.addEventListener('pointerdown', e => { if(locked()) return; if(el.setPointerCapture) try{ el.setPointerCapture(e.pointerId); }catch(x){} held = true; last = null; if(cb.grab) cb.grab(); el.style.transform = `rotate(${h.rot}deg)`; move(e); });
    el.addEventListener('pointermove', e => { if(held) move(e); });
    const up = () => { if(!held) return; held = false; $('zB').classList.remove('show', 'hot'); const res = cb.drop ? cb.drop(tipP) : null; if(res === 'dock') dock(); else home(); render(); persist(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); home();
  }
  const liquidCb = {
    grab(){ docked = false; onBase = false; },                                        /* lifting the kettle off its base: it starts to cool */
    drop(p){ if(overBowl(p)){ docked = true; say('Hold the bowl to pour.'); return 'dock'; } docked = false; onBase = true; }   /* anywhere else: back on the base */
  };

  /* ----- pouring: drag it over the bowl, then hold the bowl ----- */
  function pourLoop(){
    if(!pouring) return; const now = performance.now(), dt = Math.min(.05, (now-pt)/1000); pt = now;
    const d = (hot() ? 26 : 55)*(.7 + .6*(.5 + .5*Math.sin(now/1000*3.1 + ph)))*dt;
    if(S.ml < capMl()){ const add = Math.min(d, capMl()-S.ml); S.ml += add; S.tsum += curTemp()*add; if(!hot()) addCost(COST.milk(S.milk, add)); }
    if(now-lastPourSnd > 200){ lastPourSnd = now; snd.pour(); } render(); raf = requestAnimationFrame(pourLoop);
  }
  function stopPour(){
    if(!pouring) return; pouring = false; cancelAnimationFrame(raf); $('stream').setAttribute('opacity', 0);
    S.ml = Math.min(capMl(), S.ml + Math.random()*4); say(S.ml >= capMl() ? 'Overflowing!' : 'Zigzag fast!'); render(); persist();
  }

  /* ----- whisking: only a fast, flat zigzag makes foam ----- */
  function applyStroke(rate){
    const T = S.ml ? S.tsum/S.ml : 0; let rf = hot() ? 1 : .55;
    if(hot() && T < 62) rf *= .6; if(S.ml < (hot() ? 30 : 60)) rf *= .5;
    const lmin = S.L0*(hot() ? .25 : .55); S.lumps = lmin + (S.lumps - lmin)*(1 - .06*rf); S.diss = Math.min(1, S.diss + .045*rf);
    const mult = hot() ? (T < 62 ? .6 : 1) : milk().foam, cap = clamp(1 - .02*Math.max(0, S.lumps - 1), .3, 1), fcap = .25 + .75*Math.min(1, mult);
    if(rate >= 4){ S.foam = Math.min(cap, S.foam + .022*mult); S.fine = Math.min(fcap, S.fine + .04*Math.min(1, mult + .2)); }
    else if(rate >= 2.2){ S.foam = Math.min(Math.min(cap, .5), S.foam + .01*mult); S.fine = Math.min(Math.min(fcap, .3), S.fine + .006); }
    else S.foam = Math.min(Math.min(cap, .15), S.foam + .004);
    S.strokes++; dirty = true;
  }
  function strokeEnd(w, h){
    const now = performance.now();
    if(w > 150 || h > .55*w){ if(now-badT > 2500){ badT = now; say('Stirring, not whisking!'); } return; }
    times.push(now); times = times.filter(t => now-t < 1000); if(now-lastWhiskSnd > 90){ lastWhiskSnd = now; snd.whisk(); } applyStroke(times.length);
  }
  function setupChasen(){
    makeTool('chasen', {
      grab(){ wx = null; ws = 0; swing = 0; first('chasen', 'Chasen · bamboo whisk'); },
      move(p, dist, speed){
        if(!overLiq(p) || S.ml < 5){ wx = null; return; }
        const wasIn = wx !== null;                                                      /* entering the bowl fast is not a splash */
        if(S.diss < .6){ S.diss += dist*.0004; dirty = true; }                          /* plain stirring only mixes a little */
        if(wx !== null){ const dx = p.x-wx; swing += Math.abs(dx); ymin = Math.min(ymin, p.y); ymax = Math.max(ymax, p.y); const sg = dx > 1.5 ? 1 : dx < -1.5 ? -1 : 0;
          if(sg && ws && sg !== ws){ if(swing > 14) strokeEnd(swing, ymax-ymin); swing = 0; ymin = ymax = p.y; } if(sg) ws = sg; } else ymin = ymax = p.y;
        wx = p.x;
        if(wasIn && speed > 2.8 && performance.now()-splashT > 600){ splashT = performance.now(); S.ml = Math.max(0, S.ml-1.5); say('Splash! Gentler.'); snd.err(); dirty = true; }
      }
    });
  }

  /* ----- mode and milk ----- */
  function setMode(m, quiet){
    if(S.ml > 5){ toast('Start over to switch'); return; }
    S.mode = m; docked = false; onBase = true; if(m === 'hot') temp = 45;
    $('iKettle').style.display = $('baseG').style.display = m === 'hot' ? 'block' : 'none'; $('iBottle').style.display = m === 'cold' ? 'block' : 'none';
    tools.kettle.home(); tools.bottle.home(); paintBottle();
    const sg = $('tSeg'); if(sg){ sg.classList.toggle('warm', m === 'hot'); $('tHot').classList.toggle('on', m === 'hot'); $('tCold').classList.toggle('on', m === 'cold'); $('tMilk').style.display = m === 'cold' ? 'inline-flex' : 'none'; }
    if(!quiet) say(m === 'hot' ? 'Wait for 70 to 80 degrees.' : 'Pick a milk. Hold to pour.'); render(); persist();
  }
  function paintBottle(){ $('iBottle').firstChild.innerHTML = milkArt(milk()); const sw = $('tMilkDot'); if(sw) sw.style.background = milk().color; }
  function openMilk(){
    if(locked()){ toast('Start over to change'); return; } if(S.ml > 5){ toast('Start over to change'); return; }
    const m = openModal('', {w:600});
    m.card.innerHTML = `${mhead('Milk', 'Foam and flavor change')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${MILKS.map(k => `<div class="opt ${k.id === S.milk ? 'cur' : ''}" data-id="${k.id}"><i style="background:${k.color}"></i><span><b>${esc(k.name)}</b><br>${esc(k.line)}</span></div>`).join('')}</div>`;
    m.card.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); m.close(); });
    m.card.querySelectorAll('.opt').forEach(o => o.onclick = () => { snd.pop(); S.milk = o.dataset.id; paintBottle(); m.close(); say(`${milk().name}: ${milk().line}.`); render(); persist(); });
  }

  /* ----- result card ----- */
  function result(){
    const T = S.ml ? S.tsum/S.ml : 0, n = Math.round(S.lumps), ml = Math.round(S.ml/5)*5, sg = stageOf(), tgt = TGT(), tol = hot() ? 15 : 30, L = [];
    L.push(!hot() ? `${milk().name}: ${milk().line}.` : T > 85 ? _t('Too hot ({t}°C): bitter.', {t:Math.round(T)}) : T < 65 ? _t('Too cool ({t}°C): slow to mix.', {t:Math.round(T)}) : _t('Temperature just right ({t}°C).', {t:Math.round(T)}));
    L.push(Math.abs(ml - tgt) <= tol ? _t('About {ml} ml: balanced.', {ml}) : ml < tgt ? _t('About {ml} ml: very strong.', {ml}) : _t('About {ml} ml: a bit watery.', {ml}));
    L.push(n <= 1 ? _t('Smooth, no lumps.') : _t('{n} lumps. Chunky! Sift next time.', {n}));
    L.push(_t(sg === 0 ? 'No foam. Zigzag fast!' : sg === 1 ? 'Still bubbly. Zigzag faster.' : sg === 2 ? 'Nicely foamy.' : 'Silky microfoam!'));
    S.result = {mode:S.mode, liquid:hot() ? 'hot' : S.milk, ml, avgTemp:Math.round(T), foam:S.foam, fine:S.fine, lumps:n, bitter:hot() ? clamp((T-80)/20, 0, 1) : 0, grams:S.grams, tin:S.tin};
    return L;
  }

  return {
    name:'Whisk',
    enter(r){
      if(!G.seen) G.seen = {}; if(!G.whisk) G.whisk = newWhisk(); S = G.whisk; if(!RELANG){ temp = 45; onBase = true; } docked = false; lastStage = stageOf(); times = [];
      r.innerHTML = sceneSVG() + `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 62%,rgba(138,111,90,.2));pointer-events:none"></div>
        <div class="card" style="left:560px;top:54px;width:210px;height:100px;padding:6px 12px 2px;font-size:13px;line-height:1.3"><div id="aim" style="margin-bottom:3px"></div>Smooth<div class="bar"><div id="bs" style="background:#A9C79B"></div></div><span id="fl">Foam</span><div class="bar"><div id="bf" style="background:#A9C79B"></div></div></div>
        <div id="temp" style="left:560px;top:160px"></div>
        <div id="bowlHit" style="left:296px;top:298px;width:208px;height:110px" aria-label="Hold to pour"></div>
        <div id="iChasen" class="tool" style="width:90px;height:120px" role="img" aria-label="Chasen, the bamboo whisk. Zigzag it in the bowl.">${chasenTool()}</div>
        <div id="iKettle" class="tool" style="width:150px;height:110px" role="img" aria-label="Electric kettle. It heats on its base.">${kettleSVG()}</div>
        <div id="iBottle" class="tool" style="width:90px;height:112px;display:none" role="img" aria-label="Cold milk. Drag it over the bowl."><svg width="90" height="112" viewBox="0 0 90 112" ${A}></svg></div>`;
      setupChasen(); makeTool('kettle', liquidCb); makeTool('bottle', liquidCb);
      const hit = $('bowlHit');
      hit.addEventListener('pointerdown', e => {
        if(locked()) return; if(!docked){ say(hot() ? 'Drag the kettle over the bowl.' : 'Drag the milk over the bowl.'); return; }
        if(hit.setPointerCapture) try{ hit.setPointerCapture(e.pointerId); }catch(x){}
        pouring = true; pt = performance.now(); ph = Math.random()*6.28; first('kettle', hot() ? 'Electric kettle' : 'Milk');
        $('stream').setAttribute('stroke', hot() ? '#BFDDE8' : milk().color === '#FBF6EA' ? '#F3EAD6' : milk().color); $('stream').setAttribute('opacity', 1); pourLoop();
      });
      hit.addEventListener('pointerup', stopPour); hit.addEventListener('pointercancel', stopPour);
      /* physics + steam */
      ticker = setInterval(() => {
        if(hot()) temp = onBase ? Math.min(100, temp + .9) : 22 + (temp-22)*Math.exp(-.1/100);
        if(dirty) render(); else chip();
      }, 100);
      steamT = setInterval(() => {
        if(hot() && S.ml > 5 && temp > 55) dust(BX + (Math.random()-.5)*70, 306, 1, {sx:30, sy:4, dy:-44, dx:14, color:'rgba(235,235,235,.8)', light:'rgba(255,255,255,.85)'});
        if(hot() && temp > 80 && !pouring){ const sp = kettleSpout(); dust(sp.x, sp.y-4, 1, {sx:6, sy:2, dy:-34, dx:10, color:'rgba(235,235,235,.85)', light:'rgba(255,255,255,.9)'}); }
      }, 380);
      setMode(S.mode, true); paintBottle(); render();
      say(locked() ? 'Done. Start over to redo.' : S.ml > 5 ? 'Keep whisking.' : hot() ? 'Wait for 70 to 80 degrees.' : 'Pick a milk. Hold to pour.');
    },
    leave(){ cancelAnimationFrame(raf); pouring = false; clearInterval(ticker); clearInterval(steamT); persist(); },
    bar(){
      return {tools:`<div class="seg ${S.mode === 'hot' ? 'warm' : ''}" id="tSeg"><button id="tHot" class="${S.mode === 'hot' ? 'on' : ''}">Hot whisk</button><button id="tCold" class="${S.mode === 'cold' ? 'on' : ''}">Cold whisk</button></div><button class="btn b-pick" id="tMilk" style="min-width:104px;display:${S.mode === 'cold' ? 'inline-flex' : 'none'}"><span style="display:inline-flex;align-items:center;gap:6px"><i id="tMilkDot" style="width:14px;height:14px;border:2px solid #8A6F5A;border-radius:4px;display:inline-block;background:${milkById(S.milk).color}"></i>Milk</span> <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 5l4 4 4-4" stroke="#8A6F5A" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>`,
        main:{label:'Next &rarr;', enabled:(S.ml >= 5 && S.diss >= .15) || locked()}, over:{label:'Start over', enabled:S.ml > 0 || pendingAll() > 0},
        init(){ $('tHot').onclick = () => { snd.click(); if(!locked()) setMode('hot'); }; $('tCold').onclick = () => { snd.click(); if(!locked()) setMode('cold'); }; $('tMilk').onclick = () => { snd.click(); openMilk(); }; }};
    },
    main(){
      if(locked()){ go(3); return; }
      if(S.ml < 5 || S.diss < .15){ toast('Pour and whisk first'); snd.err(); return; }
      const L = result(); persist(); snd.ding();
      const m = openModal(`<div class="wcard" style="animation:none;width:360px"><div class="wtitle" style="color:#4A3B2F">Your matcha</div><div style="text-align:left;font-size:15px;line-height:1.5">${L.map(l => '\u2022 ' + esc(l)).join('<br>')}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-close>Whisk more</button><button class="btn b-main" id="rGo">Continue to Build</button></div></div>`, {w:360});
      m.el.querySelector('#rGo').onclick = () => { m.close(); G.stage = Math.max(G.stage, 3); persist(); go(3); };
    },
    over(){ wasteDialog(pendingAll(), () => { G.bowl = null; G.whisk = null; G.glass = null; G.drink = null; G.cost = {bowl:0, whisk:0, glass:0}; G.stage = 1; persist(); go(1); }); }
  };
})();
SCREENS[2] = WHISK;

/* ===== screen_build.js : page 4, build the drink ===== */
const BUILD = (() => {
  const FLOOR = 392, ICE_ML = 22, A = 'fill="none" stroke="#8A6F5A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const ATTR = A, BASEC = '#74AE3E';
  let GL, W, tinR, ticker = 0, steamT = 0, active = null, sprinkleT = 0, lastSnd = 0;
  const locked = () => G.stage > 3;
  const hx2 = c => [1,3,5].map(i => parseInt(c.slice(i, i+2), 16)), mixc = (a, b, t) => '#' + hx2(a).map((v, i) => Math.round(v + (hx2(b)[i]-v)*t).toString(16).padStart(2, '0')).join('');
  const baseMilk = () => W.liquid && !['hot', 'water'].includes(W.liquid) ? milkById(W.liquid) : null;
  const matchaBase = () => {   /* the tin's own green, a little deeper when the cup is strong and paler when it is weak */
    const tin = tinR ? mixc(tinR.pow, '#5FA42A', .6) : BASEC, d = clamp(((W.grams || 2)/Math.max(30, W.ml || 70)*100)/3, .4, 1.5);
    return mixc(tin, '#D9EBB5', clamp(.4 - d*.28, 0, .36));
  };
  const matchaColor = () => baseMilk() ? mixc(baseMilk().color, matchaBase(), .82) : matchaBase();
  const addCost = c => { if(!G.staff) G.cost.glass = +(G.cost.glass + c).toFixed(4); };
  const pendingAll = () => G.staff ? 0 : G.cost.bowl + G.cost.whisk + G.cost.glass;
  const share = () => GL.base ? GL.poured/GL.base : 0;
  const glassCost = () => G.staff ? 0 : G.cost.glass + (G.cost.bowl + G.cost.whisk)*share();
  let curEv = null, cardT = null; const shownCards = new Set();
  const cupStyle = () => cupOf(GL.mode, curEv && curEv.recipe && curEv.recipe.id, curEv && curEv.name, isWhip(domFoam(GL)));
  const geo = () => CUPS[cupStyle()].g;
  const innerX = (g, y) => { const t = (y-g.top)/(g.bot-g.top); return [g.xlT + (g.xlB-g.xlT)*t + 4, g.xrT + (g.xrB-g.xrT)*t - 4]; };
  const liquidMl = () => GL.layers.reduce((a, l) => a + l.ml, 0), usedMl = () => liquidMl() + GL.ice*ICE_ML, room = () => geo().cap - usedMl();
  const hasStuff = () => GL.layers.length > 0 || GL.ice > 0 || GL.foamDepth > 0;
  const first = (k, l) => { if(!G.seen[k]){ G.seen[k] = true; persist(); toast(l); } };
  function newGlass(){
    const w = G.whisk && G.whisk.result ? G.whisk.result : {ml:G.whisk ? G.whisk.ml : 70};
    return {mode:'iced', layers:[], ice:0, foamDepth:0, foamParts:{}, foamColor:'#CFE3B5', specks:[], milkMl:{}, pumps:{}, extras:{}, tops:{}, poured:0, base:w.ml || 70, left:w.ml || 70, sel:{milk:'whole', syrup:'brownsugar', extra:'espresso', foam:'matchafoam', top:'cinnamonpow'}};
  }
  function addLayer(type, ml, color){ const l = GL.layers[GL.layers.length-1]; if(l && l.type === type) l.ml += ml; else GL.layers.push({type, ml, color}); }
  /* Space kept free for the things that are not in the glass yet, so one ingredient cannot use it all */
  const RESERVE = {ice:66, milk:90, syrup:20, extra:30};
  function reserveFor(cat){
    const sum = o => Object.values(o).reduce((a, b) => a + b, 0), syr = sum(GL.pumps)*10;
    let r = 0;
    if(cat !== 'matcha') r += GL.left;
    if(cat !== 'ice' && GL.mode === 'iced') r += Math.max(0, RESERVE.ice - GL.ice*ICE_ML);
    if(cat !== 'milk') r += Math.max(0, RESERVE.milk - sum(GL.milkMl));
    if(cat !== 'syrup') r += Math.max(0, RESERVE.syrup - syr);
    if(cat !== 'extra') r += Math.max(0, RESERVE.extra - sum(GL.extras));
    return r;
  }
  const FULL_MSG = 'Enough of that. Leave room for the rest.';
  function addLiquid(type, ml, color){
    const cat = type === 'matcha' ? 'matcha' : type.indexOf('milk') === 0 ? 'milk' : 'extra', r = Math.min(room(), room() - reserveFor(cat));
    if(r <= 0){ say(room() <= 0 ? 'Glass full!' : FULL_MSG); return 0; }
    const m = Math.min(ml, r); addLayer(type, m, color); return m;
  }
  const sel = () => GL.sel, mk = () => milkById(sel().milk), sy = () => syrById(sel().syrup), ext = () => extraById(sel().extra), fm = () => foamById(sel().foam), tp = () => topById(sel().top);

  /* ----- glass drawing ----- */
  const ICEPOS = i => { const r = Math.floor(i/3), c = i%3; return [400 + (c-1)*30 + (r%2 ? 12 : -8), FLOOR - 26*(r+1) + (c%2 ? 5 : 0), ((i*37)%17) - 8]; };
  function drawGlass(){
    const style = cupStyle(), g = geo(), mug = GL.mode === 'hot', whip = isWhip(domFoam(GL));
    $('gfill').setAttribute('d', cupD(style) + 'Z'); $('gout').setAttribute('d', cupD(style));
    $('rim').setAttribute('cy', g.top); $('rim').setAttribute('rx', (g.xrT-g.xlT)/2); $('handle').setAttribute('d', CUP_HANDLE[style] || ''); $('handle').setAttribute('opacity', CUP_HANDLE[style] ? 1 : 0);
    $('cupBack').innerHTML = cupBack(style); $('cupFront').innerHTML = cupFront(style, whip) + rimGarn(curEv && curEv.recipe && curEv.recipe.id, g, g.top, GL.foamDepth);
    const y1 = g.inTop-48, a = innerX(g, y1), b = innerX(g, FLOOR); $('gpoly').setAttribute('points', `${a[0]},${y1} ${a[1]},${y1} ${b[1]},${FLOOR} ${b[0]},${FLOOR}`);
    $('arect').setAttribute('height', Math.max(1, g.top - 100));
    const vol = usedMl(), H = FLOOR-g.inTop, ml = liquidMl(), k = ml > 0 ? vol/ml : 1; let y = FLOOR, out = '', seams = '';
    GL.layers.forEach(l => { const h = l.ml*k/g.cap*H; y -= h; out += `<rect x="300" y="${y.toFixed(1)}" width="200" height="${h.toFixed(1)}" fill="${l.color}"/>`; seams += `<path d="M300 ${y.toFixed(1)}H500" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/><path d="M300 ${(y+1.8).toFixed(1)}H500" stroke="rgba(74,59,47,.14)" stroke-width="1"/>`; });
    const top = y;
    const sf = innerX(g, clamp(top, g.top, FLOOR));
    $('layers').innerHTML = out + (ml > 0 ? `<rect x="300" y="${top.toFixed(1)}" width="200" height="${(FLOOR-top).toFixed(1)}" fill="url(#depthGrad)"/>${seams}<ellipse cx="400" cy="${top.toFixed(1)}" rx="${((sf[1]-sf[0])/2).toFixed(1)}" ry="5.5" fill="rgba(255,255,255,.3)"/><ellipse cx="392" cy="${(top+.5).toFixed(1)}" rx="${((sf[1]-sf[0])/5).toFixed(1)}" ry="2" fill="rgba(255,255,255,.4)"/>` : '');
    let ice = '';
    for(let i = 0; i < GL.ice; i++){ const [x, yy, r] = ICEPOS(i), cy = Math.max(yy, top-8); ice += iceCubeArt(x, cy, r); }
    $('iceG').innerHTML = ice;
    const px = GL.foamDepth*34;
    if(whip && px > .5){   /* whipped cream: a thin cream layer inside, then a swirl that rises above the surface */
      const fpx = Math.min(px, 9), fft = top - fpx, [wl, wr] = innerX(g, clamp(fft, g.top, FLOOR));
      $('foamG').innerHTML = foamArt(fft, wl, wr, fpx, GL.foamColor); $('whipG').innerHTML = whipArt(fft, wl, wr, GL.foamDepth, GL.foamColor);
    } else {
      const ft = top - px, [xl, xr] = innerX(g, clamp(ft, g.top, FLOOR));
      $('foamG').innerHTML = foamArt(ft, xl, xr, px, GL.foamColor); $('whipG').innerHTML = '';
    }
    $('specks').innerHTML = GL.specks.map(s => `<circle cx="${(400+s.dx).toFixed(1)}" cy="${Math.min(s.y, FLOOR).toFixed(1)}" r="${s.r}" fill="${s.c}"/>`).join('');
    const straw = mug || ml < 1 ? '' : strawArt(); $('strawIn').innerHTML = straw; $('strawOut').innerHTML = straw;
    $('shineG').innerHTML = shineArt(GL.mode, 'happy'); $('steamG').innerHTML = ml > 0 ? steamArt(GL.mode) : '';
    return top;
  }
  const liquidTop = () => { const g = geo(); return FLOOR - usedMl()/g.cap*(FLOOR-g.inTop); };

  /* ----- station art ----- */
  function milkArt(k){
    const lbl = (x, y, w, h, tx, ty) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#FFFDF2" stroke-width="1.5"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="10" fill="#8A6F5A" stroke="none" font-family="Itim">${esc(k.short)}</text>`;
    if(['whole','nonfat','lf'].includes(k.id)) return [`<svg width="64" height="84" viewBox="0 0 64 84" ${ATTR}><path d="M6 26H58V76Q58 80 54 80H10Q6 80 6 76Z" fill="#FBF6EA"/><path d="M6 26L15 12H49L58 26Z" fill="#EFE4D0"/><path d="M15 12V6H49V12" fill="#E2D6BF"/><path d="M3 22L14 12L20 21Z" fill="#FBF6EA"/><rect x="7" y="65" width="50" height="14" rx="3" fill="${k.band}" stroke="none"/>${lbl(14, 34, 36, 22, 32, 49)}</svg>`, 6, 14];
    return [`<svg width="64" height="84" viewBox="0 0 64 84" ${ATTR}><rect x="8" y="22" width="48" height="58" rx="6" fill="#FBF6EA"/><rect x="8" y="16" width="48" height="9" rx="4" fill="#EFE4D0"/><rect x="9" y="5" width="15" height="12" rx="3" fill="#A9C79B"/><rect x="9" y="65" width="46" height="14" rx="4" fill="${k.band}" stroke="none"/>${lbl(14, 33, 36, 22, 32, 48)}</svg>`, 12, 8];
  }
  const iceArt = `<svg width="76" height="66" viewBox="0 0 76 66" ${ATTR}><rect x="14" y="8" width="16" height="16" rx="3" fill="#F4FAFD"/><rect x="32" y="3" width="16" height="16" rx="3" fill="#F4FAFD"/><rect x="50" y="9" width="14" height="14" rx="3" fill="#F4FAFD"/><path d="M8 20H68L62 60Q62 64 58 64H18Q14 64 14 60Z" fill="#E4EEF2"/><path d="M12 30H64" opacity=".4"/></svg>`;
  const pumpArt = c => `<svg width="44" height="84" viewBox="0 0 44 84" ${ATTR}><rect x="10" y="12" width="24" height="9" rx="3" fill="#E2CB9C"/><path d="M34 16H42V24"/><rect x="16" y="21" width="12" height="14" fill="#EFE4D0"/><rect x="5" y="34" width="34" height="46" rx="9" fill="${c}"/><rect x="11" y="48" width="22" height="18" rx="4" fill="#FFFDF2" stroke-width="1.5"/></svg>`;
  const cupArt = c => `<svg width="64" height="70" viewBox="0 0 64 70" ${ATTR}><path d="M10 24H54L50 64Q50 68 46 68H18Q14 68 14 64Z" fill="#FBF6EA"/><path d="M12 24Q16 12 32 12Q48 12 52 24Z" fill="${c}"/><path d="M10 24L2 17L13 19Z" fill="#FBF6EA"/><path d="M54 32Q66 34 62 48Q60 54 52 54"/></svg>`;
  const jarArt = c => `<svg width="56" height="66" viewBox="0 0 56 66" ${ATTR}><rect x="10" y="4" width="36" height="10" rx="3" fill="#E2CB9C"/><rect x="8" y="14" width="40" height="50" rx="9" fill="rgba(255,255,255,.65)"/><g stroke="none" fill="${c}"><circle cx="18" cy="56" r="3"/><circle cx="27" cy="52" r="3.4"/><circle cx="36" cy="57" r="3"/><circle cx="23" cy="46" r="2.6"/><circle cx="33" cy="47" r="3"/><circle cx="28" cy="58" r="2.6"/></g></svg>`;
  const bowlArt = () => `<svg width="120" height="84" viewBox="-60 -36 120 84" ${ATTR}><g transform="scale(.9)">${chawanSVG(G.equip.chawan, GL.left > .5 ? matchaColor() : '#EDE3D0')}</g></svg>`;

  const ITEMS = {
    bowl:{id:'iBowl', sx:13, sy:20, tx:410, ty:202, rot:-24}, milk:{id:'iMilk', sx:6, sy:14, tx:412, ty:196, rot:-55}, extra:{id:'iExtra', sx:3, sy:17, tx:412, ty:196, rot:-55},
    foam:{id:'iFoam', sx:3, sy:17, tx:412, ty:196, rot:-55}, syrup:{id:'iSyr', sx:42, sy:24, tx:410, ty:190, rot:0}, top:{id:'iTop', sx:28, sy:8, tx:410, ty:174, rot:-40}};
  function lift(it){ const el = $(it.id); el.style.transformOrigin = `${it.sx}px ${it.sy}px`; el.style.transform = `translate(${it.tx-(el.offsetLeft+it.sx)}px,${it.ty-(el.offsetTop+it.sy)}px) rotate(${it.rot}deg)`; }
  const streamOn = (it, color, topY) => { const s = $('stream'); s.setAttribute('stroke', color); s.setAttribute('d', `M${it.tx} ${it.ty} L${it.tx} ${topY}`); s.setAttribute('opacity', 1); };
  const streamOff = () => { const s = $('stream'); if(s) s.setAttribute('opacity', 0); };

  /* ----- render ----- */
  function render(){
    const D = GL.poured > 1 ? describe(GL, W, tinR) : null, ev = D ? evaluate(D) : null; curEv = ev;
    clearTimeout(cardT);
    if(ev && ev.recipe && !shownCards.has(ev.recipe.id)){
      const rid = ev.recipe.id, mk = Object.entries(D.milkMl).sort((a,b) => b[1]-a[1])[0], made = [mk ? milkById(mk[0]).short : '', ...Object.entries(D.pumps).map(([i]) => syrById(i).name), ...Object.keys(D.ex).map(i => (EXTRAS.find(x => x.id === i) || {short:i}).short), ...(D.foamD > .1 ? [foamById(Object.entries(D.foamParts).sort((a,b) => b[1]-a[1])[0][0]).short] : []), ...Object.keys(D.tops).map(i => topById(i).short)].filter(Boolean).slice(0, 6).join(', ');
      cardT = setTimeout(() => { if(!curEv || !curEv.recipe || curEv.recipe.id !== rid || TOUR || shownCards.has(rid) || document.querySelector('.modal')) return; shownCards.add(rid); openRealCard(rid, {fromBuild:true, mode:GL.mode, made}); }, 1300);
    }
    const top = drawGlass();
    const [mArt, msx, msy] = milkArt(mk()); $('iMilk').innerHTML = mArt; ITEMS.milk.sx = msx; ITEMS.milk.sy = msy;
    $('iSyr').innerHTML = pumpArt(sy().color); $('iFoam').innerHTML = cupArt(fm().color); $('iTop').innerHTML = jarArt(tp().color); $('iIce').innerHTML = iceArt; $('iBowl').innerHTML = bowlArt();
    const e = ext(); $('iExtra').innerHTML = e.kind === 'pump' ? pumpArt(e.color) : cupArt(e.color); const ex = e.kind === 'pump' ? [42, 24] : [3, 17]; ITEMS.extra.sx = ex[0]; ITEMS.extra.sy = ex[1];
    const cap = (id, label, dot, extra = '') => { $(id).innerHTML = `${dot ? `<i style="background:${dot}"></i>` : ''}${label}${extra}`; };
    cap('cMilk', _t('Milk') + ' \u25BE', mk().color); cap('cSyr', _t('Syrup') + ' \u25BE' + (GL.pumps[sy().id] ? ' \u00B7' + GL.pumps[sy().id] : ''), sy().color); cap('cEx', _t('Extras#build') + ' \u25BE', ext().color); cap('cFoam', _t('Foam') + ' \u25BE', fm().color); cap('cTop', _t('Topping') + ' \u25BE', tp().color);
    $('cIce').textContent = GL.mode === 'iced' ? `${_t('Ice')} \u00B7 ${GL.ice}` : _t('Hot: no ice'); $('cBowl').textContent = `${_t('Matcha')} \u00B7 ${Math.round(GL.left)} ml`;
    $('stats').innerHTML = (ev ? barsHTML(ev.e) + `<div style="font-size:12px;margin-top:2px">${ev.D.grams.toFixed(1)} g · ${ev.D.conc.toFixed(1)} g/100 ml · ${_t(ev.strength)}</div>` : '<div style="font-size:13px">Pour the matcha to begin.</div>')
      + (ev ? meterHTML(ev) : '')
      + `<div id="real" class="${ev && ev.recipe ? 'on' : ''}">${ev ? _t('Drink name: {name}', {name:esc(ev.name)}) + (!ev.recipe && ev.hint ? '<br>' + _t('Almost: {hint}', {hint:esc(ev.hint)}) : '') : ''}</div>`;
    setBar({main:{enabled:GL.poured > 1 || locked()}, over:{enabled:hasStuff() || pendingAll() > 0 || locked()}}); return ev;
  }

  /* ----- holding and tapping ----- */
  function holdable(key, hooks){
    const it = ITEMS[key], el = () => $(it.id); let on = false, raf = 0, last = 0;
    const loop = t => { if(!on) return; const dt = Math.min(.05, (t-last)/1000); last = t; const color = hooks.tick(dt); render(); if(color) streamOn(it, color, liquidTop()); if(t-lastSnd > 190 && color){ lastSnd = t; snd.pour(); } raf = requestAnimationFrame(loop); };
    el().addEventListener('pointerdown', e => {
      if(locked()) return; if(hooks.start && hooks.start() === false) return; if(el().setPointerCapture) try{ el().setPointerCapture(e.pointerId); }catch(x){}
      on = true; lift(it); last = performance.now(); raf = requestAnimationFrame(loop);
    });
    const stop = () => { if(!on) return; on = false; cancelAnimationFrame(raf); el().style.transform = ''; streamOff(); if(hooks.end) hooks.end(); render(); persist(); };
    el().addEventListener('pointerup', stop); el().addEventListener('pointercancel', stop);
  }
  function setupHolds(){
    holdable('bowl', {
      start(){ if(GL.left < 1){ say('The bowl is empty.'); return false; } first('chawan', 'Chawan · tea bowl'); },
      tick(dt){ const want = Math.min(GL.left, 40*dt), m = addLiquid('matcha', want, matchaColor()); if(!m) return null; GL.left -= m; GL.poured += m; return matchaColor(); }
    });
    holdable('milk', { tick(dt){ const m = addLiquid('milk:' + mk().id, 45*dt, mk().color); if(!m) return null; GL.milkMl[mk().id] = (GL.milkMl[mk().id] || 0) + m; addCost(COST.milk(mk().id, m)); return mk().color === '#FBF6EA' ? '#F3EAD6' : mk().color; } });
    holdable('extra', {
      start(){ if(ext().kind !== 'pour'){ tapExtra(); return false; } },
      tick(dt){ const e = ext(), m = addLiquid('ex:' + e.id, e.amt*dt, e.color); if(!m) return null; GL.extras[e.id] = (GL.extras[e.id] || 0) + m; addCost(COST.extra(e.id, m)); return e.color; }
    });
    holdable('foam', {
      start(){ if(usedMl() < 1){ say('Put some drink in first.'); return false; } },
      tick(dt){ if(GL.foamDepth >= 1){ say('A full cap of foam!'); return null; } const d = Math.min(1 - GL.foamDepth, .4*dt); GL.foamDepth += d; GL.foamParts[fm().id] = (GL.foamParts[fm().id] || 0) + d; GL.foamColor = fm().color; addCost(COST.foam(d)); return fm().color; }
    });
    holdable('top', {
      start(){ if(usedMl() < 1){ say('Put some drink in first.'); return false; } },
      tick(dt){ sprinkleT += dt; const g = geo();
        while(sprinkleT > .08){ sprinkleT -= .08; if(GL.specks.length > 90) break; const topY = liquidTop() - GL.foamDepth*34, [xl, xr] = innerX(g, clamp(topY, g.top, FLOOR));
          for(let i = 0; i < 3; i++) GL.specks.push({dx:(Math.random()-.5)*(xr-xl-14), y:topY + (Math.random()*5-3), r:1.6 + Math.random()*1.8, c:tp().color});
          GL.tops[tp().id] = (GL.tops[tp().id] || 0) + 3; addCost(COST.top(3)); } return null; }
    });
  }
  function pump(id, ml, color, type, store){
    const cat = type === 'syr' ? 'syrup' : 'extra';
    if(room() - reserveFor(cat) < ml){ say(room() < ml ? 'Glass full!' : FULL_MSG); snd.err(); return; }
    if(type === 'syr' && Object.values(GL.pumps).reduce((a, b) => a + b, 0) >= 6){ say('That is plenty of syrup.'); snd.err(); return; }
    snd.pump(); const it = type === 'syr' ? ITEMS.syrup : ITEMS.extra; lift(it); addLayer(type + ':' + id, ml, color); store(); const top = render(); streamOn(it, color, top); snd.pop();
    setTimeout(() => { const el = $(it.id); if(el) el.style.transform = ''; streamOff(); }, 420); persist();
  }
  const tapExtra = () => { const e = ext(); pump(e.id, e.amt, e.color, 'ex', () => { GL.extras[e.id] = (GL.extras[e.id] || 0) + e.amt; addCost(COST.extra(e.id, e.amt)); }); };
  function addIce(){
    if(locked()) return; if(GL.mode !== 'iced'){ say('No ice, it is hot!'); snd.err(); return; }
    if(GL.ice >= 10){ say('Plenty of ice.'); return; }
    if(room() - reserveFor('ice') < ICE_ML*2){ say(room() < ICE_ML*2 ? 'Glass full!' : FULL_MSG); return; }
    GL.ice += 2; snd.ice(); render(); $('iIce').style.transform = 'translateY(-6px)'; setTimeout(() => { const e = $('iIce'); if(e) e.style.transform = ''; }, 160); persist();
  }
  function stir(){
    if(locked()) return; if(liquidMl() < 1){ say('Nothing to stir yet.'); return; }
    let c = GL.layers[0].color, acc = GL.layers[0].ml; GL.layers.slice(1).forEach(l => { c = mixc(c, l.color, l.ml/(acc + l.ml)); acc += l.ml; });
    GL.layers = [{type:'mix', ml:liquidMl(), color:c}]; snd.whisk(); say('Stirred!'); render(); persist();
  }

  /* ----- pickers ----- */
  function openPicker(title, sub, list, cur, onPick){
    if(locked()){ toast('Start over to change'); return; }
    const m = openModal('', {w:620}); let lastGroup = '';
    const rows = list.map(k => { let h = ''; if(k.group && k.group !== lastGroup){ lastGroup = k.group; h = `<div class="grp" style="grid-column:1/3">${esc(tr('syrupGroups', k.group, null, k.group))}</div>`; }
      return h + `<div class="opt ${k.id === cur ? 'cur' : ''}" data-id="${k.id}"><i style="background:${k.color}"></i><span><b>${esc(k.name)}</b><br>${esc(k.tag || k.line || '')}</span></div>`; }).join('');
    m.card.innerHTML = `${mhead(title, sub)}<div class="pgrid" style="max-height:340px;overflow-y:auto;touch-action:pan-y;padding:2px 4px 6px 2px">${rows}</div>`;
    m.card.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { snd.click(); m.close(); });
    m.card.querySelectorAll('.opt').forEach(o => o.onclick = () => { snd.pop(); onPick(list.find(k => k.id === o.dataset.id)); m.close(); render(); persist(); });
  }

  /* ----- result card ----- */
  function showResult(ev){
    const stars = starsHTML(ev.stars), lines = ev.checks.map(c => `<div>${c.ok ? '\u2714 ' + esc(_t(c.good, c.vars)) : '\u2022 ' + esc(_t(c.tip, c.vars))}</div>`).join('');
    const m = openModal(`<div class="wcard" style="animation:none;width:400px;text-align:left"><div style="font-family:var(--head);font-size:24px;line-height:1.15">${esc(ev.name)}</div><div style="font-size:22px;margin:4px 0">${stars}</div>
      <div>${!ev.recipe && ev.hint ? _t('Almost: {hint}', {hint:esc(ev.hint)}) : ''}</div><div style="margin:4px 0">${_t('About {n} mg caffeine.', {n:ev.caffeine})}</div>${lines}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-close>${_t('Keep building')}</button><button class="btn b-main" id="rServe">${tl('Serve it &rarr;')}</button></div></div>`, {w:400});
    m.el.querySelector('#rServe').onclick = () => { m.close(); serveIt(ev); };
  }
  function serveIt(ev){
    const D = ev.D;
    G.drink = {name:ev.name, names:ev.names, stars:ev.stars, real:ev.recipe ? ev.recipe.id : null, realName:ev.recipe ? ev.recipe.name : null, tin:D.tin.name, tinId:D.tin.id, mode:GL.mode, grams:D.grams, conc:D.conc, strength:ev.strength, caffeine:ev.caffeine, e:ev.e, checks:ev.checks,
      rx:{lumps:D.lumps, fine:D.fine, conc:D.conc, temp:D.avgTemp, hot:D.hot, bitter:ev.e.bitter, sweet:ev.e.sweet, trad:!!ev.trad, pair:ev.pair.kind}, layers:GL.layers.map(l => ({ml:l.ml, color:l.color})), ice:GL.ice, foam:{d:GL.foamDepth, c:GL.foamColor, w:isWhip(domFoam(GL)) ? 1 : 0}, cup:cupStyle(), specks:GL.specks.slice(0, 40).map(s => ({dx:s.dx, r:s.r, c:s.c})), ts:Date.now()};
    G.served = false; G.stage = Math.max(G.stage, 4); persist(); snd.ding(); go(4);
  }

  /* ----- screen ----- */
  return {
    name:'Build',
    enter(r){
      if(!G.seen) G.seen = {}; if(!G.glass) G.glass = newGlass(); GL = G.glass; W = (G.whisk && G.whisk.result) || {mode:'hot', liquid:'hot', ml:70, avgTemp:75, lumps:0, fine:0, bitter:0, grams:2, tin:'saemidori'};
      tinR = TINS.find(t => t.id === (W.tin || (G.bowl && G.bowl.tin))) || TINS[0];
      r.innerHTML = `<svg width="800" height="500" viewBox="0 0 800 500" ${A} style="position:absolute;left:0;top:0"><defs>${DRINK_DEFS}<clipPath id="gclip"><polygon id="gpoly" points="0,0"/></clipPath><clipPath id="aboveRim"><rect id="arect" x="300" y="100" width="200" height="115"/></clipPath></defs>
        <rect width="800" height="232" fill="#F3EBDD" stroke="none"/><rect y="232" width="800" height="268" fill="#E3C9A8" stroke="none"/>
        <g stroke="#C9A98A" stroke-width="1.5" opacity=".6">${[-200,0,200,330,470,600,800,1000].map(x => `<path d="M400 232L${x} 500"/>`).join('')}</g><path d="M0 232H800"/><path d="M24 228H300M500 228H776" stroke-width="3" opacity=".5"/>
        <ellipse cx="400" cy="404" rx="64" ry="7" fill="rgba(74,59,47,.16)" stroke="none"/><g id="cupBack"></g><path id="gfill" d="" fill="url(#glassGrad)" stroke="none"/><g clip-path="url(#gclip)" stroke="none"><g id="layers"></g><g id="iceG"></g><g id="foamG"></g><g id="strawIn" opacity=".55"></g><g id="specks"></g></g><g id="strawOut" clip-path="url(#aboveRim)"></g>
        <path id="gout" d="" fill="none"/><ellipse id="rim" cx="400" cy="215" rx="65" ry="6" fill="none" stroke-width="2"/><path id="handle" d="" stroke="#8A6F5A" stroke-width="8" opacity="0"/><g id="whipG"></g><g id="cupFront"></g><g id="shineG" stroke="none"></g><g id="steamG"></g><path id="stream" d="" stroke="#BFD8A5" stroke-width="6" opacity="0"/></svg>
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 62%,rgba(138,111,90,.2));pointer-events:none"></div>
        <div class="card" id="stats" style="left:560px;top:48px;width:218px;height:auto;max-height:214px;padding:6px 12px;overflow-x:hidden;overflow-y:auto"></div>
        <div id="iIce" class="item" style="left:24px;top:226px;width:76px;height:66px"></div><div id="iSyr" class="item" style="left:128px;top:222px;width:44px;height:84px"></div><div id="iExtra" class="item" style="left:222px;top:230px;width:64px;height:70px"></div>
        <div id="iBowl" class="item" style="left:56px;top:364px;width:120px;height:84px"></div>
        <div id="iMilk" class="item" style="left:524px;top:246px;width:64px;height:84px"></div><div id="iFoam" class="item" style="left:620px;top:254px;width:64px;height:70px"></div><div id="iTop" class="item" style="left:714px;top:256px;width:56px;height:66px"></div>
        <div id="cIce" class="cap" style="left:62px;top:318px"></div><div id="cSyr" class="cap" style="left:150px;top:318px"></div><div id="cEx" class="cap" style="left:254px;top:318px"></div><div id="cBowl" class="cap info" style="left:250px;top:396px"></div>
        <div id="cMilk" class="cap" style="left:556px;top:338px"></div><div id="cFoam" class="cap" style="left:652px;top:338px"></div><div id="cTop" class="cap" style="left:742px;top:338px"></div>`;
      setupHolds(); render();
      $('iIce').onclick = addIce; $('cIce').onclick = addIce; $('iSyr').onclick = () => { if(locked()) return; first('syr', 'Syrup pump'); pump(sy().id, 10, sy().color, 'syr', () => { GL.pumps[sy().id] = (GL.pumps[sy().id] || 0) + 1; addCost(sy().price); }); };
      $('cMilk').onclick = () => openPicker('Milk', 'Hold the carton to pour', MILKS.filter(k => k.id !== 'water'), sel().milk, k => { sel().milk = k.id; say(`${k.name}: ${k.line}.`); });
      $('cSyr').onclick = () => openPicker('Syrup', 'Tap the bottle to pump', SYRUPS, sel().syrup, k => { sel().syrup = k.id; say(`${k.name}: ${k.tag}.`); });
      $('cEx').onclick = () => openPicker('Extras#build', 'Espresso, tonic, purees and sauces', EXTRAS, sel().extra, k => { sel().extra = k.id; say(`${k.name}: ${k.tag}.`); });
      $('cFoam').onclick = () => openPicker('Foam', 'Hold the pitcher to top it', FOAMS, sel().foam, k => { sel().foam = k.id; say(`${k.name}: ${k.tag}.`); });
      $('cTop').onclick = () => openPicker('Topping', 'Hold the jar to sprinkle', TOPS, sel().top, k => { sel().top = k.id; say(`${k.name}: ${k.tag}.`); });
      steamT = setInterval(() => { if(GL.mode === 'hot' && liquidMl() > 5){ const y = geo().top; dust(400 + (Math.random()-.5)*50, y-4, 1, {sx:20, sy:2, dy:-40, dx:12, color:'rgba(235,235,235,.8)', light:'rgba(255,255,255,.9)'}); } }, 300);
      say(locked() ? 'Done. Start over to redo.' : GL.poured > 0 ? 'Keep building.' : 'Pour the matcha.');
    },
    leave(){ clearInterval(steamT); streamOff(); persist(); },
    bar(){
      return {tools:`<div class="seg ${GL.mode === 'hot' ? 'warm' : ''}" id="tSeg"><button id="tIced" class="${GL.mode === 'iced' ? 'on' : ''}">Iced</button><button id="tHotG" class="${GL.mode === 'hot' ? 'on' : ''}">Hot</button></div><button class="btn" id="tStir"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#4C86A8" stroke-width="2" stroke-linecap="round"><path d="M9 2v8M5 15a6 6 0 0 0 8 0"/><circle cx="9" cy="12" r="1.5"/></svg>Stir</button>`,
        main:{label:'Serve', enabled:GL.poured > 1 || locked()}, over:{label:'Start over', enabled:hasStuff() || pendingAll() > 0 || locked()},
        init(){
          const setM = m => { if(locked()) return; if(hasStuff()){ toast('Start over to switch'); return; } GL.mode = m; $('tSeg').classList.toggle('warm', m === 'hot'); $('tIced').classList.toggle('on', m === 'iced'); $('tHotG').classList.toggle('on', m === 'hot'); say(m === 'iced' ? 'Iced: tall glass, ice.' : 'Hot: a cozy mug.'); render(); persist(); };
          $('tIced').onclick = () => { snd.click(); setM('iced'); }; $('tHotG').onclick = () => { snd.click(); setM('hot'); }; $('tStir').onclick = () => { snd.click(); stir(); };
        }};
    },
    main(){
      if(locked()){ go(4); return; }
      if(GL.poured < 1){ toast('Pour the matcha first'); snd.err(); return; }
      showResult(evaluate(describe(GL, W, tinR)));
    },
    over(){
      if(locked()){ wasteDialog(pendingAll(), () => { G.bowl = null; G.whisk = null; G.glass = null; G.drink = null; G.cost = {bowl:0, whisk:0, glass:0}; G.stage = 1; persist(); go(1); }); return; }
      wasteDialog(glassCost(), () => { const s = share(), mode = GL.mode; G.cost.bowl = +(G.cost.bowl*(1-s)).toFixed(4); G.cost.whisk = +(G.cost.whisk*(1-s)).toFixed(4); G.cost.glass = 0; G.glass = newGlass(); G.glass.mode = mode; persist(); enterPage(3); });
    }
  };
})();
SCREENS[3] = BUILD;

/* ===== screen_serve.js : page 5, your barista tastes the drink ===== */
const SERVE = (() => {
  const REST = {x:560, y:222}, ZONE = {x:230, y:316, rx:122, ry:36};
  const A = 'fill="none" stroke="#8A6F5A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const inEll = (p, cx, cy, rx, ry) => ((p.x-cx)/rx)**2 + ((p.y-cy)/ry)**2 <= 1;
  const inZone = p => inEll(p, 230, 250, 175, 110);
  let held = null, mood = 'happy', timers = [];
  const D = () => G.drink, cust = () => G.drink.customer || (G.drink.customer = makeCustomer()), name = () => (G.drink && G.drink.customer ? G.drink.customer.name : '');
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); };

  function drinkSVG(sipped){
    const d = D(), mug = d.mode === 'hot', FLOOR = 392, f = sipped ? .65 : 1;
    const style = d.cup || cupOf(d.mode, d.real, (d.names && d.names.en) || d.name, d.foam && d.foam.w), g = CUPS[style].g, whip = !!(d.foam && d.foam.w);
    const innerX = y => { const t = (y-g.top)/(g.bot-g.top); return [g.xlT + (g.xlB-g.xlT)*t + 4, g.xrT + (g.xrB-g.xrT)*t - 4]; };
    const ml = d.layers.reduce((a, l) => a + l.ml, 0), vol = (ml + d.ice*22)*f, H = FLOOR - g.inTop, k = ml > 0 ? vol/ml : 1; let y = FLOOR, lay = '', seams = '';
    d.layers.forEach(l => { const h = l.ml*k/g.cap*H; y -= h; lay += `<rect x="300" y="${y.toFixed(1)}" width="200" height="${h.toFixed(1)}" fill="${l.color}"/>`; seams += `<path d="M300 ${y.toFixed(1)}H500" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/><path d="M300 ${(y+1.8).toFixed(1)}H500" stroke="rgba(74,59,47,.14)" stroke-width="1"/>`; });
    const top = y, y1 = g.inTop-48, a = innerX(y1), b = innerX(FLOOR); let ice = '';
    for(let i = 0; i < d.ice; i++){ const r = Math.floor(i/3), c = i%3, x = 400 + (c-1)*30 + (r%2 ? 12 : -8), cy = Math.max(FLOOR - 26*(r+1) + (c%2 ? 5 : 0), top-8); ice += iceCubeArt(x, cy, ((i*37)%17)-8); }
    const px = d.foam.d*34*(sipped ? .7 : 1), ft = top - px, [xl, xr] = innerX(clamp(ft, g.top, FLOOR));
    const sp = d.specks.map(s => `<circle cx="${(400+s.dx).toFixed(1)}" cy="${(ft + (s.r%3) - 1).toFixed(1)}" r="${s.r}" fill="${s.c}"/>`).join('');
    const outline = cupD(style), fill = outline + 'Z';
    const fpx = whip ? Math.min(px, 9) : px, fft = top - fpx, [fl, fr] = innerX(clamp(fft, g.top, FLOOR));
    const foamSvg = foamArt(fft, fl, fr, fpx, d.foam.c), whipSvg = whip && px > .5 ? whipArt(fft, fl, fr, d.foam.d*(sipped ? .7 : 1), d.foam.c) : '';
    const straw = mug ? '' : strawArt();
    return `<svg width="200" height="260" viewBox="300 150 200 260" ${A} stroke-width="2.5" style="margin-top:-30px"><defs>${DRINK_DEFS}<clipPath id="dclip"><polygon points="${a[0]},${y1} ${a[1]},${y1} ${b[1]},${FLOOR} ${b[0]},${FLOOR}"/></clipPath><clipPath id="aboveRim"><rect x="300" y="100" width="200" height="${g.top-100}"/></clipPath></defs>
      <ellipse cx="400" cy="404" rx="64" ry="7" fill="rgba(74,59,47,.16)" stroke="none"/>${cupBack(style)}<path d="${fill}" fill="url(#glassGrad)" stroke="none"/>
      <g clip-path="url(#dclip)" stroke="none">${lay}${ml > 0 ? `<rect x="300" y="${top.toFixed(1)}" width="200" height="${(FLOOR-top).toFixed(1)}" fill="url(#depthGrad)"/>${seams}<ellipse cx="400" cy="${top.toFixed(1)}" rx="${((b[1]-b[0])/2 + 8).toFixed(1)}" ry="5.5" fill="rgba(255,255,255,.3)"/><ellipse cx="392" cy="${(top+.5).toFixed(1)}" rx="${((b[1]-b[0])/5).toFixed(1)}" ry="2" fill="rgba(255,255,255,.4)"/>` : ''}${ice}${foamSvg}<g opacity=".55">${straw}</g>${sp}</g>
      <g clip-path="url(#aboveRim)">${straw}</g>
      <path d="${outline}"/><ellipse cx="400" cy="${g.top}" rx="${(g.xrT-g.xlT)/2}" ry="6" stroke-width="2"/>${CUP_HANDLE[style] ? `<path d="${CUP_HANDLE[style]}" stroke-width="8"/>` : ''}${whipSvg}${cupFront(style, whip)}${rimGarn(d.real, g, g.top, d.foam && d.foam.d)}<g stroke="none">${shineArt(d.mode, sipped ? mood : 'happy')}</g>${steamArt(d.mode)}</svg>`;
  }
  function sceneSVG(){
    const c = cust(); let ch;
    if(c.kind === 'animal') ch = animalSVG(c.type, mood);
    else { const keep = P; P = {...DEFAULT_PLAYER, ...c.look, name:''}; ch = charSVG(mood, true, false); P = keep; }
    const grain = [-200,0,200,330,470,600,800,1000].map(x => `<path d="M400 300L${x} 500"/>`).join('');
    return `<svg id="sc" width="800" height="500" viewBox="0 0 800 500" ${A} style="position:absolute;left:0;top:0"><defs><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
      <rect width="800" height="300" fill="#F3EBDD" stroke="none"/><rect x="600" y="70" width="130" height="86" rx="8" fill="#FBF6EA"/><path d="M616 96H714M616 116H690M616 136H706" stroke-width="2" opacity=".5"/>
      <rect x="560" y="170" width="170" height="10" rx="4" fill="#C9A98A"/><path d="M740 300Q724 258 746 228Q758 258 740 300ZM752 300Q772 264 764 236Q744 264 752 300Z" fill="#B9D69A"/>
      <g transform="translate(230 176) scale(1.15)"><g class="bobc mood-${mood}"><g filter="url(#wob)">${ch}</g></g></g>
      <g transform="translate(230 284)"><rect x="-46" y="-13" width="92" height="24" rx="12" fill="#FFFDF2"/><text x="0" y="4" text-anchor="middle" font-family="Itim" font-size="15" fill="#4A3B2F" stroke="none">${esc(c.name)}</text></g>
      <rect y="300" width="800" height="200" fill="#E3C9A8" stroke="none"/><g stroke="#C9A98A" stroke-width="1.5" opacity=".6">${grain}</g><path d="M0 300H800" stroke-width="3"/>
      <ellipse id="zone" cx="${ZONE.x}" cy="${ZONE.y}" rx="${ZONE.rx}" ry="${ZONE.ry}" class="zone"/></svg>`;
  }
  const setScene = () => { const old = $('sc'); if(old){ const tmp = document.createElement('div'); tmp.innerHTML = sceneSVG(); old.replaceWith(tmp.firstChild); } };
  function shopBtn(){
    setBar({tools:`<button class="btn b-pick" id="tShop" style="min-width:104px">Shop <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#8A6F5A" stroke-width="1.8" stroke-linejoin="round"><path d="M2 5h12l-1 9H3zM5.5 5V4a2.5 2.5 0 0 1 5 0v1"/></svg></button>`});
    const b = $('tShop'); if(b) b.onclick = () => { snd.click(); openShop(); };
  }
  function bubble(r){
    const d = D(), b = $('bubble');
    /* the customer's lines are looked up again in the current language */
    const lines = (STAR_LINES[r.stars] && r.mi !== undefined) ? STAR_LINES[r.stars][r.mi] : null, why = (r.cause && CAUSE_LINES[r.cause] && r.ci !== undefined) ? CAUSE_LINES[r.cause][r.ci] : null;
    r = {...r, main: lines || r.main, extra: r.cause ? (why || r.extra) : r.extra};
    b.innerHTML = `<div style="font-family:var(--head);font-size:calc(21px*var(--bs,1));line-height:1.15">"${esc(r.main)}"</div>${r.extra ? `<div style="font-size:calc(14px*var(--bs,1));opacity:.85;margin-top:2px">${esc(r.extra)}</div>` : ''}<div style="font-size:calc(20px*var(--bs,1));margin:3px 0">${starsHTML(d.stars)}</div>
      ${d.realName ? `<div style="font-size:calc(13px*var(--bs,1))"><b>${esc(d.real ? ((RECIPES.find(x => x.id === d.real) || {}).name || d.realName) : d.realName)}</b>${r.firstReal ? ' · ' + _t('new real drink!') : ''}</div>` : ''}${r.firstDrink ? `<div style="font-size:calc(13px*var(--bs,1))"><b>${_t('New recipe!')}</b></div>` : ''}<div style="font-family:var(--head);font-size:calc(16px*var(--bs,1));color:${r.bonus < 0 ? '#B5523B' : '#2F6B2F'};margin-top:2px">${r.bonus < 0 ? '\u2212' : '+'}${money(Math.abs(r.bonus))}</div>${r.spent ? `<div style="font-size:calc(12px*var(--bs,1));opacity:.8">${_t('Pay {a} \u00B7 ingredients {b}', {a:money(r.pay), b:money(r.spent)})}</div>` : ''}`;
    b.style.display = 'block'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    fitBubble(b);
  }
  function fitBubble(b){ let k = 1, n = 0; b.style.setProperty('--bs', 1); while(n++ < 16 && k > .5 && b.scrollHeight > b.clientHeight + 1){ k -= .05; b.style.setProperty('--bs', k.toFixed(2)); } }
  function doServe(){
    const d = D(); if(G.served) return;
    const key = ((d.names && d.names.en) || d.name) + '|' + d.tinId, firstDrink = !G.journal.some(j => j.key === key), firstReal = !!d.real && !G.collection.includes(d.real);
    const doneBefore = Object.entries(REAL_SETS).filter(([, ids]) => ids.every(i => G.collection.includes(i))).map(([k]) => k);
    if(firstReal) G.collection.push(d.real);
    const cost = +(G.cost.bowl + G.cost.whisk + G.cost.glass).toFixed(2);
    let bonus = bonusFor(d.stars, firstDrink, firstReal, cost); const sets = [];
    Object.entries(REAL_SETS).forEach(([k, ids]) => { if(ids.every(i => G.collection.includes(i)) && !doneBefore.includes(k)){ bonus += SET_BONUS[k]; sets.push(k); } });
    const r = reactionFor({D:{lumps:d.rx.lumps, fine:d.rx.fine, conc:d.rx.conc, avgTemp:d.rx.temp, hot:d.rx.hot}, pair:d.rx.pair, e:{bitter:d.rx.bitter, sweet:d.rx.sweet}, stars:d.stars, trad:d.rx.trad});
    if(firstDrink){ G.journal.unshift({key, name:(d.names && d.names.en) || d.name, names:d.names, tin:d.tin, mode:d.mode, stars:d.stars, real:d.realName, ...d.e, ts:Date.now()}); G.recipesMade++; }
    const spent = G.staff ? 0 : cost, net = +(bonus - spent).toFixed(2);   /* pay for the drink, minus what the ingredients cost */
    G.budget = Math.max(0, +(G.budget + net).toFixed(2)); G.cost = {bowl:0, whisk:0, glass:0}; G.staff = false; G.served = true;
    d.result = {mood:r.mood, main:r.main, extra:r.extra, stars:r.stars, cause:r.cause, mi:r.mi, ci:r.ci, bonus:net, pay:bonus, spent, firstDrink, firstReal, sets}; persist(); return d.result;
  }
  function reactFx(m){
    const fx = $('fx'); if(!fx) return;
    const HEART = '<svg width="26" height="26" viewBox="-12 -12 24 24"><path d="M0 8c-9-6-10-12-5-14 3-1 5 1 5 3 0-2 2-4 5-3 5 2 4 8-5 14z" fill="#F4A6BE" stroke="#D77B93" stroke-width="1.5"/></svg>',
      STAR = '<svg width="24" height="24" viewBox="-12 -12 24 24"><path d="M0 -10l2.8 6.6 7 .6-5.3 4.6 1.6 7-6.1-3.7-6.1 3.7 1.6-7-5.3-4.6 7-.6z" fill="#F7DE6A" stroke="#C9A227" stroke-width="1.3"/></svg>',
      DROP = '<svg width="20" height="24" viewBox="-10 -12 20 24"><path d="M0 -9q8 10 0 17q-8 -7 0 -17z" fill="#CFE8F3" stroke="#8A6F5A" stroke-width="1.5"/></svg>',
      DOTS = '<svg width="34" height="14" viewBox="0 0 34 14"><g fill="#8A6F5A"><circle cx="6" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="28" cy="7" r="3"/></g></svg>',
      SQUIG = '<svg width="24" height="30" viewBox="-12 -15 24 30"><path d="M-4 12q-6 -6 0 -12t0 -12M5 12q-6 -6 0 -12t0 -12" fill="none" stroke="#8FB86A" stroke-width="3" stroke-linecap="round"/></svg>';
    const spec = {love:[HEART, 8], happy:[STAR, 6], ok:[DOTS, 1], meh:[DROP, 2], yuck:[SQUIG, 4]}[m] || [STAR, 4];
    for(let i = 0; i < spec[1]; i++){
      const el = document.createElement('div'); el.className = 'rfx'; el.innerHTML = spec[0];
      el.style.left = (150 + Math.random()*200) + 'px'; el.style.top = (120 + Math.random()*70) + 'px'; el.style.animationDelay = (i*130) + 'ms';
      fx.appendChild(el); setTimeout(() => el.remove(), 2600 + i*130);
    }
  }
  function finishUi(res, animate){
    mood = res.mood; setScene(); $('drink').innerHTML = drinkSVG(true); $('drink').style.left = '330px'; $('drink').style.top = '250px'; $('drink').style.transform = 'scale(.62)';
    bubble(res); updateBudget(); setBar({main:{label:'Make another', enabled:true}, over:{enabled:false}, back:{enabled:false}}); shopBtn(); say(_t({love:'{name} loved it!', happy:'{name} enjoyed it!', ok:'{name} thinks it is okay.', meh:'{name} is not impressed.', yuck:'{name} made a face.'}[res.mood] || '{name} loved it!', {name:name()}));
    if(animate){ reactFx(res.mood); snd.jingle(D().stars || 3); if(res.bonus > 0) later(() => snd.coin(), 550); shakeBudget(); if(res.mood === 'love' || res.firstDrink){ snd.sparkle(); for(let i = 0; i < 4; i++) later(() => dust(120 + Math.random()*220, 110 + Math.random()*60, 6, {sx:60, sy:30, dy:-50, dx:90, color:pick(['#F4A6BE', '#F2C94C', '#B8A1E3', '#9ED08A']), light:'rgba(255,255,255,.9)'}), i*160); }
      (res.sets || []).forEach((s, i) => later(() => toast(_t('{set} set complete! Bonus', {set:_t(s[0].toUpperCase() + s.slice(1))})), 1200 + i*1400)); if(res.firstDrink) later(() => toast('New recipe in your journal!'), 800); }
  }
  return {
    name:'Serve',
    enter(r){
      timers = []; held = null; mood = 'happy';
      if(!G.drink){ r.innerHTML = `<div class="card" style="left:200px;top:180px;width:400px;text-align:center;padding:20px"><div style="font-family:var(--head);font-size:22px">No drink yet</div><div>Build a drink first.</div></div>`; say('Build a drink first.'); return; }
      if(!G.drink.customer){ G.drink.customer = makeCustomer(); persist(); }
      r.innerHTML = sceneSVG() + `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 62%,rgba(138,111,90,.2));pointer-events:none"></div>
        <div id="bubble" class="card" style="left:326px;top:44px;width:300px;height:196px;padding:8px 12px;overflow-wrap:anywhere"></div>
        <div id="drink" class="tool" role="img" aria-label="Your drink. Drag it to the customer.">${drinkSVG(false)}</div>`;
      const el = $('drink');
      el.addEventListener('pointerdown', e => { if(G.served) return; if(el.setPointerCapture) try{ el.setPointerCapture(e.pointerId); }catch(x){} const p = toStage(e); held = {dx:p.x - el.offsetLeft, dy:p.y - el.offsetTop}; el.classList.add('drag'); $('zone').classList.add('show'); snd.click(); });
      el.addEventListener('pointermove', e => { if(!held) return; const p = toStage(e); el.style.left = (p.x-held.dx) + 'px'; el.style.top = (p.y-held.dy) + 'px'; $('zone').classList.toggle('hot', inZone(p)); });
      const drop = e => { if(!held) return; const p = toStage(e); held = null; el.classList.remove('drag'); $('zone').classList.remove('show', 'hot');
        if(inZone(p)){ say(_t('{name} takes a sip...', {name:name()})); el.style.left = '120px'; el.style.top = '140px'; el.style.transform = 'scale(.62) rotate(-12deg)'; snd.sip();
          later(() => { const res = doServe(); if(res) finishUi(res, true); }, 1100); }
        else { el.style.left = REST.x + 'px'; el.style.top = REST.y + 'px'; say(_t('Drag it to {name}.', {name:name()})); } };
      el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
      if(G.served && D().result) finishUi(D().result, false); else say(_t('Drag it to {name}.', {name:name()}));
    },
    leave(){ timers.forEach(clearTimeout); timers = []; },
    bar(){ const served = G.served && G.drink && G.drink.result;
      return {tools:'', main:{label:'Make another', enabled:!!served}, over:{label:'Start over', enabled:!served && !!G.drink}, back:{enabled:!served},
        init(){ if(served) shopBtn(); }}; },
    main(){ if(!G.served) return; G.bowl = null; G.whisk = null; G.glass = null; G.drink = null; G.served = false; G.cost = {bowl:0, whisk:0, glass:0}; G.stage = 1; persist(); go(1); },
    over(){ if(G.served) return; wasteDialog(G.staff ? 0 : G.cost.bowl + G.cost.whisk + G.cost.glass, () => { G.bowl = null; G.whisk = null; G.glass = null; G.drink = null; G.served = false; G.cost = {bowl:0, whisk:0, glass:0}; G.stage = 1; persist(); go(1); }); }
  };
})();
SCREENS[4] = SERVE;


/* start the game when the page is ready */
document.addEventListener('DOMContentLoaded', boot);
