/* PlayTV Hub — minimal & clean · catalogue + search/filter/favourites (no dependencies, works offline) */
// p: "free" = truly 100% free · "tier" = free tier/freemium with limits
const TOOLS = [
 // ---------- BROWSER GAMES ----------
 {n:"Poki",u:"https://poki.com",c:"Browser Games",t:"Online",p:"free",i:"🧩",o:0,d:"Thousands of free online games — puzzles, racing, shooters and io games. No download, no account. Just click and play.",tags:["online games","puzzle","arcade"],plat:"Web browser",best:"Quick free browser games"},
 {n:"CrazyGames",u:"https://www.crazygames.com",c:"Browser Games",t:"Online",p:"free",i:"🔥",o:0,d:"Free browser games in every category, plus multiplayer io games. New titles added daily.",tags:["online games","multiplayer","io games"],plat:"Web browser",best:"Free browser gaming hub"},
 {n:"Internet Archive — MS-DOS Games",u:"https://archive.org/details/softwarelibrary_msdos_games",c:"Browser Games",t:"Online",p:"free",i:"💾",o:0,d:"Thousands of classic DOS games playable right in your browser — Prince of Persia, Doom, Oregon Trail and more. No install, no account.",tags:["DOS","retro","emulator"],plat:"Web browser",best:"Classic PC games in a browser"},
 {n:"RetroGames.cc",u:"https://retrogames.cc",c:"Browser Games",t:"Online",p:"free",i:"🎮",o:0,d:"Browser emulators for NES, SNES, Genesis, Game Boy, Atari and more. Save states and fullscreen — play retro console games free.",tags:["emulator","NES","SNES","retro"],plat:"Web browser",best:"Retro console games in-browser"},
 {n:"ClassicReload",u:"https://classicreload.com",c:"Browser Games",t:"Online",p:"free",i:"🕹️",o:0,d:"Hundreds of classic DOS and early Windows games emulated in the browser. Search by title and play instantly.",tags:["retro","DOS","emulator"],plat:"Web browser",best:"Old-school PC games free"},
 {n:"Itch.io (free games)",u:"https://itch.io/games/free",c:"Browser Games",t:"Online",p:"free",i:"🎨",o:0,d:"Indie game wonderland with thousands of free browser games and downloads, plus pay-what-you-want options.",tags:["indie","browser games","free"],plat:"Web browser",best:"Indie and experimental free games"},

 // ---------- LIVE TV ----------
 {n:"Pluto TV",u:"https://pluto.tv",c:"Live TV",t:"Online",p:"free",i:"📺",o:0,d:"Free live TV channels plus on-demand movies and shows. Ad-supported, no account required to watch.",tags:["live TV","movies","free streaming"],plat:"Web · iOS · Android · TV",best:"Free live television channels"},
 {n:"Tubi",u:"https://tubitv.com",c:"Live TV",t:"Online",p:"free",i:"🎬",o:0,d:"Thousands of free movies and TV shows plus live channels. Ad-supported, owned by Fox.",tags:["movies","live TV","free streaming"],plat:"Web · iOS · Android · TV",best:"Free movies & live TV"},
 {n:"Xumo Play",u:"https://xumo.com",c:"Live TV",t:"Online",p:"free",i:"📡",o:0,d:"Free live TV channels and on-demand movies. Hundreds of channels including news, sports and entertainment.",tags:["live TV","news","sports"],plat:"Web · iOS · Android · TV",best:"Free live channel lineup"},
 {n:"Freevee",u:"https://www.amazon.com/freevee",c:"Live TV",t:"Online",p:"free",i:"🅰️",o:0,d:"Amazon's free ad-supported streaming service: movies, TV shows and original content. No Prime needed.",tags:["movies","TV","free streaming"],plat:"Web · iOS · Android · TV",best:"Free Amazon-backed streaming"},
 {n:"Crackle",u:"https://www.crackle.com",c:"Live TV",t:"Online",p:"free",i:"💥",o:0,d:"Sony's free streaming service: movies, original series and live TV. Ad-supported, no subscription.",tags:["movies","Sony","free streaming"],plat:"Web · iOS · Android · TV",best:"Sony movies and series free"},
 {n:"Redbox Free Live TV",u:"https://www.redbox.com/free-live-tv",c:"Live TV",t:"Online",p:"free",i:"📦",o:0,d:"Free ad-supported live TV channels and on-demand movies. No account needed to watch.",tags:["live TV","movies"],plat:"Web · iOS · Android · TV",best:"Free live TV from Redbox"},

 // ---------- MOVIES & MUSIC ----------
 {n:"Internet Archive (movies & audio)",u:"https://archive.org/details/movies",c:"Movies & Music",t:"Online",p:"free",i:"📼",o:0,d:"Free public-domain movies, classic TV, live music concerts and old-time radio. Thousands of titles, no account needed.",tags:["public domain","movies","live music"],plat:"Web browser",best:"Free classic movies & audio"},
 {n:"Kanopy",u:"https://www.kanopy.com",c:"Movies & Music",t:"Online",p:"free",i:"🎞️",o:0,d:"Free high-quality movies and documentaries with a public library or university card. No ads.",tags:["movies","library","documentaries"],plat:"Web · iOS · Android · TV",best:"Free cinema with a library card"},
 {n:"Hoopla",u:"https://www.hoopladigital.com",c:"Movies & Music",t:"Online",p:"free",i:"📱",o:0,d:"Free movies, music, ebooks and audiobooks with a library card. Borrow instantly, no waiting lists.",tags:["movies","music","ebooks","library"],plat:"Web · iOS · Android",best:"Free digital library with card"},
 {n:"Plex Free",u:"https://plex.tv",c:"Movies & Music",t:"Online",p:"free",i:"▶️",o:0,d:"Free ad-supported movies, TV shows and live channels, plus your own personal media server.",tags:["movies","live TV","media server"],plat:"Web · iOS · Android · TV",best:"Free movies plus personal media"},
 {n:"SoundCloud Free",u:"https://soundcloud.com",c:"Movies & Music",t:"Online",p:"free",i:"☁️",o:0,d:"Independent music, DJ mixes and podcasts from creators worldwide. Free to listen.",tags:["music","indie","podcasts"],plat:"Web · iOS · Android",best:"Indie music and DJ mixes"},
 {n:"Spotify Free",u:"https://open.spotify.com",c:"Movies & Music",t:"Online",p:"tier",i:"🎵",o:0,d:"Music streaming with millions of songs and podcasts. Free tier has ads and shuffle-only on mobile.",tags:["music","podcasts","streaming"],plat:"Web · iOS · Android · Desktop",best:"Free music streaming"},
];

