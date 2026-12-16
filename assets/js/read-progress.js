(function () {
  function init() {
    /* 只认文章页：.post-tail-wrapper 只有文章页才有 */
    var article = document.querySelector('main > article.px-1');
    if (!article || !article.querySelector('.post-tail-wrapper')) return;

    var topbar = document.getElementById('topbar-wrapper');
    if (!topbar) return;

    var now = function () { return performance.now() / 1000; };

    function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi); }

    /* ===== 进度线：1px 手绘起伏线（同 final/read-yarn.html） ===== */
    var bar = document.createElement('div');
    bar.id = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');

    var NS = 'http://www.w3.org/2000/svg';
    var WAVE_H = 5;
    var WAVE_MID = WAVE_H / 2;
    var waveSvg = document.createElementNS(NS, 'svg');
    var waveDefs = document.createElementNS(NS, 'defs');
    var waveClip = document.createElementNS(NS, 'clipPath');
    waveClip.id = 'read-progress-clip';
    var waveRect = document.createElementNS(NS, 'rect');
    waveRect.setAttribute('x', '0');
    waveRect.setAttribute('y', '-1');
    waveRect.setAttribute('width', '0');
    waveRect.setAttribute('height', String(WAVE_H + 2));
    waveClip.appendChild(waveRect);
    waveDefs.appendChild(waveClip);
    var wavePath = document.createElementNS(NS, 'path');
    wavePath.setAttribute('clip-path', 'url(#read-progress-clip)');
    waveSvg.appendChild(waveDefs);
    waveSvg.appendChild(wavePath);
    bar.appendChild(waveSvg);
    topbar.appendChild(bar);

    function waveY(x) {
      var amp = 0.82 + 0.18 * Math.sin(x / 157 + 0.6);
      return (Math.sin(x * 2 * Math.PI / 68) * 0.95 +
              Math.sin(x * 2 * Math.PI / 27 + 1.1) * 0.34) * amp;
    }

    var waveW = 0;
    function buildWave(w) {
      waveW = w;
      var d = 'M 0 ' + (WAVE_MID + waveY(0)).toFixed(2);
      for (var x = 4; x < w; x += 4) {
        d += ' L ' + x + ' ' + (WAVE_MID + waveY(x)).toFixed(2);
      }
      d += ' L ' + w + ' ' + (WAVE_MID + waveY(w)).toFixed(2);
      wavePath.setAttribute('d', d);
    }

    /* ===== 毛线球 ===== */
    var yarn = document.createElement('div');
yarn.id = 'read-yarn';
yarn.setAttribute('aria-hidden', 'true');
yarn.innerHTML =
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
'<path d="M 12.04 19.71 C 11.66 19.72 10.51 19.84 9.77 19.79 C 9.02 19.73 8.26 19.58 7.56 19.35 C 6.85 19.13 6.16 18.81 5.54 18.43 C 4.91 18.05 4.32 17.58 3.82 17.05 C 3.32 16.53 2.87 15.92 2.52 15.29 C 2.17 14.65 1.90 13.95 1.73 13.24 C 1.56 12.53 1.48 11.77 1.50 11.02 C 1.52 10.28 1.65 9.51 1.87 8.78 C 2.08 8.04 2.41 7.31 2.82 6.64 C 3.22 5.97 3.73 5.32 4.31 4.75 C 4.88 4.18 5.55 3.66 6.26 3.24 C 6.96 2.81 7.75 2.46 8.55 2.20 C 9.35 1.95 10.21 1.78 11.06 1.72 C 11.90 1.66 12.78 1.70 13.62 1.83 C 14.46 1.97 15.31 2.21 16.10 2.53 C 16.88 2.86 17.64 3.29 18.32 3.79 C 19.00 4.29 19.63 4.89 20.17 5.53 C 20.70 6.17 21.17 6.90 21.53 7.64 C 21.88 8.39 22.15 9.20 22.32 10.01 C 22.48 10.81 22.54 11.66 22.50 12.48 C 22.46 13.30 22.31 14.13 22.07 14.91 C 21.84 15.70 21.49 16.47 21.08 17.17 C 20.66 17.87 20.14 18.54 19.58 19.12 C 19.01 19.70 18.35 20.23 17.67 20.67 C 16.99 21.10 16.24 21.46 15.49 21.73 C 14.74 22.00 13.94 22.18 13.16 22.27 C 12.38 22.36 11.58 22.36 10.82 22.28 C 10.06 22.20 9.31 22.02 8.61 21.78 C 7.91 21.53 7.24 21.20 6.65 20.82 C 6.05 20.44 5.50 19.98 5.03 19.49 C 4.56 19.00 4.15 18.44 3.84 17.87 C 3.52 17.31 3.27 16.69 3.12 16.08 C 2.96 15.48 2.89 14.84 2.90 14.23 C 2.91 13.62 3.00 13.00 3.17 12.42 C 3.34 11.84 3.59 11.28 3.90 10.76 C 4.21 10.25 4.60 9.76 5.03 9.34 C 5.47 8.91 5.97 8.53 6.50 8.22 C 7.04 7.90 7.62 7.65 8.22 7.46 C 8.82 7.27 9.46 7.14 10.10 7.08 C 10.73 7.02 11.40 7.03 12.04 7.10 C 12.68 7.17 13.32 7.31 13.94 7.51 C 14.55 7.70 15.16 7.96 15.72 8.26 C 16.28 8.57 16.82 8.93 17.30 9.33 C 17.79 9.72 18.23 10.17 18.62 10.64 C 19.00 11.11 19.34 11.62 19.61 12.13 C 19.88 12.64 20.10 13.18 20.25 13.72 C 20.40 14.25 20.48 14.80 20.50 15.33 C 20.52 15.85 20.48 16.38 20.37 16.88 C 20.27 17.37 20.10 17.85 19.87 18.28 C 19.65 18.72 19.36 19.13 19.03 19.48 C 18.70 19.83 18.31 20.14 17.89 20.39 C 17.47 20.64 16.99 20.84 16.50 20.97 C 16.01 21.10 15.48 21.18 14.94 21.18 C 14.41 21.18 13.84 21.12 13.29 20.99 C 12.73 20.86 12.16 20.66 11.62 20.40 C 11.08 20.13 10.54 19.80 10.04 19.41 C 9.54 19.02 9.05 18.56 8.63 18.06 C 8.20 17.56 7.79 17.00 7.46 16.41 C 7.13 15.82 6.84 15.17 6.62 14.52 C 6.40 13.86 6.24 13.17 6.16 12.48 C 6.07 11.79 6.06 11.08 6.12 10.39 C 6.18 9.71 6.31 9.02 6.51 8.37 C 6.72 7.72 7.00 7.09 7.34 6.51 C 7.68 5.94 8.09 5.40 8.55 4.94 C 9.01 4.47 9.54 4.06 10.10 3.74 C 10.66 3.41 11.27 3.15 11.89 2.99 C 12.52 2.82 13.18 2.74 13.83 2.75 C 14.48 2.76 15.16 2.86 15.80 3.04 C 16.44 3.23 17.08 3.51 17.67 3.87 C 18.26 4.23 18.83 4.68 19.33 5.19 C 19.82 5.70 20.28 6.30 20.65 6.94 C 21.02 7.57 21.34 8.28 21.56 9.01 C 21.78 9.74 21.92 10.52 21.97 11.30 C 22.02 12.07 21.99 12.88 21.86 13.66 C 21.73 14.44 21.51 15.23 21.21 15.96 C 20.91 16.69 20.52 17.41 20.06 18.06 C 19.60 18.70 19.06 19.31 18.47 19.83 C 17.88 20.34 17.21 20.80 16.52 21.16 C 15.83 21.52 15.08 21.81 14.33 21.99 C 13.59 22.17 12.42 22.21 12.04 22.26"/>' +
'</svg>';
topbar.appendChild(yarn);

    /* ===== 球/转动参数（要先于猫的几何计算） ===== */
    var SPIN = 0.8;
    var BALL = 11;              /* 与 CSS 里 #read-yarn 的 width 一致 */
    var RAD = BALL / 2;

    /* ===== 猫：可动骨架 ===== */
    /* ================================================================
 追球猫：可动骨架 v3 —— 「黑团子 + 大白眼」风格
 画布 viewBox 0 0 60 34，按 30x17 px 渲染（2 单位 = 1px），脚底在 y=34。
 原图朝右；朝左由外层 scaleX(-1) 翻转。
 脚本里不能用 // 行注释（Chirpy compress 会把脚本压成一行）。

 v3 相比 v2（写实侧身、黄眼、细长腿）：
   · 改成参考图的团块比例：头大身小（头直径 ≈ 10px，身长 ≈ 15px），腿是短粗小桩
   · 眼睛换成一对大圆白眼 + 黑瞳孔（纯黑猫的识别全靠它），瞳孔可朝球偏、可眨眼
   · 腿改成「绕关节摆动的短桩」，不再做反向运动学 —— 小尺寸下摆幅比关节更读得出来
   · 落点自动贴地：每帧算出最低的那只脚，把整只猫压到进度线上，不会悬空也不会陷进去
   · 奔跑 = 伸展 ↔ 收拢：伸展时前腿前探、后腿后蹬、脊背放平；收拢时四腿收进身下、弓背
 ================================================================ */
var CAT_RIG = (function () {
var NS = 'http://www.w3.org/2000/svg';
var TWO = Math.PI * 2;

var GY = 34, CX = 30;                              /* 脚底 y、身体中心 x（根变换锚点） */
var HIP_X = 20.5, CHEST_X = 33.5, BODY_Y = 19.5;   /* 髋 / 胸 / 脊柱高度 */
var BODY_W = 15.5;                                 /* 躯干粗细（团块） */
var JY = 23.5, LEG = 6.2, LEG_W = 5.2, PAW = 2.9;  /* 关节高度、腿长、腿粗、爪半径 */
var HEAD = { x: 44.5, y: 12.6, r: 10.4 };
var EYE_X = [40.4, 48.6], EYE_Y = 12.2, EYE_R = 3.6, PUP_R = 1.5;

function el(name, attrs) {
  var e = document.createElementNS(NS, name);
  for (var k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}

function leg(cls) {
  var g = el('g', {});
  var p = el('path', {
    'class': 's-' + cls, fill: 'none', 'stroke-width': String(LEG_W),
    'stroke-linecap': 'round'
  });
  var paw = el('circle', { 'class': 'c-' + cls, r: String(PAW) });
  g.appendChild(p);
  g.appendChild(paw);
  g._p = p; g._paw = paw;
  return g;
}

function build() {
  var svg = el('svg', { viewBox: '0 0 60 34', 'class': 'cat-art cat-art-move' });
  var root = el('g', {});

  var bf = leg('far');
  var ff = leg('far');

  var tail = el('path', {
    'class': 's-body', fill: 'none', 'stroke-width': '5.6',
    'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });

  /* 躯干 = 沿脊柱的一根粗描边（圆头端盖就是圆润的臀和胸） */
  var spine = el('path', {
    'class': 's-body', fill: 'none', 'stroke-width': String(BODY_W),
    'stroke-linecap': 'round'
  });

  var bn = leg('body');
  var fn = leg('body');

  /* 头：耳（可后压）/ 头圆 / 大白眼 / 瞳孔 / 胡须 */
  var head = el('g', {});
  var ears = el('g', {});
  ears.appendChild(el('path', { 'class': 'c-body', d: 'M 37.6 6.2 L 37.4 0.5 L 43.2 2.9 Z' }));
  ears.appendChild(el('path', { 'class': 'c-body', d: 'M 46.2 2.9 L 52.0 0.5 L 51.8 6.2 Z' }));
  head.appendChild(ears);
  head.appendChild(el('circle', { 'class': 'c-body', cx: HEAD.x, cy: HEAD.y, r: HEAD.r }));

  var eyes = [], pupils = [];
  for (var i = 0; i < 2; i++) {
    var e = el('ellipse', { 'class': 'c-eye', cx: EYE_X[i], cy: EYE_Y, rx: EYE_R, ry: EYE_R });
    var pu = el('circle', { 'class': 'c-body', cx: EYE_X[i], cy: EYE_Y, r: PUP_R });
    eyes.push(e); pupils.push(pu);
    head.appendChild(e); head.appendChild(pu);
  }

  head.appendChild(el('path', {
    'class': 's-whisk', fill: 'none', 'stroke-width': '1.1', 'stroke-linecap': 'round',
    d: 'M 35.4 12.4 L 30.6 11.2 M 35.4 14.4 L 30.6 15.8 ' +
       'M 53.8 12.4 L 58.4 11.2 M 53.8 14.4 L 58.4 15.8'
  }));

  root.appendChild(bf);
  root.appendChild(ff);
  root.appendChild(tail);
  root.appendChild(spine);
  root.appendChild(bn);
  root.appendChild(fn);
  root.appendChild(head);
  svg.appendChild(root);

  return {
    svg: svg, root: root, tail: tail, spine: spine,
    head: head, ears: ears, eyes: eyes, pupils: pupils,
    legs: { bn: bn, bf: bf, fn: fn, ff: ff }
  };
}

/* 一条腿：a = 绕关节的摆角（度，正 = 向前摆），L = 腿长比例（<1 即收腿离地） */
function setLeg(g, x, spec) {
  var a = (spec && spec.a ? spec.a : 0) * Math.PI / 180;
  var len = LEG * (spec && spec.L != null ? spec.L : 1);
  var fx = Math.sin(a) * len, fy = Math.cos(a) * len;
  g.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + JY + ')');
  g._p.setAttribute('d', 'M 0 0 L ' + fx.toFixed(2) + ' ' + fy.toFixed(2));
  g._paw.setAttribute('cx', fx.toFixed(2));
  g._paw.setAttribute('cy', fy.toFixed(2));
  return JY + fy + PAW;                 /* 这只脚掌底的高度 */
}

/* p: { pitch, sx, sy, arch, head, ear, tailUp, tailWave, blink, look, lift,
        legs: { fn:{a,L}, ff:{a,L}, bn:{a,L}, bf:{a,L} } }
   角度约定（原图朝右）：pitch 负 = 抬头；ear 负 = 耳朵后压；look 正 = 瞳孔朝前看 */
function pose(rig, p) {
  var pitch = p.pitch || 0;
  var sx = p.sx == null ? 1 : p.sx;
  var sy = p.sy == null ? 1 : p.sy;
  var arch = p.arch || 0;
  var hd = p.head || 0;
  var ear = p.ear || 0;
  var up = p.tailUp == null ? 0.6 : p.tailUp;
  var w = p.tailWave || 0;
  var blink = p.blink || 0;
  var look = p.look == null ? 0.7 : p.look;
  var L = p.legs || {};

  /* 脊柱：arch>0 弓背（髋和胸互相靠近），arch<0 展背（拉远） */
  var hx = HIP_X + 1.6 * arch, cxx = CHEST_X - 1.6 * arch;
  var mx = (hx + cxx) / 2, my = BODY_Y - 8 * arch;
  rig.spine.setAttribute('d',
    'M ' + hx.toFixed(2) + ' ' + BODY_Y + ' Q ' + mx.toFixed(2) + ' ' + my.toFixed(2) + ' ' +
    cxx.toFixed(2) + ' ' + BODY_Y);

  var low = Math.max(
    setLeg(rig.legs.bn, hx - 2.4, L.bn),
    setLeg(rig.legs.bf, hx + 2.4, L.bf),
    setLeg(rig.legs.fn, cxx - 2.4, L.fn),
    setLeg(rig.legs.ff, cxx + 2.4, L.ff)
  );

  /* 自动贴地：最低的那只脚踩在进度线上；lift 是整只猫离地的高度 */
  var dy = GY - low - (p.lift || 0);
  rig.root.setAttribute('transform',
    'translate(' + CX + ' ' + (GY + dy).toFixed(2) + ') rotate(' + pitch.toFixed(2) + ') scale(' +
    sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(' + (-CX) + ' ' + (-GY) + ')');

  /* 头跟着胸走 */
  rig.head.setAttribute('transform',
    'translate(' + (cxx - CHEST_X).toFixed(2) + ' 0) rotate(' + hd.toFixed(1) + ' ' + HEAD.x + ' ' + HEAD.y + ')');
  rig.ears.setAttribute('transform', 'rotate(' + ear.toFixed(1) + ' ' + HEAD.x + ' ' + HEAD.y + ')');

  var ry = Math.max(0.3, EYE_R * (1 - blink));
  for (var i = 0; i < 2; i++) {
    rig.eyes[i].setAttribute('ry', ry.toFixed(2));
    rig.pupils[i].setAttribute('cx', (EYE_X[i] + 0.85 * look).toFixed(2));
    rig.pupils[i].setAttribute('cy', (EYE_Y + 0.3).toFixed(2));
    rig.pupils[i].setAttribute('r', (PUP_R * (1 - 0.75 * blink)).toFixed(2));
  }

  /* 尾巴：up=0 向后拉平（跑），up=1 竖起（站 / 慢走）；w 是末端摆动 */
  var bx = hx - 6.5, by = BODY_Y - 1.2;
  var c1x = bx - 2.5 - 2.5 * (1 - up), c1y = by - 1 - 5 * up;
  var c2x = bx - 7 + 6 * up, c2y = by + 1.5 - 12 * up + w * 0.5;
  var tx = bx - 11 + 10 * up + w * 0.3, ty = by - 0.5 - 16 * up + w;
  rig.tail.setAttribute('d',
    'M ' + bx.toFixed(2) + ' ' + by.toFixed(2) + ' C ' + c1x.toFixed(2) + ' ' + c1y.toFixed(2) + ', ' +
    c2x.toFixed(2) + ' ' + c2y.toFixed(2) + ', ' + tx.toFixed(2) + ' ' + ty.toFixed(2));
}

/* ---------- 步态：都返回 pose() 能直接吃的参数 ---------- */

function legAt(ph, sign, amp, tuck) {
  var c = Math.cos(TWO * ph), sn = Math.sin(TWO * ph);
  return { a: sign * amp * c, L: 1 - tuck * Math.max(0, sn) };
}

/* 奔跑：伸展 ↔ 收拢。phi 是相位（0..1 一整个周期），s 是强度 0..1 */
function gallop(phi, s) {
  var c = Math.cos(TWO * phi), sn = Math.sin(TWO * phi);
  var amp = 38 + 34 * s;
  return {
    arch: -0.38 * c * (0.55 + 0.45 * s),
    pitch: 5 * sn * s,
    sx: 1 + 0.10 * c * s,
    sy: 1 - 0.07 * c * s,
    head: -4 * sn * s,
    ear: -8 - 16 * s,
    tailUp: 0.2 + 0.14 * c,
    tailWave: Math.sin(TWO * phi - 1.1) * (1.2 + 1.8 * s),
    lift: (0.4 + 1.8 * s) * Math.pow(Math.abs(sn), 1.4),
    legs: {
      fn: legAt(phi, 1, amp, 0.34),
      ff: legAt(phi - 0.07, 1, amp, 0.34),
      bn: legAt(phi + 0.07, -1, amp, 0.34),
      bf: legAt(phi, -1, amp, 0.34)
    }
  };
}

/* 小跑 / 走：对角腿同相，脊背基本不动 */
function walk(phi, s) {
  var A = 20 + 18 * s;
  return {
    arch: 0.07 * Math.cos(TWO * phi * 2),
    pitch: 0, sx: 1, sy: 1,
    head: 1.5 * Math.sin(TWO * phi),
    ear: -3 - 6 * s,
    tailUp: 0.72,
    tailWave: Math.sin(TWO * phi - 0.6) * 1.1,
    lift: 0,
    legs: {
      fn: legAt(phi, 1, A, 0.28),
      bf: legAt(phi, 1, A, 0.28),
      ff: legAt(phi + 0.5, 1, A, 0.28),
      bn: legAt(phi + 0.5, 1, A, 0.28)
    }
  };
}

/* 扑 / 跳：蓄力压扁 → 展背腾空 → 收拢落地。k 是 0..1 的进度 */
function pounce(k, s, A0, A1) {
  var P = { sx: 1, sy: 1, pitch: 0, head: 0, ear: -8, tailUp: 0.5, tailWave: 0, blink: 0, lift: 0, look: 0.8 };
  if (k < A0) {
    var c = k / A0;
    P.arch = 0.72 * c;
    P.sx = 1 + 0.08 * s * c;
    P.sy = 1 - 0.17 * s * c;
    P.ear = -4 - 8 * c;
    P.tailUp = 0.6 + 0.3 * c;
    P.legs = {
      fn: { a: -12 * c, L: 1 }, ff: { a: -5 * c, L: 1 },
      bn: { a: 14 * c, L: 1 }, bf: { a: 20 * c, L: 1 }
    };
  } else if (k < A1) {
    var a = (k - A0) / (A1 - A0), air = Math.sin(Math.PI * a);
    P.arch = 0.72 * (1 - a) * (1 - a) - 1.0 * air;
    P.pitch = (-24 + 40 * a) * s;
    P.sx = 1 + 0.17 * s * air;
    P.sy = 1 - 0.08 * s * air;
    P.head = -P.pitch * 0.55;
    P.ear = -18 * s;
    P.tailUp = 0.05;
    P.tailWave = Math.sin(a * 7) * 1.6;
    P.legs = {
      fn: { a: 68 * s * air, L: 1 - 0.08 * air }, ff: { a: 56 * s * air, L: 1 - 0.08 * air },
      bn: { a: -64 * s * air, L: 1 - 0.08 * air }, bf: { a: -52 * s * air, L: 1 - 0.08 * air }
    };
  } else {
    var l = (k - A1) / (1 - A1), q = 1 - l;
    P.arch = 0.5 * q;
    P.sx = 1 + 0.11 * s * q;
    P.sy = 1 - 0.18 * s * q;
    P.pitch = 7 * s * q;
    P.head = -3 * q;
    P.ear = -10 * q;
    P.tailUp = 0.7 - 0.15 * l;
    P.tailWave = 1.0 * q;
    P.legs = {
      fn: { a: 10 * q, L: 1 }, ff: { a: 16 * q, L: 1 },
      bn: { a: 16 * q, L: 1 }, bf: { a: 8 * q, L: 1 }
    };
  }
  return P;
}

/* 站立（落地后停住、准备再跳） */
function stand() {
  return {
    arch: 0.1, pitch: 0, sx: 1, sy: 1, head: 0, ear: -2,
    tailUp: 0.75, tailWave: 0, lift: 0, look: 0.7,
    legs: {
      fn: { a: 5, L: 1 }, ff: { a: 12, L: 1 },
      bn: { a: -6, L: 1 }, bf: { a: 2, L: 1 }
    }
  };
}

return { build: build, pose: pose, gallop: gallop, walk: walk, pounce: pounce, stand: stand };
})();

    var GAP = 4.5;              /* 猫头前缘到球的缝隙 */
    var CAT = { W: 30, H: 17, HALF: 15, ANCHOR: 15 };
    var FRONT = 12.5;           /* 头的前缘离猫心多少 px（viewBox 60 宽，中心在 30） */
    var OFFSET = RAD + GAP + FRONT;     /* 球心到猫心水平距离 */

    var cat = document.createElement('div');
    cat.id = 'read-cat';
    cat.setAttribute('aria-hidden', 'true');
    cat.innerHTML = '<div class="cat-flip"></div>';
    var catFlip = cat.firstChild;
    var rig = CAT_RIG.build();
    catFlip.appendChild(rig.svg);
    catFlip.insertAdjacentHTML('beforeend',
      '<svg class="cat-art cat-art-sit" viewBox="0 0 40 36" fill="none">' +
        /* 尾巴：单独一条，CSS 里轻轻摆 */
        '<path class="sit-tail s-body" d="M 12.5 32.6 C 5.2 34.4 0.8 30.2 2.2 24.6" ' +
              'fill="none" stroke-width="5.6" stroke-linecap="round"/>' +
        /* 身体：一颗上窄下圆的团子 */
        '<ellipse class="c-body" cx="21" cy="24.6" rx="10.6" ry="9.4"/>' +
        '<circle class="c-body" cx="21" cy="19.4" r="8.4"/>' +
        /* 头 + 耳 */
        '<path class="c-body" d="M 13.0 5.1 L 12.6 0.4 L 18.3 1.8 Z"/>' +
        '<path class="c-body" d="M 23.7 1.8 L 29.4 0.4 L 29.0 5.1 Z"/>' +
        '<circle class="c-body" cx="21" cy="11.8" r="10.4"/>' +
        /* 大白眼 + 瞳孔 */
        '<circle class="c-eye" cx="16.9" cy="11.6" r="3.6"/>' +
        '<circle class="c-eye" cx="25.1" cy="11.6" r="3.6"/>' +
        '<circle class="c-body" cx="17.5" cy="11.9" r="1.5"/>' +
        '<circle class="c-body" cx="25.7" cy="11.9" r="1.5"/>' +
        /* 胡须 */
        '<path class="s-whisk" d="M 10.9 11.6 L 6.2 10.4 M 10.9 13.6 L 6.2 15.0 ' +
              'M 31.1 11.6 L 35.8 10.4 M 31.1 13.6 L 35.8 15.0" ' +
              'fill="none" stroke-width="1.1" stroke-linecap="round"/>' +
      '</svg>');
    topbar.appendChild(cat);

    /* ===== 运动参数 ===== */
    var LAG_MAX = 34;           /* 追球时最多被球拉开多少 px */
    var SIT_DELAY = 0.22;       /* 停止滚动多久后蹲坐 */
    var REV_NEED = 3;           /* 反向滚多少 px 才扑过球（防抖） */
    var A0 = 0.18, A1 = 0.82;   /* 一次弹跳：0-A0 蓄力，A0-A1 腾空，A1-1 落地 */

    /* ===== 状态 ===== */
    var st = { w: 0, cxMin: 0, cxMax: 0, head: 0, cx: 0 };
    var inited = false;
    var headSeen = 0;
    var catX = CAT.HALF;
    var side = -1;              /* -1 猫在球左；+1 猫在球右 */
    var mode = 'sit';           /* sit | chase | leap */
    var shownMode = '';
    var face = 1;               /* 1 朝右；-1 朝左（骨架原图朝右） */
    var leap = null;
    var revAccum = 0;
    var rest = 0;
    var tailPhase = 0, stepPhase = 0.5;
    var speed = 0;              /* 平滑后的滚动速度 px/s，决定跑得多凶 */
    var blinkT = 2.2, blink = 0;
    var lastInputTs = -1e9;
    var prevTs = 0, raf = 0;
    var ticking = false;

    function syncSit() {
      if (mode !== shownMode) {
        cat.classList.toggle('is-sit', mode === 'sit');
        shownMode = mode;
      }
    }

    function easeOut(k) { return 1 - (1 - k) * (1 - k); }

    /* 起跳：over=true 是扑过球换边（更高更慢），否则是追球的一次弹跳 */
    function startLeap(toSide, over) {
      var w = st.w;
      var toX = clamp(st.cx + toSide * OFFSET, CAT.HALF, Math.max(CAT.HALF, w - CAT.HALF));
      var L = Math.abs(toX - catX);
      var s = over ? 1.2 : Math.min(1, Math.max(0.28, L / 22));
      leap = {
        t: 0,
        dur: over ? 0.34 : 0.15 + 0.12 * Math.min(1, s),
        from: catX, toSide: toSide, over: over,
        H: over ? 7.5 : 1.8 + 4.7 * Math.min(1, s),   /* 腾空时短暂压到顶栏文字无所谓 */
        s: s
      };
      mode = 'leap';
      revAccum = 0;
      rest = 0;
    }

    function leapLift() {
      if (mode !== 'leap' || !leap) return 0;
      var k = Math.min(1, leap.t / leap.dur);
      if (k <= A0 || k >= A1) return 0;
      return Math.sin(Math.PI * (k - A0) / (A1 - A0)) * leap.H;
    }

    /* 当前姿态：扑跳用 pounce；落地后按滚动速度跑；刚停住时站定 */
    function poseNow(t) {
      if (mode === 'leap' && leap) {
        return CAT_RIG.pounce(Math.min(1, leap.t / leap.dur), Math.min(1, leap.s), A0, A1);
      }
      var P = (t - lastInputTs > 0.09)
        ? CAT_RIG.stand()
        : CAT_RIG.gallop(stepPhase, clamp(speed / 520, 0.25, 1));
      P.tailWave = Math.sin(tailPhase) * 0.6;
      P.blink = blink;
      P.look = 1;
      return P;
    }

    /* 把当前状态画到 DOM：位置 / 朝向 / 姿态 */
    function renderCat() {
      syncSit();
      var dy = waveY(catX) + leapLift();
      cat.style.transform =
        'translate3d(' + (catX - CAT.ANCHOR).toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
      catFlip.style.transform = 'scaleX(' + face + ')';
      if (mode !== 'sit') CAT_RIG.pose(rig, poseNow(now()));
    }

    function kick() {
      if (!raf) { prevTs = 0; raf = requestAnimationFrame(tick); }
    }

    function tick(ts) {
      raf = 0;
      if (!prevTs) prevTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - prevTs) / 1000));
      prevTs = ts;
      var t = ts / 1000;
      var w = st.w;
      var hi = Math.max(CAT.HALF, w - CAT.HALF);

      var moved = st.head - headSeen;
      var moving = Math.abs(moved) > 0.001;
      speed += (Math.abs(moved) / dt - speed) * 0.3;
      var dir = moved > 0 ? 1 : (moved < 0 ? -1 : 0);
      if (moving) lastInputTs = t;
      headSeen = st.head;

      /* 1. 一滚动就起身 */
      if (moving && mode === 'sit') mode = 'chase';

      /* 2. 球朝猫滚过来了：反向位移攒够就扑过球换到另一侧 */
      if (moving && mode === 'chase') {
        var trailSide = dir > 0 ? -1 : 1;
        if (trailSide !== side) {
          revAccum += Math.abs(moved);
          if (revAccum >= REV_NEED) startLeap(trailSide, false);
        } else {
          revAccum = 0;
        }
      }

      /* 3. 两端：球滚到最右 → 猫扑到球右；球缩回最左 → 猫扑到球左 */
      if (mode === 'chase') {
        if (st.cx >= st.cxMax - 0.5 && side === -1) startLeap(1, true);
        else if (st.cx <= st.cxMin + 0.5 && side === 1) startLeap(-1, true);
      }

      /* 4. 弹跳：只有腾空段才前进，所以球会一直领先一截 */
      if (mode === 'leap' && leap) {
        leap.t += dt;
        var k = Math.min(1, leap.t / leap.dur);
        var toX = clamp(st.cx + leap.toSide * OFFSET, CAT.HALF, hi);
        var e = k <= A0 ? 0 : (k >= A1 ? 1 : easeOut((k - A0) / (A1 - A0)));
        var prevX = catX;
        catX = leap.from + (toX - leap.from) * e;
        if (Math.abs(toX - catX) > LAG_MAX) {
          catX = toX - (toX > catX ? LAG_MAX : -LAG_MAX);
        }
        stepPhase += Math.abs(catX - prevX) / 26;
        if (k >= 0.45) face = leap.toSide < 0 ? 1 : -1;
        if (k >= 1) {
          catX = toX;
          side = leap.toSide;
          var over = leap.over;
          leap = null;
          stepPhase = 0.5;      /* 落地是收拢态，接着从收拢往伸展跑 */
          rest = 0.04;
          mode = over ? 'sit' : 'chase';
        }
      } else if (mode === 'chase') {
        /* 5. 落地后：还有差距就再跳一次，追上了且停住就蹲坐 */
        var target = clamp(st.cx + side * OFFSET, CAT.HALF, hi);
        var deficit = target - catX;
        if (Math.abs(deficit) > LAG_MAX) {
          catX = target - (deficit > 0 ? LAG_MAX : -LAG_MAX);
          deficit = target - catX;
        }
        face = side < 0 ? 1 : -1;
        if (rest > 0) rest -= dt;
        else if (Math.abs(deficit) > 0.8) startLeap(side, false);
        else if ((t - lastInputTs) > SIT_DELAY) mode = 'sit';
      }

      tailPhase += dt * (mode === 'leap' ? 20 : 9);
      blinkT -= dt;
      if (blinkT <= 0) { blink = 1; blinkT = 2.4 + Math.random() * 2.2; }
      if (blink > 0) blink = Math.max(0, blink - dt * 9);
      renderCat();

      if (mode !== 'sit') {
        raf = requestAnimationFrame(tick);
      } else {
        prevTs = 0;
      }
    }

    function initCat(done) {
      if (done <= 0.002) {
        side = -1; catX = st.cxMin - OFFSET; mode = 'sit';
      } else if (done >= 0.998) {
        side = 1; catX = st.cxMax + OFFSET; mode = 'sit';
      } else {
        side = -1; catX = st.cx - OFFSET; mode = 'chase';
      }
      face = side < 0 ? 1 : -1;
      headSeen = st.head;
      syncSit();
      renderCat();
    }

    function measure() {
      ticking = false;

      var r = article.getBoundingClientRect();
      /* 起点 = 页面最顶（scrollY = 0），终点 = 文章底离开视口底。
         从第一像素滚动就算进度：既没有"滚过顶栏下沿才开始"的死区，
         进度也仍然对应文章读到哪，而不是页脚滚到哪。 */
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var total = y + r.bottom - window.innerHeight;

      if (total <= 0) {
        yarn.style.display = 'none';
        cat.style.display = 'none';
        bar.style.display = 'none';
        return;
      }
      yarn.style.display = '';
      cat.style.display = '';
      bar.style.display = '';

      var done = Math.min(Math.max(y / total, 0), 1);
      var w = topbar.clientWidth;
      if (w !== waveW) buildWave(w);

      /* 两端各留出猫的位置：球心离边 = 猫半宽 + 缝隙 + 球半径 */
      var cxMin = CAT.HALF + OFFSET;
      var cxMax = Math.max(cxMin + 1, w - cxMin);
      var head = done * w;

      /* 进度线性映射到球的实际行程：第一像素滚动球就开始动，
         两端不再有"滚一段球才动"的死区 */
      var cx = cxMin + done * (cxMax - cxMin);

      /* 有效区 = 球最左能到的位置 → 球最右能到的位置。
         黑线只画在有效区里（左端贴球最左、右端到球心），
         有效区之外的那段横条不动，交给顶栏自己的边线。 */
      var zoneL = cxMin - RAD;
      waveRect.setAttribute('x', zoneL.toFixed(2));
      waveRect.setAttribute('width', Math.max(0, cx - zoneL).toFixed(2));

      var deg = ((cx - cxMin) / RAD) * (180 / Math.PI) * SPIN;
      yarn.style.transform =
        'translate3d(' + (cx - RAD).toFixed(2) + 'px,' + waveY(cx).toFixed(2) + 'px,0) rotate(' + deg.toFixed(2) + 'deg)';

      st.w = w; st.cxMin = cxMin; st.cxMax = cxMax; st.head = head; st.cx = cx;

      if (!inited) {
        inited = true;
        initCat(done);
      }
      kick();
    }

    function onScroll() {
      lastInputTs = now();
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    }

    window.__readCat = { st: st, get: function () {
      return { mode: mode, side: side, face: face, catX: catX, leap: !!leap, over: !!(leap && leap.over),
               k: leap ? Math.min(1, leap.t / leap.dur) : 0, lift: leapLift(), sitClass: cat.classList.contains('is-sit') };
    } };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
