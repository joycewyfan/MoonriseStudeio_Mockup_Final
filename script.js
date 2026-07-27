const screens={
 title:{label:'Title Screen',img:'assets/title.png',hotspots:[
  {x:49,y:72,label:'START JOURNEY',action:'character',pulse:true},
  {x:87,y:11,label:'⚙ Settings',action:'settings'}]},
 character:{label:'Character Creation',img:'assets/concept.png',hotspots:[
  {x:36,y:12,label:'Female',action:'female'}, {x:57,y:12,label:'Male',action:'male'},
  {x:77,y:18,label:'Hairstyles',action:'hair'}, {x:77,y:29,label:'Outfits',action:'outfit'},
  {x:79,y:40,label:'Accessories',action:'accessory'}, {x:87,y:92,label:'BEGIN JOURNEY',action:'story',pulse:true}]},
 gameplay:{label:'Gameplay Phase',img:'assets/gameplay.png',hotspots:[
  {x:67,y:18,label:'1 Explore',action:'explore',pulse:true}, {x:18,y:40,label:'2 Battle & Purify',action:'battle'},
  {x:47,y:50,label:'3 Gather',action:'gather'}, {x:76,y:50,label:'4 Recruit',action:'recruit'},
  {x:18,y:77,label:'5 Rebuild',action:'village'}, {x:66,y:79,label:'6 Strengthen Lantern',action:'lantern'}]},
 creatures:{label:'Corrupted Creatures',img:'assets/creatures.png',hotspots:[
  {x:18,y:28,label:'Hollow Wolf',action:'wolf'}, {x:49,y:28,label:'Shadow Crane',action:'crane'},
  {x:82,y:28,label:'Bamboo Beast',action:'bambooBeast',pulse:true}, {x:19,y:69,label:'Stone Lion',action:'lion'},
  {x:55,y:69,label:'Cursed Dragon',action:'dragon'}]},
 village:{label:'Village Restoration',img:'assets/village.png',hotspots:[
  {x:25,y:15,label:'Abandoned',action:'stage0'}, {x:37,y:15,label:'Restoring',action:'stage1'},
  {x:51,y:15,label:'Growing',action:'stage2'}, {x:66,y:15,label:'Prosperous',action:'stage3',pulse:true},
  {x:28,y:57,label:'Place Cherry Tree',action:'decorate'}, {x:81,y:56,label:'Village Store',action:'shop'},
  {x:92,y:19,label:'Heart Lantern',action:'lantern'}]},
 regions:{label:'Seven Regions',img:'assets/regions.png',hotspots:[
  {x:17,y:28,label:'Bamboo Forest',action:'region1'}, {x:49,y:28,label:'Jade Mountains',action:'region2'},
  {x:82,y:28,label:'Lotus Lakes',action:'region3'}, {x:14,y:64,label:'Ancient Temples',action:'region4'},
  {x:36,y:64,label:'Snowy Peaks',action:'region5'}, {x:62,y:64,label:'Lantern River',action:'region6'},
  {x:86,y:64,label:'Celestial Palace',action:'region7'}]},
 map:{label:'Realm Map',img:'assets/map.png',hotspots:[
  {x:27,y:24,label:'Bamboo Forest',action:'region1',pulse:true}, {x:50,y:15,label:'Jade Mountains',action:'region2'},
  {x:76,y:19,label:'Lotus Lakes',action:'region3'}, {x:18,y:45,label:'Ancient Temples',action:'region4'},
  {x:78,y:46,label:'Snowy Peaks',action:'region5'}, {x:29,y:72,label:'Lantern River',action:'region6'},
  {x:64,y:72,label:'Celestial Palace',action:'region7'}, {x:49,y:52,label:'Hearthvale',action:'village'}]}
};

