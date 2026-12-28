/*!
 * Виджет онлайн-записи «Запись онлайн» — универсальный встраиваемый скрипт для любого сайта.
 *
 * Встроенный блок:
 *   <script src="https://<адрес-приложения>/widget.js" data-company="slug"></script>
 *
 * Плавающая кнопка (открывает запись в модальном окне):
 *   <script src="https://<адрес-приложения>/widget.js" data-company="slug" data-mode="button"></script>
 *
 * Атрибуты:
 *   data-company   — slug компании (обязательный)
 *   data-mode      — inline (по умолчанию) | button
 *   data-height    — начальная высота блока, px (по умолчанию 720)
 *   data-radius    — скругление углов блока, px (по умолчанию 16)
 *   data-label     — текст плавающей кнопки (по умолчанию «Записаться онлайн»)
 *   data-position  — right | left для кнопки (по умолчанию right)
 *   data-color     — цвет кнопки (по умолчанию #3d6bff)
 *   data-base      — адрес приложения, если скрипт раздаётся с другого домена
 *   data-target    — id элемента, куда вставить блок (иначе — сразу после скрипта)
 */
(function () {
  'use strict';

  var script =
    document.currentScript ||
    (function () {
      var list = document.querySelectorAll('script[src*="widget.js"]');
      return list.length ? list[list.length - 1] : null;
    })();
  if (!script) return;

  function attr(name, fallback) {
    var v = script.getAttribute(name);
    return v === null || v === '' ? fallback : v;
  }

  var company = String(attr('data-company', '')).trim();
  if (!company) {
    if (window.console) {
      console.warn('[booking-widget] Укажите data-company — slug компании в приложении.');
    }
    return;
  }

  // Базовый адрес приложения: из src скрипта (…/widget.js → …/) или data-base
  var base = String(attr('data-base', '')).trim();
  if (base) {
    base = base.replace(/\/+$/, '') + '/';
  } else if (script.src) {
    try {
      base = new URL('.', script.src).href;
    } catch (e) {
      base = window.location.origin + '/';
    }
  } else {
    base = window.location.origin + '/';
  }

  // Адрес API можно передать через data-api (или ?api=... на странице-владельце);
  // без него приложение использует адрес, заданный при сборке.
  var api = String(attr('data-api', '')).trim();
  if (!api) {
    try {
      api = String(new URLSearchParams(window.location.search).get('api') || '').trim();
    } catch (e) {
      api = '';
    }
  }

  var widgetUrl = base + 'index.html?widget=1&company=' + encodeURIComponent(company);
  if (api) widgetUrl += '&api=' + encodeURIComponent(api);
  var mode = String(attr('data-mode', 'inline')).toLowerCase();
  var initialHeight = parseInt(attr('data-height', '720'), 10);
  if (!isFinite(initialHeight) || initialHeight < 200) initialHeight = 720;
  var radius = parseInt(attr('data-radius', '16'), 10);
  if (isNaN(radius) || radius < 0) radius = 16;

  var HEIGHT_MESSAGE = 'booking-widget:height';

  function createFrame(autoHeight) {
    var frame = document.createElement('iframe');
    frame.src = widgetUrl;
    frame.title = 'Онлайн-запись';
    frame.setAttribute('allow', 'clipboard-write');
    frame.style.width = '100%';
    frame.style.border = '0';
    frame.style.display = 'block';
    frame.style.background = '#f2f5fb';

    if (autoHeight) {
      frame.style.height = initialHeight + 'px';
      window.addEventListener('message', function (event) {
        if (event.source !== frame.contentWindow) return;
        var data = event.data;
        if (!data || data.type !== HEIGHT_MESSAGE) return;
        var h = Number(data.height);
        if (!isFinite(h) || h <= 0) return;
        frame.style.height = Math.max(240, Math.ceil(h)) + 'px';
      });
    } else {
      frame.style.height = '100%';
    }
    return frame;
  }

  if (mode === 'inline') {
    var wrapper = document.createElement('div');
    wrapper.setAttribute('data-booking-widget', company);
    wrapper.style.width = '100%';
    var frame = createFrame(true);
    frame.style.borderRadius = radius + 'px';
    wrapper.appendChild(frame);

    var targetId = attr('data-target', '');
    var target = targetId ? document.getElementById(targetId) : null;
    if (target) {
      target.appendChild(wrapper);
    } else if (script.parentNode) {
      script.parentNode.insertBefore(wrapper, script.nextSibling);
    } else {
      document.body.appendChild(wrapper);
    }
    return;
  }

  if (mode === 'button') {
    var color = String(attr('data-color', '#3d6bff')).trim() || '#3d6bff';
    var label = String(attr('data-label', 'Записаться онлайн')).trim() || 'Записаться онлайн';
    var position = String(attr('data-position', 'right')).toLowerCase() === 'left' ? 'left' : 'right';

    var style = document.createElement('style');
    style.textContent =
      '.bkw-fab{position:fixed;bottom:20px;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;' +
      'padding:14px 20px;border:0;border-radius:999px;background:' + color + ';color:#fff;' +
      'font:600 15px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;cursor:pointer;' +
      'box-shadow:0 10px 28px rgba(20,35,90,.35);}' +
      '.bkw-fab.bkw-right{right:20px;}' +
      '.bkw-fab.bkw-left{left:20px;}' +
      '.bkw-overlay{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;' +
      'background:rgba(15,20,40,.55);padding:16px;}' +
      '.bkw-dialog{position:relative;width:100%;max-width:480px;height:min(760px,92vh);background:#fff;' +
      'border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(10,20,50,.4);}' +
      '.bkw-dialog iframe{display:block;width:100%;height:100%;border:0;}' +
      '.bkw-close{position:absolute;top:8px;right:8px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;' +
      'background:rgba(22,26,38,.72);color:#fff;font:20px/34px Arial,sans-serif;cursor:pointer;text-align:center;}';
    document.head.appendChild(style);

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'bkw-fab bkw-' + position;
    fab.textContent = label;
    document.body.appendChild(fab);

    var overlay = null;
    var previouslyFocused = null;

    function closeModal() {
      if (!overlay) return;
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      overlay = null;
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    }

    function onKeyDown(event) {
      if (event.key === 'Escape' || event.key === 'Esc') closeModal();
    }

    function openModal() {
      if (overlay) return;
      previouslyFocused = document.activeElement;
      overlay = document.createElement('div');
      overlay.className = 'bkw-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Онлайн-запись');

      var dialog = document.createElement('div');
      dialog.className = 'bkw-dialog';
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'bkw-close';
      close.setAttribute('aria-label', 'Закрыть');
      close.textContent = '×';
      close.addEventListener('click', closeModal);

      dialog.appendChild(close);
      dialog.appendChild(createFrame(false));
      overlay.appendChild(dialog);
      overlay.addEventListener('click', function (event) {
        if (event.target === overlay) closeModal();
      });
      document.body.appendChild(overlay);
      document.addEventListener('keydown', onKeyDown);
      close.focus();
    }

    fab.addEventListener('click', openModal);
  }
})();
