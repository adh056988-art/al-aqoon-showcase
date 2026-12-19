/* العقون — UI Showcase
   - Draws the QR code (real, scannable) as an inline SVG.
   - Scales the fixed 1920×1080 stage to fit the window.
   - Replays the intro with the R key (useful before a screen capture).
   - ?t=3.5 freezes the scene at a given second (for still frames). */
(function () {
  var stage = document.getElementById('stage');
  var W = 1920, H = 1080;

  /* ---------- QR code: https://github.com/adh056988-art ----------
     29×29 matrix, error correction M, one hex row per line.
     Generated offline; change QR_ROWS to point somewhere else. */
  var QR_ROWS = (
    '1fd6e27f.10539941.174d125d.17536e5d.17495e5d.104db641.1fd5557f.1b3c00.' +
    '16e2aa4b.170ae371.1d7994a6.191c12d1.3736c0c.12a5647.1dd5b347.41253f2.' +
    '78631a.7015c2e.1167e574.23ad874.8f4c9fc.15191f.1fd74b5a.1052f119.17413df6.' +
    '175332b9.17598525.104a21aa.1fd547c2'
  ).split('.');

  function drawQR() {
    var host = document.getElementById('qr');
    if (!host) return;
    var n = QR_ROWS.length, path = '';
    for (var y = 0; y < n; y++) {
      var bits = parseInt(QR_ROWS[y], 16).toString(2);
      while (bits.length < n) bits = '0' + bits;
      for (var x = 0; x < n; x++) {
        if (bits.charAt(x) === '1') path += 'M' + x + ' ' + y + 'h1v1h-1z';
      }
    }
    host.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + ' ' + n + '" ' +
      'shape-rendering="crispEdges" width="100%" height="100%" aria-hidden="true">' +
      '<rect width="' + n + '" height="' + n + '" fill="#fff"/>' +
      '<path d="' + path + '" fill="#0B3B8C"/></svg>';
  }
  drawQR();

  /* ---------- stage scaling ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.setProperty('--fit', String(s));
  }
  fit();
  window.addEventListener('resize', fit);

  function play() {
    stage.classList.remove('play');
    void stage.offsetWidth; /* restart CSS animations */
    stage.classList.add('play');
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'r' || e.key === 'R') play();
  });

  /* ?t=seconds → play entrance instantly, then pause every animation */
  var params = new URLSearchParams(location.search);
  var t = parseFloat(params.get('t'));
  if (!isNaN(t) && t >= 0) {
    play();
    stage.getBoundingClientRect();
    stage.getAnimations({ subtree: true }).forEach(function (a) {
      a.currentTime = t * 1000;
      a.pause();
    });
  }

  /* expose for capture tools */
  window.__showcase = { replay: play, stage: stage };
})();
