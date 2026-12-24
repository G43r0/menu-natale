// Muove l'albero e le palline. Per cambiare i piatti non serve toccare questo file: basta index.html.
(() => {
  'use strict';
  const LARG = 1080, ALT = 2340;                       // proporzioni delle foto
  const PERCORSO = /*PERCORSO*/{"tappe":[0.0,0.08754,0.15242,0.21082,0.26538,0.31725,0.36707,0.41524,0.46206,0.50771,0.55236,0.59613,0.6391,0.68136,0.72298,0.76401,0.80449,0.84447,0.88398,0.92305,0.96172,1.0],"foto":[[[0.60232,0.37939,0.01834],[0.5902,0.38338,0.02609],[0.57056,0.39028,0.03383],[0.55017,0.40402,0.04267],[0.53208,0.43446,0.05297],[0.51779,0.47721,0.0651],[0.50775,0.51038,0.07932],[0.50174,0.52752,0.09572],[0.49904,0.53279,0.11439],[0.49864,0.53535,0.1355],[0.49888,0.53984,0.1591],[0.49922,0.54799,0.18448],[0.49981,0.57167,0.20903],[0.5001,0.6058,0.22971],[0.50005,0.64279,0.24547],[0.5,0.67636,0.25814],[0.5,0.69202,0.27034],[0.5,0.68711,0.28162],[0.5,0.66931,0.29155],[0.5,0.65036,0.30074],[0.5,0.64059,0.31003],[0.5,0.64554,0.3199]],[[0.3271,0.50007,0.0187],[0.34755,0.48986,0.02656],[0.38067,0.47367,0.03443],[0.41512,0.46338,0.04345],[0.44571,0.47254,0.05394],[0.46991,0.49853,0.06618],[0.48691,0.51986,0.08043],[0.4971,0.52985,0.0968],[0.50166,0.53189,0.11545],[0.50233,0.53395,0.13658],[0.50192,0.53871,0.16021],[0.50133,0.54726,0.18554],[0.50033,0.57155,0.20987],[0.49983,0.60586,0.23024],[0.49992,0.6426,0.24575],[0.5,0.676,0.25825],[0.5,0.69172,0.2704],[0.5,0.68697,0.28166],[0.5,0.66931,0.29159],[0.5,0.65042,0.30077],[0.5,0.64064,0.31005],[0.5,0.64554,0.3199]],[[0.69379,0.60948,0.01915],[0.67083,0.58634,0.0271],[0.63369,0.5492,0.03503],[0.5951,0.51716,0.04416],[0.56081,0.50703,0.05478],[0.53366,0.5178,0.06712],[0.51461,0.5284,0.08138],[0.50321,0.53191,0.09775],[0.49811,0.53102,0.11641],[0.49737,0.53265,0.13758],[0.49784,0.53767,0.16123],[0.4985,0.54658,0.18652],[0.49962,0.57143,0.21065],[0.50019,0.6059,0.23073],[0.50009,0.64242,0.246],[0.5,0.67567,0.25836],[0.5,0.69144,0.27044],[0.5,0.68683,0.28169],[0.5,0.66931,0.29162],[0.5,0.65048,0.30079],[0.5,0.64069,0.31007],[0.5,0.64554,0.3199]],[[0.35508,0.73049,0.01976],[0.37233,0.69281,0.02781],[0.40016,0.63233,0.03575],[0.42901,0.57624,0.04493],[0.45464,0.54487,0.05566],[0.47493,0.53888,0.06808],[0.48915,0.53768,0.08238],[0.49765,0.53411,0.09876],[0.50144,0.53003,0.11746],[0.50198,0.5312,0.1387],[0.50162,0.53651,0.1624],[0.50112,0.54583,0.18763],[0.50028,0.5713,0.21153],[0.49987,0.60593,0.23128],[0.49993,0.6422,0.24628],[0.5,0.67528,0.25848],[0.5,0.69111,0.2705],[0.5,0.68667,0.28173],[0.5,0.6693,0.29166],[0.5,0.65055,0.30083],[0.5,0.64075,0.31009],[0.5,0.64554,0.3199]]],"a":[[[0.6023,0.3794,0.01834],[0.602,0.3799,0.01929],[0.6012,0.3804,0.02028],[0.5998,0.3809,0.02133],[0.598,0.3815,0.02243],[0.5958,0.382,0.02359],[0.5932,0.3826,0.02481],[0.5902,0.3834,0.02609],[0.5869,0.3842,0.02743],[0.5834,0.3853,0.02884],[0.5795,0.3866,0.03032],[0.5755,0.3881,0.03187],[0.5714,0.3899,0.0335],[0.5671,0.392,0.03522],[0.5628,0.3946,0.03701],[0.5584,0.3975,0.0389],[0.554,0.4008,0.04088],[0.5496,0.4046,0.04296],[0.5453,0.4089,0.04514],[0.5411,0.4151,0.04743],[0.5369,0.423,0.04983],[0.533,0.4322,0.05236],[0.5292,0.4422,0.05503],[0.5256,0.4526,0.05783],[0.5222,0.4631,0.06078],[0.519,0.4734,0.06388],[0.516,0.4832,0.06714],[0.5132,0.4924,0.07056],[0.5108,0.5006,0.07415],[0.5085,0.508,0.07791],[0.5065,0.5142,0.08184],[0.5048,0.5195,0.08594],[0.5033,0.5237,0.09023],[0.502,0.5269,0.09471],[0.5009,0.5293,0.09938],[0.5001,0.531,0.10424],[0.4995,0.5321,0.1093],[0.499,0.5328,0.11458],[0.4987,0.5334,0.12007],[0.4986,0.5339,0.12578],[0.4986,0.5347,0.13172],[0.4987,0.5357,0.13789],[0.4987,0.5369,0.1443],[0.4988,0.5381,0.15093],[0.4989,0.5395,0.15778],[0.4989,0.5412,0.16483],[0.499,0.543,0.17205],[0.4991,0.5454,0.1794],[0.4993,0.5494,0.18676],[0.4995,0.5551,0.19406],[0.4996,0.5623,0.20123],[0.4998,0.5705,0.20816],[0.4999,0.5798,0.21479],[0.5,0.5898,0.22105],[0.5001,0.6003,0.2269],[0.5001,0.6112,0.23231],[0.5001,0.6223,0.23729],[0.5001,0.6334,0.24188],[0.5,0.6446,0.24613],[0.5,0.6556,0.25009],[0.5,0.6662,0.25389],[0.5,0.6754,0.25768],[0.5,0.6827,0.26147],[0.5,0.6881,0.26526],[0.5,0.6914,0.26901],[0.5,0.6925,0.27269],[0.5,0.6918,0.27628],[0.5,0.6892,0.27974],[0.5,0.6852,0.28308],[0.5,0.6799,0.28629],[0.5,0.6739,0.28938],[0.5,0.6675,0.29239],[0.5,0.661,0.29534],[0.5,0.655,0.29827],[0.5,0.6496,0.30119],[0.5,0.6452,0.30415],[0.5,0.6421,0.30716],[0.5,0.6405,0.31023],[0.5,0.6405,0.31336],[0.5,0.6422,0.31657],[0.5,0.6455,0.3199]],[[0.3271,0.5001,0.0187],[0.3276,0.5002,0.01966],[0.329,0.4998,0.02067],[0.3313,0.4987,0.02174],[0.3343,0.4971,0.02285],[0.3381,0.4951,0.02403],[0.3425,0.4926,0.02526],[0.3475,0.4899,0.02656],[0.3531,0.4869,0.02792],[0.3591,0.4837,0.02935],[0.3655,0.4805,0.03086],[0.3723,0.4773,0.03244],[0.3793,0.4742,0.0341],[0.3865,0.4714,0.03584],[0.3938,0.4687,0.03768],[0.4013,0.4665,0.0396],[0.4087,0.4646,0.04162],[0.4161,0.4632,0.04374],[0.4234,0.4625,0.04597],[0.4305,0.4637,0.0483],[0.4375,0.4668,0.05075],[0.4442,0.4713,0.05333],[0.4506,0.4769,0.05603],[0.4568,0.483,0.05886],[0.4625,0.4896,0.06184],[0.468,0.4961,0.06496],[0.473,0.5024,0.06823],[0.4776,0.5083,0.07166],[0.4818,0.5137,0.07526],[0.4856,0.5183,0.07901],[0.489,0.5223,0.08294],[0.492,0.5254,0.08704],[0.4945,0.5278,0.09132],[0.4967,0.5296,0.09579],[0.4985,0.5307,0.10045],[0.4999,0.5314,0.1053],[0.5009,0.5317,0.11037],[0.5017,0.5319,0.11564],[0.5022,0.5321,0.12113],[0.5024,0.5325,0.12685],[0.5024,0.5333,0.1328],[0.5023,0.5344,0.13898],[0.5022,0.5356,0.14539],[0.5021,0.5369,0.15203],[0.5019,0.5384,0.15889],[0.5018,0.5401,0.16594],[0.5017,0.542,0.17315],[0.5015,0.5445,0.18047],[0.5012,0.5488,0.1878],[0.5009,0.5547,0.19506],[0.5006,0.5619,0.20216],[0.5004,0.5704,0.20902],[0.5001,0.5798,0.21556],[0.5,0.5898,0.22173],[0.4999,0.6004,0.22748],[0.4998,0.6112,0.2328],[0.4998,0.6222,0.2377],[0.4999,0.6333,0.24222],[0.4999,0.6444,0.2464],[0.5,0.6554,0.25031],[0.5,0.6659,0.25405],[0.5,0.675,0.2578],[0.5,0.6824,0.26157],[0.5,0.6877,0.26533],[0.5,0.691,0.26907],[0.5,0.6923,0.27274],[0.5,0.6915,0.27632],[0.5,0.689,0.27978],[0.5,0.685,0.28312],[0.5,0.6799,0.28632],[0.5,0.6739,0.28942],[0.5,0.6675,0.29243],[0.5,0.6611,0.29538],[0.5,0.655,0.2983],[0.5,0.6496,0.30122],[0.5,0.6453,0.30418],[0.5,0.6422,0.30718],[0.5,0.6406,0.31024],[0.5,0.6406,0.31338],[0.5,0.6422,0.31657],[0.5,0.6455,0.3199]],[[0.6938,0.6095,0.01915],[0.6932,0.6093,0.02012],[0.6916,0.608,0.02115],[0.6891,0.6055,0.02223],[0.6857,0.602,0.02336],[0.6815,0.5976,0.02454],[0.6765,0.5923,0.02579],[0.6708,0.5864,0.0271],[0.6646,0.5798,0.02847],[0.6579,0.5729,0.02991],[0.6507,0.5656,0.03143],[0.6431,0.5582,0.03302],[0.6352,0.5506,0.0347],[0.6272,0.5432,0.03646],[0.6189,0.536,0.03831],[0.6106,0.529,0.04026],[0.6023,0.5224,0.0423],[0.594,0.5164,0.04445],[0.5858,0.5111,0.04671],[0.5778,0.5078,0.04908],[0.57,0.5065,0.05156],[0.5625,0.5068,0.05416],[0.5553,0.5083,0.05689],[0.5484,0.5106,0.05975],[0.5419,0.5135,0.06275],[0.5359,0.5166,0.06588],[0.5302,0.5198,0.06917],[0.525,0.5228,0.07261],[0.5203,0.5254,0.07621],[0.5161,0.5277,0.07997],[0.5123,0.5295,0.08389],[0.509,0.5308,0.08799],[0.5061,0.5315,0.09227],[0.5037,0.5319,0.09674],[0.5017,0.5319,0.1014],[0.5001,0.5316,0.10626],[0.4989,0.5313,0.11132],[0.4981,0.531,0.1166],[0.4975,0.5309,0.1221],[0.4973,0.5312,0.12782],[0.4973,0.532,0.13378],[0.4974,0.5331,0.13998],[0.4975,0.5344,0.1464],[0.4977,0.5358,0.15305],[0.4978,0.5373,0.15992],[0.498,0.5391,0.16697],[0.4981,0.5411,0.17417],[0.4983,0.5437,0.18148],[0.4986,0.5481,0.18877],[0.4989,0.5542,0.19598],[0.4993,0.5617,0.20302],[0.4996,0.5703,0.20981],[0.4999,0.5797,0.21627],[0.5,0.5898,0.22235],[0.5001,0.6004,0.22801],[0.5002,0.6112,0.23325],[0.5002,0.6222,0.23808],[0.5001,0.6332,0.24253],[0.5001,0.6442,0.24665],[0.5,0.6551,0.2505],[0.5,0.6656,0.2542],[0.5,0.6747,0.25791],[0.5,0.682,0.26165],[0.5,0.6874,0.2654],[0.5,0.6907,0.26912],[0.5,0.692,0.27278],[0.5,0.6913,0.27636],[0.5,0.6889,0.27982],[0.5,0.6849,0.28315],[0.5,0.6798,0.28636],[0.5,0.6738,0.28945],[0.5,0.6675,0.29246],[0.5,0.6611,0.29541],[0.5,0.6551,0.29833],[0.5,0.6497,0.30125],[0.5,0.6453,0.3042],[0.5,0.6423,0.3072],[0.5,0.6406,0.31026],[0.5,0.6406,0.31339],[0.5,0.6422,0.31658],[0.5,0.6455,0.3199]],[[0.3551,0.7305,0.01976],[0.3555,0.73,0.02076],[0.3567,0.7276,0.0218],[0.3586,0.7235,0.0229],[0.3612,0.7178,0.02404],[0.3644,0.7107,0.02524],[0.3681,0.7024,0.02649],[0.3723,0.6928,0.0278],[0.377,0.6824,0.02918],[0.3821,0.6712,0.03062],[0.3875,0.6594,0.03214],[0.3931,0.6472,0.03374],[0.399,0.6348,0.03542],[0.4051,0.6223,0.03719],[0.4112,0.6099,0.03904],[0.4174,0.5977,0.041],[0.4237,0.586,0.04306],[0.4298,0.5748,0.04523],[0.4359,0.5644,0.04751],[0.4419,0.5562,0.0499],[0.4477,0.55,0.05241],[0.4534,0.5457,0.05504],[0.4588,0.5427,0.05779],[0.4639,0.5408,0.06067],[0.4688,0.5396,0.06369],[0.4733,0.539,0.06684],[0.4775,0.5387,0.07014],[0.4814,0.5385,0.07359],[0.4849,0.5382,0.07719],[0.4881,0.5379,0.08096],[0.4909,0.5373,0.08489],[0.4934,0.5365,0.089],[0.4955,0.5355,0.09328],[0.4973,0.5344,0.09775],[0.4988,0.5331,0.10242],[0.4999,0.5319,0.10728],[0.5008,0.5308,0.11236],[0.5015,0.53,0.11765],[0.5019,0.5296,0.12317],[0.502,0.5297,0.12891],[0.502,0.5305,0.13489],[0.502,0.5317,0.1411],[0.5019,0.533,0.14754],[0.5018,0.5345,0.15421],[0.5016,0.5362,0.16108],[0.5015,0.5381,0.16813],[0.5014,0.5402,0.17533],[0.5013,0.5429,0.18261],[0.501,0.5474,0.18987],[0.5008,0.5537,0.19703],[0.5005,0.5614,0.20399],[0.5003,0.5701,0.21069],[0.5001,0.5797,0.21706],[0.5,0.5899,0.22304],[0.4999,0.6005,0.22861],[0.4999,0.6112,0.23375],[0.4999,0.6221,0.23849],[0.4999,0.6331,0.24286],[0.4999,0.644,0.24692],[0.5,0.6548,0.25071],[0.5,0.6652,0.25436],[0.5,0.6743,0.25804],[0.5,0.6816,0.26175],[0.5,0.6871,0.26547],[0.5,0.6904,0.26918],[0.5,0.6917,0.27283],[0.5,0.6911,0.2764],[0.5,0.6887,0.27986],[0.5,0.6848,0.28319],[0.5,0.6797,0.2864],[0.5,0.6738,0.28949],[0.5,0.6675,0.2925],[0.5,0.6611,0.29544],[0.5,0.6551,0.29836],[0.5,0.6498,0.30128],[0.5,0.6454,0.30423],[0.5,0.6423,0.30723],[0.5,0.6407,0.31028],[0.5,0.6407,0.3134],[0.5,0.6422,0.31659],[0.5,0.6455,0.3199]]],"m":[[[0.05473,0.075],[0.05627,0.0573],[0.04873,0.07193],[0.06197,0.075],[0.05483,0.04789],[0.0501,0.05085],[0.04075,0.038],[0.04432,0.04289],[0.03595,0.05445],[0.06271,0.04981],[0.09564,0.02691],[0.06605,0.0258],[0.13,0.04238],[0.1107,0.03707],[0.13,0.04344],[0.05447,0.05975],[0.08002,0.06826],[0.07973,0.06509],[0.08361,0.05955],[0.06931,0.05015],[0.06325,0.03884]],[[0.03802,0.04921],[0.06571,0.0229],[0.04072,0.02469],[0.06695,0.02395],[0.05371,0.02844],[0.13,0.04534],[0.10039,0.06527],[0.04424,0.05218],[0.04562,0.03588],[0.10187,0.03063],[0.0586,0.03282],[0.13,0.06193],[0.13,0.03883],[0.13,0.03934],[0.10695,0.04491],[0.04584,0.06168],[0.08998,0.06905],[0.12876,0.0615],[0.09994,0.07468],[0.0583,0.04506],[0.13,0.03854]],[[0.11879,0.04361],[0.09555,0.06767],[0.11667,0.03202],[0.04269,0.02911],[0.08318,0.05131],[0.12706,0.0664],[0.06273,0.075],[0.06003,0.03126],[0.04542,0.03311],[0.0418,0.03607],[0.13,0.03311],[0.13,0.03778],[0.13,0.05185],[0.10769,0.04024],[0.05337,0.04439],[0.05762,0.05969],[0.13,0.06772],[0.12862,0.075],[0.07464,0.05678],[0.0693,0.05003],[0.05426,0.04006]],[[0.04845,0.06759],[0.04506,0.03874],[0.0584,0.03375],[0.10406,0.04649],[0.03549,0.03009],[0.03812,0.02309],[0.06305,0.02604],[0.03797,0.02067],[0.13,0.03536],[0.06717,0.04682],[0.07041,0.04241],[0.06682,0.07498],[0.13,0.04757],[0.07449,0.04418],[0.0505,0.05231],[0.0668,0.075],[0.07555,0.075],[0.08631,0.06992],[0.09581,0.06278],[0.0795,0.05424],[0.09915,0.05354]]],"ritmo":[0.0,0.01387,0.02773,0.0416,0.05547,0.06934,0.0832,0.09707,0.11094,0.1248,0.13867,0.15254,0.16641,0.18027,0.19414,0.20801,0.22187,0.23574,0.24961,0.26348,0.27734,0.29121,0.30508,0.31895,0.33281,0.34668,0.36055,0.37441,0.38828,0.40215,0.41602,0.42988,0.44375,0.45762,0.47148,0.48535,0.49922,0.51309,0.52695,0.54082,0.55469,0.56857,0.5825,0.59652,0.61067,0.62498,0.63948,0.65423,0.66926,0.68461,0.70035,0.71652,0.73318,0.75041,0.76828,0.78688,0.80629,0.82663,0.84801,0.87051,0.89422,0.91917,0.94529,0.97237,1.0]}; // traiettoria della telecamera: dove sta il paesino e quanto e' grande, passo per passo
  const PALLE = [[0.6031,0.3689,0.0888],[0.3258,0.4903,0.0907],[0.6953,0.6003,0.0931],[0.3539,0.7219,0.0962]]; // x, y, raggio di ogni pallina nella foto
  const { min, max, abs, exp, log, sin, random } = Math;
  const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const crea = (tag, classe, dove) => { const e = document.createElement(tag); if (classe) e.className = classe; if (dove) dove.append(e); return e; };

  document.documentElement.classList.add('viva');
  const telaio = crea('div', 'telaio', document.body), quadro = crea('div', 'quadro', telaio), sezioni = [...document.querySelectorAll('main > section')];
  const foto = nome => { const i = crea('img', '', quadro); i.alt = ''; i.decoding = 'async'; if (nome) i.src = `foto/${nome}.webp?v=4`; return i; };
  const albero = foto('albero');
  const menu = sezioni.filter(s => s.dataset.pallina).slice(0, PALLE.length).map((s, i) => {
    const n = PERCORSO.tappe.length - 1, nomi = PERCORSO.tappe.map((_, k) => k === 0 ? 'albero' : k === n ? 'arrivo-' + (i + 1) : `vicino-${i + 1}-${k}`);
    return { s, i, nome: s.dataset.pallina, p: PALLE[i], nomi, f: foto('') };
  });
  const tela = crea('canvas', 'volo', telaio);
  const neve = crea('canvas', 'neve', telaio), basso = crea('div', 'velo basso', telaio), alto = crea('div', 'velo alto', telaio);

  const titolo = crea('div', 'testo titolo', telaio); titolo.append(...sezioni[0].childNodes);
  for (const m of menu) {
    m.t = crea('div', 'testo piatti', telaio); crea('h2', '', m.t).textContent = m.nome; m.t.append(...m.s.childNodes); m.t.classList.toggle('lungo', m.t.querySelectorAll('li').length > 4); // elenco lungo: righe piu' strette
    m.b = crea('button', 'pallina', telaio); m.b.type = 'button'; crea('span', '', m.b).textContent = m.nome; m.b.onclick = () => vai(m.i + 1);
  }
  const torna = crea('button', 'torna', telaio); torna.type = 'button'; torna.textContent = "Torna all'albero"; torna.onclick = () => vai(0);

  /* misure: l'immagine copre sempre tutto lo schermo */
  let W, H, w, h, ox, oy;
  const g = neve.getContext('2d'), DN = 1.5;
  function misura() {
    W = telaio.clientWidth; H = telaio.clientHeight; const k = max(W / LARG, H / ALT); w = LARG * k; h = ALT * k; ox = (W - w) / 2; oy = (H - h) * .7;
    const sotto = max(...menu.map(m => m.p[1] * h + m.p[2] * w + 34)); oy = max(H - h, min(oy, titolo.offsetTop - 8 - sotto)); const manca = clamp(sotto + oy + 8 - titolo.offsetTop, 0, 44); // l'ultima pallina e la sua etichetta restano sopra al titolo
    quadro.style.cssText = `width:${w}px;height:${h}px;left:${ox}px;top:${oy}px`;
    for (const m of menu) {
      const r = m.p[2] * w; m.b.style.cssText = `width:${2 * r + 16}px;height:${2 * r + 34 - (m.p[1] * h + r + 34 === sotto ? manca : 0)}px;left:${ox + m.p[0] * w - r - 8}px;top:${oy + m.p[1] * h - r}px`;
    }
    neve.width = W * DN; neve.height = H * DN; g.scale(DN, DN);
    const q = clamp(devicePixelRatio || 1, 1.5, 2); tela.width = W * q; tela.height = H * q; if (gl) gl.viewport(0, 0, tela.width, tela.height);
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

  /* volo: le foto sono scatti veri della stessa scena lungo un'unica traiettoria.
     Tra uno scatto e il successivo ogni punto scorre dalla sua posizione di prima a quella di dopo (file moto-N.bin),
     quindi il movimento e' continuo e non a passi. Si tengono pronte poche foto per volta, preparate in anticipo. */
  const FINE = 1.05, tappe = PERCORSO.tappe, ULTIMA = tappe.length - 1;
  const scatole = new Map(); // file gia' scaricati, ancora compressi
  const scarica = nome => { let b = scatole.get(nome); if (!b) { b = fetch(`foto/${nome}.webp?v=4`).then(r => { if (!r.ok) throw 0; return r.blob(); }); b.catch(() => scatole.delete(nome)); scatole.set(nome, b); } return b; };
  const gl = tela.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  const MX = 48, MY = 104, U = {}; let vivo = !!gl; // griglia del movimento
  if (gl) {
    const p = gl.createProgram(), sh = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;precision highp sampler2DArray;' + c); gl.compileShader(o); gl.attachShader(p, o); };
    sh(gl.VERTEX_SHADER, `uniform sampler2DArray moto;uniform vec4 riquadro,ancore;uniform vec3 centro,scala;uniform vec2 passo;out vec2 a,b;
      void main(){vec2 q=vec2(gl_VertexID%${MX + 1},gl_VertexID/${MX + 1})/vec2(${MX}.,${MY}.),X=ancore.zw+(q-centro.xy)/centro.z,x=X,v;
      for(int i=0;i<3;i++){v=textureLod(moto,vec3(x,scala.z),0.).rg*scala.xy;x=X-passo.y*v;}
      a=ancore.xy+(x-ancore.zw)*passo.x;b=x+v;gl_Position=vec4(riquadro.xy+q*riquadro.zw,0.,1.);}`);
    sh(gl.FRAGMENT_SHADER, `uniform sampler2D prima,dopo;uniform vec2 peso,vita;uniform vec3 sfere[4];in vec2 a,b;out vec4 c;
      float caso(vec2 p){return fract(sin(dot(mod(p,97.),vec2(12.9898,78.233)))*43758.5453);}
      float macchie(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(caso(i),caso(i+vec2(1,0)),f.x),mix(caso(i+vec2(0,1)),caso(i+vec2(1,1)),f.x),f.y);}
      vec3 albero(vec2 p){ // vita.x quanto, vita.y secondi: rami che respirano, palline che dondolano, lucine che tremolano
        const float R=2.16667;float t=vita.y,fermo=1.;vec2 d=vec2(0);
        for(int i=0;i<4;i++){vec2 v=(p-sfere[i].xy)*vec2(1,R);float r=sfere[i].z,k=1.-smoothstep(r*1.02,r*1.5,length(v)),g=.065*sin(t*(1.05+.13*float(i))+float(i)*1.9);v.y+=r*1.3;d+=k*g*vec2(v.y,-v.x/R);fermo*=1.-k;}
        float chioma=smoothstep(.02,-.10,abs(p.x-.5)-(p.y-.13)*.72)*smoothstep(.86,.76,p.y);
        d+=fermo*chioma*.0030*vec2(sin(t*.9+p.y*11.+p.x*5.)+.5*sin(t*1.7+p.x*19.-p.y*13.),.35*sin(t*1.2+p.x*14.));
        vec3 q=texture(prima,p+d*vita.x).rgb;float n=macchie(p*vec2(19.,41.)),n2=macchie(p*vec2(17.,37.)+31.),luce=max(smoothstep(.10,.42,q.r-q.b)*smoothstep(.38,.85,q.r),smoothstep(.55,.8,q.b)*fermo)*smoothstep(.03,-.05,abs(p.x-.5)-(p.y-.13)*.95); // solo le lucine sull'albero
        float onda=.5+.32*sin(t*2.1+n*9.)+.18*sin(t*3.7+n2*9.); // la fase cambia nello spazio, mai la velocita': niente cerchi
        float g=vita.x*luce*(onda*1.2-.7);q*=1.+g*(g<0.?vec3(.8,1.,1.25):vec3(1.)); // piu' deboli = piu' calde
        vec2 s=(p-vec2(.5,.132))*vec2(1,R);q+=vita.x*vec3(1.,.72,.36)*exp(-dot(s,s)*420.)*(.16+.16*sin(t*1.6));return q;}
      void main(){vec2 e=min(b,1.-b);c=vec4(mix(vita.x>0.?albero(a):texture(prima,a).rgb,texture(dopo,b).rgb,peso.x*clamp(min(e.x,e.y)/peso.y,0.,1.)),1.);}`);
    gl.linkProgram(p); gl.useProgram(p); for (const n of ['riquadro', 'ancore', 'centro', 'scala', 'passo', 'peso', 'prima', 'dopo', 'moto', 'vita', 'sfere']) U[n] = gl.getUniformLocation(p, n);
    gl.uniform1i(U.prima, 0); gl.uniform1i(U.dopo, 1); gl.uniform1i(U.moto, 2); gl.uniform3fv(U.sfere, PALLE.flat());
    const ix = new Uint16Array(MX * MY * 6); let n = 0;
    for (let y = 0; y < MY; y++) for (let x = 0; x < MX; x++) { const o = y * (MX + 1) + x, v = o + MX + 1; ix.set([o, o + 1, v, v, o + 1, v + 1], n); n += 6; }
    gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    tela.addEventListener('webglcontextlost', () => { vivo = false; });
  }
  function filtri(tipo, min_) { gl.texParameteri(tipo, gl.TEXTURE_MIN_FILTER, min_); gl.texParameteri(tipo, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(tipo, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
  function movimento(m) { // una volta sola per pallina
    return m.moto ||= fetch(`foto/moto-${m.i + 1}.bin?v=4`).then(x => { if (!x.ok) throw 0; return x.arrayBuffer(); }).then(b => {
      if (!vivo) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
      gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RG8_SNORM, MX, MY, ULTIMA, 0, gl.RG, gl.BYTE, new Int8Array(b)); filtri(gl.TEXTURE_2D_ARRAY, gl.LINEAR); m.tm = t;
    }).catch(() => { m.moto = null; });
  }
  const pronte = new Map(), libere = [], inArrivo = new Set(), daCaricare = []; // foto sulla scheda grafica, posti liberi, foto in preparazione
  function prepara(nome) {
    if (pronte.has(nome) || inArrivo.has(nome)) return; inArrivo.add(nome);
    scarica(nome).then(b => createImageBitmap(b)).then(b => daCaricare.push([nome, b])).catch(() => setTimeout(() => inArrivo.delete(nome), 1500));
  }
  function caricaUna(ora) {
    const x = daCaricare.shift(); if (!x) return; const [nome, b] = x, grande = nome === 'albero', usata = !grande && libere.pop(), t = usata || gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    if (usata) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, b); // stesso posto, foto nuova: niente memoria da riservare in volo
    else { gl.texStorage2D(gl.TEXTURE_2D, grande ? 3 : 1, gl.RGBA8, b.width, b.height); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, b); if (grande) gl.generateMipmap(gl.TEXTURE_2D); filtri(gl.TEXTURE_2D, grande ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); }
    b.close(); inArrivo.delete(nome); pronte.set(nome, { t, nata: ora });
  }
  const traccia = (m, e) => { // posizione morbida lungo la traiettoria
    const a = PERCORSO.a[m.i], n = a.length - 1, x = clamp(e) * n, i = min(n - 1, x | 0), f = x - i, P = j => a[clamp(j, 0, n)], [p, q, r, s] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    return [0, 1, 2].map(c => { const [A, B, C, D] = c < 2 ? [p[c], q[c], r[c], s[c]] : [log(p[2]), log(q[2]), log(r[2]), log(s[2])]; const v = B + .5 * f * (C - A + f * (2 * A - 5 * B + 4 * C - D + f * (3 * (B - C) + D - A))); return c < 2 ? v : exp(v); });
  };
  const cammino = x => { // spazio percorso (0-1) -> punto della traiettoria: velocita' uniforme all'occhio, senza frenate sul vetro
    const a = PERCORSO.ritmo, n = a.length - 1; x = clamp(x) * n; const i = min(n - 1, x | 0), f = x - i, B = a[i], C = a[i + 1], A = i ? a[i - 1] : 2 * B - C, D = i < n - 1 ? a[i + 2] : 2 * C - B;
    return B + .5 * f * (C - A + f * (2 * A - 5 * B + 4 * C - D + f * (3 * (B - C) + D - A)));
  };
  const entra = p => 1 - (1 - p) ** 3 * (1 + 3 * p); // parte subito e atterra piano
  const tratto = u => { let i = 0; while (i < ULTIMA - 1 && tappe[i + 1] <= u) i++; return i; };
  let vita = 0; // quanto si muove l'albero: 0 fermo, 1 pieno
  function disegna(m, u, ora) { // u da 0 (albero) a 1 (dentro)
    const e = min(1, u), z = clamp((u - .75) / .25); let [mx, my, A] = traccia(m, e);
    if (z) { const s = 1 + (FINE - 1) * z * z * (3 - 2 * z); mx = .5 + (mx - .5) * s; my = .5 + (my - .5) * s; A *= s; }
    const i = tratto(u), f = clamp((e - tappe[i]) / (tappe[i + 1] - tappe[i])); let k = i; while (k > 0 && !pronte.has(m.nomi[k])) k--;
    const x = pronte.get(m.nomi[k]), y = pronte.get(m.nomi[i + 1]), P = PERCORSO.foto[m.i], p = P[k], q = P[i + 1]; if (!x && !y) return;
    const muove = m.tm && k === i ? PERCORSO.m[m.i][i] : [0, 0];
    gl.uniform4f(U.riquadro, ox / W * 2 - 1, 1 - oy / H * 2, w / W * 2, -h / H * 2); gl.uniform4f(U.ancore, p[0], p[1], q[0], q[1]); gl.uniform3f(U.centro, mx, my, A / q[2]);
    gl.uniform3f(U.scala, muove[0], muove[1], i); gl.uniform2f(U.passo, p[2] / q[2], f); gl.uniform2f(U.peso, !y ? 0 : !x ? 1 : f * clamp((ora - y.nata) / 120), x ? .06 * (1 - f) + 1e-4 : 1e-6);
    gl.uniform2f(U.vita, x && !k ? vita : 0, ora / 1000 % 3600);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, m.tm || null); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, (y || x).t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, (x || y).t);
    gl.drawElements(gl.TRIANGLES, MX * MY * 6, gl.UNSIGNED_SHORT, 0);
  }
  function vola(m, verso, durata) {
    if (!vivo || fermo) return new Promise(ok => { testi(null); mostra(verso > 0 ? m : null); setTimeout(ok, fermo ? 0 : 450); });
    return new Promise(ok => {
      const avvio = verso > 0 ? [0, 1, 2, 3, 4] : [ULTIMA, ULTIMA - 1, ULTIMA - 2, ULTIMA - 3, ULTIMA - 4]; avvio.forEach(k => prepara(m.nomi[k])); movimento(m); interno(m);
      const c = j => j < 0 || j > ULTIMA || pronte.has(m.nomi[j]);
      let p = 0, prec = 0, chiesto = 0, via = false, detto = false, passo = 1, stallo = 0;
      const luogo = p => cammino(verso > 0 ? entra(p) : 1 - p * p * (3 - 2 * p));
      requestAnimationFrame(function giro(ora) {
        if (!vivo) { tela.classList.remove('su'); mostra(verso > 0 ? m : null); return ok(); }
        chiesto ||= ora; caricaUna(ora);
        if (!via && ora - chiesto > 9000) { testi(null); mostra(verso > 0 ? m : null); return ok(); } // rete assente: niente volo, ma i piatti si vedono
        if (!via) {
          if (!avvio.slice(0, 2).every(c) || ((!avvio.every(c) || !m.tm) && ora - chiesto < 3500)) { if (verso > 0 && vita) disegna(m, 0, ora); return requestAnimationFrame(giro); }
          via = true; prec = ora; testi(null); disegna(m, luogo(0), ora); tela.classList.add('su'); return requestAnimationFrame(giro);
        }
        // se le foto non arrivano in tempo il volo rallenta con dolcezza, invece di saltare
        let i = tratto(luogo(p)), pronta = 0; const oltre = verso > 0 ? i + 2 : i - 1; while (pronta < 3 && c(oltre + pronta * verso)) pronta++;
        const dt = min(34, ora - prec), q = min(1, p + dt * passo / durata), j = tratto(luogo(q)); prec = ora; vita = verso > 0 ? max(0, vita - dt / 600) : 0; passo += ([.08, .5, .85, 1][pronta] - passo) * min(1, dt / 110);
        if (c(j) && c(j + 1)) { p = q; i = j; stallo = 0; } else if ((stallo += dt) > 4000) { mostra(verso > 0 ? m : null); if (verso > 0) testi(m.i); tela.classList.remove('su'); return ok(); } // rete caduta a meta': arriva subito
        disegna(m, luogo(p), ora);
        for (let k = 0; k <= 5; k++) { const j = verso > 0 ? i + k : i + 1 - k; if (j >= 0 && j <= ULTIMA) prepara(m.nomi[j]); }
        for (const [nome, o] of pronte) { const k = m.nomi.indexOf(nome); if (nome !== 'albero' && (k < 0 || (verso > 0 ? k < i : k > i + 1))) { pronte.delete(nome); libere.push(o.t); } }
        if (verso > 0 && p > .8 && !detto) { detto = true; testi(m.i); }
        if (p < 1) return requestAnimationFrame(giro);
        mostra(verso > 0 ? m : null); const fatto = () => { tela.classList.remove('su'); ok(); }, im = verso > 0 ? m.f : albero;
        (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(fatto)));
      });
    });
  }
  let ultimo = 0, respira = false;
  function albeggia(ora) { // l'albero vive finche' lo si guarda: 30 immagini al secondo bastano e non scaldano il telefono
    if (occupato || dove !== -1 || !vivo) { respira = false; return; }
    if (pronte.has('albero') && ora - ultimo > 30) { vita = min(1, vita + min(60, ora - ultimo) / 1200); ultimo = ora; disegna(menu[0], 0, ora); tela.classList.add('su'); }
    requestAnimationFrame(albeggia);
  }
  const anima = () => { if (!fermo && !respira) { respira = true; requestAnimationFrame(albeggia); } };
  const interno = m => { if (!m.f.src) m.f.src = `foto/dentro-${m.i + 1}.webp?v=4`; }; // foto ferma dell'interno, piu' nitida
  function mostra(m) { // foto ferma sotto al volo: albero o interno
    if (m) interno(m);
    if (m) m.f.style.transform = `translate(${-w * (FINE - 1) / 2}px,${-h * (FINE - 1) / 2}px) scale(${FINE})`;
    for (const n of menu) n.f.classList.toggle('su', n === m); albero.classList.toggle('su', !m);
  }
  function testi(i) { // -1 = albero, null = in volo
    if (i !== null && i >= 0 && meta !== i) return;
    titolo.classList.toggle('su', i === -1); basso.classList.toggle('su', i === -1);
    for (const m of menu) { m.b.inert = i !== -1; m.t.classList.toggle('su', m.i === i); }
    const dentro = i !== null && i >= 0; alto.classList.toggle('su', dentro); neve.classList.toggle('su', dentro); torna.inert = !dentro;
    if (!dentro) nevica = false;
  }

  let dove = -1, meta = -1, occupato = false;
  async function parti() {
    if (occupato) return; occupato = true;
    while (dove !== meta) {
      const m = meta;
      if (dove >= 0) { await vola(menu[dove], -1, m >= 0 ? 1700 : 2200); dove = -1; }
      else { await vola(menu[m], 1, 3000); dove = m; }
    }
    testi(dove); occupato = false; if (dove < 0) anima(); if (dove >= 0 && !nevica) { nevica = true; prima = performance.now(); requestAnimationFrame(cade); } // la neve parte a volo finito
  }
  const vai = i => { meta = i - 1; scrollTo({ top: sezioni[i].offsetTop, behavior: 'instant' }); parti(); };
  addEventListener('scroll', () => {
    const p = scrollY / sezioni[0].offsetHeight, d = p - (meta + 1);
    if (abs(d) > .3) { meta = clamp(d > 0 ? Math.ceil(p - .3) : Math.floor(p + .3), 0, menu.length) - 1; parti(); }
  }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') vai(0); });

  document.fonts?.ready.then(() => { if (!occupato) { misura(); mostra(menu[dove] || null); } });
  misura(); mostra(null); testi(-1); if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; scrollTo(0, 0);
  // scarica le foto con calma, una alla volta, e si ferma mentre si vola
  addEventListener('load', async () => {
    if (vivo) { prepara('albero'); const su = ora => { caricaUna(ora); if (!pronte.has('albero') && !occupato) requestAnimationFrame(su); }; requestAnimationFrame(su); anima(); }
    for (const parte of [[0, 5], [5, ULTIMA + 1]]) for (const m of menu) for (const nome of [...m.nomi.slice(...parte), ...(parte[0] ? ['dentro-' + (m.i + 1)] : [])]) { if (vivo && !parte[0]) movimento(m); while (occupato) await new Promise(r => setTimeout(r, 200)); await scarica(nome).catch(() => {}); }
  });
  let largo = innerWidth, altoS = innerHeight;
  addEventListener('resize', () => { if (innerWidth !== largo || abs(innerHeight - altoS) > 120) { largo = innerWidth; altoS = innerHeight; misura(); mostra(menu[dove] || null); } });
})();
