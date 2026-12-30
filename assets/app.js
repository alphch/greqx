(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Seam between the render and its text version.

  const duo = $('#duo');
  const seam = $('#seam');
  if (duo && seam) {
    const sync = () => {
      duo.style.setProperty('--seam', seam.value + '%');
      const v = Math.round(seam.value);
      seam.setAttribute('aria-valuetext', 'портрет ' + v + '%, текст ' + (100 - v) + '%');
    };
    seam.addEventListener('input', sync);
    sync();
  }

  // Project previews.

  const PROJECTS = {
    pcmx: {
      name: 'pcmx',
      lang: 'C++',
      color: '#e9a25f',
      glyph: 'C++',
      short: 'Музыкальный плеер с поддержкой папок-плейлистов.',
      poster: 'Квадратный аудиоплеер для Linux на Qt 6.',
      text: 'Минималистичный квадратный аудиоплеер для Linux на Qt 6 Quick/QML. Папки добавляются как плейлисты; поддерживаются MP3, FLAC, OGG, Opus, M4A, AAC и WAV. Собирается скриптом build.sh.'
    },
    midia: {
      name: 'midia',
      lang: 'Python',
      color: '#e3c25a',
      glyph: 'Py',
      short: 'Трансформер, который пишет фортепианные лупы в стиле старых игр.',
      poster: '8–16 тактов фортепиано в стиле старых игр.',
      text: 'Маленький трансформер-декодер: 4 слоя, ширина 256, 4 головы, контекст 1024, около 3,34 млн параметров. Учится с нуля на локальной коллекции MIDI и пишет лупы на 8–16 тактов.'
    },
    overwinlay: {
      name: 'overwinlay',
      lang: 'C++',
      color: '#e9a25f',
      glyph: 'C++',
      short: 'Оверлей для Windows с виджетами поверх всех окон.',
      poster: 'Виджеты на HTML, CSS и JavaScript поверх всех окон.',
      text: 'Виджеты на HTML, CSS и JavaScript живут поверх окон через WebView2. Программа сидит в системном трее и показывается или прячется по глобальному хоткею.'
    },
    gorrent: {
      name: 'gorrent',
      lang: 'Go',
      color: '#69c9d6',
      glyph: 'Go',
      short: 'Терминальный торрент-клиент.',
      poster: 'Торрент-клиент в терминале на Go и bubbletea.',
      text: 'Один бинарник с интерфейсом на bubbletea. Понимает magnet-ссылки и .torrent, умеет паузу, очередь, лимиты скорости и сидирование; список раздач переживает перезапуск.'
    },
    '32tun': {
      name: '32tun',
      lang: 'C++',
      color: '#e9a25f',
      glyph: 'C++',
      short: 'Крошечный VPN-клиент для Windows.',
      poster: 'VPN для Windows: системный прокси и TUN.',
      text: 'Забирает подписку и понимает vless, vmess, trojan и ss. Умеет системный прокси и TUN-режим с DNS over HTTPS; для TUN перезапускается с правами администратора.'
    },
    shareq: {
      name: 'shareq',
      lang: 'C++',
      color: '#e9a25f',
      glyph: 'C++',
      short: 'Раздаёт файлы по QR-коду.',
      poster: 'Перетащи файл на exe и получи QR-код.',
      text: 'Перетащи файл на exe: ShareQ поднимает HTTP-сервер в локальной сети, печатает QR-код в терминале и ждёт. Телефон открывает ссылку и скачивает файл.'
    },
    pathfinder: {
      name: 'pathfinder',
      lang: 'Go',
      color: '#69c9d6',
      glyph: 'Go',
      short: 'Консольный визуализатор поиска пути.',
      poster: 'Четыре алгоритма поиска пути в терминале.',
      text: 'Сетка с препятствиями, стартом и финишем. Четыре алгоритма: A*, BFS, DFS и Dijkstra; путь рисуется прямо в терминале по шагам.'
    }
  };
  const PROJECT_ORDER = ['pcmx', 'midia', 'overwinlay', 'gorrent', '32tun', 'shareq', 'pathfinder'];

  const list = $('#proj-list');
  if (list) {
    const pvMedia = $('#pv-media');
    const pvText = $('#pv-text');
    const pvUrl = $('#pv-url');
    let current = null;

    const renderPreview = (id) => {
      const p = PROJECTS[id];
      if (!p) return;
      const poster = document.createElement('div');
      poster.className = 'poster';
      poster.style.setProperty('--pc', p.color);

      const top = document.createElement('span');
      top.className = 'poster-top';
      top.textContent = p.lang;

      const glyph = document.createElement('span');
      glyph.className = 'poster-glyph';
      glyph.setAttribute('aria-hidden', 'true');
      glyph.textContent = p.glyph;

      const bottom = document.createElement('div');
      bottom.className = 'poster-bottom';
      const name = document.createElement('strong');
      name.textContent = p.name;
      const desc = document.createElement('span');
      desc.textContent = p.poster;
      bottom.append(name, desc);

      poster.append(top, glyph, bottom);
      pvMedia.replaceChildren(poster);
      pvText.textContent = p.text;
      pvUrl.textContent = 'github.com/greqx/' + p.name;
    };

    const rows = Array.from(list.querySelectorAll('[data-project]'));
    const markCurrent = (id) => rows.forEach((r) => r.classList.toggle('is-current', r.dataset.project === id));

    const select = (target) => {
      const row = target.closest('[data-project]');
      if (!row) return;
      const id = row.dataset.project;
      if (id === current) return;
      current = id;
      markCurrent(id);
      renderPreview(id);
    };

    list.addEventListener('pointermove', (e) => select(e.target));
    list.addEventListener('focusin', (e) => select(e.target));
    list.addEventListener('click', (e) => select(e.target));
    renderPreview('pcmx');
    current = 'pcmx';
    markCurrent('pcmx');
  }

  // midia demo player.

  const audio = $('#midia-audio');
  const tracks = Array.from(document.querySelectorAll('.track'));
  if (audio && tracks.length) {
    tracks.forEach((btn) => {
      btn.addEventListener('click', () => {
        tracks.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        const src = btn.dataset.src;
        if (audio.getAttribute('src') !== src) {
          audio.src = src;
          audio.load();
        } else {
          audio.currentTime = 0;
        }
        const started = audio.play();
        if (started && typeof started.catch === 'function') started.catch(() => {});
      });
    });
  }

  // Terminal.

  const termBody = $('#term-body');
  const termOut = $('#term-out');
  const termForm = $('#term-form');
  const termInput = $('#term-input');
  if (termBody && termOut && termForm && termInput) {
    const PROMPT = '<span class="p-user">greg</span><span class="p-at">@</span><span class="p-host">greqx</span><span class="p-at">:</span><span class="p-path">~</span><span class="p-at">$</span>';

    const FILES = {
      'stack.txt': [
        'C++: системный уровень и основа',
        'Go: бэкенд, CLI и TUI',
        'Python: автоматизация, ML, скрипты'
      ],
      'projects.txt': PROJECT_ORDER.map((id) => {
        const p = PROJECTS[id];
        return p.name + ' (' + p.lang + '): ' + p.short;
      }),
      'contact.txt': [
        'email:  <a class="term-link" href="mailto:greqwx@icloud.com">greqwx@icloud.com</a>',
        'github: <a class="term-link" href="https://github.com/greqx" target="_blank" rel="noopener noreferrer">github.com/greqx</a>'
      ]
    };

    const HELP = [
      ['help', 'список команд'],
      ['whoami', 'коротко обо мне'],
      ['stack', 'языки и проекты'],
      ['ls', 'файлы в домашней папке'],
      ['cat &lt;файл&gt;', 'показать stack.txt, projects.txt или contact.txt'],
      ['projects', 'список проектов со ссылками'],
      ['neofetch', 'система и железо'],
      ['clear', 'очистить экран']
    ];

    const LOGO = [
      '0111111110',
      '1100000011',
      '1100000000',
      '1100000000',
      '1100011111',
      '1100000011',
      '1100000011',
      '1100000011',
      '0111111110'
    ];

    const NEOFETCH = [
      ['OS', 'Omarchy Linux (Arch)'],
      ['Host', 'B365M DS3H'],
      ['Shell', 'zsh 5.9'],
      ['DE', 'Hyprland'],
      ['WM', 'Hyprland (Wayland)'],
      ['Terminal', 'Ghostty'],
      ['CPU', 'Intel Core i3-9100F (4) @ 3.60GHz'],
      ['GPU', 'NVIDIA GeForce GTX 1650'],
      ['Memory', '16 ГБ'],
      ['Locale', 'ru_RU.UTF-8']
    ];

    const scrollTerm = () => {
      termBody.scrollTop = termBody.scrollHeight;
    };

    const append = (html, cls) => {
      const block = document.createElement('div');
      block.className = 'term-block' + (cls ? ' ' + cls : '');
      block.innerHTML = html;
      termOut.appendChild(block);
      scrollTerm();
    };

    const err = (msg) => '<span class="term-err">' + esc(msg) + '</span>';

    const neofetch = () => {
      const logo = LOGO.map((row) => Array.from(row).map((cell) => '<i' + (cell === '1' ? ' class="on"' : '') + '></i>').join('')).join('');
      const rows = NEOFETCH.map(([k, v]) => '<div class="ff-row"><span class="ff-k">' + esc(k) + '</span><span class="ff-v">' + esc(v) + '</span></div>').join('');
      return '<div class="ff"><div class="ff-logo" aria-hidden="true">' + logo + '</div><div class="ff-info">' +
        '<div class="ff-head">greg<span class="p-at">@</span>greqx</div>' +
        '<div class="ff-rule">-----------</div>' + rows + '</div></div>';
    };

    const run = (raw) => {
      const text = String(raw).trim();
      if (!text) return;

      if (text.toLowerCase() === 'clear') {
        termOut.replaceChildren();
        return;
      }

      append('<span class="term-prompt">' + PROMPT + '</span> <span class="cmd">' + esc(text) + '</span>', 'term-echo');

      const parts = text.split(/\s+/);
      const name = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ');

      switch (name) {
        case 'help':
          append(HELP.map(([c, d]) => '<div class="term-line term-help-row"><span class="term-help-cmd">' + c + '</span><span>' + d + '</span></div>').join(''));
          break;
        case 'whoami':
          append([
            'Привет! Я Greg, делаю программное обеспечение.',
            'В основном пишу на C++, ещё на Go и Python.',
            'Из нового: машинное обучение, прогресс уже есть.'
          ].map((line) => '<div class="term-line">' + esc(line) + '</div>').join(''));
          break;
        case 'stack':
          append(FILES['stack.txt'].map((line) => '<div class="term-line">' + esc(line) + '</div>').join(''));
          break;
        case 'ls':
          append('<div class="term-line">stack.txt   projects.txt   contact.txt</div>');
          break;
        case 'cat': {
          const file = arg.replace(/^\.\//, '').replace(/^~\//, '').replace(/\/+$/, '').toLowerCase();
          if (!file) {
            append(err('cat: не хватает имени файла. Например: cat stack.txt'));
          } else if (FILES[file]) {
            append(FILES[file].map((line) => '<div class="term-line">' + line + '</div>').join(''));
          } else {
            append(err('cat: ' + arg + ': файл не найден'));
          }
          break;
        }
        case 'projects':
          append(PROJECT_ORDER.map((id) => {
            const p = PROJECTS[id];
            return '<div class="term-line term-cmd-row"><a class="term-link" href="https://github.com/greqx/' + p.name + '" target="_blank" rel="noopener noreferrer">' + p.name + '</a> <span class="term-dim">' + esc(p.lang) + '</span>  ' + esc(p.short) + '</div>';
          }).join(''));
          break;
        case 'neofetch':
        case 'fastfetch':
        case 'ff':
          append(neofetch());
          break;
        case 'contact':
          append(FILES['contact.txt'].map((line) => '<div class="term-line">' + line + '</div>').join(''));
          break;
        case 'echo':
          append('<div class="term-line">' + esc(arg) + '</div>');
          break;
        default:
          append(err('команда не найдена: ' + name + '. Набери help.'));
      }
    };

    const history = [];
    let historyIndex = 0;

    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = termInput.value;
      termInput.value = '';
      const text = value.trim();
      if (text && history[history.length - 1] !== text) history.push(text);
      historyIndex = history.length;
      run(value);
      scrollTerm();
    });

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (historyIndex > 0) {
          historyIndex -= 1;
          termInput.value = history[historyIndex];
          requestAnimationFrame(() => termInput.setSelectionRange(termInput.value.length, termInput.value.length));
        }
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        if (historyIndex < history.length) {
          historyIndex += 1;
          termInput.value = historyIndex === history.length ? '' : history[historyIndex];
        }
        e.preventDefault();
      }
    });

    termBody.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const sel = window.getSelection();
      if (sel && String(sel).length > 0) return;
      termInput.focus({ preventScroll: true });
    });

    document.querySelectorAll('[data-cmd]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const cmd = el.dataset.cmd;
        $('#term').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        window.setTimeout(() => {
          run(cmd);
          termInput.focus({ preventScroll: true });
        }, reducedMotion ? 0 : 420);
      });
    });
  }
})();
