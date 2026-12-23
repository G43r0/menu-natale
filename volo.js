// Muove l'albero e le palline. Per cambiare i piatti non serve toccare questo file: basta index.html.
(() => {
  'use strict';
  const LARG = 1080, ALT = 2340;                       // proporzioni delle foto
  const ANCORE = [
    [[0.60293, 0.37316, 0.0205], [0.5421, 0.45504, 0.03656], [0.51445, 0.49421, 0.06163], [0.50371, 0.51572, 0.10206], [0.5, 0.53392, 0.16961], [0.5, 0.54879, 0.20526], [0.5, 0.58198, 0.25091], [0.5, 0.62014, 0.29508], [0.5, 0.64554, 0.3199]],
    [[0.32568, 0.49449, 0.02095], [0.42865, 0.50472, 0.03655], [0.47552, 0.51124, 0.06162], [0.49372, 0.52008, 0.10205], [0.5, 0.53392, 0.16961], [0.5, 0.54879, 0.20526], [0.5, 0.58198, 0.25091], [0.5, 0.62014, 0.29508], [0.5, 0.64554, 0.3199]],
    [[0.69569, 0.60488, 0.02148], [0.57997, 0.54994, 0.03649], [0.52747, 0.52673, 0.06157], [0.50705, 0.52405, 0.10203], [0.5, 0.53392, 0.16961], [0.5, 0.54879, 0.20526], [0.5, 0.58198, 0.25091], [0.5, 0.62014, 0.29508], [0.5, 0.64554, 0.3199]],
    [[0.35345, 0.72725, 0.0222], [0.44038, 0.60001, 0.03639], [0.47945, 0.5439, 0.06148], [0.49472, 0.52846, 0.10201], [0.5, 0.53392, 0.16961], [0.5, 0.54879, 0.20526], [0.5, 0.58198, 0.25091], [0.5, 0.62014, 0.29508], [0.5, 0.64554, 0.3199]]
  ];                          // dove sta il paesino in ogni foto: serve a farle combaciare durante lo zoom
  const PALLE = [[.6038, .3683, .0894], [.3243, .4905, .0916], [.6973, .6017, .0941], [.3522, .725, .0974]]; // x, y, raggio di ogni pallina nella foto
  const { min, max, abs, exp, log, sin, random } = Math;
  const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const crea = (tag, classe, dove) => { const e = document.createElement(tag); if (classe) e.className = classe; if (dove) dove.append(e); return e; };
  const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

  document.documentElement.classList.add('viva');
  const telaio = crea('div', 'telaio', document.body), quadro = crea('div', 'quadro', telaio), sezioni = [...document.querySelectorAll('main > section')];
  const foto = (nome, subito) => { const i = crea('img', '', quadro); i.alt = ''; i.dataset.src = `foto/${nome}.webp`; if (subito) i.src = i.dataset.src; return i; };
  const albero = foto('albero', true);
  const menu = sezioni.filter(s => s.dataset.pallina).slice(0, PALLE.length).map((s, i) => ({ s, i, nome: s.dataset.pallina, p: PALLE[i] }));
  // per ogni pallina: albero, sette foto sempre piu' vicine, interno
  for (const m of menu) { m.anc = ANCORE[m.i]; m.foto = [albero, ...m.anc.slice(1, -1).map((_, j) => foto(`vicino-${m.i + 1}-${j + 1}`)), foto('dentro-' + (m.i + 1))]; }
  const neve = crea('canvas', '', telaio), basso = crea('div', 'velo basso', telaio), alto = crea('div', 'velo alto', telaio);

  const titolo = crea('div', 'testo titolo', telaio); titolo.append(...sezioni[0].childNodes);
  for (const m of menu) {
    m.t = crea('div', 'testo piatti', telaio); crea('h2', '', m.t).textContent = m.nome; m.t.append(...m.s.childNodes);
    m.b = crea('button', 'pallina', telaio); m.b.type = 'button'; crea('span', '', m.b).textContent = m.nome; m.b.onclick = () => vai(m.i + 1);
  }
  const torna = crea('button', 'torna', telaio); torna.type = 'button'; torna.textContent = "Torna all'albero"; torna.onclick = () => vai(0);

  /* misure: l'immagine copre sempre tutto lo schermo */
  let W, H, w, h;
  const g = neve.getContext('2d'), DN = 1.5;
  function misura() {
    W = telaio.clientWidth; H = telaio.clientHeight; const k = max(W / LARG, H / ALT); w = LARG * k; h = ALT * k; const ox = (W - w) / 2, oy = (H - h) * .7;
    quadro.style.cssText = `width:${w}px;height:${h}px;left:${ox}px;top:${oy}px`;
    for (const m of menu) {
      const r = m.p[2] * w; m.b.style.cssText = `width:${2 * r + 16}px;height:${2 * r + 34}px;left:${ox + m.p[0] * w - r - 8}px;top:${oy + m.p[1] * h - r}px`;
    }
    neve.width = W * DN; neve.height = H * DN; g.scale(DN, DN);
  }

  /* neve viva dentro le palline: pochi fiocchi, leggera anche sui telefoni vecchi */
  const punto = document.createElement('canvas'); punto.width = punto.height = 32;
  { const c = punto.getContext('2d'), s = c.createRadialGradient(16, 16, 0, 16, 16, 16); s.addColorStop(0, 'rgba(255,250,242,1)'); s.addColorStop(.45, 'rgba(255,250,242,.75)'); s.addColorStop(1, 'rgba(255,250,242,0)'); c.fillStyle = s; c.fillRect(0, 0, 32, 32); }
  const fiocchi = Array.from({ length: 46 }, () => ({ x: random(), y: random(), z: .3 + random() ** 2, f: random() * 9 }));
  let nevica = false, prima = 0;
  function cade(ora) {
    if (!nevica) return;
    const dt = min(.05, max(0, ora - prima) / 1000), T = ora / 1000; prima = ora; g.clearRect(0, 0, W, H);
    for (const f of fiocchi) {
      if (!fermo) f.y += dt * (.035 + .075 * f.z); if (f.y > 1.03) { f.y = -.03; f.x = random(); }
      const d = 4 + 13 * f.z; g.globalAlpha = .85 - .5 * f.z; g.drawImage(punto, (f.x + sin(T * .6 + f.f) * .018) * W - d / 2, f.y * H - d / 2, d, d);
    }
    if (!fermo) requestAnimationFrame(cade);
  }

  /* zoom: una pila di foto della stessa scena, ognuna un po' piu' vicina.
     Una foto entra solo quando copre gia' tutto lo schermo ed e' allineata a quella sotto: nessun bordo puo' vedersi. */
  const FINE = 1.05; // ingrandimento della foto finale
  function posa(m, t) {
    const anc = m.uso.map(j => m.anc[j]), n = anc.length - 1, pesi = anc.slice(1).map((a, j) => max(.24, log(a[2] / anc[j][2]))).concat(.30), tot = pesi.reduce((a, b) => a + b);
    let u = clamp(t) * tot, i = 0; while (i < n && u > pesi[i]) u -= pesi[i++]; const f = clamp(u / pesi[i]); // i = foto di base, f = quanto manca alla prossima
    const da = anc[i], al = i < n ? anc[i + 1] : [.5 + (da[0] - .5) * FINE, .5 + (da[1] - .5) * FINE, da[2] * FINE];
    const A = exp(mix(log(da[2]), log(al[2]), f)), mx = mix(da[0], al[0], f), my = mix(da[1], al[1], f);
    m.foto.forEach((e, k) => {
      const j = m.uso.indexOf(k), a = m.anc[k], c = e.style, piena = j < i || f >= .62, vede = j === i || (j === i - 1 && !(i > 0 && f >= .62));
      if (j < 0 || !vede) { c.visibility = 'hidden'; return; }
      const s = A / a[2], x = clamp((mx - a[0] * s) * w, w * (1 - s), 0), y = clamp((my - a[1] * s) * h, h * (1 - s), 0);
      c.visibility = 'visible'; c.zIndex = j; c.opacity = j === 0 || piena ? 1 : ss(0, .62, f); c.transform = `translate(${x}px,${y}px) scale(${s})`;
    });
  }
  const carica = m => Promise.all(m.foto.map(e => { if (!e.src) e.src = e.dataset.src; return e.decode ? e.decode().catch(() => {}) : 0; }));
  function vola(m, verso, durata) {
    return new Promise(async ok => {
      await Promise.race([carica(m), new Promise(r => setTimeout(r, 4000))]);
      m.uso = m.foto.map((e, j) => j).filter(j => m.foto[j].complete && m.foto[j].naturalWidth); // con la rete lenta usa solo le foto gia' arrivate
      testi(null); m.foto.forEach(e => { e.style.willChange = 'transform, opacity'; });
      let inizio = 0; const D = fermo ? 1 : durata;
      requestAnimationFrame(function passo(ora) {
        inizio ||= ora; const p = clamp((ora - inizio) / D), e = p * p * p * (p * (6 * p - 15) + 10) * .55 + p * p * (3 - 2 * p) * .45, t = verso > 0 ? e : 1 - e;
        posa(m, t); if (verso > 0 && p > .74) testi(m.i);
        if (p < 1) return requestAnimationFrame(passo);
        m.foto.forEach(x => { x.style.willChange = ''; }); ok();
      });
    });
  }
  function testi(i) { // -1 = albero, null = in volo
    if (i !== null && i >= 0 && meta !== i) return;
    titolo.classList.toggle('su', i === -1); basso.classList.toggle('su', i === -1);
    for (const m of menu) { m.b.inert = i !== -1; m.t.classList.toggle('su', m.i === i); }
    const dentro = i !== null && i >= 0; alto.classList.toggle('su', dentro); neve.classList.toggle('su', dentro); torna.inert = !dentro;
    if (dentro && !nevica) { nevica = true; prima = performance.now(); requestAnimationFrame(cade); } else if (!dentro) nevica = false;
  }

  let dove = -1, meta = -1, occupato = false;
  async function parti() {
    if (occupato) return; occupato = true;
    while (dove !== meta) {
      const m = meta;
      if (dove >= 0) { await vola(menu[dove], -1, m >= 0 ? 1300 : 1900); dove = -1; }
      else { await vola(menu[m], 1, 2600); dove = m; }
    }
    testi(dove); occupato = false;
  }
  const vai = i => { meta = i - 1; scrollTo({ top: sezioni[i].offsetTop, behavior: 'instant' }); parti(); };
  addEventListener('scroll', () => {
    const p = scrollY / sezioni[0].offsetHeight, d = p - (meta + 1);
    if (abs(d) > .3) { meta = clamp(d > 0 ? Math.ceil(p - .3) : Math.floor(p + .3), 0, menu.length) - 1; parti(); }
  }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') vai(0); });

  misura(); testi(-1); if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0);
  addEventListener('load', async () => { for (const m of menu) await carica(m); });
  let largo = innerWidth, altoS = innerHeight;
  addEventListener('resize', () => { if (innerWidth !== largo || abs(innerHeight - altoS) > 120) { largo = innerWidth; altoS = innerHeight; misura(); if (dove >= 0 && !occupato) posa(menu[dove], 1); } });
})();
