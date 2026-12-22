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
