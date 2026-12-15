# 라이프 내비게이션 (Life Navigation)

하루 일과를 내비게이션처럼 따라가는 루틴 앱이에요.
따라 하고 싶은 사람이나 목표를 고르면 오늘 할 일이 3D 지도 위 경로로 깔리고, 다음 할 일을 차례로 알려줘요.

- 웹: https://lifenavigation.netlify.app
- 안드로이드 앱: [LifeNavigation.apk](https://github.com/jbh99/life-navigation/releases/latest/download/LifeNavigation.apk)

![시작 화면, 주행 화면, 루틴 목록, 인물 루틴](docs/screens.png)

## 쓰는 법

1. 루틴을 골라요. 젠슨 황, 일론 머스크, 팀 쿡, 샘 올트먼의 하루와 영어, 개발, 창업, 운동, 수면, 집중 루틴이 있어요.
2. 일어나는 시간과 오늘 컨디션을 넣으면 일정이 거기에 맞춰져요. 컨디션이 안 좋은 날은 꼭 필요한 미션만 남아요.
3. 지도에서 내 위치가 다음 미션으로 움직여요. 시작 10초 전에 알림이 뜨고, 놓치면 화면이 10초 동안 잠겨요.
4. 다 끝내면 도착 화면이 뜨고 XP와 순위가 올라요.

지도 오른쪽 아래 재생 버튼을 누르면 기다리지 않고 알림, 잠금, 도착 화면을 볼 수 있어요. 한국어와 영어를 지원해요.

## 폴더 구성

```
site/        웹 화면 전체 (빌드 과정 없음, 이 폴더가 그대로 배포돼요)
  index.html
  css/app.css
  js/icons.js   선 아이콘
  js/scene.js   3D 지도 (three.js)
  js/data.js    루틴, 인물, 사진 출처
  js/app.js     화면과 동작
  vendor/three.min.js
  img/ fonts/ icons/
  download/LifeNavigation.apk
android/     같은 화면을 담은 안드로이드 앱 (웹뷰, 외부 라이브러리 없음)
tools/       사진 자르기 스크립트
docs/        README 그림
```

안드로이드 앱은 빌드할 때 `site/` 폴더를 통째로 앱 안에 넣어요. 인터넷이 없어도 열리고, 화면을 고친 뒤에는 앱만 다시 빌드하면 돼요.

## 내 컴퓨터에서 열기

```
cd site
python -m http.server 8799
```

브라우저에서 http://127.0.0.1:8799 를 열면 돼요. 휴대폰 크기에서는 앱 화면만, 넓은 화면에서는 소개 글이 같이 보여요.

주소 뒤에 `#drive` `#routines` `#rank` `#me` 를 붙이면 해당 탭이, `#jensen` 처럼 루틴 이름을 붙이면 그 루틴 소개가 바로 열려요.

## 안드로이드 앱 빌드

JDK 17 이상과 Android SDK(플랫폼 36)가 필요해요.

```
cd android
./gradlew assembleRelease
```

결과물은 `android/app/build/outputs/apk/release/` 에 생겨요.
서명 정보(`android/keystore.properties`, `*.jks`)는 저장소에 없어요. 이 파일이 없으면 서명 없는 APK가 만들어지니까 직접 만든 키로 `keystore.properties` 를 채워 주세요.

```
storeFile=../../내키.jks
storePassword=...
keyAlias=...
keyPassword=...
```

## 화면 구성

실제 내비게이션 앱 화면을 따랐어요. 위에는 다음 미션 안내, 가운데는 three.js로 그린 3D 지도, 아래에는 도착 시간과 남은 미션이 있어요.
WebGL을 못 쓰는 기기에서는 지도 대신 일정 목록이 나와요.

- three.js r149 (MIT), `site/vendor/` 에 포함
- Pretendard (SIL Open Font License), `site/fonts/` 에 포함

## 사진 출처

모두 위키미디어 공용(Wikimedia Commons)에서 가져와서 크기에 맞게 잘랐어요.

| 인물 | 원본 파일 | 찍은 사람 | 라이선스 |
| --- | --- | --- | --- |
| 젠슨 황 | Jensen huang stanford 2026-04-30 006.jpg, 009 (cropped).jpg | Anders Eidesvik | CC BY 4.0 |
| 일론 머스크 | Elon onstage tonight (55284153690).jpg | Steve Jurvetson | CC BY 4.0 |
| 일론 머스크 (얼굴) | Elon Musk attends the “New Golden Age” summit P20261008DT-0973 (cropped).jpg | The White House | 퍼블릭 도메인 |
| 팀 쿡 | Tim Cook with Ursula von der Leyen in New York City - 2026 (cropped).jpg | Dati Bendo / European Union | CC BY 4.0 |
| 샘 올트먼 | Sam Altman speaking at TED.jpg | Steve Jurvetson | CC BY 2.0 |

앱에서는 내 정보 탭의 사진 출처에서 볼 수 있어요.

## 알아 둘 점

- 인물 루틴은 인터뷰와 기사에 나온 내용을 참고해서 만든 예시예요. 본인이 확인한 일정이 아니고, 이 앱은 해당 인물이나 회사와 관계가 없어요.
- 프로토타입이에요. 순위와 다른 사용자는 예시 데이터고, 서버가 없어서 기록을 어디로도 보내지 않아요. 화면을 새로 열면 진행 상황은 처음으로 돌아가요.
