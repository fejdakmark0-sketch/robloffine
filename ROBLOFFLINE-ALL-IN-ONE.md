# Robloffline — combined source snapshot

Branch: `feature/v2.7.0-roblox-home`

This is a single text file containing the current text sources from the repository. It is a reference snapshot, not a standalone runnable Android project. The Android project is in the build ZIP and binary model/map assets are not embedded here.



---

## FILE: integration/roblox-home/home.js

```javascript
/* Robloffline v2.7.0 — mobile home UI; local/offline demo content only */
(() => {
 'use strict';
 if (window.__rbHomeV270) return; window.__rbHomeV270=true;
 const old=document.getElementById('rbHome'); if(old) old.remove();
 const root=document.createElement('div'); root.id='rbHome';
 const games=[
  ['PHANTOM\nFORCES','Phantom Forces…','90% · 3','🎯'],
  ['EPIC\nMINIGAMES','🎄 Epic Minigames…','85% · 18','🎉'],
  ['PRISON\nLIFE V5','Prison Life V5','85% · 18','🚨'],
  ['FLING\nTHINGS','Fling Things…','92% · 12','🌀']
 ];
 const rec=[['EVADE','Evade · Holiday…','🎄'],['TIMEBOMB','[BACK!] Timebomb','💣'],['RAGDOLL','Ragdoll Engine','🧍'],['OBBY','Obby Adventure','🏁']];
 const gameCards=arr=>arr.map(g=>'<div class="rb-game"><div class="rb-art">'+g[0].replace(/\n/g,'<br>')+'</div><div class="rb-game-title">'+g[1]+'</div><div class="rb-meta">♟ '+g[2]+'</div></div>').join('');
 root.innerHTML=`
 <header class="rb-top"><div class="rb-brand">Home</div><button class="rb-icon" data-action="search" aria-label="Поиск">⌕</button><button class="rb-icon" data-action="avatar" aria-label="Аватар">🔨</button><button class="rb-icon rb-notice" data-action="notice" aria-label="Уведомления">♟<span class="rb-count">35</span></button></header>
 <main class="rb-scroll">
  <input class="rb-search" id="rbSearch" placeholder="Поиск игр и друзей" style="display:none">
  <div class="rb-user"><div class="rb-userpic">🙂</div><span>moon</span></div>
  <section class="rb-section"><div class="rb-section-title">Friends (30) <span class="rb-arrow">→</span></div><div class="rb-rail">
   <div class="rb-friend"><div class="rb-friendpic rb-add">♙</div><div class="rb-friendname">Add Friends</div></div>
   <div class="rb-friend"><div class="rb-friendpic">🧑🏻‍🚀</div><div class="rb-friendname">LionPlayPG</div></div>
   <div class="rb-friend"><div class="rb-friendpic">🧑🏻</div><div class="rb-friendname">W1P9N</div></div>
   <div class="rb-friend"><div class="rb-friendpic">👩🏻</div><div class="rb-friendname">Luna</div></div>
   <div class="rb-friend"><div class="rb-friendpic">🧑🏽</div><div class="rb-friendname">Player_04</div></div>
  </div></section>
  <section class="rb-section"><div class="rb-section-title">Staff Picks <span class="rb-arrow">→</span></div><div class="rb-rail">${gameCards(games)}</div></section>
  <section class="rb-section"><div class="rb-section-title">Recommended For You <span class="rb-arrow">→</span></div><div class="rb-rail">${gameCards(rec.map(g=>[g[0],g[1],'Offline',g[2]]))}</div></section>
  <section class="rb-section"><div class="rb-section-title">Continue Playing <span class="rb-arrow">→</span></div><div class="rb-rail">${gameCards([['YOUR WORLD','My Offline World','Local','🌎'],['TOWER','Tower of Hell','Local','🗼'],['BROOKHAVEN','Brookhaven RP','Import map','🏘️']])}</div></section>
 </main>
 <nav class="rb-bottom"><button class="rb-tab active" data-action="home">◆</button><button class="rb-tab" data-action="games">▷</button><button class="rb-tab" data-action="avatar"><span class="rb-me">🙂</span></button><button class="rb-tab" data-action="chat">▤</button><button class="rb-tab" data-action="more">•••</button></nav>
 <section class="rb-modal" id="rbModal"><button data-action="close" style="float:right">Закрыть</button><div id="rbModalBody"></div></section>`;
 document.body.appendChild(root);
 const modal=root.querySelector('#rbModal'), body=root.querySelector('#rbModalBody'), search=root.querySelector('#rbSearch');
 function show(title,html){body.innerHTML='<h2>'+title+'</h2>'+html;modal.style.display='block'}
 function launch(){root.style.display='none';}
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]'); if(!b)return;
  const a=b.dataset.action;
  if(a==='close'){modal.style.display='none';return}
  if(a==='search'){search.style.display=search.style.display==='none'?'block':'none';if(search.style.display==='block')search.focus();return}
  if(a==='avatar'){show('Аватар R6','<p>Выбрана голова Chiseled Head.</p><div class="rb-heads"><div class="rb-head-choice"><div class="rb-head-shape"></div><small>Chiseled Head ✓</small></div></div><p>Редактор аватара подключается к игровому персонажу отдельным этапом.</p>');return}
  if(a==='notice'){show('Уведомления','<p>Ты играешь офлайн. Новых сетевых уведомлений нет.</p>');return}
  if(a==='chat'){show('Чат','<p>Локальный чат появится в следующем этапе. Онлайн-переписка отключена.</p>');return}
  if(a==='more'){show('Ещё','<p>Настройки · Библиотека · Импорт плейса</p>');return}
  if(a==='games'){show('Игры','<p>Локальная библиотека миров</p><button data-action="play">Открыть мой мир</button>');return}
  if(a==='play'){modal.style.display='none';launch();return}
  if(a==='home'){modal.style.display='none';root.querySelector('.rb-scroll').scrollTop=0;return}
 });
 search.addEventListener('input',()=>{const q=search.value.toLowerCase();root.querySelectorAll('.rb-game').forEach(el=>el.style.display=el.textContent.toLowerCase().includes(q)?'':'none')});
 root.querySelectorAll('.rb-tab').forEach(t=>t.addEventListener('click',()=>{root.querySelectorAll('.rb-tab').forEach(x=>x.classList.remove('active'));t.classList.add('active')}));
})();

```


