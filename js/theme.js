/* Theme registry (classic script, runs in <head> before paint).
   Add a profile = add an entry here + a data file in js/data/. */
(function () {
  var THEMES = {
    architect: {
      fonts: 'family=Familjen+Grotesk:wght@400..700&family=Hanken+Grotesk:wght@300;400;500;600',
      vars: { '--bg':'#e9e6df','--bg2':'#dcd8ce','--ink':'#14130f','--mute':'#6a665c','--line':'rgba(20,19,15,.18)','--accent':'#ff5a1f','--accent-ink':'#14130f','--card':'#f3f1ec',
        '--f-display':"'Familjen Grotesk', system-ui, sans-serif",'--f-body':"'Hanken Grotesk', system-ui, sans-serif",'--f-mono':"'Hanken Grotesk', system-ui, sans-serif",'--d-weight':'500','--d-case':'none','--d-track':'-.045em','--d-lead':'.9','--radius':'0px' }
    },
    photographer: {
      fonts: 'family=Schibsted+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500',
      vars: { '--bg':'#f1efea','--bg2':'#e4e1da','--ink':'#121212','--mute':'#76726a','--line':'rgba(18,18,18,.16)','--accent':'#e03a1e','--accent-ink':'#fff','--card':'#f8f7f4',
        '--f-display':"'Schibsted Grotesk', system-ui, sans-serif",'--f-body':"'Schibsted Grotesk', system-ui, sans-serif",'--f-mono':"'JetBrains Mono', ui-monospace, monospace",'--d-weight':'500','--d-case':'none','--d-track':'-.05em','--d-lead':'.92','--radius':'0px' }
    },
    engineer: {
      fonts: 'family=Archivo:wdth,wght@62..125,300..800&family=IBM+Plex+Mono:wght@400;500&family=Archivo+Narrow:wght@400;500',
      vars: { '--bg':'#e8ecee','--bg2':'#dbe1e4','--ink':'#0e1a22','--mute':'#5b6a73','--line':'rgba(14,26,34,.2)','--accent':'#f0a500','--accent-ink':'#0e1a22','--card':'#f3f6f7',
        '--f-display':"'Archivo', system-ui, sans-serif",'--f-body':"'Archivo', system-ui, sans-serif",'--f-mono':"'IBM Plex Mono', ui-monospace, monospace",'--d-weight':'700','--d-case':'uppercase','--d-track':'-.03em','--d-lead':'.9','--radius':'0px' }
    },
    contractor: {
      fonts: 'family=Big+Shoulders+Display:wght@600;800;900&family=Barlow:wght@400;500;600&family=DM+Mono:wght@400',
      vars: { '--bg':'#ebe6dc','--bg2':'#ddd6c8','--ink':'#1b1a17','--mute':'#67635a','--line':'rgba(27,26,23,.2)','--accent':'#e4572e','--accent-ink':'#fff','--card':'#f4f0e7',
        '--f-display':"'Big Shoulders Display', Impact, sans-serif",'--f-body':"'Barlow', system-ui, sans-serif",'--f-mono':"'DM Mono', ui-monospace, monospace",'--d-weight':'800','--d-case':'uppercase','--d-track':'0','--d-lead':'.88','--radius':'0px' }
    },
    consultant: {
      fonts: 'family=Bricolage+Grotesque:opsz,wght@12..96,300..700&family=Figtree:wght@400;500;600',
      vars: { '--bg':'#e8edf3','--bg2':'#d9e0ea','--ink':'#0c1630','--mute':'#59647c','--line':'rgba(12,22,48,.18)','--accent':'#2f46ff','--accent-ink':'#fff','--card':'#f2f5f9',
        '--f-display':"'Bricolage Grotesque', system-ui, sans-serif",'--f-body':"'Figtree', system-ui, sans-serif",'--f-mono':"'Figtree', system-ui, sans-serif",'--d-weight':'500','--d-case':'none','--d-track':'-.045em','--d-lead':'.95','--radius':'0px' }
    }
  };
  var id = 'architect';
  try {
    var q = new URLSearchParams(location.search).get('profile');
    if (q && THEMES[q]) { id = q; localStorage.setItem('profile', q); }
    else { var s = localStorage.getItem('profile'); if (s && THEMES[s]) id = s; }
  } catch (e) {}
  var t = THEMES[id], r = document.documentElement;
  r.dataset.profile = id;
  for (var k in t.vars) r.style.setProperty(k, t.vars[k]);
  var l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + t.fonts + '&display=swap';
  document.head.appendChild(l);
  window.__PROFILE__ = id; window.__THEMES__ = Object.keys(THEMES);
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.vars['--bg'];
})();
