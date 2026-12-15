# 라이프 내비게이션 (Life Navigation)

하루 일과를 길 안내처럼 따라가는 루틴 앱입니다.
닮고 싶은 사람이나 목표를 목적지로 정하면, 오늘 할 일이 도로 위 정류장으로 놓이고 내비게이션이 다음 할 일을 알려 줍니다.

- 웹: https://lifenavigation.netlify.app
- 안드로이드 앱: [LifeNavigation.apk 내려받기](https://github.com/jbh99/life-navigation/releases/latest/download/LifeNavigation.apk) (사이트의 "안드로이드 앱 받기"와 같은 파일)

![화면 네 장: 주행, 루틴 고르기, 인물 루틴, 순위](docs/screens.png)

## 이렇게 씁니다

1. **목적지 고르기** — 젠슨 황, 일론 머스크, 팀 쿡, 샘 올트먼의 하루나 영어·개발자·창업·운동·수면·집중 루틴 가운데 하나를 고릅니다.
2. **내 조건 맞추기** — 일어나는 시간과 오늘 컨디션을 넣으면 일정이 그 시간에 맞춰 밀리고, 컨디션이 낮은 날은 꼭 필요한 일만 남습니다.
3. **주행** — 지도 위 내 위치가 다음 할 일로 움직입니다. 시작 시간이 다가오면 10초 전 알림, 5초 카운트다운이 뜨고, 시간이 지나면 화면이 10초 동안 잠깁니다.
4. **도착** — 할 일을 모두 끝내면 도착 화면과 함께 경험치가 쌓이고 순위가 오릅니다.

주행 화면 오른쪽 위 "시연 도구"를 누르면 하루를 기다리지 않고 알림·잠금·도착 화면을 바로 볼 수 있습니다. 한국어와 영어를 지원합니다.

## 폴더 구성

```
site/        웹 화면 전체 (빌드 과정 없음, 이 폴더가 그대로 배포됩니다)
  index.html
  css/app.css
  js/icons.js   선 아이콘
  js/data.js    루틴, 인물, 사진 출처
  js/app.js     화면과 동작
  img/ fonts/ icons/
  download/LifeNavigation.apk
android/     같은 화면을 담은 안드로이드 앱 (웹뷰, 외부 라이브러리 없음)
tools/       사진 자르기 스크립트
docs/        README 그림
```

안드로이드 앱은 빌드할 때 `site/` 폴더를 통째로 앱 안에 넣습니다. 그래서 인터넷이 없어도 열리고, 화면을 고친 뒤에는 앱만 다시 빌드하면 됩니다.

## 내 컴퓨터에서 열기

```
cd site
python -m http.server 8799
```

브라우저에서 http://127.0.0.1:8799 를 엽니다. 휴대폰 크기로 보면 앱 화면만, 넓은 화면에서는 소개 글과 함께 보입니다.

주소 뒤에 `#drive` `#routines` `#rank` `#me` 를 붙이면 해당 탭으로, `#jensen` 처럼 루틴 이름을 붙이면 그 루틴 소개로 바로 들어갑니다.

## 안드로이드 앱 빌드

JDK 17 이상과 Android SDK(플랫폼 36)가 필요합니다.

```
cd android
./gradlew assembleRelease
```

결과물은 `android/app/build/outputs/apk/release/` 에 생깁니다.
서명 정보(`android/keystore.properties`, `*.jks`)는 저장소에 올리지 않습니다. 이 파일이 없으면 서명 없는 APK가 만들어지므로, 직접 만든 키로 `keystore.properties` 를 채워 주세요.

```
storeFile=../../내키.jks
storePassword=...
keyAlias=...
keyPassword=...
```

## 디자인

도로 표지판에서 가져왔습니다. 초록 안내 표지판, 아스팔트색 글자, 노란 차선, 경고 표지의 빨강만 씁니다.
숫자와 영문은 미국 고속도로 표지 글꼴을 이은 Overpass, 한글은 Gothic A1 입니다. 두 글꼴 모두 SIL Open Font License 로 `site/fonts/` 에 들어 있습니다.

## 사진 출처

모두 위키미디어 공용(Wikimedia Commons)에서 가져와 크기에 맞게 잘랐습니다.

| 인물 | 원본 파일 | 찍은 사람 | 라이선스 |
| --- | --- | --- | --- |
| 젠슨 황 | Jensen huang stanford 2026-04-30 006.jpg, 009 (cropped).jpg | Anders Eidesvik | CC BY 4.0 |
| 일론 머스크 | Elon onstage tonight (55284153690).jpg | Steve Jurvetson | CC BY 4.0 |
| 일론 머스크 (얼굴) | Elon Musk attends the “New Golden Age” summit P20261008DT-0973 (cropped).jpg | The White House | 퍼블릭 도메인 |
| 팀 쿡 | Tim Cook with Ursula von der Leyen in New York City - 2026 (cropped).jpg | Dati Bendo / European Union | CC BY 4.0 |
| 샘 올트먼 | Sam Altman speaking at TED.jpg | Steve Jurvetson | CC BY 2.0 |

앱 안에서는 "나" 탭의 "사진 출처"에서 같은 내용을 볼 수 있습니다.

## 알아 둘 점

- 인물 루틴은 인터뷰와 기사에 나온 내용을 바탕으로 다시 짠 예시입니다. 본인이 확인한 실제 일정표가 아니며, 이 앱은 해당 인물이나 회사와 관계가 없습니다.
- 프로토타입입니다. 순위와 다른 사용자는 예시 데이터이고, 서버가 없어 기록을 어디로도 보내지 않습니다. 화면을 새로 열면 진행 상황은 처음으로 돌아갑니다.