---

## FILE: integration/roblox-home/home.css

```css
/* Robloffline v2.7.0 — mobile Roblox-inspired home screen */
#rbHome{position:fixed;inset:0;z-index:50000;background:#232426;color:#f7f7f8;font-family:Arial,system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden}
#rbHome *{box-sizing:border-box}
#rbHome .rb-top{height:76px;flex:none;display:flex;align-items:center;gap:14px;padding:0 22px;background:#232426}
#rbHome .rb-brand{font-size:34px;font-weight:800;letter-spacing:-1.2px;margin-right:auto}
#rbHome .rb-icon{border:0;background:transparent;color:#fff;font-size:29px;padding:6px;min-width:40px}
#rbHome .rb-notice{position:relative}
#rbHome .rb-count{position:absolute;top:-2px;right:-3px;background:#fff;color:#222;border-radius:20px;font-size:11px;padding:2px 5px;font-weight:700}
#rbHome .rb-scroll{overflow-y:auto;overscroll-behavior:contain;flex:1;padding:18px 0 28px;scrollbar-width:none}
#rbHome .rb-scroll::-webkit-scrollbar{display:none}
#rbHome .rb-user{display:flex;align-items:center;gap:13px;padding:12px 22px 28px;font-size:20px}
#rbHome .rb-userpic{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#777,#292b30);font-size:26px}
#rbHome .rb-section{margin:0 0 30px}
#rbHome .rb-section-title{font-size:22px;padding:0 22px 16px;font-weight:400}
#rbHome .rb-arrow{font-size:25px;margin-left:7px}
#rbHome .rb-rail{display:flex;gap:13px;overflow-x:auto;padding:0 22px 5px;scroll-snap-type:x mandatory;scrollbar-width:none}
#rbHome .rb-rail::-webkit-scrollbar{display:none}
#rbHome .rb-friend{width:122px;flex:0 0 122px;text-align:center;scroll-snap-align:start}
#rbHome .rb-friendpic{width:122px;height:122px;border-radius:50%;display:grid;place-items:center;background:#2c2e32;font-size:45px;overflow:hidden}
#rbHome .rb-add{background:#696b6e;border:4px solid #d8dadd;font-size:48px}
#rbHome .rb-friendname{font-size:14px;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rbHome .rb-game{width:158px;flex:0 0 158px;scroll-snap-align:start}
#rbHome .rb-art{height:158px;border-radius:12px;display:grid;place-items:center;overflow:hidden;font-size:48px;font-weight:900;text-align:center;line-height:1.05;padding:10px;background:linear-gradient(135deg,#3a5d82,#1b2532)}
#rbHome .rb-game:nth-child(2) .rb-art{background:linear-gradient(135deg,#e9a82e,#b43d28)}
#rbHome .rb-game:nth-child(3) .rb-art{background:linear-gradient(135deg,#20252d,#772b37)}
#rbHome .rb-game:nth-child(4) .rb-art{background:linear-gradient(135deg,#4a9bb4,#334e7b)}
#rbHome .rb-game-title{font-size:16px;line-height:1.25;margin-top:8px;min-height:40px}
#rbHome .rb-meta{font-size:13px;color:#b9bbbf;margin-top:8px}
#rbHome .rb-bottom{height:68px;flex:none;background:#202123;border-top:1px solid #383a3d;display:flex;justify-content:space-around;align-items:center;padding-bottom:env(safe-area-inset-bottom)}
#rbHome .rb-tab{border:0;background:none;color:#eee;font-size:27px;width:20%;height:100%;display:grid;place-items:center}
#rbHome .rb-tab.active{color:#fff}
#rbHome .rb-tab .rb-me{width:42px;height:42px;border-radius:50%;background:linear-gradient(145deg,#d9d9d9,#555);display:grid;place-items:center;font-size:22px}
#rbHome .rb-modal{position:absolute;inset:8% 6%;z-index:3;background:#292b2f;border:1px solid #555;border-radius:16px;padding:18px;display:none;overflow:auto;box-shadow:0 15px 50px #000b}
#rbHome .rb-modal h2{margin:0 0 14px}
#rbHome .rb-modal button{background:#3b3e44;color:#fff;border:1px solid #60636a;border-radius:9px;padding:10px 14px;margin:5px}
#rbHome .rb-heads{display:flex;gap:14px}
#rbHome .rb-head-choice{width:110px;height:120px;background:#383a3f;border-radius:12px;display:grid;place-items:center}
#rbHome .rb-head-shape{width:58px;height:64px;background:linear-gradient(110deg,#d1d1d1,#777);clip-path:polygon(10% 0,90% 0,100% 12%,100% 88%,88% 100%,12% 100%,0 88%,0 12%);position:relative}
#rbHome .rb-head-shape:after{content:"";position:absolute;left:14px;top:23px;width:7px;height:7px;border-radius:50%;background:#171717;box-shadow:22px 0 #171717}
#rbHome .rb-search{margin:0 22px 20px;width:calc(100% - 44px);padding:12px 15px;border-radius:10px;border:1px solid #555;background:#303236;color:#fff;font-size:16px}
@media(min-width:700px){#rbHome .rb-scroll{max-width:900px;width:100%;margin:auto}#rbHome .rb-top{padding:0 max(22px,calc((100vw - 900px)/2))}#rbHome .rb-section-title{font-size:24px}}

/* Robloffline v2.8.0: responsive mobile layout refinements */
#rbHome{--rb-accent:#e8963a;--rb-pad:clamp(16px,5vw,24px);--rb-card:clamp(100px,27vw,158px)}
#rbHome .rb-top{height:calc(68px + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);gap:8px}
#rbHome .rb-brand{font-size:clamp(27px,8vw,34px);min-width:0;white-space:nowrap}
#rbHome .rb-icon{width:44px;height:44px;padding:0;display:grid;place-items:center;font-size:25px}
#rbHome .rb-count{background:var(--rb-accent);color:#17181a}
#rbHome .rb-scroll{padding-top:8px}
#rbHome .rb-user{padding:8px var(--rb-pad) 24px}
#rbHome .rb-userpic{border:2px solid var(--rb-accent)}
#rbHome .rb-section{margin-bottom:26px}
#rbHome .rb-section-title{padding:0 var(--rb-pad) 12px;font-size:20px;font-weight:700}
#rbHome .rb-arrow{color:var(--rb-accent)}
#rbHome .rb-rail{gap:12px;padding:0 var(--rb-pad) 4px;scroll-padding-inline:var(--rb-pad)}
#rbHome .rb-friend{width:clamp(78px,23vw,112px);flex-basis:clamp(78px,23vw,112px)}
#rbHome .rb-friendpic{width:100%;height:auto;aspect-ratio:1}
#rbHome .rb-add{border-width:2px;border-color:var(--rb-accent);background:#35373b}
#rbHome .rb-friendname{font-size:13px}
#rbHome .rb-game{width:var(--rb-card);flex-basis:var(--rb-card);min-width:0}
#rbHome .rb-art{height:auto;aspect-ratio:1;font-size:clamp(24px,8vw,40px)}
#rbHome .rb-game-title{font-size:14px;line-height:1.3;min-height:2.6em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#rbHome .rb-meta{font-size:12px;margin-top:5px}
#rbHome .rb-bottom{height:calc(64px + env(safe-area-inset-bottom,0px))}
#rbHome .rb-tab{font-size:25px;padding:0}
#rbHome .rb-tab.active{color:var(--rb-accent)}
#rbHome .rb-tab .rb-me{width:40px;height:40px}
#rbHome .rb-tab.active .rb-me{outline:2px solid var(--rb-accent)}

/* Robloffline v2.8.1: purple accent and mobile refinements */
#rbHome{--rb-accent:#9147FF;--rb-pad:clamp(16px,5vw,24px);--rb-card:clamp(100px,27vw,158px)}
#rbHome .rb-top{height:calc(68px + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);gap:8px}
#rbHome .rb-brand{font-size:clamp(27px,8vw,34px);min-width:0;white-space:nowrap}
#rbHome .rb-icon{width:44px;height:44px;padding:0;display:grid;place-items:center;font-size:25px}
#rbHome .rb-count{background:var(--rb-accent);color:#fff}
#rbHome .rb-scroll{padding-top:8px}
#rbHome .rb-user{padding:8px var(--rb-pad) 24px}
#rbHome .rb-userpic{border:2px solid var(--rb-accent)}
#rbHome .rb-section{margin-bottom:26px}
#rbHome .rb-section-title{padding:0 var(--rb-pad) 12px;font-size:20px;font-weight:700}
#rbHome .rb-arrow{color:var(--rb-accent)}
#rbHome .rb-rail{gap:12px;padding:0 var(--rb-pad) 4px;scroll-padding-inline:var(--rb-pad)}
#rbHome .rb-friend{width:clamp(78px,23vw,112px);flex-basis:clamp(78px,23vw,112px)}
#rbHome .rb-friendpic{width:100%;height:auto;aspect-ratio:1}
#rbHome .rb-add{border-width:2px;border-color:var(--rb-accent);background:#35373b}
#rbHome .rb-friendname{font-size:13px}
#rbHome .rb-game{width:var(--rb-card);flex-basis:var(--rb-card);min-width:0}
#rbHome .rb-art{height:auto;aspect-ratio:1;font-size:clamp(24px,8vw,40px)}
#rbHome .rb-game-title{font-size:14px;line-height:1.3;min-height:2.6em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#rbHome .rb-meta{font-size:12px;margin-top:5px}
#rbHome .rb-bottom{height:calc(64px + env(safe-area-inset-bottom,0px))}
#rbHome .rb-tab{font-size:25px;padding:0}
#rbHome .rb-tab.active{color:var(--rb-accent)}
#rbHome .rb-tab .rb-me{width:40px;height:40px}
#rbHome .rb-tab.active .rb-me{outline:2px solid var(--rb-accent)}
#rbHome .rb-friendpic:not(.rb-add){border:2px solid var(--rb-accent)}
#rbHome .rb-modal button:active{background:var(--rb-accent);border-color:var(--rb-accent)}
#rbHome .rb-search:focus{outline:2px solid var(--rb-accent)}
#rbHome button:focus-visible{outline:2px solid var(--rb-accent);outline-offset:2px}

```


