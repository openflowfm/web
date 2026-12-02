// open[flow] family links, for any page on openflow.fm. Reads ../apps.json (next to this file's folder).
//   <section data-family data-self="xlive"></section>  → "More from open[flow]": every other app, with its downloads
//   <a data-download="xlive" data-os="mac">            → href set to that app's download for that OS
//   <a data-download="xlive" data-os="auto">           → the download for the visitor's OS, label updated
// Links keep their static href (the releases page) if anything here fails.
const base = new URL('../', import.meta.url);
const os = /Win/.test(navigator.platform) ? 'windows' : /Mac/.test(navigator.platform) ? 'mac' : /Linux/.test(navigator.platform) ? 'linux' : '';
const OS = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };
const latest = new Map();

// Each download resolved to a URL: a fixed url, or an asset pattern matched in the release repo's latest release.
async function resolve(app) {
  const out = [];
  for (const d of app.downloads ?? []) {
    let url = d.url;
    if (!url && d.asset && app.release) {
      if (!latest.has(app.release)) latest.set(app.release, fetch(`https://api.github.com/repos/${app.release}/releases/latest`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
      const rel = await latest.get(app.release);
      url = (rel.assets ?? []).find((a) => new RegExp(d.asset, 'i').test(a.name))?.browser_download_url;
    }
    if (url) out.push({ ...d, url });
  }
  return out;
}

function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  for (const k of kids) if (k != null) e.append(k);
  return e;
}
const word = (name) => el('span', { className: 'wordmark' }, name, el('span', { className: 'flow', textContent: '[flow]' }));

async function main() {
  const family = await fetch(new URL('apps.json', base)).then((r) => r.json());
  const apps = await Promise.all(family.apps.map(async (a) => ({ ...a, dl: await resolve(a) })));
  const byId = Object.fromEntries(apps.map((a) => [a.id, a]));

  for (const a of document.querySelectorAll('a[data-download]')) {
    const app = byId[a.dataset.download];
    if (!app) continue;
    const want = a.dataset.os === 'auto' ? os : a.dataset.os;
    const d = app.dl.find((x) => x.os === want);
    if (!d) continue;
    a.href = d.url;
    if (a.dataset.os === 'auto') a.querySelector('[data-label]')?.replaceChildren(`Download for ${OS[d.os]}`);
    if (d.note) a.title = d.note;
  }

  for (const host of document.querySelectorAll('[data-family]')) {
    const others = apps.filter((a) => a.id !== host.dataset.self);
    if (!others.length) continue;
    // The section keeps its own heading; the cards go under it.
    host.querySelector('.apps')?.remove();
    host.append(el('div', { className: 'apps family' }, ...others.map((a) => el('article', { className: 'app' },
      el('a', { className: 'app-link', href: a.page },
        a.image ? el('figure', {}, el('img', { className: 'preview', src: new URL(a.image, base).href, alt: '', loading: 'lazy' })) : null,
        el('p', { className: 'app-status' }, el('span', { className: 'dot', style: `--channel:${a.colour}` }), a.dl.length ? a.dl.map((d) => d.label).join(' · ') : 'Open Source'),
        el('h3', {}, word(a.name)),
        el('p', { className: 'app-line', textContent: a.line }))))));
  }
}
main().catch(() => {});
