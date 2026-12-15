/* 주행 화면의 3D 지도 (three.js). app.js가 LNScene.attach(host, data)로 부른다. */
(function () {
  'use strict';
  var T = window.THREE;
  var COL = {
    bg: 0xEEF1F4, ground: 0xE7EBEF, road: 0xFFFFFF, route: 0x2F6BFF, passed: 0xAAB4C2,
    park: 0xD5E8D4, water: 0xCFE2F5, pin: 0xF04452, build: [0xDADFE5, 0xD1D7DE, 0xE1E5EA, 0xCBD2DA]
  };
  var GAP = 26;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = { ok: null, host: null, key: '', mode: 'drive', u: 0, target: 0, data: null, pins: [], t: 0, w: 0, h: 0, orbit: 0.6 };
  var renderer, scene, camera, world, car, faceSprite, pulse, curve, stopU = [], stopP = [], passedGeo, segs = 0;
  var camPos = null, camAim = null, pinsEl = null, raf = 0, last = 0;

  function rng(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  function init() {
    if (S.ok !== null) return S.ok;
    try {
      if (!T) throw new Error('no three');
      renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setClearColor(COL.bg);
      renderer.domElement.className = 'map-gl';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      scene = new T.Scene();
      scene.fog = new T.Fog(COL.bg, 55, 165);
      camera = new T.PerspectiveCamera(52, 1, 1, 600);
      scene.add(new T.HemisphereLight(0xffffff, 0xC9D1DB, 0.95));
      var sun = new T.DirectionalLight(0xffffff, 0.35); sun.position.set(-30, 60, 20); scene.add(sun);
      S.ok = true;
    } catch (e) { S.ok = false; }
    return S.ok;
  }

  function ribbon(pts, tans, width, y, from, to) {
    var a = from || 0, b = to == null ? pts.length - 1 : to, pos = [], idx = [], k = 0;
    for (var i = a; i <= b; i++) {
      var p = pts[i], t = tans[i], nx = -t.z, nz = t.x, w = width / 2;
      pos.push(p.x + nx * w, y, p.z + nz * w, p.x - nx * w, y, p.z - nz * w);
      if (i < b) { idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); k += 2; }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    return g;
  }
  function flat(color) { return new T.MeshBasicMaterial({ color: color, side: T.DoubleSide }); }

  function clearWorld() {
    if (!world) return;
    world.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    });
    scene.remove(world); world = null;
  }

  function build(data) {
    clearWorld();
    world = new T.Group(); scene.add(world);
    var n = data.stops.length, rand = rng(data.key), i;
    var pts = [new T.Vector3(0, 0, 10)];
    for (i = 0; i < n; i++) pts.push(new T.Vector3(Math.sin(i * 1.7 + 0.6) * 7.5, 0, -(i + 1) * GAP));
    pts.push(new T.Vector3(0, 0, -(n + 1) * GAP));
    curve = new T.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    segs = 36 * (n + 1);
    var sp = curve.getSpacedPoints(segs), tn = [];
    for (i = 0; i <= segs; i++) tn.push(curve.getTangentAt(i / segs));

    stopU = []; stopP = [];
    for (i = 1; i < pts.length; i++) {
      var best = 0, bd = 1e9;
      for (var j = 0; j <= segs; j++) { var d = sp[j].distanceToSquared(pts[i]); if (d < bd) { bd = d; best = j; } }
      stopU.push(best / segs); stopP.push(sp[best].clone());
    }

    var ground = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshBasicMaterial({ color: COL.ground }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.05, -(n + 1) * GAP / 2); world.add(ground);

    /* 곁길 */
    var streets = [];
    for (i = 0; i < n + 2; i++) {
      var c = sp[Math.min(segs, Math.round((i + 0.5 + (rand() - 0.5) * 0.3) / (n + 1) * segs))];
      var ang = (rand() - 0.5) * 0.5, dx = Math.cos(ang), dz = Math.sin(ang);
      var a = new T.Vector3(c.x - dx * 120, 0, c.z - dz * 120), b = new T.Vector3(c.x + dx * 120, 0, c.z + dz * 120);
      var dir = new T.Vector3(dx, 0, dz);
      world.add(new T.Mesh(ribbon([a, b], [dir, dir], 3.2, 0), flat(COL.road)));
      streets.push({ x: c.x, z: c.z, dx: dx, dz: dz });
    }
    for (i = 0; i < 2; i++) {
      var off = (i ? 1 : -1) * (24 + rand() * 10);
      var a2 = new T.Vector3(off, 0, 30), b2 = new T.Vector3(off + (rand() - 0.5) * 20, 0, -(n + 2) * GAP);
      var d2 = b2.clone().sub(a2).normalize();
      world.add(new T.Mesh(ribbon([a2, b2], [d2, d2], 3.2, 0), flat(COL.road)));
      streets.push({ x: a2.x, z: a2.z, dx: d2.x, dz: d2.z });
    }

    world.add(new T.Mesh(ribbon(sp, tn, 6.4, 0.02), flat(COL.road)));
    world.add(new T.Mesh(ribbon(sp, tn, 2.6, 0.05), flat(COL.route)));
    passedGeo = ribbon(sp, tn, 2.6, 0.08);
    passedGeo.setDrawRange(0, 0);
    world.add(new T.Mesh(passedGeo, flat(COL.passed)));

    /* 공원, 물 */
    for (i = 0; i < n; i++) {
      var pc = sp[Math.round(rand() * segs)], side = rand() < 0.5 ? -1 : 1, r = 6 + rand() * 7;
      var park = new T.Mesh(new T.CircleGeometry(r, 28), flat(i % 4 === 3 ? COL.water : COL.park));
      park.rotation.x = -Math.PI / 2; park.position.set(pc.x + side * (r + 9 + rand() * 14), -0.02, pc.z + (rand() - 0.5) * 10);
      world.add(park);
    }

    /* 건물 */
    var boxG = new T.BoxGeometry(1, 1, 1); boxG.translate(0, 0.5, 0);
    var count = 34 * (n + 1), inst = new T.InstancedMesh(boxG, new T.MeshLambertMaterial({ color: 0xffffff }), count);
    var m4 = new T.Matrix4(), q = new T.Quaternion(), sc = new T.Vector3(), ps = new T.Vector3(), up = new T.Vector3(0, 1, 0), col = new T.Color(), used = 0;
    for (i = 0; i < count * 3 && used < count; i++) {
      var k = Math.floor(rand() * (segs + 1)), base = sp[k], sd = rand() < 0.5 ? -1 : 1;
      var dist = 7.5 + Math.pow(rand(), 1.6) * 55, w = 3 + rand() * 5, dp = 3 + rand() * 5, hh = 1.2 + Math.pow(rand(), 2.2) * 9;
      var x = base.x + (-tn[k].z) * sd * dist, z = base.z + tn[k].x * sd * dist, okk = true, half = Math.max(w, dp) * 0.75;
      for (var s2 = 0; s2 < streets.length && okk; s2++) {
        var st = streets[s2], cross = Math.abs((x - st.x) * st.dz - (z - st.z) * st.dx);
        if (cross < 1.8 + half) okk = false;
      }
      for (var j2 = Math.max(0, k - 30); j2 <= Math.min(segs, k + 30) && okk; j2 += 3) {
        if (Math.abs(sp[j2].x - x) < 4.2 + half && Math.abs(sp[j2].z - z) < 4.2 + half) okk = false;
      }
      if (!okk) continue;
      ps.set(x, 0, z); q.setFromAxisAngle(up, Math.atan2(tn[k].x, tn[k].z)); sc.set(w, hh, dp);
      m4.compose(ps, q, sc); inst.setMatrixAt(used, m4);
      inst.setColorAt(used, col.setHex(COL.build[Math.floor(rand() * COL.build.length)]));
      used++;
    }
    inst.count = used; inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    world.add(inst);

    /* 정류장 표시 */
    S.marks = [];
    var discG = new T.CircleGeometry(1.5, 32), ringG = new T.RingGeometry(1.5, 2.05, 32);
    for (i = 0; i < n; i++) {
      var g = new T.Group(), disc = new T.Mesh(discG, flat(0xffffff)), ring = new T.Mesh(ringG, flat(COL.route));
      disc.rotation.x = ring.rotation.x = -Math.PI / 2;
      g.add(disc); g.add(ring); g.position.copy(stopP[i]); g.position.y = 0.11;
      world.add(g); S.marks.push({ g: g, disc: disc, ring: ring });
    }
    pulse = new T.Mesh(new T.RingGeometry(2.2, 2.5, 40), new T.MeshBasicMaterial({ color: COL.route, transparent: true, opacity: 0.5, side: T.DoubleSide }));
    pulse.rotation.x = -Math.PI / 2; pulse.position.y = 0.1; world.add(pulse);

    /* 도착 핀 */
    var end = stopP[n], pin = new T.Group();
    var head = new T.Mesh(new T.SphereGeometry(1.7, 24, 16), new T.MeshLambertMaterial({ color: COL.pin }));
    head.position.y = 5.2;
    var tip = new T.Mesh(new T.ConeGeometry(1.25, 3.4, 24), new T.MeshLambertMaterial({ color: COL.pin }));
    tip.rotation.x = Math.PI; tip.position.y = 2.4;
    var dot = new T.Mesh(new T.SphereGeometry(0.62, 16, 12), new T.MeshBasicMaterial({ color: 0xffffff }));
    dot.position.set(0, 5.2, 1.35);
    var sh = new T.Mesh(new T.CircleGeometry(1.6, 24), new T.MeshBasicMaterial({ color: 0x9AA5B4, transparent: true, opacity: 0.45 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.1;
    pin.add(head); pin.add(tip); pin.add(dot); pin.add(sh); pin.position.set(end.x, 0, end.z); world.add(pin);
    S.endPin = pin;

    /* 내 위치 */
    car = new T.Group();
    var base2 = new T.Mesh(new T.CircleGeometry(2.3, 36), flat(0xffffff)); base2.rotation.x = -Math.PI / 2; base2.position.y = 0.14;
    var edge = new T.Mesh(new T.RingGeometry(2.3, 2.55, 36), flat(0xD5DBE3)); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.15;
    var shp = new T.Shape(); shp.moveTo(0, 1.45); shp.lineTo(1.15, -1.2); shp.lineTo(0, -0.6); shp.lineTo(-1.15, -1.2); shp.closePath();
    var arrow = new T.Mesh(new T.ExtrudeGeometry(shp, { depth: 0.35, bevelEnabled: false }), new T.MeshLambertMaterial({ color: COL.route }));
    arrow.rotation.x = -Math.PI / 2; arrow.position.y = 0.18;
    car.add(base2); car.add(edge); car.add(arrow); world.add(car);
    faceSprite = null;
    if (data.face) loadFace(data.face);
    camPos = null;
  }

  function loadFace(src) {
    var key = S.key, img = new Image();
    img.onload = function () {
      if (key !== S.key || !car) return;
      var c = document.createElement('canvas'); c.width = c.height = 160;
      var x = c.getContext('2d');
      x.beginPath(); x.arc(80, 80, 78, 0, 6.2832); x.fillStyle = '#fff'; x.fill();
      x.save(); x.beginPath(); x.arc(80, 80, 70, 0, 6.2832); x.clip(); x.drawImage(img, 10, 10, 140, 140); x.restore();
      var tex = new T.CanvasTexture(c);
      faceSprite = new T.Sprite(new T.SpriteMaterial({ map: tex, fog: false }));
      faceSprite.scale.set(4.6, 4.6, 1); faceSprite.position.y = 4.4;
      car.add(faceSprite);
    };
    img.src = src;
  }

  function applyStates() {
    var d = S.data, n = d.stops.length, passed = 0;
    for (var i = 0; i < n; i++) {
      var st = d.stops[i].state, mk = S.marks[i], over = st === 'done' || st === 'skip';
      if (over) passed = i + 1;
      mk.ring.material.color.setHex(over ? COL.passed : COL.route);
      mk.disc.material.color.setHex(st === 'now' ? COL.route : 0xffffff);
    }
    S.passed = passed;
    S.target = passed >= n ? 1 : passed === 0 ? 0 : stopU[passed - 1];
    if (passed === 0) S.target = Math.max(0, stopU[0] - 0.55 / (n + 1));
    var nowI = -1;
    for (i = 0; i < n; i++) if (d.stops[i].state === 'now') nowI = i;
    pulse.visible = nowI >= 0;
    if (nowI >= 0) { pulse.position.x = stopP[nowI].x; pulse.position.z = stopP[nowI].z; }
  }

  function buildPins() {
    if (!S.host) return;
    pinsEl = document.createElement('div'); pinsEl.className = 'pins';
    S.pins = [];
    var d = S.data, ahead = 0;
    d.stops.forEach(function (s, i) {
      var up = s.state === 'now' || s.state === 'locked'; if (up) ahead++;
      var el = document.createElement('div');
      el.className = 'pin pin-' + s.state;
      el.innerHTML = '<b>' + s.time + '</b><span>' + s.name + '</span>';
      pinsEl.appendChild(el); S.pins.push({ el: el, p: stopP[i], y: 2.2, show: up && ahead <= 2 });
    });
    var e = document.createElement('div'); e.className = 'pin pin-end'; e.innerHTML = '<b>' + d.end + '</b>';
    pinsEl.appendChild(e); S.pins.push({ el: e, p: stopP[d.stops.length], y: 8.2, show: true });
    S.host.appendChild(pinsEl);
    S.pins.forEach(function (p) { p.hw = p.el.offsetWidth / 2 + 8; });
  }

  var v = T ? new T.Vector3() : null, P = T ? new T.Vector3() : null, TG = T ? new T.Vector3() : null, want = T ? new T.Vector3() : null, aim = T ? new T.Vector3() : null;
  function place(dt) {
    var uu = Math.max(0, Math.min(1, S.u));
    curve.getPointAt(uu, P); curve.getTangentAt(uu, TG);
    car.position.set(P.x, 0, P.z);
    car.rotation.y = Math.atan2(-TG.x, -TG.z);
    if (passedGeo) passedGeo.setDrawRange(0, Math.round(uu * segs) * 6);
    if (S.mode === 'overview') {
      var n = S.data.stops.length, len = (n + 1) * GAP, rad = Math.max(70, len * 0.62);
      S.orbit += dt * 0.07;
      want.set(Math.sin(S.orbit) * rad * 0.75, rad * 0.62, -len / 2 + Math.cos(S.orbit) * rad * 0.75);
      aim.set(0, 0, -len / 2);
      scene.fog.near = rad * 0.9; scene.fog.far = rad * 3;
    } else {
      var narrow = S.w / Math.max(1, S.h) < 0.9;
      want.set(P.x - TG.x * (narrow ? 21 : 18), narrow ? 15 : 12, P.z - TG.z * (narrow ? 21 : 18));
      aim.set(P.x + TG.x * 15, 0, P.z + TG.z * 15);
      scene.fog.near = 55; scene.fog.far = 165;
    }
    if (!camPos) { camPos = want.clone(); camAim = aim.clone(); }
    else { var k = Math.min(1, dt * (S.mode === 'overview' ? 1.5 : 3.2)); camPos.lerp(want, k); camAim.lerp(aim, k); }
    camera.position.copy(camPos); camera.lookAt(camAim);
    if (pulse.visible) { var s = 1 + ((S.t * 0.7) % 1) * 0.9; pulse.scale.set(s, s, 1); pulse.material.opacity = 0.55 * (1 - ((S.t * 0.7) % 1)); }
  }

  function placePins() {
    if (!pinsEl) return;
    camera.updateMatrixWorld();
    for (var i = 0; i < S.pins.length; i++) {
      var p = S.pins[i], el = p.el;
      if (!p.show || S.mode === 'overview') { el.style.display = 'none'; continue; }
      v.set(p.p.x, p.y, p.p.z);
      var dist = v.distanceTo(camera.position);
      v.project(camera);
      var x = (v.x * 0.5 + 0.5) * S.w, y = (-v.y * 0.5 + 0.5) * S.h;
      if (v.z > 1 || dist > 135 || y < S.top || y > S.h + 20 || x < p.hw || x > S.w - p.hw) { el.style.display = 'none'; continue; }
      el.style.display = '';
      el.style.opacity = Math.max(0, Math.min(1, 1.5 - dist / 95)).toFixed(2);
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)';
      el.style.zIndex = String(1000 - Math.round(dist));
    }
  }

  function size() {
    if (!S.host) return false;
    var w = S.host.clientWidth, h = S.host.clientHeight;
    if (!w || !h) return false;
    if (w !== S.w || h !== S.h) {
      S.w = w; S.h = h; renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.fov = w / h < 0.9 ? 58 : 50; camera.updateProjectionMatrix();
    }
    return true;
  }

  function frame(ts) {
    raf = requestAnimationFrame(frame);
    if (!S.host || !S.host.isConnected || document.hidden || !world) return;
    var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; S.t += dt;
    if (!size()) return;
    var d = S.target - S.u;
    if (reduce || Math.abs(d) < 0.0004) S.u = S.target; else S.u += d * Math.min(1, dt * 2.4);
    place(reduce ? 1 : dt);
    renderer.render(scene, camera);
    placePins();
  }

  window.LNScene = {
    /* data: { key, face, end, stops: [{ time, name, state }] } */
    attach: function (host, data, opt) {
      if (!init()) return false;
      opt = opt || {};
      S.host = host; S.data = data; S.mode = opt.mode || 'drive'; S.top = opt.top || 0;
      var key = data.key + ':' + data.stops.length;
      if (key !== S.key) { S.key = key; build(data); S.u = -1; }
      host.appendChild(renderer.domElement);
      applyStates();
      if (S.u < 0 || opt.jump) S.u = S.target;
      buildPins();
      S.w = S.h = 0;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      return true;
    },
    reset: function () { S.u = -1; S.key = ''; }
  };
})();
