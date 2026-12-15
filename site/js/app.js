/* Life Navigation — 화면과 동작. 자료는 data.js, 아이콘은 icons.js에 있다. */
(function () {
  'use strict';

  /* ───────── 문구 ───────── */
  var UI = {
    dest: ['목적지', 'Destination'],
    startWithin: ['안에 시작', 'left to start'],
    startMission: ['미션 시작', 'Start mission'],
    skip: ['건너뛰기', 'Skip'],
    nextUp: ['다음 미션', 'Next mission'],
    pickNext: ['다음 루틴 고르기', 'Pick the next routine'],
    arrivedTitle: ['오늘 목적지에 도착했습니다', "You reached today's destination"],
    arrivedSub: ['미션을 모두 지났습니다', 'Every mission is behind you'],
    tabDrive: ['주행', 'Drive'], tabRoutines: ['루틴', 'Routines'], tabRank: ['랭킹', 'Ranking'], tabMe: ['내 정보', 'Me'],
    arrive: ['도착', 'Arrive'], start: ['출발', 'Start'],
    langTo: ['EN', '한국어'], langLabel: ['Switch to English', '한국어로 바꾸기'],
    soundOn: ['소리 끄기', 'Turn sound off'], soundOff: ['소리 켜기', 'Turn sound on'],
    demo: ['시연 도구', 'Demo tools'],
    skipped: ['건너뜀', 'Skipped'],

    routinesTitle: ['루틴 고르기', 'Choose a routine'],
    routinesLede: ['닮고 싶은 사람의 하루나, 이루고 싶은 목표에 맞춘 하루를 고르세요.', 'Pick the day of someone you admire, or a day built around a goal.'],
    byPerson: ['사람', 'People'], byTheme: ['목표', 'Goals'],
    dayPlan: ['하루 일정', 'The day'],
    startThis: ['이 루틴으로 출발', 'Start with this routine'],
    personNote: ['공개된 인터뷰와 글에 나온 습관을 바탕으로 다시 짠 예시 일정입니다. 실제 하루와 다를 수 있습니다.', 'An example schedule rebuilt from habits described in public interviews and writing. The real day may differ.'],
    photo: ['사진', 'Photo'],
    fDays: ['예상 기간', 'Expected time'], fCount: ['하루 미션', 'Missions a day'], fXp: ['하루 XP', 'XP a day'],
    days: ['{n}일', '{n} days'], countN: ['{n}개', '{n}'],

    rankTitle: ['골드 리그', 'Gold league'],
    rankLede: ['미션을 끝낼 때마다 점수가 오릅니다. 같은 리그 여덟 명의 이번 주 순위입니다.', 'Every finished mission adds points. This is the weekly table for the eight people in your league.'],
    rankPos: ['{n}위', 'No. {n}'], rankOf: ['8명 중', 'of 8'],
    rankGap: ['{n}점을 더 얻으면 한 계단 올라갑니다', '{n} more points moves you up one place'],
    rankTop: ['오늘 루트를 끝까지 달려 1위에 올랐습니다', "You finished today's route and took first place"],
    streakN: ['{n}일 연속', '{n}-day streak'], me: ['나', 'You'],

    meTitle: ['내 정보', 'Me'], doer: ['실행하는 사람', 'Someone who does'],
    stStreak: ['연속 실행일', 'Day streak'], stDone: ['끝낸 미션', 'Missions done'], stArrive: ['목적지 도착률', 'Arrival rate'], stRank: ['리그 순위', 'League place'],
    badges: ['배지', 'Badges'], badgesN: ['{a}개 받음, 전체 {b}개', '{a} of {b} earned'],
    more: ['더 보기', 'More'],
    replay: ['처음 안내 다시 보기', 'Replay the introduction'],
    credits: ['사진 출처', 'Photo credits'],
    getApk: ['안드로이드 앱 내려받기', 'Download the Android app'],
    source: ['GitHub에서 소스 보기', 'View source on GitHub'],

    obTitle: ['목적지 설정', 'Set a destination'],
    obQ1: ['어떤 하루를 살고 싶나요', 'What kind of day do you want'],
    obQ2: ['루틴을 고르세요', 'Choose a routine'],
    obQ3: ['몇 시에 일어나나요', 'When do you wake up'],
    obQ3b: ['오늘 컨디션은 어떤가요', 'How do you feel today'],
    obQ4: ['이 목적지로 안내할까요', 'Navigate to this destination?'],
    wakeHelp: ['이 시각에 맞춰 오늘 미션 시각을 다시 계산합니다.', "Today's mission times are recalculated from this time."],
    condLow: ['좋지 않음', 'Low'], condLowD: ['꼭 필요한 미션만 남깁니다', 'Keeps only the essential missions'],
    condMid: ['보통', 'Normal'], condMidD: ['기본 루트로 갑니다', 'Takes the standard route'],
    condHigh: ['아주 좋음', 'Great'], condHighD: ['마지막에 돌아보기 미션을 더합니다', 'Adds a review mission at the end'],
    next: ['다음', 'Next'], beginNav: ['안내 시작', 'Start navigation'], close: ['닫기', 'Close'], back: ['뒤로', 'Back'],
    sumRoutine: ['루틴', 'Routine'], sumWake: ['기상', 'Wake'], sumCount: ['오늘 미션', "Today's missions"], sumEta: ['도착 예정', 'Expected arrival'],
    etaDate: ['{d} ({n}일 뒤)', '{d} (in {n} days)'],

    splashLine: ['목적지를 정하면 오늘 할 일을 길 안내처럼 하나씩 알려 줍니다.', 'Set a destination and today is guided one task at a time, like turn-by-turn directions.'],
    splashStart: ['목적지 정하기', 'Set a destination'], splashLook: ['바로 둘러보기', 'Look around first'],
    splashDist: ['목적지까지', 'To destination'],

    mNow: ['진행 중', 'In progress'], mLeft: ['남은 시간', 'Time left'],
    mDone: ['완료', 'Done'], mSkip: ['건너뛰기', 'Skip'],
    mOver: ['시간이 다 됐습니다. 마쳤다면 완료를 누르세요.', 'Time is up. Tap Done if you finished.'],

    lockTitle: ['시작 시간을 놓쳤습니다', 'You missed the start time'],
    lockBody: ['{n}초 동안 화면이 잠깁니다. 잠금이 풀리면 바로 시작하세요.', 'The screen is locked for {n} seconds. Start as soon as it unlocks.'],
    tMissed: ['미션을 놓쳤습니다. 연속 기록이 끊길 수 있습니다.', 'Mission missed. Your streak is at risk.'],
    tSoon: ['시작 10초 전입니다', 'Ten seconds to start'],
    tDone: ['완료 +{n} XP', 'Done +{n} XP'],
    tSkipped: ['건너뛰었습니다', 'Skipped'],
    tStarted: ['{n} 루틴으로 출발합니다', 'Starting the {n} routine'],
    tReady: ['오늘의 루트를 만들었습니다', "Today's route is ready"],
    tLevel: ['레벨 {n}이 되었습니다', 'You reached level {n}'],
    tSoundOn: ['소리를 켰습니다', 'Sound on'], tSoundOff: ['소리를 껐습니다', 'Sound off'],

    arTitle: ['목적지 도착', 'Destination reached'],
    arBody: ['오늘의 루트를 끝까지 달렸습니다.', "You drove today's route to the end."],
    arMissions: ['지난 미션', 'Missions passed'], arXp: ['얻은 XP', 'XP earned'], arRank: ['리그 순위', 'League place'],
    arBonus: ['완주 보너스 +100 XP가 들어 있습니다.', 'Includes a +100 XP bonus for finishing.'],
    arRankBtn: ['랭킹 보기', 'See the ranking'], arNextBtn: ['다른 루틴 고르기', 'Choose another routine'],

    dmTitle: ['시연 도구', 'Demo tools'],
    dmLede: ['발표할 때 기다리지 않고 장면을 바로 보여 줍니다.', 'Jump straight to a scene when presenting.'],
    dmSoon: ['시작 10초 전으로 가기', 'Jump to 10 seconds before start'], dmSoonD: ['경고, 카운트다운, 화면 잠금까지 이어집니다', 'Leads into the warning, countdown and lock'],
    dmEnd: ['오늘 루트 한 번에 끝내기', "Finish today's route at once"], dmEndD: ['도착 화면과 랭킹 1위를 보여 줍니다', 'Shows the arrival screen and first place'],
    dmSplash: ['첫 화면 다시 보기', 'Show the first screen again'], dmSplashD: ['처음 상태로 되돌립니다', 'Resets to the initial state'],

    crTitle: ['사진 출처', 'Photo credits'],
    crLede: ['인물 사진은 모두 위키미디어 공용에서 가져와 잘라 썼습니다.', 'All portraits come from Wikimedia Commons and were cropped.'],

    inKicker: ['Life Navigation 시안', 'Life Navigation prototype'],
    inTitle: ['계획을 세워 주는 앱이 아닙니다. 지금 할 일 앞까지 데려다줍니다.', 'It does not plan your day. It takes you to the next thing to do.'],
    inBody: ['되고 싶은 모습을 목적지로 정하면, 오늘 할 일을 내비게이션처럼 하나씩 안내합니다. 시작 시간이 다가오면 경고하고, 놓치면 화면을 잠급니다.', 'Set who you want to become as the destination, and today is guided one task at a time like a navigation app. It warns you as the start time nears and locks the screen if you miss it.'],
    inHow: ['써 보는 순서', 'How to try it'],
    inS1: ['오른쪽 화면에서 ‘목적지 정하기’를 누릅니다.', 'Tap “Set a destination” on the screen to the right.'],
    inS2: ['루틴을 고르고 ‘미션 시작’으로 하나씩 끝냅니다.', 'Choose a routine, then finish missions one by one with “Start mission”.'],
    inS3: ['오른쪽 위 시연 도구에서 임박 경고와 도착 화면을 바로 볼 수 있습니다.', 'Use the demo tools at the top right to jump to the warning and arrival screens.'],
    inPhone: ['휴대폰에서 이 주소를 열면 화면 전체로 실행됩니다.', 'Open this address on a phone and it runs full screen.'],
    inApkSub: ['APK 파일, 1.4MB', 'APK file, 1.4 MB'],
    inFoot: ['2조 프로토타입. 인물 일정은 공개 자료를 바탕으로 다시 짠 예시입니다.', 'Team 2 prototype. People’s schedules are examples rebuilt from public material.']
  };

  var REPO = 'https://github.com/jbh99/life-navigation';
  var APK = 'download/LifeNavigation.apk';

  /* ───────── 상태 ───────── */
  var S = {
    lang: 'ko', sound: false, screen: 'drive', route: null,
    wait: 179, locked: false, stepping: false, booted: false,
    xp: 1240, xpMax: 1500, level: 7, done: 147, streak: 14,
    ov: null, sheet: null
  };
  try { var saved = localStorage.getItem('ln-lang'); if (saved === 'en' || saved === 'ko') S.lang = saved; } catch (e) {}

  var inApp = /LifeNavApp/.test(navigator.userAgent);
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───────── 도우미 ───────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function t(k, vars) {
    var s = typeof k === 'string' ? (UI[k] ? UI[k][S.lang === 'en' ? 1 : 0] : k) : (k[S.lang] || k.ko);
    if (vars) for (var v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  }
  function toMin(hm) { var a = hm.split(':'); return (+a[0]) * 60 + (+a[1]); }
  function fmtMin(n) { n = ((n % 1440) + 1440) % 1440; return pad(Math.floor(n / 60)) + ':' + pad(n % 60); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock(sec) { sec = Math.max(0, sec); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); }
  function num(n) { return n.toLocaleString('en-US'); }
  function dateAfter(days) {
    var d = new Date(Date.now() + days * 86400000);
    return S.lang === 'en'
      ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  /* ───────── 루트 만들기 ───────── */
  function buildRoute(id, opt) {
    opt = opt || {};
    var def = ROUTES[id];
    var shift = opt.wake ? toMin(opt.wake) - toMin(def.wake) : 0;
    var src = def.missions.filter(function (x) { return opt.cond === 'low' ? x.core : true; });
    var ms = src.map(function (x) {
      return { icon: x.icon, xp: x.xp, dur: x.dur, name: x.name, hint: x.hint, time: fmtMin(toMin(x.time) + shift), state: 'locked' };
    });
    if (opt.cond === 'high') {
      var b = BONUS_MISSION, last = ms[ms.length - 1];
      ms.push({ icon: b.icon, xp: b.xp, dur: b.dur, name: b.name, hint: b.hint, time: fmtMin(toMin(last.time) + 30), state: 'locked' });
    }
    var done = opt.done || 0;
    ms.forEach(function (x, i) { x.state = i < done ? 'done' : i === done ? 'now' : 'locked'; });
    return { id: id, def: def, missions: ms, earned: 0, wake: opt.wake || def.wake, cond: opt.cond || 'normal' };
  }
  function nowMission() { return S.route.missions.filter(function (x) { return x.state === 'now'; })[0] || null; }
  function passedCount() { return S.route.missions.filter(function (x) { return x.state === 'done' || x.state === 'skip'; }).length; }
  function sortedRank() { return RANK.slice().sort(function (a, b) { return b.score - a.score; }); }
  function myRank() { var s = sortedRank(); for (var i = 0; i < s.length; i++) if (s[i].me) return i + 1; return s.length; }
  function meRow() { return RANK.filter(function (r) { return r.me; })[0]; }

  S.route = buildRoute('english', { done: 3 });

  /* ───────── 화면: 주행 ───────── */
  function tools() {
    return '<div class="tools">'
      + '<button class="tool tool-text" data-act="lang" aria-label="' + t('langLabel') + '">' + t('langTo') + '</button>'
      + '<button class="tool" data-act="sound" aria-label="' + t(S.sound ? 'soundOn' : 'soundOff') + '" aria-pressed="' + S.sound + '">' + ic(S.sound ? 'soundOn' : 'soundOff', 20) + '</button>'
      + '<button class="tool" data-act="sheet" data-arg="demo" aria-label="' + t('demo') + '">' + ic('sliders', 20) + '</button>'
      + '</div>';
  }

  function viewDrive() {
    var r = S.route, live = nowMission(), n = r.missions.length, d = passedCount();
    /* 미션 사이 카운트다운 동안에는 다음 미션을 미리 보여 준다 */
    var now = live || (S.stepping ? r.missions.filter(function (q) { return q.state === 'locked'; })[0] : null);
    var sign = now
      ? '<div class="g-arrow">' + ic('arrowUp', 46) + '</div>'
        + '<div class="g-body">'
        + (live ? '<p class="g-when"><b id="waitT">' + clock(S.wait) + '</b><span>' + t('startWithin') + '</span></p>' : '<p class="g-k">' + t('nextUp') + '</p>')
        + '<p class="g-name">' + t(now.name) + '</p>'
        + '<p class="g-meta"><span>' + now.time + '</span><span>+' + now.xp + ' XP</span></p>'
        + '</div>'
      : '<div class="g-arrow">' + ic('flag', 42) + '</div>'
        + '<div class="g-body"><p class="g-name">' + t('arrivedTitle') + '</p><p class="g-meta"><span>' + t('arrivedSub') + '</span></p></div>';
    var cta = now
      ? '<button class="btn btn-go" data-act="startMission"' + (live ? '' : ' disabled') + '>' + t('startMission') + '</button>'
        + '<button class="btn btn-quiet" data-act="skip"' + (live ? '' : ' disabled') + '>' + t('skip') + '</button>'
      : '<button class="btn btn-go" data-act="tab" data-arg="routines">' + t('pickNext') + '</button>';
    return '<section class="drive">'
      + '<header class="bar"><div class="bar-dest"><span class="bar-k">' + t('dest') + '</span><strong>' + t(r.def.goal) + '</strong></div>' + tools() + '</header>'
      + '<div class="gantry"><div class="sign sign-main"><span class="exit-tab">D-' + r.def.days + '</span>' + sign + '</div></div>'
      + '<div class="map" id="map" tabindex="0" aria-label="' + t(r.def.name) + '"></div>'
      + '<div class="cta">' + cta + '<span class="cta-count" aria-label="' + d + ' / ' + n + '"><b>' + d + '</b>/' + n + '</span></div>'
      + '</section>';
  }

  /* 지도: 아래에서 위로 올라가는 도로와 미션 표지 */
  var geo = null, markFrac = 0, markAnim = 0;
  function drawMap() {
    var host = $('#map'); if (!host) return;
    var r = S.route, ms = r.missions, n = ms.length;
    var W = host.clientWidth || 340, H0 = host.clientHeight || 380;
    var step = Math.max(56, (H0 - 70) / (n + 0.9));
    var H = Math.max(H0, Math.round(step * (n + 0.9) + 70));
    var cx = Math.round(W * 0.15) + 10, amp = Math.min(15, W * 0.04), y0 = H - 24;
    var pts = [{ x: cx, y: y0 }];
    for (var i = 0; i < n; i++) pts.push({ x: cx + (i % 2 ? amp : -amp), y: y0 - (i + 0.9) * step });
    pts.push({ x: cx, y: y0 - (n + 0.9) * step });
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      d += ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y;
    }
    var left = cx + amp + 30, plateW = W - left - 14;
    var streets = '';
    for (i = 0; i < pts.length - 1; i += 2) {
      var sy = Math.round((pts[i].y + pts[i + 1].y) / 2);
      streets += '<path d="M0 ' + (sy + 6) + ' L' + W + ' ' + (sy - 8) + '"/>';
    }
    streets += '<path d="M' + Math.round(W * 0.62) + ' 0 L' + Math.round(W * 0.7) + ' ' + H + '"/>';
    var dots = '', posts = '';
    ms.forEach(function (x, k) {
      var p = pts[k + 1];
      posts += '<path d="M' + p.x + ' ' + p.y + ' H' + left + '"/>';
      dots += '<circle class="dot dot-' + x.state + '" cx="' + p.x + '" cy="' + p.y + '" r="7"/>';
    });
    var end = pts[pts.length - 1];
    var face = r.def.person ? PEOPLE[r.def.person].face : null;
    var marker = face
      ? '<clipPath id="mkClip"><circle r="14"/></clipPath><circle r="17" class="mk-ring"/><image href="' + face + '" x="-14" y="-14" width="28" height="28" clip-path="url(#mkClip)" preserveAspectRatio="xMidYMid slice"/>'
      : '<circle r="15" class="mk-ring"/><circle r="12" class="mk-body"/><path id="mkArrow" class="mk-arrow" d="M0 -7 L5.6 6 L0 2.9 L-5.6 6z"/>';
    var plates = ms.map(function (x, k) {
      var p = pts[k + 1];
      var st = x.state === 'done' ? ic('check', 16) : x.state === 'skip' ? '<span class="stop-skip">' + t('skipped') + '</span>' : x.state === 'locked' ? ic('lock', 14) : '';
      return '<div class="stop stop-' + x.state + '" style="top:' + p.y + 'px;left:' + left + 'px;width:' + plateW + 'px">'
        + '<span class="stop-t">' + x.time + '</span>'
        + '<span class="stop-n">' + ic(x.icon, 16) + '<span>' + t(x.name) + '</span></span>'
        + '<span class="stop-s">' + st + '</span></div>';
    }).join('');
    var last = ms[ms.length - 1];
    host.innerHTML = '<div class="map-in" style="height:' + H + 'px">'
      + '<svg class="map-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">'
      + '<g class="streets">' + streets + '</g>'
      + '<g class="posts">' + posts + '<path d="M' + end.x + ' ' + end.y + ' H' + left + '"/></g>'
      + '<path id="road" class="road" d="' + d + '"/>'
      + '<path id="roadDone" class="road-done" d="' + d + '"/>'
      + '<path class="road-line" d="' + d + '"/>'
      + dots
      + '<circle class="dot dot-end" cx="' + end.x + '" cy="' + end.y + '" r="8"/>'
      + '<g id="marker">' + marker + '</g>'
      + '</svg>'
      + plates
      + '<div class="stop stop-end" style="top:' + end.y + 'px;left:' + left + 'px">' + ic('flag', 16) + '<span>' + t('arrive') + ' ' + last.time + '</span></div>'
      + '<div class="stop-start" style="top:' + (y0 + 2) + 'px;left:' + left + 'px">' + t('start') + ' ' + r.wake + '</div>'
      + '</div>';

    var road = $('#road'), total = road.getTotalLength();
    var lens = pts.map(function (p) {            /* 도로는 위로만 올라가므로 y로 이분 탐색한다 */
      var lo = 0, hi = total;
      for (var k = 0; k < 22; k++) { var mid = (lo + hi) / 2; if (road.getPointAtLength(mid).y > p.y) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    });
    geo = { road: road, total: total, lens: lens };
    var passed = passedCount();
    var target = passed >= n ? 1 : lens[passed] / total;
    placeMarker(markFrac);
    moveMarker(target);
    var nowY = pts[Math.min(n, passed + 1)].y;
    host.scrollTop = Math.max(0, Math.min(H - H0, nowY - H0 * 0.55));
  }
  function placeMarker(frac) {
    if (!geo) return;
    var L = geo.total * Math.max(0, Math.min(1, frac));
    var p = geo.road.getPointAtLength(L), q = geo.road.getPointAtLength(Math.min(geo.total, L + 3));
    var mk = $('#marker'); if (!mk) return;
    mk.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')');
    var arrow = $('#mkArrow');
    if (arrow) {
      var ang = (q.y === p.y && q.x === p.x) ? 0 : Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 90;
      arrow.setAttribute('transform', 'rotate(' + ang.toFixed(1) + ')');
    }
    var dn = $('#roadDone'); if (dn) dn.style.strokeDasharray = L.toFixed(1) + ' ' + (geo.total + 10).toFixed(0);
  }
  function moveMarker(target) {
    cancelAnimationFrame(markAnim);
    if (reduceMotion || Math.abs(target - markFrac) < 0.001) { markFrac = target; placeMarker(target); return; }
    var from = markFrac, t0 = performance.now(), dur = 900;
    (function stepFn(now) {
      var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      markFrac = from + (target - from) * e; placeMarker(markFrac);
      if (k < 1) markAnim = requestAnimationFrame(stepFn);
    })(t0);
  }

  /* ───────── 화면: 루틴 ───────── */
  function viewRoutines() {
    var people = ['jensen', 'musk', 'cook', 'altman'];
    var themes = Object.keys(ROUTES).filter(function (k) { return ROUTES[k].kind === 'theme'; });
    return '<section class="page">'
      + '<header class="page-head"><h1 class="h1">' + t('routinesTitle') + '</h1>' + tools() + '</header>'
      + '<p class="lede">' + t('routinesLede') + '</p>'
      + '<h2 class="h2">' + t('byPerson') + '</h2>'
      + '<div class="people">' + people.map(function (k, i) {
        var p = PEOPLE[k];
        return '<button class="pcard' + (i === 0 ? ' pcard-lg' : '') + '" data-act="detail" data-arg="' + p.route + '">'
          + '<img src="' + p.photo + '" alt="" loading="lazy">'
          + '<span class="pcard-cap"><b>' + t(p.name) + '</b><span>' + t(p.role) + '</span></span></button>';
      }).join('') + '</div>'
      + '<h2 class="h2">' + t('byTheme') + '</h2>'
      + '<ul class="rows">' + themes.map(function (id) {
        var d = ROUTES[id];
        return '<li><button class="row" data-act="detail" data-arg="' + id + '"><span class="row-ic">' + ic(d.icon, 22) + '</span>'
          + '<span class="row-main"><b>' + t(d.name) + '</b><span>' + t(d.goal) + '</span></span>' + ic('chevR', 18) + '</button></li>';
      }).join('') + '</ul></section>';
  }

  /* ───────── 화면: 랭킹 ───────── */
  function viewRank() {
    var s = sortedRank(), pos = myRank();
    var msg = pos === 1 ? t('rankTop') : t('rankGap', { n: num(s[pos - 2].score - s[pos - 1].score + 1) });
    return '<section class="page">'
      + '<header class="page-head"><h1 class="h1">' + t('rankTitle') + '</h1>' + tools() + '</header>'
      + '<p class="lede">' + t('rankLede') + '</p>'
      + '<div class="sign rank-sign"><p class="rank-pos"><span>' + t('rankOf') + '</span><b>' + t('rankPos', { n: pos }) + '</b></p><p class="rank-msg">' + msg + '</p></div>'
      + '<ol class="rank">' + s.map(function (r, i) {
        var nm = t(r.name);
        return '<li class="rk' + (r.me ? ' is-me' : '') + (i < 3 ? ' is-top' : '') + '"><span class="rk-n">' + (i + 1) + '</span>'
          + '<span class="rk-av" aria-hidden="true">' + nm.charAt(0) + '</span>'
          + '<span class="rk-main"><b>' + nm + (r.me ? '<i>' + t('me') + '</i>' : '') + '</b><span>Lv.' + r.lv + '<em>' + t('streakN', { n: r.streak }) + '</em></span></span>'
          + '<span class="rk-score">' + num(r.score) + '</span></li>';
      }).join('') + '</ol></section>';
  }

  /* ───────── 화면: 내 정보 ───────── */
  function viewMe() {
    var me = meRow(), on = BADGES.filter(function (b) { return b.on; }).length;
    var stats = [[S.streak, 'stStreak', 'flame'], [S.done, 'stDone', 'check'], ['72%', 'stArrive', 'flag'], [t('rankPos', { n: myRank() }), 'stRank', 'trophy']];
    return '<section class="page">'
      + '<header class="page-head"><h1 class="h1">' + t('meTitle') + '</h1>' + tools() + '</header>'
      + '<div class="me"><span class="me-av" aria-hidden="true">' + t(me.name).charAt(0) + '</span>'
      + '<div class="me-main"><b>' + t(me.name) + '</b><span>' + t('doer') + '</span></div><span class="me-lv">Lv.' + S.level + '</span></div>'
      + '<div class="xp"><div class="xp-top"><span>XP</span><span><b>' + num(S.xp) + '</b> / ' + num(S.xpMax) + '</span></div>'
      + '<div class="xp-track"><i style="width:' + Math.min(100, S.xp / S.xpMax * 100).toFixed(1) + '%"></i></div></div>'
      + '<dl class="stats">' + stats.map(function (x) {
        return '<div><dt>' + ic(x[2], 16) + t(x[1]) + '</dt><dd>' + x[0] + '</dd></div>';
      }).join('') + '</dl>'
      + '<div class="h2-row"><h2 class="h2">' + t('badges') + '</h2><span>' + t('badgesN', { a: on, b: BADGES.length }) + '</span></div>'
      + '<ul class="badges">' + BADGES.map(function (b) {
        return '<li class="' + (b.on ? 'on' : 'off') + '"><span>' + ic(b.on ? b.icon : 'lock', 22) + '</span>' + t(b.name) + '</li>';
      }).join('') + '</ul>'
      + '<h2 class="h2">' + t('more') + '</h2>'
      + '<ul class="rows">'
      + '<li><button class="row" data-act="replay"><span class="row-ic">' + ic('refresh', 22) + '</span><span class="row-main"><b>' + t('replay') + '</b></span>' + ic('chevR', 18) + '</button></li>'
      + '<li><button class="row" data-act="sheet" data-arg="credits"><span class="row-ic">' + ic('image', 22) + '</span><span class="row-main"><b>' + t('credits') + '</b></span>' + ic('chevR', 18) + '</button></li>'
      + (inApp ? '' : '<li><a class="row" href="' + APK + '" download><span class="row-ic">' + ic('download', 22) + '</span><span class="row-main"><b>' + t('getApk') + '</b></span>' + ic('chevR', 18) + '</a></li>')
      + '<li><a class="row" href="' + REPO + '" target="_blank" rel="noopener"><span class="row-ic">' + ic('branch', 22) + '</span><span class="row-main"><b>' + t('source') + '</b></span>' + ic('external', 18) + '</a></li>'
      + '</ul></section>';
  }

  /* ───────── 겹쳐 뜨는 화면 ───────── */
  function ovSplash() {
    return '<div class="splash">'
      + '<div class="sign splash-sign">'
      + '<p class="wordmark">LIFE<br>NAVIGATION</p>'
      + '<p class="splash-line">' + t('splashLine') + '</p>'
      + '<div class="splash-road" aria-hidden="true"><i class="sr-line"></i><i class="sr-car">' + ic('navArrow', 18) + '</i><i class="sr-flag">' + ic('flag', 18) + '</i></div>'
      + '<p class="splash-dist"><span>' + t('splashDist') + '</span><b>' + t('days', { n: S.route.def.days }) + '</b></p>'
      + '</div>'
      + '<div class="splash-btns"><button class="btn btn-go" data-act="onboard">' + t('splashStart') + '</button>'
      + '<button class="btn btn-quiet" data-act="closeOv">' + t('splashLook') + '</button></div>'
      + '<div class="splash-tools">' + '<button class="tool tool-text" data-act="lang" aria-label="' + t('langLabel') + '">' + t('langTo') + '</button></div>'
      + '</div>';
  }

  function ovDetail(o) {
    var def = ROUTES[o.id], p = def.person ? PEOPLE[def.person] : null;
    var ms = buildRoute(o.id).missions, xp = ms.reduce(function (a, x) { return a + x.xp; }, 0);
    var facts = p ? p.facts.map(function (f) { return [t(f[0]), t(f[1])]; })
      : [[t('days', { n: def.days }), t('fDays')], [t('countN', { n: ms.length }), t('fCount')], ['+' + xp, t('fXp')]];
    var cr = p ? CREDITS.filter(function (c) { return c.who === def.person; })[0] : null;
    return '<div class="detail">'
      + '<button class="back" data-act="closeOv" aria-label="' + t('back') + '">' + ic('chevL', 22) + '</button>'
      + (p
        ? '<figure class="hero"><img src="' + p.photo + '" alt="' + t(p.name) + '"><figcaption class="sign sign-cap"><b>' + t(p.name) + '</b><span>' + t(p.role) + '</span></figcaption></figure>'
        : '<div class="hero-theme"><div class="sign sign-cap"><span class="ht-ic">' + ic(def.icon, 30) + '</span><b>' + t(def.name) + '</b><span>' + t(def.goal) + '</span></div></div>')
      + '<div class="detail-body">'
      + '<p class="detail-line">' + t(def.line) + '</p>'
      + '<dl class="facts">' + facts.map(function (f) { return '<div><dd>' + f[0] + '</dd><dt>' + f[1] + '</dt></div>'; }).join('') + '</dl>'
      + '<h2 class="h2">' + t('dayPlan') + '</h2>'
      + '<ol class="plan">' + ms.map(function (x) {
        return '<li><time>' + x.time + '</time><span class="plan-ic">' + ic(x.icon, 18) + '</span><span class="plan-n">' + t(x.name) + '</span><span class="plan-xp">+' + x.xp + '</span></li>';
      }).join('') + '</ol>'
      + (p ? '<p class="note">' + t('personNote') + '</p><p class="note">' + t('photo') + ' ' + t(p.taken) + ', ' + cr.author + ', ' + cr.license + '</p>' : '')
      + '</div>'
      + '<div class="detail-cta"><button class="btn btn-go" data-act="startRoute" data-arg="' + o.id + '">' + t('startThis') + '</button></div>'
      + '</div>';
  }

  function ovOnboard(o) {
    var body = '', foot = '';
    if (o.step === 0) {
      body = '<h2 class="ob-q">' + t('obQ1') + '</h2><ul class="rows">' + GROUPS.map(function (g) {
        return '<li><button class="row" data-act="obGroup" data-arg="' + g.id + '"><span class="row-ic">' + ic(g.icon, 22) + '</span>'
          + '<span class="row-main"><b>' + t(g.name) + '</b><span>' + t(g.desc) + '</span></span>' + ic('chevR', 18) + '</button></li>';
      }).join('') + '</ul>';
    } else if (o.step === 1) {
      var ids = Object.keys(ROUTES).filter(function (k) { return ROUTES[k].group === o.group; });
      body = '<h2 class="ob-q">' + t('obQ2') + '</h2><ul class="rows">' + ids.map(function (id) {
        var d = ROUTES[id], p = d.person ? PEOPLE[d.person] : null;
        return '<li><button class="row" data-act="obPick" data-arg="' + id + '">'
          + (p ? '<img class="row-face" src="' + p.face + '" alt="">' : '<span class="row-ic">' + ic(d.icon, 22) + '</span>')
          + '<span class="row-main"><b>' + t(p ? p.name : d.name) + '</b><span>' + t(d.goal) + '</span></span>' + ic('chevR', 18) + '</button></li>';
      }).join('') + '</ul>';
    } else if (o.step === 2) {
      var conds = [['low', 'condLow', 'condLowD'], ['normal', 'condMid', 'condMidD'], ['high', 'condHigh', 'condHighD']];
      body = '<h2 class="ob-q">' + t('obQ3') + '</h2>'
        + '<label class="ob-time"><input type="time" id="obWake" value="' + o.wake + '" aria-label="' + t('obQ3') + '"></label>'
        + '<p class="ob-help">' + t('wakeHelp') + '</p>'
        + '<h2 class="ob-q ob-q2">' + t('obQ3b') + '</h2><ul class="rows opts">' + conds.map(function (c) {
          return '<li><button class="row' + (o.cond === c[0] ? ' is-on' : '') + '" data-act="obCond" data-arg="' + c[0] + '" aria-pressed="' + (o.cond === c[0]) + '">'
            + '<span class="row-main"><b>' + t(c[1]) + '</b><span>' + t(c[2]) + '</span></span><span class="opt-mark">' + ic('check', 18) + '</span></button></li>';
        }).join('') + '</ul>';
      foot = '<button class="btn btn-go" data-act="obNext">' + t('next') + '</button>';
    } else {
      var def = ROUTES[o.pick], r = buildRoute(o.pick, { wake: o.wake, cond: o.cond });
      body = '<h2 class="ob-q">' + t('obQ4') + '</h2>'
        + '<div class="sign ob-sign"><span class="exit-tab">D-' + def.days + '</span><div class="g-arrow">' + ic('arrowUp', 40) + '</div>'
        + '<div class="g-body"><p class="g-k">' + t('dest') + '</p><p class="g-name">' + t(def.goal) + '</p></div></div>'
        + '<dl class="sum">'
        + '<div><dt>' + t('sumRoutine') + '</dt><dd>' + t(def.name) + '</dd></div>'
        + '<div><dt>' + t('sumWake') + '</dt><dd>' + o.wake + '</dd></div>'
        + '<div><dt>' + t('sumCount') + '</dt><dd>' + t('countN', { n: r.missions.length }) + '</dd></div>'
        + '<div><dt>' + t('sumEta') + '</dt><dd>' + t('etaDate', { d: dateAfter(def.days), n: def.days }) + '</dd></div>'
        + '</dl>';
      foot = '<button class="btn btn-go" data-act="obFinish">' + t('beginNav') + '</button>';
    }
    return '<div class="ob">'
      + '<header class="ob-head"><button class="back back-inline" data-act="obBack" aria-label="' + t('back') + '">' + ic('chevL', 22) + '</button>'
      + '<strong>' + t('obTitle') + '</strong><span class="ob-step">' + (o.step + 1) + '/4</span>'
      + '<button class="tool" data-act="closeOv" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header>'
      + '<div class="ob-bar"><i style="width:' + ((o.step + 1) * 25) + '%"></i></div>'
      + '<div class="ob-body">' + body + '</div>'
      + (foot ? '<div class="ob-foot">' + foot + '</div>' : '')
      + '</div>';
  }

  function ovMission(o) {
    var x = o.m;
    return '<div class="mission"><div class="sign mission-sign">'
      + '<header class="m-head"><span>' + t('mNow') + '</span><button class="tool tool-onsign" data-act="closeOv" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header>'
      + '<div class="m-mid"><span class="m-ic">' + ic(x.icon, 34) + '</span>'
      + '<h2 class="m-name">' + t(x.name) + '</h2><p class="m-hint" id="mHint">' + t(o.left > 0 ? x.hint : 'mOver') + '</p></div>'
      + '<div class="m-time"><span>' + t('mLeft') + '</span><b id="mT">' + clock(o.left) + '</b></div>'
      + '<div class="m-road" aria-hidden="true"><i class="m-fill" id="mFill"></i><i class="m-car" id="mCar">' + ic('navArrow', 16) + '</i><i class="m-flag">' + ic('flag', 16) + '</i></div>'
      + '</div>'
      + '<div class="m-btns"><button class="btn btn-go" data-act="complete">' + t('mDone') + '<span class="btn-xp">+' + x.xp + ' XP</span></button>'
      + '<button class="btn btn-quiet" data-act="skipFromMission">' + t('mSkip') + '</button></div></div>';
  }

  function ovArrive(o) {
    return '<div class="arrive"><div class="sign arrive-sign">'
      + '<span class="ar-flag">' + ic('flag', 44) + '</span>'
      + '<h2 class="ar-title">' + t('arTitle') + '</h2>'
      + '<p class="ar-goal">' + t(S.route.def.goal) + '</p>'
      + '<p class="ar-body">' + t('arBody') + '</p>'
      + '</div>'
      + '<dl class="facts facts-wide"><div><dd>' + o.count + '</dd><dt>' + t('arMissions') + '</dt></div><div><dd>+' + num(o.xp) + '</dd><dt>' + t('arXp') + '</dt></div><div><dd>' + t('rankPos', { n: myRank() }) + '</dd><dt>' + t('arRank') + '</dt></div></dl>'
      + '<p class="note note-center">' + t('arBonus') + '</p>'
      + '<div class="m-btns"><button class="btn btn-go" data-act="arriveRank">' + t('arRankBtn') + '</button>'
      + '<button class="btn btn-quiet" data-act="arriveNext">' + t('arNextBtn') + '</button></div></div>';
  }

  function sheetHtml(name) {
    var head = function (title, lede) {
      return '<header class="sheet-head"><h2>' + title + '</h2><button class="tool" data-act="closeSheet" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header><p class="lede">' + lede + '</p>';
    };
    if (name === 'demo') {
      var rows = [['demoSoon', 'alert', 'dmSoon', 'dmSoonD'], ['demoEnd', 'flag', 'dmEnd', 'dmEndD'], ['demoSplash', 'refresh', 'dmSplash', 'dmSplashD']];
      return head(t('dmTitle'), t('dmLede')) + '<ul class="rows">' + rows.map(function (r) {
        return '<li><button class="row" data-act="' + r[0] + '"><span class="row-ic">' + ic(r[1], 22) + '</span><span class="row-main"><b>' + t(r[2]) + '</b><span>' + t(r[3]) + '</span></span>' + ic('chevR', 18) + '</button></li>';
      }).join('') + '</ul>';
    }
    return head(t('crTitle'), t('crLede')) + '<ul class="rows credits">' + CREDITS.map(function (c) {
      var p = PEOPLE[c.who];
      return '<li><a class="row" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(c.file.replace(/ /g, '_')) + '">'
        + '<img class="row-face" src="' + p.face + '" alt=""><span class="row-main"><b>' + t(p.name) + '<i>' + t(c.use) + '</i></b><span>' + c.author + ', ' + c.license + '</span></span>' + ic('external', 18) + '</a></li>';
    }).join('') + '</ul>';
  }

  /* ───────── 그리기 ───────── */
  var VIEWS = { drive: viewDrive, routines: viewRoutines, rank: viewRank, me: viewMe };
  var TABS = [['drive', 'route', 'tabDrive'], ['routines', 'library', 'tabRoutines'], ['rank', 'trophy', 'tabRank'], ['me', 'person', 'tabMe']];
  function render() {
    var view = $('#view');
    view.className = 'view view-' + S.screen;
    view.innerHTML = VIEWS[S.screen]();
    view.scrollTop = 0;
    $('#tabs').innerHTML = TABS.map(function (x) {
      return '<button data-act="tab" data-arg="' + x[0] + '"' + (S.screen === x[0] ? ' class="is-on" aria-current="page"' : '') + '>' + ic(x[1], 22) + '<span>' + t(x[2]) + '</span></button>';
    }).join('');
    if (S.screen === 'drive') drawMap();
  }
  function renderOv() {
    var el = $('#ov');
    if (!S.ov) { el.hidden = true; el.innerHTML = ''; el.className = 'ov'; return; }
    var f = { splash: ovSplash, detail: ovDetail, onboard: ovOnboard, mission: ovMission, arrive: ovArrive }[S.ov.type];
    el.className = 'ov ov-' + S.ov.type;
    el.innerHTML = f(S.ov);
    el.hidden = false;
    el.scrollTop = 0;
    if (S.ov.type === 'mission') paintMission();
  }
  function renderSheet() {
    var el = $('#sheet');
    if (!S.sheet) { el.hidden = true; el.innerHTML = ''; return; }
    el.innerHTML = '<div class="sheet-dim" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true">' + sheetHtml(S.sheet) + '</div>';
    el.hidden = false;
  }
  function renderIntro() {
    document.documentElement.lang = S.lang;
    var list = document.querySelectorAll('[data-t]');
    for (var i = 0; i < list.length; i++) list[i].textContent = t(list[i].getAttribute('data-t'));
  }
  function renderAll() { render(); renderOv(); renderSheet(); renderIntro(); }

  /* ───────── 알림, 카운트다운, 잠금 ───────── */
  var toastT = 0;
  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('is-on'); }, 2400);
  }
  function showCount(n) {
    var el = $('#count'); el.hidden = false;
    var b = el.firstElementChild; b.textContent = n;
    b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
  }
  function hideCount() { $('#count').hidden = true; }
  function clearAlarm() { $('#alarm').classList.remove('is-on'); hideCount(); }

  var stepT = 0;
  function stepCount(then) {               /* 미션 사이에 3, 2, 1 */
    clearInterval(stepT); S.stepping = true;
    var n = 3; showCount(n); beep(660, .12);
    stepT = setInterval(function () {
      n--;
      if (n >= 1) { showCount(n); beep(660, .12); }
      else { clearInterval(stepT); hideCount(); S.stepping = false; beep(990, .25); then(); }
    }, 650);
  }

  var lockT = 0;
  function lockScreen() {
    S.locked = true; clearAlarm();
    var el = $('#lock'), n = 10;
    var paint = function () {
      el.innerHTML = '<div class="lock-in"><span class="lock-ic">' + ic('alert', 56) + '</span><h2>' + t('lockTitle') + '</h2><p>' + t('lockBody', { n: 10 }) + '</p><b class="lock-n">' + n + '</b></div>';
    };
    paint(); el.hidden = false; beep(220, .5, .18);
    clearInterval(lockT);
    lockT = setInterval(function () {
      n--;
      if (n <= 0) { clearInterval(lockT); el.hidden = true; S.locked = false; S.wait = 179; updateWait(); toast(t('tMissed')); }
      else paint();
    }, 1000);
  }
  function updateWait() { var el = $('#waitT'); if (el) el.textContent = clock(S.wait); }

  /* 1초마다: 시작까지 남은 시간 */
  setInterval(function () {
    if (!S.booted || S.ov || S.sheet || S.locked || S.stepping || document.hidden || S.screen !== 'drive') return;
    if (!nowMission()) return;
    S.wait--;
    updateWait();
    if (S.wait <= 10 && S.wait > 0) $('#alarm').classList.add('is-on');
    if (S.wait <= 5 && S.wait >= 1) { showCount(S.wait); beep(880, .12); }
    if (S.wait <= 0) lockScreen();
  }, 1000);

  /* ───────── 미션 ───────── */
  var missionT = 0;
  function paintMission() {
    var o = S.ov; if (!o || o.type !== 'mission') return;
    var k = 1 - o.left / o.total;
    var tEl = $('#mT'); if (tEl) tEl.textContent = clock(o.left);
    var fill = $('#mFill'), car = $('#mCar');
    if (fill) fill.style.width = (k * 100).toFixed(1) + '%';
    if (car) car.style.left = (k * 100).toFixed(1) + '%';
    if (o.left <= 0) { var h = $('#mHint'); if (h) h.textContent = t('mOver'); }
  }
  function openMission() {
    var x = nowMission(); if (!x) return;
    clearAlarm();
    S.ov = { type: 'mission', m: x, left: x.dur, total: x.dur };
    renderOv();
    clearInterval(missionT);
    missionT = setInterval(function () {
      if (!S.ov || S.ov.type !== 'mission') { clearInterval(missionT); return; }
      if (document.hidden) return;
      if (S.ov.left > 0) { S.ov.left--; paintMission(); if (S.ov.left === 0) beep(990, .3); }
    }, 1000);
  }
  function gainXp(n) {
    S.xp += n; S.route.earned += n; meRow().score += n;
    while (S.xp >= S.xpMax) { S.xp -= S.xpMax; S.level++; meRow().lv = S.level; toast(t('tLevel', { n: S.level })); }
  }
  function pass(state) {
    var x = nowMission(); if (!x) return;
    clearInterval(missionT);
    x.state = state;
    if (state === 'done') { gainXp(x.xp); S.done++; toast(t('tDone', { n: x.xp })); }
    else toast(t('tSkipped'));
    S.ov = null; renderOv(); clearAlarm();
    S.stepping = true; S.screen = 'drive'; render();
    stepCount(function () {
      var nx = S.route.missions.filter(function (q) { return q.state === 'locked'; })[0];
      if (nx) { nx.state = 'now'; S.wait = 179; render(); }
      else arrive();
    });
  }
  function arrive() {
    var r = S.route, count = r.missions.length;
    gainXp(100);
    var me = meRow(), top = Math.max.apply(null, RANK.map(function (q) { return q.me ? 0 : q.score; }));
    if (me.score <= top) me.score = top + 150;      /* 완주하면 리그 1위에 오른다 */
    S.screen = 'drive'; render();
    S.ov = { type: 'arrive', count: count, xp: r.earned };
    renderOv(); beep(660, .15); setTimeout(function () { beep(880, .15); }, 160); setTimeout(function () { beep(1320, .4); }, 320);
  }
  function startRoute(id, opt) {
    S.route = buildRoute(id, opt);
    markFrac = 0; S.wait = 179; S.screen = 'drive'; S.booted = true;
    S.ov = null; S.sheet = null; clearAlarm();
    renderAll();
    toast(t('tStarted', { n: t(S.route.def.person ? PEOPLE[S.route.def.person].name : S.route.def.name) }));
  }

  /* ───────── 소리 ───────── */
  var AC = null, amb = null;
  function audio() {
    if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function beep(freq, dur, vol) {
    if (!S.sound) return;
    var a = audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(), n = a.currentTime;
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(vol || .12, n + .01); g.gain.exponentialRampToValueAtTime(.0008, n + dur);
    o.connect(g); g.connect(a.destination); o.start(n); o.stop(n + dur + .03);
  }
  function ambientOn() {                    /* 잔잔한 배경음: 낮은 화음과 느린 음 */
    var a = audio(); if (!a || amb) return;
    var out = a.createGain(); out.gain.value = 0; out.connect(a.destination);
    var p1 = a.createOscillator(), p2 = a.createOscillator(), pg = a.createGain();
    p1.frequency.value = 110; p2.frequency.value = 164.81; pg.gain.value = .05;
    p1.connect(pg); p2.connect(pg); pg.connect(out); p1.start(); p2.start();
    out.gain.linearRampToValueAtTime(.45, a.currentTime + 1.2);
    var scale = [261.63, 329.63, 392, 493.88, 587.33, 392], i = 0;
    var timer = setInterval(function () {
      if (document.hidden) return;
      var n = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = 'triangle'; o.frequency.value = scale[i++ % scale.length];
      g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(.04, n + .05); g.gain.exponentialRampToValueAtTime(.0008, n + 1.6);
      o.connect(g); g.connect(out); o.start(n); o.stop(n + 1.7);
    }, 950);
    amb = { out: out, p1: p1, p2: p2, timer: timer };
  }
  function ambientOff() {
    if (!amb || !AC) return;
    var x = amb; amb = null; clearInterval(x.timer);
    x.out.gain.cancelScheduledValues(AC.currentTime); x.out.gain.linearRampToValueAtTime(0, AC.currentTime + .4);
    setTimeout(function () { try { x.p1.stop(); x.p2.stop(); } catch (e) {} }, 600);
  }

  /* ───────── 누르는 동작 ───────── */
  var ACT = {
    lang: function () { S.lang = S.lang === 'en' ? 'ko' : 'en'; try { localStorage.setItem('ln-lang', S.lang); } catch (e) {} renderAll(); },
    sound: function () { S.sound = !S.sound; if (S.sound) { ambientOn(); beep(880, .15); } else ambientOff(); render(); toast(t(S.sound ? 'tSoundOn' : 'tSoundOff')); },
    tab: function (a) { S.screen = a; render(); },
    detail: function (a) { S.ov = { type: 'detail', id: a }; renderOv(); },
    startRoute: function (a) { startRoute(a); },
    onboard: function () { S.ov = { type: 'onboard', step: 0, group: null, pick: null, wake: '07:00', cond: 'normal' }; renderOv(); },
    replay: function () { ACT.onboard(); },
    obGroup: function (a) { S.ov.group = a; S.ov.step = 1; renderOv(); },
    obPick: function (a) { S.ov.pick = a; S.ov.wake = ROUTES[a].wake; S.ov.step = 2; renderOv(); },
    obCond: function (a) { keepWake(); S.ov.cond = a; renderOv(); },
    obNext: function () { keepWake(); S.ov.step = 3; renderOv(); },
    obBack: function () { if (S.ov.step === 0) ACT.closeOv(); else { keepWake(); S.ov.step--; renderOv(); } },
    obFinish: function () { var o = S.ov; startRoute(o.pick, { wake: o.wake, cond: o.cond }); toast(t('tReady')); },
    closeOv: function () {
      if (S.ov && S.ov.type === 'mission') clearInterval(missionT);
      S.ov = null; S.booted = true; renderOv();
    },
    startMission: function () { openMission(); },
    complete: function () { pass('done'); },
    skip: function () { if (!S.stepping) pass('skip'); },
    skipFromMission: function () { pass('skip'); },
    arriveRank: function () { S.ov = null; renderOv(); S.screen = 'rank'; render(); },
    arriveNext: function () { S.ov = null; renderOv(); S.screen = 'routines'; render(); },
    sheet: function (a) { S.sheet = a; renderSheet(); },
    closeSheet: function () { S.sheet = null; renderSheet(); },
    demoSoon: function () {
      S.sheet = null; renderSheet(); S.screen = 'drive';
      if (!nowMission()) S.route = buildRoute(S.route.id, { wake: S.route.wake, cond: S.route.cond });
      S.wait = 11; render(); toast(t('tSoon'));
    },
    demoEnd: function () {
      S.sheet = null; renderSheet();
      S.route.missions.forEach(function (x) { if (x.state !== 'done' && x.state !== 'skip') { x.state = 'done'; gainXp(x.xp); S.done++; } });
      arrive();
    },
    demoSplash: function () {
      S.sheet = null; renderSheet();
      S.route = buildRoute('english', { done: 3 }); markFrac = 0; S.wait = 179; S.screen = 'drive'; S.booted = false;
      render(); S.ov = { type: 'splash' }; renderOv();
    }
  };
  function keepWake() { var el = $('#obWake'); if (el && /^\d\d:\d\d$/.test(el.value)) S.ov.wake = el.value; }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || S.locked) return;
    var f = ACT[el.getAttribute('data-act')];
    if (f) { if (el.tagName !== 'A') e.preventDefault(); f(el.getAttribute('data-arg')); }
  });

  /* 뒤로 가기 (Esc 키, 안드로이드 뒤로 버튼) */
  function back() {
    if (S.locked) return true;
    if (S.sheet) { ACT.closeSheet(); return true; }
    if (S.ov) {
      if (S.ov.type === 'onboard') ACT.obBack();
      else if (S.ov.type === 'arrive') ACT.arriveRank();
      else ACT.closeOv();
      return true;
    }
    if (S.screen !== 'drive') { ACT.tab('drive'); return true; }
    return false;
  }
  window.LN = { back: back };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') back(); });

  var rz = 0;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (S.screen === 'drive') drawMap(); }, 150); });

  /* ───────── 시작 ───────── */
  if (inApp) document.documentElement.classList.add('in-app');
  /* 주소 끝에 #routines, #rank, #me, #drive 또는 #jensen 같은 루틴 이름을 붙이면 그 화면으로 바로 연다 */
  var hash = location.hash.slice(1);
  if (VIEWS[hash]) { S.screen = hash; S.booted = true; }
  else if (ROUTES[hash]) { S.screen = 'routines'; S.booted = true; S.ov = { type: 'detail', id: hash }; }
  else S.ov = { type: 'splash' };
  renderAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (S.screen === 'drive') drawMap(); });
})();
