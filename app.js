"use strict";
/* Pelican Path Learning v1 — original kids learning games, ages 4-8.
   Character portraits are cropped from the hero artwork in friends/. */

/* ---------------- Data ---------------- */
const FRIENDS = [
  { id:"pelican", name:"Pelican Guide", short:"Pelican", img:"friends/pelican.jpg", role:"Your guide down the path", color:"#ffe3ec",
    subjects:["Reading","History/Social","Coding Basics"] },
  { id:"pip", name:"Pip the Red Panda", short:"Pip", img:"friends/pip.jpg", role:"Curious explorer", color:"#ffe8d6",
    subjects:["Phonics","Colors","Art"] },
  { id:"mina", name:"Mina the Meerkat", short:"Mina", img:"friends/mina.jpg", role:"Pattern spotter", color:"#fff3c4",
    subjects:["Spelling","English/Words","Shapes"] },
  { id:"barnaby", name:"Barnaby the Badger", short:"Barnaby", img:"friends/barnaby.jpg", role:"Collector & counter", color:"#e2f3d9",
    subjects:["Counting","Science","Animals/Nature"] },
  { id:"tilly", name:"Tilly the Tortoise", short:"Tilly", img:"friends/tilly.jpg", role:"Calm & steady thinker", color:"#d9f2e6",
    subjects:["Math","Feelings/Social Skills"] },
  { id:"ollie", name:"Ollie the Otter", short:"Ollie", img:"friends/ollie.jpg", role:"Music maker", color:"#d9ecff",
    subjects:["Music"] },
];
const friendById = id => FRIENDS.find(f => f.id === id);

const PATHS = [
  { id:"creek",    emoji:"💧", name:"Shallow Creek", ages:"Ages 4–5", color:"#d9f2ff",
    desc:"Letters, counting to 10, colors and first words — gentle splashing to start." },
  { id:"riverbend",emoji:"🛶", name:"Riverbend",     ages:"Age 6",     color:"#e2f7d9",
    desc:"Blending words, adding and subtracting, bigger numbers around the bend." },
  { id:"bayou",    emoji:"🌅", name:"Open Bayou",    ages:"Ages 7–8",  color:"#ffe9d6",
    desc:"Reading stories, trickier math and problem-solving out on the open water." },
];

