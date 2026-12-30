// Fa partire i razzi e i fuochi. Per cambiare i piatti non serve toccare questo file: basta index.html.
(() => {
  'use strict';
  const LARG = 1080, ALT = 2340, CIMA = 780 / ALT, ORIZ = .47; // proporzioni delle foto, dove comincia la cassa, linea dell'orizzonte
  const PUNTI = {"micce":[[[0.2446,0.6768],[0.2418,0.6784],[0.2379,0.6808],[0.2331,0.6833],[0.2276,0.685],[0.2212,0.6861],[0.2139,0.6868],[0.2062,0.687],[0.1987,0.6865],[0.191,0.6852],[0.183,0.6834],[0.1755,0.6809],[0.1694,0.678],[0.1647,0.6744],[0.1611,0.6703],[0.1587,0.6658],[0.1578,0.6614],[0.1589,0.6571],[0.1617,0.6527],[0.1655,0.6482],[0.1697,0.6436],[0.1748,0.6389],[0.1808,0.634],[0.1868,0.6291],[0.1914,0.6247],[0.1943,0.6199],[0.196,0.615],[0.1973,0.6113],[0.1988,0.6102],[0.2009,0.6127],[0.2032,0.6178],[0.2053,0.6239],[0.2069,0.6294],[0.2078,0.6347],[0.2083,0.6402],[0.2086,0.6452],[0.2087,0.6486]],[[0.4015,0.7055],[0.397,0.7065],[0.3906,0.708],[0.3837,0.7091],[0.3778,0.7093],[0.3729,0.708],[0.3683,0.7058],[0.3649,0.7032],[0.3633,0.7004],[0.3643,0.6974],[0.3672,0.6942],[0.3712,0.6908],[0.3755,0.6876],[0.38,0.6845],[0.3852,0.6814],[0.3907,0.6784],[0.3963,0.6752],[0.4024,0.6719],[0.4091,0.6687],[0.4152,0.6652],[0.42,0.6615],[0.4232,0.6574],[0.4253,0.6529],[0.4263,0.6483],[0.4259,0.6437],[0.4234,0.6389],[0.4191,0.634],[0.4146,0.6292],[0.4114,0.6247],[0.4102,0.6199],[0.4101,0.6149],[0.4104,0.6112],[0.4103,0.6102],[0.4098,0.6127],[0.4093,0.6178],[0.4086,0.6238],[0.408,0.6294],[0.4073,0.6346],[0.4066,0.6401],[0.4059,0.6451],[0.4054,0.6485]],[[0.6132,0.701],[0.6078,0.6987],[0.5999,0.6953],[0.592,0.6913],[0.5863,0.6871],[0.5832,0.6823],[0.5816,0.6769],[0.5815,0.6715],[0.5835,0.6668],[0.5883,0.6626],[0.5955,0.6588],[0.6034,0.6558],[0.6104,0.6546],[0.617,0.6556],[0.6238,0.6585],[0.629,0.6621],[0.6311,0.6653],[0.6291,0.6684],[0.6241,0.6719],[0.6173,0.6747],[0.6101,0.6759],[0.6015,0.6751],[0.5914,0.6728],[0.5816,0.6696],[0.5742,0.6658],[0.5694,0.6614],[0.5662,0.6561],[0.5647,0.6505],[0.5652,0.6451],[0.5687,0.6398],[0.5747,0.6345],[0.5812,0.6294],[0.5856,0.6247],[0.5873,0.6198],[0.5875,0.6148],[0.5872,0.6112],[0.5873,0.6101],[0.588,0.6126],[0.5888,0.6176],[0.5896,0.6237],[0.5905,0.6292],[0.5913,0.6344],[0.5922,0.6399],[0.5931,0.6449],[0.5936,0.6483]],[[0.8838,0.7016],[0.8798,0.7025],[0.8741,0.7039],[0.8677,0.705],[0.8617,0.705],[0.8558,0.7036],[0.8496,0.7012],[0.844,0.6982],[0.8399,0.6947],[0.8373,0.6904],[0.8359,0.6854],[0.8356,0.6802],[0.8365,0.6753],[0.8395,0.6707],[0.8442,0.6663],[0.8487,0.6619],[0.8512,0.6574],[0.851,0.6526],[0.8491,0.6476],[0.8461,0.6427],[0.8424,0.6383],[0.8376,0.6345],[0.8315,0.6312],[0.8253,0.628],[0.8204,0.6247],[0.8171,0.6203],[0.8148,0.6153],[0.8128,0.6114],[0.8105,0.6102],[0.8075,0.6128],[0.8043,0.6179],[0.8013,0.624],[0.7989,0.6295],[0.7972,0.6347],[0.7961,0.6403],[0.7953,0.6452],[0.7948,0.6487]]],"razzi":[[[0.2145,0.7496],[0.184,0.448],[0.2003,0.6096]],[[0.3995,0.6759],[0.3903,0.3593],[0.3954,0.5343]],[[0.5996,0.7114],[0.6141,0.4157],[0.6065,0.5711]],[[0.7866,0.7675],[0.8181,0.466],[0.8014,0.6258]]],"sagome":[[0.1165,0.4455,0.1829,0.5559],[0.3171,0.3572,0.1512,0.6357],[0.5255,0.4127,0.1698,0.5887],[0.7022,0.4637,0.1844,0.5377]]}; // nella foto: percorso delle micce, base e punta dei razzi, riquadro di ogni razzo
  // colori: [appena scoppiato, mentre si spegne, cuore]
  const ORO = [[1, .66, .24], [1, .42, .12], [1, .88, .62]], RUBINO = [[1, .10, .14], [1, .50, .20], [1, .78, .40]], ZAFFIRO = [[.20, .42, 1], [.62, .80, 1], [.95, .97, 1]], SMERALDO = [[.12, .92, .42], [1, .76, .30], [1, .86, .50]], ROSA = [[1, .20, .58], [1, .62, .50], [1, .86, .62]], VIOLA = [[.56, .26, 1], [.60, .76, 1], [1, .60, .90]], ARGENTO = [[.86, .92, 1], [.95, .97, 1], [1, .78, .46]];
  // forme: tenuta, caduta, scia, durata, stelle, cuore interno, istante in cui si divide, polvere luminosa, testa, crepitio, spessore
  const SALICE = [1.75, .34, 1.45, 3.9, 68, 0, 0, 1, .8, .1, 1], CRISANTEMO = [2.5, .15, .62, 2.9, 104, .24, 0, .35, .7, 0, 1], PALMA = [1.95, .26, 1.15, 3.3, 24, 0, 0, .95, 1.3, .15, 1.75], PEONIA = [3.0, .13, .17, 2.8, 140, .30, 0, 0, 1.5, 0, 1.05], CROCETTE = [2.3, .17, .46, 2.9, 72, 0, .58, .30, 1.0, .1, 1.05], PIOGGIA = [2.3, .24, .60, 3.5, 104, 0, 0, .75, .8, 1, .9], DALIA = [2.2, .15, .55, 2.9, 44, .32, 0, .25, 1.1, 0, 1.55];
  const SCELTA = [[[SALICE, ORO], [CRISANTEMO, ORO], [CROCETTE, RUBINO], [PALMA, ORO]], [[CRISANTEMO, RUBINO], [PALMA, ORO], [PEONIA, RUBINO], [PIOGGIA, ARGENTO]], [[CRISANTEMO, ZAFFIRO], [CROCETTE, ARGENTO], [SALICE, ORO], [PEONIA, ZAFFIRO]], [[PALMA, SMERALDO], [SALICE, ORO], [PEONIA, ROSA], [CROCETTE, ZAFFIRO], [DALIA, VIOLA], [CRISANTEMO, RUBINO], [PIOGGIA, SMERALDO]]]; // [razzo][piatto]
  const { min, max, abs, exp, sin, cos, random, round, PI } = Math, clamp = (x, a = 0, b = 1) => min(b, max(a, x)), morbido = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misto = (a, b, t) => a + (b - a) * t;
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { const s = sessionStorage.semplice; if (s) { delete sessionStorage.semplice; if (Date.now() - s < 2e4) return; } } catch { } // le foto non arrivano: meglio il menu scritto che una pagina vuota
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
  const cielo = programma('void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}', RUMORE + `uniform vec4 dati;uniform sampler2D L,N;uniform vec2 schermo;uniform float ora,fumo;out vec4 c; // dati: altezza schermo in punti, orizzonte, altezza foto, punti per pixel
    void main(){vec2 p=vec2(gl_FragCoord.x,0.)*dati.w;p.y=dati.x-gl_FragCoord.y*dati.w;float a=(dati.y-p.y)/dati.z;
      vec3 q=mix(vec3(.225,.155,.137),vec3(.066,.074,.150),smoothstep(-.02,.15,a));q=mix(q,vec3(.022,.029,.075),smoothstep(.08,.75,a));
      vec2 s=vec2(p.x,dati.y-p.y)/19.,i=floor(s);float h=caso(i+7.);if(h>.80){vec2 o=vec2(caso(i+3.),caso(i+51.))*.7+.15;float d=length((s-i-o)*19.),g=(h-.80)*5.;q+=vec3(.80,.86,1.)*exp(-d*d*2.6)*(.10+.62*g*g*g)*smoothstep(.06,.4,a)*(.82+.18*sin(ora*(1.+g)+h*400.));}
      vec3 l=texture(L,gl_FragCoord.xy*dati.w/schermo).rgb;float nu=0.;if(fumo>.01)nu=texture(N,p/640.+vec2(ora*.004,0.)).r*.6+texture(N,p/250.-vec2(ora*.007,.2)).r*.4; // velo di fumo: si vede solo dove un fuoco lo illumina
      q+=l*(.05+fumo*.62*smoothstep(.34,.78,nu));c=vec4(q+(caso(gl_FragCoord.xy)-.5)/170.,1.);}`);
  const foto = programma('uniform vec4 riq;uniform vec2 schermo;uniform vec3 perno;out vec2 t,s;void main(){t=vec2(gl_VertexID&1,gl_VertexID>>1);s=riq.xy+t*riq.zw;if(perno.z!=0.){vec2 d=s-perno.xy;float a=cos(perno.z),b=sin(perno.z);s=perno.xy+vec2(d.x*a-d.y*b,d.x*b+d.y*a);}gl_Position=vec4(s/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', `uniform sampler2D A,B,M;uniform vec4 mix_,masch;uniform vec3 tinta;uniform float mosso;in vec2 t,s;out vec4 c; // mix_: quanto B, altezza di B rispetto ad A, uso della maschera, opacita'
    void main(){vec4 a=texture(A,t);if(mosso>0.){a*=.2;for(int i=1;i<5;i++)a+=texture(A,t+vec2(0.,mosso*float(i)*.25))*.2;}if(mix_.x>0.){vec2 u=vec2(t.x,t.y/mix_.y);a=mix(a,texture(B,u),mix_.x*(mix_.y<1.?smoothstep(1.,.88,u.y):1.));}
      if(mix_.z>0.){vec2 u=(s-masch.xy)/masch.zw;a*=u.y<0.?1.:texture(M,u).r;}c=vec4(a.rgb*tinta,a.a)*mix_.w;}`);
  // getto del razzo: v.y va dall'ugello alla coda, la turbolenza scorre verso il basso
  const getto = programma('uniform vec4 dove;uniform vec2 misure,schermo;out vec2 v;void main(){v=vec2(float(gl_VertexID&1)*2.-1.,gl_VertexID>>1);vec2 q=vec2(v.x*misure.x,(v.y*1.06-.06)*misure.y);float a=cos(dove.z),b=sin(dove.z);gl_Position=vec4((dove.xy+vec2(q.x*a-q.y*b,q.x*b+q.y*a))/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', `uniform sampler2D N;uniform vec4 dove;uniform float ora;uniform vec2 taglio;in vec2 v;out vec4 c; // dove.w: forza - taglio: sotto il bordo della cassa sfuma
    void main(){float y=max(0.,v.y*1.06-.06),n=texture(N,vec2(v.x*.16+.3,y*.42-ora*2.3)).r-.5,m=texture(N,vec2(v.x*.42-.2,y*.95-ora*3.7)).r-.5,x=v.x+(n*1.1+m*.5)*y*.9,l=.10+.34*pow(y,.75),d=x/l,e=d*d;
      float corpo=exp(-e*1.7)*pow(1.-y,1.4)*(1.+m*1.9*smoothstep(.05,.5,y)),cuore=exp(-e*7.)*exp(-y*4.2);corpo*=smoothstep(0.,.02,v.y);cuore*=smoothstep(0.,.02,v.y);
      vec3 q=mix(vec3(1.,.70,.26),vec3(1.,.30,.05),clamp(y*1.25+e*.30,0.,1.))*corpo*1.25+vec3(1.,.94,.80)*cuore*1.7;c=vec4(q,corpo*.35)*dove.w*smoothstep(taglio.x,taglio.x+taglio.y,gl_FragCoord.y);}`);
  const TRATTI = 15;
  const fuoco = programma(RUMORE + `uniform vec2 schermo;uniform vec4 dove,forma,resto,extra;uniform float passo;out vec2 v;out float forza,punta,te,fitta,capo;flat out float chi,dentro; // dove: x,y,raggio,eta' - forma: tenuta,caduta,scia,durata - resto: seme,stelle,spessore,cuore - extra: divisione,polvere,testa,crepitio
    vec3 D;float V,A;vec2 F(float t){float e=1.-exp(-forma.x*t);vec2 p=D.xy*V*e*(1.+.16*D.z*e)+vec2(0.,forma.y*(t-e/forma.x));if(extra.x>0.&&t>extra.x)p+=vec2(cos(A),sin(A))*.36*(1.-exp(-3.2*(t-extra.x)));return p;}
    void main(){float i=float(gl_InstanceID)*passo,n=resto.y,s=float(gl_VertexID>>1)/${TRATTI}.,g=extra.x>0.?floor(i/4.):i,m=extra.x>0.?n/4.:n;v=vec2(float(gl_VertexID&1)*2.-1.,s);chi=i;
      float h1=caso(vec2(i,resto.x)),h2=caso(vec2(g+19.,resto.x+5.)),h3=caso(vec2(g+71.,resto.x+9.)),y=1.-2.*(g+.5)/m,r=sqrt(max(0.,1.-y*y)),z=g*2.39996+resto.x;D=normalize(vec3(r*cos(z),y,r*sin(z))+(vec3(h3,h2,caso(vec2(g,3.)))-.5)*.24);V=.84+.22*h2+.10*step(.93,h3);A=mod(i,4.)*1.5708+h3*6.;
      dentro=fract(i*.7548777+.31)<resto.w?1.:0.;if(dentro>.5)V*=.50;
      float eta=dove.w,vita=forma.w*(.68+.32*h1)*(1.-.18*dentro),et=min(forma.z*(1.-.5*dentro),eta),an=s*et,t=max(0.,eta-an);te=t;vec2 P=F(t),T=F(t+.015)-F(max(0.,t-.015));P.y+=.10*an*an*extra.y;float l=length(T);T=l>1e-6?T/l:D.xy;fitta=smoothstep(1.3,3.6,l*dove.z*.76);
      float viva=1.-smoothstep(vita*.48,vita,eta);forza=viva*pow(max(0.,1.-s),1.2)*(.70+.30*D.z)*(extra.x>0.&&t<extra.x?.34:1.);punta=eta/vita;
      float mezzo=resto.z*(.86+.24*D.z),lungo=length(F(eta)-F(max(0.,eta-et)))*dove.z;capo=s>0.?1.+s*lungo/mezzo:0.;vec2 p=dove.xy+P*dove.z+vec2(-T.y,T.x)*v.x*mezzo*(1.-.55*s)+(s>0.?vec2(0.):T*mezzo);if(viva<=0.)p=vec2(-99.);gl_Position=vec4(p/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}`,
    RUMORE + `uniform vec4 dove,extra;uniform vec3 C1,C2,C3;uniform float luce;in vec2 v;in float forza,punta,te,fitta,capo;flat in float chi,dentro;out vec4 c;
    void main(){float o=max(0.,1.-capo),d=v.x*v.x+o*o,n=exp(-d*19.),a=exp(-d*4.2)*max(0.,1.-d);vec3 q=mix(dentro>.5?C3:C1,C2,smoothstep(.28,.85,punta+v.y*.16)),b=vec3(1.,.96,.88);
      float k=te*44.,id=floor(k),fr=fract(k)-.5,r1=caso(vec2(id,chi+1.)),lx=v.x-(caso(vec2(chi+7.,id+3.))-.5)*1.25,gr=exp(-(lx*lx*13.+fr*fr*8.))*r1*r1*3.4;gr=mix(n*.62,gr,fitta); // la polvere resta dov'e' nata e si raffredda
      float mg=extra.y*smoothstep(.015,.14,v.y),st=extra.w>0.?mix(1.,step(.52,caso(vec2(chi,floor(dove.w*19.))))*1.9,extra.w*smoothstep(.34,.52,punta)):1.,caldo=exp(-dove.w*8.);
      vec3 f=q*a*.26+mix(q*mix(vec3(1.),vec3(1.,.62,.40),v.y*mg),b,clamp(.40*exp(-v.y*7.)+caldo,0.,1.))*mix(n,n*.22+gr,mg)+mix(q,b,.72)*exp(-d*10.)*exp(-v.y*24.)*extra.z;c=vec4(max(vec3(0.),f*forza*luce*st),0.);}`);
  const scintille = programma('layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec2 d;uniform vec2 schermo;out vec2 v;out vec4 col;flat out vec2 k;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float l=length(a.zw);vec2 t=l>.01?a.zw/l:vec2(1,0);v=q;k=vec2(d.y,l*.5/(l*.5+d.x));col=b;vec2 p=a.xy+t*(q.x*(l*.5+d.x))+vec2(-t.y,t.x)*q.y*d.x;gl_Position=vec4(p/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', RUMORE + `uniform sampler2D N,L;uniform vec2 schermo;uniform float scala,soloLuci;in vec2 v;in vec4 col;flat in vec2 k;out vec4 c; // k.x: 0 scintilla, 1 alone, 2 miccia bruciata, da 3 in su fumo
    void main(){float r=dot(v,v);if(soloLuci>.5&&k.x>1.5)discard;float piano=soloLuci>.5&&k.x>.5?.30:1.;if(k.x<.5){float n=exp(-v.y*v.y*9.)*(1.-v.x*v.x);c=vec4(col.rgb*n*col.a,0.);}else if(k.x<1.5){float n=max(0.,1.-r);c=vec4(col.rgb*(n*.55*exp(-r*7.)+.95*exp(-r*60.))*col.a*piano,0.);}
      else if(k.x<2.5){float g=texture(N,gl_FragCoord.xy/vec2(46.,30.)).r,h=caso(floor(gl_FragCoord.xy*.7)),z=length(vec2(v.y,max(0.,abs(v.x)-k.y)/(1.-k.y))),n=(1.-smoothstep(.50+.25*g,1.,z))*col.a,l=sqrt(max(0.,1.-v.y*v.y));c=vec4(col.rgb*(k.x>2.1?.6+.4*l:.45+l*(1.9*smoothstep(.35,.75,g)+1.2*h))*n,n);}else{float e=k.x-3.;mat2 g=mat2(cos(e),-sin(e),sin(e),cos(e));float n=texture(N,g*v*.24+e).r*.62+texture(N,g*v*.55-e).r*.38;float o=max(0.,1.-r);n=smoothstep(.62-.42*o,.92-.42*o,n)*smoothstep(0.,.35,o)*col.a;vec3 l=texture(L,gl_FragCoord.xy*scala/schermo).rgb;c=vec4((col.rgb*(.72+.5*n-.22*v.y)+l*(.75+.5*n))*n,n);}}`);
  // scie: nastri che seguono il percorso. Fumo che si allarga e si sfilaccia, oppure coda d'oro che si raffredda
  const scia = programma('layout(location=0)in vec4 a;layout(location=1)in vec2 b;uniform vec2 schermo;out vec4 t;void main(){t=vec4(a.zw,b);gl_Position=vec4(a.xy/schermo*vec2(2,-2)+vec2(-1,1),0.,1.);}', RUMORE + `uniform sampler2D N,L;uniform vec2 schermo;uniform float scala;uniform vec4 tipo;in vec4 t;out vec4 c; // t: di traverso, lunghezza, eta' 0-1, forza - tipo: oro, luce, seme
    void main(){float v=t.x,e=t.z;if(tipo.x>.5){float f=exp(-v*v*11.)*exp(-e*6.)*1.25;for(int i=0;i<2;i++){float k=t.y*(.23+.14*float(i)),id=floor(k),fr=fract(k)-.5,z=tipo.z+float(i)*7.,r=caso(vec2(id,z)),lx=v-(caso(vec2(id+5.,z+2.))-.5)*1.7*min(1.,e*3.),ly=fr+(caso(vec2(id+9.,z))-.5)*.5,vive=smoothstep(e*1.15-.12,e*1.15+.10,caso(vec2(id+31.,z)));f+=exp(-(lx*lx*26.+ly*ly*16.))*r*r*3.6*vive*(1.-e*.6)*smoothstep(.02,.12,e);}vec3 q=mix(vec3(1.,.90,.66),vec3(1.,.46,.13),smoothstep(0.,.35,e));q=mix(q,vec3(.8,.20,.05),smoothstep(.45,1.,e));c=vec4(q*f*t.w*tipo.y,0.);}
      else{float g=texture(N,vec2(t.y*.0026+tipo.z*.7,tipo.z)).r-.5,n=texture(N,vec2(t.y*.0060+tipo.z,v*.16+tipo.z*1.7)).r*.5+texture(N,vec2(t.y*.0170-tipo.z,v*.42+e*.25)).r*.5,m=(n-.5)*2.6,b=.80+g*.9+m*.55-abs(v+g*1.1*min(1.,e*2.)),f=smoothstep(0.,.75,b)*(.45+.75*smoothstep(.30,.70,n))*t.w;vec3 l=texture(L,gl_FragCoord.xy*scala/schermo).rgb;c=vec4((vec3(.205,.190,.215)*(1.-.35*e)+l*1.05)*f,f);}}`);
  // bagliore: le luci si ridisegnano in piccolo, si sfumano piu' volte e tornano sopra a tutto; la stessa immagine illumina il fumo
  const PIENO = 'out vec2 t;void main(){t=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(t*2.-1.,0.,1.);}';
  const stringi = programma(PIENO, 'uniform sampler2D A;uniform vec2 px;in vec2 t;out vec4 c;void main(){c=(texture(A,t)*4.+texture(A,t+px)+texture(A,t-px)+texture(A,t+vec2(px.x,-px.y))+texture(A,t+vec2(-px.x,px.y)))/8.;}');
  const allarga = programma(PIENO, 'uniform sampler2D A;uniform vec2 px;uniform float f;in vec2 t;out vec4 c;void main(){vec2 d=px*2.;vec4 q=texture(A,t+vec2(d.x,0.))+texture(A,t-vec2(d.x,0.))+texture(A,t+vec2(0.,d.y))+texture(A,t-vec2(0.,d.y));q+=2.*(texture(A,t+px)+texture(A,t-px)+texture(A,t+vec2(px.x,-px.y))+texture(A,t+vec2(-px.x,px.y)));c=q/12.*f;}');
  const posa = programma(PIENO, 'uniform sampler2D A;uniform float luce;in vec2 t;out vec4 c;void main(){if(luce>0.){c=vec4(1.-exp(-texture(A,t).rgb*luce),0.);}else c=texture(A,t);}');
  const hdr = !!gl.getExtension('EXT_color_buffer_float'); let lumi = [], nebbia = null;
  function lastrina(l, a, alfa) { const t = gl.createTexture(), f = gl.createFramebuffer(); l = max(2, l | 0); a = max(2, a | 0); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); if (alfa || !hdr) gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, l, a); else gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R11F_G11F_B10F, l, a);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, f, l, a }; }
  function rifaiLastrine() { for (const x of [...lumi, nebbia]) if (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); } const l = tela.width / 4, a = tela.height / 4; lumi = [1, 2, 4, 8, 16].map(d => lastrina(l / d, a / d, false)); nebbia = lastrina(l, a, true); }
  const dentroA = (x, pulisci) => { gl.bindFramebuffer(gl.FRAMEBUFFER, x ? x.f : null); gl.viewport(0, 0, x ? x.l : tela.width, x ? x.a : tela.height); if (pulisci) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } };
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const vuoto = gl.createVertexArray(), cassettiera = n => { const c = { d: new Float32Array(n * 10), n: 0, max: n, vao: gl.createVertexArray(), buf: gl.createBuffer() }; gl.bindVertexArray(c.vao); gl.bindBuffer(gl.ARRAY_BUFFER, c.buf); gl.bufferData(gl.ARRAY_BUFFER, c.d.byteLength, gl.DYNAMIC_DRAW); [[4, 0], [4, 16], [2, 32]].forEach(([k, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, 40, o); gl.vertexAttribDivisor(i, 1); }); return c; };
  const chiari = cassettiera(1500), fumi = cassettiera(260), bruciati = cassettiera(60); let cassetto = chiari;
  const NS = 2600, dScie = new Float32Array(NS * 6), vaoS = gl.createVertexArray(), bufS = gl.createBuffer(); gl.bindVertexArray(vaoS); gl.bindBuffer(gl.ARRAY_BUFFER, bufS); gl.bufferData(gl.ARRAY_BUFFER, dScie.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16); gl.bindVertexArray(vuoto);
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
  const velo = crea('div', 'velo', telaio), titolo = crea('div', 'testo titolo', telaio); titolo.append(...sezioni[0].childNodes); { const h = titolo.querySelector('h1'); if (h && h.textContent.trim() === 'Menù di Capodanno') { const i = new Image(); i.onload = () => { h.classList.add('oro'); sistema(); }; i.src = 'foto/titolo.webp?v=3'; } } // se il titolo cambia, torna scritto con il carattere normale
  const menu = sezioni.filter(s => s.dataset.razzo).slice(0, 4).map((s, i) => {
    const m = { i, nome: s.dataset.razzo, miccia: PUNTI.micce[i].slice(0, PUNTI.micce[i].reduce((a, p, k, l) => p[1] < l[a][1] ? k : a, 0) + 1), punti: PUNTI.razzi[i], riq: PUNTI.sagome[i] };
    m.t = crea('div', 'testo piatti', telaio); m.h = crea('h2', '', m.t); m.h.dataset.t = crea('span', '', m.h).textContent = m.nome; m.t.append(...s.childNodes); m.li = [...m.t.querySelectorAll('li')]; m.li.forEach(l => { const c = l.cloneNode(true); c.querySelectorAll('small').forEach(x => x.remove()); l.dataset.t = c.textContent.trim(); }); m.posti = [];
    m.b = crea('button', 'razzo', telaio); m.b.type = 'button'; m.l = crea('i', '', m.b); m.e = crea('span', 'carta', m.b); m.e.textContent = m.nome; m.b.onclick = () => vai(i + 1);
    m.b.onpointerdown = () => { m.b.classList.add('giu'); if (!fermo && fase === 'casa' && !attuale) { const p = m.miccia[0], x = ox + p[0] * w, y = oy + p[1] * h; legame = 1; nasce(1, x, y, 0, 0, .30, 40, 1, .78, .42, 1); sprizza('tocco', x, y, x, y, 14, .9, 0, -20, 1.2); } }; m.b.onpointerup = m.b.onpointercancel = m.b.onpointerleave = () => m.b.classList.remove('giu'); return m;
  });
  const torna = crea('button', 'torna carta', telaio); torna.type = 'button'; torna.textContent = 'Torna alla cassa'; torna.onclick = () => vai(0);

  /* ---------- misure ---------- */
  let W, H, w, h, ox, oy, scendeCassa, scendeCitta, q = 0;
  function tavolozza() { const l = (W * q | 0) || 1, a = (H * q | 0) || 1; if (tela.width !== l || tela.height !== a) { tela.width = l; tela.height = a; rifaiLastrine(); } }
  function misura() {
    W = telaio.clientWidth; H = telaio.clientHeight; q ||= clamp(devicePixelRatio || 1, 1, (navigator.deviceMemory || 8) <= 4 ? 1.5 : 2.4); const k = max(W / LARG, H / ALT); w = LARG * k; h = ALT * k; ox = (W - w) / 2;
    oy = max(H - h, min(0, (H - h) * .7, titolo.offsetTop - 14 - .795 * h)); scendeCassa = H - oy - .37 * h; scendeCitta = H * .925 - oy - ORIZ * h; tavolozza();
    for (const m of menu) {
      const [bx, by] = m.punti[2], [px, py] = m.punti[1], X = ox + bx * w, l = W * .235, ca = m.e.offsetHeight, su = oy + py * h - ca - 13, giu = oy + .70 * h, x0 = clamp(X - l / 2, 4, W - l - 4); m.b.style.cssText = `left:${x0}px;top:${su}px;width:${l}px;height:${giu - su}px`;
      const e = m.e.offsetWidth; m.e.style.left = clamp(ox + px * w - e / 2, 6, W - 6 - e) - x0 + 'px'; m.l.style.cssText = `left:${ox + px * w - x0 - 15}px;top:${ca - 8}px`; disponi(m);
    }
  }
  function disponi(m) { // ogni piatto ha il suo posto nel cielo; oltre tre piatti si alternano a sinistra e a destra
    const n = m.li.length, u = min(W / 100, H * .6 / 100), sicuro = parseFloat(getComputedStyle(torna).top) + 44, alto = sicuro + (H > 720 ? 14 : 2); m.h.style.top = alto + 'px';
    const A = alto + m.h.offsetHeight + H * .012, B = H * .925 - .068 * h - 8, passo = (B - A) / max(1, n); m.posti = m.li.map((li, i) => {
      const s = li.style, T = A + i * passo; let x, y, R;
      if (n <= 3) { s.cssText = `left:${u * 7}px;right:${u * 7}px;text-align:center;font-size:${u * (n < 3 ? 6.7 : 6.2)}px`; const a = li.offsetHeight; R = clamp((passo - a - 8) / 2.2, 26, W * .31); y = T + R * 1.02; x = W * (n === 1 ? .5 : i % 2 ? .56 : .44); s.top = min(T + R * 2.14, T + passo - a) + 'px'; }
      else { const d = i % 2; R = clamp(passo * .60, 20, W * .17); y = T + passo / 2; x = d ? W - W * .185 : W * .185; const lato = W * .185 + R * .92 + 6; s.cssText = `${d ? 'right' : 'left'}:${lato}px;width:${W - lato - 14}px;text-align:${d ? 'right' : 'left'};font-size:${min(u * 5.9, passo * .40)}px`; s.top = y - li.offsetHeight / 2 + 'px'; }
      return { x, y, R };
    });
  }

  /* ---------- foto: scaricate, preparate e messe sulla scheda grafica prima di servire ---------- */
  const T = {}, attese = {}; let coda = [];
  const prime = window.primeFoto || {}, prima = nome => { const p = prime[nome]; delete prime[nome]; return p || fetch(`foto/${nome}.webp?v=3`); }; // le prime due sono gia' in viaggio dall'inizio della pagina
  const prendi = (nome, volte = 6) => attese[nome] ||= prima(nome).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => createImageBitmap(b)).then(b => new Promise(ok => coda.push([nome, b, ok]))).catch(() => { delete attese[nome]; if (volte > 1) return attesa(400 * (7 - volte)).then(() => prendi(nome, volte - 1)); }); // se la rete cade, riprova da sola
  function carica() { const x = coda.shift(); if (!x) return; T[x[0]] = trama(x[1], !/^(accesa|vuota)/.test(x[0])); x[1].close(); x[2](); } // una per immagine, cosi' non si inceppa
  const pronto = m => T['vuota-' + (m.i + 1)] && T['razzo-' + (m.i + 1)] && T.davanti;

  /* ---------- scintille, aloni e fumo ---------- */
  const P = Array.from({ length: 1400 }, () => ({ v: 0 })); let prossimo = 0, legame = 1; // legame: quanto le scintille nate adesso scendono insieme alla cassa quando la vista sale
  function nasce(tipo, x, y, vx, vy, vita, d, r, g, b, a, peso = 0, freno = 0) { const p = P[prossimo]; prossimo = (prossimo + 1) % P.length; p.k = tipo; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.v = p.V = vita; p.d = d; p.r = r; p.g = g; p.b = b; p.a = a; p.peso = peso; p.f = freno; p.q = legame; }
  function metti(x, y, dx, dy, r, g, b, a, d, k) { const c = cassetto; if (c.n >= c.max) return; const o = c.n++ * 10, z = c.d; z[o] = x; z[o + 1] = y; z[o + 2] = dx; z[o + 3] = dy; z[o + 4] = r; z[o + 5] = g; z[o + 6] = b; z[o + 7] = a; z[o + 8] = d; z[o + 9] = k; }
  function particelle(dt, fumo) {
    for (const p of P) {
      if (p.v <= 0 || (p.k >= 3) !== fumo) continue; p.v -= dt; if (p.v <= 0) continue; const f = exp(-p.f * dt); p.vx *= f; p.vy = p.vy * f + p.peso * dt; p.x += p.vx * dt; p.y += p.vy * dt + discesa * p.q; const e = p.v / p.V;
      if (p.k === 2) { const z = p.v * p.d * 9; metti(p.x, p.y, cos(z) * p.f * 9, sin(z) * p.f * 5, p.r, p.g, p.b, min(1, e * 3), .75, 2.3); continue; } // fili di paglia che volano
if (fumo) metti(p.x, p.y, 0, 0, p.r, p.g, p.b, p.a * min(1, (1 - e) * (p.q ? 7 : 3.5)) * e ** 1.5 * (p.q ? 1 : spegne), p.d * (1 + (p.q ? 2.6 : 1.1) * (1 - e)), p.k); else if (p.k === 1) metti(p.x, p.y, 0, 0, p.r, p.g, p.b, p.a * e * e, p.d, 1);
      else metti(p.x, p.y, p.vx * .028, p.vy * .028, p.r, p.g * (.45 + .55 * e), p.b * e, p.a * min(1, e * 2.2), p.d, 0);
    }
  }
  const resto = {}; const quante = (nome, n) => { const t = (resto[nome] || 0) + n, i = t | 0; resto[nome] = t - i; return i; }; // stesso numero di scintille al secondo, qualunque sia la velocita' del telefono
  function sprizza(nome, x0, y0, x1, y1, n, forza, dx, dy, d = 1.5) { for (let i = 0, k = quante(nome, n); i < k; i++) { const a = random() * 2 * PI, v = (20 + 130 * random() ** 2) * forza, t = random(); nasce(0, misto(x0, x1, t), misto(y0, y1, t), cos(a) * v + dx, sin(a) * v + dy, .16 + .42 * random(), d, 1, .72, .34, 1, 260, 1.6); } }

  /* ---------- scie ---------- */
  let scie = [];
  function nuovaScia(oro, vita, w0, cresce, luce = 1) { const s = { oro, vita, w0, cresce, luce, p: [], viva: true, seme: random() * 9 }; scie.push(s); return s; }
  function allunga(s, x, y, w = 1) { // l'ultimo punto e' sempre la testa; se ne lascia uno fisso ogni pochi punti di schermo
    const n = s.p.length; if (!n) { s.p.push({ x, y, l: 0, t: 0, w, q: legame }, { x, y, l: 0, t: 0, w, q: legame }); return; }
    const a = s.p[n - 1], b = s.p[n - 2]; a.x = x; a.y = y; a.t = 0; a.w = w; a.q = legame; a.l = b.l + Math.hypot(x - b.x, y - b.y); if (a.l - b.l > (s.oro ? 5 : 9)) s.p.push({ ...a });
  }
  function muoviScie(dt) { for (const s of scie) { for (const p of s.p) { p.t += dt; p.y += discesa * p.q - (s.oro ? -26 * dt * p.t : 5 * dt); if (!s.oro) p.x += dt * 5 * sin(p.l * .013 + s.seme); } while (s.p.length && s.p[0].t > s.vita) s.p.shift(); } scie = scie.filter(s => s.viva || s.p.length > 1); }
  function stendiScie() { // un nastro per scia, tutti nello stesso cassetto
    let k = 0; for (const s of scie) { s.da = k; const n = s.p.length; if (n < 2 || k + n * 2 > NS) { s.quanti = 0; continue; }
      const l0 = s.p[0].l, l1 = s.p[n - 1].l; for (let i = 0; i < n; i++) { const p = s.p[i], a = s.p[max(0, i - 1)], b = s.p[min(n - 1, i + 1)]; let dx = b.x - a.x, dy = b.y - a.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const e = min(1, p.t / s.vita), g = p.w * (s.w0 + s.cresce * Math.sqrt(p.t)), f = s.oro ? 1 - e : min(1, p.t * 9) * (1 - e) ** 1.4 * s.luce * min(1, (p.l - l0) / 34) * (s.viva ? 1 : min(1, (l1 - p.l) / 26));
        for (const v of [-1, 1]) { const o = k++ * 6; dScie[o] = p.x - dy * g * v; dScie[o + 1] = p.y + dx * g * v; dScie[o + 2] = v; dScie[o + 3] = p.l; dScie[o + 4] = e; dScie[o + 5] = f * (i ? 1 : 0) * (p.q ? 1 : spegne); } }
      s.quanti = k - s.da; }
    if (k) { gl.bindBuffer(gl.ARRAY_BUFFER, bufS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dScie, 0, k * 6); }
  }

  /* ---------- fuochi ---------- */
  let fuochi = [], vecchi = [], comete = [], lontani = [], lampo = [0, 0, 0], spegne = 1, spegnendo = false;
  let fumoCielo = 0; // quanto fumo e' rimasto in aria
  function scoppia(x, y, R, m, i, giro = 0, piccolo = false) {
    const [forma, t] = piccolo ? [[CRISANTEMO, PEONIA, PALMA][i % 3], [ORO, RUBINO, ZAFFIRO, SMERALDO, ROSA, VIOLA][i % 6]] : SCELTA[m][i % SCELTA[m].length];
    const f = { x, y, R, m, i, giro, forma, t, eta: 0, seme: random() * 90, piccolo, forza: piccolo ? .62 : (giro ? 1.15 : 1.35) * (R < 80 ? 1.3 : 1), n: piccolo ? 36 : 4 * round((R < 62 ? .60 : 1) * forma[4] / 4) }; if (piccolo) return f;
    nasce(1, x, y, 0, 0, giro ? .16 : .24, R * (giro ? .6 : 1), ...t[0].map(c => .30 + .70 * c), giro ? .45 : .8); fumoCielo = min(1, fumoCielo + .30);
    const g = legame; legame = 0; for (let k = giro ? 1 : 3; k--;) nasce(3 + random() * 6, x + (random() - .5) * R * .9, y + (random() - .6) * R * .7, 5 + 7 * random(), 4 + 5 * random(), 4.4 + 1.6 * random(), R * (.34 + .22 * random()), .030, .034, .055, .30, 0, .1); legame = g; return f;
  }
  function illumina(f) { // il nome del piatto si accende con la luce del suo fuoco
    const l = menu[f.m].li[f.i], c = f.t[0].map(v => round(150 + 105 * v)); if (!l) return; l.style.setProperty('--c', `rgb(${c})`); try { l.animate([{ opacity: f.giro ? .75 : 1 }, { opacity: 0 }], { duration: f.giro ? 1100 : 1700, easing: 'cubic-bezier(.2,.6,.4,1)', pseudoElement: '::after' }); } catch { }
  }
  function disegnaFuoco(f, piccola) { // piccola: copia a bassa risoluzione che serve solo per il bagliore
    const F = f.forma, U = fuoco.U, sp = (f.piccolo ? 1.5 : clamp(f.R * .036, 2.1, 3.9)) * F[10]; gl.uniform4f(U.dove, f.x, f.y, f.R, f.eta); gl.uniform4f(U.forma, F[0], F[1], F[2], F[3]); gl.uniform4f(U.resto, f.seme, f.n, piccola ? max(sp, 3.4) : sp, F[5]); gl.uniform4f(U.extra, F[6], F[7], F[8], F[9]);
    gl.uniform3fv(U.C1, f.t[0]); gl.uniform3fv(U.C2, f.t[1]); gl.uniform3fv(U.C3, f.t[2]); const p = piccola && !F[6] ? 2 : 1; gl.uniform1f(U.passo, p); gl.uniform1f(U.luce, f.forza * (f.piccolo ? 1 : spegne) * (piccola ? p : 1)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (TRATTI + 1) * 2, f.n / p | 0);
  }

  /* ---------- regia ---------- */
  let giuPrec = 0, discesa = 0, scossa = 0, sx = 0, sy = 0, ang = 0; const fiamma = { x: 0, y: 0, f: 0, l: 0, a: 0, taglio: 1e5 };
  let cam = 0, fase = 'casa', t = 0, attuale = null, fine = null, luceA = 0, luceV = 0, daCam = 0, versoCam = 0, durCam = 1, tCam = 1, tremolo = 1, prevX = 0, prevY = 0, prossimoLontano = .6, brucia = 0;
  const MICCIA = 1.35, INNESCO = .50, SALITA = 1.55;
  const muovi = (a, d) => { daCam = cam; versoCam = a; durCam = d; tCam = 0; }, scena = (f, m) => new Promise(ok => { fase = f; t = 0; attuale = m; fine = ok; }), finisci = () => { const f = fine; fine = null; f && f(); };
  const lungo = (l, x) => { const n = l.length - 1; x = clamp(x) * n; const i = min(n - 1, x | 0), f = x - i; return [misto(l[i][0], l[i + 1][0], f), misto(l[i][1], l[i + 1][1], f)]; };
  const meta0 = () => [W * .5, H * .40];
  function aprite(m, x, y) { // il razzo si apre: una cometa per ogni piatto
    legame = 0; nasce(1, x, y, 0, 0, .30, W * .24, 1, .84, .56, 1.3); sprizza('apre', x, y, x, y, 70, 1.7, 0, 0); for (let k = 5; k--;) nasce(3 + random() * 6, x + (random() - .5) * 26, y + (random() - .5) * 22, 9 * (random() - .5), 5 * (random() - .5), 3.4, 17 + 10 * random(), .05, .05, .07, .34, 0, .2);
    m.posti.forEach((p, i) => comete.push({ m, i, x0: x, y0: y, x1: p.x, y1: p.y, cx: misto(x, p.x, .5) + (p.x - x) * .25, cy: min(y, p.y) - H * .05, t: -i * .13, d: .50, px: x, py: y }));
  }
  function passoRegia(dt, ora) {
    t += dt; if (tCam < 1) { tCam = min(1, tCam + dt / durCam); const e = tCam; cam = misto(daCam, versoCam, e * e * e * (e * (6 * e - 15) + 10)); }
    tremolo += ((.72 + .28 * sin(ora * 31) * sin(ora * 47 + 1) + .10 * (random() - .5)) - tremolo) * min(1, dt * 40);
    const giu = scendeCassa * cam, m = attuale; discesa = giu - giuPrec; giuPrec = giu; prevY += discesa * legame; fiamma.f *= exp(-dt * 9); scossa *= exp(-dt * 5); sx = (random() - .5) * scossa; sy = (random() - .5) * scossa;
    if (fase === 'miccia') {
      brucia = min(1, t / MICCIA); const pr = pronto(m), [a, b] = lungo(m.miccia, brucia), x = ox + a * w, y = oy + b * h + giu; if (!m.preso) { m.preso = true; prevX = x; prevY = y; nasce(1, x, y, 0, 0, .34, 46, 1, .80, .46, 1.5); sprizza('presa', x, y, x, y, 34, 1.25, 0, -30, 1.3); }
      sprizza('miccia', prevX, prevY, x, y, dt * 190, .8, 0, -26, 1.25); if (quante('fumoM', dt * 12)) nasce(3 + random() * 6, x, y - 3, 6 * (random() - .5), -26, 1.3, 6, .16, .15, .16, .42, 0, .4);
      metti(x, y, 0, 0, 1, .66, .30, .85 * tremolo, 25, 1); metti(x, y, 0, 0, 1, .93, .78, 1, 5.5, 1); luceA = min(1, t / .25) * tremolo; luceV = 0; prevX = x; prevY = y;
      if (t >= MICCIA && (pr || t > 7)) { fase = 'innesco'; t = 0; m.preso = false; }
    } else if (fase === 'innesco') { // prende fuoco: trema, il fumo esce dalla cassa, la paglia si illumina
      const u = min(1, t / INNESCO), [bx] = m.punti[0], [cx, cy] = m.punti[2], X = ox + bx * w, Y = oy + .619 * h; legame = 1; luceV = morbido(0, .5, u) * (.80 + .20 * tremolo); luceA = tremolo * (1 - luceV); scossa = max(scossa, 1 + 2.6 * u);
      m.x = ox + cx * w + sx * 1.2; m.y = oy + cy * h + sy - 3 * u * u; m.s = 1; m.vola = 0; m.mosso = 0; ang = sx * .0022; Object.assign(fiamma, { x: X, y: Y, f: u, l: 0 });
      sprizza('innesco', X - w * .045, Y, X + w * .045, Y, dt * (120 + 620 * u), 1.5, 0, -150, 1.4); metti(X, Y, 0, 0, 1, .60, .24, .55 * u * tremolo, W * .19, 1);
      for (let i = 0, k = quante('fumo', dt * 46 * (.3 + u)); i < k; i++) { const d = random() < .5 ? -1 : 1; nasce(3 + random() * 6, X + d * w * .05 * random(), Y + 6, d * (22 + 88 * random()), -16 - 46 * random(), 1.5 + 1.1 * random(), 15 + 10 * random(), .20, .185, .19, .66, -12, 1.5); }
      if (u >= 1) { fase = 'salita'; t = 0; prevX = X; prevY = oy + m.punti[0][1] * h; muovi(1, 1.7); scossa = 6; m.f = m.o = null; for (let i = 0; i < 22; i++) nasce(2, X + (random() - .5) * w * .12, Y + 2, 190 * (random() - .5), -90 - 190 * random(), .9 + .6 * random(), 1 + random() * 2.5, .86, .66, .36, 1, 420, .35 + .5 * random()); }
    } else if (fase === 'salita') {
      const u = min(1, t / SALITA), [mx, my] = meta0(), e = 1 - (1 - u) ** 2.5 * (1 + 2.5 * u), [bx, by] = m.punti[0], [cx, cy] = m.punti[2], s = misto(1, .055, morbido(.16, .97, u)), onda = sin(u * 9 + m.i) * W * .012 * morbido(.38, .6, u) * (1 - u);
      const x = misto(ox + cx * w, mx, morbido(.40, 1, e)) + onda + sx, y = misto(oy + cy * h + giu, my, e) + sy, verso = clamp((x - (m.x || x)) / max(.5, abs(y - discesa - (m.y || y))) * .8, -.22, .22) * morbido(.30, .50, u) + .012 * sin(t * 34) * (1 - u); ang += (verso - ang) * min(1, dt * 9);
      const dx = (bx - cx) * w * s, dy = (by - cy) * h * s, fx = x + dx * cos(ang) - dy * sin(ang), fy = y + dx * sin(ang) + dy * cos(ang), bordo = oy + .621 * h + giu, dentro = fy > bordo;
      legame = s; luceV = 1; luceA = 0; m.x = x; m.y = y; m.s = s; m.vola = u; m.mosso = clamp((prevY - fy) / max(1, m.riq[3] * h * s) * .5, 0, .011); scossa = max(scossa, 5 * (1 - u * 4)); Object.assign(fiamma, { x: fx, y: min(fy, bordo), f: .9 + .2 * tremolo, l: W * misto(.62, .13, morbido(.15, 1, u)) * (.88 + .16 * tremolo), a: ang, taglio: bordo });
      if (!dentro) sprizza('scarico', prevX, min(prevY, bordo), fx, fy + fiamma.l * .12, dt * 980, misto(1.15, .5, u), -sin(ang) * 260 * s, misto(330, 70, u), misto(1.7, 1, u));
      if (fy > bordo - h * .16) sprizza('bordo', fx - w * .05, bordo, fx + w * .05, bordo, dt * 700, 2.1, 0, -110, 1.5);
      if (u < .24) for (let i = 0, k = quante('fumo', dt * 58); i < k; i++) { const d = random() < .5 ? -1 : 1; nasce(3 + random() * 6, fx + d * w * .05 * random(), bordo + 4, d * (30 + 130 * random()), -34 * random(), 1.9 + 1.4 * random(), 17 + 7 * random(), .19, .18, .19, .62, -7, 1.3); }
      if (!dentro) { m.f ||= nuovaScia(false, 3.4, 5, 17, .85); m.o ||= nuovaScia(true, .55, 4, 6); allunga(m.f, fx - sin(ang) * fiamma.l * .3, fy + fiamma.l * .3, misto(1.15, .34, morbido(.1, .95, u))); allunga(m.o, fx, fy, misto(1.5, .7, u)); }
      metti(fx, min(fy, bordo), 0, 0, 1, .62, .28, .62 * tremolo, W * misto(.30, .09, u), 1); prevX = fx; prevY = fy;
      if (u >= 1) { m.vola = -1; fiamma.f = 0; if (m.f) m.f.viva = m.o.viva = false; for (const c of scie) for (const p of c.p) p.q *= .999; legame = 0; aprite(m, mx, my); fase = 'cielo'; t = 0; }
    } else if (fase === 'cometa') { // da un razzo all'altro senza ridiscendere
      const u = min(1, t / .95), [mx, my] = meta0(), e = 1 - (1 - u) ** 2.2, x = mx + sin(u * 5) * W * .012 * (1 - u), y = misto(H + 24, my, e); if (t < dt * 1.5) { prevX = x; prevY = y; legame = 0; m.f = nuovaScia(false, 2.8, 2.5, 8, .7); m.o = nuovaScia(true, .7, 4, 5); } allunga(m.f, x, y); allunga(m.o, x, y);
      sprizza('scarico', prevX, prevY, x, y, dt * 260, .55, 0, 50, 1.3); metti(x, y, 0, 0, 1, .66, .34, .85, W * .10, 1); metti(x, y, 0, 0, 1, .94, .8, 1, 8, 1); prevX = x; prevY = y; Object.assign(fiamma, { x, y, f: 1, l: W * .13, a: 0, taglio: 1e5 }); if (u >= 1) { fiamma.f = 0; m.f.viva = m.o.viva = false; aprite(m, mx, my); fase = 'cielo'; t = 0; }
    }
    for (const c of comete) {
      c.t += dt; if (c.t < 0) continue; const u = min(1, c.t / c.d), e = 1 - (1 - u) ** 1.8, a = 1 - e, x = a * a * c.x0 + 2 * a * e * c.cx + e * e * c.x1, y = a * a * c.y0 + 2 * a * e * c.cy + e * e * c.y1; c.o ||= nuovaScia(true, .95, 3.4, 5.5); c.f ||= nuovaScia(false, 2.6, 1.5, 7, .55); allunga(c.o, x, y); allunga(c.f, x, y); sprizza('com' + c.i, c.px, c.py, x, y, dt * 90, .30, 0, 20, 1.1);
      metti(x, y, 0, 0, 1, .78, .46, .9 * spegne, W * .045, 1); c.px = x; c.py = y; if (u >= 1) { c.fatta = true; c.o.viva = c.f.viva = false; if (!spegnendo) { const f = scoppia(c.x1, c.y1, c.m.posti[c.i].R, c.m.i, c.i); fuochi.push(f); c.m.li[c.i].classList.add('su'); illumina(f); } if (c.i === c.m.li.length - 1 || !comete.some(z => !z.fatta)) finisci(); }
    }
    if (comete.some(c => c.fatta)) comete = comete.filter(c => !c.fatta);
    spegne = clamp(spegne + (spegnendo ? -dt / .35 : dt / .1)); if (spegnendo && !spegne) { fuochi = []; vecchi = []; comete = []; } fumoCielo *= exp(-dt * (spegnendo ? 4 : .16)); muoviScie(dt);
    for (let i = 0; i < fuochi.length; i++) { const f = fuochi[i]; f.eta += dt; if (f.eta > f.forma[3] * (.44 + (f.i * 7 % 5) * .025) && !spegnendo) { vecchi.push(f); fuochi[i] = scoppia(f.x, f.y, f.R, f.m, f.i, f.giro + 1); illumina(fuochi[i]); } } for (const f of vecchi) f.eta += dt; while (vecchi.length && vecchi[0].eta > vecchi[0].forma[3]) vecchi.shift();
    if (fase === 'casa' && cam < .02) { if ((prossimoLontano -= dt) < 0) { prossimoLontano = .9 + random() * 1.5; lontani.push(scoppia(W * (.06 + .88 * random()), oy + h * (ORIZ - .045 - .11 * random()), W * (.030 + .035 * random()), 0, random() * 6 | 0, 0, true)); } } // altri festeggiano, laggiu' in citta'
    for (const f of lontani) f.eta += dt; if (lontani.length && lontani[0].eta > 3.4) lontani.shift();
    const a = exp(-dt * 9), n = [0, 0, 0]; for (const f of fuochi) { const k = exp(-f.eta * 2.6) * f.forza * spegne * .8; for (let i = 0; i < 3; i++) n[i] += f.t[0][i] * k; } for (let i = 0; i < 3; i++) lampo[i] = max(min(1.3, n[i]), lampo[i] * a);
    if (fase === 'casa' || fase === 'cielo') { const g = exp(-dt * 7); luceA *= g; if (fase === 'cielo' && cam > .97) luceV = 0; }
  }
  function lega(pr) { gl.useProgram(pr.p); if (pr.U.schermo) gl.uniform2f(pr.U.schermo, W, H); }
  const unita = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
  function lastra(A, B, x, y, l, a, quanto, alta, masch, op, r = 1, g = 1, b = 1) { unita(0, A); unita(1, B || A); gl.uniform4f(foto.U.riq, x, y, l, a); gl.uniform4f(foto.U.mix_, B ? quanto : 0, alta, masch, op); gl.uniform3f(foto.U.tinta, r, g, b); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function versa(c) { if (!c.n) return; gl.bindBuffer(gl.ARRAY_BUFFER, c.buf); gl.bufferData(gl.ARRAY_BUFFER, c.d.byteLength, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, c.d, 0, c.n * 10); }
  function spargi(c, scala = 1, solo = 0) { if (!c.n) return; lega(scintille); unita(0, nuvole); unita(1, lumi[1].t); gl.uniform1i(scintille.U.L, 1); gl.uniform1f(scintille.U.scala, scala); gl.uniform1f(scintille.U.soloLuci, solo); gl.bindVertexArray(c.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, c.n); gl.bindVertexArray(vuoto); }
  function srotola(oro, scala, luce) { if (!scie.some(s => s.quanti && s.oro === oro)) return; lega(scia); unita(0, nuvole); unita(1, lumi[1].t); gl.uniform1i(scia.U.L, 1); gl.uniform1f(scia.U.scala, scala); gl.bindVertexArray(vaoS); for (const s of scie) if (s.oro === oro && s.quanti) { gl.uniform4f(scia.U.tipo, oro ? 1 : 0, luce, s.seme, 0); gl.drawArrays(gl.TRIANGLE_STRIP, s.da, s.quanti); } gl.bindVertexArray(vuoto); }
  function getta(ora, alto) { if (!(fiamma.f > .02 && fiamma.l > 0 && fiamma.y < fiamma.taglio + 1)) return; const z = alto / H; lega(getto); gl.uniform2f(getto.U.taglio, (H - fiamma.taglio - 6) * z, 26 * z); unita(0, nuvole); gl.uniform4f(getto.U.dove, fiamma.x, fiamma.y, fiamma.a, min(1, fiamma.f)); gl.uniform2f(getto.U.misure, fiamma.l * .34, fiamma.l); gl.uniform1f(getto.U.ora, ora % 100); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function spara(piccola, lon) { if (!(fuochi.length + vecchi.length + lontani.length)) return; lega(fuoco); for (const f of lontani) { const y = f.y; f.y += lon; disegnaFuoco(f, piccola); f.y = y; } for (const f of vecchi) disegnaFuoco(f, piccola); for (const f of fuochi) disegnaFuoco(f, piccola); }
  let acceseLuci = true;
  function bagliore(ora, lon) { // tutto quello che brilla, in piccolo, poi sfumato
    const c = fuochi.length + vecchi.length + lontani.length + chiari.n + scie.length > 0 || fiamma.f > .02; if (!c && !acceseLuci) return false; acceseLuci = c;
    dentroA(lumi[0], true); gl.blendFunc(gl.ONE, gl.ONE); spara(true, lon); srotola(true, 1, 1.2); getta(ora, lumi[0].a); spargi(chiari, 1, 1);
    gl.disable(gl.BLEND); gl.useProgram(stringi.p); for (let i = 1; i < 5; i++) { dentroA(lumi[i]); unita(0, lumi[i - 1].t); gl.uniform2f(stringi.U.px, .5 / lumi[i].l, .5 / lumi[i].a); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.enable(gl.BLEND); gl.useProgram(allarga.p); for (let i = 4; i > 1; i--) { dentroA(lumi[i - 1]); unita(0, lumi[i].t); gl.uniform2f(allarga.U.px, .5 / lumi[i].l, .5 / lumi[i].a); gl.uniform1f(allarga.U.f, .95); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); return c;
  }
  // si disegna solo la striscia di schermo che serve: cielo dietro ai tetti, citta' dietro al tavolo, fumo e bagliore dove non ci sono sarebbero lavoro sprecato
  function taglia(y0, y1, x0 = 0, x1 = W) { const k = tela.height / H, a = clamp(Math.floor(H * k - y1 * k), 0, tela.height), b = clamp(Math.ceil(H * k - y0 * k), a, tela.height), c = clamp(Math.floor(x0 * k), 0, tela.width), d = clamp(Math.ceil(x1 * k), c, tela.width); gl.enable(gl.SCISSOR_TEST); gl.scissor(c, a, d - c, b - a); }
  const intero = () => gl.disable(gl.SCISSOR_TEST), zona = [0, 0, 0, 0], apri = () => { zona[0] = zona[2] = 1e5; zona[1] = zona[3] = -1e5; }, copri = (x, y, d) => { zona[0] = min(zona[0], y - d); zona[1] = max(zona[1], y + d); zona[2] = min(zona[2], x - d); zona[3] = max(zona[3], x + d); };
  function coperti(c) { for (let i = 0; i < c.n; i++) { const o = i * 10; copri(c.d[o], c.d[o + 1], c.d[o + 8] + abs(c.d[o + 2]) + abs(c.d[o + 3])); } }
  function nastri(oro) { for (const s of scie) if (s.oro === oro) for (let i = 0; i < s.quanti; i++) copri(dScie[(s.da + i) * 6], dScie[(s.da + i) * 6 + 1], 2); }
  function disegna(ora) {
    const giu = scendeCassa * cam, lon = scendeCitta * cam, m = attuale, n = m ? m.i + 1 : 0, fumo = fumi.n > 0 || scie.some(s => !s.oro); gl.bindVertexArray(vuoto); versa(chiari); versa(fumi); versa(bruciati); stendiScie();
    const luci = bagliore(ora, lon); if (fumo) { dentroA(nebbia, true); const z = H / nebbia.a; srotola(false, z, 1); spargi(fumi, z); }
    dentroA(null); gl.disable(gl.BLEND); lega(cielo); unita(0, lumi[2].t); unita(1, nuvole); gl.uniform1i(cielo.U.N, 1); gl.uniform4f(cielo.U.dati, H, oy + ORIZ * h + lon, h, H / tela.height); gl.uniform1f(cielo.U.fumo, fumoCielo * spegne); gl.uniform1f(cielo.U.ora, ora % 1000); if (T.citta) taglia(0, oy + .470 * h + lon); gl.drawArrays(gl.TRIANGLES, 0, 3); intero(); gl.enable(gl.BLEND);
    if (lontani.length) { lega(fuoco); for (const f of lontani) { const y = f.y; f.y += lon; disegnaFuoco(f); f.y = y; } }
    if (T.citta) { if (T.cassa && cam < .999) taglia(0, oy + .733 * h + giu + sy); lega(foto); gl.uniform1i(foto.U.B, 1); gl.uniform1i(foto.U.M, 2); lastra(T.citta, T['citta-nitida'], ox, oy + .3 * h + lon, w, .6 * h, morbido(.15, .9, cam), 958 / 1685, 0, 1, 1 + lampo[0] * .30, 1 + lampo[1] * .30, 1 + lampo[2] * .30); intero(); }
    if (T.cassa && cam < .999) {
      const x = ox + sx, y = oy + CIMA * h + giu + sy, a = (1 - CIMA) * h, B = luceV > 0 ? T['vuota-' + n] : T['accesa-' + n], A = luceV > 0 && luceV < 1 && T['accesa-' + n] ? T['accesa-' + n] : T.cassa, buio = luceV > 0 && fase !== 'innesco' ? 1 - .55 * morbido(.10, .70, fase === 'salita' ? m.vola : 1) + .05 * tremolo : 1; lega(foto);
      if (luceV >= 1 && B) lastra(B, null, x, y, w, a, 0, 1, 0, 1, buio, buio, buio); else lastra(A, B, x, y, w, a, luceV > 0 ? luceV : luceA, 1, 0, 1);
    }
    spargi(bruciati); if (fumo) { gl.useProgram(posa.p); unita(0, nebbia.t); gl.uniform1f(posa.U.luce, 0); apri(); coperti(fumi); nastri(false); taglia(zona[0] - 6, zona[1] + 6, zona[2] - 6, zona[3] + 6); gl.drawArrays(gl.TRIANGLES, 0, 3); intero(); }
    if ((fase === 'salita' || (fase === 'innesco' && luceV > 0)) && m.vola >= 0 && T['razzo-' + n]) { lega(foto); unita(2, T.davanti); gl.uniform4f(foto.U.masch, ox + sx, oy + CIMA * h + giu + sy, w, (1 - CIMA) * h); const r = m.riq, s = m.s, [cx, cy] = m.punti[2]; gl.uniform3f(foto.U.perno, m.x, m.y, ang); gl.uniform1f(foto.U.mosso, m.mosso); lastra(T['razzo-' + n], null, m.x + (r[0] - cx) * w * s, m.y + (r[1] - cy) * h * s, r[2] * w * s, r[3] * h * s, 0, 1, m.vola < .5 ? 1 : 0, fase === 'innesco' ? min(1, luceV * 4) : 1 - morbido(.86, 1, m.vola)); gl.uniform3f(foto.U.perno, 0, 0, 0); gl.uniform1f(foto.U.mosso, 0); }
    getta(ora, tela.height); srotola(true, 1, 1); if (fuochi.length + vecchi.length) { lega(fuoco); for (const f of vecchi) disegnaFuoco(f); for (const f of fuochi) disegnaFuoco(f); } spargi(chiari);
    if (luci) { gl.useProgram(posa.p); unita(0, lumi[1].t); gl.uniform1f(posa.U.luce, .62); apri(); coperti(chiari); nastri(true); if (fiamma.f > .02) copri(fiamma.x, fiamma.y, fiamma.l); for (const l of [fuochi, vecchi]) for (const f of l) copri(f.x, f.y, f.R * 1.7); for (const f of lontani) copri(f.x, f.y + lon, f.R * 1.7); taglia(zona[0] - 210, zona[1] + 210); gl.drawArrays(gl.TRIANGLES, 0, 3); intero(); }
  }
  function miccaBruciata() { const resta = !attuale ? 0 : fase === 'miccia' || fase === 'innesco' ? 1 : fase === 'salita' ? 1 - morbido(0, .16, attuale.vola) : 0; if (!resta || !(brucia > 0)) return; const giu = scendeCassa * cam, l = attuale.miccia, k = l.length - 1, d = h * .0021; for (let i = 0; i < brucia * k; i++) { const b = fase === 'miccia' ? exp(-(brucia * k - i) * .9) : 0, p = l[i], z = brucia * k - i < 1 ? lungo(l, brucia) : l[i + 1], X = (p[0] + z[0]) / 2, Y = (p[1] + z[1]) / 2; metti(ox + X * w, oy + Y * h + giu, (z[0] - p[0]) * w, (z[1] - p[1]) * h, .085 + .95 * b, .074 + .26 * b, .070 + .03 * b, resta, d, 2); } }
  function immagine(dt, ora) { chiari.n = fumi.n = bruciati.n = 0; cassetto = chiari; passoRegia(dt, ora); particelle(dt, false); cassetto = fumi; particelle(dt, true); cassetto = bruciati; miccaBruciata(); disegna(ora); }

  async function provaScritte() { await attesa(700); for (const e of [...menu.map(m => m.t), torna]) { if (fase !== 'casa') break; e.classList.add('prova'); await attesa(70); e.classList.remove('prova'); } }
  function scalda() { // un disegno di prova con tutti gli effetti, a pagina ancora nascosta: cosi' il primo lancio non trova la scheda grafica impreparata
    const f = { ...scoppia(W / 2, H / 2, 60, 0, 0), eta: .4 }, prima = { ...fiamma }; fuochi = [f]; vecchi = [f]; lontani = [f]; for (const oro of [false, true]) { const s = nuovaScia(oro, 1, 5, 5); for (let i = 0; i < 6; i++) allunga(s, W / 2, H / 2 + i * 12); }
    Object.assign(fiamma, { x: W / 2, y: H / 2, f: 1, l: 60, a: 0, taglio: H }); chiari.n = fumi.n = bruciati.n = 0; for (const [c, k] of [[chiari, 0], [chiari, 1], [fumi, 3], [bruciati, 2]]) { cassetto = c; metti(W / 2, H / 2, 4, 4, .5, .5, .5, .5, 20, k); }
    disegna(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); fuochi = []; vecchi = []; lontani = []; scie = []; fumoCielo = 0; Object.assign(fiamma, prima); for (const p of P) p.v = 0;
  }

  /* ---------- battito: 60 immagini al secondo quando succede qualcosa, 30 a riposo ---------- */
  let prec = 0, lenti = 0, contati = 0, acceso = false; const storia = window.__fuochi = { dt: [], get q() { return q; }, get fase() { return fase; }, get cam() { return cam; } };
  function giro(ora) {
    requestAnimationFrame(giro); const riposo = fase === 'casa' && tCam >= 1 && !fuochi.length, d = ora - prec; if (riposo && d < 30 && !coda.length) return; prec = ora; carica();
    const dt = min(.05, max(0, d / 1000)); if (storia.dt.length < 4000) storia.dt.push(d);
    if (!riposo && d < 200) { contati++; if (d > 21) lenti++; if (contati >= 24) { if (lenti > 9 && q > 1) { q = max(1, q * .82); tavolozza(); } contati = lenti = 0; } } // telefono in affanno: meno pixel, stessa fluidita'
    if (!acceso && T.cassa && T.citta) scalda();
    immagine(dt, ora / 1000);
    if (!acceso && T.cassa && T.citta) { acceso = true; tela.classList.add('su'); testi(-1); provaScritte(); }
  }

  /* ---------- testi e navigazione ---------- */
  function testi(i) { // -1 = cassa, null = in volo, 0-3 = piatti
    const casa = i === -1; titolo.classList.toggle('su', casa); velo.classList.toggle('su', casa); torna.inert = !(i >= 0 && i !== null);
    for (const m of menu) { m.b.inert = !casa; m.t.classList.toggle('su', m.i === i); m.t.setAttribute('aria-hidden', m.i !== i); }
  }
  const attesa = ms => new Promise(r => setTimeout(r, ms));
  async function spegni() { spegnendo = true; const m = menu[dove]; m.t.classList.remove('su'); await attesa(360); m.li.forEach(l => l.classList.remove('su')); fuochi = []; vecchi = []; comete = []; scie = []; fumoCielo = 0; for (const p of P) if (!p.q) p.v = 0; spegnendo = false; spegne = 1; }
  const immobile = m => { cam = m ? 1 : 0; tCam = 1; fuochi = m ? m.posti.map((p, i) => Object.assign(scoppia(p.x, p.y, p.R, m.i, i), { eta: .95 })) : []; menu.forEach(n => n.li.forEach(l => l.classList.toggle('su', n === m))); fase = m ? 'cielo' : 'casa'; chiari.n = fumi.n = bruciati.n = 0; giuPrec = scendeCassa * cam; requestAnimationFrame(() => disegna(0)); };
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
  let largo = innerWidth, altoS = innerHeight; addEventListener('resize', () => { if (innerWidth !== largo || abs(innerHeight - altoS) > 120) { largo = innerWidth; altoS = innerHeight; sistema(); if (fermo) disegna(0); } });
  tela.addEventListener('webglcontextlost', () => location.reload());

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0); misura(); document.fonts?.ready.then(sistema); torna.inert = true; for (const m of menu) m.b.inert = true;
  if (fermo) { const su = () => { carica(); if (coda.length || !T['citta-nitida']) return requestAnimationFrame(su); immobile(null); tela.classList.add('su'); testi(-1); }; requestAnimationFrame(su); } else requestAnimationFrame(giro);
  (async () => { const insieme = l => Promise.all(l.map(n => prendi(n))); await insieme(['cassa', 'citta']); if (!attese.cassa || !attese.citta) { try { sessionStorage.semplice = Date.now(); location.reload(); } catch { } return; } await insieme(['citta-nitida', 'davanti']); for (const g of ['razzo-', 'vuota-', 'accesa-']) if (!fermo) for (const m of menu) await prendi(g + (m.i + 1)); })();
})();