const $ = s => document.querySelector(s);
const grid = $("#grid"), empty = $("#empty");
const state = { cat:"All", type:"all", q:"", favOnly:false, sort:"featured" };
const favs = new Set(JSON.parse(localStorage.getItem("pt-favs") || "[]"));
const saveFavs = () => localStorage.setItem("pt-favs", JSON.stringify([...favs]));

const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const matchesType = t => state.type === "all" ? true : state.type === "100% Free" ? t.p === "free" : true;

function filtered(){
  const q = state.q.trim().toLowerCase();
  let list = TOOLS.filter(t =>
    (state.cat === "All" || t.c === state.cat) && matchesType(t) &&
    (!state.favOnly || favs.has(t.n)) &&
    (!q || [t.n,t.d,t.c,t.best, ...(t.tags||[])].join(" ").toLowerCase().includes(q)));
  if (state.sort === "az") list.sort((a,b)=>a.n.localeCompare(b.n));
  if (state.sort === "free") list.sort((a,b)=>(b.p==="free"?1:0)-(a.p==="free"?1:0));
  return list;
}

function cardHTML(t){
  const fav = favs.has(t.n);
  return `<article class="card" data-name="${esc(t.n)}" tabindex="0" role="button" aria-label="Details for ${esc(t.n)}">
    <div class="card-top"><div class="icon" aria-hidden="true">${t.i}</div>
      <div><div class="cat">${esc(t.c)}</div><h3>${esc(t.n)}</h3></div>
      <button class="fav ${fav?"on":""}" data-fav="${esc(t.n)}" type="button" aria-label="${fav?"Remove":"Save"} ${esc(t.n)} ${fav?"from":"to"} favourites" aria-pressed="${fav}">${fav?"★":"☆"}</button></div>
    <p>${esc(t.d)}</p>
    <div class="tags">${(t.tags||[]).slice(0,4).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
    <div class="badges"><span class="badge ${t.p==="free"?"b-free":"b-tier"}">${t.p==="free"?"🆓 100% Free":"Free tier"}</span>
      <span class="badge b-type">${esc(t.t)}</span></div>
    <div class="card-actions"><a class="btn primary visit" href="${t.u}" target="_blank" rel="noopener noreferrer">Open ↗</a></div>
  </article>`;
}