---

## FILE: integration/roblox-home/README.md

```text
# Robloffline v2.7.0 — mobile home screen

This integration adds a Roblox-inspired mobile home screen with:
- vertical page scrolling;
- horizontal Friends, Staff Picks, Recommended, and Continue Playing rails;
- fixed top and bottom navigation;
- search toggle and an avatar preview panel labeled Chiseled Head;
- a local/offline notice for features that are not connected to online services.

The home screen is a navigation shell. It does not claim to provide Roblox network services, real friends, live recommendations, or an implemented R6 mesh. Selecting “Open my world” returns to the existing offline world.

## Files
- `home.css` — mobile layout and styles.
- `home.js` — UI behavior and local demo data.

Build workflow copies these assets into Android WebView assets and injects them into the existing app page.

```


---

## FILE: integration/rokori/asset-vault.js

```javascript
/* Robloffline v2.5.0 — local asset vault. Imported scripts are never executed. */
(() => {
  'use strict';
  if (window.__roblofflineAssetVault) return;
  window.__roblofflineAssetVault = true;
  const DB_NAME = 'robloffline-assets-v1', STORE = 'files', MAX_BYTES = 50 * 1024 * 1024;
  const builtins = [
    ['R6 character', 'avatars/character.rbxm'],
    ['R6 no-face', 'avatars/characterR6NoFace.rbxm'],
    ['Default shirt', 'avatars/defaultShirt.rbxm'],
    ['Default pants', 'avatars/defaultPants.rbxm'],
    ['R6 manifest', 'avatars/r6-manifest.json']
  ];
  const style = document.createElement('style');
  style.textContent = '#assetVaultButton{border:1px solid #8060bd;background:#241b3b;color:#fff;border-radius:10px;padding:9px 12px;font-weight:700}#assetVault{position:fixed;z-index:99999;inset:7% 5%;max-width:560px;margin:auto;max-height:86vh;overflow:auto;background:#171526;color:#f5f1ff;border:1px solid #7355a8;border-radius:18px;padding:18px;box-shadow:0 20px 80px #000b;font:14px system-ui;display:none}#assetVault h2{margin:0 0 6px;font-size:20px}#assetVault p{color:#bcb6ce;line-height:1.45}#assetVault .av-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #ffffff18}#assetVault button{background:#6845a5;color:white;border:0;border-radius:9px;padding:9px 12px;font-weight:600}#assetVault .av-muted{color:#aaa2bd;font-size:12px}#assetVault .av-actions{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}#assetVault .av-close{float:right;background:#39334b}';
  document.head.appendChild(style);
  const panel = document.createElement('section');
  panel.id = 'assetVault';
  panel.innerHTML = '<button class="av-close" id="avClose">Закрыть</button><h2>Библиотека моделей</h2><p>Robloffline v2.5.0 · R6 сохранён. Импортированные файлы хранятся локально на устройстве. Скрипты не запускаются.</p><h3>Встроенные ресурсы R6</h3><div id="avBuiltins">Проверка файлов…</div><h3>Мои импортированные файлы</h3><div id="avFiles" class="av-muted">Пока пусто.</div><div class="av-actions"><button id="avImport">Импортировать RBXM / RBXMX / RBXL</button><input id="avPicker" type="file" accept=".rbxm,.rbxmx,.rbxl,.rbxlx" multiple hidden></div><p class="av-muted">Добавляй только модели и карты, на использование которых у тебя есть разрешение. Импорт пока сохраняет файлы в библиотеку; подключение произвольных моделей к 3D-рендереру будет отдельным этапом.</p><div id="avStatus" role="status" class="av-muted"></div>';
  document.body.appendChild(panel);
  const top = document.querySelector('.top'), open = document.createElement('button');
  open.id = 'assetVaultButton'; open.type = 'button'; open.textContent = 'Модели';
  open.addEventListener('click', () => { panel.style.display = 'block'; refresh(); });
  if (top) top.appendChild(open); else document.body.appendChild(open);
  const $ = id => document.getElementById(id);
  $('avClose').onclick = () => { panel.style.display = 'none'; };
  $('avImport').onclick = () => $('avPicker').click();
  function db() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' }); };
      req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
    });
  }
  async function allFiles() {
    const d = await db();
    return new Promise((resolve, reject) => {
      const req = d.transaction(STORE, 'readonly').objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result || []); req.onerror = () => reject(req.error);
    });
  }
  async function saveFile(file) {
    const d = await db();
    const item = { id: file.name + ':' + file.size + ':' + file.lastModified, name: file.name, size: file.size, type: file.type || 'application/octet-stream', blob: file, added: Date.now() };
    return new Promise((resolve, reject) => {
      const req = d.transaction(STORE, 'readwrite').objectStore(STORE).put(item);
      req.onsuccess = resolve; req.onerror = () => reject(req.error);
    });
  }
  async function removeFile(id) {
    const d = await db();
    return new Promise((resolve, reject) => {
      const req = d.transaction(STORE, 'readwrite').objectStore(STORE).delete(id);
      req.onsuccess = resolve; req.onerror = () => reject(req.error);
    });
  }
  function size(n) { return n < 1048576 ? Math.ceil(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
  async function refresh() {
    const built = $('avBuiltins'); built.innerHTML = '';
    for (const entry of builtins) {
      const row = document.createElement('div'); row.className = 'av-row';
      const name = document.createElement('span'); name.textContent = entry[0];
      const status = document.createElement('span'); status.className = 'av-muted'; status.textContent = 'Проверка…';
      row.append(name, status); built.appendChild(row);
      try { const response = await fetch(entry[1], { method: 'HEAD', cache: 'no-store' }); status.textContent = response.ok ? 'В проекте' : 'Не найден'; }
      catch (_) { status.textContent = 'Недоступен'; }
    }
    const list = $('avFiles'); list.innerHTML = '';
    try {
      const files = await allFiles();
      if (!files.length) { list.textContent = 'Пока пусто.'; return; }
      for (const file of files) {
        const row = document.createElement('div'); row.className = 'av-row';
        const label = document.createElement('span'); label.textContent = file.name + ' · ' + size(file.size);
        const del = document.createElement('button'); del.textContent = 'Удалить';
        del.onclick = async () => { await removeFile(file.id); refresh(); };
        row.append(label, del); list.appendChild(row);
      }
    } catch (e) { list.textContent = 'Хранилище недоступно: ' + e.message; }
  }
  $('avPicker').addEventListener('change', async event => {
    const files = Array.from(event.target.files || []); let count = 0;
    for (const file of files) {
      const ext = file.name.toLowerCase().split('.').pop();
      if (!['rbxm','rbxmx','rbxl','rbxlx'].includes(ext)) continue;
      if (file.size > MAX_BYTES) { $('avStatus').textContent = file.name + ': больше лимита 50 MB.'; continue; }
      try { await saveFile(file); count++; } catch (e) { $('avStatus').textContent = 'Ошибка сохранения: ' + e.message; }
    }
    $('avStatus').textContent = 'Импортировано файлов: ' + count + '. Они сохранены локально; выполнение скриптов отключено.';
    event.target.value = ''; refresh();
  });
})();
```


