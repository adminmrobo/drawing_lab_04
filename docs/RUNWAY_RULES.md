# 런웨이 — AI에게 건네는 드로잉 규칙 v1.0

> 구조 먼저 그리기 연구실 04 · 디테일 편 · 1관 마지막 장. 페이지: https://adminmrobo.github.io/drawing_lab_04/runway.html

## 기준선

- 모든 인물은 20대 성인이다. 성인 비율(약 7두신)로 그린다.  
  `All characters are adult women in their twenties, adult proportions of about 7 heads tall.`
- 노출·속옷·몸에 비치는 옷, 특정 신체 부위 강조를 그리지 않는다.  
  `No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.`
- 학교 교복과 학교 옷 이름을 쓰지 않는다. 치마는 무릎 길이 이상.  
  `No school uniforms or school clothing; skirts at knee length or longer.`
- 실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.  
  `Not resembling any real person or famous character; no text, numbers or logos in the image.`

## 하루 · 형태 카드

고정값: 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈

1. 눈은 육각형 틀에서 시작한다.  
   1세트: `Shape the eye from a hexagon.`  
   2세트: `Shape each eye from a hexagon outline: flat top lid, angled corners, a shorter lower lid.`
2. 윗눈꺼풀 선이 가장 굵다.  
   1세트: `The upper lid line is the thickest.`  
   2세트: `The upper eyelid line is the darkest and thickest line on the face; the lower lid is a light short line.`
3. 하이라이트는 두 눈 모두 광원 쪽 같은 자리에.  
   1세트: `Highlights on the same side in both eyes.`  
   2세트: `Light from the upper left: one main highlight in the upper left of BOTH irises, in the same position.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a close-up camera on a tripod at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: waist-up shot, the face large and clearly visible.
Character: Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.
Outfit: white collared blouse.
Pose: looking straight at the camera.
PRIORITY DRAWING RULES — follow each one exactly:
1. Shape each eye from a hexagon outline: flat top lid, angled corners, a shorter lower lid.
2. The upper eyelid line is the darkest and thickest line on the face; the lower lid is a light short line.
3. Light from the upper left: one main highlight in the upper left of BOTH irises, in the same position.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 시아 · 표현 카드

고정값: 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이

1. 흰자 위쪽에는 윗눈꺼풀 그늘이 진다.  
   1세트: `The white of the eye is shaded under the upper lid.`  
   2세트: `The white of the eye is not pure white: a soft gray shadow under the upper lid across the top of the eye.`
2. 귀는 눈과 코 사이 높이, 코는 그림자 한 점.  
   1세트: `Ears between eye and nose height; the nose as one small shadow.`  
   2세트: `Ears from eye level down to nose level; the nose is one small shadow plus a tiny tip highlight.`
3. 입은 작게, 입꼬리로 표정을 만든다.  
   1세트: `A small mouth; expression lives in the corners.`  
   2세트: `Small mouth; expression comes from the mouth corners only — slight upturn, closed lips.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a close-up camera on a tripod at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: waist-up shot, the face large and clearly visible.
Character: Sia: woman in her twenties, long jet-black straight hair, no hair accessories, gray eyes, small silver earrings.
Outfit: black knit top with silver earrings.
Pose: slight three-quarter turn, looking at the camera.
PRIORITY DRAWING RULES — follow each one exactly:
1. The white of the eye is not pure white: a soft gray shadow under the upper lid across the top of the eye.
2. Ears from eye level down to nose level; the nose is one small shadow plus a tiny tip highlight.
3. Small mouth; expression comes from the mouth corners only — slight upturn, closed lips.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 모아 · 마감 카드

고정값: 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈

1. 머리카락은 큰 덩어리 몇 개로 먼저 나눈다.  
   1세트: `Hair starts as a few big masses.`  
   2세트: `Hair is first 4-6 large clumps growing from the whole scalp, then a few strands; no uniform thin lines.`
2. 정보량은 얼굴 > 머리 > 옷 순서로.  
   1세트: `Most detail on the face, less on hair, least on clothes.`  
   2세트: `Information density: the face has the most detail, the hair less, the clothes the least and simplest.`
3. 칠은 밑색 → 그림자 → 하이라이트 순서.  
   1세트: `Paint base color, then shadow, then highlight.`  
   2세트: `Coloring order: flat base color, one shadow layer, then a few highlights; no more than three steps per material.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a close-up camera on a tripod at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: waist-up shot, the face large and clearly visible.
Character: Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.
Outfit: cream blouse with a small ribbon.
Pose: tilting the head slightly, looking at the camera.
PRIORITY DRAWING RULES — follow each one exactly:
1. Hair is first 4-6 large clumps growing from the whole scalp, then a few strands; no uniform thin lines.
2. Information density: the face has the most detail, the hair less, the clothes the least and simplest.
3. Coloring order: flat base color, one shadow layer, then a few highlights; no more than three steps per material.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

규칙 속 숫자는 모두 예시값입니다.
