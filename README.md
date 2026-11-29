**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 04 · 디테일 편 — 육각형 하나, 덩어리 몇 개

눈을 육각형 하나에서, 머리카락을 덩어리 몇 개에서 시작해 눈·눈 칠하기·표정·코·귀·입·머리카락의 디테일을 실험으로 익히고, 부위마다 그려 넣을 양을 맞춘 AI 디테일 문장과 부분 수정으로 옮겨 봅니다. 디테일 실패 8종 진단과 실전 연습장까지.

- 사이트: https://adminmrobo.github.io/drawing_lab_04/
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 구성
| 부 | 페이지 | 내용 |
|---|---|---|
| 목차 | `index.html` | 세 줄 요약, 편 목록, 전체 흐름, 한눈에 보는 디테일 기준값, 등장인물, 원리와 출처 |
| 1부 | `01_eye_shape.html` | 눈의 모양 — 육각형 밑그림, 각막·홍채·동공, 공 위의 눈, 선 밀도 (모델 모아) |
| 2부 | `02_eye_paint.html` | 눈 칠하기와 표정 — 흰자 색, 곱하기·더하기 레이어, 눈썹과 눈 뜬 정도, 같은 눈 다른 입 (모델 하루) |
| 3부 | `03_nose_ear_mouth.html` | 코·귀·입 — 코 정보량, 귀 자리와 각도별 너비, 위 이 一·아래 이 U, 보이지 않는 어금니 (시아·박사) |
| 4부 | `04_hair.html` | 머리카락 — 부피, 덩어리 나누기, 나는 자리와 흐름, 다발 굵기 섞기 (하루·시아·모아) |
| 5부 | `05_ai_detail.html` | AI로 디테일 살리기 — 디테일 문장, 칠하기 문장, 부위만 가림 영역, 화풍별 남길 구조 |
| 6부 | `06_failure_lab.html` | 실패 사례 실험실 — 진단 순서, 실패 8종, 나이 쏠림 |
| 7부 | `practice/index.html` | 실전 연습장 — 눈 작업대, 표정 조합판, 디테일 문장 공방, 진단 데스크 |