---

## FILE: integration/rokori/rokori-ui.css

```css
/* Robloffline v2.6.0 — Roblox-inspired interface refresh.
   Uses only assets already shipped in this project. */
:root{color-scheme:dark}
#launcher{background:#191b1f!important;color:#f7f7f8!important;font-family:Arial,system-ui,sans-serif!important}
#side{background:#202226!important;border-right:1px solid #34363b!important;width:214px!important;flex-basis:214px!important;padding:20px 12px!important;gap:5px!important}
#side .logo{font-size:17px!important;letter-spacing:.2px!important;margin:4px 10px 24px!important;color:#fff!important}
#side .logo span{color:#fff!important}
#side button{color:#c9cbd0!important;border-radius:8px!important;padding:11px 13px!important;font-size:14px!important;font-weight:600!important;transition:background .14s,color .14s}
#side button.active,#side button:hover{background:#34373d!important;color:#fff!important}
#side .small{color:#8f9299!important}
#mainHome{padding:18px clamp(14px,3vw,34px) 30px!important;background:#191b1f!important}
#head{gap:10px!important;margin-bottom:18px!important}
#head input{background:#272a30!important;border:1px solid #454850!important;border-radius:8px!important;color:#fff!important;padding:11px 14px!important}
#head input:focus{border-color:#aaa!important}
#profile{background:#272a30!important;border:1px solid #454850!important;border-radius:8px!important;color:#fff!important}
#welcome{min-height:180px!important;border-radius:12px!important;padding:24px!important;background:linear-gradient(110deg,#292c33,#373b43)!important;box-shadow:none!important;border:1px solid #454850!important}
#welcome h1{font-size:clamp(23px,3vw,32px)!important;font-weight:750!important}
#welcome p{color:#c4c7cd!important}
#heroArt{font-size:clamp(64px,9vw,108px)!important;filter:none!important}
#launchPlay{background:#fff!important;color:#191b1f!important;border-radius:8px!important;padding:12px 24px!important;font-weight:800!important}
#homeTitle{font-size:20px!important;font-weight:750!important;margin:24px 0 14px!important;color:#f7f7f8!important}
.gameGrid{gap:14px!important}
.gameCard{background:#25282e!important;border:1px solid #3b3e45!important;border-radius:10px!important;transition:transform .14s,border-color .14s!important}
.gameCard:active{transform:scale(.985)!important}
.gameCard:hover{border-color:#777c85!important}
.gameCard .art{height:clamp(100px,13vw,150px)!important;background:linear-gradient(135deg,#454b55,#262a31)!important;font-size:52px!important}
.gameCard:nth-child(2) .art,.gameCard:nth-child(3) .art,.gameCard:nth-child(4) .art{background:linear-gradient(135deg,#454b55,#262a31)!important}
.gameCard b{padding:11px 12px 3px!important;font-size:14px!important}
.gameCard small{padding:0 12px 12px!important;color:#aeb2ba!important}
.homeNote{color:#858991!important}
#searchPage{background:#24272d!important;border:1px solid #41444b!important;border-radius:12px!important}
#searchPage input{background:#17191d!important;border-color:#4a4e56!important}
#searchPage .btn{background:#343840!important;border:1px solid #555a64!important;border-radius:8px!important}
#searchOnline{background:#3e424a!important}
#searchOffline{background:#272a30!important}
#game{background:#8ac6d9}
.top{top:8px!important;left:8px!important;right:8px!important;gap:5px!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important}
.top::-webkit-scrollbar{display:none}
.top .pill,.top .btn{background:#202226eF!important;border:1px solid #ffffff35!important;border-radius:8px!important;color:#fff!important;white-space:nowrap!important}
.top .btn{padding:8px 10px!important}
.top .btn:active{background:#454951!important}
.top .brand{border-radius:8px!important}
.top .brand img{width:22px!important;height:22px!important}
.top .version{color:#b8bbc2!important}
.panel{background:#202226f7!important;border:1px solid #555a64!important;border-radius:10px!important;box-shadow:0 12px 34px #0009!important}
.panel textarea,.panel pre{background:#14161a!important;border-color:#454950!important}
.pad button,.actions button{background:#202226d9!important;border:1px solid #ffffff70!important;border-radius:10px!important}
#toast{background:#24272df2!important;border:1px solid #ffffff40!important}
@media(max-width:680px){
 #side{width:64px!important;flex-basis:64px!important;padding:12px 6px!important}
 #side .logo{font-size:0!important;margin:8px 0 18px!important}
 #side .logo:after{content:'R';font-size:23px!important;color:#fff!important}
 #side button{font-size:0!important;padding:12px 3px!important}
 #side button:before{font-size:18px!important}
 #side button[data-page=home]:before{content:'⌂'}
 #side button[data-page=games]:before{content:'▦'}
 #side button[data-page=search]:before{content:'⌕'}
 #side button[data-page=create]:before{content:'＋'}
 #side button[data-page=import]:before{content:'⇧'}
 #side button[data-page=settings]:before{content:'⚙'}
 #side button[data-page=lab]:before{content:'⌘'}
 #welcome{min-height:170px!important;padding:18px!important}
 #heroArt{padding:0 2px!important}
 .gameGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 .top{max-width:calc(100vw - 16px)!important}
}
@media(min-width:681px){#side{width:214px!important;flex-basis:214px!important}}

```


