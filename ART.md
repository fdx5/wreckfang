# WRECKFANG 그래픽 제작 기록

## 노면 골재와 빗길 주행

- `scripts/blender/bake_chip.py`는 1.6 m 정사각형에 부서진 돌 28,400개를 배치한다. 경계에 걸친 돌과 그 그림자를 반대쪽에도 복제했다. Blender 5.2.1의 Cycles에서 직교 카메라로 구운 `src/chip-bed.png`는 896×896 선형 데이터다. 빨강과 초록에는 표면 법선의 X, Y 성분을, 파랑에는 돌의 밝기와 18 mm 안의 차폐를 곱해 저장한다. 저장소 루트에서 `blender -b -P scripts/blender/bake_chip.py`로 다시 만든다.
- PC의 지상 도로와 스카이웨이는 같은 골재를 쓴다. 물이 고이면 돌의 요철이 덜 드러난다. WebGL의 텍스처 슬롯 16개에 맞춰 흙길의 색상은 그 지역 흙을 재사용하고 바퀴 자국의 노멀은 유지한다. 소형 기기나 다운로드 실패 시 기존 재질을 쓴다.
- 빗길 반사면을 구할 때 깊이 텍스처의 정수 픽셀 간격 두 곳에서 각각 접선을 구한 뒤 보간한다. 스톰 리지의 터널 안에서는 렌즈에 빗방울이 새로 맺히지 않는다. 타이어가 들어 올린 물과 먼지는 햇빛의 방향에 따라 밝기가 달라지고 점프하면 발생을 멈춘다.
- PC 고화질의 차량 반사 큐브는 한 면이 512×512이다. 시간 누적과 이동 흐림은 상대 차량 7대의 이전 차체 위치와 회전을 공유한다. 화면 전환, 재등장, 큰 위치 변화가 생기면 해당 이력을 버린다. 차체 영역은 근사한 상자로 판정하기 때문에 떨어져 나간 부품의 움직임은 별도로 추적하지 않는다.

## REDLINE RIOT

