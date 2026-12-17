/* Theme, colour scheme, text size and motion, decided before first
   paint so the page never flashes the wrong colours. Standalone version
   of the site's preferences.js, minus the service worker — if you fork
   this, offline support is the one thing you'd add yourself. */
(() => {
  const root = document.documentElement;
  const read = (k, ok, d) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : d; } catch { return d; } };
  let theme = read('ib-theme', ['dark','light','system'], 'dark');
  let scheme = read('ib-scheme', ['default','phosphor','amber','solarized'], 'default');
  let textSize = read('ib-text-size', ['90','100','110','120'], '100');
  let motion = read('ib-motion', ['system','full','reduce'], 'system');
  const systemLight = matchMedia('(prefers-color-scheme: light)');
  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const light = () => theme === 'light' || (theme === 'system' && systemLight.matches);
  const reduced = () => motion === 'reduce' || (motion === 'system' && systemMotion.matches);
  function apply() {
    if (light()) root.dataset.theme = 'light'; else delete root.dataset.theme;
    if (scheme === 'default') delete root.dataset.scheme; else root.dataset.scheme = scheme;
    root.dataset.motion = reduced() ? 'reduce' : 'full';
    root.dataset.textSize = textSize;
    root.style.setProperty('--font-scale', String(Number(textSize) / 100));
    window.dispatchEvent(new Event('portfolio:preferences'));
  }
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  window.PortfolioPreferences = {
    get reduced() { return reduced(); },
    get textSize() { return textSize; },
    setTextSize(v) { if (!['90','100','110','120'].includes(v)) return; textSize = v; save('ib-text-size', v); apply(); },
    setTheme(v) { if (!['dark','light','system'].includes(v)) return; theme = v; save('ib-theme', v); apply(); },
    setScheme(v) { if (!['default','phosphor','amber','solarized'].includes(v)) return; scheme = v; save('ib-scheme', v); apply(); },
    setMotion(v) { if (!['system','full','reduce'].includes(v)) return; motion = v; save('ib-motion', v); apply(); }
  };
  systemLight.addEventListener('change', apply);
  systemMotion.addEventListener('change', apply);
  apply();
})();