---

## FILE: integration/rokori/ASSET_REVIEW.md

```text
# Rokori APK asset review — Robloffline v2.5.0

## What was inspected

The supplied archive is a compiled Android application package, not the Rokori source project. It contains no .lua or .luau source files.

## R6 comparison

The following files inside the supplied package are byte-for-byte identical to files already shipped in Robloffline v2.4.0:
- character.rbxm
- characterR6NoFace.rbxm
- defaultShirt.rbxm
- defaultPants.rbxm

The existing R6 model was not generated from scratch for this update, and these assets do not need to be duplicated.

The supplied package also contains humanoidR6AnimateChildren.rbxm. It is not copied into this public repository because the package is signed as a third-party application and does not establish redistribution rights for bundled resources. A source repository or explicit asset licence is required before importing it.

## v2.5.0 work

- Adds a local asset vault UI.
- Checks the existing R6 model, no-face model, default clothing, and R6 manifest.
- Imports user-owned .rbxm, .rbxmx, .rbxl, and .rbxlx files into browser-local IndexedDB.
- Never executes imported scripts.
- This is a file library, not yet a general RBXM renderer. Importing a file does not mean it is already attached to the 3D character.

The GitHub Actions workflow overlays asset-vault.js into the extracted Android project's index.html before Gradle builds the APK.

```


