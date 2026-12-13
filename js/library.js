// Local backups intentionally carry no Chrome write capability.
window.Library = (() => {
  function web(value) {
    try {
      const u = new URL(value);
      return typeof value === 'string' && /^https?:$/.test(u.protocol) && !u.username && !u.password;
    } catch {
      return false;
    }
  }
  function validate(data) {
    if (!Array.isArray(data) || !data.length) throw Error('Invalid backup');
    const ids = new Set();
    const unique = (id) => {
      if (typeof id !== 'string' || !id || ids.has(id)) throw Error('Invalid or duplicate ID');
      ids.add(id);
      return /^(chrome_|cbm_)/.test(id) ? crypto.randomUUID() : id;
    };
    const rows = data.map((c) => {
      if (typeof c.name !== 'string' || !Array.isArray(c.items)) throw Error('Invalid group');
      return {
        id: unique(c.id),
        name: c.name,
        nameZh: String(c.nameZh || c.name),
        en: String(c.en || ''),
        accent: /^#[0-9a-f]{6}$/i.test(c.accent) ? c.accent : '#6366F1',
        scene: ['ops', 'web3', 'ai'].includes(c.scene) ? c.scene : 'ops',
        items: c.items.map((i) => {
          if (!web(i.url) || typeof i.title !== 'string') throw Error('Invalid bookmark');
          return {
            id: unique(i.id),
            url: i.url,
            title: i.title,
            subtitle: String(i.subtitle || ''),
            pinned: !!i.pinned,
            tags: Array.isArray(i.tags) ? i.tags.map(String) : [],
          };
        }),
      };
    });
    if (!rows.some((c) => c.items.length)) throw Error('Empty backup');
    return rows;
  }
  return { web, validate };
})();
