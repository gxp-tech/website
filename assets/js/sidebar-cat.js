/* ================================================================
   侧栏追球猫：两套姿态贴图切换

   趴姿（rest）—— 分层位图，脚本生成尾巴：
     scene.png    毛线球 + 线 + 地面浅线 —— 留在 #avatar 里，猫被拖走也不动
     torso.png    躯干（尾巴、头、前爪都已挖掉）
     head.png     头 + 耳 + 胡须
     paw.png      趴着伸出的前爪
     eye-l/r.png  半眯眼
     尾巴         脚本按参数生成（要求无毛刺），会周期拍动

   拎姿（lift）—— 参考图整张抠出来的一张图，不再做任何形变：
     lift/lift-match.png   毛色已对齐到 #262626，眼白 / 胡须保留

   为什么不用形变：趴姿躯干是横长条，转 90° 加宽之后是"掰"出来的，
   跟参考图那种"后颈被拎住、身体整体垂下"的造型不是一回事。
   形体只能靠画，换姿态只能换图。

   两套姿态按头高对齐（趴姿头高 414 → 拎姿 363px，缩放 1.14），
   所以切换时头的大小不跳，只有眼睛因为参考图本身画得大而睁圆。

   行为：
     · 趴着不动；每隔 2.5–5 秒尾巴拍动一次；随机眨眼
     · 可以按住猫，在侧栏范围内任意拖动
     · 拽起时：交叉淡化切到拎姿，整只猫挂在指针下方的后颈处，绕后颈摆
     · 松手后回到原来的趴姿位置和姿态

   猫挂在 body 上（position:fixed），不占侧栏的滚动区域；
   位置按 #avatar 的实测矩形算，所以侧栏宽度变化、抽屉展开都能跟上。

   脚本里只用块注释：Chirpy 的 compress 布局会把内联脚本压成一行，
   双斜线行注释会把后面的代码一起注掉。
   ================================================================ */