---

## FILE: integration/rokori/asset-manifest.json

```json
{
  "version": "2.5.0",
  "project": "Robloffline",
  "rig": "R6",
  "sourceReview": {
    "type": "compiled-android-package",
    "luaSourceFilesFound": 0,
    "r6AssetsAlreadyPresent": [
      "avatars/character.rbxm",
      "avatars/characterR6NoFace.rbxm",
      "avatars/defaultShirt.rbxm",
      "avatars/defaultPants.rbxm"
    ],
    "additionalCandidateNotBundled": "humanoidR6AnimateChildren.rbxm",
    "reasonNotBundled": "Third-party package does not establish redistribution rights."
  },
  "features": {
    "localAssetVault": true,
    "importExtensions": [".rbxm", ".rbxmx", ".rbxl", ".rbxlx"],
    "maxImportBytes": 52428800,
    "executeImportedScripts": false,
    "generalRbxmRendering": false
  }
}
```


---

## FILE: .github/workflows/android.yml

```yaml
name: Android APK

on:
  workflow_dispatch:
  push:
    paths:
      - "Robloffline-v2.4.0-GitHub-APK-Build.zip"
      - ".github/workflows/android.yml"
      - ".github/workflows/inspect-ui.yml"
      - "integration/rokori/**"
      - "integration/roblox-home/**"

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
      - name: Set up Java 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "17"
      - name: Set up Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: "8.9"
      - name: Extract Android project
        run: |
          mkdir -p source
          unzip -q Robloffline-v2.4.0-GitHub-APK-Build.zip -d source
          PROJECT_DIR="$(find source -type f -name settings.gradle -printf '%h\\n' | head -n 1)"
          if [ -z "$PROJECT_DIR" ]; then echo "Could not find settings.gradle"; exit 1; fi
          echo "PROJECT_DIR=$PROJECT_DIR" >> "$GITHUB_ENV"
      - name: Apply v2.7.0 mobile home screen
        run: |
          ASSET_DIR="$PROJECT_DIR/app/src/main/assets"
          if [ ! -f "$ASSET_DIR/index.html" ]; then
            ASSET_DIR="$(find "$PROJECT_DIR" -type f -name index.html -path '*/assets/*' -printf '%h\\n' | head -n 1)"
          fi
          if [ -z "$ASSET_DIR" ] || [ ! -f "$ASSET_DIR/index.html" ]; then
            echo "Could not locate Android assets/index.html"; exit 1
          fi
          cp integration/rokori/rokori-ui.css "$ASSET_DIR/rokori-ui.css"
          cp integration/roblox-home/home.css "$ASSET_DIR/roblox-home.css"
          cp integration/roblox-home/home.js "$ASSET_DIR/roblox-home.js"
          python3 - "$ASSET_DIR/index.html" <<'PY'
          from pathlib import Path
          import sys
          p=Path(sys.argv[1])
          s=p.read_text(encoding="utf-8")
          css='<link rel="stylesheet" href="rokori-ui.css">'
          home_css='<link rel="stylesheet" href="roblox-home.css">'
          home_js='<script src="roblox-home.js"></script>'
          for tag, anchor in ((css,'</head>'),(home_css,'</head>'),(home_js,'</body>')):
              if tag not in s:
                  if anchor not in s:
                      raise SystemExit(f"Missing insertion point: {anchor}")
                  s=s.replace(anchor,tag+anchor,1)
          s=s.replace('OFFLINE · v2.4.0','OFFLINE · v2.7.0')
          s=s.replace('Robloffline v2.3.0 · R6','Robloffline v2.7.0 · R6')
          s=s.replace('v2.3.0 · R6 Avatar','v2.7.0 · R6 Avatar')
          p.write_text(s,encoding="utf-8")
          PY
      - name: Build debug APK
        run: gradle --no-daemon -p "$PROJECT_DIR" assembleDebug
      - name: Collect APK
        run: |
          mkdir -p apk-output
          APK_PATH="$(find "$PROJECT_DIR" -type f -path '*/build/outputs/apk/debug/*.apk' | head -n 1)"
          if [ -z "$APK_PATH" ]; then echo "APK was not produced"; exit 1; fi
          cp "$APK_PATH" apk-output/Robloffline-v2.7.0-debug.apk
      - name: Upload APK artifact
        uses: actions/upload-artifact@v4
        with:
          name: Robloffline-v2.7.0-debug-apk
          path: apk-output/Robloffline-v2.7.0-debug.apk
          if-no-files-found: error
          retention-days: 14

```


