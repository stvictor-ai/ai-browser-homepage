const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict'),
  root = process.env.TEST_ROOT || process.cwd();
(async () => {
  const ctx = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    headless: true,
    args: ['--disable-extensions-except=' + root, '--load-extension=' + root, '--lang=zh-CN'],
    locale: 'zh-CN',
    viewport: { width: 1280, height: 800 },
  });
  try {
    const p = ctx.pages()[0],
      errors = [];
    ctx.setDefaultTimeout(4000);
    ctx.on('page', watch);
    watch(p);
    function watch(page) {
      page.on('pageerror', (e) => {
        console.log(e.message);
        errors.push(e.message);
      });
    }
    const click = (s) => p.click(s),
      fill = (s, v) => p.fill(s, v),
      wait = (s) => p.waitForSelector(s);
    p.on('dialog', (d) => d.accept());
    await p.goto('chrome://newtab/');
    await p.waitForTimeout(500);
    assert(await p.evaluate(() => !!chrome.bookmarks));
    if (await p.isVisible('#closeOnboardingBtn')) await click('#closeOnboardingBtn');
    await click('#setHome');
    if (process.env.CAPTURE) await p.screenshot({ path: root + '/assets/home.png' });
    for (const [button, route] of [
      ['homeAppearance', 'appearance'],
      ['homeStartup', 'onStartup'],
    ]) {
      const [tab] = await Promise.all([ctx.waitForEvent('page'), click('#' + button)]);
      await tab.waitForURL('chrome://settings/' + route + '*');
      console.log('Opened', tab.url());
      await tab.close();
    }
    await click('#homeClose');
    async function add(title, remote = false) {
      await click('#addBookmarkBtn');
      await fill('#bmTitleInput', title);
      await fill('#bmUrlInput', 'https://example.org/' + title);
      if (remote) await p.check('#writeChrome');
      await click('#bmModalForm button[type=submit]');
      await p.waitForSelector('#bmModalForm', { state: 'hidden' });
    }
    await add('Local');
    await add('ChromeTest', true);
    await wait('[data-pin-id^="cbm_"]');
    await p.locator('[data-pin-id^="cbm_"]').evaluate((el) => el.click());
    await p.reload();
    await wait('[data-pin-id^="cbm_"]');
    assert.equal(await p.locator('[data-pin-id^="cbm_"].pinned').count(), 0);
    assert((await p.innerText('#bentoGrid')).includes('Local'));
    await p.locator('[data-edit-id^="cbm_"]').evaluate((el) => el.click());
    await fill('#bmTitleInput', 'NewTitle');
    await click('#bmModalForm button[type=submit]');
    await wait('.bm-title:text("NewTitle")');
    await p.locator('[data-edit-id^="cbm_"]').evaluate((el) => el.click());
    await click('#bmDeleteBtn');
    await p.waitForSelector('[data-pin-id^="cbm_"]', { state: 'detached' });
    assert.equal(await p.locator('.bm-item').count(), 1);
    console.log('MV3 create/update/delete, local persistence & pins OK');
    const sibling = await ctx.newPage();
    await sibling.goto(p.url());
    await sibling.waitForSelector('.bm-title:text("Local")');
    await add('Second');
    await sibling.waitForSelector('.bm-title:text("Second")');
    await sibling.close();
    await add('HideMe', true);
    await wait('[data-edit-id^="cbm_"]');
    await p.locator('[data-edit-id^="cbm_"]').evaluate((el) => el.click());
    await click('#hideChrome');
    await wait('#restoreChrome');
    await click('#restoreChrome');
    await wait('.bm-title:text("HideMe")');
    console.log('Cross-tab update, hide and restore OK');
    const outbound = [];
    await p.route(/^https?:/, (r) => {
      outbound.push(r.request().url());
      r.abort();
    });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (value) => {
            window.copied = value;
          },
        },
      }),
    );
    await p.goto('file://' + root + '/index.html');
    assert(!(await p.isVisible('#closeOnboardingBtn')));
    await click('#setHome');
    assert((await p.inputValue('#homeURL')).startsWith('file://'));
    assert.equal(await p.evaluate(() => window.copied), p.url());
    await click('#homeClose');
    await p.mouse.move(2, 2);
    await p.waitForTimeout(450);
    assert.equal(outbound.length, 0);
    if (process.env.CAPTURE) await p.screenshot({ path: root + '/assets/preview.png' });
    assert(
      await p.evaluate(
        () => new Set([...document.querySelectorAll('.engine-pill')].map((el) => el.offsetTop)).size === 1,
      ),
    );
    await click('#openStudio');
    await p.check('#widgets .widget-row:nth-child(4) input');
    await p.click('#widgets .widget-row:nth-child(4) button');
    if (process.env.CAPTURE) await p.screenshot({ path: root + '/assets/studio.png' });
    await click('#studioClose');
    await p.reload();
    await wait('#zones');
    assert.equal(
      await p.evaluate(() => JSON.parse(localStorage.cmdtab_v1_config).layout.order[2]),
      'zones',
    );
    await p.setViewportSize({ width: 390, height: 844 });
    if (process.env.CAPTURE) await p.screenshot({ path: root + '/assets/mobile.png', fullPage: false });
    await p.setViewportSize({ width: 1280, height: 800 });
    await add('Test');
    await click('#moreBtn');
    await click('#openOnboardingBtn');
    await click('[data-preset-pick="minimal_zen"]');
    await click('#applyOnboardingBtn');
    assert((await p.innerText('#bentoGrid')).includes('Test'));
    console.log('Offline, layout, presets OK');
    await click('#openSettingsBtn');
    await p.selectOption('#setAiProviderSelect', 'ollama');
    await click('#saveSettingsBtn');
    await p.evaluate(() => {
      window.calls = [];
      window.fetch = async (url, options) => {
        const payload = JSON.parse(options.body);
        calls.push(payload);
        const content = payload.messages.at(-1).content.includes('numeric indexes') ? '[0]' : '**Hello**';
        return new Response(JSON.stringify({ message: { content } }));
      };
    });
    await fill('#commandInput', '/ask hi');
    await p.press('#commandInput', 'Enter');
    await wait('#inlineAiBody strong');
    await fill('#follow', 'test');
    await p.press('#follow', 'Enter');
    await wait(
      '#inlineAiBody strong:nth-match(2)'.replace('strong:nth-match(2)', 'div:nth-child(4) strong'),
    );
    assert.equal(await p.evaluate(() => calls[1].messages.length), 4);
    await fill('#commandInput', '/find my site');
    await p.press('#commandInput', 'Enter');
    await wait('#inlineAiBody a');
    console.log('AI mock multi turn, markdown and search OK');
    await click('#resetChat');
    await click('#openStudio');
    const [download] = await Promise.all([p.waitForEvent('download'), click('#shareLayout')]);
    const file = await download.path(),
      template = JSON.parse(require('fs').readFileSync(file));
    assert.deepEqual(Object.keys(template), ['format', 'theme', 'layout']);
    await click('#resetLayout');
    await p.setInputFiles('#readLayout', file);
    await p.waitForFunction(() => !document.querySelector('#zones').hidden);
    await click('#studioClose');
    const upload = async (name, data) =>
      p.setInputFiles('#importFileInput', {
        name,
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify(data)),
      });
    const prev = await p.evaluate(() => localStorage.cmdtab_v1_data);
    await upload('bad.json', [{}]);
    await p.waitForTimeout(200);
    assert.equal(await p.evaluate(() => localStorage.cmdtab_v1_data), prev);
    await upload('good.json', [
      { name: 'Group', id: 'local', items: [{ id: 'bk', title: 'Restored', url: 'https://example.com/' }] },
    ]);
    await wait('.bm-title:text("Restored")');
    await click('#undoLocal');
    await wait('.bm-title:text("Test")');
    console.log('Layout round trip, invalid backup, restore and undo OK');
    await p.evaluate(() => {
      window.fetch = async () =>
        new Response(
          JSON.stringify({
            message: { content: JSON.stringify([{ index: 0, group: 'GroupOne', description: 'NewText' }]) },
          }),
        );
    });
    await click('#aiSort');
    await wait('#inlineAiBody button');
    assert.equal(await p.locator('.cat-title:text("GroupOne")').count(), 0);
    await click('#inlineAiBody button');
    await wait('.cat-title:text("GroupOne")');
    await click('#undoLocal');
    console.log('AI preview and apply OK');
    if (process.env.CAPTURE) {
      await p.setViewportSize({ width: 440, height: 280 });
      await p.goto('file://' + root + '/store/promo.html');
      await p.screenshot({ path: root + '/store/promo.png' });
    }
    assert.deepEqual(errors, []);
  } finally {
    await ctx.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
