/* 루틴·인물·랭킹 자료. 문구는 { ko, en } 한 쌍으로 적는다. */
(function () {
  'use strict';
  var T = function (ko, en) { return { ko: ko, en: en }; };
  /* 미션: 시각, 아이콘, XP, 시연용 제한 시간(초), 간소화 루트에도 남길지, 이름, 도움말 */
  var m = function (time, icon, xp, dur, core, ko, en, hko, hen) {
    return { time: time, icon: icon, xp: xp, dur: dur, core: !!core, name: T(ko, en), hint: T(hko, hen) };
  };

  window.ROUTES = {
    english: {
      kind: 'theme', group: 'growth', icon: 'speech', wake: '07:00', days: 90,
      name: T('영어 회화', 'English conversation'),
      goal: T('영어로 편하게 대화하기', 'Speak English with ease'),
      line: T('듣기, 따라 말하기, 단어 외우기를 하루에 조금씩 나눠서 합니다.', 'Listening, shadowing and vocabulary, spread through the day in small pieces.'),
      missions: [
        m('07:00', 'water', 30, 60, 1, '물 500ml 마시기', 'Drink 500 ml of water', '일어나자마자 한 컵부터 마십니다.', 'Start with one glass right after waking.'),
        m('08:00', 'pulse', 50, 120, 0, '아침 운동 15분', '15-minute morning workout', '가볍게 땀이 날 정도면 충분합니다.', 'A light sweat is enough.'),
        m('09:00', 'headphones', 40, 120, 1, '영어 듣기 10분', '10 minutes of English listening', '자막 없이 한 번, 자막과 함께 한 번 듣습니다.', 'Once without subtitles, once with.'),
        m('12:30', 'stretch', 50, 180, 0, '스트레칭 3분', '3-minute stretch', '목과 어깨를 천천히 풉니다.', 'Loosen your neck and shoulders slowly.'),
        m('14:00', 'speech', 50, 120, 1, '따라 말하기 5분', '5 minutes of shadowing', '들리는 대로 소리 내어 따라 합니다.', 'Repeat aloud exactly what you hear.'),
        m('16:00', 'pencil', 50, 120, 0, '단어 20개 외우기', 'Memorize 20 words', '문장과 함께 외우면 오래 남습니다.', 'Words stick better inside a sentence.'),
        m('20:00', 'book', 60, 180, 1, '영어 책 20분 읽기', 'Read in English for 20 minutes', '모르는 단어는 표시만 하고 넘어갑니다.', 'Mark unknown words and keep going.')
      ]
    },
    jensen: {
      kind: 'person', group: 'person', person: 'jensen', icon: 'bolt', wake: '05:00', days: 90,
      name: T('젠슨 황의 하루', "Jensen Huang's day"),
      goal: T('주 7일 실행 습관 만들기', 'Build a seven-day habit of doing'),
      line: T('눈을 뜬 순간부터 잠들 때까지, 주 7일 일한다고 말해 온 사람의 하루입니다.', 'The day of someone who says he works from waking to sleeping, seven days a week.'),
      missions: [
        m('05:00', 'book', 20, 180, 1, '일어나서 30분 읽기', 'Wake up and read for 30 minutes', '침대에서 조용히 하루를 준비합니다.', 'Prepare for the day quietly in bed.'),
        m('06:00', 'target', 20, 120, 1, '오늘 가장 중요한 일 한 가지 정하기', "Pick today's single most important task", '하나만 고릅니다. 나머지는 그다음입니다.', 'Choose one. Everything else comes after.'),
        m('06:30', 'pulse', 50, 180, 0, '아침 운동 30분', '30-minute morning workout', '달리기나 근력 운동, 무엇이든 좋습니다.', 'Running or weights, either works.'),
        m('08:00', 'mail', 30, 120, 0, '받은 메일에 짧게 바로 답하기', 'Answer email briefly and at once', '길게 쓰지 않습니다. 직접 답합니다.', 'Keep it short. Reply yourself.'),
        m('09:00', 'code', 50, 180, 1, '가장 어려운 일부터 하기', 'Do the hardest work first', '오늘 정한 한 가지에 깊이 집중합니다.', "Go deep on the one task you picked."),
        m('14:00', 'people', 20, 120, 0, '팀에 직접 묻고 그 자리에서 정하기', 'Ask the team directly and decide on the spot', '보고를 기다리지 않고 바로 묻습니다.', "Don't wait for a report. Ask now."),
        m('18:00', 'decide', 20, 120, 1, '미뤄 둔 결정 정리하기', 'Clear postponed decisions', '오늘 안에 끝낼 결정을 끝냅니다.', "Close the decisions that can close today."),
        m('21:00', 'film', 50, 180, 0, '영화 한 편으로 쉬기', 'Rest with a film', '쉬는 시간도 일정에 넣습니다.', 'Rest belongs on the schedule too.')
      ]
    },
    musk: {
      kind: 'person', group: 'person', person: 'musk', icon: 'bolt', wake: '07:00', days: 60,
      name: T('일론 머스크의 하루', "Elon Musk's day"),
      goal: T('5분 단위로 하루 쓰기', 'Run the day in five-minute blocks'),
      line: T('하루를 5분 단위로 나누고, 가장 어려운 기술 문제에 시간을 먼저 씁니다.', 'He splits the day into five-minute blocks and spends them on the hardest engineering problem first.'),
      missions: [
        m('07:00', 'mail', 30, 120, 1, '급한 메일부터 확인하기', 'Check urgent email first', '가장 급한 문제 하나를 먼저 찾습니다.', 'Find the single most urgent problem.'),
        m('07:30', 'clock', 40, 120, 1, '하루를 5분 단위로 나누기', 'Split the day into 5-minute blocks', '빈칸 없이 채워 봅니다.', 'Fill it in without gaps.'),
        m('09:00', 'code', 60, 180, 1, '가장 어려운 기술 문제 풀기', 'Work on the hardest engineering problem', '방해받지 않는 시간을 먼저 확보합니다.', 'Protect uninterrupted time first.'),
        m('13:00', 'place', 40, 120, 0, '현장에서 직접 확인하기', 'Check it yourself on site', '보고서보다 눈으로 보는 것이 빠릅니다.', 'Seeing it beats reading about it.'),
        m('16:00', 'decide', 40, 120, 0, '문제를 기본 원리로 쪼개 보기', 'Break a problem down to first principles', '당연하다고 여긴 것부터 다시 묻습니다.', 'Question what you assumed was given.'),
        m('21:00', 'book', 40, 180, 1, '책 읽기', 'Read a book', '하루를 읽는 시간으로 닫습니다.', 'Close the day with reading.')
      ]
    },
    cook: {
      kind: 'person', group: 'person', person: 'cook', icon: 'sun', wake: '04:00', days: 60,
      name: T('팀 쿡의 하루', "Tim Cook's day"),
      goal: T('남보다 먼저 하루 시작하기', 'Start the day before everyone else'),
      line: T('새벽 4시쯤 일어나 고객이 보낸 메일부터 읽는 것으로 알려져 있습니다.', 'He is known for waking around 4 a.m. and reading customer email first.'),
      missions: [
        m('04:00', 'mail', 40, 120, 1, '일어나서 고객 메일 읽기', 'Wake up and read customer email', '쓰는 사람의 목소리를 먼저 듣습니다.', 'Hear from the people who use it first.'),
        m('05:00', 'dumbbell', 60, 180, 1, '운동 1시간', 'One-hour workout', '체육관에서 하루의 힘을 만듭니다.', 'Build the day\'s energy at the gym.'),
        m('06:30', 'target', 30, 120, 0, '오늘 할 일 세 가지 정하기', "Set today's three tasks", '세 가지를 넘기지 않습니다.', 'No more than three.'),
        m('10:00', 'people', 30, 120, 0, '현장 사람 이야기 듣기', 'Listen to people on the ground', '묻고, 끝까지 듣습니다.', 'Ask, then listen to the end.'),
        m('15:00', 'list', 30, 120, 1, '내일 할 일 미리 적어 두기', "Write tomorrow's tasks in advance", '내일 아침의 고민을 오늘 끝냅니다.', "Finish tomorrow morning's thinking today."),
        m('21:00', 'moon', 40, 120, 1, '일찍 잠자리에 들기', 'Go to bed early', '일찍 일어나려면 일찍 눕습니다.', 'Early mornings start the night before.')
      ]
    },
    altman: {
      kind: 'person', group: 'person', person: 'altman', icon: 'list', wake: '07:30', days: 60,
      name: T('샘 올트먼의 하루', "Sam Altman's day"),
      goal: T('오전을 가장 중요한 일에 쓰기', 'Give mornings to the most important work'),
      line: T('자신의 글에서 오전에는 회의를 잡지 않고, 할 일을 종이에 적는다고 밝혔습니다.', 'In his own writing he says he keeps mornings free of meetings and writes his lists on paper.'),
      missions: [
        m('07:30', 'coffee', 20, 60, 0, '에스프레소 한 잔으로 시작하기', 'Start with one espresso', '일어나자마자 한 잔, 그걸로 시작합니다.', 'One cup right after waking.'),
        m('08:00', 'pencil', 30, 120, 1, '종이에 오늘 할 일 적기', "Write today's list on paper", '적고, 끝내면 줄을 긋습니다.', 'Write it down, cross it off when done.'),
        m('08:30', 'code', 60, 180, 1, '회의 없이 가장 중요한 일 하기', 'Do the most important work, no meetings', '오전 몇 시간은 누구에게도 내주지 않습니다.', 'Give the first hours to no one.'),
        m('13:00', 'people', 30, 120, 0, '회의는 20분 안에 끝내기', 'Keep meetings under 20 minutes', '안건을 먼저 정하고 들어갑니다.', 'Set the agenda before you walk in.'),
        m('17:00', 'dumbbell', 50, 180, 0, '근력 운동하기', 'Lift weights', '일주일에 세 번이면 됩니다.', 'Three times a week is enough.'),
        m('22:30', 'moon', 40, 120, 1, '서늘하고 어두운 방에서 자기', 'Sleep in a cool, dark room', '잠을 줄여서 얻는 것은 없습니다.', 'Nothing is gained by cutting sleep.')
      ]
    },
    developer: {
      kind: 'theme', group: 'work', icon: 'code', wake: '08:00', days: 60,
      name: T('개발자', 'Developer'),
      goal: T('사이드 프로젝트 출시하기', 'Ship a side project'),
      line: T('집중 작업, 코드 리뷰, 공부를 하루에 한 번씩 꼭 넣습니다.', 'Deep work, code review and study, once each, every day.'),
      missions: [
        m('08:00', 'list', 20, 60, 1, '어제 남긴 메모 읽기', "Read yesterday's notes", '어디까지 했는지 5분 안에 떠올립니다.', 'Recall where you stopped within five minutes.'),
        m('09:00', 'code', 60, 180, 1, '알림 끄고 90분 집중 작업', '90 minutes of focus, notifications off', '메신저와 메일을 모두 닫습니다.', 'Close chat and mail entirely.'),
        m('11:00', 'people', 30, 120, 0, '코드 리뷰 2건 하기', 'Review two pull requests', '고칠 점과 함께 좋은 점도 적습니다.', 'Note what is good as well as what to fix.'),
        m('14:00', 'book', 30, 120, 0, '기술 문서 20분 읽기', 'Read technical docs for 20 minutes', '쓰고 있는 도구의 공식 문서부터 읽습니다.', 'Start with the official docs of the tools you use.'),
        m('16:00', 'branch', 50, 180, 1, '사이드 프로젝트에 커밋 1개', 'One commit to your side project', '작아도 매일 하나를 남깁니다.', 'Small is fine. One every day.'),
        m('21:00', 'pencil', 20, 60, 0, '오늘 배운 것 세 줄 적기', 'Write three lines on what you learned', '내일의 내가 읽을 메모입니다.', 'A note for tomorrow\'s you.')
      ]
    },
    founder: {
      kind: 'theme', group: 'work', icon: 'target', wake: '06:30', days: 90,
      name: T('창업가', 'Founder'),
      goal: T('첫 매출 100만 원 만들기', 'Reach the first ₩1,000,000 in sales'),
      line: T('숫자를 확인하고, 고객과 이야기하고, 가장 중요한 일을 먼저 합니다.', 'Check the numbers, talk to customers, do the most important thing first.'),
      missions: [
        m('06:30', 'news', 20, 60, 1, '어제 숫자 확인하기', "Check yesterday's numbers", '매출, 방문, 문의 세 가지만 봅니다.', 'Just three: sales, visits, inquiries.'),
        m('08:00', 'speech', 50, 180, 1, '고객 한 명과 통화하기', 'Call one customer', '왜 샀는지, 왜 안 샀는지 묻습니다.', 'Ask why they bought, or why not.'),
        m('10:00', 'code', 60, 180, 1, '가장 중요한 일 90분', '90 minutes on the most important task', '급한 일이 아니라 중요한 일을 합니다.', 'Important, not merely urgent.'),
        m('15:00', 'people', 40, 120, 0, '새로운 사람 한 명에게 연락하기', 'Reach out to one new person', '소개를 부탁하는 것도 좋습니다.', 'Asking for an introduction counts.'),
        m('18:00', 'list', 30, 120, 0, '이번 주 지표 정리하기', "Tidy this week's metrics", '지난주와 나란히 놓고 봅니다.', 'Put it next to last week.'),
        m('22:00', 'pencil', 20, 60, 1, '내일 할 일 세 가지 적기', "Write tomorrow's three tasks", '세 가지가 넘으면 줄입니다.', 'If there are more than three, cut.')
      ]
    },
    fitness: {
      kind: 'theme', group: 'health', icon: 'dumbbell', wake: '06:30', days: 60,
      name: T('체력 기르기', 'Build stamina'),
      goal: T('쉬지 않고 5km 달리기', 'Run 5 km without stopping'),
      line: T('달리기와 근력 운동, 그리고 먹는 것을 하루 일정에 넣습니다.', 'Running, strength work and eating well, all on the schedule.'),
      missions: [
        m('06:30', 'water', 20, 60, 1, '물 한 잔 마시기', 'Drink a glass of water', '운동 전에 먼저 마십니다.', 'Before you exercise.'),
        m('07:00', 'pulse', 60, 180, 1, '아침 달리기 20분', '20-minute morning run', '옆 사람과 말할 수 있는 속도로 뜁니다.', 'At a pace you could talk at.'),
        m('08:00', 'coffee', 30, 120, 0, '단백질 챙긴 아침 먹기', 'Eat a breakfast with protein', '달걀 두 개면 충분합니다.', 'Two eggs will do.'),
        m('13:00', 'place', 30, 120, 0, '점심 뒤 10분 걷기', '10-minute walk after lunch', '계단으로 돌아오면 더 좋습니다.', 'Take the stairs back if you can.'),
        m('19:00', 'dumbbell', 60, 180, 1, '근력 운동 30분', '30 minutes of strength training', '하체, 등, 가슴 중 하나만 고릅니다.', 'Pick one: legs, back or chest.'),
        m('22:00', 'stretch', 30, 120, 0, '스트레칭 10분', '10-minute stretch', '오늘 쓴 근육을 천천히 풉니다.', 'Slowly release what you worked today.')
      ]
    },
    sleep: {
      kind: 'theme', group: 'health', icon: 'moon', wake: '07:00', days: 30,
      name: T('수면 개선', 'Better sleep'),
      goal: T('매일 같은 시간에 자고 일어나기', 'Sleep and wake at the same time daily'),
      line: T('아침 햇빛부터 밤에 불을 끄는 시각까지, 잠을 위한 하루입니다.', 'A day arranged around sleep, from morning light to lights out.'),
      missions: [
        m('07:00', 'clock', 30, 60, 1, '같은 시간에 일어나기', 'Get up at the same time', '주말에도 한 시간 넘게 늦추지 않습니다.', 'No more than an hour later, even on weekends.'),
        m('07:30', 'sun', 40, 120, 1, '아침 햇빛 10분 쬐기', '10 minutes of morning light', '창가도 좋고, 밖이면 더 좋습니다.', 'By a window is fine, outdoors is better.'),
        m('14:00', 'coffee', 30, 60, 1, '카페인 끊기', 'Stop caffeine', '오후 2시 뒤로는 마시지 않습니다.', 'None after 2 p.m.'),
        m('19:30', 'place', 30, 120, 0, '저녁에 가볍게 걷기', 'Take a light evening walk', '숨이 차지 않을 만큼만 걷습니다.', 'Easy enough to breathe normally.'),
        m('21:30', 'phoneOff', 50, 120, 1, '화면 끄기', 'Turn screens off', '휴대폰은 침대에서 먼 곳에 둡니다.', 'Leave the phone far from the bed.'),
        m('22:30', 'moon', 40, 120, 1, '불 끄고 눕기', 'Lights out', '방은 서늘하고 어둡게 합니다.', 'Keep the room cool and dark.')
      ]
    },
    focus: {
      kind: 'theme', group: 'growth', icon: 'target', wake: '07:30', days: 30,
      name: T('집중력 기르기', 'Sharper focus'),
      goal: T('한 가지 일에 50분 집중하기', 'Stay on one task for 50 minutes'),
      line: T('휴대폰을 멀리 두고, 한 번에 한 가지 일만 하는 연습입니다.', 'Practice keeping the phone away and doing one thing at a time.'),
      missions: [
        m('07:30', 'phoneOff', 40, 120, 1, '휴대폰 없이 30분 보내기', '30 minutes without your phone', '일어나서 바로 화면을 보지 않습니다.', "Don't look at a screen right after waking."),
        m('09:00', 'target', 50, 180, 1, '가장 중요한 일 25분 집중', '25 focused minutes on the top task', '타이머를 켜고 다른 창은 닫습니다.', 'Start a timer and close other windows.'),
        m('11:30', 'mail', 30, 120, 0, '알림은 모아서 한 번에 확인', 'Check notifications in one batch', '정해 둔 시간에만 봅니다.', 'Only at the time you set.'),
        m('13:00', 'place', 30, 120, 0, '점심 뒤 10분 걷기', '10-minute walk after lunch', '이어폰 없이 걷습니다.', 'Without earphones.'),
        m('15:00', 'code', 60, 180, 1, '한 가지 일 50분 하기', '50 minutes on a single task', '중간에 딴생각이 나면 종이에 적어 둡니다.', 'If your mind wanders, park it on paper.'),
        m('21:00', 'book', 40, 180, 0, 'SNS 대신 20분 읽기', 'Read for 20 minutes instead of scrolling', '종이책이면 더 좋습니다.', 'A paper book is better.')
      ]
    }
  };

  /* 컨디션이 좋은 날에만 붙는 마지막 미션 */
  window.BONUS_MISSION = m('', 'pencil', 40, 60, 0, '오늘 하루 세 줄로 돌아보기', 'Look back on today in three lines', '잘한 것 하나, 아쉬운 것 하나, 내일 할 것 하나.', 'One win, one miss, one thing for tomorrow.');

  window.PEOPLE = {
    jensen: {
      name: T('젠슨 황', 'Jensen Huang'), role: T('엔비디아 창업자, CEO', 'Founder and CEO, NVIDIA'),
      photo: 'img/jensen.jpg', face: 'img/jensen-face.jpg', route: 'jensen',
      facts: [[T('05:00', '05:00'), T('기상', 'Wake')], [T('주 7일', '7 days'), T('일하는 날', 'Working week')], [T('한 가지', 'One'), T('먼저 정하는 일', 'Task picked first')]],
      taken: T('2026년 4월 30일, 스탠퍼드대', 'April 30, 2026, Stanford University')
    },
    musk: {
      name: T('일론 머스크', 'Elon Musk'), role: T('테슬라, 스페이스X CEO', 'CEO, Tesla and SpaceX'),
      photo: 'img/musk.jpg', face: 'img/musk-face.jpg', route: 'musk',
      facts: [[T('07:00', '07:00'), T('기상', 'Wake')], [T('5분', '5 min'), T('일정 단위', 'Schedule block')], [T('기술 문제', 'Engineering'), T('먼저 쓰는 시간', 'Comes first')]],
      taken: T('2026년 5월 20일', 'May 20, 2026')
    },
    cook: {
      name: T('팀 쿡', 'Tim Cook'), role: T('애플 CEO', 'CEO, Apple'),
      photo: 'img/cook.jpg', face: 'img/cook-face.jpg', route: 'cook',
      facts: [[T('04:00', '04:00'), T('기상', 'Wake')], [T('고객 메일', 'Customer mail'), T('가장 먼저 읽는 것', 'Read first')], [T('1시간', '1 hour'), T('아침 운동', 'Morning workout')]],
      taken: T('2026년 9월 20일, 뉴욕', 'September 20, 2026, New York')
    },
    altman: {
      name: T('샘 올트먼', 'Sam Altman'), role: T('오픈AI CEO', 'CEO, OpenAI'),
      photo: 'img/altman.jpg', face: 'img/altman-face.jpg', route: 'altman',
      facts: [[T('오전', 'Mornings'), T('회의 없는 시간', 'No meetings')], [T('종이', 'Paper'), T('할 일을 적는 곳', 'Where lists go')], [T('20분', '20 min'), T('회의 길이', 'Meeting length')]],
      taken: T('2025년 4월 11일, TED', 'April 11, 2025, TED')
    }
  };

  /* 사진 출처 (위키미디어 공용). README의 표와 같은 내용이다. */
  window.CREDITS = [
    { who: 'jensen', file: 'Jensen huang stanford 2026-04-30 006.jpg', author: 'Anders Eidesvik', license: 'CC BY 4.0', use: T('큰 사진', 'Large photo') },
    { who: 'jensen', file: 'Jensen huang stanford 2026-04-30 009 (cropped).jpg', author: 'Anders Eidesvik', license: 'CC BY 4.0', use: T('얼굴 사진', 'Face photo') },
    { who: 'musk', file: 'Elon onstage tonight (55284153690).jpg', author: 'Steve Jurvetson', license: 'CC BY 4.0', use: T('큰 사진', 'Large photo') },
    { who: 'musk', file: 'Elon Musk attends the “New Golden Age” summit P20261008DT-0973 (55585483691) (cropped).jpg', author: 'The White House', license: 'Public domain', use: T('얼굴 사진', 'Face photo') },
    { who: 'cook', file: 'Tim Cook with Ursula von der Leyen in New York City - 2026 (cropped).jpg', author: 'Dati Bendo / European Union', license: 'CC BY 4.0', use: T('큰 사진, 얼굴 사진', 'Large and face photo') },
    { who: 'altman', file: 'Sam Altman speaking at TED.jpg', author: 'Steve Jurvetson', license: 'CC BY 2.0', use: T('큰 사진, 얼굴 사진', 'Large and face photo') }
  ];

  window.GROUPS = [
    { id: 'person', icon: 'person', name: T('닮고 싶은 사람', 'Someone to follow'), desc: T('그 사람의 하루를 따라 해 봅니다', "Try that person's day") },
    { id: 'work', icon: 'code', name: T('일', 'Work'), desc: T('직업에 맞춘 하루', 'A day shaped by your job') },
    { id: 'health', icon: 'pulse', name: T('건강', 'Health'), desc: T('몸과 잠을 먼저 챙깁니다', 'Body and sleep first') },
    { id: 'growth', icon: 'book', name: T('성장', 'Growth'), desc: T('배우고 집중하는 습관', 'Habits for learning and focus') }
  ];

  window.RANK = [
    { name: T('현우', 'Hyunwoo'), lv: 9, streak: 12, score: 2840 },
    { name: T('지민', 'Jimin'), lv: 9, streak: 10, score: 2760 },
    { name: T('서연', 'Seoyeon'), lv: 8, streak: 9, score: 2680 },
    { name: T('민준', 'Minjun'), lv: 9, streak: 12, score: 2480 },
    { name: T('2조', 'Team 2'), lv: 7, streak: 14, score: 2410, me: true },
    { name: T('하윤', 'Hayoon'), lv: 7, streak: 8, score: 2380 },
    { name: T('도현', 'Dohyun'), lv: 6, streak: 5, score: 2210 },
    { name: T('수아', 'Sua'), lv: 6, streak: 3, score: 1990 }
  ];

  window.BADGES = [
    { icon: 'flame', name: T('7일 연속', '7-day streak'), on: true },
    { icon: 'sun', name: T('일찍 일어나기', 'Early riser'), on: true },
    { icon: 'book', name: T('책 읽는 사람', 'Reader'), on: true },
    { icon: 'clock', name: T('머스크의 하루', "Musk's day"), on: true },
    { icon: 'dumbbell', name: T('운동 30회', '30 workouts'), on: true },
    { icon: 'target', name: T('미션 전부 완료', 'Perfect day'), on: true },
    { icon: 'bolt', name: T('젠슨 황의 하루', "Jensen's day"), on: true },
    { icon: 'trophy', name: T('골드 리그', 'Gold league'), on: true },
    { icon: 'calendar', name: T('30일 연속', '30-day streak'), on: false },
    { icon: 'flag', name: T('목적지 도착', 'First arrival'), on: false },
    { icon: 'gem', name: T('다이아 리그', 'Diamond league'), on: false },
    { icon: 'crown', name: T('리그 1위', 'League champion'), on: false }
  ];
})();
