(() => {
  const panel = document.querySelector('[data-clocks]');
  const [normal, centimal] = panel.querySelectorAll('[role="timer"]');
  const pad = n => String(n).padStart(2, '0');
  const hoursMinutes = document.createTextNode('');
  const seconds = document.createElement('small');
  centimal.append(hoursMinutes, ' ', seconds);
  let timer;

  function tick() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
    const ms = (m * 60 + s) * 1000 + now.getMilliseconds();
    // 1時間を10,000等分。毎回端末の時刻から計算し、遅延を蓄積しない。
    const units = Math.floor(ms / 360);
    const time = [h, m, s].map(pad).join(':');
    if (normal.textContent !== time) normal.textContent = time;
    const hm = pad(h) + ':' + pad(Math.floor(units / 100));
    if (hoursMinutes.data !== hm) hoursMinutes.data = hm;
    seconds.textContent = pad(units % 100);
    panel.hidden = false;
    timer = setTimeout(tick, Math.min(360 - ms % 360, 1000 - ms % 1000));
  }
  document.addEventListener('visibilitychange', tick);
  tick();
})();
