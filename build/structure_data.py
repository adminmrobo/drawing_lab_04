# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
META = dict(repo="drawing_lab_04", series="구조 먼저 그리기 연구실 04 · 디테일 편", short="디테일 편", h1="구조 분해 — 완성된 표정에서 부품을 꺼낸다",
 desc="완성 그림 6장에서 눈의 육각형, 눈썹 기울기, 입의 크기, 머리 덩어리를 꺼내 재고 다시 만듭니다.",
 lead="눈은 육각형 하나, 머리카락은 덩어리 몇 개에서 시작했습니다. 완성된 그림에서 그 도형을 다시 찾아보면, 표정이 어느 부품에서 바뀌는지 보입니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 파란 육각형이 눈, 빨간 선이 눈썹, 주황 도형이 입입니다. 청록 선은 얼굴의 가운데와 눈 높이입니다.",
 note="눈의 육각형은 속눈썹을 뺀 눈 테두리를 따라 잡았습니다. 애니풍 그림의 값이라 실제 사람의 얼굴과는 다릅니다.",
 key=[("eye","눈"),("con","눈썹"),("ten","입"),("ln","얼굴 가운데와 눈 높이"),("out","얼굴 겉선"),("add","머리카락 흐름"),("T","머리 덩어리"),("sun","눈물")],
 guide_en="It is a facial feature map: blue hexagons = eye shapes, filled blue circles = irises, red lines = eyebrows, orange shape = mouth, teal lines = face center line and eye level, gray = face outline.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 부품의 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
def hx(*p): return [("poly",list(p),"eye",.16)]
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
a1=[(196,288),(218,270),(250,273),(267,300),(250,326),(218,326)];a2=[(411,288),(390,268),(355,273),(337,300),(355,326),(390,326)]
am=[(272,378),(290,370),(316,370),(334,378),(337,410),(320,436),(303,439),(286,436),(269,410)]
b1=[(262,240),(285,232),(318,236),(328,250),(312,268),(285,268)];b2=[(378,262),(392,250),(418,250),(428,256),(415,278),(388,283)]
c1=[(200,266),(218,247),(245,238),(260,248),(250,265),(222,273)];c2=[(322,213),(335,200),(368,195),(398,205),(380,222),(345,229)]
e1=[(194,250),(215,230),(250,223),(267,232),(250,243),(215,249)];e2=[(333,218),(355,206),(390,209),(411,224),(385,229),(352,227)]
em=[(260,314),(296,302),(341,300),(362,305),(350,338),(317,365),(287,353)]
g1=[(172,312),(195,290),(232,284),(252,300),(242,334),(205,336)];g2=[(337,298),(352,280),(390,280),(410,302),(388,330),(348,330)]
def face_o(cx,top,eye,hw,chin): return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {cx-hw*.6:g},{chin-28} {cx},{chin} C{cx+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
S1=face_o(302,58,300,112,463)+L("ln",[(302,58),(302,470)],[(175,300),(430,300)])+hx(*a1)+hx(*a2)+[("dot",(244,302),"eye",13),("dot",(362,302),"eye",13)]+P("con","M219,247 L281,283","M382,247 L323,283",w=8)+[("poly",am,"ten",.3)]
S2=P("out","M335,62 C230,60 215,160 222,300 M335,62 C430,75 440,180 428,250 Q425,300 393,355 L335,392 Q270,365 230,310","M205,230 Q185,240 200,285 Q212,310 225,300",w=3)+P("ln","M348,70 Q378,190 354,258 L377,317 L343,343 L335,392",w=3)+L("ln",[(235,241),(440,272)])+hx(*b1)+hx(*b2)+[("dot",(290,250),"eye",15),("dot",(392,266),"eye",12)]+P("con","M284,213 Q315,205 345,212","M399,229 Q415,218 431,227",w=8)+P("ten","M323,341 Q342,350 360,345",w=6)
S3=P("out","M290,63 C200,75 175,190 192,300 Q205,350 268,384 L324,396 L380,363 Q405,320 412,230 C410,110 360,62 290,63",w=3)+P("ln","M290,63 Q288,230 324,396","M182,290 Q290,195 420,203",w=3)+hx(*c1)+hx(*c2)+[("dot",(242,253),"eye",14),("dot",(352,212),"eye",16)]+P("con","M205,205 Q225,190 248,192","M300,175 Q325,155 362,163",w=8)+P("ten","M276,317 Q315,300 340,299",w=6)
S4=face_o(312,40,228,118,413)+P("ln","M322,40 L317,415",w=3)+L("ln",[(180,246),(430,208)])+hx(*e1)+hx(*e2)+[("dot",(238,236),"eye",10),("dot",(368,218),"eye",10)]+P("con","M221,194 Q245,178 268,182","M325,175 Q360,160 404,185",w=8)+[("poly",em,"ten",.3)]
S5=face_o(296,60,308,118,479)+L("ln",[(296,60),(296,486)],[(160,308),(430,308)])+hx(*g1)+hx(*g2)+[("dot",(224,314),"eye",20),("dot",(359,310),"eye",20)]+P("con","M200,263 L262,242","M309,241 L389,253",w=8)+P("ten","M268,416 Q295,406 322,413",w=6)+[("dot",(208,338),"sun",7),("dot",(388,333),"sun",7)]
S6=[("ell",297,240,112,150)]+P("ln","M297,430 L297,95 M200,300 L395,285",w=3)+P("out","M292,62 C190,62 125,150 118,280 Q85,420 45,470 Q95,520 40,690 M292,62 C400,60 460,150 470,280 Q560,380 545,430 Q600,520 560,620 Q600,720 590,820",w=3)+P("add","M290,92 C250,130 235,200 235,250","M290,92 C280,170 280,230 288,280","M300,92 C330,130 345,200 350,245","M305,90 C370,120 395,190 398,240","M250,85 C150,150 150,320 112,440","M215,320 C215,450 190,560 140,630","M345,85 C450,170 440,350 425,450 C425,540 470,570 460,640","M395,330 C390,450 400,540 440,620")
S6g=S6+[("poly",p,"T",.16) for p in ([(290,90),(395,235),(350,250),(288,285),(235,255),(195,250)],[(245,85),(150,170),(110,440),(160,440),(215,320),(200,180)],[(350,85),(450,180),(470,440),(425,450),(395,330),(400,180)])]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
APR=", wearing a black dress with a white frilled apron and a gray bow"
ITEMS=[
dict(id="anger",key="st04_anger",img="d4_haru_anger_high",vb="120 40 360 540",name="화내는 하루 — 작아진 눈동자",lead="크게 뜬 눈 안에서 눈동자가 작아지면 흰자가 둘레를 감쌉니다.",**{"from":("02_eye_paint.html","2부")},
 s=S1,n=[("눈동자 ÷ 눈 너비",f"{26/ew(a1):.2f}배","보통 표정에서는 절반 안팎입니다."),("눈썹 기울기",br((219,247),(281,283)),"가운데로 갈수록 내려갑니다."),("입의 높이 ÷ 너비",f"{eh(am)/ew(am):.1f}배","1을 넘으면 세로로 긴 입입니다.")],
 pr=[("눈","크게 뜨고 눈동자를 작게 그립니다.","Eyes: wide open, small irises about one third of the eye width, white visible all around each iris."),("눈썹","가운데로 가파르게 내려갑니다.","Eyebrows: steeply slanted down toward the nose at about 30 degrees, almost touching the upper eyelids."),("입","세로로 길게 벌립니다.","Mouth: shouting, taller than it is wide, upper teeth visible.")],
 fix=("미간에 힘이 들어간 표시가 없습니다.","Two short vertical crease lines appear between the eyebrows."),
 to="모아로 옮기기",who=MOA+", wearing a camel cardigan over a white blouse with a plaid bow",ref="moa_anime_base.png",why="눈매가 부드러운 인물에서도 화난 얼굴로 읽히는지 봅니다."),
dict(id="turn",key="st04_turn",img="d2_sia_threequarter",vb="180 40 320 480",name="고개 돌린 시아 — 먼 쪽 눈은 좁다",lead="얼굴을 돌리면 두 눈의 너비가 달라집니다.",**{"from":("01_eye_shape.html","1부")},
 s=S2,n=[("먼 쪽 눈 ÷ 가까운 눈",f"{ew(b2)/ew(b1):.2f}배",""),("눈 선의 기울기",tilt((295,250),(402,266)),""),("먼 쪽 눈썹 ÷ 가까운 눈썹",f"{32/61:.2f}배","앞머리에 가린 부분은 빼고 쟀습니다.")],
 pr=[("눈","먼 쪽 눈을 좁게 그립니다.","Eyes: the far eye on the viewer's right is about 70 percent as wide as the near eye, both the same height."),("가운데 선","코와 입이 먼 쪽으로 옮겨 갑니다.","Face center line: curved and shifted toward the viewer's right; nose and mouth sit on it."),("눈썹","먼 쪽 눈썹은 짧습니다.","Eyebrows: the far eyebrow is shorter than the near one.")],
 fix=("먼 쪽 볼의 선이 머리카락에 가려 얼굴이 어디서 끝나는지 약하게 보입니다.","The outline of the far cheek is clearly visible, not hidden by hair."),
 to="하루로 옮기기",who=HARU+", wearing a lavender hoodie and a white lab coat",ref="haru_anime_base.png",why="두 눈의 너비 차이가 옮겨지는지 다시 잽니다."),
dict(id="low",key="st04_low",img="d15_haru_low",vb="100 20 420 630",name="아래에서 본 하루 — 눈 선이 위로 휜다",lead="카메라가 아래에 있으면 턱이 커지고, 눈을 잇는 선이 둥글게 올라갑니다.",**{"from":("01_eye_shape.html","1부")},
 s=S3,n=[("입에서 턱 ÷ 눈에서 입",f"{D((308,310),(324,396))/D((294,232),(308,310)):.1f}배","클수록 턱 쪽이 크게 보입니다."),("고개 기울기",tilt((230,255),(358,210)),"두 눈의 가운데를 이은 선입니다.")],
 pr=[("카메라","아래에서 올려다봅니다.","Camera: low angle, looking up at the face from below chin level."),("얼굴","턱 밑이 보이고 이마는 짧습니다.","Face: the underside of the jaw is visible, the chin area looks large, the forehead looks short."),("눈","두 눈을 잇는 선이 위로 휩니다.","Eyes: the line through both eyes curves upward like an arch, eyelids look flatter.")],
 fix=("코 밑면이 조금만 보입니다. 올려다본 느낌은 코 밑에서 가장 쉽게 읽힙니다.","The underside of the nose is visible as a small simple shadow shape."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",why="카메라 높이를 문장만으로 맞춘 그림과 비교합니다."),
dict(id="laugh",key="st04_laugh",img="d16_sia_mouth_open",vb="110 20 360 540",name="크게 웃는 시아 — 눈은 납작, 입은 넓게",lead="크게 웃으면 볼이 올라와 눈을 밀어 올립니다.",**{"from":("02_eye_paint.html","2부")},
 s=S4,n=[("눈 높이 ÷ 눈 너비",f"{eh(e1)/ew(e1):.2f}배","작을수록 가늘게 뜬 눈입니다."),("입 너비 ÷ 얼굴 너비",f"{ew(em)/236:.2f}배",""),("고개 기울기",tilt((230,238),(372,216)),"")],
 pr=[("눈","볼에 밀려 가늘어집니다.","Eyes: narrowed into thin arcs by raised cheeks, irises half hidden, lower eyelids pushed up."),("입","윗선은 곧고 아래는 둥급니다.","Mouth: wide open laugh, nearly straight upper edge, rounded lower edge, upper teeth as one clean band."),("눈썹","편하게 올라갑니다.","Eyebrows: raised and softly arched.")],
 fix=("눈썹 높이가 양쪽이 다르지만 고개를 기울인 만큼이라 자연스럽습니다. 볼이 올라온 선을 더하면 눈이 가늘어진 까닭이 보입니다.","A short soft line under each eye shows the raised cheek."),
 to="하루로 옮기기",who=HARU+", wearing a lavender hoodie and a white lab coat",ref="haru_anime_base.png",why="큰 눈을 가진 인물의 눈이 충분히 가늘어지는지 봅니다."),
dict(id="hold",key="st04_hold",img="d17_moa_sad_hold",vb="110 20 360 540",name="눈물을 참는 모아 — 눈썹 안쪽이 올라간다",lead="화난 얼굴과 눈썹의 기울기가 정반대입니다.",**{"from":("02_eye_paint.html","2부")},
 s=S5,n=[("눈썹 기울기",br((200,263),(262,242))+" (안쪽이 높음)","화난 하루와 방향이 반대입니다."),("입 너비 ÷ 눈 너비",f"{54/ew(g1):.2f}배","다문 입은 눈보다 좁습니다."),("눈동자 ÷ 눈 너비",f"{44/ew(g1):.2f}배","")],
 pr=[("눈썹","안쪽 끝이 올라갑니다.","Eyebrows: inner ends raised, outer ends lowered, slightly wrinkled above the nose."),("눈","크게 뜨고 아래에 눈물이 고입니다.","Eyes: wide and glossy, tears gathered along the lower eyelids but not falling."),("입","작게 다물고 양끝을 내립니다.","Mouth: small, closed and pressed, corners turned down slightly.")],
 fix=("눈물이 아주 옅어 놓치기 쉽습니다.","A clear thick line of tears shines along each lower eyelid."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",why="표정이 담담한 인물에서 눈썹 안쪽이 충분히 올라가는지 봅니다."),
dict(id="block",key="st04_block",img="d7_moa_hair_blocks",name="모아의 머리 — 덩어리로 나누기",lead="머리카락을 한 올씩 보지 않고 큰 덩어리와 흐름으로 봅니다.",**{"from":("04_hair.html","4부")},
 guide_en="It is a hair block map: gray oval = skull, green areas = three main hair masses (bangs, left side, right side), magenta lines = direction the hair flows, gray outer line = hair silhouette, teal lines = face center and eye level.",
 s=S6g,n=[("머리 겉 너비 ÷ 머리뼈 너비",f"{(462-124)/224:.1f}배","눈 높이에서 쟀습니다."),("큰 덩어리","앞머리 1, 옆머리 2, 뒷머리",""),("고른 흐름 선","8줄","")],
 pr=[("부피","머리뼈보다 한 둘레 크게 그립니다.","Volume: the hair silhouette is about 1.5 times wider than the skull at eye level."),("덩어리","앞머리, 옆머리, 뒷머리로 나눕니다.","Blocks: bangs, two side masses and the back hair, each a clear shape with its own shadow."),("흐름","정수리에서 갈라져 물결치며 내려갑니다.","Flow: all strands start from the crown and fall in large loose waves.")],
 fix=("덩어리 사이의 경계가 옅은 색이라 흐릿합니다.","A darker shadow separates each hair mass from the next one."),
 to="덩어리를 또렷하게 한 모아",who=MOA+", wearing a camel cardigan over a white blouse with a plaid bow, front view, upper body",ref="moa_anime_base.png",why="같은 인물에서 덩어리의 경계만 또렷해지는지 봅니다."),
]
FR = {"block":"Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."}
for _i in ITEMS: _i["fr"] = FR.get(_i["id"], "Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture.")
# 결과
RES = {
  'anger': ('B', '눈썹 기울기는 약 30도로 원래 그림과 같습니다. 눈동자는 눈 너비의 약 0.3배까지 작아졌습니다. 부드러운 인상의 모아도 틀림없이 화난 얼굴로 읽힙니다. A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'),
  'turn': ('B', '먼 쪽 눈이 가까운 눈의 약 0.63배로 좁아졌습니다. 목표한 0.7배보다 조금 더 좁습니다. 한 가지 뜻밖의 일은 눈썹이 빨간색으로 나온 것입니다. 구조도에서 눈썹을 빨간 선으로 그렸기 때문입니다. A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'),
  'low': ('B', '턱 밑면과 코 밑면이 보여 올려다본 느낌이 또렷합니다. 고개 기울기는 19도에서 약 8도로 줄었습니다. A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'),
  'laugh': ('B', '눈이 원래 그림만큼 가늘어졌고, 입 너비는 얼굴의 약 0.41배로 원래 값(0.43배)과 비슷합니다. 여기서도 눈썹이 구조도처럼 빨갛게 나왔습니다. A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'),
  'hold': ('B', '눈썹 안쪽이 올라가고, 아래 눈꺼풀을 따라 눈물이 또렷하게 고였습니다. 문장 하나로 원래 그림에서 약했던 눈물이 살아났습니다. A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'),
  'block': ('=', '두 그림 모두 앞머리와 옆머리의 경계가 짙은 그림자로 또렷해졌습니다. 머리 덩어리의 자리와 부피도 비슷합니다. 정면으로 선 자세는 둘 다 요청과 조금 다릅니다.'),
}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
for _i in ITEMS:
    if _i["id"] in ['anger', 'turn', 'low', 'laugh', 'hold', 'block']: _i["frb"] = False
FIT = {"anger":(58,463,302,70,642,305),"turn":(62,392,335,45,600,312),"low":(63,396,324,42,445,310),"laugh":(40,413,317,48,618,345),"hold":(60,479,296,18,685,307)}
for _i in ITEMS: _i["fit"] = FIT.get(_i["id"])
META["found"] = ['여섯 장을 견주어 보니', '눈썹 기울기, 눈동자 크기, 입 너비처럼 숫자로 잰 값은 구조도를 통해 다른 인물에게 잘 옮겨졌습니다.', '대신 구조도의 색도 함께 옮겨지는 일이 있었습니다. 눈썹을 빨간 선으로 그렸더니 하루의 눈썹이 빨갛게 나왔습니다. 그 뒤로는 ‘구조도의 색은 부위를 나누는 표시일 뿐’이라는 문장을 넣고 있습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={'anger': ('=', '구도 줄을 더해 다시 만든 A도 비슷한 세기로 화난 얼굴입니다.'), 'turn': ('B', '구도 줄을 더해 다시 만든 A는 얼굴을 덜 돌려 두 눈의 너비 차이가 작습니다.'), 'low': ('A', '구도 줄을 더해 다시 만든 A는 턱 밑면이 더 넓게 보여, 카메라가 더 낮은 곳에 있는 느낌이 납니다.'), 'laugh': ('=', '구도 줄을 더해 다시 만든 A도 비슷하게 활짝 웃고, 눈썹은 머리색에 가깝습니다.'), 'hold': ('=', '구도 줄을 더해 다시 만든 A에도 아래 눈꺼풀을 따라 눈물이 고였습니다.')}
_F={}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 장을 견주어 보니', '눈썹 기울기, 눈동자 크기, 입 너비처럼 숫자로 잰 값은 구조도를 통해 다른 인물에게 잘 옮겨졌습니다. 화난 얼굴, 웃는 얼굴, 눈물을 참는 얼굴은 문장만으로도 비슷하게 나왔습니다.', '차이가 가장 컸던 것은 고개를 돌린 얼굴입니다. 얼마나 돌렸는지는 문장보다 구조도가 잘 전했습니다. 올려다본 얼굴은 반대로 문장만 넣은 쪽이 더 과감했습니다.', '구조도의 색도 함께 옮겨지는 일이 있었습니다. 눈썹을 빨간 선으로 그렸더니 하루의 눈썹이 빨갛게 나왔습니다. 그 뒤로는 ‘구조도의 색은 부위를 나누는 표시일 뿐’이라는 문장을 넣고 있습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
