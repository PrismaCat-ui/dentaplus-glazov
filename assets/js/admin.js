(function () {
  'use strict';

  const SCHEMA = window.ADMIN_SCHEMA || [];
  const DentaContent = window.DentaContent;

  const A_ICONS = {
    chevron: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 20h14"/>',
    download: '<path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 20h14"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
    reset: '<path d="M4 4v6h6M4.6 15a8 8 0 1 0 .6-8.5L4 10"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 17 5-5 4 4 2-2 5 5"/>'
  };

  const state = {
    content: null,
    activeTab: 'general',
    dirty: false,
    publishing: false,
    bindings: new Map(),
    openItems: new WeakSet(),
    fieldSeq: 0,
    conflict: null,
    source: '',
    previewOpen: false,
    previewLoaded: false,
    previewMobile: false,
    jsonError: '',
    jsonDirty: false,
    draftTimer: null,
    previewTimer: null,
    toastTimer: null
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  let el = {};

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function aicon(name, extraClass) {
    return '<svg' + (extraClass ? ' class="' + extraClass + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (A_ICONS[name] || '') + '</svg>';
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function getPath(obj, path) {
    return String(path || '').split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
  }

  function setPath(obj, path, value) {
    const keys = String(path || '').split('.');
    let cursor = obj;
    for (let i = 0; i < keys.length - 1; i += 1) {
      const key = keys[i];
      if (cursor[key] == null || typeof cursor[key] !== 'object') cursor[key] = {};
      cursor = cursor[key];
    }
    cursor[keys[keys.length - 1]] = value;
  }

  function safeImg(value) {
    const url = String(value == null ? '' : value).trim();
    if (!url) return '';
    if (/^data:image\/(png|jpe?g|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i.test(url)) return url;
    if (/^https?:\/\//i.test(url)) return url;
    if (/^assets\//i.test(url)) return url;
    if (/^[a-z0-9._\-\/]+\.(webp|png|jpe?g|gif|avif|svg)$/i.test(url)) return url;
    return '';
  }

  function safeColor(value, fallback) {
    const v = String(value || '').trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v) ? v : fallback;
  }

  function getTab(id) {
    return SCHEMA.find((tab) => tab.id === id) || SCHEMA[0];
  }

  function findListBlock(tab, path) {
    return (tab.blocks || []).find((block) => block.type === 'list' && block.path === path) || null;
  }

  function findListElement(path) {
    return $$('.list-block', el.editorBody).find((node) => node.getAttribute('data-list-path') === path) || null;
  }

  function itemTitle(block, item) {
    const value = getPath(item, block.itemTitle);
    if (value != null && String(value).trim()) return String(value);
    return String(item.title || item.name || item.label || item.q || item.value || 'Без названия');
  }

  /* ======================================================================
     TOAST / STATUS
     ====================================================================== */

  function showToast(message, type) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.className = 'admin-toast is-visible' + (type === 'error' ? ' is-error' : type === 'ok' ? ' is-ok' : '');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => { el.toast.className = 'admin-toast'; }, 4200);
  }

  function updateStatus(mode, text) {
    if (!el.status) return;
    el.status.setAttribute('data-state', mode);
    el.statusText.textContent = text || '';
  }

  /* ======================================================================
     SIDEBAR / TAB RENDERING
     ====================================================================== */

  function renderTabs() {
    el.tabs.innerHTML = SCHEMA.map((tab, index) =>
      '<button class="admin-tab' + (tab.id === state.activeTab ? ' is-active' : '') + '" type="button" data-tab="' + esc(tab.id) + '"' + (tab.id === state.activeTab ? ' aria-current="page"' : '') + '>' +
        '<span class="admin-tab__num">' + pad2(index + 1) + '</span><span>' + esc(tab.title) + '</span>' +
      '</button>'
    ).join('');
  }

  function renderEditorHead(tab) {
    el.editorHead.innerHTML =
      '<span class="admin-editor__eyebrow">' + (tab.id === 'json' ? 'Система' : 'Редактирование раздела') + '</span>' +
      '<h1 class="admin-editor__title">' + esc(tab.title) + '</h1>' +
      (tab.desc ? '<p class="admin-editor__desc">' + esc(tab.desc) + '</p>' : '');
  }

  function renderConflictBanner() {
    if (!state.conflict) return '';
    return (
      '<div class="af-banner" role="status">' +
        '<div class="af-banner__body">' +
          '<strong>Найден локальный черновик</strong>' +
          'Он отличается от опубликованной версии сайта. Восстановить черновик или продолжить с опубликованным контентом?' +
          '<div class="af-banner__actions">' +
            '<button class="a-btn a-btn--sm a-btn--primary" type="button" data-action="restore-draft">Восстановить черновик</button>' +
            '<button class="a-btn a-btn--sm" type="button" data-action="discard-draft">Использовать опубликованное</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderTab() {
    const tab = getTab(state.activeTab);
    renderTabs();
    renderEditorHead(tab);
    el.editor.scrollTop = 0;
    state.bindings = new Map();
    state.fieldSeq = 0;

    if (tab.id === 'json') {
      el.editorBody.innerHTML = renderConflictBanner() + renderJsonTab();
      return;
    }

    const html = (tab.blocks || []).map(renderBlock).join('');
    el.editorBody.innerHTML = renderConflictBanner() + html;
    (tab.blocks || []).filter((block) => block.type === 'list').forEach((block) => renderListItems(block));
  }

  function renderBlock(block) {
    if (block.type === 'fields') {
      const fieldsHtml = (block.fields || []).map((def) => {
        const value = getPath(state.content, def.path);
        return renderField(def, value, {
          get: () => getPath(state.content, def.path),
          set: (v) => setPath(state.content, def.path, v)
        });
      }).join('');
      return (
        '<section class="af-block">' +
          '<div class="af-block__head"><div><h3>' + esc(block.title) + '</h3>' + (block.desc ? '<p>' + esc(block.desc) + '</p>' : '') + '</div></div>' +
          '<div class="af-grid">' + fieldsHtml + '</div>' +
        '</section>'
      );
    }

    if (block.type === 'list') {
      return (
        '<section class="af-block list-block" data-list-path="' + esc(block.path) + '">' +
          '<div class="af-block__head">' +
            '<div><h3>' + esc(block.title) + '</h3>' + (block.desc ? '<p>' + esc(block.desc) + '</p>' : '') + '</div>' +
            '<div class="af-block__tools">' +
              '<button class="af-mini-btn" type="button" data-list-action="expand-all">Развернуть все</button>' +
              '<button class="af-mini-btn" type="button" data-list-action="collapse-all">Свернуть все</button>' +
            '</div>' +
          '</div>' +
          '<div class="af-list" data-list-items></div>' +
          '<button class="af-add" type="button" data-list-action="add">' + aicon('plus') + esc(block.addLabel || 'Добавить') + '</button>' +
        '</section>'
      );
    }
    return '';
  }

  /* ======================================================================
     FIELDS
     ====================================================================== */

  function fieldClass(def) {
    const wide = def.wide || def.type === 'textarea' || def.type === 'lines' || def.type === 'image';
    return 'af-field' + (wide ? ' af-field--wide' : '');
  }

  function renderField(def, value, ctx) {
    const key = 'f' + (++state.fieldSeq);
    state.bindings.set(key, { def: def, ctx: ctx });
    const id = key + '-input';
    const hint = def.hint ? '<span class="af-hint">' + esc(def.hint) + '</span>' : '';
    let control = '';

    if (def.type === 'checkbox') {
      control =
        '<label class="af-switch">' +
          '<input type="checkbox" data-role="checkbox"' + (value ? ' checked' : '') + '>' +
          '<span class="af-switch__track"></span>' +
          '<span>' + esc(def.switchLabel || def.label) + '</span>' +
        '</label>';
      return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
    }

    if (def.type === 'textarea' || def.type === 'lines') {
      const text = def.type === 'lines'
        ? (Array.isArray(value) ? value.join('\n') : String(value || ''))
        : String(value == null ? '' : value);
      control =
        '<label class="af-label" for="' + id + '">' + esc(def.label) + '</label>' +
        '<textarea class="af-textarea" id="' + id + '" data-role="' + (def.type === 'lines' ? 'lines' : 'textarea') + '" rows="' + (def.rows || 3) + '" placeholder="' + esc(def.placeholder || '') + '" spellcheck="true">' + esc(text) + '</textarea>';
      return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
    }

    if (def.type === 'select') {
      const options = (def.options || []).map((option) =>
        '<option value="' + esc(option.value) + '"' + (String(value) === String(option.value) ? ' selected' : '') + '>' + esc(option.label) + '</option>'
      ).join('');
      control =
        '<label class="af-label" for="' + id + '">' + esc(def.label) + '</label>' +
        '<select class="af-select" id="' + id + '" data-role="select">' + options + '</select>';
      return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
    }

    if (def.type === 'color') {
      const color = safeColor(value, '#A62639');
      control =
        '<span class="af-label">' + esc(def.label) + '</span>' +
        '<div class="af-color">' +
          '<input type="color" data-role="color-picker" value="' + esc(color.length === 4 ? '#' + color[1] + color[1] + color[2] + color[2] + color[3] + color[3] : color.slice(0, 7)) + '" aria-label="' + esc(def.label) + '">' +
          '<input class="af-input" type="text" data-role="color-text" value="' + esc(value || '') + '" maxlength="9" spellcheck="false" aria-label="' + esc(def.label) + ' — HEX-код">' +
        '</div>';
      return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
    }

    if (def.type === 'image') {
      const src = safeImg(value);
      const isData = /^data:image\//i.test(String(value || ''));
      const placeholder = isData ? 'Файл загружен и встроен в контент' : (def.placeholder || 'https://... или assets/img/...');
      control =
        '<span class="af-label">' + esc(def.label) + '</span>' +
        '<div class="af-image">' +
          '<div class="af-image__preview">' +
            '<img data-image-preview src="' + esc(src) + '" alt=""' + (src ? '' : ' hidden') + '>' +
            '<span class="af-image__empty"' + (src ? ' hidden' : '') + '>' + aicon('image') + '<br>Нет изображения</span>' +
          '</div>' +
          '<div class="af-image__controls">' +
            '<input class="af-input" type="text" data-role="image-url" value="' + esc(isData ? '' : String(value || '')) + '" placeholder="' + esc(placeholder) + '" spellcheck="false">' +
            '<div class="af-image__actions">' +
              '<label class="af-image__btn">' + aicon('upload') + 'Загрузить файл<input type="file" accept="image/*" data-role="image-file"></label>' +
              '<button class="af-image__btn af-image__btn--muted" type="button" data-action="clear-image">Очистить</button>' +
              '<span class="af-image__status" data-upload-status></span>' +
            '</div>' +
          '</div>' +
        '</div>';
      return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
    }

    const type = def.type === 'number' ? 'number' : (def.type === 'date' ? 'text' : 'text');
    control =
      '<label class="af-label" for="' + id + '">' + esc(def.label) + '</label>' +
      '<input class="af-input" id="' + id + '" type="' + type + '" data-role="input" value="' + esc(value == null ? '' : value) + '" placeholder="' + esc(def.placeholder || '') + '"' + (def.type === 'number' ? ' step="any"' : '') + '>';
    return '<div class="' + fieldClass(def) + '" data-field-key="' + key + '">' + control + hint + '</div>';
  }

  /* ======================================================================
     LISTS
     ====================================================================== */

  function renderListItems(block) {
    const listEl = findListElement(block.path);
    if (!listEl) return;
    const container = $('[data-list-items]', listEl);
    if (!container) return;
    const arr = getPath(state.content, block.path);
    const items = Array.isArray(arr) ? arr : [];
    if (!items.length) {
      container.innerHTML = '<div class="af-hint" style="padding:6px 2px 12px">Пока пусто — добавьте первый элемент кнопкой ниже.</div>';
      return;
    }
    container.innerHTML = items.map((item, index) => renderListItem(block, item, index, items.length)).join('');
  }

  function renderListItem(block, item, index, total) {
    const open = state.openItems.has(item);
    const fieldsHtml = (block.fields || []).map((def) => {
      const value = getPath(item, def.path);
      return renderField(def, value, {
        get: () => getPath(item, def.path),
        set: (v) => setPath(item, def.path, v),
        item: item,
        block: block,
        liveTitle: def.path === block.itemTitle
      });
    }).join('');
    return (
      '<div class="af-item' + (open ? ' is-open' : '') + '" data-index="' + index + '">' +
        '<div class="af-item__head">' +
          '<button class="af-item__toggle" type="button" data-list-action="toggle" aria-expanded="' + (open ? 'true' : 'false') + '">' +
            '<span class="af-item__num">' + pad2(index + 1) + '</span>' +
            '<span class="af-item__title" data-item-title>' + esc(itemTitle(block, item)) + '</span>' +
            aicon('chevron', 'af-item__chev') +
          '</button>' +
          '<div class="af-item__tools">' +
            '<button class="af-icon-btn" type="button" data-list-action="up" title="Переместить выше" aria-label="Переместить выше"' + (index === 0 ? ' disabled' : '') + '>' + aicon('up') + '</button>' +
            '<button class="af-icon-btn" type="button" data-list-action="down" title="Переместить ниже" aria-label="Переместить ниже"' + (index === total - 1 ? ' disabled' : '') + '>' + aicon('down') + '</button>' +
            '<button class="af-icon-btn" type="button" data-list-action="duplicate" title="Дублировать" aria-label="Дублировать">' + aicon('copy') + '</button>' +
            '<button class="af-icon-btn af-icon-btn--danger" type="button" data-list-action="delete" title="Удалить" aria-label="Удалить">' + aicon('trash') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="af-item__body"' + (open ? '' : ' hidden') + '>' +
          '<div class="af-grid">' + fieldsHtml + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function createEmptyItem(fields) {
    const item = {};
    (fields || []).forEach((def) => {
      let value = '';
      if (def.type === 'checkbox') value = false;
      else if (def.type === 'lines') value = [];
      else if (def.type === 'number') value = 0;
      else if (def.type === 'select') value = (def.options && def.options[0]) ? def.options[0].value : '';
      else if (def.type === 'color') value = '#A62639';
      else if (def.path === 'id') value = 'item-' + Math.random().toString(36).slice(2, 8);
      setPath(item, def.path, value);
    });
    return item;
  }

  function handleListAction(action, target) {
    const listEl = target.closest('.list-block');
    if (!listEl) return;
    const path = listEl.getAttribute('data-list-path');
    const tab = getTab(state.activeTab);
    const block = findListBlock(tab, path);
    if (!block) return;
    const arr = getPath(state.content, path);
    if (!Array.isArray(arr)) return;
    const itemEl = target.closest('.af-item');
    const index = itemEl ? Number(itemEl.getAttribute('data-index')) : -1;

    if (action === 'add') {
      const item = createEmptyItem(block.fields);
      arr.push(item);
      state.openItems.add(item);
      onContentChanged();
      renderListItems(block);
      const items = $$('.af-item', findListElement(path) || el.editorBody);
      const last = items[items.length - 1];
      if (last) {
        last.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const firstInput = $('input, textarea, select', last);
        if (firstInput) firstInput.focus({ preventScroll: true });
      }
      return;
    }

    if (action === 'expand-all') {
      arr.forEach((item) => state.openItems.add(item));
      renderListItems(block);
      return;
    }

    if (action === 'collapse-all') {
      state.openItems = new WeakSet();
      renderListItems(block);
      return;
    }

    if (index < 0 || !arr[index]) return;

    if (action === 'toggle') {
      const item = arr[index];
      const willOpen = !state.openItems.has(item);
      if (willOpen) state.openItems.add(item); else state.openItems.delete(item);
      if (itemEl) {
        itemEl.classList.toggle('is-open', willOpen);
        const body = $('.af-item__body', itemEl);
        if (body) body.hidden = !willOpen;
        const btn = $('.af-item__toggle', itemEl);
        if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      }
      return;
    }

    if (action === 'up' && index > 0) {
      const temp = arr[index - 1];
      arr[index - 1] = arr[index];
      arr[index] = temp;
      onContentChanged();
      renderListItems(block);
      return;
    }

    if (action === 'down' && index < arr.length - 1) {
      const temp = arr[index + 1];
      arr[index + 1] = arr[index];
      arr[index] = temp;
      onContentChanged();
      renderListItems(block);
      return;
    }

    if (action === 'duplicate') {
      const clone = JSON.parse(JSON.stringify(arr[index]));
      arr.splice(index + 1, 0, clone);
      state.openItems.add(clone);
      onContentChanged();
      renderListItems(block);
      return;
    }

    if (action === 'delete') {
      const title = itemTitle(block, arr[index]);
      if (!window.confirm('Удалить «' + title + '»?')) return;
      arr.splice(index, 1);
      onContentChanged();
      renderListItems(block);
    }
  }

  /* ======================================================================
     VALUE UPDATES
     ====================================================================== */

  function scheduleDraftSave() {
    window.clearTimeout(state.draftTimer);
    state.draftTimer = window.setTimeout(() => {
      try { DentaContent.saveDraft(state.content); } catch (error) { /* localStorage may be unavailable */ }
    }, 250);
  }

  function schedulePreview() {
    window.clearTimeout(state.previewTimer);
    state.previewTimer = window.setTimeout(() => {
      try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
      sendPreview();
    }, 260);
  }

  function onContentChanged() {
    state.dirty = true;
    updateStatus('dirty', 'Есть несохранённые изменения');
    scheduleDraftSave();
    schedulePreview();
  }

  function applyBindingValue(binding, value) {
    binding.ctx.set(value);
    if (binding.ctx.liveTitle) {
      const field = $$('.af-field', el.editorBody).find((node) => state.bindings.get(node.getAttribute('data-field-key')) === binding);
      if (field) {
        const itemEl = field.closest('.af-item');
        const titleEl = itemEl ? $('[data-item-title]', itemEl) : null;
        if (titleEl) titleEl.textContent = String(value || '').trim() || 'Без названия';
      }
    }
    onContentChanged();
  }

  function updateImagePreview(fieldWrap, value) {
    const src = safeImg(value);
    const img = $('[data-image-preview]', fieldWrap);
    const empty = $('.af-image__empty', fieldWrap);
    if (img) {
      if (src) { img.src = src; img.hidden = false; } else { img.hidden = true; img.removeAttribute('src'); }
    }
    if (empty) empty.hidden = !!src;
  }

  function onEditorInput(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.closest('.json-textarea')) {
      if (state.jsonDirty !== true) state.jsonDirty = true;
      const errorEl = $('#json-error');
      if (errorEl) errorEl.hidden = true;
      return;
    }
    const fieldWrap = target.closest('.af-field[data-field-key]');
    if (!fieldWrap) return;
    const binding = state.bindings.get(fieldWrap.getAttribute('data-field-key'));
    if (!binding) return;
    const role = target.getAttribute('data-role');

    if (role === 'image-file') return;

    if (role === 'checkbox') {
      applyBindingValue(binding, !!target.checked);
      return;
    }

    if (role === 'lines') {
      const list = target.value.split('\n').map((line) => line.trim()).filter(Boolean);
      applyBindingValue(binding, list);
      return;
    }

    if (role === 'color-picker') {
      const text = $('[data-role="color-text"]', fieldWrap);
      if (text) text.value = target.value;
      applyBindingValue(binding, target.value);
      return;
    }

    if (role === 'color-text') {
      const value = target.value.trim();
      if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return;
      const picker = $('[data-role="color-picker"]', fieldWrap);
      if (picker) picker.value = value.length === 4 ? '#' + value[1] + value[1] + value[2] + value[2] + value[3] + value[3] : value;
      applyBindingValue(binding, value);
      return;
    }

    if (role === 'image-url') {
      applyBindingValue(binding, target.value.trim());
      updateImagePreview(fieldWrap, target.value.trim());
      const status = $('[data-upload-status]', fieldWrap);
      if (status) { status.textContent = ''; status.className = 'af-image__status'; }
      return;
    }

    if (role === 'select') {
      applyBindingValue(binding, target.value);
      return;
    }

    if (binding.def.type === 'number') {
      applyBindingValue(binding, target.value === '' ? 0 : Number(target.value));
      return;
    }

    applyBindingValue(binding, target.value);
  }

  function onEditorChange(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    if (target.id === 'json-upload') return;

    const fieldWrap = target.closest('.af-field[data-field-key]');
    if (!fieldWrap) return;
    const binding = state.bindings.get(fieldWrap.getAttribute('data-field-key'));
    if (!binding) return;
    const role = target.getAttribute('data-role');

    if (role === 'image-file') {
      const file = target.files && target.files[0];
      target.value = '';
      if (file) handleImageUpload(binding, fieldWrap, file);
      return;
    }

    if (role === 'color-text') {
      const value = target.value.trim();
      if (!/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
        const current = binding.ctx.get();
        target.value = current || '';
      }
    }
  }

  /* ======================================================================
     IMAGE UPLOAD
     ====================================================================== */

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Не удалось открыть изображение'));
      img.src = src;
    });
  }

  async function compressImage(file) {
    const dataUrl = await readFileAsDataUrl(file);
    const img = await loadImage(dataUrl);
    const maxDim = 1400;
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    const scale = Math.min(1, maxDim / width, maxDim / height);
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
    let quality = 0.82;
    let output = '';
    for (let attempt = 0; attempt < 9; attempt += 1) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);
      output = canvas.toDataURL('image/webp', quality);
      if (!/^data:image\/webp/i.test(output)) output = canvas.toDataURL('image/jpeg', quality);
      if (output.length <= 300000) break;
      if (quality > 0.56) {
        quality -= 0.08;
      } else {
        width = Math.max(1, Math.round(width * 0.84));
        height = Math.max(1, Math.round(height * 0.84));
        quality = 0.7;
      }
    }
    return output;
  }

  async function handleImageUpload(binding, fieldWrap, file) {
    const status = $('[data-upload-status]', fieldWrap);
    const setStatus = (text, cls) => {
      if (!status) return;
      status.textContent = text;
      status.className = 'af-image__status' + (cls ? ' ' + cls : '');
    };
    if (!/^image\//i.test(file.type)) {
      setStatus('Выберите файл изображения', 'is-error');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setStatus('Файл слишком большой (максимум 25 МБ)', 'is-error');
      return;
    }
    setStatus('Сжимаем изображение…');
    try {
      const dataUrl = await compressImage(file);
      const urlInput = $('[data-role="image-url"]', fieldWrap);
      binding.ctx.set(dataUrl);
      if (urlInput) {
        urlInput.value = '';
        urlInput.placeholder = 'Файл загружен и встроен в контент';
      }
      updateImagePreview(fieldWrap, dataUrl);
      const kb = Math.max(1, Math.round(dataUrl.length * 0.75 / 1024));
      setStatus('Готово: ' + kb + ' КБ', 'is-ok');
      onContentChanged();
    } catch (error) {
      setStatus(error.message || 'Не удалось обработать изображение', 'is-error');
    }
  }

  function clearImageField(fieldWrap) {
    const binding = state.bindings.get(fieldWrap.getAttribute('data-field-key'));
    if (!binding) return;
    binding.ctx.set('');
    const urlInput = $('[data-role="image-url"]', fieldWrap);
    if (urlInput) {
      urlInput.value = '';
      urlInput.placeholder = binding.def.placeholder || 'https://... или assets/img/...';
    }
    updateImagePreview(fieldWrap, '');
    const status = $('[data-upload-status]', fieldWrap);
    if (status) { status.textContent = ''; status.className = 'af-image__status'; }
    onContentChanged();
  }

  /* ======================================================================
     JSON TAB & BACKUP
     ====================================================================== */

  function renderJsonTab() {
    const c = state.content;
    const json = JSON.stringify(c, null, 2);
    const count = (arr) => (Array.isArray(arr) ? arr.length : 0);
    return (
      '<section class="af-block">' +
        '<div class="af-block__head"><div><h3>Содержимое content.json</h3><p>Полная структура контента сайта. Применяйте JSON аккуратно: после применения изменения попадут в предпросмотр и черновик, а на сайт — после публикации.</p></div></div>' +
        '<div class="json-summary">' +
          '<span>Услуг: <strong>' + count(c.services) + '</strong></span>' +
          '<span>Сотрудников: <strong>' + count(c.team) + '</strong></span>' +
          '<span>Новостей: <strong>' + count(c.news) + '</strong></span>' +
          '<span>Отзывов: <strong>' + count(c.reviews) + '</strong></span>' +
          '<span>Размер: <strong>' + Math.max(1, Math.round(json.length / 1024)) + ' КБ</strong></span>' +
        '</div>' +
        '<textarea class="json-textarea" id="json-textarea" spellcheck="false" aria-label="JSON контента сайта">' + esc(json) + '</textarea>' +
        '<div class="json-actions">' +
          '<button class="a-btn a-btn--primary" type="button" data-action="json-apply">' + aicon('check') + 'Применить JSON</button>' +
          '<button class="a-btn" type="button" data-action="json-refresh">' + aicon('refresh') + 'Обновить из формы</button>' +
          '<button class="a-btn" type="button" data-action="download-json">' + aicon('download') + 'Скачать JSON</button>' +
          '<button class="a-btn" type="button" data-action="upload-json">' + aicon('upload') + 'Загрузить JSON</button>' +
          '<button class="a-btn a-btn--danger" type="button" data-action="reset-content">' + aicon('reset') + 'Сбросить к исходному</button>' +
        '</div>' +
        '<div class="json-error" id="json-error"' + (state.jsonError ? '' : ' hidden') + '>' + esc(state.jsonError) + '</div>' +
        '<p class="json-note">«Скачать JSON» сохраняет резервную копию текущего контента. «Сбросить к исходному» возвращает содержимое из файла <code>data/content.json</code> репозитория — опубликованная версия на сайте изменится только после нажатия «Сохранить и опубликовать».</p>' +
      '</section>'
    );
  }

  function applyJson() {
    const area = $('#json-textarea');
    const errorEl = $('#json-error');
    if (!area) return;
    try {
      const parsed = JSON.parse(area.value);
      if (!DentaContent.isContent(parsed)) throw new Error('В JSON не хватает обязательных разделов (hero, contacts, services, nav).');
      state.content = parsed;
      state.jsonError = '';
      state.jsonDirty = false;
      state.conflict = null;
      state.dirty = true;
      state.openItems = new WeakSet();
      try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
      updateStatus('dirty', 'Есть несохранённые изменения');
      schedulePreview();
      renderTab();
      showToast('JSON применён. Не забудьте опубликовать изменения.', 'ok');
    } catch (error) {
      state.jsonError = 'Ошибка JSON: ' + (error.message || 'не удалось разобрать текст');
      if (errorEl) {
        errorEl.textContent = state.jsonError;
        errorEl.hidden = false;
      }
      showToast('Проверьте синтаксис JSON — изменения не применены.', 'error');
    }
  }

  function downloadJson() {
    const json = JSON.stringify(state.content, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const now = new Date();
    link.href = url;
    link.download = 'dentaplus-content-' + now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + '.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Файл JSON скачан.', 'ok');
  }

  function handleJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!DentaContent.isContent(parsed)) throw new Error('Файл не похож на контент сайта «Дента+»');
        state.content = parsed;
        state.jsonError = '';
        state.jsonDirty = false;
        state.conflict = null;
        state.dirty = true;
        state.openItems = new WeakSet();
        try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
        updateStatus('dirty', 'Есть несохранённые изменения');
        schedulePreview();
        renderTab();
        showToast('JSON загружен в черновик. Нажмите «Сохранить и опубликовать».', 'ok');
      } catch (error) {
        showToast('Не удалось загрузить JSON: ' + (error.message || 'ошибка чтения'), 'error');
      }
    };
    reader.onerror = () => showToast('Не удалось прочитать файл.', 'error');
    reader.readAsText(file, 'utf-8');
  }

  async function resetContent() {
    if (!window.confirm('Сбросить весь контент к исходному data/content.json? Неопубликованные изменения будут потеряны.')) return;
    try {
      const bundled = await DentaContent.fetchBundled();
      state.content = bundled;
      state.conflict = null;
      state.jsonError = '';
      state.jsonDirty = false;
      state.dirty = true;
      state.openItems = new WeakSet();
      try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
      updateStatus('dirty', 'Исходный контент · не опубликовано');
      schedulePreview();
      renderTab();
      showToast('Восстановлен исходный контент. Опубликуйте изменения, чтобы применить их на сайте.', 'ok');
    } catch (error) {
      showToast('Не удалось загрузить исходный контент: ' + (error.message || 'ошибка'), 'error');
    }
  }

  function restoreDraft() {
    if (!state.conflict) return;
    state.content = state.conflict;
    state.conflict = null;
    state.dirty = true;
    state.jsonError = '';
    try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
    updateStatus('dirty', 'Есть несохранённые изменения');
    schedulePreview();
    renderTab();
    showToast('Локальный черновик восстановлен.', 'ok');
  }

  function discardDraft() {
    if (!state.conflict) return;
    state.conflict = null;
    try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
    state.dirty = false;
    updateStatus('saved', 'Опубликовано на сайте');
    renderTab();
    schedulePreview();
    showToast('Продолжаем с опубликованной версией.', 'ok');
  }

  /* ======================================================================
     PREVIEW
     ====================================================================== */

  function sendPreview() {
    if (!state.previewLoaded || !el.previewIframe || !el.previewIframe.contentWindow) return;
    try {
      el.previewIframe.contentWindow.postMessage({ type: 'denta:preview', content: state.content }, '*');
    } catch (error) { /* ignore */ }
  }

  function ensurePreview(force) {
    if (!el.previewIframe) return;
    if (!state.previewLoaded || force) {
      state.previewLoaded = true;
      el.previewIframe.src = 'index.html?preview=1&t=' + Date.now();
    }
  }

  function updatePreviewLayout() {
    if (!el.previewFrame || !el.previewIframe) return;
    const frame = el.previewFrame;
    const iframe = el.previewIframe;
    const cw = frame.clientWidth;
    const ch = frame.clientHeight;
    if (cw < 60 || ch < 60) return;
    const pad = cw < 500 ? 8 : 12;
    const availW = cw - pad * 2;
    const availH = ch - pad * 2;

    if (state.previewMobile) {
      const mw = Math.min(390, availW);
      iframe.style.width = mw + 'px';
      iframe.style.height = availH + 'px';
      iframe.style.left = Math.round((cw - mw) / 2) + 'px';
      iframe.style.top = pad + 'px';
      iframe.style.transform = 'none';
      iframe.style.borderRadius = '26px';
      iframe.style.border = '6px solid #352A2D';
      return;
    }

    const scale = Math.min(1, availW / 1440);
    iframe.style.width = '1440px';
    iframe.style.height = Math.ceil(availH / scale) + 'px';
    iframe.style.left = Math.round(pad + Math.max(0, (availW - 1440 * scale) / 2)) + 'px';
    iframe.style.top = pad + 'px';
    iframe.style.transform = 'scale(' + scale + ')';
    iframe.style.borderRadius = (14 / scale) + 'px';
    iframe.style.border = '0';
  }

  function setPreviewOpen(open) {
    state.previewOpen = !!open;
    el.layout.classList.toggle('preview-open', state.previewOpen);
    if (el.togglePreview) el.togglePreview.setAttribute('aria-pressed', state.previewOpen ? 'true' : 'false');
    if (state.previewOpen) {
      ensurePreview(false);
      window.requestAnimationFrame(updatePreviewLayout);
      window.setTimeout(updatePreviewLayout, 120);
    }
  }

  function setPreviewMobile(mobile) {
    state.previewMobile = !!mobile;
    el.previewFrame.classList.toggle('is-mobile', state.previewMobile);
    $$('.preview-device [data-device]', el.previewPane).forEach((btn) => {
      btn.classList.toggle('is-active', (btn.getAttribute('data-device') === 'mobile') === state.previewMobile);
    });
    window.requestAnimationFrame(updatePreviewLayout);
  }

  /* ======================================================================
     PUBLISH
     ====================================================================== */

  async function publish() {
    if (state.publishing || !state.content) return;
    if (state.activeTab === 'json' && state.jsonDirty) {
      showToast('Сначала нажмите «Применить JSON» — в тексте есть неприменённые изменения.', 'error');
      return;
    }
    state.publishing = true;
    el.publishBtn.disabled = true;
    el.publishBtn.classList.add('is-busy');
    el.publishBtnText.textContent = 'Публикуем…';
    updateStatus('publishing', 'Публикуем на сайте…');
    try {
      await DentaContent.publishRemote(state.content);
      try { DentaContent.saveDraft(state.content); } catch (error) { /* ignore */ }
      state.dirty = false;
      state.source = 'remote';
      state.conflict = null;
      const now = new Date();
      updateStatus('saved', 'Опубликовано в ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes()));
      const banner = $('.af-banner', el.editorBody);
      if (banner) banner.remove();
      showToast('Готово! Изменения опубликованы на сайте.', 'ok');
    } catch (error) {
      try { DentaContent.saveDraft(state.content); } catch (saveError) { /* ignore */ }
      updateStatus('error', 'Не опубликовано · черновик сохранён');
      showToast('Не удалось опубликовать: ' + (error.message || 'ошибка сети') + '. Черновик сохранён в браузере — попробуйте ещё раз или скачайте JSON.', 'error');
    } finally {
      state.publishing = false;
      el.publishBtn.disabled = false;
      el.publishBtn.classList.remove('is-busy');
      el.publishBtnText.textContent = 'Сохранить и опубликовать';
    }
  }

  /* ======================================================================
     EVENT DELEGATION
     ====================================================================== */

  function onTabsClick(event) {
    const btn = event.target.closest('[data-tab]');
    if (!btn) return;
    const next = btn.getAttribute('data-tab');
    if (next === state.activeTab) return;
    if (state.activeTab === 'json' && state.jsonDirty) {
      if (!window.confirm('В JSON есть неприменённые изменения. Перейти в другой раздел без применения?')) return;
      state.jsonDirty = false;
    }
    state.activeTab = next;
    state.jsonError = '';
    renderTab();
  }

  function onEditorClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'clear-image') {
        const fieldWrap = actionEl.closest('.af-field[data-field-key]');
        if (fieldWrap) clearImageField(fieldWrap);
        return;
      }
      if (action === 'restore-draft') { restoreDraft(); return; }
      if (action === 'discard-draft') { discardDraft(); return; }
      if (action === 'json-apply') { applyJson(); return; }
      if (action === 'json-refresh') { state.jsonError = ''; state.jsonDirty = false; renderTab(); showToast('Текст обновлён из текущего контента.'); return; }
      if (action === 'download-json') { downloadJson(); return; }
      if (action === 'upload-json') { if (el.jsonUpload) { el.jsonUpload.value = ''; el.jsonUpload.click(); } return; }
      if (action === 'reset-content') { resetContent(); return; }
    }
    const listActionEl = event.target.closest('[data-list-action]');
    if (listActionEl) {
      handleListAction(listActionEl.getAttribute('data-list-action'), listActionEl);
    }
  }

  function onPreviewClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');
    if (action === 'preview-close') setPreviewOpen(false);
    else if (action === 'preview-refresh') ensurePreview(true);
    else if (action === 'preview-device') setPreviewMobile(actionEl.getAttribute('data-device') === 'mobile');
  }

  function bindEvents() {
    el.tabs.addEventListener('click', onTabsClick);
    el.editorBody.addEventListener('input', onEditorInput);
    el.editorBody.addEventListener('change', onEditorChange);
    el.editorBody.addEventListener('click', onEditorClick);
    el.previewPane.addEventListener('click', onPreviewClick);
    el.togglePreview.addEventListener('click', () => setPreviewOpen(!state.previewOpen));
    el.publishBtn.addEventListener('click', publish);
    el.jsonUpload.addEventListener('change', () => {
      const file = el.jsonUpload.files && el.jsonUpload.files[0];
      el.jsonUpload.value = '';
      if (file) handleJsonFile(file);
    });
    el.previewIframe.addEventListener('load', () => {
      if (!state.previewLoaded) return;
      window.setTimeout(sendPreview, 80);
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        publish();
      }
      if (event.key === 'Escape' && state.previewOpen && window.innerWidth < 1280) {
        setPreviewOpen(false);
      }
    });
    window.addEventListener('beforeunload', (event) => {
      if (!state.dirty || state.publishing) return;
      event.preventDefault();
      event.returnValue = '';
    });
    window.addEventListener('resize', () => {
      if (state.previewOpen) updatePreviewLayout();
    });
  }

  /* ======================================================================
     INIT
     ====================================================================== */

  async function init() {
    el = {
      layout: $('#admin-layout'),
      tabs: $('#admin-tabs'),
      editor: $('#admin-editor'),
      editorHead: $('#editor-head'),
      editorBody: $('#editor-body'),
      status: $('#save-status'),
      statusText: $('#save-status-text'),
      publishBtn: $('#publish-btn'),
      publishBtnText: $('#publish-btn-text'),
      togglePreview: $('#toggle-preview'),
      previewPane: $('#preview-pane'),
      previewFrame: $('#preview-frame'),
      previewIframe: $('#preview-iframe'),
      toast: $('#admin-toast'),
      jsonUpload: $('#json-upload')
    };

    bindEvents();
    setPreviewMobile(false);

    try {
      const remote = await DentaContent.fetchRemote(6500).catch(() => null);
      let draft = null;
      try { draft = DentaContent.loadDraft(); } catch (error) { draft = null; }

      if (remote && draft && JSON.stringify(remote.content) !== JSON.stringify(draft)) {
        state.content = remote.content;
        state.conflict = draft;
        state.source = 'remote';
        state.dirty = false;
      } else if (remote) {
        state.content = remote.content;
        state.source = 'remote';
        state.dirty = false;
      } else if (draft) {
        state.content = draft;
        state.source = 'draft';
        state.dirty = true;
      } else {
        state.content = await DentaContent.fetchBundled();
        state.source = 'bundled';
        state.dirty = false;
      }

      if (!DentaContent.isContent(state.content)) throw new Error('Контент не прошёл проверку');

      renderTab();
      if (state.source === 'bundled') {
        updateStatus('dirty', 'Исходный контент · ещё не опубликовано');
      } else if (state.dirty) {
        updateStatus('dirty', 'Локальный черновик · не опубликовано');
      } else {
        updateStatus('saved', 'Опубликовано на сайте');
      }
      if (window.innerWidth >= 1280) setPreviewOpen(true);
    } catch (error) {
      el.editorBody.innerHTML = '<div class="admin-loading">Не удалось загрузить контент: ' + esc(error.message || 'неизвестная ошибка') + '. Обновите страницу.</div>';
      updateStatus('error', 'Ошибка загрузки');
      console.error(error);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