function render(){
  const list = filtered();
  grid.innerHTML = list.map(cardHTML).join("");
  empty.classList.toggle("hidden", list.length > 0);
  $("#resultCount").textContent = `Showing ${list.length} of ${TOOLS.length}` +
    (state.q ? ` for “${state.q}”` : "") + (favs.size ? ` · ⭐ ${favs.size} saved` : "");
}
function renderCats(){
  const cats = ["All", ...new Set(TOOLS.map(t=>t.c))];
  $("#categoryBar").innerHTML = cats.map(c=>{
    const n = c==="All" ? TOOLS.length : TOOLS.filter(t=>t.c===c).length;
    return `<button class="pill ${state.cat===c?"active":""}" data-cat="${esc(c)}" type="button" role="tab" aria-selected="${state.cat===c}">${esc(c)}<span class="n">${n}</span></button>`;
  }).join("");
}
function renderStats(){
  const games = TOOLS.filter(t=>t.c==="Browser Games").length;
  const tv = TOOLS.filter(t=>t.c==="Live TV").length;
  const mm = TOOLS.filter(t=>t.c==="Movies & Music").length;
  $("#stats").innerHTML = `<span class="stat">🎮 <span>${games}</span> games</span><span class="stat">📺 <span>${tv}</span> live TV</span><span class="stat">📼 <span>${mm}</span> movies &amp; music</span><span class="stat">🆓 <span>${TOOLS.filter(t=>t.p==="free").length}</span> truly 100% free</span>`;
}
function toggleFav(name){
  favs.has(name) ? favs.delete(name) : favs.add(name);
  saveFavs(); render();
}

// Modal
const modal = $("#detailModal");
function openTool(name){
  const t = TOOLS.find(x=>x.n===name); if(!t) return;
  const fav = favs.has(t.n);
  $("#modalBody").innerHTML = `<div class="modal-head"><div class="icon" style="font-size:2rem;width:64px;height:64px">${t.i}</div>
    <div><div class="cat">${esc(t.c)}</div><h2 id="modalTitle">${esc(t.n)}</h2></div></div>
    <p>${esc(t.d)}</p>
    <dl class="kv"><dt>Price</dt><dd>${t.p==="free"?"🆓 100% free":"Free tier — paid extras exist"}</dd>
    <dt>Type</dt><dd>${esc(t.t)}</dd><dt>Platform</dt><dd>${esc(t.plat)}</dd>
    <dt>Best for</dt><dd>${esc(t.best)}</dd><dt>Tags</dt><dd>${esc((t.tags||[]).join(", "))}</dd></dl>
    <div style="display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn primary" href="${t.u}" target="_blank" rel="noopener noreferrer">Open official site ↗</a>
    <button class="btn" type="button" id="modalFav">${fav?"★ Saved":"☆ Save to favourites"}</button></div>`;
  $("#modalFav").onclick = () => { toggleFav(t.n); openTool(t.n); };
  modal.showModal();
}

// Events
document.addEventListener("click", e => {
  const fav = e.target.closest("[data-fav]");
  if (fav){ e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
  const pill = e.target.closest("[data-cat]");
  if (pill){ state.cat = pill.dataset.cat; renderCats(); render(); return; }
  const chip = e.target.closest("[data-type]");
  if (chip){ state.type = chip.dataset.type; document.querySelectorAll("[data-type]").forEach(c=>c.classList.toggle("active", c===chip)); render(); return; }
  const quick = e.target.closest("[data-quick],[data-nav]");
  if (quick){ state.cat = quick.dataset.quick || quick.dataset.nav; renderCats(); render(); }
  if (e.target.closest(".card") && !e.target.closest("a")){
    openTool(e.target.closest(".card").dataset.name);
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && document.activeElement?.classList.contains("card")){
    openTool(document.activeElement.dataset.name);
  }
});
$("#heroSearch").addEventListener("input", e => { state.q = e.target.value; render(); });
$("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
$("#favToggle").addEventListener("click", e => {
  state.favOnly = !state.favOnly; e.currentTarget.setAttribute("aria-pressed", state.favOnly); render();
});
$("#clearBtn").addEventListener("click", () => {
  Object.assign(state,{cat:"All",type:"all",q:"",favOnly:false});
  $("#heroSearch").value=""; $("#favToggle").setAttribute("aria-pressed","false");
  document.querySelectorAll("[data-type]").forEach(c=>c.classList.toggle("active", c.dataset.type==="all"));
  renderCats(); render();
});
$("#surpriseBtn").addEventListener("click", () => { const pool = filtered(); if (pool.length) openTool(pool[Math.floor(Math.random()*pool.length)].n); });
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
$("#themeBtn").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("pt-theme", light ? "light" : "dark");
  $("#themeBtn").textContent = light ? "🌙 Theme" : "☀️ Theme";
});
if (localStorage.getItem("pt-theme") === "light"){ document.body.classList.add("light"); $("#themeBtn").textContent = "🌙 Theme"; }

renderStats(); renderCats(); render();
