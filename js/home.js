(() => {
  const $ = (id) => document.getElementById(id);
  const tr = (zh, en) => (document.documentElement.lang.startsWith('zh') ? zh : en);
  const ext = location.protocol === 'chrome-extension:';
  const edge = navigator.userAgent.includes('Edg/');
  const url = location.href.split(/[?#]/)[0];
  const dialog = $('homeDialog');
  $('moreMenu').addEventListener('click', (e) => {
    if (e.target.closest('button') && !e.target.closest('#themeSwitcher')) $('moreMenu').hidePopover();
  });
  $('extraAdd').onclick = () => $('addBookmarkBtn').click();
  $('homeClose').onclick = () => dialog.close();
  async function copy(value) {
    const input = $('homeURL');
    input.value = value;
    try {
      await navigator.clipboard.writeText(value);
      $('homeStatus').textContent = tr(
        '已复制，最后一步请在浏览器设置中完成。',
        'Copied. Finish in browser settings.',
      );
    } catch {
      input.focus();
      input.select();
      $('homeStatus').textContent = tr(
        '请按 ⌘C 或 Ctrl+C 复制选中的地址。',
        'Copy the selected address with Cmd/Ctrl+C.',
      );
    }
  }
  $('copyHome').onclick = () => copy(url);
  $('setHome').onclick = () => {
    $('homeStatus').textContent = '';
    $('homeURL').value = url;
    $('homeIntro').textContent = ext
      ? tr(
          '新标签页已由扩展提供。固定扩展图标后，也能随时一键回到这里。',
          'New tabs use this extension. Pin its toolbar icon for one-click access.',
        )
      : tr(
          '复制此页地址后，在浏览器设置中粘贴并保存。安装扩展可自动替换新标签页。',
          'Paste this address in your browser settings. Installing the extension replaces the new tab page.',
        );
    $('appearanceHint').textContent = ext
      ? tr('开启「显示主页按钮」，选择「新标签页」。', 'Enable Show home button and select New Tab page.')
      : tr(
          '在「外观」中开启主页按钮，选择自定义网址，粘贴主页地址。',
          'Under Appearance, show the home button and enter the copied URL.',
        );
    $('startupHint').textContent = ext
      ? tr('在「启动时」选择「打开新标签页」。', 'Under On startup, choose Open the New Tab page.')
      : tr(
          '在「启动时」选择打开特定网页，添加刚复制的地址。',
          'Under On startup, choose a specific page and add the copied URL.',
        );
    const routes = [
      ['homeAppearance', edge ? 'startHomeNTP' : 'appearance', tr('主页按钮', 'Home button')],
      ['homeStartup', edge ? 'startHomeNTP' : 'onStartup', tr('启动页', 'Startup page')],
    ];
    for (const [id, route, label] of routes) {
      const path = (edge ? 'edge' : 'chrome') + '://settings/' + route;
      if (!ext) {
        const heading = document.createElement('strong');
        heading.id = id;
        heading.textContent = label;
        $(id).replaceWith(heading);
        continue;
      }
      $(id).textContent = label + ' ↗';
      $(id).onclick = async () => {
        try {
          await chrome.tabs.create({ url: path });
        } catch {
          await copy(path);
        }
      };
    }
    dialog.showModal();
    if (!ext) copy(url);
  };
})();