/* game: key of a playable mini-game, or null = printable activity page */
const CATEGORIES = [
  { name:"Phonics", emoji:"🔤", host:"pip", color:"#ffe8d6", game:"letters",
    desc:"Hear the sound, tap the letter, and help Pip hop across the lily pads." },
  { name:"Reading", emoji:"📖", host:"pelican", color:"#ffe3ec", game:null,
    desc:"Short bayou story postcards Pelican delivers, read together one page at a time.",
    printTitle:"🖨️ Printable: Marsh Postcard Story",
    printText:"Read the 4-sentence postcard about Pelican's morning flight. Circle every word that starts with the letter P, then draw what Pelican saw from the sky in the big box.",
    printArt:"✉️ 🌅 🐸" },
  { name:"Spelling", emoji:"🐝", host:"mina", color:"#fff3c4", game:"spelling",
    desc:"Build little words letter by letter with Mina on the lookout." },
  { name:"English/Words", emoji:"💬", host:"mina", color:"#fff3c4", game:null,
    desc:"Rhyming words, opposites and word families with Mina's fireflies.",
    printTitle:"🖨️ Printable: Rhyme-Time Fireflies",
    printText:"Draw a line from each firefly word to the word that rhymes with it: cat–hat, frog–log, sun–run, bee–tree. Then say each pair out loud like a song.",
    printArt:"✨ 🐱 🎩 🐸 🪵" },
  { name:"Counting", emoji:"🔢", host:"barnaby", color:"#e2f3d9", game:"counting",
    desc:"Count Barnaby's acorns, shells and pebbles, then tap the right number." },
  { name:"Math", emoji:"➕", host:"tilly", color:"#d9f2e6", game:"math",
    desc:"Stepping-stone adding and taking away, slow and steady with Tilly." },
  { name:"Colors", emoji:"🎨", host:"pip", color:"#ffe8d6", game:"colors",
    desc:"Tap the color Pip names and splash the bayou with paint." },
  { name:"Shapes", emoji:"🔷", host:"mina", color:"#fff3c4", game:"shapes",
    desc:"Circles, squares, triangles and more, hiding all over the bayou." },
  { name:"Science", emoji:"🔬", host:"barnaby", color:"#e2f3d9", game:null,
    desc:"Sink or float, weather watching and simple experiments with Barnaby.",
    printTitle:"🖨️ Printable: Sink or Float Creek",
    printText:"Look at each picture — feather, pebble, acorn, wooden spoon. Guess first: circle FLOAT or SINK. Then test with a grown-up at the sink and color a star for every right guess.",
    printArt:"🪶 🪨 🌰 🥄 💧" },
  { name:"Coding Basics", emoji:"🧭", host:"pelican", color:"#ffe3ec", game:null,
    desc:"Arrow steps and repeat loops that guide Pelican around the storm clouds.",
    printTitle:"🖨️ Printable: Flight-Path Arrows",
    printText:"Pelican starts at the nest. Follow the arrows — right, right, down, right, up — and draw Pelican's path on the grid. Did Pelican reach the fish? Color the fish gold.",
    printArt:"➡️ ➡️ ⬇️ 🐟" },
  { name:"History/Social", emoji:"🏘️", host:"pelican", color:"#ffe3ec", game:null,
    desc:"Community helpers, then-and-now, and delivering mail around town with Pelican.",
    printTitle:"🖨️ Printable: Community Helper Express",
    printText:"Match each helper to their tool with a line: firefighter–hose, baker–oven, vet–stethoscope, teacher–book. Then draw one helper from your own town.",
    printArt:"🚒 🍞 🐶 📚" },
  { name:"Music", emoji:"🎵", host:"ollie", color:"#d9ecff", game:"music",
    desc:"Listen to Ollie's riverbank rhythm, then tap it back on the logs." },
  { name:"Art", emoji:"🖌️", host:"pip", color:"#ffe8d6", game:null,
    desc:"Stamps, stencils and step-by-step drawing in Pip's studio.",
    printTitle:"🖨️ Printable: Step-by-Step Sketchpad",
    printText:"Draw an alligator in 4 steps: 1) long oval body, 2) triangle snout, 3) zigzag teeth, 4) tail and feet. Color it bayou green and add lily pads.",
    printArt:"🐊 ✏️ 🪷 🎨" },
  { name:"Animals/Nature", emoji:"🦎", host:"barnaby", color:"#e2f3d9", game:"animals",
    desc:"Match bayou animals to their names and learn where they live." },
  { name:"Feelings/Social Skills", emoji:"💛", host:"tilly", color:"#d9f2e6", game:null,
    desc:"Naming feelings, calming breaths and kind choices with Tilly.",
    printTitle:"🖨️ Printable: Face-Clue Mirror",
    printText:"Look at each face — happy, sad, proud, shy. Write or say the feeling word under each one, then draw your own proud face in the mirror frame.",
    printArt:"😊 😢 🦁 🙈 🪞" },
  { name:"Tracing & Handwriting", emoji:"✏️", host:"mina", color:"#fff3c4", game:null,
    desc:"Trace letters, numbers and your own name with Mina watching every line.",
    printTitle:"🖨️ Printable: Trace the Path",
    printText:"Trace the dotted letters A a B b C c, then trace the numbers 1 2 3. Finish by tracing your name on the big line — slow and steady like Tilly.",
    printArt:"A a B b 1 2 3 ✏️" },
  { name:"Coloring Pages", emoji:"🖍️", host:"pip", color:"#ffe8d6", game:null,
    desc:"Big, bold pictures of all six friends, ready for crayons.",
    printTitle:"🖨️ Printable: Friends on the Dock",
    printText:"Color Pelican, Ollie, Pip, Barnaby, Mina and Tilly sitting on the dock at sunset. Color the water blue, the sky orange, and give every friend a different hat color.",
    printArt:"🌅 🪷 🌾" },
  { name:"Mazes & Puzzles", emoji:"🧩", host:"mina", color:"#fff3c4", game:"patterns",
    desc:"What comes next? Finish Mina's pattern path across the stepping stones." },
  { name:"Cut & Paste", emoji:"✂️", host:"barnaby", color:"#e2f3d9", game:null,
    desc:"Scissors practice and sorting games for little hands.",
    printTitle:"🖨️ Printable: Sort Barnaby's Basket",
    printText:"With a grown-up, cut out the pictures along the dotted lines. Paste the things that float in the blue basket and the things that sink in the brown basket.",
    printArt:"✂️ 🧺 🍃 🪨 🐚" },
  { name:"Time & Calendar", emoji:"🕐", host:"tilly", color:"#d9f2e6", game:null,
    desc:"Clocks, days of the week, months and seasons with Tilly.",
    printTitle:"🖨️ Printable: Tilly's Week",
    printText:"Color today's day on the calendar strip. Draw the weather you see outside, then draw the clock hands to show your lunchtime.",
    printArt:"📅 ☀️ 🌧️ 🕛" },
  { name:"Money", emoji:"🪙", host:"tilly", color:"#d9f2e6", game:null,
    desc:"Pennies, nickels and dimes at Tilly's riverbank fruit stand.",
    printTitle:"🖨️ Printable: Market Basket Coins",
    printText:"An apple costs 6 cents. Circle the coins that make 6: penny, penny, penny, penny, penny, penny — or one nickel and one penny. Color the apple red when you pay.",
    printArt:"🍎 🪙 🪙 🧺" },
  { name:"Maps & Places", emoji:"🗺️", host:"pelican", color:"#ffe3ec", game:null,
    desc:"Directions, Louisiana places and treasure maps with Pelican.",
    printTitle:"🖨️ Printable: Pelican's Treasure Map",
    printText:"Start at the big oak tree. Go right past the dock, down past the lily pads, then left to the X. Draw your path and color the treasure chest.",
    printArt:"🌳 🗺️ 🧭 ❌ 💎" },
];

/* ---------------- State ---------------- */
const $ = id => document.getElementById(id);
const store = {
  get(k, fallback){ try{ const v = localStorage.getItem("pelicanPath."+k); return v===null?fallback:JSON.parse(v); }catch(e){ return fallback; } },
  set(k, v){ try{ localStorage.setItem("pelicanPath."+k, JSON.stringify(v)); }catch(e){} }
};
let agePath = store.get("agePath", "creek");
let soundOn = store.get("soundOn", true);
let catStars = store.get("catStars", {});
let pebbleClaimed = store.get("pebbleClaimed", []);
let current = null; // active game state

/* ---------------- Sound (WebAudio beeps) ---------------- */
let audioCtx = null;
function beep(freq, dur=0.16, delay=0, type="sine"){
  if(!soundOn) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if(audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }catch(e){ /* sound is optional */ }
}
const sfx = {
  tap(){ beep(520, .09); },
  good(){ [523,659,784].forEach((f,i)=>beep(f,.18,i*.11,"triangle")); },
  great(){ [523,659,784,1047].forEach((f,i)=>beep(f,.22,i*.12,"triangle")); },
  tryAgain(){ beep(300,.18,0,"sine"); beep(260,.2,.14,"sine"); }
};
function speak(text){
  if(!soundOn || !("speechSynthesis" in window)) return;
  try{
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.92; u.pitch = 1.12;
    speechSynthesis.speak(u);
  }catch(e){ /* voice is optional */ }
}