WRECKFANG 전투 레이싱을 위해 새로 작곡하고 편곡한 보컬 없는 록 트랙이다. D단조, 176 BPM, 4/4박자 220마디로 5분 동안 이어진다. 리듬 기타는 서로 다른 픽업의 녹음을 겹쳤고, 하프타임 전투 구간을 지나 기타 솔로와 마지막 후렴으로 이어진다. [감상 페이지](https://wreckfang.onrender.com/music/)에서는 192 kbps 스테레오 MP3로 계속 들을 수 있다. 게임에서는 Touge Drift, Touge Drift_2, Nitro Overdrive 세 곡을 한 번씩 무작위 순서로 재생한다.

개별 악기 음과 드럼 타격에는 Karoryfer Samples의 CC0 자료인 [Black and Green Guitars](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars), [Growlybass](https://github.com/sfzinstruments/karoryfer.growlybass), [Big Rusty Drums](https://github.com/sfzinstruments/karoryfer.big-rusty-drums)를 사용했다. 앰프와 캐비닛의 음색, 딜레이, 공간계 효과와 신시사이저는 별도로 합성했다.

## 장착 파츠와 코너 표지

차체에 고정하는 스프링 상단 지지대는 차체 좌표로, 늘어나는 코일과 하단 받침은 바퀴를 따라가는 좌표로 따로 묶었다. 휠 도색은 별도 링을 그리지 않고 기존 스포크와 림, 허브의 정점 색을 바꾼다. 플레이어의 장착 파츠는 한 차량 안에서 불투명 재질 하나와 발광 재질 하나를 공유한다. 윙, 차체, 스프링, 회전부처럼 서로 다르게 움직이는 부품은 독립적으로 유지한다.

`src/fitments.js`의 배기구는 깊이가 있는 회전 단면에 열변색과 그을음 색을 기록했다. 지붕 장비에는 받침, 레일, 배선과 고정구를 추가했다. 탄소섬유와 타공판, 렌즈는 기존 셰이더 경로에서 화면 픽셀 크기에 따라 미세 무늬를 줄인다. 차량 성능과 특수 무기의 감속 규칙은 바꾸지 않았다.

`src/wayfinding.js`의 거리 표지는 코스 곡률 정점까지 남은 거리가 100m 또는 50m인 구간에 둔다. 운전자 속도에 따른 권장 제동 지점은 기존 주행선에서 따로 표시한다. 거리 표지와 방향판, 광고판을 한 장에 담고 `node scripts/bake-sun.mjs`로 그림자를 다시 계산했다.

포장 구간만 노면 정점 수를 줄이고 비포장 구간의 요철은 유지했다. 코스 전용 하늘 사진이 없을 때만 대체 이미지를 받는다. 고화질 PC에서는 4K 표면 이미지의 디코딩과 코스 제작을 겹쳐 처리하고 업로드 직후 임시 비트맵을 닫는다.

## 출발선 관람석과 정비동

코스 길이와 관계없이 출발선을 기준으로 12m 간격의 관람 구역 15개를 배치한다. 계단 높이와 난간을 노면 경사에 맞추고 지붕의 경사, 관람석 단수, 트림 색상을 코스마다 다르게 설정했다. 정비동과 관람석의 번호판은 기존 셔터 텍스처의 구역을 나눠 사용한다. 아치의 신호등과 HUD는 같은 경과 시간을 기준으로 점등한다.

관중은 이번 게임을 위해 이미지 생성 도구로 만든 성인 관객 16명의 투명 배경 원본을 WebP로 압축한 자료다. `src/race-fans.webp` 한 장을 모든 코스가 공유한다. 각 인물은 발의 위치를 계단에 고정한 평면으로 표시한다. 완전한 3D 인체 모델은 아니다. 구역별 묶음으로 렌더링하며 터치 환경에서는 한 줄의 인원수를 낮춘다.

`node scripts/bake-sun.mjs`로 구조물의 그림자를 여섯 코스에 다시 투영했다. PC 고화질에서는 노변 식생, 일반 차량과 보급품의 첫 표시를 작은 화면에 미리 그린다. 레이스 출발 시점과 보급품 획득 규칙은 바꾸지 않았다.

## 빙벽과 해안, 차량 반사 최적화

PRISM ICE의 빙벽은 윗부분의 균열을 따라 양쪽 높이를 달리하고, 주변 8개 방향에서 들어오는 빛의 양을 정점 색상에 기록한다. 갈라진 틈, 백색 파편, 내부 산란을 한 장에 담았다. 시선에 따라 얼음 안쪽의 무늬만 굴절시킨다. 이 텍스처는 실물 스캔이 아닌 절차 생성 자료다. `scripts/bake-ice.mjs`에서 고정된 난수로 다시 생성할 수 있다.

AZURE COAST에는 Poly Haven의 [Palm Tree Bark](https://polyhaven.com/a/palm_tree_bark) 자료를 적용했다. [CC0 1.0](https://polyhaven.com/license)으로 공개된 2K JPG 원본의 색상과 주변광 차폐, OpenGL 노멀을 896×1792 크기의 한 장으로 압축했다. 표면 밝기와 노멀의 두 방향 성분을 각각 R, G, B에 저장한다. `node scripts/bake-palm.mjs <원본 폴더>`로 다시 만들 수 있다. 두 제작 스크립트는 오프라인 도구인 sharp를 사용한다. 완성된 자료가 저장소에 있어 게임 빌드 시 원본이나 sharp를 설치할 필요는 없다.

해안에는 네 방향의 파도를 합성한다. 파장의 차이를 속도와 기울기에 반영하고, 차량 주변에 물 표면의 정점을 집중시킨다. 해저 지형을 읽어 얕은 구간의 포말을 강조한다. 야자나무는 껍질의 둘레가 이어지도록 줄기 좌표를 만들고 잎의 정점과 같은 묶음으로 그린다.

고해상도 산악 지형은 운전 화면에서만 사용한다. 차체 반사에는 같은 고도 자료의 512방위, 33개 반경과 구간별 평균 일조량을 사용한다. 전체 반사용 지형은 삼각형 32,768개이며 실제 렌더링 시 카메라별로 화면에 들어오는 부채꼴 구간만 선택한다.

## 강수와 타이어 접지 효과

- STORM RIDGE와 PRISM ICE의 데스크톱 상세 경로에서 빗방울·눈송이의 궤적은 차량 속도와 바람을 카메라 공간으로 투영해 계산합니다. 지붕 아래의 빗방울은 개별 위치를 기준으로 숨깁니다.
- 타이어가 지나간 자리에서 튀는 물과 눈은 두 바퀴의 접지점을 사용합니다. 입자 수는 코스당 2,048개로 제한하고 새 입자의 시작점과 속도만 GPU로 전송합니다. 차량 판정과 시각 효과의 난수는 분리했습니다.
- 빗물 웅덩이의 파문은 멀어질 때 픽셀 크기에 따라 약해집니다. 운전 차량의 유리와 도장에는 기류를 누적해 이동하는 물방울이 반사 방향을 바꿉니다.

## 실측 하늘과 스캔 수목 (src/nature)

데스크톱 경로에서만 쓰며, 불러오지 못하면 기존 생성 식생과 하늘을 유지합니다. 원본은 모두 [Poly Haven CC0](https://polyhaven.com/license)입니다.

- `sky-0..5.avif`: qwantani_late_afternoon, kloppenheim_07, overcast_soil, kloofendal_38d_partly_cloudy, kloofendal_28d_misty, kloofendal_48d_partly_cloudy의 `_puresky` HDR. `python scripts/bake-sky.py <HDR 폴더>`로 변환합니다. 화면의 하늘과 반사, 환경광이 같은 휘도 자료를 씁니다.
- `tree-*.avif`, `tree-*-n.avif`, `tree-*.bin`: fir_tree_01, tree_small_02(maple), island_tree_01, jacaranda_tree, searsia_burchellii(karee), searsia_lucida. `scripts/blender/bake_tree.py`가 잎을 가지 단위로 묶어 Blender Cycles로 색상, 노멀, 차폐를 굽고 `scripts/pack-trees.py`가 묶습니다.
- `tree-far.avif`: 먼 비탈에 쓰는 네 수종. `scripts/blender/render_impostor.py`로 렌더링했습니다.
- 화면 톤은 AgX 근사식(Troy Sobotka, Benjamin Wrensch)을 사용합니다.

## 산맥의 능선과 길가 군락, 차체 도장

기존 미국 지질조사국 고도 자료에서 1,024방위와 257개 반경을 표본으로 추출한다. `node scripts/bake-relief.mjs --peaks`로 PC용 추가 지형을 만든다. 경계 정점을 고정한 채 64개 영역을 따로 단순화하고 위치마다 하늘이 보이는 비율과 태양광이 도달하는 비율을 기록한다. 해상도가 낮은 기기나 추가 자료를 받지 못한 경우 기존 지형을 사용한다.

Poly Haven의 [Grass Medium 01](https://polyhaven.com/a/grass_medium_01), [Shrub 02](https://polyhaven.com/a/shrub_02), [Wild Rooibos Bush](https://polyhaven.com/a/wild_rooibos_bush), [Flower Gazania](https://polyhaven.com/a/flower_gazania)를 [CC0](https://polyhaven.com/license)로 사용했다. 모델을 서로 다른 각도와 형태로 투영해 16칸에 담았다. 개별 풀잎과 군락의 뿌리는 노면 가장자리에서 해당 구간의 경사면 높이를 보간해 배치한다.

도장의 투명층에서는 주변의 선명한 반사광을, 그 아래 금속성 안료에서는 거칠기에 맞게 퍼진 반사광을 읽는다. 입사각별 투과율을 적용하고 하늘 반사가 이중으로 더해지는 부분을 줄였다.

## 도로변 입체 모델과 차량 반사

[Poly Haven의 CC0 모델](https://polyhaven.com/license)을 코스마다 하나씩 추가했다. glTF의 위치, 노멀, UV를 보존하며 meshoptimizer로 단순화했다. 근거리와 원거리 인덱스가 같은 정점 배열을 공유한다. 작은 화면용 기존 재질과 배치는 유지한다.

| 코스 | 원본 | 가까운 면 / 먼 면의 삼각형 수 | 적용 방법 |
| --- | --- | --- | --- |
| Red Rock | [Rock Face 02](https://polyhaven.com/a/rock_face_02) | 4,898 / 649 | 도로 쪽으로 갈라진 단면을 향하고 경사면에 묻은 사암 절벽 |
| Storm Ridge, Echo Woods | [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) | 1,247 / 265 | 전나무 A의 줄기와 뿌리, 세 가지 굽은 중심선에 맞춘 기존 가지와 잎 |
| Azure Coast | [Island Tree 01](https://polyhaven.com/a/island_tree_01) | 2,649 / 972 | 뒤틀린 줄기, 잎과 잔가지를 두 축에서 각각 여덟 겹으로 투영한 2,048px 아틀라스 |

추가 용량은 코스별 약 1.5~1.9MB다. 해안 수관은 원본 잎과 잔가지의 156만 개 삼각형을 32개 삼각형으로 표시한다. 위치별 바람과 역광을 반영한다. 원본을 깊이별로 나눈 근사라서 비스듬히 볼 때 원본과 차이가 있다.

고해상도 PC 경로에서는 반사 큐브의 한 면이 384px이다. 첫 두 바퀴는 여섯 면을 순서대로 채우고 그 뒤에는 옆면을 위아래보다 두 배 자주 갱신한다. 인접한 경쟁차는 파손으로 부품이 떨어지기 전까지 원거리 차체를 반사용 레이어에 별도로 그린다. 반사 전용 재질은 현재 기록 중인 큐브를 읽지 않는다. 근접 도장의 좁고 긴 반사 하이라이트에는 긴 축을 따라 두 번 샘플링한다.

## 고해상도 노면과 코스별 자연 소재

아래에 기록한 초기 재질 중 일부를 교체했다. [ambientCG](https://docs.ambientcg.com/license/)와 [Poly Haven](https://polyhaven.com/license)의 CC0 자료에서 골랐다. 원본을 축소하고 AVIF 4:4:4로 인코딩했다. 색상은 sRGB, 노멀과 표면 특성은 선형 데이터로 읽는다.

| 원본 | 파일명 앞부분 | 위치 | 색상 / OpenGL 노멀 한 변(px) |
| --- | --- | --- | --- |
| [Asphalt 033](https://ambientcg.com/view?id=Asphalt033) | tarmac | 공통 포장면 | 4096 / 2048 |
| [Asphalt 019](https://ambientcg.com/view?id=Asphalt019) | patchwork | 마모된 포장면 | 2048 / — |
| [Rock 06](https://polyhaven.com/a/rock_06) | sandstone | 협곡 암벽 | 4096 / 3072 |
| [Rock 051](https://ambientcg.com/view?id=Rock051) | schist | 산림과 해안의 암벽 | 3072 / 2048 |
| [Ground 106](https://ambientcg.com/view?id=Ground106) | leafbed | 숲속 낙엽층 | 2048 / 2048 |
| [Ground 056](https://ambientcg.com/view?id=Ground056) | beach | 조개껍데기가 섞인 모래 | 3072 / 2048 |
| [Snow 01](https://polyhaven.com/a/snow_01) | powder | 설원 지면 | 3072 / 2048 |
| [Snow Floor](https://polyhaven.com/a/snow_floor) | crust | 눈 덮인 도로 | 3072 / — |

포장면과 사암은 같은 위치의 가림, 거칠기, 높이를 1536px 표면 지도의 R, G, B 채널에 각각 담았다. 아스팔트 한 장은 실제 2.5m에 맞췄다. 넓은 범위의 색 변화와 마모를 따로 섞고, 오목한 곳은 젖을 때 주변보다 더 강하게 빛을 반사하게 했다.

최대 텍스처 크기가 8192px 이상이고 정밀 포인터를 쓰는 PC에서 선택한 코스에 필요한 파일만 읽는다. 공통 포장은 재사용하고 이전 코스의 지면과 암벽은 해제한다. 한 재질에서 일부 파일만 읽혔을 때는 묶음 전체를 기존 소재로 교체한다. 태블릿에서는 기존 경량 지도를 유지한다.

## 구름과 지면의 빛

[Guerrilla의 Nubis 발표](https://www.guerrilla-games.com/read/nubis-authoring-real-time-volumetric-cloudscapes-with-the-decima-engine)를 참고했다. 코스를 불러올 때 구름 밀도와 태양 방향의 빛 투과율을 20개 높이에서 계산해 2채널 3D 텍스처에 저장한다. 바람에 따라 좌표를 이동하고 지면과 먼 산의 햇빛에도 같은 구름을 반영한다.

## 터널에서 햇빛으로 나올 때의 노출과 그림자

- PC의 HDR 렌더링 경로는 도로 앞 15개 구역과 전체 화면의 밝기를 함께 측정합니다. `src/adaptation.js`에서 빠른 반응과 느린 기준값을 GPU에 보관합니다. 밝은 곳에 들어갈 때 더 빨리 적응하고 코스가 바뀌면 초기화합니다. [Polyphony Digital의 SIGGRAPH 2025 발표](https://cdn.polyphony.co.jp/s2025_PBS_Physically_Based_Tone_Mapping_GT7.pdf)에서 두 시간 척도의 시각 적응과 색역 처리 원리를 참고했습니다. 여기서는 게임의 상대 밝기와 일반 디스플레이에 맞춰 직접 계산합니다.
- [Epic Games의 국부 노출 설명](https://dev.epicgames.com/documentation/unreal-engine/auto-exposure-in-unreal-engine?lang=en-US)을 참고해 넓은 영역의 명암과 작은 질감을 분리합니다. 빛 번짐용 텍스처의 여러 해상도에서 밝기를 읽고 경계 너머의 값에는 작은 가중치를 줍니다.
- [Intel XeGTAO](https://github.com/GameTechDev/XeGTAO)의 단면별 가림과 거리 감쇠 방식을 참고했습니다. `src/horizon-ao.js`에서 직교하는 두 단면을 따라 양쪽으로 세 점씩 검사합니다. 카메라 깊이와 표면 방향으로 가려진 빛을 추정하고 프레임마다 단면을 회전시켜 기존 시간축 필터에서 결과를 누적합니다.
- 프리즘 아이스의 근거리 빙벽은 큰 면을 두 번 나누어 골을 만들고, UV 경계를 공유하는 꼭짓점의 색을 연결합니다. 먼 빙벽과 반사 화면에는 원래의 삼각형 목록을 사용합니다.

## 충돌과 폭발

- 피트 구간에는 안쪽으로 꺾인 철망과 와이어를 설치했습니다. 차체 범퍼의 냉각구와 윙 끝판은 분리 가능한 부품에 포함하며 금속 표면과 탄소섬유의 반사 특성을 구분합니다.
- 충돌한 면의 방향과 차체 회전각에 따라 파편의 발사점과 방향을 계산합니다. 차량 잔해와 드라이버의 진행 거리는 따로 관리합니다.
- 포탄은 낮게 번지고, 로켓은 탄의 진행 방향으로 퍼집니다. 탱크로리 격파 시 화염이 높이 치솟고 전기 무기로 격파하면 초기에 푸른 섬광이 보입니다. 화염은 최대 52개를 하나의 인스턴스 메시로 그리고 32³ 볼륨 텍스처를 공유합니다.

## 차량과 주행 시점

- 코스 진입 시 `src/reflections.js`에서 하늘 사진과 태양 방향, 지면색을 반영한 환경광을 한 번 생성합니다. 반정밀도 렌더 타깃을 지원하지 않는 환경에서는 기본 HDR을 사용합니다. 노면에 비친 풍경이 화면 가장자리에서 끊기는 곳은 차체에 쓰는 반사 맵으로 채웁니다.
- `src/traces.js`는 차량 뒷바퀴의 이동 경로를 코스 진행 거리와 좌우 위치로 기록합니다. 아스팔트의 고무 자국과 눈·흙의 눌린 홈을 구분하며, 바퀴가 공중에 뜨거나 차량이 재배치되면 기록을 끊습니다. 같은 줄에 생긴 자국은 묶어서 변경된 범위만 GPU에 보냅니다.
- `src/coachwork.js`에서 0·1·7번 차체의 리어 윙과 디퓨저를 곡면으로 만들었습니다. 0·7번 차체에는 뒷덮개를 따라가는 냉각구를 추가했습니다. 부품을 분리해도 함께 움직이도록 각 패널에 합쳤습니다. 이 형상은 `scripts/bake-body.mjs`로 접촉 그림자에 반영합니다.
- 차량 도장의 하이라이트는 차체 전체의 공통 좌표를 사용합니다. 실시간 반사가 켜진 환경에서는 카메라와 차체의 위치를 고려해 가까운 도로 구조물의 반사 방향을 보정합니다. 반사 환경을 캡처하는 횟수와 해상도는 유지합니다.
- 노면에 가장 가까운 바퀴 자국을 골라 흙이 눌린 부분과 양옆의 융기를 색상·거칠기·법선에 반영합니다. 멀리 있는 자국은 화면에 투영되는 크기에 따라 잔무늬를 줄입니다. 피트의 열린 정비실과 설비, 길가의 다육식물은 기존 구역별 메시를 사용합니다.

## 코스 구조물과 식생

- `src/steel.js`는 모서리를 깎은 기둥, I형 강재와 곡선형 케이블을 같은 인덱스 버퍼에 담습니다. 금속의 색상·노멀 맵은 부재를 따라 3.4m마다 반복됩니다. 교량은 한 경간을 한 메시로, 공장의 배관과 지붕 프레임은 한 구역을 한 메시로 합칩니다.
- `src/sites.js`의 `millStation`은 공장과 탱크의 배치 기준을 공유합니다. 67m마다 공장 중심을 잡고 탱크와 굴뚝을 각각 29m와 46m 지점에 놓습니다.
- 붉은 협곡에서는 큰 절벽의 단면을 여러 층의 닫힌 윤곽으로 만들고, 주행로와 거리가 짧은 곳은 원본 스캔을 유지합니다. 해안에서는 경사면의 두 정점 사이를 보간해 바위를 묻습니다. 동굴의 석재 아치와 옹벽은 입구와 출구 양쪽의 도로 곡률을 따릅니다.
- 침엽수는 줄기와 가지 형태가 다른 세 종류를 42m 구역 단위로 섞습니다. 근경과 원경은 정점 버퍼를 공유하며 원경에서는 잔가지와 뿌리의 인덱스를 생략합니다. `test/structures.test.js`에서 이 인덱스의 호환성과 케이블의 표면 연결을 확인합니다.

## 길가 재질과 지형 조명

아래 Poly Haven 출처 목록에 있는 9종의 원본 2048×2048 색상·OpenGL 노멀 맵을 WebP로 변환했습니다. `src/scans`에는 Namaqualand Cliff 01·02, Namaqualand Boulder 04, Rocks Ground 05가 들어 있습니다. `src/sites`에서는 Namaqualand Boulder 03, Coastal Cliff 02, Rock Moss Set 01, Concrete Road Barrier 02, Modular Factory Facade의 벽돌을 교체했습니다. 기존 모델의 UV와 방향을 유지하며 색상에만 sRGB를 적용합니다.

데스크톱에서는 2K 스캔을 사용하고, 터치 중심 기기나 최대 텍스처 크기가 8192 미만인 환경에서는 기존 1K 공용 맵을 사용합니다. 코스별 2K 소품은 브라우저가 지원하는 경우 GPU 업로드 전에 1K로 줄입니다. 비탈면의 암반과 흙은 월드 좌표에 투영하며, 지면 기울기와 퇴적 무늬에 맞춰 색과 요철을 함께 혼합합니다.

그림자를 사용하는 데스크톱에서는 코스 진입 시 `src/skylight.js`가 정적 지형의 높이와 태양에서 본 깊이를 한 번씩 렌더링합니다. 높이 맵의 여러 밉 레벨로 골짜기의 그늘과 해안의 얕은 물을 표현하고, 차량 주변의 동적 그림자 범위 밖에서 정적 깊이를 사용합니다. 코스를 떠날 때 두 렌더 타깃을 해제합니다.

피트, 차체, 바퀴, 무장, 파손 부위와 서킷은 Three.js로 모델링했습니다. 레이스의 화염은 시간에 따라 정점과 색, 투명도가 달라지는 셰이더로 렌더링합니다. 탄두와 탄피, 불꽃, 금속 파편은 인스턴스 메시를 사용합니다. 경기 중 연기와 광륜, 이름표는 3D 위치를 화면으로 투영한 뒤 보조 캔버스에 그립니다.

## 차량과 서킷의 근거리 표현

- 일반 승용차의 앞뒤 패널과 등화류는 차체 너비와 높이에 맞춰 모서리가 뒤로 휘어집니다. 정점을 만들 때 법선도 함께 변환합니다. 바퀴는 변형에서 제외하며 원거리 차체는 일부 단면만 사용해 그립니다.
- 유리 가장자리의 검은 띠와 차광 부분, 실내의 좌석과 머리받침을 창문별로 표현합니다. 경주차의 뒷유리는 곡률에 따라 반사 방향이 달라지고 카본 무늬는 화면에서 한 픽셀보다 작아지면 사라집니다.
- 암벽은 코스별 2K 암석 사진을 공간의 세 축에서 투영해 섞습니다. 빙하의 눈, 해안의 물때와 숲의 이끼는 표면 방향과 높이에 따라 분포합니다. 가드레일은 길이 방향으로 결이 이어지고 이음부에는 산화 흔적을 넣었습니다.
- 아이언 밸리의 배관은 도로 양쪽에 이어진 원형 단면과 굽은 연결부를 사용합니다. 지지대, 난간, 배관을 기존 구조물과 한 묶음으로 그립니다.

## 산맥과 해안선

각 코스의 원경은 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)의 고도 자료를 가공해 만든 3D 지형입니다. [자료 출처와 이용 조건](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)에 따라 출처를 표기합니다. 3DEP data courtesy of the U.S. Geological Survey. 기초 지형은 시온 협곡, 와사치 산맥, 요세미티, 레이니어산, 글레이셔 국립공원, 카우아이에서 가져왔습니다. 게임에 맞춰 방향, 수평 거리와 고도 배율을 바꾸고 트랙 주변의 지형을 조정했습니다.

`node scripts/bake-relief.mjs`로 원본 고도를 읽어 `src/ranges`를 다시 생성할 수 있습니다. 광원 방향과 산맥의 해상도는 `src/range-layout.js`에서 관리합니다. 방위각 512개에 걸쳐 반경별 높이를 80개씩 저장하고, 1536×384 크기의 두 채널에 햇빛과 지형 경사를 기록합니다. 산의 그늘을 계산하는 작업은 빌드 전에 끝납니다. 각 파일은 1,261,568바이트이며 게임은 선택한 코스의 파일만 불러옵니다. 내려받기에 실패하면 기존 절차 생성 능선을 사용합니다.

## 코스별 표면 사진

아래 자료는 [Poly Haven의 CC0 에셋](https://polyhaven.com/license)입니다. 색상과 OpenGL 노멀 맵을 WebP로 변환했습니다. 노면의 마모층은 색상만 사용하고 기존 아스팔트의 노멀 맵을 공유합니다.

| 적용 위치 | 소재 | 제작자 |
| --- | --- | --- |
| 레드록 패스의 퇴적층 | [Cliff Side](https://polyhaven.com/a/cliff_side) | James Ray Cock, Jenelle van Heerden, Dario Barresi |
| 아이언 밸리의 저장 탱크와 굴뚝 | [Rusty Metal Sheet](https://polyhaven.com/a/rusty_metal_sheet) | Amal Kumar |
| 스톰 리지와 에코 동굴림의 바위 | [Mossy Rock](https://polyhaven.com/a/mossy_rock) | Rob Tuytel |
| 프리즘 빙하의 암반과 얼음 밑 균열 | [Marble Cliff 05](https://polyhaven.com/a/marble_cliff_05) | Amal Kumar |
| 아주르 코스트의 해안 절벽 | [Marble Cliff 03](https://polyhaven.com/a/marble_cliff_03) | Amal Kumar |
| 포장도로의 마모와 갓길 | [Worn Asphalt](https://polyhaven.com/a/worn_asphalt) | Amal Kumar |
| 빙하 코스 도로의 잔설 | [Asphalt Snow](https://polyhaven.com/a/asphalt_snow) | eye-candy.xyz |

코스별로 한 쌍의 표면 맵과 한 장의 노면 마모 사진을 읽습니다. 코스를 바꾸면 이전 코스의 텍스처와 비트맵을 해제합니다. 터치 중심 기기나 최대 텍스처 크기가 8192 미만인 기기는 브라우저가 지원하면 2K 정사각형 텍스처를 GPU에 올리기 전에 1K로 줄입니다. 중경 산악 지형은 270m 단위로 나누어 카메라와 반사 화면에 보이는 구역만 그립니다.

## 양방향 교통과 서킷 재질

- 일반 차량 30종은 차종별 치수와 차체 단면으로 제작했습니다. 도장, 창유리, 금속, 타이어, 등화류, 번호판을 한 메시에서 구분합니다. 바퀴와 레미콘 드럼은 정점 셰이더에서 회전합니다. 원거리에서는 같은 정점 버퍼에서 간소화된 인덱스 구간만 그립니다.
- 노면과 구조물에는 [Asphalt 02](https://polyhaven.com/a/asphalt_02), [Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004)의 2K 색상·노멀 맵을 사용합니다. 코스별 암벽을 불러오지 못하면 [Rock Face 03](https://polyhaven.com/a/rock_face_03)을 사용합니다.
- 첫 세 코스는 8192px 텍스처를 지원하는 정밀 포인터 환경에서 [Evening Road 01 Pure Sky](https://polyhaven.com/a/evening_road_01_puresky) (Sergej Majboroda, Jarod Guest), [Belfast Sunset Pure Sky](https://polyhaven.com/a/belfast_sunset_puresky) (Dimitrios Savva, Greg Zaal, Jarod Guest), [Kloofendal Overcast Pure Sky](https://polyhaven.com/a/kloofendal_overcast_puresky)를 사용합니다. 지평선 아래 보이지 않는 영역은 지원 브라우저에서 GPU에 올리기 전에 잘라냅니다. 다른 환경에서는 기본 하늘을 유지합니다.
- 위 사진 자료는 [Poly Haven의 CC0 라이선스](https://polyhaven.com/license)로 제공되며 WebP로 변환해 게임에 포함했습니다.

## 0.5의 노면, 환경과 차량 손상

- 세 코스에 연속적인 노면 메시를 사용합니다. 코너 곡률에 따라 바퀴가 지나간 길과 마모 정도가 달라집니다. 흙길 진입점 앞뒤 6m에서 포장과 자갈의 질감 및 표면 높이를 혼합합니다. 물기 표현은 시각 효과입니다. 실제 접지는 기존 포장·비포장 구분을 따릅니다.
- 추가한 Poly Haven [Gravel](https://polyhaven.com/a/gravel), [Muddy Tracks](https://polyhaven.com/a/muddy_tracks), [Rocks Ground 05](https://polyhaven.com/a/rocks_ground_05)의 색상과 OpenGL 노멀 맵은 CC0 1.0 자료입니다. 1K 원본을 WebP로 변환했습니다. 파일명은 각각 gravel, muddy_tracks, rocks_ground_05로 시작합니다.
- 수풀과 침엽수는 가지, 잎과 줄기를 그리는 절차적 텍스처와 여러 방향의 평면을 결합했습니다. 원경 능선은 고정된 월드 좌표로 생성합니다. 스톰 리지에는 아치형 터널과 조명 반사를 적용합니다.
- 차체에 최근 8개 충격 위치를 저장해 탄흔, 열변색, 긁힌 자국, 유리 균열을 재질에 표시합니다. 비포장 주행으로 쌓인 흙과 개별 램프 파손은 리스폰 때 초기화됩니다. 셰이더는 파손 전의 차체 좌표를 읽어 떨어져 나간 패널에도 흔적을 유지합니다.
- 모든 차량의 타이어와 무장 외형을 갱신했습니다. AI 차량의 휠 내부는 간소화하고 멀리 있는 차량의 작은 부품과 반사 장면의 자갈은 렌더링에서 제외합니다.

## 0.4의 재질과 조명

- [Forza Horizon 6 도로 환경 제작 사례](https://www.artstation.com/artwork/Baoa2z)를 참고해 타이어 자국, 굵은 골재, 재포장 경계, 아스팔트 보수 자국을 서로 다른 크기로 겹쳤습니다. 보수 구간은 도로 좌표로 계산해 경사면에 붙고 가장자리와 내부의 거칠기가 다릅니다.
- [NVIDIA의 자동차 도장 가이드](https://docs.omniverse.nvidia.com/guide_rtx-best-practices/latest/prod-materials.html)를 참고해 펄 입자와 투명 코팅을 분리했습니다. 차고에서는 차량을 배치하기 전에 주변을 한 번 캡처합니다. 경기에서는 고품질 설정일 때 한 프레임에 큐브맵 한 면씩 갱신해 주변 지형과 구조물이 차체와 유리에 반사되도록 했습니다.
- 전조등과 후미등은 차체에 결합한 렌즈와 시선 각도에 따라 달라지는 광륜을 사용합니다. 제동 시 보조 제동등이 켜집니다. 동적 광원은 플레이어 차량에만 적용합니다.

## public/surface

[Poly Haven의 CC0 자료](https://polyhaven.com/license)를 내려받아 게임과 함께 배포합니다. 실행 중 외부 요청은 없습니다.

- 암벽과 바위는 [Namaqualand Cliff 01](https://polyhaven.com/a/namaqualand_cliff_01), [Namaqualand Cliff 02](https://polyhaven.com/a/namaqualand_cliff_02), [Namaqualand Boulder 04](https://polyhaven.com/a/namaqualand_boulder_04)를 각각 crag, bluff, granite로 변환했습니다. Meshopt로 삼각형 수를 줄이고 구간 단위로 인스턴싱합니다.
- 포장도로는 [Asphalt Track](https://polyhaven.com/a/asphalt_track), 비포장도로는 [Gravel Road](https://polyhaven.com/a/gravel_road)를 사용합니다. 색상, 노멀과 재질 맵은 WebP로 압축했습니다.
- 차체와 유리의 반사 및 환경광에는 [Zwartkops Straight Sunset](https://polyhaven.com/a/zwartkops_straight_sunset)을 사용합니다.

src/scenery.js가 읽는 .bin 파일은 리틀 엔디안입니다. 첫 4바이트는 정점 수(uint32)이고 정점마다 위치 3개, 법선 3개, UV 2개의 float32가 이어집니다. 나머지는 삼각형 정점 인덱스(uint16)입니다.

## 배경 및 질감 제작 기록

아래는 image_gen으로 생성하고 WebP로 저장한 배경과 재질의 최종 프롬프트입니다. grid.webp는 서브 메뉴 배경이고 prop4.webp는 아틀라스에서 분리한 식생입니다. 실제 플레이 차량이나 폭발에 이미지 프레임을 사용하지 않습니다.

## public/grid.webp

Create a brand new premium arcade racing title screen BACKGROUND art only, cinematic 16:9. Stunning photo-real racing photograph, extreme speed, dramatic low road level wide angle, rival armored racing cars fighting for first place in a pack entering a banked curve on a real worn asphalt racetrack in the red rock canyons of southwestern USA, vivid petrol blue sky with storm clouds and brilliant golden sunlight from upper right, atmospheric haze in the distance, dust, red and white curbing, racing flag banners and fencing. Hero huge highly modified matte graphite black 1970s fastback pro touring race car with twin ivory racing stripes and vivid orange accents, wide fenders, large rear spoiler, low suspension, wide slick racing wheels with motion blur, blazing four amber headlamps, twin small recessed gun ports integrated in fenders, strong front three-quarter view drifting towards camera facing left. Hero car is tack sharp dominating right half x=40-97%, y=33-89%. A mustard yellow racing car side by side on its left scraping fenders and throwing brilliant shower of sparks, vermilion and blue rival racers in pursuit, flying flecks of rubber. Bright kinetic gritty premium video game cover artwork. Left third kept very dark in deep shadow, without important details, room for UI later. No title, lettering, logos or UI, no explosion, no trucks, no massive guns. Full bleed.

## public/panorama.webp

An extremely wide 3:1 equirectangular environment panorama landscape for 3D racing game skybox, entire 360-degree view in one single continuous wide flat strip. In the bottom quarter a sweeping photoreal view of faraway cinematic western US red desert sandstone mountains, epic mesas and a hazy mountain range. The upper 3/4 of image is a gorgeous vast moody sky, rich deep turquoise blue sky at zenith contrasting warm wispy varied clouds, sun dramatically shining through golden illuminated cumulus storm clouds, long streaks of god rays in light orange dust, hazy warm golden late afternoon. A single small brilliant sun at 62% from left, 62% below top. Flat horizon 77% from top, bottom 23% flat barren sandy ground. No foreground elements or structures anywhere. No vehicles or buildings. Left and right edges should align seamlessly. No text, no border, full bleed photorealistic detailed HDRI environment map.

## public/wearplate.webp

Square seamless grayscale racing game texture map for subtle dirt, scratches and road wear over racecar paint. Flat very light gray painted smooth aluminum metal evenly lit. Scattered tiny peppered dark dust flecks, black and gray hairline scrape marks and chipped paint, fine gritty road mud spray, streaks of soot mostly near bottom third, race used rally car battle damage. No graffiti, no text, no objects, no seams, no bolts, no logos, no reflections or shadows or bends, flat top down PBR albedo texture. Keep about 85% of texture areas near white.

## public/vista.webp

Original panoramic game skybox matte painting for AAA racing game in the American southwest postapocalyptic wasteland. Very wide 2.4:1 horizontal cinematic image. Immersive gorgeous warm late afternoon sun on right glinting in dust, muted rich teal blue sky fading into pale golden light near the horizon, huge dramatic layered volumetric cumulus clouds with cream highlights, sun rays, vast sweeping realistic eroded Monument Valley orange sandstone mesas, rocky layered red canyons at left and right frame edges, distant blue hazy mountains through the center valley, two thin black smoke columns rising into the sunset in the distance, far away industrial oil refinery silhouettes. View looking straight forward from ground height. Horizon exactly 76 percent from top, lower quarter is flat open empty sandy desert ground, endless arid plain, some tiny distant scrub. Strong atmospheric depth. Cinematic photorealism with crisp textured concept art finish, very detailed, rich colors and warm shadows. Sky takes most of image. No vehicles, no roads, no foreground objects, no text or game UI or border.

## public/refinery.webp

Original 2.4:1 ultrawide panoramic racing game sky background matte painting of a monumental derelict oil refinery in flat southwest US desert at golden hour, dusty haze, pipes smoking industrial chimneys concentrated on both sides, flaming smokestacks, powerlines, oil storage silos arranged along the horizon, road will pass through the open center. Intense orange sun at right burning through dense smoke. Epic stormy dark teal clouds fill the top, rich dark rusty oranges, black shadows, gold rim light, coherent extremely detailed photorealistic AAA cinematic concept art with atmospheric depth and scale, dramatic. Straight ahead view at ground level. Keep horizon 80 percent from top. Bottom 20 percent flat EMPTY orange sand desert ground, no roads, no foreground objects, no vehicles, no text, no branding, no UI.

## public/storm.webp

Original ultrawide 2.4:1 horizontal panoramic matte painting for a desert racing video game skybox. Postapocalyptic southwest US badlands at dusk under a raging dramatic approaching sandstorm. Great ominous rolling wave of deep dark crimson dust clouds lit by slivers of blazing orange red sunset at right, a few thin jagged white lightning bolts illuminating the distant dark red-black sky, rocky silhouetted desert mountains and jagged rock spires at edges. Smoky intense cinematic palette. Rich dark warm shadow, orange-red sun glow and light through dust. Moody, epic, hyper realistic detailed AAA game concept art, deep atmospheric perspective. View looking straight forward from ground level. Horizon at exactly 80 percent from top, bottom fifth flat empty dusty sand ground, no foreground objects, no roads, no vehicles, no text or HUD. Clouds fill most of image.

## public/prop4.webp

Game asset atlas. Six different separate ISOLATED photoreal objects on transparent background. Perfect regular grid of 3 columns x 2 rows on landscape 3:2 canvas. One item centered and fully contained within each grid square leaving generous TRANSPARENT padding on every side. Front view from ground level, full object visible, no ground plane, no scenery. American southwest postapocalyptic desert road props. Top row left: a single large rugged orange sandstone butte with eroded vertical striations and loose rocks at base. Top row center: a tall rusty steel lattice electricity transmission pylon without wires. Top row right: one broken weathered roadside billboard on two posts with tattered red banner bearing a white skull emblem. Bottom row left: single irregular pile of rugged sandstone boulders. Bottom row middle: a clump of dry straw desert grass and spiky yucca. Bottom row right: a rusty industrial oil pumpjack. Golden hour sunlight from right, deep shadows, warm rich orange and brown tones, cinematic, highly detailed, AAA realistic racing game quality. No text, no grid lines, no shadows outside objects.

## public/tar.webp

Square seamless repeating overhead video game texture map, extremely realistic aged charcoal gray weathered asphalt highway surface with irregular subtle hairline cracks scattered, small faded patches of bitumen repairs, tiny flecks of stones, salt and pepper aggregate in dark worn asphalt, some subtle vertical tire wear. Covers an area of roughly 6 meters wide. Perfectly even light, flat albedo, exact orthographic top down view, full bleed. No lane lines, no painted markings, no road edge, no shadows, no plants, no text. Tileable.

## making-of/share-v8.jpg

Built-in ImageGen · 1200 × 630 JPEG · social link preview only. The screenshots in the article are captured from the game.

Use case: ads-marketing. Create a premium cinematic wide 1.91:1 social link preview for the original Korean browser combat racing game WRECKFANG. The first reference screenshot supplies the exact hero racing car design: low sculpted metallic vermilion-orange #27 GT with black center stripe, carbon wing, silver wheels, narrow white headlamps. Second reference supplies the warm desert sunset canyon, red rock track and mood. Recompose as thrilling ultra detailed photorealistic motorsports key art, low tracking camera by the tarmac, orange car in front three-quarter view drifting toward viewer across lower middle and right, a dark offroad combat racing pickup battling close behind on left, sparks and a burst of flame trailing behind it, wheel blur, dusty orange rim lighting and cool charcoal shadows. Keep the hero car sharp. Prominent very bold condensed forward italic racing wordmark exactly "WRECKFANG" in one line centered in the upper third, WRECK ivory FANG bright orange, spanning about 70 percent of the width with dark sky behind for legibility. Keep title and wheels well inside a central 1.91:1 crop with extra breathing room above and below. Full bleed. No additional text except car number 27, no game UI, no borders, no external brands, no people.

## src/horizons.webp

Built-in ImageGen · final generation prompt

Use case: original game asset atlas. Landscape wide 3:2 image composed of exactly THREE separate continuous ultra-wide photographic environment sky panoramas stacked vertically in three EQUAL horizontal strips, edge to edge without gutters or borders. Each strip is a separate full-width 360-degree environment background, with its own horizon at 78% down that strip. No text, no UI, no roads or buildings, no cars. Upper 2/3 of every strip MUST show beautiful sky. Top third panorama: cold blue arctic glacial fjord, brilliant snowy distant jagged alpine peaks and turquoise glaciers surrounding dark icy water at bottom, cold luminous pale northern sky, high cirrus streaks, daylight. Middle third panorama: layered forest green conifer mountains and wisps of low drifting mist below an expansive warm soft peach morning sky, scattered high cumulus lit by the dawn. Lower third panorama: clear bright saturated azure tropical blue sky, isolated billowing sunlit white cumulus clouds, distant small green volcanic islands, horizon of turquoise ocean at the bottom. Low horizon. Clean rich realistic HDR natural lighting, clear atmospheric perspective and sharp landscape detail. Three horizontal bands equal height.

## src/flora.webp

Built-in ImageGen · final generation prompt

Use case: professional photorealistic foliage texture atlas for an original 3D racing game. TRANSPARENT background, square canvas. Exactly 9 separate high detail studio isolated photographic real individual plants in a regular invisible 3 by 3 grid. Each object CENTERED within its own equal square cell, feet at 94% of the cell height, 6% safe margin left right top bottom within EVERY cell, fully separate without overlapping or clipping. No grid lines, no captions, no shadows on ground, no dirt patches, no pots. Natural foliage with visible intricate small leaves, real irregular branching, wood bark and varying natural greens in soft sunlight with golden edges. Front orthographic full silhouette view, not tilted, no scenery. Top row left to right: (1) a tall mature irregular Scots pine with some open trunk showing and asymmetrical windswept branches, (2) a dense deep green alpine fir tree, (3) a broad leafy deciduous oak tree. Middle row: (4) a feathery spreading green leafy shrub, (5) a wide lush woodland fern clump, (6) a cluster of tall golden dry meadow grass wild seed heads. Bottom row: (7) a tropical palm tree, full single curved brown trunk and large detailed green fronds, (8) a dense desert sagebrush with silver and gold-green leaves, (9) a clump of multiple pointed spiky green desert yucca plants. Make each subject a realistic outdoor photographic cutout with light coming slightly from upper left. No illustration, no cartoon, crisp photographic texture and natural colors.

## src/tempest.webp

Built-in ImageGen · final generation prompt

Create a single extra-wide full bleed continuous seamless 360 degree equirectangular photographic sky panorama for an original racing game environment, 3:1 landscape aspect ratio as wide as possible. The viewer is on a high alpine ridge at dusk in the Cascades during a passing summer storm. The bottom 20% of the image shows layers of majestic misty blue mountains with dark distant evergreen silhouettes and brighter atmospheric haze in the valleys. The top 80% is entirely dramatic sky, detailed flowing dark blue-gray towering storm cumulonimbus clouds, multiple layers, openings with soft bright golden afternoon light spilling in angled rays from behind a bank of clouds toward the right, subtle pale peach and silver linings, dynamic range like a real DSLR photo, dark blue rainy cloud bases but with plenty of light. Desaturated fresh colors, no red sky. No foreground, no buildings, no people, no roads, no race car, no text, no logos or watermarks. Horizon perfectly level at 80% of height.

## Regional detail maps in src/terrain

Poly Haven CC0 photographs, converted from the original tonemapped panoramas and 2K JPEG diffuse and OpenGL normal pairs to WebP. The panoramic textures cover the visible horizon band. The renderer loads one course pack at a time.

| Asset | Credit | Export |
| --- | --- | --- |
| [Table Mountain 1 Pure Sky](https://polyhaven.com/a/table_mountain_1_puresky) | Greg Zaal, Jarod Guest | table_mountain_1_puresky.webp · 6144×1536 |
| [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) | Rob Tuytel, Rico Cilliers | fir-bark.webp, fir-spray.webp · 1K bark and isolated twig albedo with alpha |
| [Fern 02](https://polyhaven.com/a/fern_02) | Rob Tuytel, Rico Cilliers | fern.webp · 1K albedo and alpha, src/fern.bin · fern_02_d geometry |
| [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) | Greg Zaal, Jarod Guest | kloofendal_48d_partly_cloudy_puresky.webp · 6144×1536 |
| [Snow 02](https://polyhaven.com/a/snow_02) | Rob Tuytel | snow_02-*.webp |
| [Coast Sand 01](https://polyhaven.com/a/coast_sand_01) | Rob Tuytel | coast_sand_01-*.webp |
| [Leaves Forest Ground](https://polyhaven.com/a/leaves_forest_ground) | Dimitrios Savva, Dario Barresi | leaves_forest_ground-*.webp |
| [Rock Face 03](https://polyhaven.com/a/rock_face_03) | Dario Barresi, Rico Cilliers | rock_face_03-*.webp |

The forest uses a procedural sky. The tree trunk, roots and bent branch surfaces are generated by src/woodland.js. Only individual sprays use the twig texture. The CC0 fern mesh is packed as 565 little-endian float32 position triples, 565 normal triples, 565 UV pairs and 2448 uint16 indices. Coordinates and glTF UV orientation are retained.

## Roadside meshes and surfaces in src/sites

[Poly Haven CC0](https://polyhaven.com/license) assets, converted to indexed mesh packs and 1024px WebP base color and OpenGL normal maps. The architectural kit is modular. The cliff and rock shapes reuse source UVs after simplification. Asset placement, snow coverage and building assembly are original to Wreckfang.

| Source | Credit | Runtime asset |
| --- | --- | --- |
| [Namaqualand Boulder 03](https://polyhaven.com/a/namaqualand_boulder_03) | Jenelle van Heerden, Dario Barresi | mesa, 1,549 triangles |
| [Modular Factory Facade](https://polyhaven.com/a/modular_factory_facade) | James Ray Cock | works, brick, lintel, window, shutter |
| [Rock Moss Set 01](https://polyhaven.com/a/rock_moss_set_01) | Kless Gyzen | moss, three variants of 928–930 triangles |
| [Coastal Cliff 02](https://polyhaven.com/a/coastal_cliff_02) | Rob Tuytel | headland, 7,299 triangles |
| [Concrete Road Barrier 02](https://polyhaven.com/a/concrete_road_barrier_02) | Amal Kumar | block, 369 triangles |
| [Precast Concrete Wall](https://polyhaven.com/a/precast_concrete_wall) | Dimitrios Savva | cast, pit wall surface |

The binary file starts with a little-endian uint32 JSON byte length, followed by a UTF-8 directory of [part, material slot, vertex count, index count, optional distant index count] entries. The vertex block of each part begins on a four-byte boundary. Each vertex holds eight float32 components (position, normal, UV), followed after the block by uint16 triangle indices. Distant meshes share these vertex attributes and use a second index array. Each index array ends on a four-byte boundary.

## Body shading

On tablets, and until the modelled bodies have loaded, the eight vehicle designs are original procedural geometry. On desktop, race cars and traffic use bodies adapted from CC BY 4.0 models; authors, links and changes are listed in [public/licenses/Vehicles.md](public/licenses/Vehicles.md). The conversion tools are in `scripts/motors`.

 After editing the body panels, run `node scripts/bake-body.mjs` and commit the regenerated `src/contact-data.js`. It contains two visibility maps per car, with two 4-bit samples per byte. `npm test` checks their correspondence to the assembled geometry.

## Distant geometry and captures

### Desktop close-up rock meshes

`node scripts/bake-rocks.mjs <source folder>` simplifies the full Poly Haven scans to denser meshes in `src/rocks`: crag 22,000, bluff 30,000, granite 7,000, mesa 12,000 and headland 40,000 triangles. They replace the meshes listed above within about 62 m of the camera on desktop. `scripts/pack-rocks.py` encodes 4096px AVIF color and OpenGL normal charts for crag, bluff and headland, used when the GPU supports 16K textures and the browser reports 8 GB of memory. Sources: [Namaqualand Cliff 01](https://polyhaven.com/a/namaqualand_cliff_01), [Namaqualand Cliff 02](https://polyhaven.com/a/namaqualand_cliff_02), [Namaqualand Boulder 04](https://polyhaven.com/a/namaqualand_boulder_04), [Namaqualand Boulder 03](https://polyhaven.com/a/namaqualand_boulder_03) and [Coastal Cliff 02](https://polyhaven.com/a/coastal_cliff_02), all [CC0](https://polyhaven.com/license). Tablets keep the original meshes and 2K maps.

Run `node scripts/bake-distance.mjs` after changing the crag, bluff or granite source meshes or the factory kit. Meshoptimizer generates smaller triangle lists for the original vertex buffers in `src/rock-indices.js` and `src/sites/works.bin`. The road and vehicle reflection cameras reuse these indices. The surrounding hills and chimney exhaust are generated by `src/landscape.js`. The two 0.13.0 racing images in the development notes are direct captures from `scripts/benchmark.mjs`.

## 절벽과 원경 보정

- 도로 절개면과 절벽은 면의 기울기에 따라 위, 앞, 옆에서 투영한 표면을 섞는다. 수직 벽과 윗면에서 무늬가 줄처럼 늘어나지 않는다.
- PC의 레드록 절벽은 두께가 다른 지층과 갈라진 정상부를 가진다. 도로와의 최소 간격은 그대로다.
- 420m보다 먼 분지 지형도 산맥과 같은 방식으로 깊이를 압축해, 지형이 앞쪽 산을 뚫고 나오지 않는다.
- 역광의 먼 산은 대기 산란만큼 밝아진다. 저장 탱크와 굴뚝은 이웃한 철판의 법선을 이어 원통으로 음영을 만든다.
- 길가 암석은 기여도가 4% 미만인 투영 방향의 텍스처를 읽지 않는다.

## 화염, 숲 산, 중거리 암석, 전조등

- 스카이웨이 화염은 가장자리로 갈수록 얇아지고, 식는 순서대로 빨강이 마지막까지 남는다. 그을음은 분사 후반의 꼭대기에만 생긴다.
- 에코 동굴림의 산은 흰 하늘의 산란광을 받는다. 거의 수직인 면만 바위로 남고, 지의류와 젖은 흙 색을 띤다.
- PC의 높은 암석은 112m까지 정밀 메시를 쓰고, 그보다 멀면 세 배 넓은 간격의 법선으로 턱과 절리를 유지한다.
- 전조등 번짐은 렌즈 위치에 고정하고 깊이만 앞으로 당긴다. LED를 쓰는 GT의 빛은 백색이다.

## 안개 속 암벽, 설산, 구름

- 스톰 리지의 높은 암석은 186m까지 정밀 메시를 쓴다. 안개가 대비를 줄이는 만큼 풍화된 밝은 면, 세로 절리, 물 자국을 거리에 따라 강하게 섞는다.
- 프리즘 아이스의 바위산은 수십 미터 단위의 버팀벽과 절리를 가지며, 턱과 틈에 눈이 쌓인다. 그늘은 남색이 아니라 흐린 하늘의 회청색이다.
- 이 넓은 무늬는 거리로 계산한 밉 단계에서 바로 읽는다. 같은 무늬를 비등방 필터로 읽으면 스톰 리지 한 프레임이 1ms 이상 길어진다.
- 폭풍 소용돌이 벽은 그림자를 받지 않는다. 그림자 맵의 끝선이 구름에 사각형으로 찍히기 때문이다.
- 구름 그림(`cumulus.webp`)의 투명도는 64단계로 나눠 무손실로 저장한다. 손실 압축은 15단계만 남겨 가장자리에 등고선을 만들었다.

## 그리는 순서, 차 밑 그늘, 산과 동굴

- 도로를 따라 묶은 메시는 원점이 같아 three.js가 거리순으로 정렬하지 못한다. 차와 식물(0), 도로(1), 길가 구조물과 비탈(2), 암석(3) 순서로 그려 가려진 픽셀의 무거운 셰이더를 건너뛴다. `World.start`에서 정한다.
- 차 밑 그늘은 바퀴 축이 아니라 차체 외곽 상자를 따른다. 추격 카메라가 보는 꼬리 아래와 문턱 옆이 어두워진다. 태블릿은 기존 크기를 쓴다.
- 스톰 리지의 산은 흐린 하늘의 회색 빛을 받는다. 가파른 면은 바위로 남고, 수십 미터 단위의 버팀벽과 절리를 가진다.
- 아이언 밸리의 지층은 스캔 무늬로 두께와 색이 달라진다. 높이에 사인 함수를 쓰면 모든 언덕에 같은 줄이 생긴다.
- 스카이웨이 도장은 햇빛에 바랜 색이고, 주행 차로는 거의 아스팔트까지 닳아 있다.
- 에코 동굴림의 동굴 바닥 돌무더기는 벽과 같은 등불의 빛을 받는다.

## 스카이웨이 철탑, 산의 나무, 도로를 덮던 지형

- 스카이웨이 받침은 강철 격자 탑이다. 콘크리트 교각으로 바꿔 봤지만 사용자가 철제 구조물을 골라 원래 모양과 배치로 되돌렸다. 다시 콘크리트로 바꾸지 않는다. 얇으면 무너질 듯 보인다는 의견에 따라 주 기둥, 가로재, 사선재를 약 3배로 굵게 하고 이음부에 보강판을 댔다(`lattice`).
- `src/hillwood.js`는 스카이웨이에서 720 m 안쪽 비탈에 나무를 심는다(PC, 트랙 2~5). `tree-far` 아틀라스의 카드를 비탈의 채광 값으로 밝힌다. 나무가 서는 곳에서는 `ranges.js`가 큰 수관 무늬를 계산하지 않는다.
- 모든 물체는 실제 깊이로 그린다. 예전에는 산만 420 m 밖의 깊이를 줄여서, 먼 산이 그보다 가까운 스카이웨이를 덮었다. 정밀도는 near 값이 정하므로 카메라의 far(`viewRange`)를 4200 m로 늘렸다. 깊이를 줄이는 셰이더를 다시 넣지 않는다.
- `clearDeck`은 도로를 뚫는 언덕과 산을 자르지 않고 아래로 낮춘다. 카드 나무는 뿌리가 아니라 전체 높이로 검사한다.
- 안개는 320 m부터 줄어든다. 먼 도로가 안개색 한 가지로 칠해진 판처럼 보이지 않게 한다.

## 골짜기의 숲, 안개 속 나무

- 산의 나무는 스톰 리지와 에코 동굴림에서 강 바로 위(-44 m)부터 285 m까지, 더 가파른 비탈에도 선다. `ranges.js`는 나무가 서지 못하는 벽과 먼 비탈에만 수관 무늬를 그린다.
- `hillwood.js`의 안개는 `ranges.js`와 같은 식을 쓴다. 해 쪽의 산란광(`glare`)과 `clearAir`까지 같아야 나무가 비탈 앞에 검은 점으로 떠 보이지 않는다. 한쪽을 바꾸면 다른 쪽도 바꾼다.
- 숲의 끝에서는 나무를 줄이지 않고 옅게 지운다. 작아진 나무는 점으로 보인다.
- 흐린 두 트랙(2, 4)의 잎은 채도를 낮춘 올리브색이다.
- 아이언 밸리의 차선과 컨테이너 무늬는 평평한 공장 바닥에만 그린다. 기울기나 높이가 있는 땅은 암석이다.

## 버기의 운전석, 휠 모양, 차고 바닥

- 더스트 잭은 좌석, 핸들, 페달이 차 중앙에 있는 1인승이다. 원본 실내가 사람보다 커서 `refine.js`의 `fitBuggyCabin`이 좌석과 방석, 핸들을 운전자 손발이 닿는 곳으로 옮긴다. 문이 없는 차라 정강이와 부츠까지 만든다(`driver.js`의 `legs`).
- 상점의 휠은 색마다 모양이 다르다(`rims.js`). 1 트윈 5, 2 메시, 3 비드락, 4 터빈, 5 스타, 6 랠리 디스크. 상품 ID와 가격은 색만 바뀌던 때와 같다.
- 타이어는 가장 낮은 점이 지면에 닿도록 크기를 맞춘다. 진흙 타이어의 블록은 몸통보다 튀어나와서 반지름만 맞추면 땅에 묻힌다.
- 차 밑 그늘판은 도로에서 5.7 cm 위에 있다. 평평한 차고에서는 0.4 cm로 낮춘다. 높으면 타이어 아래쪽을 덮어 바퀴가 묻힌 것처럼 보인다.

## 굵은 철탑, 터널 위 암반, 뭉게구름

- 철탑(`lattice`)은 높이 90 m가 넘으면 발치로 갈수록 넓고 굵어진다. 다리는 부재 두께까지 넣어 도로 공간과 겹치는지 재고(`fouls`), 겹치면 단계별로 가늘게 한다. 루프 철탑은 겹치지 않을 때까지 바깥으로 물린다. 오르막에서는 탑 머리를 경사만큼 낮춘다.
- 스톰 리지 터널 입구 위는 평평한 판이었다. `gallery.js`의 `brow`가 뒤로 눕는 거친 비탈과 스캔 바위로 덮는다. 뒷줄 바위는 높이 14 m 근처에 두어 터널 천장을 뚫지 않는다.
- 스카이웨이 구름은 `scripts/bake-clouds.py`가 그림과 같은 해상도의 3D 밀도로 굽는다. 두 단계의 잔 뭉게 결이 겉면을 깎고, 가까운 세 걸음의 그림자가 그 결을 비춘다.

## 스카이웨이 포장과 차체 반사, 촬영 효과

- 스카이웨이의 PC 포장면은 지상 도로가 이미 읽은 아스팔트 색과 노멀을 같은 2.5 m 간격으로 사용한다. 이음판은 금속으로 처리하고 방호벽 안쪽은 노면 기준 높이로 체결부를 맞춘다. 태블릿은 기존 콘크리트 노멀을 유지한다. 철탑 부재는 형태를 바꾸지 않고 중심 방향과 상판까지의 거리로 정점 색을 조절한다.
- 빗물은 바퀴가 지나간 자리에서 얕아지고 고인 곳에서 매끄럽다. 스톰 리지 고가 구간도 물막 두께를 알파에 쓴다. 빙판은 선명하게 반사하는 성분을 줄인다. PC에서는 화면 깊이로 노면 기울기를 구할 때 주변 픽셀을 함께 보고 물체의 경계는 제외한다.
- 차체의 도장층과 투명층에 반사되는 풍경은 선명도가 다르다. 밝은 하늘과 어두운 난간 양쪽을 구분하며 빗방울은 차체 좌표에서 구한 기울기로 반사 방향을 바꾼다. 하부 그림자는 범퍼 끝에서부터 둥글게 옅어진다.
- PC 고화질에서 플레이어의 좌우 총열과 윙은 부품별 128×32×40 격자에 삼각형 표면과 색을 기록한다. 도장과 유리에서 반사된 광선이 이 표면을 만나면 주변 풍경을 가린다. 반동 중에는 좌표 변환만 갱신하고 떨어진 윙은 즉시 제외한다. 무기를 바꾸면 프레임마다 약 1.25ms를 배정해 새 격자를 채우며, 완성될 때까지 기존 반사를 유지한다. 격자보다 가는 형상과 부품 자체의 재반사는 생략될 수 있다.
- PC의 속도 흐림은 플레이어 차량 좌표로 차체를 보호하고 노면 반사를 보존한다. 해를 가리는 정도는 원반 안의 여덟 곳에서 측정한다. 높은 코스에서는 바라보는 지형의 고도와 해의 방향에 따라 계곡 안개를 남긴다. 아주르 코스트는 시간 누적을 이용해 야자수 잎 사이로 배경이 비치고 소용돌이의 물결 기울기에 따라 빛을 반사한다.
- 로그인과 차량 교체가 빠르면 이전 차고 모델의 셰이더 링크 확인이 끝나기 전에 모델이 해제될 수 있다. World.retire는 이미 시작된 링크가 끝날 때까지 해당 모델을 보관한다. 브라우저 검증에서는 WebGL 오류 경고도 확인한다.

## 차량별 동력계 음향

- 차량 8대의 소리는 OpenAI Sound에서 제작한 엔진 질감과 캠 회전, 실린더별 점화 시차, 배기 관로 응답을 합성해 구성했다. 차종에 맞춰 설정한 가상 엔진이며 특정 실차의 실측 녹음은 아니다. 원본 합성 테이크는 제작 환경에 보관하고 게임에는 완성된 모노 MP3만 넣었다.
- scripts/sound/build-engines.py는 차량 순서대로 엔진 8종과 타이어 3종의 원본 경로를 담은 JSON 파일을 받는다. 공회전과 중·고회전 가속 및 감속의 다섯 구간을 차량당 한 파일에 담고, 각 루프 앞뒤에 100ms의 여유 구간을 둔다. 음원이 준비되지 않았을 때는 기존 합성음과 녹음 루프로 주행을 계속할 수 있다.
- src/engine-voice.js는 주행 물리의 기어와 회전수에 맞춰 각 구간을 섞고 재생 속도를 조절한다. 변속 중 토크 감소, 감속 때 회전수 보정, 압축 제동과 터보 압력 해제를 따로 처리한다. 타이어 마찰, 젖은 노면 물보라, 포장도로 구름음도 OpenAI Sound로 만든 소리를 가공했다. 음악은 효과음과 분리하고 주행 중 차종의 흡기음과 겹치는 대역만 완만히 낮춘다.
- 효과음과 초기 반사 경로에는 24 Hz 하이패스 필터를 적용해 포성과 폭발의 초저역이 압축기를 과하게 작동시키는 현상을 줄인다. 빗길에서는 전방 차량의 속도와 좌우 위치로 물보라 소리를 계산하고, 차가 많아도 좌우 한 쌍만 재생한다. 풍절음은 횡속도와 앞차의 후류에 반응한다.

## 스카이웨이 방호벽과 근거리 광원

- scripts/blender/bake_rail.py는 bake_chip.py의 재질을 이용해 3 × 1 m 강판의 볼트와 이음매, 용접 흔적을 베이크한다. Raw로 출력한 PNG를 4:4:4 AVIF로 변환한다. R과 G는 노멀의 XY, B는 재질 구분과 85 mm 범위의 차폐다.
- 고사양 경로에서는 불꽃과 폭발 내부의 발광과 흡수를 시선 방향으로 적분한다. 가까운 분사구의 점화 시각과 위치를 도로와 방호벽이 공유한다. 태블릿은 가벼운 효과를 유지한다. 태양 방향의 접촉 그림자와 상대 차량의 움직임을 계산할 때는 기존 깊이와 차량의 화면 공간 범위를 재사용한다.
- 스톰 리지에서는 포장도로 타이어 자국의 RG 채널에 물을 밀어낸 시각의 위상을, A에 세기를 기록한다. 물막이 회복된 뒤 B에 저장한 제동 흔적은 보존한다. 비포장 구간은 기존 흙자국을 유지한다.

## 일반 차량의 접지와 조명

- `traffic-contact.js`는 노면에서 9 cm 이내에 있는 타이어 정점으로 차축별 접지 폭을 구한다. 경량 모델은 회전하는 살과 고정된 타이어가 분리되어 있어 `coachbuilder.js`에서 타이어를 만들 때 치수를 기록한다. 차 밑 그림자는 좌우 가장자리를 도로 경사에 맞추고, 외곽에서 투명도를 낮춰 물에 반사된 풍경이 사각형으로 끊기지 않게 한다.
- `traffic-lamps.js`는 차체의 램프 재질에서 좌우 간격과 높이를 읽는다. 램프가 색상 텍스처에 그려진 차종은 `inlays`에 미터 단위로 위치와 폭을 지정한다. 조명과 노면 반사가 같은 손상 값을 사용하므로 램프 한쪽이 깨지면 그쪽 반사광도 줄어든다. PC 노면은 주변 일반 차량을 최대 네 대까지 반영한다.
- PC 고화질에서는 차량별로 직전 프레임의 위치와 방향을 기록해 잔상을 줄이고 모션 블러를 계산한다. 동시에 최대 11대를 처리하며 레이스 상대를 먼저 배정한다. 숨겨진 차량이 다시 나타나면 사라지기 전의 위치를 적용하지 않는다.

## 일반 차량의 물보라와 타이어 자국

- 실제 모델에서 얻은 뒤 차축의 위치와 폭을 물안개, 빗방울, 눈가루와 노면 자국에 함께 사용한다. 차체 방향으로 접지 좌표를 회전하고 속도의 부호를 유지해 마주 오는 차의 흔적이 차 뒤로 이어진다.
- 노면 자국은 지상 경로에 투영한 뒤 플레이어 전후 90 m 안에서만 갱신한다. 공중에 뜨거나 사라졌다가 다시 등장한 차에는 이전 좌표를 연결하지 않는다. 물안개는 27 m부터 서서히 줄여 56 m에서 멈춘다. 경기 차량과 입자 버퍼를 공유하며 입자의 크기와 속도는 경기와 별도의 난수로 결정한다.

## 스톰 리지의 터널

- 지상 경로 610 m, 1,220 m, 1,830 m 지점에서 시작하는 72 m 길이의 터널 세 곳에 적용한다. 안쪽 23 m까지 물보라와 물막을 점차 줄이고 출구에서 복원한다. 공중 구간은 지상 경로에 투영되지 않으므로 터널의 영향을 받지 않는다.
- PC에서는 천장등의 중심 높이 6.87 m, 좌우 위치 ±5.705 m, 점등부 4 m와 빈 구간 2 m를 노면 셰이더에 반영했다. 노면 접평면에서 관찰 방향을 반사해 천장에 닿는 곳을 구한다. 터널을 벗어나면 추가 반사를 끄고, 멀리 있는 짧은 등은 픽셀 크기에 맞춰 평균 밝기로 수렴시킨다. 이 계산은 노면의 국소 기울기를 사용하므로 급커브에서는 근사값이다.
- 벽과 천장의 라이닝은 기존 시설물 묶음 안에서 U 좌표에 5,000을 더해 식별한다. 조명 덮개와 케이블 고정대, 24 m 간격의 비상 장비함은 기존 재질을 공유한다. 태블릿은 간소화된 형상을 유지한다.

## 에코 동굴림의 아치와 암벽

- 동굴의 불규칙한 단면과 콘크리트 아치의 분할 수가 다르다. 양쪽의 실제 정점을 순서대로 연결해 틈을 막는다. 동굴 바깥에 배치한 암석은 스캔의 뒷면을 닫은 뒤 구한 경계 상자를 회전과 크기에 맞춰 투영한다. 이 범위를 기준으로 옆면과 윗면에 여유 공간을 둔다.
- 560 m, 1,120 m, 1,680 m에 있던 장식용 표지판은 각각 596 m, 1,237 m, 1,641 m로 이동했다. 동굴 경계에서 34 m에 걸쳐 실외광을 바꾸고 아치의 매입등 주변에는 따뜻한 간접광을 더했다. 진입 위치와 경기 판정은 그대로 유지한다.
- 암벽의 세로 물길은 기존 바위 텍스처에서 구한다. 암벽 양쪽에 서 있는 조명의 반사광을 계산하고 멀리 있는 얇은 물길을 픽셀 크기에 따라 줄인다.

## 피격 방향을 보여주는 실드

- 실드는 시선과 타원체 표면이 이루는 각도에 따라 가장자리를 밝힌다. 방어막 내부에서 차량과 노면을 알아보기 쉽도록 평상시의 격자 밝기를 낮췄다. EMP 교란에는 보라색, 방어막에는 하늘색을 유지한다.
- 피격 위치를 차량의 현재 물리 위치와 렌더링 방향에 맞춰 단위 구면에 기록한다. 탄착점이 없으면 공격 차량의 위치를 쓰고, 벽 충돌은 차선 바깥쪽으로 추정한다. 최근 세 충격의 파동을 0.26초씩 따로 그리며 차량이 파괴되거나 실드를 다시 켜면 기록을 지운다.
- 보급품의 방출 고리는 사용 순간의 도로 방향을 따른다. 얇은 앞부분과 뒤에 남는 빛은 한 번에 그린다. 실드 내구도, 아이템 사용 시간과 충돌 판정은 변경하지 않았다.

## 전복 차량과 노면 접촉

- 차량이 파괴됐을 때만 남은 바퀴와 차체의 단면을 구한다. 부품의 경계 상자를 이용한 근사치이며, 경기에 쓰는 잔해의 충돌 위치나 부활 거리는 바꾸지 않는다. 전복 각도별로 단면의 바닥을 구해 차가 노면을 뚫지 않게 올리고, 원래의 튀어 오르는 높이를 더한다.
- 접지 그림자는 차량 회전의 역변환을 사용해 도로와 평행하게 둔다. 뒤집힐수록 네 바퀴 그림자를 좁은 지붕 그림자로 전환하고 높이에 따라 흐리게 한다. 부활하면 원래 차량용 그림자와 바퀴 높이 계산으로 복귀한다.
- 옆면과 지붕이 닿는 순간에만 기존 불꽃과 물안개, 흙먼지, 눈가루 입자를 사용한다. 공중이거나 도로가 없는 구간은 건너뛴다.

## 차종별 니트로 분사

- 차체와 튜닝 부품에서 분사구의 반경, 높이와 좌우 간격을 가져온다. 뜨거운 안쪽과 바깥쪽 불꽃을 나눠 그리고 끝으로 갈수록 외곽을 흐린다. 거리가 먼 차는 한 겹으로 합친다.
- 도로의 반사광은 차의 진행 방향과 분사구 위치에 맞춰 두 지점에 맺힌다. 밝기와 폭은 분사구 높이와 반경에 따라 변하고, 물이 고인 부분에서는 잔광이 더 길어진다.
- PC에서 플레이어가 가속하면 화면에 투영한 두 분사 경로 주변의 배경을 최대 축당 2.4픽셀 굴절시킨다. 깊이 정보를 사용해 앞쪽 물체를 가리고 분사 경로가 카메라 뒤로 넘어갈 때는 끈다. 태블릿과 경량 처리, 동작 줄이기 설정에서도 굴절을 생략한다.

## 코너 안내와 스카이웨이 가속판

- 코너 안내는 별도 투명 도형을 제거하고 실제 노면의 폭과 주행 거리를 써서 그린다. 기존 5 m 간격, 코너 진입과 퇴장의 표시 범위, 브레이크를 밟아야 하는 위치와 단계별 색을 유지한다. 출발선을 지날 때는 코스 길이에 맞춰 거리를 순환시킨다.
- 노면의 자갈과 타이어 흔적, 물이 고인 정도에 따라 화살표의 밝기와 번짐을 조절한다. 멀리서는 픽셀이 덮는 면적을 구해 가장자리 떨림을 줄이고, 눈길과 역광에서는 바탕의 밝기를 누른다. 스카이웨이로 넘어가면 아래쪽 안내선을 끈다.
- 가속판에는 1.5 m × 1.25 m 유리 패널, 틈새의 실링과 양쪽 금속 틀을 표시한다. 프레임과 고무 자국은 바닥에 고정하고 내부 불빛만 초당 21 m 전진시킨다. 유리와 금속에 서로 다른 거칠기와 표면 기울기를 적용한다.

## 보급 장치와 접근 시야

- 여섯 면의 테두리, 검은 이음부와 후면을 한 덩어리의 금속 케이스로 만들었다. 모든 보급 장치는 같은 형상과 재질을 재사용한다. 앞면은 기존 아이콘을 두 배 해상도로 그린 뒤 발광과 표면 반사를 함께 적용한다. 무기 이름은 현재 바퀴와 언어를 따라 바뀐다.
- 차량 전후 9 m 안에서 같은 차로의 표시를 서서히 낮춘다. 가로 거리가 2.32 m 이상인 옆 장치는 원래 크기로 유지한다. 바닥 고리는 원래 위치에 고정하고, 케이스가 낮아지거나 회전하면 그 밑의 그림자도 좁아지고 돌아간다. 멀리서는 안쪽 조명 세그먼트를 지워 깜박임을 줄인다.
- 경주 규칙과 보급품 판정, 재생성 시간, 무기 선택은 그대로다. 표지가 낮아지는 연출은 보급품 획득을 확정하지 않는다.

## 보급 장치에서 피어나는 빛과 마찰 불꽃

- 보급품 획득 신호에 실제로 통과한 장치의 위치를 포함한다. 주행 중 한쪽 끝에 걸쳐 획득하더라도 빛이 보급판의 테두리에서 퍼진다. 동작 줄이기에서는 발광 입자를 28개에서 8개로 줄인다.
- 보급품과 금속 마찰용 입자는 한 번에 그린다. 속도와 노출 시간을 곱해 짧은 궤적을 구하고, 화면에 투영된 끝점은 둥글게, 꼬리는 얇고 어둡게 처리한다. 렌즈를 통과하는 입자는 감춘다.
- 공기 저항과 중력을 반영해 입자 위치를 구한 뒤 이동한 지점의 노면을 검사한다. 노면에 닿을 때마다 남은 속도와 밝기가 줄고, 노면이 끊긴 곳에서는 떨어지도록 했다. 경기 판정과 아이템 획득 범위는 그대로다.

## 속도 변화와 후미등 잔상

- 후미등 잔상은 차체 기울기를 적용한 실제 렌즈 위치에서 시작한다. 제동과 좌우 렌즈 파손에 맞춰 밝기를 달리하며, 좌우 좌표가 겹치는 중앙 후미등은 한 개의 밝기를 나누어 쓴다.
- 플레이어가 장착한 날개의 끝판을 로컬 좌표로 한 번 측정한다. 수증기는 끝판 높이와 움직임을 따라 생기고, 공중이나 내리막, 습한 코스에서 더 잘 보인다. 날개가 떨어진 경우 해당 잔상을 지운다. 별도 날개가 없는 차량은 차체의 뒤 어깨 위치로 근사한다.
- 고정된 시간 간격으로 위치를 보간해 후미등은 71 ms, 수증기는 310 ms의 궤적을 저장한다. 차가 갑자기 이동하거나 멈췄던 화면으로 복귀할 때 궤적을 초기화한다. 동작 줄이기에서는 후미등과 날개 궤적, 고속 주행 시 화면 가장자리의 속도선을 생략한다.

## 출발 신호와 노면 도색

- 신호등 여섯 개의 테두리와 위쪽 차광판을 출발 아치의 기존 금속 구조물과 함께 그린다. 운전석에서 아래쪽이 가려지지 않도록 덮개가 위로 갈수록 길어진다. 가까이에서는 렌즈 안의 발광 소자가 보이며, 먼 거리에서는 픽셀 크기에 따라 평균 밝기로 합친다.
- 대기선과 체커 무늬는 도로의 길이와 폭 좌표를 사용한다. 도로 단면과 같은 깊이에서 그리므로 그림자와 타이어 자국이 칠을 가로지른다. 바퀴가 지나는 부분은 칠이 벗겨지고, 미끄럼 방지 골재가 남아 있는 부분은 고인 물의 반사가 흐려진다.
- 출발 신호의 점등 간격과 차량 배치, 완주 판정은 그대로다. 태블릿과 PC가 같은 도색 함수를 사용한다.

## 데칼 컬렉션 · 11~20번

- 인페르노, 도깨비불, 불사조, 썬더 볼트, 샤크 바이트, 벚꽃 폭풍, 거센 파도, 애시드 스컬, 킹 코브라, 네온 선셋을 추가했다. 기존 데칼의 상품 ID와 출전 번호는 유지한다. 상점에서 보이는 # 뒤의 두 자리는 해당 도안의 출전 번호다.
- 각 문양과 옆면 그림은 src/vinyl-art.js의 벡터 경로를 사용한다. 유리와 휠에는 인쇄하지 않는다. 여덟 차종마다 보닛 길이와 문 높이에 맞춰 배치한다. 바이퍼 GT의 뒤쪽은 통풍구 양옆에 문양을 나눠 넣었고 헬벤트 32는 노출된 엔진을 피해 뒤쪽 데크를 쓴다.
- 새 도안을 미리 보거나 장착할 때 선택된 도안 한 장을 1536×1024 텍스처로 그린다. 차체 패널의 원래 좌표로 샘플링하고 클리어 코트, 오염, 파손 표현을 겹친다. 재질을 해제할 때 전용 텍스처도 함께 해제한다.
