/* Theme registry (classic script, runs in <head> before paint).
   Add a profile = add an entry here + a data file in js/data/. */
(function () {
  var THEMES = {
    architect: {
      fonts: 'family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@300;400;500;600&family=DM+Mono:wght@400;500',
      vars: { '--bg':'#ece7dd','--bg2':'#e2dccf','--ink':'#191714','--mute':'#6d675c','--line':'rgba(25,23,20,.18)','--accent':'#c2411b','--accent-ink':'#fff','--card':'#f5f1e9',
        '--f-display':"'Instrument Serif', Georgia, serif",'--f-body':"'Hanken Grotesk', system-ui, sans-serif",'--f-mono':"'DM Mono', ui-monospace, monospace",'--d-weight':'400','--d-case':'none','--d-track':'-.025em','--d-lead':'.9','--radius':'0px' }
    },
    photographer: {
      fonts: 'family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&family=DM+Mono:wght@400',
      vars: { '--bg':'#10100e','--bg2':'#191916','--ink':'#ece8df','--mute':'#9a958a','--line':'rgba(236,232,223,.18)','--accent':'#d8c29a','--accent-ink':'#10100e','--card':'#1a1a17',
        '--f-display':"'Cormorant Garamond', Georgia, serif",'--f-body':"'Manrope', system-ui, sans-serif",'--f-mono':"'DM Mono', ui-monospace, monospace",'--d-weight':'300','--d-case':'none','--d-track':'-.02em','--d-lead':'.92','--radius':'0px' }
    },
    engineer: {
      fonts: 'family=Archivo:wdth,wght@62..125,300..800&family=IBM+Plex+Mono:wght@400;500&family=Archivo+Narrow:wght@400;500',
      vars: { '--bg':'#e8ecee','--bg2':'#dbe1e4','--ink':'#0e1a22','--mute':'#5b6a73','--line':'rgba(14,26,34,.2)','--accent':'#f0a500','--accent-ink':'#0e1a22','--card':'#f3f6f7',
        '--f-display':"'Archivo', system-ui, sans-serif",'--f-body':"'Archivo', system-ui, sans-serif",'--f-mono':"'IBM Plex Mono', ui-monospace, monospace",'--d-weight':'700','--d-case':'uppercase','--d-track':'-.03em','--d-lead':'.9','--radius':'0px' }
    },
    contractor: {
      fonts: 'family=Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600&family=DM+Mono:wght@400',
      vars: { '--bg':'#efe9dd','--bg2':'#e3dccb','--ink':'#1e1d1b','--mute':'#6a665c','--line':'rgba(30,29,27,.2)','--accent':'#e4572e','--accent-ink':'#fff','--card':'#f6f2e9',
        '--f-display':"'Barlow Condensed', Impact, sans-serif",'--f-body':"'Barlow', system-ui, sans-serif",'--f-mono':"'DM Mono', ui-monospace, monospace",'--d-weight':'700','--d-case':'uppercase','--d-track':'-.01em','--d-lead':'.86','--radius':'2px' }
    },
    consultant: {
      fonts: 'family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=Inter+Tight:wght@400;500;600&family=DM+Mono:wght@400',
      vars: { '--bg':'#f3f1ea','--bg2':'#e7e4d9','--ink':'#112b24','--mute':'#5d6e68','--line':'rgba(17,43,36,.2)','--accent':'#b8892d','--accent-ink':'#112b24','--card':'#faf8f3',
        '--f-display':"'Newsreader', Georgia, serif",'--f-body':"'Inter Tight', system-ui, sans-serif",'--f-mono':"'DM Mono', ui-monospace, monospace",'--d-weight':'400','--d-case':'none','--d-track':'-.03em','--d-lead':'.95','--radius':'0px' }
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
