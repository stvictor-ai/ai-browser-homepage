// A widget owns one top-level element. Templates may reference registered IDs only.
window.Workspace = (() => {
  const registry = [
    ['command', '.command-section', '搜索与 AI', 'Search & AI'],
    ['dock', '.dock-section', '快捷访问', 'Quick links'],
    ['recent', '#recentBmSection', '最近收藏', 'Recent'],
    ['zones', '#zones', '世界时钟', 'World clock'],
    ['focus', '#focus', '今日重点', 'Daily focus'],
    ['market', '#marketStrip', '行情', 'Markets'],
    ['intel', '#intelSection', '双栏资讯', 'News'],
    ['library', '#bentoGrid', '书签分组', 'Bookmarks'],
  ];
  const ids = registry.map((r) => r[0]);
  const defaults = { order: ids, hidden: ['zones', 'focus'], columns: 2, opacity: 72, scale: 100 };
  const $ = (id) => document.getElementById(id);
  const clamp = (n, min, max, base) => (Number.isInteger(n) && n >= min && n <= max ? n : base);
  function sanitize(raw = {}) {
    const known = (list) => (Array.isArray(list) ? list.filter((id) => ids.includes(id)) : []);
    return {
      order: [...new Set([...known(raw.order), ...ids])],
      hidden: known(raw.hidden ?? defaults.hidden).filter((id) => id !== 'command'),
      columns: clamp(raw.columns, 1, 4, 2),
      opacity: clamp(raw.opacity, 20, 100, 72),
      scale: clamp(raw.scale, 80, 130, 100),
    };
  }
  function init({ config, save, tr, toast, theme, settings, onToggle }) {
    let layout = sanitize(config.layout);
    const dialog = $('studio');
    const find = (id) => registry.find((r) => r[0] === id);
    const widget = (id) => document.querySelector(find(id)[1]);
    function draw() {
      const footer = document.querySelector('.footer');
      layout.order.forEach((id) => {
        const el = widget(id);
        el.hidden = layout.hidden.includes(id);
        footer.before(el);
      });
      const style = document.documentElement.style;
      style.setProperty('--columns', layout.columns);
      style.setProperty('--panel-alpha', layout.opacity + '%');
      style.setProperty('--tile-space', layout.scale * 0.1 + 'px');
      $('zones').hidden = layout.hidden.includes('zones');
    }
    function clocks() {
      if ($('zones').hidden || document.hidden) return;
      $('zones').replaceChildren();
      for (const [city, zone] of [
        ['London', 'Europe/London'],
        ['上海', 'Asia/Shanghai'],
        ['New York', 'America/New_York'],
        ['Tokyo', 'Asia/Tokyo'],
      ]) {
        const item = document.createElement('span');
        const time = new Intl.DateTimeFormat('en-GB', {
          timeZone: zone,
          hour: '2-digit',
          minute: '2-digit',
        }).format();
        item.textContent = city + '  ' + time;
        $('zones').append(item);
      }
    }
    function update() {
      config.layout = layout;
      draw();
      clocks();
      save();
    }
    function move(id, to) {
      const list = layout.order;
      if (to < 0 || to >= list.length) return;
      list.splice(list.indexOf(id), 1);
      list.splice(to, 0, id);
      update();
      editor();
    }
    function editor() {
      const list = $('widgets');
      list.replaceChildren();
      layout.order.forEach((id, i) => {
        const row = document.createElement('div');
        row.className = 'widget-row';
        row.draggable = true;
        row.ondragstart = (e) => e.dataTransfer.setData('text/plain', id);
        row.ondragover = (e) => e.preventDefault();
        row.ondrop = (e) => {
          e.preventDefault();
          const name = e.dataTransfer.getData('text/plain');
          if (ids.includes(name)) move(name, i);
        };
        const label = document.createElement('span');
        label.textContent = '⠿  ' + tr(...find(id).slice(2));
        row.append(label);
        for (const [arrow, delta] of [
          ['↑', -1],
          ['↓', 1],
        ]) {
          const b = document.createElement('button');
          b.textContent = arrow;
          b.className = 'refresh-mini';
          b.onclick = () => move(id, i + delta);
          b.disabled = i + delta < 0 || i + delta >= ids.length;
          row.append(b);
        }
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = !layout.hidden.includes(id);
        check.disabled = id === 'command';
        check.setAttribute('aria-label', label.textContent);
        check.onchange = () => {
          layout.hidden = layout.hidden.filter((x) => x !== id);
          if (!check.checked) layout.hidden.push(id);
          update();
          onToggle(id);
        };
        row.append(check);
        list.append(row);
      });
      for (const key of ['columns', 'scale', 'opacity']) {
        const input = $(key);
        input.value = layout[key];
        input.nextElementSibling.textContent = input.value;
        input.oninput = () => {
          input.nextElementSibling.textContent = input.value;
          layout[key] = Number(input.value);
          update();
        };
      }
    }
    function open() {
      editor();
      dialog.showModal();
    }
    $('openStudio').onclick = open;
    $('studioClose').onclick = () => dialog.close();
    $('studioSettings').onclick = () => {
      dialog.close();
      settings();
    };
    $('resetLayout').onclick = () => {
      layout = sanitize();
      update();
      onToggle('market');
      onToggle('intel');
      editor();
    };
    $('shareLayout').onclick = () => {
      const data = { format: 'homepage-layout/2', theme: config.theme, layout: sanitize(layout) };
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      a.download = 'homepage-layout.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
    $('readLayout').onchange = async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        if (file.size > 16000) throw Error();
        const data = JSON.parse(await file.text());
        if (
          data.format !== 'homepage-layout/2' ||
          !Array.isArray(data.layout?.order) ||
          !['aurora', 'glacier', 'cyber', 'mocha'].includes(data.theme)
        )
          throw Error();
        if (
          !confirm(
            tr(
              '应用布局与配色？书签和联网设置保持不变。',
              'Use this layout and theme? Links and network settings stay unchanged.',
            ),
          )
        )
          return;
        layout = sanitize(data.layout);
        config.theme = data.theme;
        theme();
        update();
        onToggle('market');
        onToggle('intel');
        editor();
      } catch {
        dialog.close();
        toast(tr('无效的模板', 'Invalid template'));
      }
    };
    const key = 'focus_' + new Date().toDateString();
    $('dailyGoal').value = localStorage.getItem(key) || '';
    $('dailyGoal').oninput = (e) => localStorage.setItem(key, e.target.value);
    draw();
    clocks();
    setInterval(clocks, 30000);
    return {
      open,
      refresh() {
        layout = sanitize(config.layout);
        draw();
        clocks();
        if (dialog.open) editor();
      },
      enabled: (id) => !layout.hidden.includes(id),
    };
  }
  function register({ id, selector, zh, en }) {
    if (
      !/^[a-z][a-z0-9-]*$/.test(id) ||
      ids.includes(id) ||
      !document.querySelector(selector)?.matches('.app > section')
    )
      throw Error('Invalid widget');
    ids.push(id);
    defaults.hidden.push(id);
    registry.push([id, selector, zh, en]);
  }
  return { init, sanitize, register };
})();
