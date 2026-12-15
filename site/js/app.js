/* Life Navigation — 화면과 동작. 자료는 data.js, 아이콘은 icons.js에 있다. */
(function () {
  'use strict';

  /* ───────── 문구 ───────── */
  var UI = {
    appName: ['라이프 내비', 'Life Navi'],
    dest: ['목적지', 'Destination'],
    startPre: ['', 'Starts in '], startPost: [' 뒤 시작', ''],
    startMission: ['시작', 'Start'],
    skip: ['건너뛰기', 'Skip'],
    nextUp: ['다음 미션', 'Up next'], then: ['그다음', 'Then'],
    pickNext: ['다른 루틴 고르기', 'Pick another routine'],
    arrivedTitle: ['오늘 일정 끝', 'Done for today'],
    arrivedSub: ['수고했어요', 'Nice work'],
    etaLabel: ['도착', 'arrival'], leftN: ['미션 {n}개 남음', '{n} to go'], leftNone: ['남은 미션 없음', 'Nothing left'],
    tabDrive: ['홈', 'Home'], tabRoutines: ['루틴', 'Routines'], tabRank: ['랭킹', 'Ranking'], tabMe: ['내 정보', 'Me'],
    arrive: ['도착', 'Arrive'],
    langTo: ['EN', '한'], langLabel: ['Switch to English', '한국어로 바꾸기'],
    soundOn: ['소리 끄기', 'Turn sound off'], soundOff: ['소리 켜기', 'Turn sound on'],
    demo: ['바로 보기', 'Quick preview'],
    skipped: ['건너뜀', 'Skipped'], doneTag: ['완료', 'Done'],

    routinesTitle: ['루틴', 'Routines'],
    routinesLede: ['따라 해보고 싶은 하루를 골라보세요.', 'Pick a day you want to try.'],
    byPerson: ['인물', 'People'], byTheme: ['목표', 'Goals'],
    dayPlan: ['하루 일정', 'Schedule'],
    startThis: ['이 루틴으로 시작', 'Start this routine'],
    personNote: ['인터뷰와 기사에 나온 습관을 참고해서 만든 일정이에요. 실제 하루와는 다를 수 있어요.', 'Put together from habits mentioned in interviews and articles. The real day may differ.'],
    photo: ['사진', 'Photo'],
    fDays: ['기간', 'Length'], fCount: ['하루 미션', 'Per day'], fXp: ['하루 XP', 'XP a day'],
    days: ['{n}일', '{n} days'], countN: ['{n}개', '{n}'],

    rankTitle: ['랭킹', 'Ranking'],
    rankLede: ['골드 리그 이번 주 순위', 'Gold league, this week'],
    rankPos: ['{n}위', 'No. {n}'], rankOf: ['8명 중', 'of 8'],
    rankGap: ['{n}점 더 모으면 한 칸 올라가요', '{n} more points to move up'],
    rankTop: ['오늘 완주해서 1위가 됐어요', 'You finished today and took first'],
    streakN: ['{n}일 연속', '{n}-day streak'], me: ['나', 'You'],

    meTitle: ['내 정보', 'Me'],
    stStreak: ['연속 달성', 'Streak'], stDone: ['완료한 미션', 'Missions done'], stArrive: ['완주율', 'Finish rate'], stRank: ['리그 순위', 'League place'],
    dayUnit: ['일', ' d'], cntUnit: ['개', ''],
    badges: ['배지', 'Badges'],
    more: ['설정', 'Settings'],
    replay: ['목적지 다시 정하기', 'Set a new destination'],
    credits: ['사진 출처', 'Photo credits'],
    getApk: ['안드로이드 앱 받기', 'Get the Android app'],
    source: ['GitHub', 'GitHub'],

    obTitle: ['목적지 설정', 'New destination'],
    obQ1: ['어떤 루틴을 찾으세요?', 'What are you looking for?'],
    obQ2: ['하나 골라주세요', 'Pick one'],
    obQ3: ['보통 몇 시에 일어나세요?', 'When do you usually wake up?'],
    obQ3b: ['오늘 컨디션은 어때요?', 'How are you feeling today?'],
    obQ4: ['이대로 시작할까요?', 'Ready to go?'],
    wakeHelp: ['일어나는 시간에 맞춰 일정을 옮겨드려요.', 'The schedule shifts to match your wake-up time.'],
    condLow: ['별로예요', 'Not great'], condLowD: ['꼭 필요한 미션만 남겨요', 'Only the essentials'],
    condMid: ['보통이에요', 'Okay'], condMidD: ['원래 일정대로 가요', 'The usual schedule'],
    condHigh: ['좋아요', 'Good'], condHighD: ['하루 돌아보기를 하나 더해요', 'Adds a short review at the end'],
    next: ['다음', 'Next'], beginNav: ['안내 시작', 'Start'], close: ['닫기', 'Close'], back: ['뒤로', 'Back'],
    sumRoutine: ['루틴', 'Routine'], sumWake: ['기상', 'Wake-up'], sumCount: ['오늘 미션', 'Today'], sumEta: ['목표일', 'Target date'],
    etaDate: ['{d} ({n}일 뒤)', '{d} (in {n} days)'],

    splashLine: ['오늘 할 일을\n길 안내처럼 알려드려요', 'Turn-by-turn directions\nfor your day'],
    splashStart: ['시작하기', 'Get started'], splashLook: ['먼저 둘러볼게요', 'Just looking'],

    mNow: ['진행 중', 'In progress'], mLeft: ['남은 시간', 'Time left'],
    mDone: ['완료', 'Done'], mSkip: ['건너뛰기', 'Skip'],
    mCam: ['사진으로 인증', 'Verify with a photo'],
    camTitle: ['사진 인증', 'Photo check'],
    camGuide: ['미션을 한 흔적이 보이게 찍어 주세요', 'Take a photo that shows you did it'],
    camShoot: ['사진 찍기', 'Take photo'], camFlip: ['카메라 전환', 'Switch camera'],
    camStarting: ['카메라를 켜고 있어요', 'Opening the camera'],
    camNo: ['카메라를 열 수 없어요', 'Can’t open the camera'],
    camNoWeb: ['브라우저에서 카메라 사용을 허용하거나, 찍어 둔 사진을 골라 주세요.', 'Allow camera access in your browser, or choose a photo you took.'],
    camNoApp: ['휴대폰 설정에서 이 앱의 카메라 권한을 켜 주세요.', 'Turn on camera permission for this app in your phone settings.'],
    camPick: ['사진 고르기', 'Choose a photo'],
    camChecking: ['사진을 확인하고 있어요', 'Checking your photo'],
    camWait: ['잠시만 기다려 주세요', 'One moment'],
    camDone: ['확인했어요', 'Confirmed'],
    camNot: ['미션과 다른 사진 같아요', 'This doesn’t look like the mission'],
    camUnclear: ['사진으로는 알기 어려워요', 'Hard to tell from this photo'],
    camFinish: ['완료하기', 'Complete'], camRetake: ['다시 찍기', 'Retake'], camRetry: ['다시 시도', 'Try again'],
    camErrKey: ['사진 인증이 아직 켜져 있지 않아요', 'Photo check isn’t switched on yet'],
    camErrNet: ['인터넷 연결을 확인해 주세요', 'Check your internet connection'],
    camErrBusy: ['요청이 많아요. 잠시 후에 다시 해 주세요', 'Too many requests. Try again in a moment'],
    camErr: ['지금은 확인할 수 없어요', 'Can’t check right now'],
    camErrBody: ['사진 없이 완료를 눌러도 미션은 넘어가요.', 'You can still tap Done without a photo.'],
    camPrivacy: ['사진은 AI 확인에만 보내고 앱에는 남기지 않아요', 'The photo is sent only for this check and isn’t kept in the app'],
    tVerified: ['사진 인증 +{n} XP', 'Photo verified +{n} XP'],
    arVerified: ['사진으로 인증한 미션 {n}개', 'Missions verified by photo: {n}'],
    mOver: ['시간이 다 됐어요. 끝냈으면 완료를 눌러주세요.', 'Time is up. Tap Done if you finished.'],

    lockTitle: ['시작 시간이 지났어요', 'You missed the start'],
    lockBody: ['{n}초 뒤에 다시 시작할 수 있어요', 'You can start again in {n} seconds'],
    tMissed: ['미션을 놓쳤어요', 'Mission missed'],
    tSoon: ['10초 뒤 시작이에요', 'Starting in 10 seconds'],
    tDone: ['+{n} XP', '+{n} XP'],
    tSkipped: ['건너뛰었어요', 'Skipped'],
    tStarted: ['{n} 안내를 시작할게요', 'Starting {n}'],
    tLevel: ['레벨 {n} 달성', 'Level {n}'],
    tSoundOn: ['소리 켬', 'Sound on'], tSoundOff: ['소리 끔', 'Sound off'],

    arTitle: ['도착했어요', 'You made it'],
    arBody: ['오늘 일정을 다 끝냈어요.', "Today's schedule is done."],
    arMissions: ['미션', 'Missions'], arXp: ['XP', 'XP'], arRank: ['순위', 'Rank'],
    arBonus: ['완주 보너스 100 XP 포함', 'Includes a 100 XP finish bonus'],
    arRankBtn: ['랭킹 보기', 'See ranking'], arNextBtn: ['다른 루틴 보기', 'Browse routines'],

    dmTitle: ['바로 보기', 'Quick preview'],
    dmLede: ['기다리지 않고 화면을 확인할 수 있어요.', 'Jump to a screen without waiting.'],
    dmSoon: ['시작 10초 전', '10 seconds before start'], dmSoonD: ['알림, 카운트다운, 잠금 화면', 'Alert, countdown, lock screen'],
    dmEnd: ['오늘 일정 끝내기', "Finish today's schedule"], dmEndD: ['도착 화면', 'Arrival screen'],
    dmSplash: ['처음으로', 'Back to start'], dmSplashD: ['첫 화면부터 다시 봐요', 'Start over from the first screen'],

    crTitle: ['사진 출처', 'Photo credits'],
    crLede: ['인물 사진은 위키미디어 공용에서 가져왔어요.', 'Portraits are from Wikimedia Commons.'],

    inTitle: ['오늘 할 일을 길 안내처럼', 'Your day, turn by turn'],
    inBody: ['따라 하고 싶은 사람이나 목표를 고르면 하루 일정이 경로로 만들어져요. 시작 시간이 되면 알려주고, 놓치면 화면이 10초 동안 잠겨요.', 'Pick a person or a goal and the day becomes a route. It tells you when it is time to start, and locks the screen for 10 seconds if you miss it.'],
    inHow: ['사용 방법', 'How it works'],
    inS1: ['시작하기를 누르고 루틴을 골라요.', 'Tap Get started and pick a routine.'],
    inS2: ['시간이 되면 시작을 눌러 미션을 끝내요.', 'When it is time, tap Start and finish the mission.'],
    inS3: ['지도 오른쪽 맨 아래 버튼으로 알림과 도착 화면을 바로 볼 수 있어요.', 'The bottom button on the right of the map jumps to the alert and arrival screens.'],
    inPhone: ['휴대폰으로 접속하면 전체 화면으로 열려요.', 'On a phone it opens full screen.'],
    inApkSub: ['APK, 1.5MB', 'APK, 1.5 MB'],
    inFoot: ['2조 프로토타입이에요. 인물 일정은 공개 자료를 참고해서 만든 예시예요.', 'A prototype by Team 2. People’s schedules are examples based on public material.']
  };

  var REPO = 'https://github.com/jbh99/life-navigation';
  var APK = 'download/LifeNavigation.apk';
  /* 사진 인증 서버. 앱 안에서는 화면 파일이 휴대폰에 들어 있어서 사이트 주소를 다 적어 준다. */
  var VERIFY_URL = (/LifeNavApp/.test(navigator.userAgent) || location.protocol === 'file:' ? 'https://lifenavigation.netlify.app' : '') + '/api/verify';
  var PHOTO_XP = 10;

  /* ───────── 상태 ───────── */
  var S = {
    lang: 'ko', sound: false, screen: 'drive', route: null,
    wait: 179, locked: false, stepping: false, booted: false,
    xp: 1240, xpMax: 1500, level: 7, done: 147, streak: 14,
    ov: null, sheet: null, cam: null, camFacing: 'environment'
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
    return { id: id, def: def, missions: ms, earned: 0, verified: 0, wake: opt.wake || def.wake, cond: opt.cond || 'normal' };
  }
  function nowMission() { return S.route.missions.filter(function (x) { return x.state === 'now'; })[0] || null; }
  function passedCount() { return S.route.missions.filter(function (x) { return x.state === 'done' || x.state === 'skip'; }).length; }
  function sortedRank() { return RANK.slice().sort(function (a, b) { return b.score - a.score; }); }
  function myRank() { var s = sortedRank(); for (var i = 0; i < s.length; i++) if (s[i].me) return i + 1; return s.length; }
  function meRow() { return RANK.filter(function (r) { return r.me; })[0]; }

  S.route = buildRoute('english', { done: 3 });

  /* ───────── 화면: 주행 ───────── */
  function logo(size) {
    return '<svg class="logo" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#2F6BFF"/><path d="M16 6.5l7.2 18-7.2-4.1-7.2 4.1z" fill="#fff"/></svg>';
  }
  function langBtn() {
    return '<button class="ibtn ibtn-text" data-act="lang" aria-label="' + t('langLabel') + '">' + t('langTo') + '</button>';
  }
  function row(act, arg, icon, title, sub, tail) {
    return '<li><button class="row" data-act="' + act + '"' + (arg ? ' data-arg="' + arg + '"' : '') + '><span class="row-ic">' + ic(icon, 20) + '</span>'
      + '<span class="row-main"><b>' + title + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</span>' + ic(tail || 'chevR', 18) + '</button></li>';
  }

  function sceneData() {
    var r = S.route, last = r.missions[r.missions.length - 1];
    return {
      key: r.id, face: r.def.person ? PEOPLE[r.def.person].face : null, end: t('arrive') + ' ' + last.time,
      stops: r.missions.map(function (x) { return { time: x.time, name: t(x.name), state: x.state }; })
    };
  }
  function drawMap() {
    var host = $('#map'); if (!host) return;
    var old = host.querySelector('.pins'); if (old) host.removeChild(old);
    var ok = !!window.LNScene && LNScene.attach(host, sceneData(), { mode: S.ov && S.ov.type === 'splash' ? 'overview' : 'drive', top: 150 });
    $('#app').classList.toggle('no-gl', !ok);
  }

  function viewDrive() {
    var r = S.route, live = nowMission(), n = r.missions.length, d = passedCount();
    var locked = r.missions.filter(function (q) { return q.state === 'locked'; });
    /* 미션 사이 카운트다운 동안에는 다음 미션을 미리 보여 준다 */
    var now = live || (S.stepping ? locked[0] : null);
    var after = now ? (live ? locked[0] : locked[1]) : null;
    var last = r.missions[n - 1];
    var turn = now
      ? '<span class="turn-ic">' + ic('arrowUp', 32) + '</span>'
        + '<div class="turn-body">'
        + (live ? '<p class="turn-when">' + t('startPre') + '<b id="waitT">' + clock(S.wait) + '</b>' + t('startPost') + '</p>' : '<p class="turn-when">' + t('nextUp') + '</p>')
        + '<p class="turn-name">' + t(now.name) + '</p></div>'
        + '<p class="turn-side"><b>' + now.time + '</b><span>+' + now.xp + ' XP</span></p>'
      : '<span class="turn-ic">' + ic('flag', 28) + '</span>'
        + '<div class="turn-body"><p class="turn-when">' + t('arrivedSub') + '</p><p class="turn-name">' + t('arrivedTitle') + '</p></div>';
    var btns = now
      ? '<button class="btn btn-main" data-act="startMission"' + (live ? '' : ' disabled') + '>' + t('startMission') + '</button>'
        + '<button class="btn btn-sub" data-act="skip"' + (live ? '' : ' disabled') + '>' + t('skip') + '</button>'
      : '<button class="btn btn-main" data-act="tab" data-arg="routines">' + t('pickNext') + '</button>';
    return '<section class="drive">'
      + '<div class="mapwrap">'
      + '<div class="map" id="map"></div>'
      + '<ol class="tl">' + r.missions.map(function (x) {
        return '<li class="tl-' + x.state + '"><time>' + x.time + '</time><span>' + t(x.name) + '</span><i>' + (x.state === 'done' ? t('doneTag') : x.state === 'skip' ? t('skipped') : '') + '</i></li>';
      }).join('') + '</ol>'
      + '<div class="turn">' + turn + '</div>'
      + (after ? '<p class="then"><span>' + t('then') + '</span>' + ic(after.icon, 16) + '<b>' + after.time + '</b>' + t(after.name) + '</p>' : '')
      + '<div class="mapbtns">' + langBtn()
      + '<button class="ibtn" data-act="sound" aria-label="' + t(S.sound ? 'soundOn' : 'soundOff') + '" aria-pressed="' + S.sound + '">' + ic(S.sound ? 'soundOn' : 'soundOff', 20) + '</button>'
      + '<button class="ibtn" data-act="sheet" data-arg="demo" aria-label="' + t('demo') + '">' + ic('play', 20) + '</button></div>'
      + '</div>'
      + '<div class="panel">'
      + '<div class="panel-top"><p class="eta"><b>' + last.time + '</b>' + t('etaLabel') + '</p>'
      + '<p class="left">' + (n - d > 0 ? t('leftN', { n: n - d }) : t('leftNone')) + '</p></div>'
      + '<div class="prog" role="img" aria-label="' + d + ' / ' + n + '"><i style="width:' + (d / n * 100).toFixed(1) + '%"></i></div>'
      + '<p class="panel-dest">' + ic('place', 16) + '<span>' + t(r.def.goal) + '</span><em>D-' + r.def.days + '</em></p>'
      + '<div class="panel-btns">' + btns + '</div>'
      + '</div></section>';
  }

  /* ───────── 화면: 루틴 ───────── */
  function pageHead(title, sub) {
    return '<header class="page-head"><h1>' + title + '</h1>' + langBtn() + '</header>' + (sub ? '<p class="lede">' + sub + '</p>' : '');
  }
  function viewRoutines() {
    var people = ['jensen', 'musk', 'cook', 'altman'];
    var themes = Object.keys(ROUTES).filter(function (k) { return ROUTES[k].kind === 'theme'; });
    return '<section class="page">' + pageHead(t('routinesTitle'), t('routinesLede'))
      + '<h2 class="h2">' + t('byPerson') + '</h2>'
      + '<div class="people">' + people.map(function (k) {
        var p = PEOPLE[k];
        return '<button class="pcard" data-act="detail" data-arg="' + p.route + '"><img src="' + p.photo + '" alt="" loading="lazy">'
          + '<b>' + t(p.name) + '</b><span>' + t(ROUTES[p.route].goal) + '</span></button>';
      }).join('') + '</div>'
      + '<h2 class="h2">' + t('byTheme') + '</h2>'
      + '<ul class="rows">' + themes.map(function (id) {
        var d = ROUTES[id];
        return row('detail', id, d.icon, t(d.name), t(d.goal));
      }).join('') + '</ul></section>';
  }

  /* ───────── 화면: 랭킹 ───────── */
  function viewRank() {
    var s = sortedRank(), pos = myRank();
    var msg = pos === 1 ? t('rankTop') : t('rankGap', { n: num(s[pos - 2].score - s[pos - 1].score + 1) });
    return '<section class="page">' + pageHead(t('rankTitle'), t('rankLede'))
      + '<div class="mypos"><p><b>' + t('rankPos', { n: pos }) + '</b><span>' + t('rankOf') + '</span></p><p class="mypos-msg">' + msg + '</p></div>'
      + '<ol class="rank">' + s.map(function (r, i) {
        var nm = t(r.name);
        return '<li class="rk' + (r.me ? ' is-me' : '') + '"><span class="rk-n">' + (i + 1) + '</span>'
          + '<span class="av" aria-hidden="true">' + nm.charAt(0) + '</span>'
          + '<span class="rk-main"><b>' + nm + (r.me ? '<i>' + t('me') + '</i>' : '') + '</b><span>Lv.' + r.lv + ' ' + t('streakN', { n: r.streak }) + '</span></span>'
          + '<span class="rk-score">' + num(r.score) + '</span></li>';
      }).join('') + '</ol></section>';
  }

  /* ───────── 화면: 내 정보 ───────── */
  function viewMe() {
    var me = meRow();
    var stats = [[S.streak + t('dayUnit'), 'stStreak'], [S.done + t('cntUnit'), 'stDone'], ['72%', 'stArrive'], [t('rankPos', { n: myRank() }), 'stRank']];
    return '<section class="page">' + pageHead(t('meTitle'))
      + '<div class="me"><span class="av av-lg" aria-hidden="true">' + t(me.name).charAt(0) + '</span>'
      + '<div class="me-main"><b>' + t(me.name) + '</b><span>Lv.' + S.level + '</span></div></div>'
      + '<div class="xp"><div class="xp-top"><span>XP</span><span><b>' + num(S.xp) + '</b> / ' + num(S.xpMax) + '</span></div>'
      + '<div class="prog"><i style="width:' + Math.min(100, S.xp / S.xpMax * 100).toFixed(1) + '%"></i></div></div>'
      + '<dl class="stats">' + stats.map(function (x) { return '<div><dt>' + t(x[1]) + '</dt><dd>' + x[0] + '</dd></div>'; }).join('') + '</dl>'
      + '<h2 class="h2">' + t('badges') + '<span>' + BADGES.filter(function (b) { return b.on; }).length + '/' + BADGES.length + '</span></h2>'
      + '<ul class="badges">' + BADGES.map(function (b) {
        return '<li class="' + (b.on ? 'on' : 'off') + '"><span>' + ic(b.on ? b.icon : 'lock', 22) + '</span>' + t(b.name) + '</li>';
      }).join('') + '</ul>'
      + '<h2 class="h2">' + t('more') + '</h2>'
      + '<ul class="rows">'
      + row('replay', '', 'place', t('replay'))
      + row('sheet', 'credits', 'image', t('credits'))
      + (inApp ? '' : '<li><a class="row" href="' + APK + '" download><span class="row-ic">' + ic('download', 20) + '</span><span class="row-main"><b>' + t('getApk') + '</b></span>' + ic('chevR', 18) + '</a></li>')
      + '<li><a class="row" href="' + REPO + '" target="_blank" rel="noopener"><span class="row-ic">' + ic('branch', 20) + '</span><span class="row-main"><b>' + t('source') + '</b></span>' + ic('external', 18) + '</a></li>'
      + '</ul></section>';
  }

  /* ───────── 겹쳐 뜨는 화면 ───────── */
  function ovSplash() {
    return '<div class="splash">'
      + '<p class="brand">' + logo(28) + '<b>Life Navigation</b>' + langBtn() + '</p>'
      + '<div class="splash-card">'
      + '<h1>' + t('splashLine').replace('\n', '<br>') + '</h1>'
      + '<button class="btn btn-main" data-act="onboard">' + t('splashStart') + '</button>'
      + '<button class="btn btn-sub" data-act="closeOv">' + t('splashLook') + '</button>'
      + '</div></div>';
  }

  function ovDetail(o) {
    var def = ROUTES[o.id], p = def.person ? PEOPLE[def.person] : null;
    var ms = buildRoute(o.id).missions, xp = ms.reduce(function (a, x) { return a + x.xp; }, 0);
    var facts = p ? p.facts.map(function (f) { return [t(f[0]), t(f[1])]; })
      : [[t('days', { n: def.days }), t('fDays')], [t('countN', { n: ms.length }), t('fCount')], ['+' + xp, t('fXp')]];
    var cr = p ? CREDITS.filter(function (c) { return c.who === def.person; })[0] : null;
    return '<div class="detail">'
      + '<button class="ibtn back" data-act="closeOv" aria-label="' + t('back') + '">' + ic('chevL', 22) + '</button>'
      + (p ? '<img class="hero" src="' + p.photo + '" alt="' + t(p.name) + '">' : '<div class="hero-none"></div>')
      + '<div class="detail-body">'
      + (p ? '<h1>' + t(p.name) + '</h1><p class="detail-role">' + t(p.role) + '</p>'
           : '<h1>' + t(def.name) + '</h1><p class="detail-role">' + t(def.goal) + '</p>')
      + '<p class="detail-line">' + t(def.line) + '</p>'
      + '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[1] + '</dt><dd>' + f[0] + '</dd></div>'; }).join('') + '</dl>'
      + '<h2 class="h2">' + t('dayPlan') + '</h2>'
      + '<ol class="plan">' + ms.map(function (x) {
        return '<li><time>' + x.time + '</time><span class="plan-n">' + t(x.name) + '</span><span class="plan-xp">+' + x.xp + '</span></li>';
      }).join('') + '</ol>'
      + (p ? '<p class="note">' + t('personNote') + '</p><p class="note">' + t('photo') + ' ' + t(p.taken) + ', ' + cr.author + ', ' + cr.license + '</p>' : '')
      + '</div>'
      + '<div class="foot"><button class="btn btn-main" data-act="startRoute" data-arg="' + o.id + '">' + t('startThis') + '</button></div>'
      + '</div>';
  }

  function ovOnboard(o) {
    var body = '', foot = '';
    if (o.step === 0) {
      body = '<h2 class="ob-q">' + t('obQ1') + '</h2><ul class="rows">' + GROUPS.map(function (g) {
        return row('obGroup', g.id, g.icon, t(g.name), t(g.desc));
      }).join('') + '</ul>';
    } else if (o.step === 1) {
      var ids = Object.keys(ROUTES).filter(function (k) { return ROUTES[k].group === o.group; });
      body = '<h2 class="ob-q">' + t('obQ2') + '</h2><ul class="rows">' + ids.map(function (id) {
        var d = ROUTES[id], p = d.person ? PEOPLE[d.person] : null;
        return '<li><button class="row" data-act="obPick" data-arg="' + id + '">'
          + (p ? '<img class="row-face" src="' + p.face + '" alt="">' : '<span class="row-ic">' + ic(d.icon, 20) + '</span>')
          + '<span class="row-main"><b>' + t(p ? p.name : d.name) + '</b><span>' + t(d.goal) + '</span></span>' + ic('chevR', 18) + '</button></li>';
      }).join('') + '</ul>';
    } else if (o.step === 2) {
      var conds = [['low', 'condLow', 'condLowD'], ['normal', 'condMid', 'condMidD'], ['high', 'condHigh', 'condHighD']];
      body = '<h2 class="ob-q">' + t('obQ3') + '</h2>'
        + '<label class="ob-time"><input type="time" id="obWake" value="' + o.wake + '" aria-label="' + t('obQ3') + '"></label>'
        + '<p class="ob-help">' + t('wakeHelp') + '</p>'
        + '<h2 class="ob-q ob-q2">' + t('obQ3b') + '</h2><ul class="opts">' + conds.map(function (c) {
          return '<li><button class="opt' + (o.cond === c[0] ? ' is-on' : '') + '" data-act="obCond" data-arg="' + c[0] + '" aria-pressed="' + (o.cond === c[0]) + '">'
            + '<span><b>' + t(c[1]) + '</b><span>' + t(c[2]) + '</span></span><i>' + ic('check', 16) + '</i></button></li>';
        }).join('') + '</ul>';
      foot = '<button class="btn btn-main" data-act="obNext">' + t('next') + '</button>';
    } else {
      var def = ROUTES[o.pick], r = buildRoute(o.pick, { wake: o.wake, cond: o.cond });
      body = '<h2 class="ob-q">' + t('obQ4') + '</h2>'
        + '<div class="ob-dest"><span>' + ic('place', 22) + '</span><div><p>' + t('dest') + '</p><b>' + t(def.goal) + '</b></div></div>'
        + '<dl class="sum">'
        + '<div><dt>' + t('sumRoutine') + '</dt><dd>' + t(def.name) + '</dd></div>'
        + '<div><dt>' + t('sumWake') + '</dt><dd>' + o.wake + '</dd></div>'
        + '<div><dt>' + t('sumCount') + '</dt><dd>' + t('countN', { n: r.missions.length }) + '</dd></div>'
        + '<div><dt>' + t('sumEta') + '</dt><dd>' + t('etaDate', { d: dateAfter(def.days), n: def.days }) + '</dd></div>'
        + '</dl>';
      foot = '<button class="btn btn-main" data-act="obFinish">' + t('beginNav') + '</button>';
    }
    return '<div class="ob">'
      + '<header class="ob-head"><button class="ibtn" data-act="obBack" aria-label="' + t('back') + '">' + ic('chevL', 22) + '</button>'
      + '<strong>' + t('obTitle') + '</strong>'
      + '<button class="ibtn" data-act="closeOv" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header>'
      + '<div class="prog prog-thin"><i style="width:' + ((o.step + 1) * 25) + '%"></i></div>'
      + '<div class="ob-body">' + body + '</div>'
      + (foot ? '<div class="foot">' + foot + '</div>' : '')
      + '</div>';
  }

  function ovMission(o) {
    var x = o.m;
    return '<div class="mission">'
      + '<header class="ob-head"><span class="ibtn-gap"></span><strong>' + t('mNow') + '</strong>'
      + '<button class="ibtn" data-act="closeOv" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header>'
      + '<div class="m-mid"><span class="m-ic">' + ic(x.icon, 30) + '</span>'
      + '<h2 class="m-name">' + t(x.name) + '</h2><p class="m-hint" id="mHint">' + t(o.left > 0 ? x.hint : 'mOver') + '</p>'
      + '<p class="m-time"><span>' + t('mLeft') + '</span><b id="mT">' + clock(o.left) + '</b></p>'
      + '<div class="prog"><i id="mFill"></i></div></div>'
      + '<div class="foot"><button class="btn btn-main" data-act="complete">' + t('mDone') + '<span>+' + x.xp + ' XP</span></button>'
      + '<button class="btn btn-sub" data-act="camOpen">' + ic('camera', 20) + t('mCam') + '<span>+' + PHOTO_XP + ' XP</span></button>'
      + '<button class="btn btn-text" data-act="skipFromMission">' + t('mSkip') + '</button></div></div>';
  }

  function ovArrive(o) {
    return '<div class="arrive">'
      + '<div class="ar-mid"><span class="ar-ic">' + ic('check', 34) + '</span>'
      + '<h2>' + t('arTitle') + '</h2>'
      + '<p class="ar-goal">' + t(S.route.def.goal) + '</p>'
      + '<p class="ar-body">' + t('arBody') + '</p>'
      + '<dl class="facts"><div><dt>' + t('arMissions') + '</dt><dd>' + o.count + '</dd></div><div><dt>' + t('arXp') + '</dt><dd>+' + num(o.xp) + '</dd></div><div><dt>' + t('arRank') + '</dt><dd>' + t('rankPos', { n: myRank() }) + '</dd></div></dl>'
      + (S.route.verified ? '<p class="ar-photo">' + ic('camera', 18) + t('arVerified', { n: S.route.verified }) + '</p>' : '')
      + '<p class="note">' + t('arBonus') + '</p></div>'
      + '<div class="foot"><button class="btn btn-main" data-act="arriveRank">' + t('arRankBtn') + '</button>'
      + '<button class="btn btn-sub" data-act="arriveNext">' + t('arNextBtn') + '</button></div></div>';
  }

  function sheetHtml(name) {
    var head = function (title, lede) {
      return '<header class="sheet-head"><h2>' + title + '</h2><button class="ibtn" data-act="closeSheet" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header><p class="lede">' + lede + '</p>';
    };
    if (name === 'demo') {
      return head(t('dmTitle'), t('dmLede')) + '<ul class="rows">'
        + row('demoSoon', '', 'alert', t('dmSoon'), t('dmSoonD'))
        + row('demoEnd', '', 'flag', t('dmEnd'), t('dmEndD'))
        + row('demoSplash', '', 'refresh', t('dmSplash'), t('dmSplashD')) + '</ul>';
    }
    return head(t('crTitle'), t('crLede')) + '<ul class="rows">' + CREDITS.map(function (c) {
      var p = PEOPLE[c.who];
      return '<li><a class="row" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(c.file.replace(/ /g, '_')) + '">'
        + '<img class="row-face" src="' + p.face + '" alt=""><span class="row-main"><b>' + t(p.name) + ' ' + t(c.use) + '</b><span>' + c.author + ', ' + c.license + '</span></span>' + ic('external', 18) + '</a></li>';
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
    $('#app').classList.toggle('is-splash', !!S.ov && S.ov.type === 'splash');
    if (S.screen === 'drive' && $('#map')) drawMap();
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
  function renderAll() { render(); renderOv(); renderSheet(); renderCam(); renderIntro(); }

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
      el.innerHTML = '<div class="lock-in"><span class="lock-ic">' + ic('lock', 30) + '</span><b class="lock-n">' + n + '</b><h2>' + t('lockTitle') + '</h2><p>' + t('lockBody', { n: n }) + '</p></div>';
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
    var fill = $('#mFill');
    if (fill) fill.style.width = (k * 100).toFixed(1) + '%';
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
  /* ───────── 사진 인증 ─────────
     미션 화면에서 사진을 찍으면 서버(netlify/functions/verify.mjs)가 Claude에게 물어보고 결과를 돌려준다.
     S.cam.phase: starting(카메라 켜는 중) → live(찍기 전) → checking(확인 중) → result 또는 error, 카메라가 없으면 nocam */
  var camStream = null, camReq = null;
  function camStop() {
    if (camStream) { camStream.getTracks().forEach(function (tr) { tr.stop(); }); camStream = null; }
  }
  function camStart() {
    camStop();
    S.cam.phase = 'starting'; S.cam.shot = ''; renderCam();
    var md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { S.cam.phase = 'nocam'; renderCam(); return; }
    md.getUserMedia({ audio: false, video: { facingMode: { ideal: S.camFacing }, width: { ideal: 1280 }, height: { ideal: 960 } } }).then(function (stream) {
      if (!S.cam || S.cam.phase !== 'starting') { stream.getTracks().forEach(function (tr) { tr.stop(); }); return; }
      camStream = stream; S.cam.phase = 'live'; renderCam();
    }).catch(function () {
      if (S.cam && S.cam.phase === 'starting') { S.cam.phase = 'nocam'; renderCam(); }
    });
  }
  function camClose() {
    camStop();
    if (camReq) { camReq.abort(); camReq = null; }
    S.cam = null; renderCam();
  }
  /* 긴 쪽을 1024픽셀로 줄인 JPEG로 바꾼다. 서버가 받는 크기 안에 들어오고 판독에도 충분하다. */
  function shrink(src, w, h) {
    var k = Math.min(1, 1024 / Math.max(w, h));
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.8);
  }
  function camShoot() {
    var v = $('#camV');
    if (!S.cam || S.cam.phase !== 'live' || !v || !v.videoWidth) return;
    var shot = shrink(v, v.videoWidth, v.videoHeight);
    camStop(); beep(1200, .06);
    camSend(shot);
  }
  function camFile(file) {
    if (!S.cam || !file) return;
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () { var shot = shrink(img, img.naturalWidth, img.naturalHeight); URL.revokeObjectURL(url); if (S.cam) camSend(shot); };
    img.onerror = function () { URL.revokeObjectURL(url); if (S.cam) { S.cam.phase = 'error'; S.cam.err = 'camErr'; renderCam(); } };
    img.src = url;
  }
  function camSend(shot) {
    var x = S.cam.m;
    S.cam.phase = 'checking'; S.cam.shot = shot; renderCam();
    var ctl = window.AbortController ? new AbortController() : null;
    camReq = ctl;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 62000);
    var fail = function (key) { if (!S.cam || camReq !== ctl) return; camReq = null; S.cam.phase = 'error'; S.cam.err = key; renderCam(); };
    fetch(VERIFY_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({ image: shot.slice(shot.indexOf(',') + 1), mission: x.name[S.lang] || x.name.ko, hint: x.hint[S.lang] || x.hint.ko, lang: S.lang })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { status: res.status, data: data }; });
    }).then(function (r) {
      clearTimeout(timer);
      if (!S.cam || camReq !== ctl) return;
      var v = r.data.verdict;
      if (r.status === 200 && (v === 'done' || v === 'not_done' || v === 'unclear')) {
        camReq = null; S.cam.phase = 'result'; S.cam.verdict = v; S.cam.reason = String(r.data.reason || ''); renderCam();
        if (v === 'done') { beep(880, .1); setTimeout(function () { beep(1320, .18); }, 110); }
      } else if (r.status === 429) fail('camErrBusy');
      else if (r.data.error === 'no_key' || r.data.error === 'bad_key' || r.data.error === 'billing') fail('camErrKey');
      else if (r.data.error === 'network') fail('camErrNet');
      else fail('camErr');
    }).catch(function () {
      clearTimeout(timer);
      fail(navigator.onLine === false ? 'camErrNet' : 'camErr');
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderCam() {
    var el = $('#cam'), c = S.cam;
    if (!c) { el.hidden = true; el.innerHTML = ''; return; }
    var head = '<header class="cam-head"><span class="ibtn-gap"></span><strong>' + t('camTitle') + '</strong>'
      + '<button class="ibtn" data-act="camClose" aria-label="' + t('close') + '">' + ic('close', 20) + '</button></header>';
    var body, foot;
    if (c.phase === 'starting' || c.phase === 'live') {
      body = '<div class="cam-view"><video id="camV" autoplay playsinline muted' + (S.camFacing === 'user' ? ' class="is-mirror"' : '') + '></video>'
        + '<p class="cam-mission">' + ic(c.m.icon, 18) + '<span>' + t(c.m.name) + '</span></p>'
        + (c.phase === 'starting' ? '<p class="cam-state">' + t('camStarting') + '</p>' : '') + '</div>';
      foot = '<p class="cam-guide">' + t('camGuide') + '</p><div class="cam-bar"><span class="ibtn-gap"></span>'
        + '<button class="shutter" data-act="camShoot" aria-label="' + t('camShoot') + '"' + (c.phase === 'live' ? '' : ' disabled') + '></button>'
        + '<button class="ibtn" data-act="camFlip" aria-label="' + t('camFlip') + '">' + ic('flip', 22) + '</button></div>'
        + '<p class="cam-note">' + t('camPrivacy') + '</p>';
    } else if (c.phase === 'nocam') {
      body = '<div class="cam-msg"><span class="cam-ic">' + ic('camera', 30) + '</span><h2>' + t('camNo') + '</h2><p>' + t(inApp ? 'camNoApp' : 'camNoWeb') + '</p></div>';
      foot = (inApp ? '' : '<label class="btn btn-main">' + t('camPick') + '<input id="camFile" type="file" accept="image/*" capture="environment" hidden></label>')
        + '<button class="btn btn-dark" data-act="camClose">' + t('close') + '</button>';
    } else {
      var shot = '<div class="cam-view"><img src="' + c.shot + '" alt="">';
      if (c.phase === 'checking') {
        body = shot + '<p class="cam-state">' + t('camChecking') + '</p><i class="cam-scan"></i></div>';
        foot = '<p class="cam-guide">' + t('camWait') + '</p>';
      } else if (c.phase === 'result') {
        var ok = c.verdict === 'done';
        body = shot + '</div>';
        foot = '<div class="cam-result' + (ok ? ' is-ok' : '') + '"><span class="cam-ic">' + ic(ok ? 'check' : 'info', 26) + '</span>'
          + '<div><h2>' + t(ok ? 'camDone' : c.verdict === 'not_done' ? 'camNot' : 'camUnclear') + '</h2>' + (c.reason ? '<p>' + esc(c.reason) + '</p>' : '') + '</div></div>'
          + (ok ? '<button class="btn btn-main" data-act="camFinish">' + t('camFinish') + '<span>+' + (c.m.xp + PHOTO_XP) + ' XP</span></button>'
                : '<button class="btn btn-main" data-act="camRetake">' + t('camRetake') + '</button><button class="btn btn-dark" data-act="camClose">' + t('close') + '</button>');
      } else {
        body = shot + '</div>';
        foot = '<div class="cam-result"><span class="cam-ic">' + ic('alert', 26) + '</span><div><h2>' + t(c.err || 'camErr') + '</h2><p>' + t('camErrBody') + '</p></div></div>'
          + (c.shot ? '<button class="btn btn-main" data-act="camRetry">' + t('camRetry') + '</button>' : '')
          + '<button class="btn btn-dark" data-act="camClose">' + t('close') + '</button>';
      }
    }
    el.innerHTML = head + body + '<div class="cam-foot">' + foot + '</div>';
    el.hidden = false;
    var v = $('#camV');
    if (v && camStream) { v.srcObject = camStream; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  }
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'camFile' && e.target.files && e.target.files[0]) camFile(e.target.files[0]);
  });
  /* 화면이 꺼지거나 다른 앱으로 넘어가면 카메라를 끄고, 돌아오면 다시 켠다. */
  document.addEventListener('visibilitychange', function () {
    if (!S.cam || (S.cam.phase !== 'live' && S.cam.phase !== 'starting')) return;
    if (document.hidden) camStop(); else camStart();
  });
  function gainXp(n) {
    S.xp += n; S.route.earned += n; meRow().score += n;
    while (S.xp >= S.xpMax) { S.xp -= S.xpMax; S.level++; meRow().lv = S.level; toast(t('tLevel', { n: S.level })); }
  }
  function pass(state, photo) {
    var x = nowMission(); if (!x) return;
    clearInterval(missionT);
    x.state = state;
    if (state === 'done' && photo) { x.verified = true; S.route.verified++; gainXp(x.xp + PHOTO_XP); S.done++; toast(t('tVerified', { n: x.xp + PHOTO_XP })); }
    else if (state === 'done') { gainXp(x.xp); S.done++; toast(t('tDone', { n: x.xp })); }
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
    if (window.LNScene) LNScene.reset(); S.wait = 179; S.screen = 'drive'; S.booted = true;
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
    sound: function () { S.sound = !S.sound; if (S.sound) { ambientOn(); beep(880, .15); } else ambientOff(); renderAll(); toast(t(S.sound ? 'tSoundOn' : 'tSoundOff')); },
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
    obFinish: function () { var o = S.ov; startRoute(o.pick, { wake: o.wake, cond: o.cond }); },
    closeOv: function () {
      if (S.ov && S.ov.type === 'mission') clearInterval(missionT);
      if (S.cam) camClose();
      S.ov = null; S.booted = true; renderOv();
    },
    startMission: function () { openMission(); },
    complete: function () { pass('done'); },
    skip: function () { if (!S.stepping) pass('skip'); },
    skipFromMission: function () { pass('skip'); },
    camOpen: function () { var x = nowMission(); if (!x || !S.ov || S.ov.type !== 'mission') return; S.cam = { m: x, phase: 'starting', shot: '' }; camStart(); },
    camClose: function () { camClose(); },
    camShoot: function () { camShoot(); },
    camFlip: function () { if (!S.cam || S.cam.phase === 'checking') return; S.camFacing = S.camFacing === 'user' ? 'environment' : 'user'; camStart(); },
    camRetake: function () { if (S.cam) camStart(); },
    camRetry: function () { if (S.cam && S.cam.shot) camSend(S.cam.shot); },
    camFinish: function () { if (!S.cam || S.cam.verdict !== 'done') return; camClose(); pass('done', true); },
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
      S.route = buildRoute('english', { done: 3 }); if (window.LNScene) LNScene.reset(); S.wait = 179; S.screen = 'drive'; S.booted = false;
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
    if (S.cam) { camClose(); return true; }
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

  /* ───────── 시작 ───────── */
  if (inApp) document.documentElement.classList.add('in-app');
  /* 주소 끝에 #routines, #rank, #me, #drive 또는 #jensen 같은 루틴 이름을 붙이면 그 화면으로 바로 연다 */
  var hash = location.hash.slice(1);
  if (VIEWS[hash]) { S.screen = hash; S.booted = true; }
  else if (ROUTES[hash]) { S.screen = 'routines'; S.booted = true; S.ov = { type: 'detail', id: hash }; }
  else S.ov = { type: 'splash' };
  renderAll();
})();