let current='title';
let history=[];
let state={gender:'Female',hair:1,outfit:1,accessory:'Lantern',bamboo:3,stone:2,essence:1,enemyHP:100,lantern:1,unlocked:1,villageStage:0};
const art=document.querySelector('#art'),hotspots=document.querySelector('#hotspots'),effects=document.querySelector('#effects'),hud=document.querySelector('#hud');
const label=document.querySelector('#screenLabel'),backBtn=document.querySelector('#backBtn');
const modal=document.querySelector('#modal'),modalTitle=document.querySelector('#modalTitle'),modalBody=document.querySelector('#modalBody'),modalActions=document.querySelector('#modalActions');

function showScreen(name,push=true){
 if(!screens[name])return;
 if(push&&current!==name)history.push(current);
 current=name; const s=screens[name]; art.src=s.img; art.alt=`${s.label} concept artwork`; label.textContent=s.label;
 hotspots.innerHTML=''; hud.innerHTML='';
 s.hotspots.forEach(h=>{const b=document.createElement('button');b.className='hotspot'+(h.pulse?' pulse':'');b.textContent=h.label;b.style.left=h.x+'%';b.style.top=h.y+'%';b.addEventListener('click',()=>act(h.action,b));hotspots.appendChild(b)});
 document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.screen===name));
 if(name==='creatures')renderCombatHUD();
 sparkle(50,50,10);
}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;effects.appendChild(t);setTimeout(()=>t.remove(),2800)}
function sparkle(x,y,n=18){for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark';s.style.left=x+'%';s.style.top=y+'%';s.style.setProperty('--dx',`${(Math.random()-.5)*180}px`);s.style.setProperty('--dy',`${(Math.random()-.5)*180}px`);effects.appendChild(s);setTimeout(()=>s.remove(),1300)}}
function openModal(title,html,actions=[]){modalTitle.textContent=title;modalBody.innerHTML=html;modalActions.innerHTML='';actions.forEach(a=>{const b=document.createElement('button');b.textContent=a.label;b.addEventListener('click',()=>a.fn());modalActions.appendChild(b)});modal.showModal()}
function closeModal(){modal.close()}
function renderCombatHUD(){hud.innerHTML=`<div class="hud-panel"><strong>Corruption</strong><div class="bar"><span style="width:${state.enemyHP}%"></span></div><div style="margin-top:.35rem">Spirit Essence: ${state.essence}</div></div>`}
function attack(amount,name){state.enemyHP=Math.max(0,state.enemyHP-amount);renderCombatHUD();sparkle(50,45,25);toast(`${name} dealt ${amount} damage`);if(state.enemyHP<=25)toast('The creature is weak enough to purify!')}
function act(action,el){
 const xy=el?{x:parseFloat(el.style.left),y:parseFloat(el.style.top)}:{x:50,y:50}; sparkle(xy.x,xy.y,16);
 const nav={character:'character',story:'gameplay',explore:'gameplay',village:'village'};
 if(nav[action]){showScreen(nav[action]);return}
 if(action==='settings')openModal('Settings','<p>This pitch prototype supports mouse, keyboard, and touch. Use the bottom navigation to jump between showcase screens.</p>');
 else if(action==='female'||action==='male'){state.gender=action==='female'?'Female':'Male';toast(`${state.gender} Lantern Keeper selected`)}
 else if(action==='hair'){state.hair=state.hair%4+1;toast(`Hairstyle ${state.hair} selected`)}
 else if(action==='outfit'){state.outfit=state.outfit%4+1;toast(`Outfit ${state.outfit} selected`)}
 else if(action==='accessory'){const opts=['Lantern','Fox Mask','Travel Hat','Spirit Gourd'];state.accessory=opts[(opts.indexOf(state.accessory)+1)%opts.length];toast(`${state.accessory} equipped`)}
 else if(action==='gather'){state.bamboo+=3;state.stone+=2;state.essence+=1;openModal('Items Obtained',`<div class="loot"><span>🎋 Bamboo ×3</span><span>💎 Spirit Stone ×2</span><span>🔥 Spirit Essence ×1</span></div><p>Resources are now available for village restoration.</p>`,[{label:'Rebuild Village',fn:()=>{closeModal();showScreen('village')}}])}
 else if(action==='battle'||['wolf','crane','bambooBeast','lion','dragon'].includes(action)){
   state.enemyHP=100;showScreen('creatures');openModal('Corrupted Creature Encounter','<p>Choose an action. Once corruption is low enough, use the Heart Lantern to purify the creature.</p>',[
    {label:'Attack',fn:()=>attack(24,'Attack')},{label:'Lantern Strike',fn:()=>attack(38,'Lantern Strike')},{label:'Purify',fn:()=>{if(state.enemyHP<=30){state.enemyHP=0;state.essence+=2;closeModal();sparkle(50,45,60);toast('Guardian purified! +2 Spirit Essence');setTimeout(()=>act('recruit'),900)}else toast('Corruption is still too strong')}}])
 }
 else if(action==='recruit')openModal('New Guardian: Moon Rabbit Alchemist','<p>★★★★★</p><p><strong>Element:</strong> Water<br><strong>Role:</strong> Healer / Support<br><strong>Ability:</strong> Moonlit Remedy</p><p>Moon Rabbit heals allies and increases crop growth in your village.</p>',[{label:'Recruit Guardian',fn:()=>{closeModal();toast('Moon Rabbit joined Hearthvale!')}}]);
 else if(action==='lantern'){state.lantern=Math.min(7,state.lantern+1);state.unlocked=Math.min(7,state.unlocked+1);openModal('Heart Lantern Strengthened',`<p>Lantern Level <strong>${state.lantern}</strong></p><p>The Hollow Mist retreats and a new region becomes available.</p>`,[{label:'View Realm Map',fn:()=>{closeModal();showScreen('map')}}])}
 else if(action.startsWith('stage')){state.villageStage=+action.at(-1);toast(['Village abandoned','Repairs begun','Village growing','Village prosperous!'][state.villageStage]);if(state.villageStage===3)sparkle(65,20,60)}
 else if(action==='decorate')openModal('Build & Customize','<p>Drag-and-drop is represented here through a clickable placement interaction.</p><div class="choice-grid"><button>Cherry Tree</button><button>Lantern Stand</button><button>Lotus Pond</button><button>Bamboo Screen</button></div>',[{label:'Place Item',fn:()=>{closeModal();sparkle(28,57,40);toast('Decoration placed! Village happiness +5')}}]);
 else if(action==='shop')openModal('Village Store','<div class="loot"><span>🌸 Cherry Tree — 120</span><span>🏮 Lantern Gate — 200</span><span>🏯 Jade Pavilion — 250</span></div><p>More items unlock as the village is restored.</p>');
 else if(action.startsWith('region')){const n=+action.replace('region','');if(n<=state.unlocked){toast(`Region ${n} selected`);if(n===1)showScreen('gameplay')}else openModal('Region Locked',`<p>Strengthen the Heart Lantern to unlock Region ${n}.</p>`,[{label:'Strengthen Lantern',fn:()=>{closeModal();act('lantern')}}])}
}

document.querySelectorAll('.bottom-nav button').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen)));
backBtn.addEventListener('click',()=>{if(history.length)showScreen(history.pop(),false)});
document.querySelector('#helpBtn').addEventListener('click',()=>openModal('How to Play','<ul><li>Tap or click the glowing labels placed over the artwork.</li><li>Use the bottom navigation to jump between sections during the presentation.</li><li>The combat, resources, guardian reveal, village restoration, and region unlocking are interactive.</li></ul>'));
document.querySelector('#closeModal').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.open)closeModal();if(e.key==='ArrowLeft'&&!modal.open&&history.length)showScreen(history.pop(),false)});
showScreen('title',false);