## 원리와 출처
그리기 원리는 KawaiiSensei 『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1장 「顔を描こう」(p.12~46)를 참고해 정리했습니다. 얼굴 전체 비율은 앞 편 [03 얼굴 편](https://adminmrobo.github.io/drawing_lab_03/)에서 다뤘으므로 이 편은 부위의 디테일만 다룹니다. 그 밖의 출처(Porter·Duff 1984, W3C 혼합 모드 2015, RePaint 2022, 잠재 확산 모델 2022)는 각 페이지 바닥글에 있습니다. 비율·각도·색 숫자는 모두 설명용 예시값입니다.

## 빌드와 점검
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
작성 방침: `docs/WRITING_POLICY.md` · 그림 요청문: `docs/image_requests/`(표지·본문·실패 36장, v1.2 단계 그림 10장 포함), `docs/image_requests_make/`(비교 12장), `docs/image_requests_drill/`(연습 과제 36장, v1.2 추가 22장 포함) · 받은 그림 설명은 `build/img_notes.py` · 페르소나 검사: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 04 · Detail Part — One Hexagon, a Few Masses

Learn the details of eyes, eye painting, expressions, the nose, ears, mouth, and hair through experiments — starting from one hexagon for the eyes and a few masses for the hair — then carry them over to AI detail sentences that set the amount to draw for each part, and partial edits. Includes diagnosis of 8 detail failure types and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_04/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six translations.

- To choose: Use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is supported, you are moved to that language version. Opening a translated address opens it as is.
- Append `?lang=en` (or similar) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Structure
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, detail reference values at a glance, characters, principles and sources |
| Part 1 | `01_eye_shape.html` | Eye shape — hexagon base sketch, cornea/iris/pupil, eyes on a sphere, line density (Model: Moa) |
| Part 2 | `02_eye_paint.html` | Eye painting and expressions — eye white color, multiply and add layers, eyebrows and eye openness, same eyes different mouth (Model: Haru) |
| Part 3 | `03_nose_ear_mouth.html` | Nose, ears, mouth — nose information volume, ear placement and width by angle, upper teeth 一 and lower teeth U, hidden molars (Sia and the Doctor) |
| Part 4 | `04_hair.html` | Hair — volume, dividing into masses, growth position and flow, mixing strand thickness (Haru, Sia, Moa) |
| Part 5 | `05_ai_detail.html` | Adding detail with AI — detail sentences, painting sentences, occlusion regions for parts only, what structure to keep per art style |
| Part 6 | `06_failure_lab.html` | Failure lab — diagnosis order, eight failure types, age drift |
| Part 7 | `practice/index.html` | Practice workshop — Eye Bench, Expression Board, Detail Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are organized based on KawaiiSensei's 『いいトコどり! 人物パーツの描き方』 (Mynavi Publishing, 2023), Chapter 1 "顔を描こう" (pp. 12–46). Overall face proportions were covered in the previous part [03 Faces](https://adminmrobo.github.io/drawing_lab_03/), so this part only covers details of individual parts. Other sources (Porter & Duff 1984, W3C blend modes 2015, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion, angle, and color numbers are example values for illustration.

## Build and Checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · Image requests: `docs/image_requests/` (cover, body, and failure images, 36 total, including 10 step images from v1.2), `docs/image_requests_make/` (12 comparison images), `docs/image_requests_drill/` (36 practice assignment images, including 22 added in v1.2) · Image notes from received images: `build/img_notes.py` · Persona review: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun. Character images: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 绘画实验室 04 · 细节篇——一个六边形，几个块面

从一个六边形开始画眼睛，从几个团块开始画头发，通过实验学习眼睛·眼睛上色·表情·鼻·耳·嘴·头发的细节，并把每个部位该加多少量对齐成 AI 细节句，再用局部修改来实践。包括细节失败8种诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_04/index.zh.html
- 作者 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到该语言版本。直接打开翻译版地址则原样打开。
- 在网址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 构成
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话摘要、各篇列表、整体流程、一目了然的细节基准值、登场人物、原理与出处 |
| 第1部 | `01_eye_shape.html` | 眼睛形状 — 六边形草稿、角膜·虹膜·瞳孔、球体上的眼睛、线条密度（模特 茉雅） |
| 第2部 | `02_eye_paint.html` | 眼睛上色与表情 — 眼白颜色、相乘·相加图层、眉毛与睁眼程度、同样的眼不同的嘴（模特 小夏） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻·耳·嘴 — 鼻子信息量、耳朵位置与各角度宽度、上牙一·下牙U、看不见的臼齿（西娅·博士） |
| 第4部 | `04_hair.html` | 头发 — 体积、团块划分、生长位置与走向、发束粗细混合（小夏·西娅·茉雅） |
| 第5部 | `05_ai_detail.html` | 用AI让细节活起来 — 细节句、上色句、仅遮挡区域、各画风需保留的结构 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 眼睛工作台、表情组合板、细节句工坊、诊断台 |

## 原理与出处
绘画原理参考了KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12～46）整理而成。整张脸的比例已在前篇[03 脸部篇](https://adminmrobo.github.io/drawing_lab_03/)中讲过，本篇只讲部位细节。其他出处（Porter·Duff 1984、W3C混合模式2015、RePaint 2022、潜在扩散模型2022）见各页页脚。比例·角度·颜色数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 图片请求：`docs/image_requests/`（封面·正文·失败共36张，含v1.2阶段图10张），`docs/image_requests_make/`（对比12张），`docs/image_requests_drill/`（练习题36张，含v1.2新增22张） · 收到的图片说明见 `build/img_notes.py` · 人设检查：`docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

角色名称·设定·图片未经版权所有者安相善许可不得使用。角色图：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室04 ・ディテール編 — 六角形ひとつ、かたまりいくつか

目は六角形一つから、髪は塊いくつかから始めて、目・目の塗り・表情・鼻・耳・口・髪のディテールを実験で身につけ、部位ごとに描き込む量をそろえた AI のディテール文と、部分修正への移し方を学びます。ディテールの失敗8種の診断と実戦練習場まで。

- サイト: https://adminmrobo.github.io/drawing_lab_04/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え: 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 直接見る |
|---|---|---|
| 한국어 | `index.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接見る](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行要約、編の一覧、全体の流れ、一目でわかるディテールの基準値、登場人物、原理と出典 |
| 第1部 | `01_eye_shape.html` | 目の形 — 六角形の下描き、角膜・虹彩・瞳孔、球の上の目、線の密度（モデル モア） |
| 第2部 | `02_eye_paint.html` | 目の塗りと表情 — 白目の色、乗算・加算のレイヤー、眉と目の開き、同じ目・違う口（モデル ハル） |
| 第3部 | `03_nose_ear_mouth.html` | 鼻・耳・口 — 鼻の情報量、耳の位置と角度ごとの幅、上の歯は一・下の歯はU、見えない奥歯（シア・博士） |
| 第4部 | `04_hair.html` | 髪 — 量感、塊の分け方、生える位置と流れ、束の太さの混ぜ方（ハル・シア・モア） |
| 第5部 | `05_ai_detail.html` | AIでディテールを生かす — ディテール文、塗りの文、部分だけの隠れた領域、画風ごとに残す構造 |
| 第6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏り |
| 第7部 | `practice/index.html` | 実戦練習場 — 目の作業台、表情組み合わせ板、ディテール文の工房、診断デスク |

## 原理と出典
描き方の原理は KawaiiSensei『いいトコどり! 人物パーツの描き方』（マイナビ出版, 2023）第1章「顔を描こう」（p.12〜46）を参考に整理しました。顔全体の比率は前の編 [03 顔の編](https://adminmrobo.github.io/drawing_lab_03/) で扱ったので、この編は部位のディテールだけを扱います。そのほかの出典（Porter・Duff 1984、W3C ブレンドモード 2015、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率・角度・色の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針: `docs/WRITING_POLICY.md` · 絵の依頼文: `docs/image_requests/`（表紙・本文・失敗36枚、v1.2 の段階の絵10枚を含む）、`docs/image_requests_make/`（比較12枚）、`docs/image_requests_drill/`（練習課題36枚、v1.2 追加の22枚を含む） · 受け取った絵の説明は `build/img_notes.py` · ペルソナ検査: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilishni avval chizish laboratoriyasi 04 · Detal qismi — bitta olti burchak, bir nechta massa

Ko‘zni bitta olti burchakdan, sochni bir nechta massadan boshlab, ko‘z, ko‘z bo‘yash, ifoda, burun, quloq, og‘iz va sochning detallarini tajribalar orqali o‘rganing; har bir qismga chizish miqdorini moslagan AI detal matni va qisman tahrirlash bilan ko‘chiring. Detal xatolarining 8 xil tashxisi va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_04/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriyani koreys asl nusxasi va 6 ta tarjima tilida o‘qish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi marta kirganingizda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, shu tildagi versiyaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi
| Qism | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, qismlar ro‘yxati, umumiy oqim, bir qarashda detal mezonlari, qatnashuvchilar, tamoyillar va manbalar |
| 1-qism | `01_eye_shape.html` | Ko‘z shakli — olti burchakli asos, shox parda-qorachiq, shar ustidagi ko‘z, chiziq zichligi (model Moa) |
| 2-qism | `02_eye_paint.html` | Ko‘z bo‘yash va ifoda — oq rang, ko‘paytirish va qo‘shish qatlamlari, qosh va ko‘z ochiqligi, bir xil ko‘z boshqa og‘iz (model Haru) |
| 3-qism | `03_nose_ear_mouth.html` | Burun, quloq, og‘iz — burun axboroti, quloq joyi va burchakka ko‘ra kenglik, yuqori tish 一 va pastki tish U, ko‘rinmas past-tishlar (Sia · Doktor) |
| 4-qism | `04_hair.html` | Soch — hajm, massalarga bo‘lish, o‘sish joyi va oqim, tutam qalinligini aralashtirish (Haru · Sia · Moa) |
| 5-qism | `05_ai_detail.html` | AI bilan detalni tiriltirish — detal matni, bo‘yash matni, faqat qism uchun yopilgan soha, uslubga ko‘ra saqlanadigan tuzilish |
| 6-qism | `06_failure_lab.html` | Xato tajribalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh qiyshishi |
| 7-qism | `practice/index.html` | Amaliyot maydoni — ko‘z stoli, ifoda taxtasi, detal matn ustaxonasi, tashxis stoli |

## Tamoyillar va manbalar
Chizish tamoyillari KawaiiSensei kitobi『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023) 1-bob 「顔を描こう」(p.12~46) asosida tartibga solingan. Butun yuz nisbati oldingi [03-yuz qismi](https://adminmrobo.github.io/drawing_lab_03/)da ko‘rilgan, shuning uchun bu qism faqat qismlar detallarini ko‘radi. Boshqa manbalar (Porter·Duff 1984, W3C aralashtirish rejimi 2015, RePaint 2022, yashirin diffuziya modeli 2022) har bir sahifaning pastki qismida. Nisbat, burchak va rang raqamlari hammasi tushuntirish uchun misol qiymatlar.

## Qurish va tekshirish
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish tamoyili: `docs/WRITING_POLICY.md` · rasm so‘rovlari: `docs/image_requests/` (muqova · matn · xato 36 rasm, v1.2 bosqich rasmlari 10 ta bilan), `docs/image_requests_make/` (taqqoslash 12 rasm), `docs/image_requests_drill/` (mashq vazifalari 36 rasm, v1.2 qo‘shimcha 22 ta bilan) · olingan rasm tavsiflari `build/img_notes.py` · persona tekshiruvi: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Personaj nomi, sozlamalari va rasmlari muallif Ahn Sangsun ruxsatisiz foydalanilmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория рисования со структуры 04 · Части о деталях — одна шестиугольная основа, несколько масс

Вы осваиваете детали глаз, заливки глаз, выражений, носа, ушей, рта и волос на опытах, начиная с одного шестиугольника для глаза и нескольких масс для волос. Затем переносите на ИИ-описания деталей, где подобрано количество деталей для каждой части, и переходите к частичной правке. Также здесь диагностика 8 видов неудач и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_04/index.ru.html
- Автор · Ан Сангсун (генеральный директор M-Robo) · [О себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском оригинале и на шести иностранных языках.

- Как выбрать: выберите в меню 🌐 в верхней части страницы или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на версию на этом языке. Если вы открыли адрес перевода, он откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки итога, список частей, общий ход, опорные значения деталей в одном месте, персонажи, принципы и источники |
| Часть 1 | `01_eye_shape.html` | Форма глаза — шестиугольная основа, роговица, радужка и зрачок, глаз на шаре, плотность штрихов (модель Моа) |
| Часть 2 | `02_eye_paint.html` | Заливка глаз и выражения — цвет белка, слои умножения и сложения, брови и степень открытия глаз, тот же глаз и другой рот (модель Хару) |
| Часть 3 | `03_nose_ear_mouth.html` | Нос, уши, рот — информация носа, место уха и ширина по углам, верхние «一» и нижние «U» зубы, невидимые коренные зубы (Сия и Доктор) |
| Часть 4 | `04_hair.html` | Волосы — объём, разбиение на массы, места роста и направление, смешивание толщин пучков (Хару, Сия, Моа) |
| Часть 5 | `05_ai_detail.html` | Детали с помощью ИИ — описания деталей, описания заливки, закрытые области только для частей, структуры, сохраняемые по стилям |
| Часть 6 | `06_failure_lab.html` | Лаборатория разбора ошибок — порядок диагностики, 8 видов неудач, сдвиг возраста |
| Часть 7 | `practice/index.html` | Практический полигон — рабочее место глаз, комбинатор выражений, мастерская деталей, диагностический стол |

## Принципы и источники
Принципы рисования сведены по главе 1 «顔を描こう» (стр. 12–46) японского пособия KawaiiSensei『いいトコどり! 人物パーツの描き方』(マイナビ出版, 2023). Пропорции всего лица рассмотрены в предыдущей части [03 о лице](https://adminmrobo.github.io/drawing_lab_03/), поэтому здесь только детали частей. Прочие источники (Porter·Duff 1984, W3C режимы наложения 2015, RePaint 2022, латентные диффузионные модели 2022) указаны внизу каждой страницы. Все числа пропорций, углов и цвета — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Принципы написания: `docs/WRITING_POLICY.md` · запросы на картинки: `docs/image_requests/` (обложки, основные, неудачные — 36 картинок, включая 10 пошаговых картинок v1.2), `docs/image_requests_make/` (сравнения — 12), `docs/image_requests_drill/` (задания практики — 36, включая 22 добавленных в v1.2) · разбор полученных описаний картинок — `build/img_notes.py` · проверка персонажей: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Имена, настройки и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сангсуна. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ nhân vật nhìn cấu trúc trước 04 · Bài chi tiết — Một lục giác, vài khối

Bắt đầu từ một lục giác cho mắt và vài khối cho tóc, luyện chi tiết mắt·tô mắt·biểu cảm·mũi·tai·miệng·tóc qua thí nghiệm, rồi chuyển sang câu chi tiết AI cân đối lượng vẽ cho từng bộ phận và chỉnh sửa từng phần. Có thêm chẩn đoán 8 loại lỗi chi tiết và xưởng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_04/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn ở hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở ngay.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_04/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, danh sách các bài, luồng tổng thể, giá trị chuẩn chi tiết xem một lần, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_eye_shape.html` | Hình dạng mắt — phác thảo lục giác, giác mạc·mống mắt·đồng tử, mắt trên quả cầu, mật độ nét (nhân vật Moa) |
| Phần 2 | `02_eye_paint.html` | Tô mắt và biểu cảm — màu lòng trắng, lớp nhân·cộng, lông mày và mức mở mắt, cùng mắt khác miệng (nhân vật Haru) |
| Phần 3 | `03_nose_ear_mouth.html` | Mũi·tai·miệng — lượng thông tin mũi, vị trí tai và chiều rộng theo góc, răng trên 一·răng dưới U, răng hàm không nhìn thấy (Sia·Tiến sĩ) |
| Phần 4 | `04_hair.html` | Tóc — thể tích, chia khối, vị trí bay và dòng chảy, hòa trộn độ dày bó tóc (Haru·Sia·Moa) |
| Phần 5 | `05_ai_detail.html` | Làm sống chi tiết bằng AI — câu chi tiết, câu tô màu, vùng che chỉ một phần, cấu trúc cần giữ theo phong cách |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm thất bại — thứ tự chẩn đoán, 8 loại thất bại, lệch tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành — bàn làm mắt, bảng biểu cảm, xưởng câu chi tiết, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên KawaiiSensei 『いいトコどり! 人物パーツの描き方』(Mynavi Publishing, 2023) chương 1 「顔を描こう」(tr.12~46). Tỷ lệ toàn mặt đã được đề cập ở [Bài 03 Khuôn mặt](https://adminmrobo.github.io/drawing_lab_03/) trước đó nên bài này chỉ nói về chi tiết từng bộ phận. Các nguồn khác (Porter·Duff 1984, W3C hòa trộn 2015, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) có ở chân trang mỗi bài. Mọi con số về tỷ lệ·góc·màu đều là giá trị ví dụ để giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 build/make_requests.py && python3 build/make_requests_make.py && python3 build/content_drill.py   # 그림 요청 꾸러미
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Chính sách viết: `docs/WRITING_POLICY.md` · Yêu cầu hình: `docs/image_requests/` (bìa·chính·thất bại 36 hình, gồm 10 hình bước của v1.2), `docs/image_requests_make/` (so sánh 12 hình), `docs/image_requests_drill/` (bài tập 36 hình, gồm 22 hình thêm của v1.2) · Ghi chú mô tả hình nhận được: `build/img_notes.py` · Kiểm tra persona: `docs/persona_review.md`

그림 52장(표지 8 · 본문·실패 18 · 비교 12 · 연습 과제 14)은 Genspark로 만들어 v1.1(2026-11-25)에 넣었습니다. 요청과 다르게 나온 그림은 그림 설명과 '실제 결과'에 있는 그대로 적었습니다. v1.2(2026-11-25)에서 그림이 없던 단계 10곳에 단계 그림을, 부마다 연습 과제 3개(모두 18개)를 더했습니다. 새 그림 32장 중 30장은 v1.3(2026-11-26)에 넣었고, 요청과 다른 그림이 온 연습 과제 2장(d25·d27)은 다시 요청 중이라 '그림 준비 중' 자리로 보입니다(요청 꾸러미: `docs/구조먼저그리기연구실_04_디테일편_추가그림요청_v1.2.zip`). 실험 패널은 그림 없이도 모두 동작합니다.

Tên nhân vật·thiết lập·hình vẽ không được sử dụng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).
