{
  // Gaußsche Primzahlen: a+bi ist prim genau dann, wenn
  //  a,b ≠ 0 und a²+b² eine Primzahl ist, oder
  //  eine Koordinate 0 ist und der Betrag der anderen eine Primzahl ≡ 3 (mod 4).
  const isP = n => { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  const gp = (a, b) => {
    a = Math.abs(a); b = Math.abs(b);
    if (a && b) return isP(a * a + b * b);
    const m = a || b;
    return isP(m) && m % 4 === 3;
  };

  const box = document.querySelector('.fig');
  const svg = box && box.querySelector('svg');
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    const s = Math.max(7, Math.min(11, W / 104));
    const nx = Math.floor(W / s / 2), ny = Math.floor(H / s / 2);
    const cx = W / 2, cy = H / 2;
    let faint = '', prime = '', count = 0;
    for (let a = -nx; a <= nx; a++) {
      for (let b = -ny; b <= ny; b++) {
        const x = (cx + a * s).toFixed(1), y = (cy - b * s).toFixed(1);
        if (gp(a, b)) { prime += `<circle cx="${x}" cy="${y}" r="${(s * 0.3).toFixed(2)}"/>`; count++; }
        else faint += `<circle cx="${x}" cy="${y}" r="${(s * 0.09).toFixed(2)}"/>`;
      }
    }
    const axes = `<line x1="0" y1="${cy}" x2="${W}" y2="${cy}"/><line x1="${cx}" y1="0" x2="${cx}" y2="${H}"/>`;
    svg.innerHTML = `<g stroke="var(--rule)" stroke-width="1">${axes}</g><g fill="var(--dot)">${faint}</g><g fill="var(--blue)">${prime}</g>`;
    const out = document.getElementById('gp-count');
    if (out) out.textContent = count.toLocaleString(document.documentElement.lang || 'de');
    const rng = document.getElementById('gp-range');
    if (rng) rng.textContent = `|a| ≤ ${nx}, |b| ≤ ${ny}`;
  };
  if (svg) { const ro = new ResizeObserver(draw); ro.observe(svg); draw(); }

  // Zeitleiste: Positionen aus Jahreszahlen (Dezimaljahre) berechnen
  const tl = document.querySelector('.tl');
  if (tl) {
    const A = +tl.dataset.from, B = +tl.dataset.to;
    const pc = v => ((Math.min(Math.max(v, A), B) - A) / (B - A) * 100).toFixed(2) + '%';
    for (const e of tl.querySelectorAll('.seg')) {
      const a = +e.dataset.a, b = e.dataset.b ? +e.dataset.b : B;
      e.style.left = pc(a);
      e.style.width = `calc(${pc(b)} - ${pc(a)})`;
    }
    for (const e of tl.querySelectorAll('.pt')) e.style.left = pc(+e.dataset.at);
    const ticks = document.querySelector('.ticks');
    if (ticks) {
      let h = '';
      for (let y = Math.ceil(A); y <= B; y++) if (y % 2 === 1) h += `<span style="left:${pc(y)}">${y}</span>`;
      ticks.innerHTML = h;
    }
    const now = +tl.dataset.now;
    for (const t of tl.querySelectorAll('.track')) {
      const n = document.createElement('span'); n.className = 'now'; n.style.left = pc(now); t.appendChild(n);
    }
  }
}
