// Fa partire i razzi e i fuochi. Per cambiare i piatti non serve toccare questo file: basta index.html.
(() => {
  'use strict';
  const LARG = 1080, ALT = 2340, CIMA = 780 / ALT, ORIZ = .47; // proporzioni delle foto, dove comincia la cassa, linea dell'orizzonte
  const PUNTI = {"micce":[[[0.2419,0.6835],[0.2346,0.6854],[0.2242,0.6875],[0.2134,0.687],[0.2015,0.6842],[0.1902,0.68],[0.1799,0.6744],[0.1706,0.6676],[0.1636,0.6605],[0.1585,0.6529],[0.1564,0.645],[0.1583,0.6368],[0.1633,0.6285],[0.1697,0.6207],[0.178,0.6123],[0.186,0.6089],[0.1924,0.6147],[0.1978,0.6249],[0.2015,0.6336],[0.2036,0.6424],[0.2048,0.6486]],[[0.3478,0.6835],[0.3555,0.6854],[0.3665,0.6875],[0.3778,0.687],[0.3903,0.6842],[0.4022,0.68],[0.4128,0.6744],[0.4222,0.6676],[0.4292,0.6605],[0.4342,0.6529],[0.4363,0.645],[0.4344,0.6368],[0.4299,0.6285],[0.4254,0.6207],[0.4204,0.6123],[0.4161,0.6089],[0.4135,0.6146],[0.4117,0.6248],[0.4099,0.6335],[0.4081,0.6423],[0.4068,0.6485]],[[0.6522,0.6835],[0.6445,0.6854],[0.6335,0.6875],[0.6222,0.687],[0.6097,0.6842],[0.5978,0.68],[0.5872,0.6744],[0.5778,0.6676],[0.5708,0.6605],[0.5658,0.6529],[0.5637,0.645],[0.5656,0.6368],[0.5701,0.6286],[0.5746,0.6206],[0.5796,0.6123],[0.5839,0.6088],[0.5864,0.6145],[0.5882,0.6246],[0.59,0.6333],[0.5918,0.6421],[0.5931,0.6483]],[[0.7581,0.6835],[0.7654,0.6854],[0.7758,0.6875],[0.7866,0.687],[0.7985,0.6842],[0.8098,0.68],[0.8201,0.6744],[0.8294,0.6676],[0.8364,0.6605],[0.8415,0.6529],[0.8436,0.645],[0.8417,0.6368],[0.8367,0.6285],[0.8304,0.6207],[0.822,0.6123],[0.8141,0.609],[0.8077,0.6147],[0.8024,0.625],[0.7987,0.6337],[0.7965,0.6424],[0.7953,0.6487]]],"razzi":[[[0.2145,0.7496],[0.184,0.448],[0.2003,0.6096]],[[0.3995,0.6759],[0.3903,0.3593],[0.3954,0.5343]],[[0.5996,0.7114],[0.6141,0.4157],[0.6065,0.5711]],[[0.7866,0.7675],[0.8181,0.466],[0.8014,0.6258]]],"sagome":[[0.1157,0.4453,0.1843,0.5564],[0.3167,0.3568,0.1528,0.6363],[0.525,0.4124,0.1713,0.5893],[0.7019,0.4632,0.1861,0.5385]]}; // nella foto: percorso delle micce, base e punta dei razzi, riquadro di ogni razzo
  // colori e carattere dei fuochi di ogni razzo: [dentro, punta], poi tenuta, caduta, scia, durata, stelle, luccichio, anello
  const TINTE = [[[1, .62, .20], [1, .40, .10]], [[1, .20, .22], [1, .66, .26]], [[.36, .58, 1], [.80, .90, 1]], [[.28, .95, .52], [1, .74, .28]], [[1, .34, .68], [1, .80, .42]], [[.66, .42, 1], [.62, .84, 1]]];
  const FORME = [[1.75, .30, 1.15, 3.3, 84, 1, 0], [2.5, .15, .50, 2.7, 116, 0, 0], [2.2, .20, .72, 2.9, 96, .6, 0], [1.9, .24, 1.35, 3.1, 40, .8, 0]];
  const { min, max, abs, exp, sin, cos, random, PI } = Math, clamp = (x, a = 0, b = 1) => min(b, max(a, x)), morbido = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misto = (a, b, t) => a + (b - a) * t;
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tela = document.createElement('canvas'), gl = tela.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return; // telefono troppo vecchio: resta il menu semplice, leggibile
  const crea = (tag, classe, dove) => { const e = document.createElement(tag); if (classe) e.className = classe; if (dove) dove.append(e); return e; };

  /* ---------- programmi grafici ---------- */
  const TESTA = '#version 300 es\nprecision highp float;precision highp int;';
  const RUMORE = 'float caso(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}';
  function programma(v, f) {
    const p = gl.createProgram(); for (const [t, c] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, TESTA + c); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
    gl.linkProgram(p); const U = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name; U[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return { p, U };
  }
  const cielo = programma('void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}', RUMORE + `uniform vec4 dati;uniform vec3 lampo;uniform float ora;out vec4 c; // dati: altezza schermo in punti, orizzonte, altezza foto, punti per pixel
    void main(){vec2 p=vec2(gl_FragCoord.x,0.)*dati.w;p.y=dati.x-gl_FragCoord.y*dati.w;float a=(dati.y-p.y)/dati.z;
      vec3 q=mix(vec3(.225,.155,.137),vec3(.066,.074,.150),smoothstep(-.02,.15,a));q=mix(q,vec3(.022,.029,.075),smoothstep(.08,.75,a));
      vec2 s=vec2(p.x,dati.y-p.y)/19.,i=floor(s);float h=caso(i+7.);if(h>.80){vec2 o=vec2(caso(i+3.),caso(i+51.))*.7+.15;float d=length((s-i-o)*19.),g=(h-.80)*5.;q+=vec3(.80,.86,1.)*exp(-d*d*2.6)*(.10+.62*g*g*g)*smoothstep(.06,.4,a)*(.82+.18*sin(ora*(1.+g)+h*400.));}
      q+=lampo*.045*smoothstep(1.2,0.,a);c=vec4(q+(caso(gl_FragCoord.xy)-.5)/170.,1.);}`);
  const foto = programma('uniform vec4 riq;uniform vec2 schermo;uniform vec3 perno;out vec2 t,s;void main(){t=vec2(gl_VertexID&1,gl_VertexID>>1);s=riq.xy+t*riq.zw;if(perno.z!=0.){vec2 d=s-perno.xy;float a=cos(perno.z),b=sin(perno.z);s=perno.xy+vec2(d.x*a-d.y*b,d.x*b+d.y*a);}gl_Position=vec4(s/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', `uniform sampler2D A,B,M;uniform vec4 mix_,masch;uniform vec3 tinta;uniform float mosso;in vec2 t,s;out vec4 c; // mix_: quanto B, altezza di B rispetto ad A, uso della maschera, opacita'
    void main(){vec4 a=texture(A,t);if(mosso>0.){a*=.2;for(int i=1;i<5;i++)a+=texture(A,t+vec2(0.,mosso*float(i)*.25))*.2;}if(mix_.x>0.){vec2 u=vec2(t.x,t.y/mix_.y);a=mix(a,texture(B,u),mix_.x*(mix_.y<1.?smoothstep(1.,.88,u.y):1.));}
      if(mix_.z>0.){vec2 u=(s-masch.xy)/masch.zw;a*=u.y<0.?1.:texture(M,u).r;}c=vec4(a.rgb*tinta,a.a)*mix_.w;}`);
  // getto del razzo: v.y va dall'ugello alla coda, la turbolenza scorre verso il basso
  const getto = programma('uniform vec4 dove;uniform vec2 misure,schermo;out vec2 v;void main(){v=vec2(float(gl_VertexID&1)*2.-1.,gl_VertexID>>1);vec2 q=vec2(v.x*misure.x,(v.y*1.06-.06)*misure.y);float a=cos(dove.z),b=sin(dove.z);gl_Position=vec4((dove.xy+vec2(q.x*a-q.y*b,q.x*b+q.y*a))/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', `uniform sampler2D N;uniform vec4 dove;uniform float ora;uniform vec2 taglio;in vec2 v;out vec4 c; // dove.w: forza - taglio: sotto il bordo della cassa sfuma
    void main(){float y=max(0.,v.y*1.06-.06),n=texture(N,vec2(v.x*.16+.3,y*.42-ora*2.3)).r-.5,m=texture(N,vec2(v.x*.42-.2,y*.95-ora*3.7)).r-.5,x=v.x+(n*1.1+m*.5)*y*.9,l=.10+.34*pow(y,.75),d=x/l,e=d*d;
      float corpo=exp(-e*1.7)*pow(1.-y,1.4)*(1.+m*1.9*smoothstep(.05,.5,y)),cuore=exp(-e*7.)*exp(-y*4.2);corpo*=smoothstep(0.,.02,v.y);cuore*=smoothstep(0.,.02,v.y);
      vec3 q=mix(vec3(1.,.70,.26),vec3(1.,.30,.05),clamp(y*1.25+e*.30,0.,1.))*corpo*1.25+vec3(1.,.94,.80)*cuore*1.7;c=vec4(q,corpo*.35)*dove.w*smoothstep(taglio.x,taglio.x+taglio.y,gl_FragCoord.y);}`);
  const TRATTI = 15;
  const fuoco = programma(RUMORE + `uniform vec2 schermo;uniform vec4 dove,forma,resto;out vec2 v;out float forza,punta;flat out float chi; // dove: x,y,raggio,eta' - forma: tenuta,caduta,scia,durata - resto: seme,stelle,spessore,anello
    vec3 D;float V;vec2 F(float t){float e=1.-exp(-forma.x*t);return D.xy*V*e*(1.+.14*D.z*e)+vec2(0.,forma.y*(t-e/forma.x));}
    void main(){float i=float(gl_InstanceID),n=resto.y,s=float(gl_VertexID>>1)/${TRATTI}.;v=vec2(float(gl_VertexID&1)*2.-1.,s);chi=i;
      float h1=caso(vec2(i,resto.x)),h2=caso(vec2(i+19.,resto.x+5.)),h3=caso(vec2(i+71.,resto.x+9.)),y=1.-2.*(i+.5)/n,r=sqrt(max(0.,1.-y*y)),z=i*2.39996+resto.x;D=normalize(vec3(r*cos(z),y,r*sin(z))+(vec3(h1,h2,h3)-.5)*.22);V=.88+.20*h2;
      if(resto.w>0.){if(i<n*.42){float a=i/(n*.42)*6.2832,k=resto.x*1.7;vec3 q=vec3(cos(a),sin(a)*.36,sin(a));D=vec3(q.x*cos(k)-q.y*sin(k),q.x*sin(k)+q.y*cos(k),q.z);V=1.06;}else V*=.56;}
      float eta=dove.w,vita=forma.w*(.72+.28*h1),t=max(0.,eta-s*min(forma.z,eta));vec2 P=F(t),T=F(t+.015)-F(max(0.,t-.015));float l=length(T);T=l>1e-6?T/l:D.xy;
      forza=smoothstep(vita,vita*.52,eta)*pow(1.-s,1.35)*step(s*min(forma.z,eta),eta)*(.72+.28*D.z*.5+.14);punta=eta/vita;
      vec2 p=dove.xy+P*dove.z+vec2(-T.y,T.x)*v.x*resto.z*(1.-.45*s)*(s<.01?.7:1.);if(forza<=0.)p=vec2(-99.);gl_Position=vec4(p/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}`,
    RUMORE + `uniform vec3 C1,C2;uniform vec2 luce;in vec2 v;in float forza,punta;flat in float chi;out vec4 c; // luce: intensita', luccichio
    void main(){float o=max(0.,.055-v.y)/.055,d=v.x*v.x+o*o*.8,n=exp(-d*20.),a=exp(-d*4.2)*max(0.,1.-d);vec3 q=mix(C1,C2,smoothstep(.22,.75,punta+v.y*.12));float g=mix(1.,.85+.40*sin(v.y*15.+chi*9.-punta*40.)*sin(v.y*23.+chi*5.),luce.y*smoothstep(.02,.25,v.y));
      c=vec4((q*a*.55+mix(q,vec3(1.,.96,.88),.50*exp(-v.y*5.)+.06)*n)*forza*luce.x*g*smoothstep(0.,.075,v.y),0.);}`);
  const scintille = programma('layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec2 d;uniform vec2 schermo;out vec2 v;out vec4 col;flat out vec2 k;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float l=length(a.zw);vec2 t=l>.01?a.zw/l:vec2(1,0);v=q;k=vec2(d.y,d.x);col=b;vec2 p=a.xy+t*(q.x*(l*.5+d.x))+vec2(-t.y,t.x)*q.y*d.x;gl_Position=vec4(p/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', RUMORE + `uniform sampler2D N;in vec2 v;in vec4 col;flat in vec2 k;out vec4 c; // k.x: 0 scintilla, 1 alone, 2 miccia bruciata, da 3 in su fumo
    void main(){float r=dot(v,v);if(k.x<.5){float n=exp(-v.y*v.y*9.)*(1.-v.x*v.x);c=vec4(col.rgb*n*col.a,0.);}else if(k.x<1.5){float n=max(0.,1.-r);c=vec4(col.rgb*(n*.55*exp(-r*7.)+.95*exp(-r*60.))*col.a,0.);}
      else if(k.x<2.5){float n=smoothstep(1.,.55,abs(v.y))*col.a;c=vec4(col.rgb*n,n);}else{float e=k.x-3.;mat2 g=mat2(cos(e),-sin(e),sin(e),cos(e));float n=texture(N,g*v*.24+e).r*.62+texture(N,g*v*.55-e).r*.38;float o=max(0.,1.-r);n=smoothstep(.62-.42*o,.92-.42*o,n)*smoothstep(0.,.35,o)*col.a;c=vec4(col.rgb*(.72+.5*n+.22*(-v.y))*n,n);}}`);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const vuoto = gl.createVertexArray(), vao = gl.createVertexArray(), buf = gl.createBuffer(), MAXP = 1700, dati = new Float32Array(MAXP * 10);
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, dati.byteLength, gl.DYNAMIC_DRAW);
  [[4, 0], [4, 16], [2, 32]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, o); gl.vertexAttribDivisor(i, 1); });
  function trama(b, mip, rip) {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); const w = b.width, h = b.height;
    if (b.data) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, b.data); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    for (const e of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, e, rip ? gl.REPEAT : gl.CLAMP_TO_EDGE); return t;
  }
  { // nuvolaglia per il fumo, ripetibile senza giunture
    const n = 128, d = new Uint8Array(n * n), f = new Float32Array(n * n); let peso = .5;
    for (let c = 4; c <= 64; c *= 2, peso *= .55) { const g = Float32Array.from({ length: c * c }, random); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x * c / n, Y = y * c / n, i = X | 0, j = Y | 0, u = X - i, v = Y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), G = (p, q) => g[(q % c) * c + p % c]; f[y * n + x] += peso * misto(misto(G(i, j), G(i + 1, j), a), misto(G(i, j + 1), G(i + 1, j + 1), a), b); } }
    for (let i = 0; i < n * n; i++) d[i] = clamp(f[i] / 1.05) * 255; var nuvole = trama({ data: d, width: n, height: n }, true, true);
  }

  /* ---------- pagina ---------- */
  document.documentElement.classList.add('viva');
  const telaio = crea('div', 'telaio', document.body), sezioni = [...document.querySelectorAll('main > section')]; telaio.append(tela);
  const velo = crea('div', 'velo', telaio), titolo = crea('div', 'testo titolo', telaio); titolo.append(...sezioni[0].childNodes);
  const menu = sezioni.filter(s => s.dataset.razzo).slice(0, 4).map((s, i) => {
    const m = { i, nome: s.dataset.razzo, miccia: PUNTI.micce[i], punti: PUNTI.razzi[i], riq: PUNTI.sagome[i] };
    m.t = crea('div', 'testo piatti', telaio); m.h = crea('h2', '', m.t); m.h.textContent = m.nome; m.t.append(...s.childNodes); m.li = [...m.t.querySelectorAll('li')]; m.posti = [];
    m.b = crea('button', 'razzo', telaio); m.b.type = 'button'; m.e = crea('span', '', m.b); m.e.textContent = m.nome; m.b.onclick = () => vai(i + 1); return m;
  });
  const torna = crea('button', 'torna', telaio); torna.type = 'button'; torna.textContent = 'Torna alla cassa'; torna.onclick = () => vai(0);

  /* ---------- misure ---------- */
  let W, H, w, h, ox, oy, scendeCassa, scendeCitta, q = 0;
  function tavolozza() { const l = (W * q | 0) || 1, a = (H * q | 0) || 1; if (tela.width !== l || tela.height !== a) { tela.width = l; tela.height = a; } gl.viewport(0, 0, l, a); }
  function misura() {
    W = telaio.clientWidth; H = telaio.clientHeight; q ||= clamp(devicePixelRatio || 1, 1, (navigator.deviceMemory || 8) <= 4 ? 1.5 : 2); const k = max(W / LARG, H / ALT); w = LARG * k; h = ALT * k; ox = (W - w) / 2;
    oy = max(H - h, min(0, (H - h) * .7, titolo.offsetTop - 14 - .795 * h)); scendeCassa = H - oy - .37 * h; scendeCitta = H * .925 - oy - ORIZ * h; tavolozza();
    for (const m of menu) {
      const [bx, by] = m.punti[2], [px, py] = m.punti[1], X = ox + bx * w, l = W * .235, su = oy + py * h - 40, giu = oy + .70 * h, x0 = clamp(X - l / 2, 4, W - l - 4); m.b.style.cssText = `left:${x0}px;top:${su}px;width:${l}px;height:${giu - su}px`;
      const e = m.e.offsetWidth; m.e.style.left = clamp(ox + px * w - e / 2, 6, W - 6 - e) - x0 + 'px'; disponi(m);
    }
  }
  function disponi(m) { // ogni piatto ha il suo posto nel cielo; oltre tre piatti si alternano a sinistra e a destra
    const n = m.li.length, u = min(W / 100, H * .6 / 100), sicuro = parseFloat(getComputedStyle(torna).top) + 44, alto = sicuro + (H > 720 ? 14 : 2); m.h.style.top = alto + 'px';
    const A = alto + m.h.offsetHeight + H * .012, B = H * .925 - .068 * h - 8, passo = (B - A) / max(1, n); m.posti = m.li.map((li, i) => {
      const s = li.style, T = A + i * passo; let x, y, R;
      if (n <= 3) { s.cssText = `left:${u * 7}px;right:${u * 7}px;text-align:center;font-size:${u * (n < 3 ? 6.7 : 6.2)}px`; const a = li.offsetHeight; R = clamp((passo - a - 8) / 2.16, 26, W * .31); y = T + R * 1.02; x = W * (n === 1 ? .5 : i % 2 ? .56 : .44); s.top = min(T + R * 2.14, T + passo - a) + 'px'; }
      else { const d = i % 2; R = clamp(passo * .60, 20, W * .17); y = T + passo / 2; x = d ? W - W * .185 : W * .185; const lato = W * .185 + R * .92 + 6; s.cssText = `${d ? 'right' : 'left'}:${lato}px;width:${W - lato - 14}px;text-align:${d ? 'right' : 'left'};font-size:${min(u * 5.9, passo * .40)}px`; s.top = y - li.offsetHeight / 2 + 'px'; }
      return { x, y, R };
    });
  }

  /* ---------- foto: scaricate, preparate e messe sulla scheda grafica prima di servire ---------- */
  const T = {}, attese = {}; let coda = [];
  const prendi = nome => attese[nome] ||= fetch(`foto/${nome}.webp?v=2`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => createImageBitmap(b)).then(b => new Promise(ok => coda.push([nome, b, ok]))).catch(() => { delete attese[nome]; });
  function carica() { const x = coda.shift(); if (!x) return; T[x[0]] = trama(x[1], !/^(accesa|vuota)/.test(x[0])); x[1].close(); x[2](); } // una per immagine, cosi' non si inceppa
  const pronto = m => T['vuota-' + (m.i + 1)] && T['razzo-' + (m.i + 1)] && T.davanti;

  /* ---------- scintille, aloni e fumo ---------- */
  const P = Array.from({ length: 1400 }, () => ({ v: 0 })); let prossimo = 0, usati = 0, legame = 1; // legame: quanto le scintille nate adesso scendono insieme alla cassa quando la vista sale
  function nasce(tipo, x, y, vx, vy, vita, d, r, g, b, a, peso = 0, freno = 0) { const p = P[prossimo]; prossimo = (prossimo + 1) % P.length; p.k = tipo; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.v = p.V = vita; p.d = d; p.r = r; p.g = g; p.b = b; p.a = a; p.peso = peso; p.f = freno; p.q = legame; }
  function metti(x, y, dx, dy, r, g, b, a, d, k) { if (usati >= MAXP) return; const o = usati++ * 10; dati[o] = x; dati[o + 1] = y; dati[o + 2] = dx; dati[o + 3] = dy; dati[o + 4] = r; dati[o + 5] = g; dati[o + 6] = b; dati[o + 7] = a; dati[o + 8] = d; dati[o + 9] = k; }
  function particelle(dt, fumo) {
    for (const p of P) {
      if (p.v <= 0 || (p.k >= 3) !== fumo) continue; p.v -= dt; if (p.v <= 0) continue; const f = exp(-p.f * dt); p.vx *= f; p.vy = p.vy * f + p.peso * dt; p.x += p.vx * dt; p.y += p.vy * dt + discesa * p.q; const e = p.v / p.V;
      if (p.k === 2) { const z = p.v * p.d * 9; metti(p.x, p.y, cos(z) * p.f * 9, sin(z) * p.f * 5, p.r, p.g, p.b, min(1, e * 3), .75, 2); continue; } // fili di paglia che volano
      if (fumo) { const X = (p.x - fiamma.x) / (W * .20), Y = (p.y - fiamma.y) / (W * .24), l = fiamma.f * 1.5 / (1 + 2.2 * (X * X + Y * Y)); metti(p.x, p.y, 0, 0, p.r * (1 + l * 1.5), p.g * (1 + l * .85), p.b * (1 + l * .35), p.a * min(1, (1 - e) * 7) * e ** 1.5, p.d * (1 + 2.6 * (1 - e)), p.k); } else if (0) metti(p.x, p.y, 0, 0, p.r, p.g, p.b, p.a * min(1, (1 - e) * 8) * e * e, p.d * (1 + 2.4 * (1 - e)), p.k); else if (p.k === 1) metti(p.x, p.y, 0, 0, p.r, p.g, p.b, p.a * e * e, p.d, 1);
      else metti(p.x, p.y, p.vx * .028, p.vy * .028, p.r, p.g * (.45 + .55 * e), p.b * e, p.a * min(1, e * 2.2), p.d, 0);
    }
  }
  const resto = {}; const quante = (nome, n) => { const t = (resto[nome] || 0) + n, i = t | 0; resto[nome] = t - i; return i; }; // stesso numero di scintille al secondo, qualunque sia la velocita' del telefono
  function sprizza(nome, x0, y0, x1, y1, n, forza, dx, dy, d = 1.5) { for (let i = 0, k = quante(nome, n); i < k; i++) { const a = random() * 2 * PI, v = (20 + 130 * random() ** 2) * forza, t = random(); nasce(0, misto(x0, x1, t), misto(y0, y1, t), cos(a) * v + dx, sin(a) * v + dy, .16 + .42 * random(), d, 1, .72, .34, 1, 260, 1.6); } }

  /* ---------- fuochi ---------- */
  let fuochi = [], vecchi = [], comete = [], lontani = [], lampo = [0, 0, 0], spegne = 1, spegnendo = false;
  function scoppia(x, y, R, m, i, giro = 0, piccolo = false) {
    const forma = FORME[piccolo ? (i % 2) + 1 : (m + i) % 4], t = m === 3 && !piccolo ? TINTE[[3, 0, 4, 2, 5, 1][i % 6]] : TINTE[piccolo ? i % 6 : [m, m, m === 0 ? 1 : 0][i % 3]];
    const f = { x, y, R, m, i, giro, forma, t, eta: 0, seme: random() * 90, piccolo, forza: piccolo ? .55 : giro ? .8 : 1 };
    if (!piccolo) nasce(1, x, y, 0, 0, giro ? .26 : .34, R * (giro ? 1.0 : 1.4), ...t[0].map(c => .30 + .70 * c), giro ? .5 : .9); return f;
  }
  function disegnaFuoco(f) {
    const F = f.forma, U = fuoco.U; gl.uniform4f(U.dove, f.x, f.y, f.R, f.eta); gl.uniform4f(U.forma, F[0], F[1], F[2], F[3]); gl.uniform4f(U.resto, f.seme, f.piccolo ? 42 : f.R < 60 ? F[4] * .72 | 0 : F[4], f.piccolo ? 1.5 : clamp(f.R * .036, 2.1, 3.8), F[6]);
    gl.uniform3fv(U.C1, f.t[0]); gl.uniform3fv(U.C2, f.t[1]); gl.uniform2f(U.luce, f.forza * (f.piccolo ? 1 : spegne), F[5]); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (TRATTI + 1) * 2, f.piccolo ? 42 : f.R < 60 ? F[4] * .72 | 0 : F[4]);
  }

  /* ---------- regia ---------- */
  let giuPrec = 0, discesa = 0, scossa = 0, sx = 0, sy = 0, ang = 0; const fiamma = { x: 0, y: 0, f: 0, l: 0, a: 0, taglio: 1e5 };
  let cam = 0, fase = 'casa', t = 0, attuale = null, fine = null, luceA = 0, luceV = 0, daCam = 0, versoCam = 0, durCam = 1, tCam = 1, tremolo = 1, prevX = 0, prevY = 0, prossimoLontano = .6, brucia = 0;
  const MICCIA = 1.35, INNESCO = .50, SALITA = 1.55;
  const muovi = (a, d) => { daCam = cam; versoCam = a; durCam = d; tCam = 0; }, scena = (f, m) => new Promise(ok => { fase = f; t = 0; attuale = m; fine = ok; }), finisci = () => { const f = fine; fine = null; f && f(); };
  const lungo = (l, x) => { const n = l.length - 1; x = clamp(x) * n; const i = min(n - 1, x | 0), f = x - i; return [misto(l[i][0], l[i + 1][0], f), misto(l[i][1], l[i + 1][1], f)]; };
  const meta0 = () => [W * .5, H * .40];
  function aprite(m, x, y) { // il razzo si apre: una cometa per ogni piatto
    nasce(1, x, y, 0, 0, .30, W * .22, 1, .82, .52, 1); sprizza('apre', x, y, x, y, 46, 1.7, 0, 0);
    m.posti.forEach((p, i) => comete.push({ m, i, x0: x, y0: y, x1: p.x, y1: p.y, cx: misto(x, p.x, .5) + (p.x - x) * .25, cy: min(y, p.y) - H * .05, t: -i * .13, d: .50, px: x, py: y }));
  }
  function passoRegia(dt, ora) {
    t += dt; if (tCam < 1) { tCam = min(1, tCam + dt / durCam); const e = tCam; cam = misto(daCam, versoCam, e * e * e * (e * (6 * e - 15) + 10)); }
    tremolo += ((.72 + .28 * sin(ora * 31) * sin(ora * 47 + 1) + .10 * (random() - .5)) - tremolo) * min(1, dt * 40);
    const giu = scendeCassa * cam, m = attuale; discesa = giu - giuPrec; giuPrec = giu; prevY += discesa * legame; fiamma.f *= exp(-dt * 9); scossa *= exp(-dt * 5); sx = (random() - .5) * scossa; sy = (random() - .5) * scossa;
    if (fase === 'miccia') {
      brucia = min(1, t / MICCIA); const pr = pronto(m), [a, b] = lungo(m.miccia, brucia), x = ox + a * w, y = oy + b * h + giu; if (t < dt * 1.5) { prevX = x; prevY = y; }
      sprizza('miccia', prevX, prevY, x, y, dt * 190, .8, 0, -26, 1.25); if (quante('fumoM', dt * 9)) nasce(3 + random() * 6, x, y - 3, 6 * (random() - .5), -26, 1.2, 7, .26, .24, .25, .30, 0, .4);
      metti(x, y, 0, 0, 1, .66, .30, .85 * tremolo, 25, 1); metti(x, y, 0, 0, 1, .93, .78, 1, 5.5, 1); luceA = min(1, t / .25) * tremolo; luceV = 0; prevX = x; prevY = y;
      if (t >= MICCIA && (pr || t > 7)) { fase = 'innesco'; t = 0; }
    } else if (fase === 'innesco') { // prende fuoco: trema, il fumo esce dalla cassa, la paglia si illumina
      const u = min(1, t / INNESCO), [bx] = m.punti[0], [cx, cy] = m.punti[2], X = ox + bx * w, Y = oy + .598 * h; legame = 1; luceV = morbido(0, .5, u) * (.80 + .20 * tremolo); luceA = tremolo * (1 - luceV); scossa = max(scossa, 1 + 2.6 * u);
      m.x = ox + cx * w + sx * 1.2; m.y = oy + cy * h + sy - 3 * u * u; m.s = 1; m.vola = 0; m.mosso = 0; ang = sx * .0022; Object.assign(fiamma, { x: X, y: Y, f: u, l: 0 });
      sprizza('innesco', X - w * .045, Y, X + w * .045, Y, dt * (120 + 620 * u), 1.5, 0, -150, 1.4); metti(X, Y, 0, 0, 1, .60, .24, .55 * u * tremolo, W * .19, 1);
      for (let i = 0, k = quante('fumo', dt * 46 * (.3 + u)); i < k; i++) { const d = random() < .5 ? -1 : 1; nasce(3 + random() * 6, X + d * w * .05 * random(), Y + 6, d * (22 + 88 * random()), -16 - 46 * random(), 1.5 + 1.1 * random(), 15 + 10 * random(), .36, .33, .33, .62, -12, 1.5); }
      if (u >= 1) { fase = 'salita'; t = 0; prevX = X; prevY = oy + m.punti[0][1] * h; muovi(1, 1.7); scossa = 6; for (let i = 0; i < 22; i++) nasce(2, X + (random() - .5) * w * .12, Y + 2, 190 * (random() - .5), -90 - 190 * random(), .9 + .6 * random(), 1 + random() * 2.5, .86, .66, .36, 1, 420, .35 + .5 * random()); }
    } else if (fase === 'salita') {
      const u = min(1, t / SALITA), [mx, my] = meta0(), e = 1 - (1 - u) ** 2.5 * (1 + 2.5 * u), [bx, by] = m.punti[0], [cx, cy] = m.punti[2], s = misto(1, .055, morbido(.16, .97, u)), onda = sin(u * 9 + m.i) * W * .012 * morbido(.38, .6, u) * (1 - u);
      const x = misto(ox + cx * w, mx, morbido(.40, 1, e)) + onda + sx, y = misto(oy + cy * h + giu, my, e) + sy, verso = clamp((x - (m.x || x)) / max(.5, abs(y - discesa - (m.y || y))) * .8, -.22, .22) * morbido(.30, .50, u) + .012 * sin(t * 34) * (1 - u); ang += (verso - ang) * min(1, dt * 9);
      const dx = (bx - cx) * w * s, dy = (by - cy) * h * s, fx = x + dx * cos(ang) - dy * sin(ang), fy = y + dx * sin(ang) + dy * cos(ang), bordo = oy + .600 * h + giu, dentro = fy > bordo;
      legame = s; luceV = 1; luceA = 0; m.x = x; m.y = y; m.s = s; m.vola = u; m.mosso = clamp((prevY - fy) / max(1, m.riq[3] * h * s) * .5, 0, .011); scossa = max(scossa, 5 * (1 - u * 4)); Object.assign(fiamma, { x: fx, y: min(fy, bordo), f: .9 + .2 * tremolo, l: W * misto(.62, .13, morbido(.15, 1, u)) * (.88 + .16 * tremolo), a: ang, taglio: bordo });
      if (!dentro) sprizza('scarico', prevX, min(prevY, bordo), fx, fy + fiamma.l * .12, dt * 980, misto(1.15, .5, u), -sin(ang) * 260 * s, misto(330, 70, u), misto(1.7, 1, u));
      if (fy > bordo - h * .16) sprizza('bordo', fx - w * .05, bordo, fx + w * .05, bordo, dt * 700, 2.1, 0, -110, 1.5);
      for (let i = 0, k = quante('fumo', dt * (u < .35 ? 46 : 26)); i < k; i++) { const c = random(), basso = u < .22, d = random() < .5 ? -1 : 1; nasce(3 + random() * 6, misto(prevX, fx, c) + (basso ? d * w * .05 : 0), min(misto(prevY, fy, c) + fiamma.l * .35, bordo + 4), basso ? d * (30 + 120 * random()) : 16 * (random() - .5), basso ? -30 * random() : 26 * random(), 1.7 + 1.3 * random(), misto(17, 5, morbido(0, .8, u)), .34, .32, .34, .58, -5, 1.3); }
      metti(fx, min(fy, bordo), 0, 0, 1, .62, .28, .62 * tremolo, W * misto(.30, .09, u), 1); prevX = fx; prevY = fy;
      if (u >= 1) { m.vola = -1; fiamma.f = 0; legame = 0; aprite(m, mx, my); fase = 'cielo'; t = 0; }
    } else if (fase === 'cometa') { // da un razzo all'altro senza ridiscendere
      const u = min(1, t / .95), [mx, my] = meta0(), e = 1 - (1 - u) ** 2.2, x = mx + sin(u * 5) * W * .012 * (1 - u), y = misto(H + 24, my, e); if (t < dt * 1.5) { prevX = x; prevY = y; }
      sprizza('scarico', prevX, prevY, x, y, dt * 330, .65, 0, 50, 1.3); metti(x, y, 0, 0, 1, .66, .34, .85, W * .10, 1); metti(x, y, 0, 0, 1, .94, .8, 1, 8, 1); prevX = x; prevY = y; Object.assign(fiamma, { x, y, f: 1, l: W * .13, a: 0, taglio: 1e5 }); if (u >= 1) { fiamma.f = 0; aprite(m, mx, my); fase = 'cielo'; t = 0; }
    }
    for (const c of comete) {
      c.t += dt; if (c.t < 0) continue; const u = min(1, c.t / c.d), e = 1 - (1 - u) ** 1.8, a = 1 - e, x = a * a * c.x0 + 2 * a * e * c.cx + e * e * c.x1, y = a * a * c.y0 + 2 * a * e * c.cy + e * e * c.y1; sprizza('com' + c.i, c.px, c.py, x, y, dt * 120, .35, 0, 20, 1.2);
      metti(x, y, 0, 0, 1, .74, .42, .8 * spegne, W * .06, 1); c.px = x; c.py = y; if (u >= 1) { c.fatta = true; if (!spegnendo) { fuochi.push(scoppia(c.x1, c.y1, c.m.posti[c.i].R, c.m.i, c.i)); c.m.li[c.i].classList.add('su'); } if (c.i === c.m.li.length - 1 || !comete.some(z => !z.fatta)) finisci(); }
    }
    if (comete.some(c => c.fatta)) comete = comete.filter(c => !c.fatta);
    spegne = clamp(spegne + (spegnendo ? -dt / .35 : dt / .1)); if (spegnendo && !spegne) { fuochi = []; vecchi = []; comete = []; }
    for (let i = 0; i < fuochi.length; i++) { const f = fuochi[i]; f.eta += dt; if (f.eta > f.forma[3] * (.50 + (f.i * 7 % 5) * .025) && !spegnendo) { vecchi.push(f); fuochi[i] = scoppia(f.x, f.y, f.R, f.m, f.i, f.giro + 1); } } for (const f of vecchi) f.eta += dt; while (vecchi.length && vecchi[0].eta > vecchi[0].forma[3]) vecchi.shift();
    if (fase === 'casa' && cam < .02) { if ((prossimoLontano -= dt) < 0) { prossimoLontano = .9 + random() * 1.5; lontani.push(scoppia(W * (.06 + .88 * random()), oy + h * (ORIZ - .045 - .11 * random()), W * (.030 + .035 * random()), 0, random() * 6 | 0, 0, true)); } } // altri festeggiano, laggiu' in citta'
    for (const f of lontani) f.eta += dt; if (lontani.length && lontani[0].eta > 3.2) lontani.shift();
    const a = exp(-dt * 9), n = [0, 0, 0]; for (const f of fuochi) { const k = exp(-f.eta * 2.6) * f.forza * spegne * .8; for (let i = 0; i < 3; i++) n[i] += f.t[0][i] * k; } for (let i = 0; i < 3; i++) lampo[i] = max(min(1.3, n[i]), lampo[i] * a);
    if (fase === 'casa' || fase === 'cielo') { const g = exp(-dt * 7); luceA *= g; if (fase === 'cielo' && cam > .97) luceV = 0; }
  }
  function lega(pr) { gl.useProgram(pr.p); if (pr.U.schermo) gl.uniform2f(pr.U.schermo, W, H); }
  const unita = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
  function lastra(A, B, x, y, l, a, quanto, alta, masch, op, r = 1, g = 1, b = 1) { unita(0, A); unita(1, B || A); gl.uniform4f(foto.U.riq, x, y, l, a); gl.uniform4f(foto.U.mix_, B ? quanto : 0, alta, masch, op); gl.uniform3f(foto.U.tinta, r, g, b); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function spedisci() { if (!usati) return; lega(scintille); unita(0, nuvole); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, dati.byteLength, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dati, 0, usati * 10); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, usati); gl.bindVertexArray(vuoto); usati = 0; }
  function disegna(dt, ora) {
    sy ||= 0; const giu = scendeCassa * cam, lon = scendeCitta * cam, m = attuale, n = m ? m.i + 1 : 0; usati = 0; gl.bindVertexArray(vuoto);
    gl.disable(gl.BLEND); lega(cielo); gl.uniform4f(cielo.U.dati, H, oy + ORIZ * h + lon, h, H / tela.height); gl.uniform3fv(cielo.U.lampo, lampo); gl.uniform1f(cielo.U.ora, ora % 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND);
    if (lontani.length) { lega(fuoco); for (const f of lontani) { const y = f.y; f.y += lon; disegnaFuoco(f); f.y = y; } }
    if (T.citta) { lega(foto); gl.uniform1i(foto.U.B, 1); gl.uniform1i(foto.U.M, 2); lastra(T.citta, T['citta-nitida'], ox, oy + .3 * h + lon, w, .6 * h, morbido(.15, .9, cam), 798 / 1404, 0, 1, 1 + lampo[0] * .5, 1 + lampo[1] * .5, 1 + lampo[2] * .5); }
    if (T.cassa && cam < .999) {
      const x = ox + sx, y = oy + CIMA * h + giu + sy, a = (1 - CIMA) * h, B = luceV > 0 ? T['vuota-' + n] : T['accesa-' + n], A = luceV > 0 && luceV < 1 && T['accesa-' + n] ? T['accesa-' + n] : T.cassa, buio = luceV > 0 && fase !== 'innesco' ? 1 - .55 * morbido(.10, .70, fase === 'salita' ? m.vola : 1) + .05 * tremolo : 1; lega(foto);
      if (luceV >= 1 && B) lastra(B, null, x, y, w, a, 0, 1, 0, 1, buio, buio, buio); else lastra(A, B, x, y, w, a, luceV > 0 ? luceV : luceA, 1, 0, 1);
    }
    if (fase === 'miccia' && brucia > 0) { const l = m.miccia, k = l.length - 1, d = h * .00195; for (let i = 0; i < brucia * k; i++) { const p = l[i], z = brucia * k - i < 1 ? lungo(l, brucia) : l[i + 1], X = (p[0] + z[0]) / 2, Y = (p[1] + z[1]) / 2; metti(ox + X * w, oy + Y * h + giu, (z[0] - p[0]) * w, (z[1] - p[1]) * h, .060, .044, .038, 1, d, 2); } spedisci(); }
    particelle(dt, true); spedisci();
    if ((fase === 'salita' || (fase === 'innesco' && luceV > 0)) && m.vola >= 0 && T['razzo-' + n]) { lega(foto); unita(2, T.davanti); gl.uniform4f(foto.U.masch, ox + sx, oy + CIMA * h + giu + sy, w, (1 - CIMA) * h); const r = m.riq, s = m.s, [cx, cy] = m.punti[2]; gl.uniform3f(foto.U.perno, m.x, m.y, ang); gl.uniform1f(foto.U.mosso, m.mosso); lastra(T['razzo-' + n], null, m.x + (r[0] - cx) * w * s, m.y + (r[1] - cy) * h * s, r[2] * w * s, r[3] * h * s, 0, 1, m.vola < .5 ? 1 : 0, fase === 'innesco' ? min(1, luceV * 4) : 1 - morbido(.86, 1, m.vola)); gl.uniform3f(foto.U.perno, 0, 0, 0); gl.uniform1f(foto.U.mosso, 0); }
    if (fiamma.f > .02 && fiamma.l > 0 && fiamma.y < fiamma.taglio + 1) { const z = tela.height / H; lega(getto); gl.uniform2f(getto.U.taglio, (H - fiamma.taglio - 6) * z, 26 * z); unita(0, nuvole); gl.uniform4f(getto.U.dove, fiamma.x, fiamma.y, fiamma.a, min(1, fiamma.f)); gl.uniform2f(getto.U.misure, fiamma.l * .34, fiamma.l); gl.uniform1f(getto.U.ora, ora % 100); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    if (fuochi.length) { lega(fuoco); for (const f of vecchi) disegnaFuoco(f); for (const f of fuochi) disegnaFuoco(f); }
  }

  /* ---------- battito: 60 immagini al secondo quando succede qualcosa, 30 a riposo ---------- */
  let prec = 0, lenti = 0, contati = 0, acceso = false; const storia = window.__fuochi = { dt: [], get q() { return q; }, get fase() { return fase; }, get cam() { return cam; } };
  function giro(ora) {
    requestAnimationFrame(giro); const riposo = fase === 'casa' && tCam >= 1 && !fuochi.length, d = ora - prec; if (riposo && d < 30 && !coda.length) return; prec = ora; carica();
    const dt = min(.05, max(0, d / 1000)); if (storia.dt.length < 4000) storia.dt.push(d);
    if (!riposo && d < 200) { contati++; if (d > 21) lenti++; if (contati >= 24) { if (lenti > 9 && q > 1) { q = max(1, q * .82); tavolozza(); } contati = lenti = 0; } } // telefono in affanno: meno pixel, stessa fluidita'
    disegna(dt, ora / 1000); passoRegia(dt, ora / 1000); particelle(dt, false); spedisci();
    if (!acceso && T.cassa && T.citta) { acceso = true; tela.classList.add('su'); testi(-1); }
  }

  /* ---------- testi e navigazione ---------- */
  function testi(i) { // -1 = cassa, null = in volo, 0-3 = piatti
    const casa = i === -1; titolo.classList.toggle('su', casa); velo.classList.toggle('su', casa); torna.inert = !(i >= 0 && i !== null);
    for (const m of menu) { m.b.inert = !casa; m.t.classList.toggle('su', m.i === i); m.t.setAttribute('aria-hidden', m.i !== i); }
  }
  const attesa = ms => new Promise(r => setTimeout(r, ms));
  async function spegni() { spegnendo = true; const m = menu[dove]; m.t.classList.remove('su'); await attesa(360); m.li.forEach(l => l.classList.remove('su')); fuochi = []; vecchi = []; comete = []; spegnendo = false; spegne = 1; }
  const immobile = m => { cam = m ? 1 : 0; tCam = 1; fuochi = m ? m.posti.map((p, i) => Object.assign(scoppia(p.x, p.y, p.R, m.i, i), { eta: .95 })) : []; menu.forEach(n => n.li.forEach(l => l.classList.toggle('su', n === m))); fase = m ? 'cielo' : 'casa'; requestAnimationFrame(() => { disegna(0, 0); disegna(0, 0); }); };
  let dove = -1, meta = -1, occupato = false;
  async function parti() {
    if (occupato) return; occupato = true;
    while (dove !== meta) {
      const v = meta;
      if (fermo) { testi(null); immobile(v >= 0 ? menu[v] : null); dove = v; continue; }
      if (dove >= 0) { testi(null); await spegni(); }
      if (v < 0) { luceA = luceV = 0; legame = 0; attuale = null; fase = 'torna'; muovi(0, 1.5); await attesa(1250); fase = 'casa'; dove = -1; }
      else { testi(null); menu[v].t.classList.add('su'); const casa = dove < 0; dove = v; await scena(casa ? 'miccia' : 'cometa', menu[v]); }
    }
    testi(dove); occupato = false;
  }
  const vai = i => { meta = i - 1; scrollTo({ top: sezioni[i].offsetTop, behavior: 'instant' }); parti(); };
  addEventListener('scroll', () => { const p = scrollY / sezioni[0].offsetHeight, d = p - (meta + 1); if (abs(d) > .3) { meta = clamp(d > 0 ? Math.ceil(p - .3) : Math.floor(p + .3), 0, menu.length) - 1; parti(); } }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') vai(0); });
  function sistema() { misura(); for (const f of [...fuochi, ...vecchi]) Object.assign(f, menu[f.m].posti[f.i]); }
  let largo = innerWidth, altoS = innerHeight; addEventListener('resize', () => { if (innerWidth !== largo || abs(innerHeight - altoS) > 120) { largo = innerWidth; altoS = innerHeight; sistema(); if (fermo) disegna(0, 0); } });
  tela.addEventListener('webglcontextlost', () => location.reload());

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0); misura(); document.fonts?.ready.then(sistema); torna.inert = true; for (const m of menu) m.b.inert = true;
  if (fermo) { const su = () => { carica(); if (coda.length || !T['citta-nitida']) return requestAnimationFrame(su); immobile(null); tela.classList.add('su'); testi(-1); }; requestAnimationFrame(su); } else requestAnimationFrame(giro);
  (async () => { await Promise.all(['cassa', 'citta'].map(prendi)); await Promise.all(['citta-nitida', 'davanti'].map(prendi)); for (const g of ['razzo-', 'vuota-', 'accesa-']) if (!fermo) for (const m of menu) await prendi(g + (m.i + 1)); })();
})();
