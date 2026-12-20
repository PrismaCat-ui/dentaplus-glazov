(function () {
  'use strict';

  const CFG = window.DENTA_CONFIG || {};
  const BUNDLED_URL = 'data/content.json';
  const DRAFT_KEY = 'dentaplus.content.draft.v1';
  const CHUNK_SIZE = 150000;

  function isContent(value) {
    return !!value && typeof value === 'object' &&
      !!value.hero && typeof value.hero === 'object' &&
      !!value.contacts && typeof value.contacts === 'object' &&
      Array.isArray(value.services) && Array.isArray(value.nav);
  }

  async function fetchWithTimeout(url, options, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs || 7000);
    try {
      return await fetch(url, Object.assign({}, options || {}, { signal: controller.signal }));
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchBundled() {
    const res = await fetchWithTimeout(BUNDLED_URL + '?t=' + Date.now(), { cache: 'no-store' }, 8000);
    if (!res.ok) throw new Error('Не удалось загрузить content.json');
    const data = await res.json();
    if (!isContent(data)) throw new Error('Некорректный content.json');
    return data;
  }

  async function fetchRemote(timeoutMs) {
    if (!CFG.remoteKey) throw new Error('Не задан ключ публикации');
    const base = CFG.remoteBase + CFG.remoteKey;
    const limit = timeoutMs || 7000;
    const metaRes = await fetchWithTimeout(base + '?t=' + Date.now(), { cache: 'no-store' }, limit);
    if (!metaRes.ok) throw new Error('Сервер публикации ответил ошибкой ' + metaRes.status);
    const meta = await metaRes.json();
    if (!meta || typeof meta !== 'object') throw new Error('Пустой ответ сервера публикации');

    if (meta.chunks && meta.gen) {
      const count = Math.max(1, Math.min(60, Number(meta.chunks) || 1));
      const parts = await Promise.all(Array.from({ length: count }, (_, index) =>
        fetchWithTimeout(base + '-' + meta.gen + '-' + (index + 1) + '?t=' + Date.now(), { cache: 'no-store' }, limit)
          .then((res) => {
            if (!res.ok) throw new Error('Не удалось загрузить часть контента');
            return res.text();
          })
      ));
      const content = JSON.parse(parts.join(''));
      if (!isContent(content)) throw new Error('Опубликованный контент повреждён');
      return { content: content, meta: meta };
    }

    if (isContent(meta)) return { content: meta, meta: {} };
    throw new Error('Публикация ещё не создана');
  }

  async function postRecord(key, value) {
    const res = await fetchWithTimeout(
      CFG.remoteBase + 'update/?key=' + encodeURIComponent(key),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'value=' + encodeURIComponent(value)
      },
      25000
    );
    let data = null;
    try { data = await res.json(); } catch (error) { data = null; }
    if (!res.ok || !data || data.status !== 1) {
      throw new Error('Сервер публикации не принял данные');
    }
  }

  async function publishRemote(content) {
    if (!isContent(content)) throw new Error('Контент не прошёл проверку');
    const json = JSON.stringify(content);
    const gen = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const chunks = [];
    for (let i = 0; i < json.length; i += CHUNK_SIZE) chunks.push(json.slice(i, i + CHUNK_SIZE));

    for (let i = 0; i < chunks.length; i += 1) {
      await postRecord(CFG.remoteKey + '-' + gen + '-' + (i + 1), chunks[i]);
    }
    const meta = {
      v: 1,
      gen: gen,
      chunks: chunks.length,
      updatedAt: new Date().toISOString(),
      size: json.length
    };
    await postRecord(CFG.remoteKey, JSON.stringify(meta));
    return meta;
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isContent(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function saveDraft(content) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(content));
  }

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (error) { /* ignore */ }
  }

  async function loadSiteContent() {
    const params = new URLSearchParams(location.search);
    if (params.has('preview')) {
      return { content: loadDraft() || await fetchBundled(), source: 'preview' };
    }
    try {
      const remote = await fetchRemote(3500);
      return { content: remote.content, source: 'remote', meta: remote.meta };
    } catch (error) {
      const bundled = await fetchBundled();
      return { content: bundled, source: 'bundled', error: error };
    }
  }

  window.DentaContent = {
    DRAFT_KEY: DRAFT_KEY,
    isContent: isContent,
    fetchBundled: fetchBundled,
    fetchRemote: fetchRemote,
    publishRemote: publishRemote,
    loadDraft: loadDraft,
    saveDraft: saveDraft,
    clearDraft: clearDraft,
    loadSiteContent: loadSiteContent
  };
})();