var SB_CAT = (function () {
  var NS = 'http://www.w3.org/2000/svg';
  var VW = 2060, VH = 1320;         /* 画布 2060x540，下面留给垂下来的身体 */
  var FUR = '#262626';
  var LID_MAX = 90;                 /* 眼睑最多盖 90%，底下留一道眼白当闭眼线 */

  /* 趴姿：尾巴根部与形状。
     等宽（w0 = w1 = w）：原来是根粗尖细（104 → 56），看起来像根锥子。
     根部 y = 身体在尾巴根处的底边 422 - w/2：尾巴下方没有地面线（场景层在 x<1028 没有任何墨迹），
     底边不贴齐身体就会像浮在半空。原来 base 176 / curl -5 会让尾巴尖下垂到 464，比身体还低 26px。 */
  var TAIL = { x: 435, y: 380, base: 180, curl: 0, len: 384, w: 84 };

  /* 尾巴拍动的节奏（秒）。
     原来是 exp(-3τ)·sin(2π·2.2τ) —— 2.2Hz 的衰减正弦，上下对称、没有蓄力也没有停顿，
     看起来是「抖」不是「甩」。真猫甩尾巴有起落：慢慢翘起 → 顶上顿一下 → 快速拍下 → 落地弹两下。 */
  var FLICK = {
    up: 0.92,        /* 翘起：慢，带缓出 */
    hold: 0.28,      /* 顶上顿一下，顺势再顶一点（蓄力） */
    slap: 0.17,      /* 拍下：快，加速 */
    bump1: 0.32,     /* 落地第一次回弹 */
    gap: 0.04,
    bump2: 0.28,     /* 第二次小回弹 */
    peak: 130,       /* 翘起的最大角度（度）。实测：超过 130 后尖抬高几乎不再增加（尾巴已卷到垂直），
                        再加大只会让尖往回卷 —— 要「更高」得靠 t0，不是靠 peak */
    t0: 0.12,        /* 从尾巴根往尖数，多远之后才开始弯。越小 = 翘起的位置越靠前（越靠近身体） */
    pow: 1.2,        /* 弯曲权重的指数：越大越集中在尾巴尖 */
    bumpA: 10,       /* 第一次回弹幅度 */
    bumpB: 4,        /* 第二次回弹幅度 */
    lag: 0.16,       /* 尾巴尖比根部晚多少秒：让尾巴是「甩」过去的，不是整根一起转 */
    end: 2.17        /* up+hold+slap+bump1+gap+bump2+lag，全部落回地面 */
  };

  /* 弯曲权重：t0 之前完全不动（贴地），之后逐渐加到 1 */
  function ramp(t) {
    var s = (t - FLICK.t0) / (1 - FLICK.t0);
    return s <= 0 ? 0 : (s >= 1 ? 1 : Math.pow(s, FLICK.pow));
  }

  function bump(x, w) { return (x <= 0 || x >= w) ? 0 : Math.sin(Math.PI * x / w); }

  /* tau = 从拍动开始算起的秒数；返回这一处要比静止多弯多少度（正 = 往上翘）。
     全程不小于 0：尾巴本来就贴在地上，往下弯会穿到地面下面。 */
  function flickCurve(tau) {
    if (tau <= 0) return 0;
    var P = FLICK.peak;
    if (tau < FLICK.up) {
      /* 缓出：起得快、收得慢，抬到顶 */
      return P * (1 - Math.pow(1 - tau / FLICK.up, 2.4));
    }
    tau -= FLICK.up;
    if (tau < FLICK.hold) {
      /* 顶上再顶 6%，蓄力 */
      return P * (1 + 0.06 * tau / FLICK.hold);
    }
    tau -= FLICK.hold;
    if (tau < FLICK.slap) {
      /* 加速拍回地面 */
      var k = tau / FLICK.slap;
      return P * 1.06 * (1 - k * k);
    }
    tau -= FLICK.slap;
    return FLICK.bumpA * bump(tau, FLICK.bump1) +
           FLICK.bumpB * bump(tau - FLICK.bump1 - FLICK.gap, FLICK.bump2);
  }

  /* 眼睛：画布坐标（= 原图坐标 - 画布原点 180,385） */
  var EYES = {
    l: { x: 945, y: 236, w: 135, h: 70 },
    r: { x: 1093, y: 232, w: 78, h: 55 }
  };

  /* 拎姿：整图 920x840，按头高缩放 1.14 放进画布。
     摆放位置让两只眼睛的中点压在趴姿睁眼位置的中点上，切换时头不跳。
     SCRUFF 是后颈（被拎住的那一点），拎起后指针就拎在这里。 */
  var LIFT = {
    s: 1.14,
    x: 351.1, y: 5.3,               /* 画布里的左上角 */
    w: 920, h: 840,                 /* 原图像素 */
    scruff: { x: 540, y: 85 },      /* 原图像素 */
    box: { x0: 50, y0: 37, x1: 869, y1: 800 }   /* 原图里的可见范围 */
  };
  var SCRUFF = { x: LIFT.x + LIFT.scruff.x * LIFT.s, y: LIFT.y + LIFT.scruff.y * LIFT.s };
  var BOX_LIFT = {
    x0: LIFT.x + LIFT.box.x0 * LIFT.s, y0: LIFT.y + LIFT.box.y0 * LIFT.s,
    x1: LIFT.x + LIFT.box.x1 * LIFT.s, y1: LIFT.y + LIFT.box.y1 * LIFT.s
  };

  /* 趴姿猫的可见范围（画布坐标） */
  var BOX_REST = { x0: 12, y0: 8, x1: 1280, y1: 435 };

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* 一条变宽带：沿脊线取点，左右各偏半个宽度，连成多边形 */
  function ribbon(pts) {
    var up = [], dn = [];
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i], a = p.a * Math.PI / 180;
      var nx = -Math.sin(a), ny = Math.cos(a), h = p.w / 2;
      up.push((p.x + nx * h).toFixed(1) + ' ' + (p.y + ny * h).toFixed(1));
      dn.push((p.x - nx * h).toFixed(1) + ' ' + (p.y - ny * h).toFixed(1));
    }
    dn.reverse();
    return 'M ' + up.join(' L ') + ' L ' + dn.join(' L ') + ' Z';
  }

  function tailSpine(base, curl, whipAt, len) {
    var N = 32, seg = len / N, x = TAIL.x, y = TAIL.y, out = [];
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var ang = base + curl * Math.pow(t, 1.25) + whipAt(t);
      out.push({ x: x, y: y, a: ang, w: TAIL.w });
      var a = ang * Math.PI / 180;
      x += Math.cos(a) * seg;
      y += Math.sin(a) * seg;
    }
    return out;
  }

  function el(name, attrs) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function init() {
    var sidebar = document.getElementById('sidebar');
    var avatar = document.getElementById('avatar');
    var A = {
      scene: '/website/assets/img/sidebar-cat/scene.webp',
      torso: '/website/assets/img/sidebar-cat/torso.webp',
      head: '/website/assets/img/sidebar-cat/head.webp',
      paw: '/website/assets/img/sidebar-cat/paw.webp',
      eyeL: '/website/assets/img/sidebar-cat/eye-l.webp',
      eyeR: '/website/assets/img/sidebar-cat/eye-r.webp',
      lift: '/website/assets/img/sidebar-cat/lift.webp'
    };
    if (!sidebar || !avatar || !A.torso || !A.lift) return;

    var cat = document.createElement('div');
    cat.className = 'sb-cat';
    cat.setAttribute('aria-hidden', 'true');
    /* 整体出现：猫的 DOM 是一创建就挂上去的，图层要等下载。
       所以这里立刻压成透明 —— 不然「先到的那几张」会单独闪出来。 */
    cat.style.opacity = '0';
    var rot = document.createElement('div');
    rot.className = 'sb-cat-rot';
    cat.appendChild(rot);

    /* ---------- 趴姿 ---------- */
    var rest = document.createElement('div');
    rest.className = 'sb-rest';
    rot.appendChild(rest);

    /* 尾巴：在躯干后面 */
    var svgTail = el('svg', { 'class': 'sb-cat-rig', viewBox: '0 0 ' + VW + ' ' + VH });
    var tailR = el('circle', {}), tailP = el('path', {}), tailC = el('circle', {});
    svgTail.appendChild(tailR); svgTail.appendChild(tailP); svgTail.appendChild(tailC);
    rest.appendChild(svgTail);

    var torso = document.createElement('img');
    torso.className = 'sb-cat-img';
    torso.src = A.torso;
    torso.alt = '';
    rest.appendChild(torso);

    var paw = document.createElement('img');
    paw.className = 'sb-cat-img';
    paw.src = A.paw;
    paw.alt = '';
    rest.appendChild(paw);

    var head = document.createElement('img');
    head.className = 'sb-cat-img';
    head.src = A.head;
    head.alt = '';
    rest.appendChild(head);

    var eyes = {};
    var restLayers = [torso, paw, head];
    ['l', 'r'].forEach(function (k) {
      var E = EYES[k];
      var w = document.createElement('div');
      w.className = 'sb-eye sb-eye-' + k;
      w.style.left = E.x + 'px';
      w.style.top = E.y + 'px';
      w.style.width = E.w + 'px';
      w.style.height = E.h + 'px';
      var im = document.createElement('img');
      im.src = A['eye' + k.toUpperCase()];
      im.alt = '';
      var lid = document.createElement('i');
      lid.className = 'sb-lid';
      w.appendChild(im); w.appendChild(lid);
      rest.appendChild(w);
      eyes[k] = { w: w, lid: lid };
      restLayers.push(im);
    });

    /* ---------- 拎姿 ---------- */
    var lift = document.createElement('img');
    lift.className = 'sb-cat-lift';
    lift.src = A.lift;
    lift.alt = '';
    lift.style.left = LIFT.x.toFixed(1) + 'px';
    lift.style.top = LIFT.y.toFixed(1) + 'px';
    lift.style.width = (LIFT.w * LIFT.s).toFixed(1) + 'px';
    lift.style.height = (LIFT.h * LIFT.s).toFixed(1) + 'px';
    rot.appendChild(lift);

    /* ---------- 抓取区：趴姿 / 拎姿各一块，同一时刻只有一块接收指针 ---------- */
    function hit(cls, B) {
      var d = document.createElement('div');
      d.className = 'sb-cat-hit ' + cls;
      d.style.left = B.x0.toFixed(1) + 'px';
      d.style.top = B.y0.toFixed(1) + 'px';
      d.style.width = (B.x1 - B.x0).toFixed(1) + 'px';
      d.style.height = (B.y1 - B.y0).toFixed(1) + 'px';
      rot.appendChild(d);
      return d;
    }
    var hitRest = hit('sb-hit-rest', BOX_REST);
    var hitLift = hit('sb-hit-lift', BOX_LIFT);

    document.body.appendChild(cat);

    /* ---------- 整体出现 ----------
       趴姿是 5 张独立文件，浏览器谁先解码完谁先显示；尾巴还是脚本画的 SVG（零延迟），
       必然第一个到。实测（人为给每张图加不同延迟模拟慢网）会出现
       「只有尾巴和躯干、头和眼睛还没到」的半只猫，持续 2.3 秒 ——
       猫被拆成几块陆续冒出来，看着很怪。

       毛线球也在这个门槛里：它是 #avatar 的 CSS 背景图，不在猫的 DOM 里，
       上面的门槛管不到它，会出现「猫出来了、球还没到」或者反过来。
       所以球也要一起等、一起淡入（#avatar 默认由 CSS 压成透明，见 append 样式）。

       改成：5 张 + 球全部 decode() 完成后，整只一起淡入。
       · 用 decode() 不用 load：load 只保证下载完，解码可能还没做，首帧仍可能画不出来
       · 拎姿图不参与门槛 —— 它只在拽起时用，不该拖慢趴姿出现；
         但没就绪之前不让抓，否则拽起来是空的
       · 失败或超时就放行：不能因为一张图 404 让猫永远不显示 */
    var revealed = false, liftReady = false;

    function reveal() {
      if (revealed) return;
      revealed = true;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!calm) cat.style.transition = 'opacity .3s ease';
      cat.style.opacity = '1';
      /* 球和猫同一帧开始淡入。过渡写在 CSS 里，这里只切 class */
      avatar.classList.add('is-on');
    }

    function whenDecoded(img) {
      return new Promise(function (res) {
        if (img.decode) { img.decode().then(res, res); return; }
        if (img.complete) { res(); return; }
        img.addEventListener('load', function () { res(); });
        img.addEventListener('error', function () { res(); });
      });
    }

    /* 球的地址从 #avatar 的计算样式里读，不另写一份 ——
       免得以后改 CSS 换了文件名，JS 这边还在等一张不存在的图。 */
    var sceneSrc = A.scene;
    try {
      var bg = window.getComputedStyle(avatar).backgroundImage || '';
      var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
      if (m && m[1]) sceneSrc = m[1];
    } catch (err) {}
    var scene = document.createElement('img');
    scene.src = sceneSrc;

    Promise.all(restLayers.concat([scene]).map(whenDecoded)).then(reveal);
    /* 兜底：某张图卡住不返回时最多等 8 秒。
       不能设太短 —— 4G 限速下全部图层实测要 4.1 秒，4 秒兜底会在慢网上重新放出半只猫。
       8 秒只在「真的坏了」时才会触发，正常网络不会走到。 */
    setTimeout(reveal, 8000);
    whenDecoded(lift).then(function () { liftReady = true; });

    /* ---------- 状态 ---------- */
    var st = {
      k: 1, hx: 0, hy: 0,          /* 缩放、趴着时画布左上角（视口坐标） */
      x: 0, y: 0, vx: 0, vy: 0,
      lift: 0, rot: 0,
      grab: false, pid: null, px: 0, py: 0, gx: 0, gy: 0,
      blink: 0, blinkT: 1.6,
      flick: -1, flickT: 3.6,
      sb: { l: 0, t: 0, w: 260, h: 900 },
      raf: 0, prev: 0, t: 0,
      idleT: 0, idleAt: 0
    };

    function measure() {
      var sr = sidebar.getBoundingClientRect();
      var ar = avatar.getBoundingClientRect();
      st.sb.l = sr.left; st.sb.t = sr.top; st.sb.w = sr.width; st.sb.h = sr.height;
      st.k = ar.width / VW;
      st.hx = ar.left;
      st.hy = ar.top;
      if (st.grab) place(); else { st.x = st.hx; st.y = st.hy; }
      render();
    }

    /* 抓取点：趴姿时按在猫身上哪里就抓哪里；拎起后指针拎着后颈，猫挂在指针下方 */
    function place() {
      var k = st.k, L = st.lift;
      var gx = lerp(st.gx, SCRUFF.x * k, L);
      var gy = lerp(st.gy, SCRUFF.y * k, L);
      st.x = st.px - gx;
      st.y = st.py - gy;
      clampPos();
    }

    function clampPos() {
      var k = st.k, L = st.lift;
      var x0 = lerp(BOX_REST.x0, BOX_LIFT.x0, L), x1 = lerp(BOX_REST.x1, BOX_LIFT.x1, L);
      var y0 = lerp(BOX_REST.y0, BOX_LIFT.y0, L), y1 = lerp(BOX_REST.y1, BOX_LIFT.y1, L);
      var loX = st.sb.l - x0 * k, hiX = st.sb.l + st.sb.w - x1 * k;
      var loY = st.sb.t - y0 * k, hiY = st.sb.t + st.sb.h - y1 * k;
      st.x = clamp(st.x, Math.min(loX, hiX), Math.max(loX, hiX));
      st.y = clamp(st.y, Math.min(loY, hiY), Math.max(loY, hiY));
    }

    function render() {
      var L = st.lift;
      cat.style.transform =
        'translate3d(' + st.x.toFixed(2) + 'px,' + st.y.toFixed(2) + 'px,0) scale(' + st.k.toFixed(5) + ')';
      rot.style.transform = 'rotate(' + st.rot.toFixed(2) + 'deg)';

      /* 姿态切换：两套贴图交叉淡化，中间留一点重叠，看起来像形变而不是闪一下 */
      var a = clamp((L - 0.12) / 0.4, 0, 1);
      rest.style.opacity = (1 - a).toFixed(3);
      lift.style.opacity = a.toFixed(3);
      /* 同一时刻只有一块抓取区接收指针 */
      hitRest.style.pointerEvents = a < 0.5 ? 'auto' : 'none';
      hitLift.style.pointerEvents = a < 0.5 ? 'none' : 'auto';

      /* 尾巴：趴姿时拍动。只会往上翘 —— 尾巴贴在地上，往下会穿进地面 */
      var flickOn = st.flick >= 0;
      var tau = st.flick;
      var tp = tailSpine(TAIL.base, TAIL.curl, function (t) {
        if (!flickOn) return 0;
        /* 弯曲从 t0 之后才开始：根部那截一直贴地，越往后弯得越多，尾巴成一条弧。
           尖再比根晚 lag 秒，所以是甩过去的。 */
        return flickCurve(tau - FLICK.lag * t) * ramp(t);
      }, TAIL.len);
      tailR.setAttribute('cx', TAIL.x.toFixed(1));
      tailR.setAttribute('cy', TAIL.y.toFixed(1));
      tailR.setAttribute('r', (TAIL.w / 2).toFixed(1));
      tailP.setAttribute('d', ribbon(tp));
      var tip = tp[tp.length - 1];
      tailC.setAttribute('cx', tip.x.toFixed(1));
      tailC.setAttribute('cy', tip.y.toFixed(1));
      tailC.setAttribute('r', (tip.w / 2).toFixed(1));

      /* 眼睑 */
      for (var key in eyes) {
        eyes[key].lid.style.height = (st.blink * LID_MAX).toFixed(1) + '%';
      }
    }

    function tick(ts) {
      st.raf = 0;
      if (!st.prev) st.prev = ts;
      var dt = clamp((ts - st.prev) / 1000, 0.001, 0.1);
      st.prev = ts;
      st.t += dt;

      var px = st.x, py = st.y;

      if (st.grab) {
        st.lift += (1 - st.lift) * (1 - Math.exp(-dt * 14));
        place();
      } else {
        /* 松手：弹回趴着的位置，切回趴姿 */
        var e = 1 - Math.exp(-dt * 11);
        st.x += (st.hx - st.x) * e;
        st.y += (st.hy - st.y) * e;
        st.lift += (0 - st.lift) * (1 - Math.exp(-dt * 9));
      }

      st.vx = (st.x - px) / dt;
      st.vy = (st.y - py) / dt;

      /* 被拎着的时候整只猫绕后颈摆 */
      var rotT = st.grab ? clamp(-st.vx * 0.012, -16, 16) : 0;
      st.rot += (rotT - st.rot) * (1 - Math.exp(-dt * 9));

      /* 眨眼 / 拍尾巴：只在趴着的时候 */
      if (st.lift < 0.25) {
        st.blinkT -= dt;
        if (st.blinkT <= 0) { st.blink = 1; st.blinkT = 2.4 + Math.random() * 2.8; }
        if (st.blink > 0) st.blink = Math.max(0, st.blink - dt * 7.5);

        st.flickT -= dt;
        if (st.flickT <= 0 && st.flick < 0) {
          st.flick = 0;
          st.flickT = 3.2 + Math.random() * 3.4;
        }
      } else {
        st.blink = Math.max(0, st.blink - dt * 10);
      }
      if (st.flick >= 0) {
        st.flick += dt;
        if (st.flick > FLICK.end) st.flick = -1;
      }

      render();

      var busy = st.grab || st.lift > 0.004 ||
                 Math.abs(st.x - st.hx) > 0.2 || Math.abs(st.y - st.hy) > 0.2 ||
                 st.blink > 0 || st.flick >= 0;
      /* 续帧要直接挂 rAF：走 kick() 会把 prev 清零，dt 恒等于 1ms，动画慢 16 倍 */
      if (busy) st.raf = requestAnimationFrame(tick);
      else { st.prev = 0; armIdle(); }
    }

    /* ---------- 空闲时的定时唤醒 ----------
       眨眼和拍尾巴的计时只在 tick 里递减，而 tick 靠 busy 续帧。
       猫一趴稳 busy 就是 false，循环停了，计时器也就永远不再走 —— 自锁。
       所以空闲时不彻底停，而是挂一个定时器，
       到「下一次眨眼 / 拍尾巴」的时刻把循环叫醒。 */
    function armIdle() {
      if (st.idleT) return;
      if (st.grab || st.lift >= 0.25) return;      /* 被拎着的时候不需要 */
      var d = Math.min(st.blinkT, st.flickT);
      if (d < 0.03) d = 0.03;
      st.idleT = setTimeout(function () {
        st.idleT = 0;
        /* 睡醒：按真实流逝的时间推进两个计时器（不能靠 tick 的 dt，那个被 clamp 在 0.1 秒内） */
        var now = performance.now();
        var el = st.idleAt ? (now - st.idleAt) / 1000 : d;
        st.idleAt = now;
        if (st.lift < 0.25) {
          st.blinkT -= el;
          st.flickT -= el;
          if (st.flickT <= 0 && st.flick < 0) {
            st.flick = 0;
            st.flickT = 3.2 + Math.random() * 3.4;
          }
          if (st.blinkT <= 0) { st.blink = 1; st.blinkT = 2.4 + Math.random() * 2.8; }
        }
        kick();
      }, d * 1000);
      st.idleAt = performance.now();
    }

    function disarmIdle() {
      if (st.idleT) { clearTimeout(st.idleT); st.idleT = 0; }
      st.idleAt = 0;
    }

    function kick() {
      disarmIdle();
      if (!st.raf) { st.prev = 0; st.raf = requestAnimationFrame(tick); }
    }

    /* ---------- 拖拽 ---------- */
    function down(e) {
      if (e.button !== undefined && e.button !== 0) return;
      /* 两道门槛：猫还没整体显示出来时不能抓（否则是抓一只看不见的猫）；
         拎姿图还没解码完也不能抓（否则交叉淡化到一张空白图，猫凭空消失） */
      if (!revealed || !liftReady) return;
      st.grab = true;
      st.pid = e.pointerId;
      st.px = e.clientX; st.py = e.clientY;
      st.gx = e.clientX - st.x;
      st.gy = e.clientY - st.y;
      cat.classList.add('is-grab');
      try { cat.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
      kick();
    }
    cat.addEventListener('pointerdown', down);

    cat.addEventListener('pointermove', function (e) {
      if (!st.grab || e.pointerId !== st.pid) return;
      st.px = e.clientX; st.py = e.clientY;
      place();
      kick();
    });

    function release(e) {
      if (!st.grab) return;
      if (e && e.pointerId !== undefined && e.pointerId !== st.pid) return;
      st.grab = false;
      st.pid = null;
      cat.classList.remove('is-grab');
      try { cat.releasePointerCapture(e.pointerId); } catch (err) {}
      kick();
    }
    cat.addEventListener('pointerup', release);
    cat.addEventListener('pointercancel', release);
    cat.addEventListener('lostpointercapture', release);
    cat.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* ---------- 跟随侧栏抽屉 ----------
       小屏（<850px）下侧栏不是 display 切换，而是 transform: translateX(-260px) → translateX(0)，
       过渡 0.4s。猫是 position:fixed 挂在 body 上，自己不参与侧栏的 transform，
       位置只能靠 measure() 量 #avatar 的实测矩形。

       原来只在 transitionend 量一次，于是过渡那 0.4s 里侧栏在动、猫钉在原地：
         · 展开：猫停在屏幕外（实测 x = -250），侧栏滑完了才「跳」出来
         · 收起：猫先停在原地（实测 x = 10）压在正文上（z-index 1020 > 侧栏 2），侧栏滑完才瞬移消失

       改成：过渡一开始（transitionrun / transitionstart）或抽屉属性一变（MutationObserver，
       兜住「没有过渡」的情况，比如过渡被关掉）就逐帧跟着量，
       直到侧栏矩形连续 4 帧不再变才停 —— 比只听 transitionend 多几帧余量，
       过渡被打断（transitioncancel）也不会漏。 */
    var followRaf = 0, followStill = 0, followKey = '';

    function follow() {
      followRaf = 0;
      var sr = sidebar.getBoundingClientRect();
      var key = sr.left.toFixed(2) + '|' + sr.top.toFixed(2) + '|' + sr.width.toFixed(2);
      measure();
      if (key === followKey) followStill++; else { followStill = 0; followKey = key; }
      if (followStill < 4) followRaf = requestAnimationFrame(follow);
    }

    function startFollow() {
      followStill = 0;
      followKey = '';
      /* 立刻量一次，不等下一帧：过渡刚开始时侧栏还没动，但属性一变（MutationObserver 是微任务，
         早于下一次渲染）就能把位置对齐到起点，避免第一帧出现「侧栏已动、猫没动」的错位 */
      measure();
      if (!followRaf) followRaf = requestAnimationFrame(follow);
    }

    window.addEventListener('resize', measure);
    sidebar.addEventListener('scroll', measure, { passive: true });
    /* transition 事件会从子元素冒泡上来（.profile-wrapper / .site-title 都有 transition:all .3s），
       只认 #sidebar 自己那一次，否则每次 hover 菜单都会白跑一轮跟随 */
    function onSideTransition(e) {
      if (e.target !== sidebar) return;
      startFollow();
    }
    sidebar.addEventListener('transitionrun', onSideTransition);
    sidebar.addEventListener('transitionstart', onSideTransition);
    sidebar.addEventListener('transitionend', onSideTransition);
    sidebar.addEventListener('transitioncancel', onSideTransition);
    /* 抽屉属性挂在 <body> 上（实测），属性一变就跟上，不依赖过渡事件 */
    if (window.MutationObserver) {
      new MutationObserver(startFollow).observe(document.body, {
        attributes: true,
        attributeFilter: ['sidebar-display']
      });
    }
    measure();
    kick();

    window.__sbCat = { st: st, measure: measure, render: render };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  return { init: init };
})();
