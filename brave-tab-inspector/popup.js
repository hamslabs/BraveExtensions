function getHostname(url) {
  try { return new URL(url).hostname; } catch { return null; }
}

function makeTabItem(tab, showAudioBadge) {
  const item = document.createElement('div');
  item.className = 'tab-item';
  item.title = tab.url || '';

  if (tab.favIconUrl) {
    const img = document.createElement('img');
    img.src = tab.favIconUrl;
    img.onerror = () => img.replaceWith(makeFaviconPlaceholder());
    item.appendChild(img);
  } else {
    item.appendChild(makeFaviconPlaceholder());
  }

  const title = document.createElement('span');
  title.className = 'tab-title';
  title.textContent = tab.title || tab.url || '(untitled)';
  item.appendChild(title);

  if (showAudioBadge && tab.audible) {
    const badge = document.createElement('span');
    badge.className = 'audio-badge';
    badge.textContent = '♫';
    item.appendChild(badge);
  }

  item.addEventListener('click', () => {
    chrome.tabs.update(tab.id, { active: true });
    chrome.windows.update(tab.windowId, { focused: true });
    window.close();
  });
  return item;
}

function makeFaviconPlaceholder() {
  const div = document.createElement('div');
  div.className = 'favicon-placeholder';
  return div;
}

chrome.tabs.query({}, (tabs) => {
  const root = document.getElementById('root');

  // Audio tabs
  const h1 = document.createElement('h2');
  h1.textContent = 'Playing Audio';
  root.appendChild(h1);

  const audioTabs = tabs.filter(t => t.audible);
  if (audioTabs.length === 0) {
    const e = document.createElement('div');
    e.className = 'empty';
    e.textContent = 'No tabs currently playing audio';
    root.appendChild(e);
  } else {
    audioTabs.forEach(t => root.appendChild(makeTabItem(t, true)));
  }

  // Same-site groups
  const h2 = document.createElement('h2');
  h2.textContent = 'Same-Site Tabs';
  root.appendChild(h2);

  const byHost = {};
  for (const tab of tabs) {
    const host = getHostname(tab.url);
    if (!host || host === 'newtab') continue;
    if (!byHost[host]) byHost[host] = [];
    byHost[host].push(tab);
  }

  const groups = Object.entries(byHost)
    .filter(([, ts]) => ts.length > 1)
    .sort((a, b) => b[1].length - a[1].length);

  if (groups.length === 0) {
    const e = document.createElement('div');
    e.className = 'empty';
    e.textContent = 'No sites with multiple open tabs';
    root.appendChild(e);
  } else {
    for (const [host, groupTabs] of groups) {
      const group = document.createElement('div');
      group.className = 'site-group';

      const header = document.createElement('div');
      header.className = 'site-header';
      const domain = document.createElement('span');
      domain.className = 'domain';
      domain.textContent = host;
      const count = document.createElement('span');
      count.className = 'count';
      count.textContent = groupTabs.length;
      header.appendChild(domain);
      header.appendChild(count);
      group.appendChild(header);

      groupTabs.forEach(t => group.appendChild(makeTabItem(t, false)));
      root.appendChild(group);
    }
  }
});
