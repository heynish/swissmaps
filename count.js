// Counts visits with Google Analytics. Switzerland asks for a clear note and a way to say no, the EU asks for a yes before any cookie.
// So people in Switzerland see one short note, people in the rest of Europe are not counted, and everybody can switch it off on the front page.
(() => {
  const ID = 'G-RKQ4CP148N', KEY = 'count'; // ID from Google Analytics, property Swiss Maps. Empty means nobody is counted
  const get = () => { try { return localStorage.getItem(KEY) } catch { return 'no' } }, put = v => { try { localStorage.setItem(KEY, v) } catch { } };
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '', swiss = zone === 'Europe/Zurich';
  const europe = /^(Europe|Arctic)\/|^Atlantic\/(Azores|Madeira|Canary|Faroe|Faeroe|Reykjavik)|^Asia\/(Nicosia|Famagusta)/.test(zone);
  const off = document.getElementById('count'); // the switch on the front page
  if (off) { const say = () => { off.textContent = get() === 'no' ? 'Your visits are not counted.' : 'Do not count my visits' }; if (!ID) off.parentElement.hidden = true; else { say(); off.onclick = () => { put('no'); window['ga-disable-' + ID] = true; say(); note?.remove() } } }
  let note, on = false;
  if (!ID || location.hostname !== 'swissmaps.org' || !zone || europe && !swiss || get() === 'no') return;
  const start = () => { if (on || get() === 'no') return; on = true; window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments) };
    gtag('js', new Date()); gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false }); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.append(s) };
  if (!swiss || get() === 'yes') return start();
  note = document.createElement('div'); note.setAttribute('role', 'region'); note.setAttribute('aria-label', 'About counting visits');
  note.style.cssText = 'position:fixed;z-index:9999;left:50%;bottom:16px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:12px 14px 12px 18px;border-radius:12px;background:#fff;color:#14203f;font:400 16px/1.4 system-ui,sans-serif;box-shadow:0 6px 30px rgba(0,0,0,.35)';
  note.innerHTML = '<span style="flex:1 1 260px;max-width:400px">We count visits with Google Analytics, which uses cookies.</span><button>Do not count me</button><button>OK</button>';
  const [no, ok] = note.querySelectorAll('button'), look = 'font:600 16px/1 system-ui,sans-serif;padding:12px 14px;border-radius:8px;border:0;cursor:pointer;margin:0;min-height:44px;width:auto;';
  no.style.cssText = look + 'background:#e6eaf5;color:#14203f'; ok.style.cssText = look + 'background:#14203f;color:#fff';
  no.onclick = () => { put('no'); note.remove() }; ok.onclick = () => { put('yes'); note.remove(); start() };
  // time to read it and say no before anything is counted
  document.body.append(note); setTimeout(() => { if (note.isConnected) start() }, 10000);
})();