---

## FILE: .github/workflows/inspect-ui.yml

```yaml
name: Inspect Android UI source

on:
  workflow_dispatch:
  push:
    paths:
      - ".github/workflows/inspect-ui.yml"

jobs:
  inspect:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Extract project and collect UI files
        run: |
          mkdir -p source ui-inspection
          unzip -q Robloffline-v2.4.0-GitHub-APK-Build.zip -d source
          PROJECT_DIR="$(find source -type f -name settings.gradle -printf '%h\n' | head -n 1)"
          echo "PROJECT_DIR=$PROJECT_DIR"
          find "$PROJECT_DIR/app/src/main/assets" -maxdepth 3 -type f | sort > ui-inspection/asset-list.txt
          INDEX="$PROJECT_DIR/app/src/main/assets/index.html"
          if [ -f "$INDEX" ]; then
            cp "$INDEX" ui-inspection/index.html
          else
            echo "index.html not found at expected path" > ui-inspection/ERROR.txt
            find "$PROJECT_DIR" -type f -name '*.html' -o -name '*.css' -o -name '*.js' > ui-inspection/candidate-files.txt
          fi
      - uses: actions/upload-artifact@v4
        with:
          name: robloffline-ui-source-inspection
          path: ui-inspection/
          if-no-files-found: error

```
