(function () {
  var audio = null, on = false;
  var st = document.createElement('style');
  st.textContent = '.music-btn{position:fixed;right:12px;bottom:92px;z-index:40;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border:2px solid #8F3F06;border-radius:8px;background:#FFF8EF;color:#8F3F06;font:700 16px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 2px 8px rgba(43,27,18,.18)}.music-btn[aria-pressed=true]{background:#B45309;color:#fff;border-color:#B45309}.music-btn:hover{background:#F3E3CF;color:#8F3F06}.music-btn[aria-pressed=true]:hover{background:#8F3F06;color:#fff}.music-btn[hidden]{display:none}@media (min-width:1100px){.music-btn{bottom:24px;right:24px}}';
  document.head.appendChild(st);
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'music-btn'; b.setAttribute('aria-pressed', 'false');
  function label() { b.textContent = on ? '♪ 음악 끄기' : '♪ 음악 켜기'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  label();
  b.addEventListener('click', function () {
    if (!audio) {
      audio = new Audio('bgm.mp3');
      audio.loop = true; audio.volume = 0.35; audio.preload = 'none';
      audio.addEventListener('error', function () { b.hidden = true; });
    }
    if (on) { audio.pause(); on = false; label(); return; }
    var p = audio.play();
    on = true; label();
    if (p && p.catch) p.catch(function () { on = false; label(); });
  });
  document.body.appendChild(b);
})();