/* ---------------- Helpers ---------------- */
const rand = n => Math.floor(Math.random()*n);
const pick = arr => arr[rand(arr.length)];
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=rand(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function sample(arr, n, exclude){
  return shuffle(arr.filter(x => x !== exclude)).slice(0, n);
}
const PRAISE = ["Great job! 🌟","You did it! 🎉","Way to go, explorer! 🛶","Super smart! 🧠✨","Hooray! 🎈","That's right! ⭐"];
const ENCOURAGE = ["Good try! Try again 💪","Almost! One more tap 🌿","You can do it! 💛","Keep going, friend! 💛"];

function showView(name){
  $("homeView").hidden = name !== "home";
  $("gameView").hidden = name !== "game";
  $("activityView").hidden = name !== "activity";
  $("pebbleView").hidden = name !== "pebble";
  window.scrollTo({top:0, behavior:"smooth"});
}
function totalStars(){ return Object.values(catStars).reduce((a,b)=>a+(b||0),0); }
function updateStarBank(){ $("totalStars").textContent = totalStars(); }
function confetti(){
  const box = document.createElement("div"); box.className = "confetti";
  const bits = ["⭐","🎉","🪷","🎈","✨","🌿"];
  for(let i=0;i<26;i++){
    const s = document.createElement("span");
    s.textContent = pick(bits);
    s.style.left = rand(100) + "vw";
    s.style.animationDelay = (Math.random()*0.7) + "s";
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(()=>box.remove(), 3400);
}


/* ---------------- Pebble Path rewards ----------------
   Every star won in any mini-game hops the kid one pebble.
   Milestones unlock sticker badges, a coloring page, a printable
   certificate and the Great Job badge. Claims persist via store. */
const PEBBLE_GOAL = 50;
const REWARDS = [
  { at:5,  id:"pip",     kind:"sticker", img:"friends/pip.jpg",     name:"Pip Sticker Badge",      desc:"Pip the Red Panda explorer sticker" },
  { at:10, id:"mina",    kind:"sticker", img:"friends/mina.jpg",    name:"Mina Sticker Badge",     desc:"Mina the Meerkat pattern sticker" },
  { at:15, id:"barnaby", kind:"sticker", img:"friends/barnaby.jpg", name:"Barnaby Sticker Badge",  desc:"Barnaby the Badger letters sticker" },
  { at:20, id:"ollie",   kind:"sticker", img:"friends/ollie.jpg",   name:"Ollie Sticker Badge",    desc:"Ollie the Otter music sticker" },
  { at:25, id:"tilly",   kind:"sticker", img:"friends/tilly.jpg",   name:"Tilly Sticker Badge",    desc:"Tilly the Tortoise steady sticker" },
  { at:30, id:"pelican", kind:"sticker", img:"friends/pelican.jpg", name:"Pelican Sticker Badge",  desc:"Pelican Guide sticker — all 6 friends!" },
  { at:35, id:"coloring",kind:"coloring", emoji:"🖍️", name:"Coloring Page Unlock", desc:"A printable Pelican Path coloring page" },
  { at:40, id:"certificate", kind:"certificate", emoji:"🏅", name:"Printable Certificate", desc:"Your official Pelican Path certificate" },
  { at:50, id:"greatjob", kind:"badge", emoji:"🏆", name:"Great Job Badge", desc:"You crossed the whole Pebble Path!" },
];
function pebbleStep(){ return Math.min(totalStars(), PEBBLE_GOAL); }
function nextReward(){ return REWARDS.find(r => totalStars() < r.at) || null; }
function renderPebbleBanner(){
  const el = $("pebbleBanner"); if(!el) return;
  const step = pebbleStep(), next = nextReward();
  const mini = Array.from({length:10},(_,i)=>{
    const filled = step >= (i+1)*(PEBBLE_GOAL/10);
    return `<span class="mini-pebble${filled?" filled":""}">${filled?"⭐":"🪨"}</span>`;
  }).join("");
  el.innerHTML = `
    <span class="pebble-banner-top"><span class="pebble-banner-title">🪨 Hop the Pebble Path!</span>
    <span class="pebble-banner-stars">⭐ ${totalStars()} stars</span></span>
    <span class="mini-track" aria-hidden="true">${mini}</span>
    <span class="pebble-banner-sub">${next
      ? `You are on pebble ${step} of ${PEBBLE_GOAL}. Win ${next.at-totalStars()} more star${next.at-totalStars()===1?"":"s"} for: ${next.name}! 🎁`
      : `🏆 You crossed the whole Pebble Path — Great Job! Tap to see your rewards.`}</span>
    <span class="pebble-banner-cta">Tap to see my rewards ➡️</span>`;
}
function openPebblePath(){ sfx.tap(); renderPebblePath(); showView("pebble"); }
function renderPebblePath(){
  const stars = totalStars(), step = pebbleStep(), next = nextReward();
  $("pebbleProgress").textContent = next
    ? `⭐ ${stars} stars — you are on pebble ${step} of ${PEBBLE_GOAL}. Next reward: ${next.name} at ${next.at} stars (${next.at-stars} to go)!`
    : `⭐ ${stars} stars — 🏆 you crossed all ${PEBBLE_GOAL} pebbles. Great Job!`;
  const rewardAt = {}; REWARDS.forEach(r => rewardAt[r.at] = r);
  let html = `<div class="pebble-start">🏁 Start</div>`;
  for(let i=1;i<=PEBBLE_GOAL;i++){
    const r = rewardAt[i];
    const done = i <= step, here = i === Math.max(step,1) && step>0;
    const wave = [0,34,52,34,0,-34,-52,-34][(i-1)%8];
    html += `<div class="pebble-row" style="transform:translateX(${wave}px)">
      <span class="pebble${done?" done":""}${r?" milestone":""}${here?" here":""}" title="Pebble ${i}${r?": "+r.name:""}">
        ${here ? "🐸" : r ? (done?"🎁":"🔒") : done ? "⭐" : i}
      </span>${r?`<span class="pebble-label">${r.at}⭐ ${r.name}</span>`:""}</div>`;
  }
  html += `<div class="pebble-start">🏆 Finish — Great Job Badge!</div>`;
  $("pebbleTrack").innerHTML = html;
  $("rewardGrid").innerHTML = REWARDS.map(r => {
    const unlocked = stars >= r.at, claimed = pebbleClaimed.includes(r.id);
    const art = r.img ? `<img class="reward-img${unlocked?"":" locked"}" src="${r.img}" alt="${r.name}">`
                      : `<span class="reward-emoji${unlocked?"":" locked"}">${unlocked?r.emoji:"🔒"}</span>`;
    let btn;
    if(!unlocked) btn = `<button class="big-btn secondary reward-btn" disabled>🔒 Win ${r.at-stars} more ⭐</button>`;
    else if(r.kind==="coloring") btn = `<button class="big-btn reward-btn" data-print="coloring">🖨️ Print coloring page</button>`;
    else if(r.kind==="certificate") btn = `<button class="big-btn reward-btn" data-print="certificate">🖨️ Print my certificate</button>`;
    else if(claimed) btn = `<button class="big-btn secondary reward-btn" disabled>✅ Claimed!</button>`;
    else btn = `<button class="big-btn reward-btn" data-claim="${r.id}">🎉 Claim reward!</button>`;
    return `<article class="reward-card${unlocked?" unlocked":""}">${art}
      <h4>${r.name}</h4><p>${r.desc}</p><p class="reward-at">⭐ ${r.at} stars</p>${btn}</article>`;
  }).join("");
  document.querySelectorAll("[data-claim]").forEach(b => b.addEventListener("click", () => {
    if(!pebbleClaimed.includes(b.dataset.claim)){
      pebbleClaimed.push(b.dataset.claim); store.set("pebbleClaimed", pebbleClaimed);
    }
    sfx.great(); confetti(); renderPebblePath(); renderPebbleBanner();
  }));
  document.querySelectorAll("[data-print]").forEach(b => b.addEventListener("click", () => printReward(b.dataset.print)));
}
function printReward(kind){
  const stars = totalStars();
  if(!pebbleClaimed.includes(kind)){ pebbleClaimed.push(kind); store.set("pebbleClaimed", pebbleClaimed); }
  $("printArea").innerHTML = kind === "certificate" ? `
    <div class="printable certificate">
      <p class="cert-kicker">🌿 Pelican Path Learning 🌿</p>
      <h2>🏅 Certificate of Great Learning 🏅</h2>
      <p>This certificate is proudly presented to</p>
      <p class="cert-name">___________________________</p>
      <p>for hopping the Pebble Path and earning <strong>${stars} stars</strong> ⭐<br>
      in phonics, counting, colors, shapes, math, spelling, patterns, music and animals!</p>
      <p class="cert-friends">🦩 🐼 🦡 🦦 🐢</p>
      <p>Created by Albert Q. Lightfoot · © 2026 Pelican Path Learning</p>
    </div>` : `
    <div class="printable coloring-page">
      <h2>🖍️ Pelican Path Coloring Page</h2>
      <p>Color Pelican and the friends on the Pebble Path!</p>
      <svg viewBox="0 0 600 420" class="coloring-svg" role="img" aria-label="Coloring outline of a pelican, sun, rainbow and pebble path">
        <circle cx="520" cy="70" r="42" fill="none" stroke="#000" stroke-width="4"/>
        <path d="M60 150 A240 240 0 0 1 540 150" fill="none" stroke="#000" stroke-width="4"/>
        <path d="M100 150 A200 200 0 0 1 500 150" fill="none" stroke="#000" stroke-width="4"/>
        <ellipse cx="300" cy="250" rx="95" ry="62" fill="none" stroke="#000" stroke-width="5"/>
        <circle cx="385" cy="195" r="34" fill="none" stroke="#000" stroke-width="5"/>
        <polygon points="415,195 505,215 412,222" fill="none" stroke="#000" stroke-width="5"/>
        <circle cx="395" cy="188" r="5" fill="#000"/>
        <path d="M235 235 Q300 195 360 240 Q300 285 235 235" fill="none" stroke="#000" stroke-width="4"/>
        <path d="M275 312 L265 355 M325 312 L335 355" stroke="#000" stroke-width="5"/>
        <ellipse cx="120" cy="380" rx="55" ry="18" fill="none" stroke="#000" stroke-width="4"/>
        <ellipse cx="250" cy="392" rx="55" ry="18" fill="none" stroke="#000" stroke-width="4"/>
        <ellipse cx="380" cy="380" rx="55" ry="18" fill="none" stroke="#000" stroke-width="4"/>
        <ellipse cx="500" cy="392" rx="55" ry="18" fill="none" stroke="#000" stroke-width="4"/>
        <text x="300" y="40" text-anchor="middle" font-size="30" font-weight="bold">A B C   1 2 3</text>
      </svg>
      <p>⭐ I earned this on the Pebble Path! ⭐ · Pelican Path Learning · Created by Albert Q. Lightfoot</p>
    </div>`;
  $("printArea").hidden = false;
  sfx.great();
  setTimeout(()=>window.print(), 150);
}

/* ---------------- Home rendering ---------------- */
function renderHome(){
  $("heroFriends").innerHTML = FRIENDS.map(f =>
    `<div class="hero-friend"><img class="face" src="${f.img}" alt="${f.name}" style="border-color:${f.color}"><small>${f.short}</small></div>`
  ).join("");

  $("friendsGrid").innerHTML = FRIENDS.map(f => `
    <button class="friend-card" data-friend="${f.id}" style="background:${f.color}" aria-label="${f.name} teaches ${f.subjects.join(", ")}">
      <img class="face" src="${f.img}" alt="${f.name}">
      <h3>${f.name}</h3>
      <p class="role">${f.role}</p>
      <span class="subjects">${f.subjects.map(s=>`<span>${s}</span>`).join("")}</span>
    </button>`).join("");

  $("pathGrid").innerHTML = PATHS.map(p => `
    <button class="path-card ${p.id===agePath?"selected":""}" data-path="${p.id}" style="background:${p.color}"
      aria-pressed="${p.id===agePath}">
      <span class="path-emoji">${p.emoji}</span>
      <h3>${p.name}</h3>
      <p class="ages">${p.ages}</p>
      <p>${p.desc}</p>
    </button>`).join("");

  $("catsGrid").innerHTML = CATEGORIES.map((c,i) => {
    const stars = catStars[c.name] || 0;
    return `
    <button class="cat-card" data-cat="${i}" data-host="${c.host}" style="background:${c.color}"
      aria-label="${c.name} with ${friendById(c.host).name}${c.game ? ", play now" : ", printable activity"}">
      ${stars ? `<span class="cat-stars">⭐ ${stars}</span>` : ""}
      <span class="cat-emoji">${c.emoji}</span>
      <h3>${c.name}</h3>
      <span class="cat-host"><img class="host-thumb" src="${friendById(c.host).img}" alt=""> with ${friendById(c.host).short}</span>
      <span class="cat-tag"><span class="pill ${c.game?"pill-play":"pill-print"}">${c.game?"▶ Play now":"🖨️ Print & play"}</span></span>
    </button>`;
  }).join("");

  document.querySelectorAll("[data-friend]").forEach(btn =>
    btn.addEventListener("click", () => highlightFriend(btn.dataset.friend)));
  document.querySelectorAll("[data-path]").forEach(btn =>
    btn.addEventListener("click", () => {
      agePath = btn.dataset.path; store.set("agePath", agePath); sfx.tap(); renderHome();
    }));
  document.querySelectorAll("[data-cat]").forEach(btn =>
    btn.addEventListener("click", () => openCategory(CATEGORIES[Number(btn.dataset.cat)])));

  renderPebbleBanner();
  updateStarBank();
}
function highlightFriend(id){
  sfx.tap();
  document.querySelectorAll(".cat-card").forEach(card => {
    const match = card.dataset.host === id;
    card.style.outline = match ? "5px solid var(--ink)" : "";
    card.style.opacity = match ? "1" : ".55";
  });
  $("catsTitle").scrollIntoView({behavior:"smooth"});
  setTimeout(()=>document.querySelectorAll(".cat-card").forEach(c=>{c.style.outline="";c.style.opacity="";}), 2600);
}

/* ---------------- Category open ---------------- */
function openCategory(cat){
  sfx.tap();
  if(cat.game) startGame(cat);
  else showActivity(cat);
}
function showActivity(cat){
  const host = friendById(cat.host);
  $("activityCard").innerHTML = `
    <span class="coming-soon">🖨️ From the Pelican Path learning book — game coming soon!</span>
    <div class="act-emoji">${cat.emoji}</div>
    <h2>${cat.name}</h2>
    <p class="act-host"><img class="host-thumb" src="${host.img}" alt=""> with ${host.name}</p>
    <p class="act-desc">${cat.desc}</p>
    <div class="print-sheet">
      <h3>${cat.printTitle}</h3>
      <p>${cat.printText}</p>
      <p class="print-art">${cat.printArt}</p>
    </div>
    <p class="act-desc">Grown-ups: this page shows the printable activity for this subject. The tap-and-play game is on its way down the path! 🛶</p>`;
  showView("activity");
}

/* ---------------- Game framework ---------------- */
const ROUNDS = 5;
function startGame(cat){
  current = { cat, round:1, stars:0, locked:false, replay:null, cleanup:null };
  $("gameEmoji").textContent = cat.emoji;
  $("gameTitle").textContent = cat.name;
  $("gameHost").innerHTML = `<img class="host-thumb" src="${friendById(cat.host).img}" alt=""> with ${friendById(cat.host).name} · ${PATHS.find(p=>p.id===agePath).name}`;
  showView("game");
  nextQuestion();
}
function setPrompt(text, sayIt=true){
  $("prompt").textContent = text;
  if(sayIt) speak(text.replace(/[^\p{L}\p{N} ,.!?'-]/gu,""));
}
function setFeedback(text, isTry=false){
  const el = $("feedback");
  el.textContent = text;
  el.classList.toggle("try", isTry);
}
function updateGameHud(){
  $("gameStars").textContent = current.stars;
  $("gameRound").textContent = `Round ${Math.min(current.round,ROUNDS)} of ${ROUNDS}`;
  $("progressBar").style.width = ((current.round-1)/ROUNDS*100) + "%";
}
function nextQuestion(){
  if(current.cleanup){ current.cleanup(); current.cleanup = null; }
  current.locked = false;
  current.replay = null;
  $("nextBtn").hidden = true;
  $("replayBtn").hidden = true;
  setFeedback("");
  $("stage").innerHTML = "";
  updateGameHud();
  GAMES[current.cat.game]();
  if(current.replay) $("replayBtn").hidden = false;
}
function answerCorrect(btn){
  if(current.locked) return;
  current.locked = true;
  current.stars++;
  if(btn) btn.classList.add("correct");
  document.querySelectorAll(".choice,.pad").forEach(b => b.disabled = true);
  setFeedback(pick(PRAISE));
  sfx.good();
  updateGameHud();
  $("progressBar").style.width = (current.round/ROUNDS*100) + "%";
  const next = $("nextBtn");
  next.textContent = current.round >= ROUNDS ? "🏆 Finish!" : "Next ➡️";
  next.hidden = false;
  next.focus({preventScroll:true});
}
function answerWrong(btn){
  if(current.locked) return;
  if(btn){ btn.classList.add("wrong"); btn.disabled = true; }
  setFeedback(pick(ENCOURAGE), true);
  sfx.tryAgain();
}
function finishGame(){
  if(current.cleanup){ current.cleanup(); current.cleanup = null; }
  const cat = current.cat, earned = current.stars;
  catStars[cat.name] = (catStars[cat.name]||0) + earned;
  store.set("catStars", catStars);
  updateStarBank();
  sfx.great(); confetti();
  setPrompt("You finished the path! 🏆", false);
  speak("You finished! Great job!");
  setFeedback(`You earned ${earned} star${earned===1?"":"s"} in ${cat.name}! ⭐ You hopped ${earned} pebble${earned===1?"":"s"} on the Pebble Path — now on pebble ${pebbleStep()} of ${PEBBLE_GOAL}! 🪨`);
  $("progressBar").style.width = "100%";
  $("gameRound").textContent = "All done!";
  $("replayBtn").hidden = true;
  $("nextBtn").hidden = true;
  $("stage").innerHTML = `
    <div class="word-picture"><img class="finish-friend" src="${friendById(cat.host).img}" alt="${friendById(cat.host).name}">🏆</div>
    <p class="prompt" style="margin:0">${"⭐".repeat(Math.max(earned,1))}</p>
    <div class="game-actions">
      <button class="big-btn" id="againBtn">🔁 Play again</button>
      <button class="big-btn secondary" id="doneBtn">🎒 More subjects</button>
      <button class="big-btn" id="pebbleBtn">🪨 See my Pebble Path rewards</button>
    </div>`;
  $("againBtn").addEventListener("click", ()=>startGame(cat));
  $("doneBtn").addEventListener("click", goHome);
  $("pebbleBtn").addEventListener("click", openPebblePath);
}
function goHome(){
  if(current && current.cleanup) current.cleanup();
  current = null;
  if("speechSynthesis" in window) speechSynthesis.cancel();
  renderHome();
  showView("home");
}
/* Build a row of answer buttons. options: [{label, html, correct, cls, aria}] */
function renderChoices(options, onPick){
  const wrap = document.createElement("div");
  wrap.className = "choices";
  shuffle(options).forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "choice" + (opt.cls ? " "+opt.cls : "");
    btn.innerHTML = opt.html !== undefined ? opt.html : opt.label;
    btn.setAttribute("aria-label", opt.aria || String(opt.label));
    if(opt.style) btn.style.cssText = opt.style;
    btn.addEventListener("click", () => {
      if(current.locked || btn.disabled) return;
      if(onPick) onPick(opt, btn);
      else if(opt.correct) answerCorrect(btn);
      else answerWrong(btn);
    });
    wrap.appendChild(btn);
  });
  $("stage").appendChild(wrap);
  return wrap;
}
const level = () => agePath === "creek" ? 0 : agePath === "riverbend" ? 1 : 2;

/* ---------------- The mini-games ---------------- */
const LETTER_WORDS = {A:"🍎 Apple",B:"🐝 Bee",C:"🐱 Cat",D:"🐶 Dog",E:"🥚 Egg",F:"🐸 Frog",G:"🍇 Grapes",
  H:"🎩 Hat",I:"🍦 Ice cream",J:"🧃 Juice",K:"🪁 Kite",L:"🦁 Lion",M:"🌙 Moon",N:"👃 Nose",O:"🍊 Orange",
  P:"Pelican",Q:"👑 Queen",R:"🌈 Rainbow",S:"☀️ Sun",T:"🌳 Tree",U:"☂️ Umbrella",V:"🎻 Violin",
  W:"🐳 Whale",X:"🎄 Xmas tree",Y:"🪀 Yo-yo",Z:"🦓 Zebra"};

const GAMES = {
  /* 1. Letters / Phonics — tap the matching letter */
  letters(){
    const letters = Object.keys(LETTER_WORDS);
    const target = pick(letters);
    const nChoices = level() === 0 ? 3 : 4;
    const lower = level() === 2 && Math.random() < .5;
    const show = l => lower ? l.toLowerCase() : l;
    setPrompt(`Tap the letter ${target}! ${LETTER_WORDS[target].split(" ")[0]} ${target} is for ${LETTER_WORDS[target].split(" ").slice(1).join(" ")}`);
    current.replay = () => speak(`Tap the letter ${target}. ${target} is for ${LETTER_WORDS[target].split(" ").slice(1).join(" ")}`);
    renderChoices([
      { label: show(target), correct:true, aria:`Letter ${target}` },
      ...sample(letters, nChoices-1, target).map(l => ({ label: show(l), correct:false, aria:`Letter ${l}` }))
    ]);
  },

  /* 2. Counting — count the objects, tap the number */
  counting(){
    const max = [10, 15, 20][level()];
    const n = 1 + rand(max);
    const thing = pick(["🌰","🐚","🪷","🍓","🐸","⭐","🍎","🦋"]);
    setPrompt(`Count the ${thing}! How many do you see?`);
    const box = document.createElement("div");
    box.className = "count-objects";
    box.textContent = thing.repeat(n);
    box.setAttribute("aria-label", `${n} objects to count`);
    $("stage").appendChild(box);
    const wrongs = new Set();
    while(wrongs.size < 2){
      const w = Math.max(1, n + pick([-2,-1,1,2,3]));
      if(w !== n) wrongs.add(w);
    }
    renderChoices([
      { label:n, correct:true, cls:"small", aria:`Number ${n}` },
      ...[...wrongs].map(w => ({ label:w, correct:false, cls:"small", aria:`Number ${w}` }))
    ]);
  },

  /* 3. Colors — tap the named color */
  colors(){
    const COLORS = [
      ["red","#ef4444"],["blue","#3b82f6"],["yellow","#facc15"],["green","#22c55e"],
      ["orange","#fb923c"],["purple","#a855f7"],["pink","#ec4899"],["brown","#92400e"]
    ];
    const [name, hex] = pick(COLORS);
    setPrompt(`Tap the color ${name}! 🎨`);
    const others = sample(COLORS, level()===0 ? 2 : 3, COLORS.find(c=>c[0]===name));
    renderChoices([
      { label:name, correct:true, aria:`${name} color`, html:"●", style:`color:${hex};font-size:84px;background:#fff` },
      ...others.map(([n,h]) => ({ label:n, correct:false, aria:`${n} color`, html:"●", style:`color:${h};font-size:84px;background:#fff` }))
    ]);
  },

  /* 4. Shapes — tap the named shape (inline SVG) */
  shapes(){
    const SHAPES = [
      ["circle", `<svg class="shape-svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#ef4444"/></svg>`],
      ["square", `<svg class="shape-svg" viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" rx="8" fill="#3b82f6"/></svg>`],
      ["triangle", `<svg class="shape-svg" viewBox="0 0 100 100"><polygon points="50,10 92,88 8,88" fill="#22c55e"/></svg>`],
      ["star", `<svg class="shape-svg" viewBox="0 0 100 100"><polygon points="50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38" fill="#f5a623"/></svg>`],
      ["heart", `<svg class="shape-svg" viewBox="0 0 100 100"><path d="M50 88 C20 62 8 44 8 29 C8 15 19 6 31 6 C41 6 48 12 50 19 C52 12 59 6 69 6 C81 6 92 15 92 29 C92 44 80 62 50 88Z" fill="#ec4899"/></svg>`],
      ["diamond", `<svg class="shape-svg" viewBox="0 0 100 100"><polygon points="50,6 88,50 50,94 12,50" fill="#a855f7"/></svg>`],
      ["rectangle", `<svg class="shape-svg" viewBox="0 0 100 100"><rect x="6" y="26" width="88" height="48" rx="8" fill="#19b8a6"/></svg>`],
      ["oval", `<svg class="shape-svg" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="44" ry="30" fill="#fb923c"/></svg>`],
    ];
    const target = pick(SHAPES);
    setPrompt(`Tap the ${target[0]}! 🔷`);
    renderChoices([
      { label:target[0], correct:true, html:target[1], aria:target[0] },
      ...sample(SHAPES, level()===0 ? 2 : 3, target).map(([n,svg]) => ({ label:n, correct:false, html:svg, aria:n }))
    ]);
  },

  /* 5. Math — addition / subtraction, tap the answer */
  math(){
    const lv = level();
    const max = [5, 10, 20][lv];
    const subtract = lv > 0 && Math.random() < .45;
    let a = 1 + rand(max), b = 1 + rand(max), answer, sign;
    if(subtract){ if(b > a) [a,b] = [b,a]; answer = a - b; sign = "−"; }
    else { answer = a + b; sign = "+"; }
    setPrompt(`What is ${a} ${sign} ${b}?`);
    const line = document.createElement("div");
    line.innerHTML = `<div class="math-line">${a} ${sign} ${b} = ?</div>` +
      (lv === 0 ? `<div class="math-dots">${"🫧".repeat(a)} &nbsp;${sign}&nbsp; ${"🫧".repeat(b)}</div>` : "");
    $("stage").appendChild(line);
    const wrongs = new Set();
    while(wrongs.size < 2){
      const w = Math.max(0, answer + pick([-2,-1,1,2,3]));
      if(w !== answer) wrongs.add(w);
    }
    renderChoices([
      { label:answer, correct:true, cls:"small", aria:`Answer ${answer}` },
      ...[...wrongs].map(w => ({ label:w, correct:false, cls:"small", aria:`Answer ${w}` }))
    ]);
  },

  /* 6. Spelling — build the 3-letter word from tiles */
  spelling(){
    const WORDS = [["🐱","CAT"],["🐶","DOG"],["☀️","SUN"],["🐝","BEE"],["🥚","EGG"],["🐷","PIG"],
      ["🦊","FOX"],["🚌","BUS"],["🎩","HAT"],["🐜","ANT"],["🦉","OWL"],["🍓","JAM"],["🐮","COW"],["🦇","BAT"]];
    const [pic, word] = pick(WORDS);
    setPrompt(`Spell the word! ${pic}`);
    speak("Spell the word. Tap the letters in order.");
    const picEl = document.createElement("div");
    picEl.className = "word-picture"; picEl.textContent = pic;
    $("stage").appendChild(picEl);
    const slots = document.createElement("div");
    slots.className = "word-slots";
    const slotEls = [...word].map(() => {
      const s = document.createElement("div"); s.className = "word-slot"; s.textContent = "·";
      slots.appendChild(s); return s;
    });
    $("stage").appendChild(slots);
    let pos = 0;
    const distractors = level() === 0 ? [] : sample("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), 2, null)
      .filter(l => !word.includes(l)).slice(0,2);
    renderChoices(
      shuffle([...word, ...distractors]).map(l => ({ label:l, cls:"small", aria:`Letter ${l}` })),
      (opt, btn) => {
        if(opt.label === word[pos]){
          slotEls[pos].textContent = opt.label;
          slotEls[pos].classList.add("filled");
          btn.disabled = true; btn.classList.add("correct");
          beep(440 + pos*140, .15, 0, "triangle");
          pos++;
          if(pos === word.length){
            setFeedback(`${word}! ${pick(PRAISE)}`);
            speak(word.split("").join(". ") + ". " + word + "!");
            setTimeout(()=>answerCorrect(null), 650);
          }
        } else {
          answerWrong(btn);
          setTimeout(()=>{ btn.disabled = false; btn.classList.remove("wrong"); }, 700);
        }
      }
    );
  },

  /* 7. Patterns — what comes next? (Mazes & Puzzles) */
  patterns(){
    const SETS = [["🍎","🍌"],["⭐","🌙"],["🐸","🪷"],["🔴","🔵"],["🍓","🍇"],["🐸","🪷"]];
    const [x, y] = pick(SETS);
    const kind = level() === 0 ? "AB" : pick(["AB","AAB","ABC"]);
    let seq, answer;
    if(kind === "AB"){ seq = [x,y,x,y,x]; answer = y; }
    else if(kind === "AAB"){ seq = [x,x,y,x,x]; answer = y; }
    else { const z = pick(["🌼","🐝","🍊","💜"].filter(e=>e!==x&&e!==y)); seq = [x,y,z,x,y]; answer = z;
      var third = z; }
    setPrompt("What comes next in the pattern? 🧩");
    const line = document.createElement("div");
    line.className = "pattern-line";
    line.textContent = seq.join(" ") + " ❓";
    $("stage").appendChild(line);
    const opts = [...new Set([answer, x, y, typeof third !== "undefined" ? third : "🌼"])];
    renderChoices(opts.map(e => ({ label:e, correct:e===answer, aria:`Pattern piece ${e}` })));
  },

  /* 8. Music rhythm — listen, then tap it back */
  music(){
    const PADS = [
      { emoji:"🥁", color:"#ff7b6b", freq:262, name:"drum" },
      { emoji:"🪕", color:"#f5a623", freq:330, name:"banjo" },
      { emoji:"🎺", color:"#19b8a6", freq:392, name:"horn" },
      { emoji:"🔔", color:"#b565d8", freq:523, name:"bell" },
    ];
    const len = [3,4,5][level()] + (current.round > 3 ? 1 : 0);
    const sequence = Array.from({length:len}, () => rand(PADS.length));
    let inputPos = 0, listening = true, timers = [];
    setPrompt("Listen to Ollie's rhythm… 🎵", false);
    speak("Listen to the rhythm, then tap it back.");
    const grid = document.createElement("div");
    grid.className = "pads";
    const padEls = PADS.map((pad, i) => {
      const btn = document.createElement("button");
      btn.className = "pad"; btn.textContent = pad.emoji;
      btn.style.background = pad.color;
      btn.setAttribute("aria-label", pad.name + " pad");
      btn.disabled = true;
      btn.addEventListener("click", () => {
        if(listening || current.locked) return;
        flash(i);
        if(i === sequence[inputPos]){
          inputPos++;
          if(inputPos === sequence.length){
            setFeedback("You played Ollie's rhythm! 🎶");
            setTimeout(()=>answerCorrect(null), 450);
          } else {
            setFeedback(`Yes! ${inputPos} of ${sequence.length} 🎵`);
          }
        } else {
          inputPos = 0;
          setFeedback("Oops — listen again, then tap it back 💛", true);
          sfx.tryAgain();
          timers.push(setTimeout(playSequence, 900));
        }
      });
      grid.appendChild(btn);
      return btn;
    });
    $("stage").appendChild(grid);
    function flash(i){
      padEls[i].classList.add("lit");
      beep(PADS[i].freq, .28, 0, "triangle");
      timers.push(setTimeout(()=>padEls[i].classList.remove("lit"), 340));
    }
    function playSequence(){
      if(!current || current.locked) return;
      listening = true; inputPos = 0;
      padEls.forEach(b => b.disabled = true);
      setPrompt("Listen to Ollie's rhythm… 🎵", false);
      sequence.forEach((padIdx, i) => {
        timers.push(setTimeout(()=>flash(padIdx), 550 + i*620));
      });
      timers.push(setTimeout(()=>{
        listening = false;
        padEls.forEach(b => b.disabled = false);
        setPrompt("Now tap it back! 🎵", false);
        speak("Now tap it back!");
      }, 550 + sequence.length*620 + 250));
    }
    current.replay = playSequence;
    current.cleanup = () => timers.forEach(clearTimeout);
    timers.push(setTimeout(playSequence, 500));
  },

  /* 9. Animals — tap the named animal */
  animals(){
    const portrait = id => `<img class="choice-friend" src="friends/${id}.jpg" alt="">`;
    const ANIMALS = [[portrait("pelican"),"pelican"],["🐊","alligator"],["🐸","frog"],["🦉","owl"],[portrait("tilly"),"tortoise"],
      [portrait("ollie"),"otter"],[portrait("barnaby"),"badger"],[portrait("pip"),"red panda"],[portrait("mina"),"meerkat"],["🦊","fox"],["🐰","rabbit"],["🦝","raccoon"],["🐿️","squirrel"]];
    const target = pick(ANIMALS);
    setPrompt(`Tap the ${target[1]}! 🌿`);
    renderChoices([
      { html:target[0], label:target[1], correct:true, aria:target[1] },
      ...sample(ANIMALS, level()===0 ? 2 : 3, target).map(([e,n]) => ({ html:e, label:n, correct:false, aria:n }))
    ]);
  },
};

/* ---------------- Wire up ---------------- */
$("brandHome").addEventListener("click", goHome);
$("pebbleBanner").addEventListener("click", openPebblePath);
document.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", goHome));
$("nextBtn").addEventListener("click", () => {
  sfx.tap();
  if(current.round >= ROUNDS) finishGame();
  else { current.round++; nextQuestion(); }
});
$("replayBtn").addEventListener("click", () => { if(current && current.replay) current.replay(); });
function renderSoundBtn(){
  $("soundToggle").textContent = soundOn ? "🔊" : "🔇";
  $("soundToggle").setAttribute("aria-pressed", String(soundOn));
}
$("soundToggle").addEventListener("click", () => {
  soundOn = !soundOn; store.set("soundOn", soundOn); renderSoundBtn();
  if(!soundOn && "speechSynthesis" in window) speechSynthesis.cancel();
  else sfx.tap();
});
renderSoundBtn();
renderHome();
