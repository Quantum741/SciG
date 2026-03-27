// ══════════════════════════════════════════════════════════
//  sciG — App Logic (with Story Mode)
// ══════════════════════════════════════════════════════════

const App = (function () {

  // ── State ──────────────────────────────────────────────
  var S = { name: '', read: [], streak: 1, fontSize: 16 };
  var prevScr = 'home';
  var srFilter = 'all';
  var todayEid = 'e014';
  var MAIN = ['home', 'timeline', 'episodes', 'search', 'about'];

  // Episode detail state
  var currentEpisode = null;      // holds the episode object
  var currentMode = 'structured'; // 'structured' or 'story'

  function loadS() {
    try {
      var d = localStorage.getItem('scig_v1');
      if (d) { var p = JSON.parse(d); for (var k in p) S[k] = p[k]; }
    } catch (e) {}
  }

  function saveS() {
    try { localStorage.setItem('scig_v1', JSON.stringify(S)); } catch (e) {}
  }

  // ── Screens ────────────────────────────────────────────
  function goTab(id) {
    for (var i = 0; i < MAIN.length; i++) {
      var el = document.getElementById(MAIN[i]);
      if (el) el.classList.remove('active');
    }
    var t = document.getElementById(id);
    if (t) { t.classList.add('active'); t.scrollTop = 0; }
    prevScr = id;
    if (id === 'about') buildAbout();
  }

  function openScr(id) {
    var cur = document.querySelector('.screen.active');
    if (cur) prevScr = cur.id;
    var all = document.querySelectorAll('.screen');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
    var t = document.getElementById(id);
    if (t) { t.classList.add('active'); t.scrollTop = 0; }
  }

  function closeScr(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('active');
    var prev = document.getElementById(prevScr);
    if (prev) prev.classList.add('active');
  }

  // ── Name Setup ─────────────────────────────────────────
  function saveName() {
    var v = document.getElementById('name-inp').value.trim();
    S.name = v || 'Explorer';
    saveS();
    var ns = document.getElementById('namesetup');
    if (ns) ns.classList.remove('active');
    launchApp();
  }

  function launchApp() {
    buildHome();
    buildTimeline();
    buildEpList();
    buildSciGrid();
    buildWorldTour();
    buildRivalry();
    buildWhatIf();
    buildTop50();
    buildLeaderboard();
    goTab('home');
  }

  // ── HOME ───────────────────────────────────────────────
  function buildHome() {
    var g = document.getElementById('greeting');
    if (g) g.textContent = 'Welcome back, ' + S.name;

    var n = new Date();
    var dt = document.getElementById('today-dt');
    if (dt) dt.textContent = n.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

    var ev = TODAY_EVENTS[n.getDay() % TODAY_EVENTS.length];
    todayEid = ev.episodeId;
    var tt = document.getElementById('today-tt');
    if (tt) tt.textContent = ev.title;
    var tm = document.getElementById('today-mt');
    if (tm) tm.textContent = ev.scientist + ' · ' + ev.year;

    var r = S.read.length, total = EPISODES.length;
    var pct = Math.round(r / total * 100);
    var sep = document.getElementById('s-ep'); if (sep) sep.textContent = r;
    var sst = document.getElementById('s-str'); if (sst) sst.textContent = S.streak || 1;
    var spc = document.getElementById('s-pct'); if (spc) spc.textContent = pct + '%';

    var fe = document.getElementById('feat-eps');
    if (fe) {
      fe.innerHTML = EPISODES.slice(0, 6).map(function (ep) {
        return '<div class="mini-card" onclick="App.openEp(\'' + ep.id + '\')">' +
          '<div class="mini-year">' + ep.year + '</div>' +
          '<div class="mini-title">' + ep.title + '</div>' +
          '<div class="mini-sci">' + ep.scientist + '</div></div>';
      }).join('');
    }
    buildBdg('home-bdg', 3);
  }

  function openTodayEp() { openEp(todayEid); }

  function buildBdg(id, n) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = BADGES_DATA.slice(0, n).map(function (b) {
      var earned = S.read.length > 0;
      return '<div class="badge-box ' + (earned ? 'earned' : '') + '">' +
        '<div class="badge-ico">' + b.icon + '</div>' +
        '<div class="badge-nm">' + b.name + '</div></div>';
    }).join('');
  }

  // ── TIMELINE ───────────────────────────────────────────
  function buildTimeline() {
    var h = '';
    for (var ei = 0; ei < ERAS.length; ei++) {
      var era = ERAS[ei];
      var eps = EPISODES.filter(function (e) { return e.era === era.id; });
      if (!eps.length) continue;
      h += '<div class="era-block">';
      h += '<div class="era-hdr"><div class="era-dot" style="background:' + era.color + '"></div>';
      h += '<div><div class="era-nm">' + era.name + '</div><div class="era-yrs">' + era.years + '</div></div></div>';
      for (var ei2 = 0; ei2 < eps.length; ei2++) {
        var ep = eps[ei2];
        h += '<div class="tl-row" onclick="App.openEp(\'' + ep.id + '\')">';
        h += '<div class="tl-left"><div class="tl-dot" style="background:' + era.color + '"></div>';
        if (ei2 < eps.length - 1) h += '<div class="tl-line"></div>';
        h += '</div><div class="tl-right">';
        h += '<div class="tl-year">' + ep.year + (ep.month !== 'Unknown' ? ' · ' + ep.month : '') + '</div>';
        h += '<div class="tl-title">' + ep.title + '</div>';
        h += '<div class="tl-sci">' + ep.scientist + ' · ' + ep.country + '</div>';
        h += '<div class="tl-tag">' + ep.tagline + '</div>';
        h += '</div></div>';
      }
      h += '</div>';
    }
    var tb = document.getElementById('tl-body');
    if (tb) tb.innerHTML = h;
  }

  // ── EPISODES LIST ──────────────────────────────────────
  function buildEpList() {
    var f = document.getElementById('era-filter');
    if (!f) return;
    f.innerHTML = '<button class="ef-btn active" onclick="App.filterEra(\'all\',this)">All</button>' +
      ERAS.map(function (e) {
        return '<button class="ef-btn" onclick="App.filterEra(\'' + e.id + '\',this)">' + e.name + '</button>';
      }).join('');
    renderEpList('all');
  }

  function filterEra(era, btn) {
    var btns = document.querySelectorAll('.ef-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    btn.classList.add('active');
    renderEpList(era);
  }

  function renderEpList(era) {
    var eps = era === 'all' ? EPISODES : EPISODES.filter(function (e) { return e.era === era; });
    var el = document.getElementById('ep-list');
    if (!el) return;
    el.innerHTML = eps.map(function (ep, i) {
      var eraObj = null;
      for (var ei = 0; ei < ERAS.length; ei++) { if (ERAS[ei].id === ep.era) { eraObj = ERAS[ei]; break; } }
      var c = eraObj ? eraObj.color : '#C4862A';
      var read = S.read.indexOf(ep.id) >= 0;
      return '<div class="ep-row" onclick="App.openEp(\'' + ep.id + '\')">' +
        '<div class="ep-num" style="color:' + c + '">#' + (i < 9 ? '0' : '') + (i + 1) + '</div>' +
        '<div class="ep-info"><div class="ep-yr">' + ep.year + ' · ' + ep.country + '</div>' +
        '<div class="ep-tt">' + ep.title + '</div>' +
        '<div class="ep-sc">' + ep.scientist + '</div></div>' +
        '<div class="read-dot ' + (read ? 'done' : '') + '"></div></div>';
    }).join('');
  }

  // ── EPISODE DETAIL (Story Mode Integration) ────────────
  function openEp(id) {
    var ep = null;
    for (var i = 0; i < EPISODES.length; i++) { if (EPISODES[i].id === id) { ep = EPISODES[i]; break; } }
    if (!ep) return;

    // Mark as read if not already
    if (S.read.indexOf(id) < 0) { S.read.push(id); saveS(); }

    // Remember the current episode and reset mode to structured
    currentEpisode = ep;
    currentMode = 'structured';

    // Save the previous screen
    var cur = document.querySelector('.screen.active');
    if (cur) prevScr = cur.id;

    // Render the episode detail (this will also set up mode buttons)
    renderEpisodeDetail();

    // Open the overlay
    openScr('ep-detail');
    buildHome();
    renderEpList('all');
  }

  function renderEpisodeDetail() {
    if (!currentEpisode) return;
    var ep = currentEpisode;

    // Find era and scientist for extra info
    var era = null;
    for (var ei = 0; ei < ERAS.length; ei++) { if (ERAS[ei].id === ep.era) { era = ERAS[ei]; break; } }
    var sci = null;
    for (var si = 0; si < SCIENTISTS.length; si++) { if (SCIENTISTS[si].id === ep.sciId) { sci = SCIENTISTS[si]; break; } }
    var init = sci ? sci.initials : ep.scientist.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);

    // Update top bar label
    var blbl = document.getElementById('ep-blbl');
    if (blbl) blbl.textContent = ep.year + ' · ' + (era ? era.name : 'Episode');

    // Type styling
    var typeC = { theory: 'rgba(128,144,224,0.15)', experiment: 'rgba(93,212,168,0.15)', both: 'rgba(196,134,42,0.15)' };
    var typeBd = { theory: '#8090E0', experiment: '#5dd4a8', both: '#C4862A' };
    var t = ep.type;

    // Build connections HTML (unchanged)
    var connH = '';
    if (ep.connections) {
      var icons = { forward: '→', backward: '←', proof: '✓', conflict: '✕', parallel: '∥', branch: '⤴' };
      var bgC = { forward: 'rgba(196,134,42,0.12)', backward: 'rgba(128,144,224,0.12)', proof: 'rgba(93,212,168,0.12)', conflict: 'rgba(224,112,112,0.12)', parallel: 'rgba(100,120,200,0.12)', branch: 'rgba(180,120,50,0.12)' };
      var txC = { forward: '#C4862A', backward: '#a090ff', proof: '#5dd4a8', conflict: '#e07070', parallel: '#80a0e0', branch: '#d4a060' };
      for (var ci = 0; ci < ep.connections.length; ci++) {
        var c = ep.connections[ci];
        connH += '<div class="conn-card" ' + (c.episodeId ? 'onclick="App.openEp(\'' + c.episodeId + '\')"' : '') + '>' +
          '<div class="conn-ico" style="background:' + (bgC[c.type] || bgC.forward) + ';color:' + (txC[c.type] || '#C4862A') + '">' + (icons[c.type] || '→') + '</div>' +
          '<div style="flex:1"><div class="conn-type">' + c.type.toUpperCase() + ' · ' + c.label + '</div>' +
          '<div class="conn-txt">' + c.text + '</div></div>' +
          '<div class="conn-yr">' + c.year + '</div></div>';
      }
    }

    // Build unsolved HTML
    var unH = '';
    if (ep.unsolved) {
      for (var ui = 0; ui < ep.unsolved.length; ui++) {
        var u = ep.unsolved[ui];
        unH += '<div class="unsolved-item"><div class="u-dot"></div>' +
          '<div><div class="u-q">' + u.q + '</div>' +
          '<div class="u-by">Solved by: ' + u.by + '</div></div></div>';
      }
    }

    // Build the main content based on currentMode
    var mainContent = '';
    if (currentMode === 'structured') {
      mainContent = `
        <div class="ep-sec"><div class="ep-sec-lbl">💡 How the idea came about</div><div class="ep-txt">${ep.idea}</div></div>
        <div class="ep-sec"><div class="ep-sec-lbl">🔬 The Discovery</div><div class="ep-txt">${ep.discovery}</div></div>
        <div class="ep-sec"><div class="exp-box"><div class="ep-sec-lbl">⚗️ The Experiment</div><div class="ep-txt">${ep.experiment}</div></div></div>
        <div class="ep-sec"><div class="ep-sec-lbl">✅ What was solved</div><div class="ep-txt">${ep.solved}</div></div>
        <div class="ep-sec"><div class="ep-sec-lbl">❓ Questions left unanswered</div>${unH}</div>
        <div class="ep-sec"><div class="ep-sec-lbl">🌍 World context at the time</div><div class="ep-txt">${ep.context}</div></div>
        <div class="ep-sec"><div class="ep-sec-lbl">📱 Physics in everyday life today</div><div class="ep-txt">${ep.everyday}</div></div>
        ${connH ? `<div class="ep-sec"><div class="ep-sec-lbl">🔗 Connections across history</div>${connH}</div>` : ''}
      `;
    } else {
      // Story mode
      var storyText = ep.story || '<p><em>📖 Story mode is coming soon for this episode. Check back later!</em></p>';
      mainContent = `
        <div class="ep-sec"><div class="ep-story">${storyText.replace(/\n/g, '<br>')}</div></div>
      `;
    }

    // Full HTML
    var html = `
      <div class="ep-hero">
        <div class="ep-big-yr">${ep.year}${ep.month !== 'Unknown' ? ' · ' + ep.month : ''} · ${ep.country}</div>
        <div class="ep-big-title">${ep.title}</div>
        <div class="ep-sci-row" onclick="App.openSci('${ep.sciId}')">
          <div class="ep-av">${init}</div>
          <div>
            <div class="ep-sci-nm">${ep.scientist}</div>
            <div class="ep-sci-sb">${ep.country} · Tap to view full profile</div>
          </div>
        </div>
        <span class="ep-badge" style="background:${typeC[t] || typeC.both};color:${typeBd[t] || '#C4862A'};border-color:${typeBd[t] || '#C4862A'}">
          ${t === 'both' ? 'Theory & Experiment' : t.charAt(0).toUpperCase() + t.slice(1)}
        </span>
      </div>

      <div class="ep-body">
        <div class="ep-sec">
          <div class="mode-row">
            <button class="mode-btn ${currentMode === 'story' ? 'active' : ''}" data-mode="story" onclick="App.setMode('story')">🎬 Story Mode</button>
            <button class="mode-btn ${currentMode === 'structured' ? 'active' : ''}" data-mode="structured" onclick="App.setMode('structured')">📘 Structured Mode</button>
          </div>
          <div class="listen-row" onclick="App.listenEp('${ep.id}')">
            <div class="listen-play">▶</div>
            <div class="listen-info"><b>Listen to this episode</b> ~8 min · Text-to-speech</div>
          </div>
        </div>
        ${mainContent}
        <div class="ep-sec"><div class="share-row" onclick="App.shareEp('${ep.id}')">↗ Share this episode</div></div>
      </div>
    `;

    var container = document.getElementById('ep-dbody');
    if (container) container.innerHTML = html;
  }

  function setMode(mode) {
    if (mode !== 'structured' && mode !== 'story') return;
    currentMode = mode;
    renderEpisodeDetail();
  }

  function listenEp(id) {
    var ep = null;
    for (var i = 0; i < EPISODES.length; i++) { if (EPISODES[i].id === id) { ep = EPISODES[i]; break; } }
    if (!ep || !window.speechSynthesis) { alert('Text-to-speech not available in this browser.'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(ep.title + '. ' + ep.idea + ' ' + ep.discovery);
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }

  function shareEp(id) {
    var ep = null;
    for (var i = 0; i < EPISODES.length; i++) { if (EPISODES[i].id === id) { ep = EPISODES[i]; break; } }
    if (!ep) return;
    var text = 'sciG: "' + ep.title + '" — ' + ep.year + ', ' + ep.scientist + '. #sciG #physics';
    if (navigator.share) { navigator.share({ title: 'sciG', text: text, url: window.location.href }); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { alert('Copied to clipboard!'); }); }
    else { alert('Share: ' + text); }
  }

  // ── SCIENTIST PROFILE (unchanged) ──────────────────────
  function buildSciGrid() { /* ... same as before ... */ }
  function openSci(id) { /* ... same as before ... */ }

  // ── SEARCH (unchanged) ─────────────────────────────────
  function setSF(f, btn) { /* ... */ }
  function doSearch(q) { /* ... */ }

  // ── WORLD TOUR, RIVALRY, WHAT IF, TOP50, LEADERBOARD (unchanged) ──
  function buildWorldTour() { /* ... */ }
  function buildRivalry() { /* ... */ }
  function buildWhatIf() { /* ... */ }
  function buildTop50() { /* ... */ }
  function buildLeaderboard() { /* ... */ }

  // ── ABOUT ──────────────────────────────────────────────
  function buildAbout() {
    var r = S.read.length, total = EPISODES.length;
    var pct = Math.round(r / total * 100);
    var bar = document.getElementById('ab-bar'); if (bar) bar.style.width = pct + '%';
    var pctEl = document.getElementById('ab-pct'); if (pctEl) pctEl.textContent = pct + '%';
    var cnt = document.getElementById('ab-cnt'); if (cnt) cnt.textContent = r + '/' + total;
    var str = document.getElementById('ab-str'); if (str) str.textContent = (S.streak || 1) + ' day 🔥';
    var fsv = document.getElementById('fs-v'); if (fsv) fsv.textContent = S.fontSize || 16;
    buildBdg('ab-bdg', 9);
  }

  // ── SETTINGS ───────────────────────────────────────────
  function chgFont(d) {
    S.fontSize = Math.max(13, Math.min(22, (S.fontSize || 16) + d));
    saveS();
    document.body.style.fontSize = S.fontSize + 'px';
    var el = document.getElementById('fs-v'); if (el) el.textContent = S.fontSize;
  }

  function resetProg() {
    if (confirm('Reset all progress? This cannot be undone.')) {
      S.read = []; S.streak = 0; saveS();
      buildHome(); buildAbout(); renderEpList('all');
      alert('Progress reset.');
    }
  }

  // ── INIT ───────────────────────────────────────────────
  function init() {
    loadS();
    if (S.fontSize) document.body.style.fontSize = S.fontSize + 'px';
    if (S.name) {
      var ns = document.getElementById('namesetup');
      if (ns) ns.classList.remove('active');
      launchApp();
    }
  }

  // ── PUBLIC API ─────────────────────────────────────────
  return {
    init: init,
    saveName: saveName,
    goTab: goTab,
    openScr: openScr,
    closeScr: closeScr,
    openTodayEp: openTodayEp,
    openEp: openEp,
    setMode: setMode,
    listenEp: listenEp,
    shareEp: shareEp,
    openSci: openSci,
    filterEra: filterEra,
    setSF: setSF,
    doSearch: doSearch,
    buildAbout: buildAbout,
    chgFont: chgFont,
    resetProg: resetProg
  };

})();

window.addEventListener('load', function () {
  App.init();
});