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