import{$ as e,$n as t,An as n,B as r,Bn as i,Ct as a,D as o,Dn as s,Dt as c,E as l,En as u,Et as d,F as f,Fn as p,G as m,H as h,In as g,J as _,Jn as v,Ln as y,M as b,Mn as x,N as S,Nt as C,O as w,On as T,P as E,Pn as D,Q as O,Qn as k,R as A,S as j,St as M,T as N,Tt as P,U as F,V as I,Vn as ee,W as te,Xn as L,Y as ne,Yn as re,Z as ie,Zn as ae,_ as oe,_n as se,a as ce,b as le,bt as ue,c as de,ct as fe,dt as pe,et as me,f as R,ft as he,gt as ge,h as _e,hn as ve,i as ye,it as z,j as be,jn as xe,l as Se,lt as Ce,m as we,mn as Te,mt as Ee,nt as et,o as tt,ot as nt,pn as rt,pt as it,q as at,r as ot,st as B,u as st,un as ct,v as lt,wn as ut,wt as dt,x as ft,xt as pt,yn as mt,yt as ht,z as gt,zn as _t}from"./three-core-kxGDlzlr.js";import{a as vt,c as yt,i as bt,l as xt,n as St,o as Ct,r as wt,s as Tt,t as Et,u as en}from"./visual-models-Ik9wOox1.js";import{t as tn}from"./body-contacts-ChkY1Qqu.js";import{i as nn,n as rn,r as an,t as on}from"./three-webgl-CAjT7vsD.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function sn(e){return e<0?e>=-1?3:e>=-2?2:+(e>=-3):e<2.5?4:0}function cn(e,t,n){return t(1536,192,t=>{t.scale(1.5,1.5);let r=t.createLinearGradient(0,0,0,128);r.addColorStop(0,`#31373d`),r.addColorStop(.14,`#171b21`),r.addColorStop(.81,`#111619`),r.addColorStop(1,`#080c0e`),t.fillStyle=r,t.fillRect(0,0,1024,128);for(let e of[0,896])for(let n=0;n<5;n++)for(let r=0;r<5;r++)t.fillStyle=(n+r)%2?`#151c22`:`#e9e7e1`,t.fillRect(e+4+n*24,4+r*24,24,24);for(let e of[141,675]){t.fillStyle=`#070a0c`,t.fillRect(e,21,208,86),t.fillStyle=`#494e51`,t.fillRect(e,17,208,4),t.fillStyle=`#212932`,t.fillRect(e,107,208,3);for(let n of[0,1,2]){let r=e+40+64*n,i=t.createRadialGradient(r,54,0,r,64,30);i.addColorStop(0,`#3a3231`),i.addColorStop(.72,`#18191c`),i.addColorStop(.84,`#0f1215`),i.addColorStop(.91,`#555a5f`),i.addColorStop(1,`#101316`),t.fillStyle=i,t.beginPath(),t.arc(r,64,30,0,Math.PI*2),t.fill()}for(let n of[e+5,e+203])for(let e of[27,100])t.fillStyle=`#a8acad`,t.fillRect(n-1,e-1,3,3)}t.fillStyle=n;for(let e of[361,657])t.fillRect(e,14,6,100);t.font=`italic 90px Anton,Impact,sans-serif`,t.textAlign=`center`,t.fillStyle=`#faf7ee`,t.fillText(e,505,102,244)})}var ln={"노면 화살표가 주황색이면 감속을 준비하고 빨간색에서 제동하세요. 8초 안에 클린 코너나 추월을 이어 가면 두 번째부터 니트로가 8씩 추가됩니다. 충돌하거나 코스를 벗어나면 연속 기록이 끊깁니다.":`Prepare to slow down at amber arrows and brake on red. Chain clean turns or passes within 8 seconds to earn 8 extra nitro from the second move onward. Contact or leaving the road breaks the chain.`,쉬움:`Easy`,중간:`Normal`,어려움:`Hard`,최고난이도:`Extreme`,"A-10 발칸포":`A-10 Cannon`,"GAU-8/A · 30×173mm 열화우라늄탄 · 분당 3,900발":`GAU-8/A · 30×173 mm DU · 3,900 rpm`,"유도 미사일":`Homing Missiles`,"전방 목표 추적 · 4발씩 3회 발사 (총 12발)":`Track targets ahead · 3 volleys of 4 missiles (12 total)`,"쌍발 레이저포":`Twin Lasers`,"가까운 전방 차량 자동 조준 · 쌍발 연속 조사":`Twin beams track the nearest car ahead`,데칼:`Decals`,"레이싱 체커|더블 스트라이프|플레임|그리드|사선 절개|벌집|스피드 스타|리플|타이거|피니시 라인":`Checkers|Twin Stripes|Flames|Grid|Slashes|Honeycomb|Speed Star|Ripple|Tiger|Finish Line`,범퍼:`Bumper`,"램 바|크로스|앵커|레일|워든|브리처|바스티온|타이탄":`Ram Bar|Cross|Anchor|Rail|Warden|Breacher|Bastion|Titan`,내구도:`HP`,윙:`Wing`,"클럽|에어핀|스프린트|GT 윙|팔콘|하이 다운포스":`Club|Air Fin|Sprint|GT Wing|Falcon|High Downforce`,접지력:`Grip`,휠:`Rims`,"실버|골드|러스트|블루|크림슨|화이트":`Silver|Gold|Rust|Blue|Crimson|White`,네온:`Neon`,"아이스|앰버|바이올렛|라임|체리|민트":`Ice|Amber|Violet|Lime|Cherry|Mint`,엔진:`Engine`,"스트리트|스포츠|레이스|터보":`Street|Sport|Race|Turbo`,"최고 속도":`Top speed`,타이어:`Tires`,"투어링|세미 슬릭|컴파운드|울트라":`Touring|Semi-slick|Compound|Ultra`,장갑:`Armor`,"알루미늄|티타늄|복합 장갑":`Aluminum|Titanium|Composite`,스프링:`Springs`,"스포츠|레이스|프로 코일오버":`Sport|Race|Pro Coilovers`,"조향 응답":`Steering response`,부스터:`Boost`,"인젝터|듀얼 분사|오버차지":`Injector|Dual Jet|Overcharge`,"니트로 출력":`Nitro power`," · 외관 변경":` · Cosmetic`,오리지널:`Stock`,글로스:`Gloss`,그라데이션:`Gradient`,크롬:`Chrome`,펄:`Pearl`,카멜레온:`Shift`,"레드록 패스":`Red Rock Pass`,"아이언 밸리":`Iron Valley`,"스톰 리지":`Storm Ridge`,"프리즘 빙하":`Prism Glacier`,"에코 동굴림":`Echo Woods`,"아주르 코스트":`Azure Coast`,"바이퍼 GT":`Viper GT`,"머슬카  •  드리프트 특화":`Muscle • Built for drifting`,"바하 V8":`Baja V8`,"픽업  •  비포장과 충각에 강함":`Pickup • Dirt and ramming`,"팬텀 RS":`Phantom RS`,"스포츠카  •  가속과 최고속":`Sports • Acceleration and speed`,"에어로 X1":`Aero X1`,"포뮬러  •  포장도로와 고속 선회":`Formula • Fast paved corners`,"더스트 잭":`Dust Jack`,"버기  •  험로와 빠른 방향 전환":`Buggy • Agile on rough terrain`,"헬벤트 32":`Hellbent 32`,"핫로드  •  직선 가속과 긴 슬라이드":`Hot rod • Fast straights and long slides`,"골리앗 6×6":`Goliath 6×6`,"헤비 트럭  •  중장갑과 충각":`Heavy truck • Armor and impact`,"스위치 RX":`Switch RX`,"랠리 해치  •  복합 노면과 급선회":`Rally hatch • Mixed terrain and tight turns`,머신건:`Machine Gun`,화염방사기:`Flamethrower`,레이저포:`Laser`,샷건:`Shotgun`,레일건:`Railgun`,쌍열포:`Twin Guns`,고폭포:`HE Cannon`,펄스포:`Pulse Gun`,"실드 전개":`Shield up`,"긴급 수리":`Emergency repair`,"EMP 방전":`EMP fired`," 장착":` equipped`," 획득":` acquired`,"실드 획득":`Shield acquired`,"긴급 수리 획득":`Repair kit acquired`,"EMP 획득":`EMP acquired`,"　·　정중앙 +10 NITRO":` · Center hit +10 NITRO`,"클린 추월　+25 NITRO":`Clean pass +25 NITRO`,가속:`Gas`,제동:`Brake`,왼쪽:`Left`,오른쪽:`Right`,드리프트:`Drift`,니트로:`Nitro`,주무기:`Fire`,로켓:`Rocket`,"로켓은 최대 3발까지 장전됩니다. 누를 때마다 한 발씩 발사하고, 5.5초마다 한 발씩 자동 충전됩니다.":`Carry up to 3 rockets. Each press fires one. One rocket reloads every 5.5 seconds.`,아이템:`Item`,"후방 확인":`Look back`,"다음 무기":`Swap gun`,"조준 초기화":`Reset aim`,"조준 ←":`Aim ←`,"조준 →":`Aim →`,"조준 ↑":`Aim ↑`,"조준 ↓":`Aim ↓`,무기:`Weapon`,실드:`Shield`,수리:`Repair`,"캐니언 점프":`Canyon Jump`,"360° 루프":`360° Loop`,"교량 점프":`Bridge Jump`,"착지 실패 · 진입 구간으로 복귀":`Missed jump · Resetting`,"착지 ":`Landed `," m　·　니트로 +15":` m · Nitro +15`,"360° 루프 통과":`Loop cleared`,"　·　140 km/h 권장":` · Aim for 140 km/h`," 조준 중":` targeting you`,"세션 만료 · 새로고침":`Session expired · Reload`,"저장 대기 · 재시도":`Save pending · Retry`,"기록을 불러오는 중…":`Loading times…`,"전체 서킷":`All circuits`,"내 최고 ":`My best `,"개인 기록 없음":`No time yet`,건:` runs`,"아직 완주 기록이 없습니다.":`No runs yet.`,"기록을 불러오지 못했습니다. 다시 선택해 주세요.":`Could not load times. Try again.`,"왼쪽 순위는 해당 경기의 최종 순위입니다.":`Rank shows your finish position in each race.`,"코스별 개인 최고 기록에 순위를 표시합니다.":`Each driver's fastest run per circuit earns a rank.`,차량:`Cars`,도색:`Paint`,외관:`Style`,성능:`Tune`,"특수 무기":`Weapons`,상점:`Shop`,"나가기 ↗":`Exit ↗`,"드래그하여 회전":`Drag to rotate`,미리보기:`Preview`,"전체 차량":`All cars`,"내 차량 ·":`My cars ·`,"선택 중":`Selected`,"기본 · 불러오기":`Stock · Load`,"보유 · 불러오기":`Owned · Load`,"특수 무기 미장착":`No special weapon`," 부족":` short`," 구매 · 탑승":` · Buy and drive`," · 장착 ":` · Parts `,"종 · 자동 저장":` · Saved`,"도색 무료 · 선택 즉시 적용":`Free paint · Applied instantly`,"초 연속":`s burst`,"4발 × 3회":`3 × 4 missiles`," · 위력 ×":` · Damage ×`," · 대기 30초":` · 30s cooldown`,"장착 중":`Fitted`,보유:`Owned`," · 반동 감속 {percent}%":` · {percent}% recoil`,"<button data-listen>소리 듣기</button>":`<button data-listen>Listen</button>`,"장착 해제":`Remove`,장착하기:`Equip`," 구매 · 장착":` · Buy and fit`,"접지 +":`Grip +`,"니트로 +":`Nitro +`,"골드가 부족합니다.":`Not enough gold.`,"저장에 실패했습니다. 연결을 확인하세요.":`Save failed. Check your connection.`," G 지급 완료":` G earned`,"정산 종료 · 잔액 ":`Balance · `,"특수 무기 충전 중 · ":`Weapon cooldown · `,초:`s`,"주황색 무기 보급품을 획득하세요":`Collect an orange weapon crate`,"관통  ":`Breach `,"소리 켜기":`Unmute`,음소거:`Mute`,"전체 화면":`Full screen`,돌아가기:`Back`,게스트:`Guest`,"골드 ":`Gold `,"CPU 난이도와 골드 지급률":`CPU difficulty and gold rewards`,"드라이버 ID":`Driver ID`,"아이디 입력 · 4자 이상":`ID · 4+ characters`,비밀번호:`Password`,"비밀번호 · 4자 이상":`Password · 4+ chars`,"비밀번호 확인":`Confirm password`,"게스트로 시작":`Play as guest`,"완주 기록과 ID는 공개됩니다. 골드 획득과 상점 이용은 회원 전용입니다.":`IDs and times are public. Sign up to earn gold and use the shop.`,"게임 소개 · 제작 노트 ↗":`Making of Wreckfang (KR) ↗`,"비밀번호 등록":`Set password`,회원가입:`Sign up`,로그인:`Log in`,"로그인으로 돌아가기":`Back to login`,"새 ID로 회원가입":`Create an account`,"기존 ID입니다. 새 비밀번호를 두 번 입력하세요.":`Existing ID. Enter your new password twice.`,"ID는 문자·숫자·_·- 4~24자입니다.":`Use 4–24 letters, digits, underscores or hyphens.`,"기존 회원은 첫 로그인에서 비밀번호를 등록하세요.":`Returning drivers must set a password on first login.`,"문자·숫자·_·- 4~24자 · Guest 번호는 전용 ID입니다.":`Use 4–24 letters, digits, _ or -. Guest numbers are reserved.`,"비밀번호를 4자 이상 입력하세요.":`Enter at least 4 characters.`,"비밀번호가 일치하지 않습니다.":`Passwords do not match.`,"드라이버 확인 중…":`Checking ID…`,"ID 또는 비밀번호를 확인하세요.":`Check your ID and password.`,"이전에 로그인했던 기기에서 비밀번호를 설정하세요.":`Set your password on the device you used before.`,"이미 사용 중인 ID입니다.":`That ID is taken.`,"잠시 후 다시 시도해 주세요.":`Wait a moment and try again.`,"로그인 실패 · 서버 연결을 확인해 주세요.":`Login failed. Check your connection.`,기록:`Records`,"서킷별 기록":`Circuit records`,전체:`All`,"전체 기록":`All times`,"내 이력":`My runs`,정렬:`Sort`,"빠른 기록순":`Fastest`,최신순:`Latest`,순위:`Rank`,드라이버:`Driver`,서킷:`Circuit`,"완주 일시":`Finished`,"완주 기록":`Race time`,"베스트 랩":`Best lap`,"‹ 이전":`‹ Prev`,"다음 ›":`Next ›`,로그아웃:`Log out`,"통산 우승":`Wins`,"레이스 시작":`Quick race`,"챔피언십 계속":`Resume cup`,챔피언십:`Championship`,"차량 변경":`Switch car`,조작법:`Controls`,설정:`Settings`," 출발":` · Go`,"서킷 선택":`Select circuit`,비포장:`Dirt`,빙판:`Ice`,숲길:`Forest`,모래:`Sand`,"좌우 조향":`Steering`,"코너 보조":`Turn assist`,"터치 자동 가속":`Auto gas`,"조향 패드 위치":`Steering side`,"조준하며 발사":`Fire while aiming`,"버튼 크기":`Control size`,"버튼 높이":`Raise controls`,"이 기기에서만 저장":`On this device`,"배치 초기화":`Reset layout`,"밀어서 발사":`Drag to fire`,"밀어서 조준하며 발사, 두 번 탭하면 중앙으로":`Drag to aim and fire, double-tap to center`,"조향 패드 중앙에서 멀어질수록 크게 돕니다.":`Drag farther from the center of the steering pad to turn harder.`,"조준하며 발사를 켜면 조준 패드를 밀면서 주무기를 쏩니다. 손을 떼면 사격이 멈추고 조준점은 유지됩니다. 두 번 탭하면 중앙으로 돌아옵니다.":`Enable Fire while aiming to fire your main weapon as you drag the aim pad. Release to stop firing and hold your aim. Double-tap to center.`,"발사를 누른 채 밀어도 조준할 수 있습니다. 제동과 가속, 니트로 사이를 손을 떼지 않고 이동할 수 있습니다.":`You can also drag the Fire button to aim. Slide between Brake, Gas and Nitro without lifting your thumb.`,"조향 감도":`Steer sensitivity`,"조준 감도":`Aim speed`,"조향 중 위로 밀면 드리프트하고 내리면 풀립니다.":`Slide up while steering to drift. Slide down to release.`,"코너 보조는 손을 뗄 때 쏠림을 줄이고 자동 가속 중 급커브 앞에서 감속합니다. 드리프트 중에는 꺼집니다.":`Turn assist steadies the car when you let go. With auto gas, it also slows you down before sharp turns. It switches off while drifting.`,"오른쪽 조준 패드를 밀면 조준점만 움직입니다. 손을 떼도 위치가 유지됩니다. 두 번 탭하면 중앙으로 돌아옵니다. 발사를 누른 채 밀어도 조준할 수 있습니다. 로켓도 같은 조준점을 사용합니다.":`Drag the right pad to aim. Release to hold your aim or double-tap to center it. You can drag while firing. Rockets use the same aim.`,"좌우 버튼":`Buttons`,슬라이드:`Slider`,켜짐:`On`,꺼짐:`Off`,"방향 버튼을 짧게 누르면 조금, 길게 누르면 크게 돕니다. 손을 떼지 않고 반대쪽으로 밀어도 됩니다.":`Tap to turn a little, hold for a tighter turn or slide across to change direction.`,"왼쪽 패드 중앙에서 멀어질수록 크게 돕니다.":`Drag farther from the center of the left pad to turn harder.`,"기본값 복원":`Reset keys`,"방향키로도 운전할 수 있습니다. 마우스로 조준하고 왼쪽 버튼으로 발사합니다. 우클릭은 로켓, 휠은 무기 전환, 휠 클릭은 조준 초기화입니다. ESC로 일시정지합니다.":`You can also drive with the arrow keys. Aim with the mouse, left-click to fire and right-click for rockets. Scroll to switch weapons and click the wheel to reset aim. Press Esc to pause.`,"입력…":`Key…`,"원하는 키를 누르세요 · ESC 취소":`Press a key · Esc cancels`,"키를 눌러 변경 · 중복 시 서로 교환":`Select a key to rebind · Duplicates swap`,"PC 키 설정":`Keyboard`,"터치 설정":`Touch`,"앞차 뒤에서 ‘추월 준비’가 뜨면 2.5초 안에 부딪히지 않고 앞질러 보세요. 니트로가 25 충전되고 3초 동안 니트로 가속이 강해집니다.":`When PASS READY appears, overtake cleanly within 2.5 seconds to earn 25 nitro and a stronger boost for 3 seconds.`,"주황색 보급품으로 다른 차의 무기를 얻으세요.":`Orange crates give you another car’s weapon.`,"고유 무기, 상점에서 장착한 특수 무기, 보급 무기 순으로 전환합니다. 특수 무기는 발사 종료 후 30초 동안 충전됩니다. 파괴되면 보급 무기를 잃습니다.":`to cycle through your stock, special and pickup weapons. Special weapons cool down for 30 seconds after firing. A wreck costs you your pickup weapon.`,"레드록 패스와 아주르 코스트에서 경사로를 밟아 점프하세요. 교량은 시속 140km 이상을 권장합니다. 착지하면 니트로 15를 받습니다. 아이언 밸리의 360° 루프에서는 가속을 유지하세요.":`Hit the ramps on Red Rock Pass and Azure Coast. Aim for 140 km/h or more at the bridge. Land safely for 15 nitro. Keep accelerating through the Iron Valley loop.`,"무기 이름을 눌러":`Tap the weapon name`,소리:`Audio`,"화면 흔들림":`Camera shake`,"그래픽 품질":`Graphics`,음악:`Music`,효과음:`SFX`,자동:`Auto`,균형:`Balanced`,고화질:`High`,"조작 설정":`Controls`,'<a class="makingLink" href="/making-of/" target="_blank" rel="noopener">게임 소개 · 제작 노트 ↗</a>':`<a class="makingLink" href="/making-of/" target="_blank" rel="noopener">Making of Wreckfang (KR) ↗</a>`,일시정지:`Pause`,계속하기:`Resume`,"다시 시작":`Restart`,"메인 메뉴":`Main menu`,"챔피언 등극":`Champion`,"최종 순위":`Final standings`,"라운드 결과":`Round results`,우승:`Victory`,"레이스 완주":`Race complete`,"/　클린 코너":`/ Clean turns`,"·　추월":`· Passes`,"·　격파":`· Kills`,"골드 보상은 회원 전용입니다":`Members earn gold`,"G 정산 중":`G pending`,"다음 경기":`Next race`,"다시 달리기":`Race again`,"  /  외장 파손":` / Panel lost`,"/　출발 준비 중":`/ Preparing grid`,"출발 등록 실패 · 연결을 확인해 주세요.":`Start failed. Check your connection.`,"다시 시도":`Retry`,"로그아웃하면 이 게스트로 다시 접속할 수 없습니다. 공개 기록은 남습니다. 로그아웃할까요?":`You cannot return to this guest profile after logging out. Your times will stay public. Log out?`,"로그아웃하지 못했습니다. 다시 시도해 주세요.":`Could not log out. Try again.`,"문자 키를 선택하세요 · M은 음소거 전용":`Choose a letter · M is reserved for mute`,"추월 ":`Pass `,"지속 분사":`Sustained`,"격파 부스트":`Wreck Boost`,"복귀 보호　":`Protected `,"주무기 과열":`Overheated`,"니트로 강화 ":`Nitro bonus `,"추월 준비　":`PASS READY `,"빈 슬롯":`Empty`,코너:`Turn`,"코스 이탈":`Off track`,"접지력 상실":`Grip lost`,"실드 ":`Shield `,"엔진 화재":`Engine fire`,"드리프트 가속 준비":`Drift boost ready`,"자동 가속":`Auto gas`,"가속 버튼 누르기":`Hold gas`,"　·　◀ ▶ 길게 눌러 회전":` · Hold ◀ ▶ to steer`,"　·　좌우로 밀어 조향":` · Slide to steer`,"가속　":`Gas `," · 반동 −":` · Recoil −`,"발사 준비":`Ready`,"<small>고유</small>":`<small>Stock</small>`," · 준비":` · Ready`,"서버 연결을 확인하고 다시 시도해 주세요.":`Check your connection and try again.`,"게임을 불러오지 못했습니다. 인터넷 연결과 브라우저 하드웨어 가속을 확인한 뒤 다시 시도해 주세요.":`Could not load the game. Check your connection and browser hardware acceleration, then try again.`,"WRECKFANG • 레크팽":`WRECKFANG • Combat Racing`,"8대가 맞붙는 3랩 전투 레이싱. 바이퍼 GT로 출발해 비포장 협곡을 돌파하고, 직접 조준해 추월 기회를 만드세요.":`Eight cars. Three laps. Race the Viper GT through a canyon and shoot your way to the front.`,"WRECKFANG · 레크팽 | 3D 전투 레이싱":`WRECKFANG | 3D Combat Racing`,"차량 8대, 서킷 6곳, 승부는 3랩. PC와 모바일에서 바로 달리세요.":`Eight cars, six circuits and three laps. Play on desktop or mobile.`,"석양의 협곡을 질주하는 27번 팬텀 RS와 추격하는 픽업트럭":`A pickup chases the No. 27 Phantom RS through a canyon at sunset`,"WRECKFANG · 레크팽":`WRECKFANG`,"여덟 대의 차량으로 겨루는 3랩 전투 레이싱":`Three laps of combat racing with eight cars`,"주무기 전환":`Switch weapon`,"아이템 사용":`Use item`,후방:`Rear`,"↑ 드리프트":`↑ Drift`,"조준점 중앙 복귀":`Reset aim`,중앙:`Center`,"왼쪽으로 조향":`Steer left`,"오른쪽으로 조향":`Steer right`,"밀어서 조준, 두 번 탭하면 중앙으로":`Drag to aim, double-tap to center`,"밀어서 조준":`Drag to aim`,발사:`Fire`,언어:`Language`,한국어:`Korean`,차종:`Car`},un=`wfLanguage`,dn=globalThis.document?.documentElement?.lang===`en`?`en`:`ko`,fn=[`auto`,`ko`,`en`],pn=`auto`;try{let e=globalThis.localStorage?.getItem(un);fn.includes(e)&&(pn=e)}catch{}var mn=pn===`auto`?dn:pn,V=e=>mn===`en`&&Object.hasOwn(ln,e)?ln[e]:e,hn=e=>mn===`en`?`P`+e:e+`위`,gn=[];function _n(e){gn.push(e),e()}function vn(e,t){let n=[];for(let r of Object.values(e))for(let e of t)typeof r[e]==`string`&&n.push([r,e,r[e]]);_n(()=>{for(let[e,t,r]of n)e[t]=V(r)})}function yn(e){if(fn.includes(e)){pn=e;try{globalThis.localStorage?.setItem(un,e)}catch{}mn=e===`auto`?dn:e;for(let e of gn)e()}}var bn=new L(0,1,0),xn=e=>e*e*(3-2*e),Sn=e=>Math.max(0,Math.min(1,e)),Cn={0:{start:554,gap:0,rise:3.1,name:`캐니언 점프`},1:{start:1460,span:216,radius:34,name:`360° 루프`},5:{start:752,gap:26,rise:3.4,name:`교량 점프`}};function wn(e,t){let n=Cn[e];if(!n)return;let{start:r,span:i,radius:a,rise:o}=n;if(!i){for(let e=-30;e<18;e++){let n=e<=0?(1+e/30)**2:1-xn(e/18);t[r+e].y+=o*n}return{...n}}let s=t[r].clone(),c=t[r+2].clone().sub(t[r-2]).setY(0).normalize(),l=c.clone().cross(bn);for(let e=1;e<=113;e++)for(let n of[-1,1]){let i=t[r+n*e];i.addScaledVector(l,14*n*xn(1-e/114)),i.y+=(s.y-i.y)*xn(Sn(1-e/51))}let u=Array.from({length:i+1},(e,t)=>{let n=t/i,r=n*2*Math.PI;return s.clone().addScaledVector(c,a*Math.sin(r)).addScaledVector(bn,a*(1-Math.cos(r))).addScaledVector(l,28*xn(n)-14)});return t.splice(r,1,...u),{...n,right:l}}function Tn(e,t,n,r){if(!e)return{};let{start:i,span:a,gap:o}=e,s=t-i;if(!a)return{gap:s>=0&&s<o,ramp:s>=-30&&s<0,landing:s>=o&&s<o+7};let c=s>=-2&&s<=a+2;return c&&r.copy(e.right).addScaledVector(n,-e.right.dot(n)).normalize(),{loop:c,deck:s>=-64&&s<a+64}}var En=(e,t)=>(t%e.length+e.length)%e.length;function er(e,t,n){let r=e.track,i=r.stunt;if(!i||i.span||t.flight)return;let a=i.start+r.length*Math.floor(t.s/r.length);if(n>=a||t.s<a)return;let o=r.at(a-3).f.y;t.flight={lip:a,elapsed:0,y:r.point(a,t.x).y,vy:t.v*o,angle:Math.asin(o),miss:!1},t.v*=Math.sqrt(1-o*o),t.drift=!1,t.scrub=0,t.slide=0,t.turbo=!1,t.charge=0,e.emit(`launch`,{c:t})}function tr(e){e.air=0,e.flight=null}function nr(e,t,n,r){let i=e.track,a=t.flight,o=r.steer??+!!r.right-!!r.left,s=25*Math.max(1,(t.v/(i.stunt.gap?69:68))**2);a.elapsed+=n,t.braking=!1,t.thrust*=Math.exp(-n*5),t.side+=(o*4-t.side*2.3)*n,t.x+=t.side*n,t.s+=n*t.v,a.y+=a.vy*n-.5*s*n*n,a.vy-=s*n,a.angle+=(Math.atan2(a.vy,Math.max(16,t.v))-a.angle)*Math.min(1,n*7);let c=i.point(t.s,t.x).y;t.air=a.y-c;let l=t.s-a.lip,u=8.16+i.at(t.s).widthDelta-(t.halfWidth-1.06);if(!a.miss&&a.vy<=0&&t.air<=0){if(l<i.stunt.gap||Math.abs(t.x)>u)a.miss=!0,a.stop=l<i.stunt.gap?a.lip+i.stunt.gap-1:t.s+6,t.ghost=2,t.id||e.message(V(`착지 실패 · 진입 구간으로 복귀`),1.4);else{let n=i.at(t.s),r=Math.max(0,(n.f.y*t.v-a.vy)*n.u.y),o=Sn((r-1.5)*Math.sqrt(t.mass)/21);t.landingLoad=o,tr(t),t.impactTime=.4,t.side*=.42,t.boost=Math.min(100,t.boost+15),e.emit(`land`,{c:t,distance:l,speed:r,impact:o,dirt:n.dirt}),t.id||e.message(V(`착지 `)+Math.round(l)+V(` m　·　니트로 +15`),1.45);return}}a.miss&&(t.s=Math.min(t.s,a.stop),t.air<-7&&(t.s=a.lip-54,t.x=0,t.v=36,t.side=t.steer=t.tail=t.tailRate=t.yaw=0,t.ghost=1.35,t.invalid=!0,tr(t),e.placeRecovery(t),e.emit(`recover`,{c:t})))}function rr(e,t,n,r){let i=e.track,a=i.stunt;if(t.impactTime=Math.max(0,t.impactTime-n),!a)return!1;if(t.flight)return nr(e,t,n,r),!0;if(!a.span)return!1;let o=En(i,t.s)-a.start;return o>=0&&o<a.span?(t.inLoop||(t.inLoop=!0,t.pastCrest=!1,e.emit(`loop`,{c:t})),!t.pastCrest&&o>=a.span*.5&&(t.pastCrest=!0,e.emit(`inverted`,{c:t})),t.v=Math.max(36,t.v)):t.inLoop&&(t.inLoop=!1,o>=a.span&&t.pastCrest&&e.emit(`loopExit`,{c:t}),t.pastCrest=!1,t.id||e.message(V(`360° 루프 통과`),1.3)),!1}function ir(e,t){let n=e.stunt;if(!n||t.dead||t.flight?.miss)return``;let r=En(e,t.s)-n.start;return t.flight?`AIR　`+Math.max(0,Math.floor(t.s-t.flight.lip))+` m`:n.span&&r>=0&&r<n.span?`LOOP　`+Math.floor(360*r/n.span)+`°`:r>=0||r<-129?``:V(n.name)+`　`+Math.ceil(-r)+` m`+(n.gap?V(`　·　140 km/h 권장`):``)}var ar=[0,1e3,500,300,100,50,50,50,50],or;_n(()=>{or=[V(`쉬움`),V(`중간`),V(`어려움`),V(`최고난이도`)]});var sr=[100,150,200,300],cr=(e,t)=>ar[e]*sr[t]/100,lr=[0,0,6e3,12e3,4e3,8e3,1e4,5e3],ur=e=>`car-`+e,dr=(e,t)=>lr[t]===0||e.includes(ur(t)),fr=[{id:`avenger`,slot:`special`,name:`A-10 발칸포`,price:1e4,info:`GAU-8/A · 30×173mm 열화우라늄탄 · 분당 3,900발`,duration:5,rate:65,mult:3,range:164},{id:`swarm`,slot:`special`,name:`유도 미사일`,price:15e3,info:`전방 목표 추적 · 4발씩 3회 발사 (총 12발)`,duration:1,rate:3,mult:4,range:185},{id:`prism`,slot:`special`,name:`쌍발 레이저포`,price:15e3,info:`가까운 전방 차량 자동 조준 · 쌍발 연속 조사`,duration:7,rate:10,mult:3,range:100}];vn(fr,[`name`,`info`]);var pr,mr,hr,gr;_n(()=>{pr={decal:[V(`데칼`),V(`레이싱 체커|더블 스트라이프|플레임|그리드|사선 절개|벌집|스피드 스타|리플|타이거|피니시 라인`),250,75],bumper:[V(`범퍼`),V(`램 바|크로스|앵커|레일|워든|브리처|바스티온|타이탄`),500,250,V(`내구도`),6],wing:[V(`윙`),V(`클럽|에어핀|스프린트|GT 윙|팔콘|하이 다운포스`),600,350,V(`접지력`),1],rim:[V(`휠`),V(`실버|골드|러스트|블루|크림슨|화이트`),300,100],neon:[V(`네온`),V(`아이스|앰버|바이올렛|라임|체리|민트`),450,100],engine:[V(`엔진`),V(`스트리트|스포츠|레이스|터보`),1200,900,V(`최고 속도`),2],tire:[V(`타이어`),V(`투어링|세미 슬릭|컴파운드|울트라`),850,800,V(`접지력`),3],armor:[V(`장갑`),V(`알루미늄|티타늄|복합 장갑`),1200,1200,V(`내구도`),25],spring:[V(`스프링`),V(`스포츠|레이스|프로 코일오버`),700,700,V(`조향 응답`),4],turbo:[V(`부스터`),V(`인젝터|듀얼 분사|오버차지`),1100,1100,V(`니트로 출력`),8]},mr=Object.entries(pr).flatMap(([e,[t,n,r,i,a,o]])=>n.split(`|`).map((n,s)=>({slot:e,id:e+`-`+(s+1),level:s+1,name:n,group:t,price:r+i*s,info:a?a+` +`+o*(s+1)+(e===`armor`||e===`bumper`?``:`%`):t+V(` · 외관 변경`)}))),hr=[...fr,...mr],gr=Object.fromEntries(hr.map(e=>[e.id,e]))});function _r(e){let t=t=>(gr[e[t]]?.level||0)*(pr[t][5]||0);return{hp:t(`bumper`)+t(`armor`),grip:1+(t(`wing`)+t(`tire`))/100,speed:1+t(`engine`)/100,response:1+t(`spring`)/100,boost:1+t(`turbo`)/100}}var vr;_n(()=>{vr=[V(`오리지널`),V(`글로스`),V(`그라데이션`),V(`크롬`),V(`펄`),V(`카멜레온`)]});function yr(e){let t=1+Math.floor((e-8)/72),n=(e-8)%72,r=n%18*20,i=[27,43,56,72][Math.floor(n/18)],a=(e,t)=>`hsl(`+e+`, 84%, `+t+`%)`,o=a(r,i),s=a(r+(t===5?155:68),Math.min(78,i+10));return{mode:t,base:o,end:s,preview:t===1?o:t===3?`linear-gradient(145deg,`+o+`,#fff 45%,#101820 65%,`+o+`)`:`linear-gradient(120deg,`+o+`,`+s+`)`}}function br(e,t){let n=e+.32;return t===`avenger`?[[0,n,-1.62]]:t===`swarm`?[-.73,-.36,.36,.73].map(e=>[e,n,-.85]):[[-.57,n,-1.24],[.57,n,-1.24]]}function xr(e,t){if(t<2)return{};let n=t===3,r=[null,{special:`prism`,tire:`tire-2`,armor:`armor-1`},{engine:`engine-2`,wing:`wing-2`},{turbo:`turbo-1`,tire:`tire-2`},{special:`swarm`,bumper:`bumper-2`,armor:`armor-1`},{armor:`armor-2`,engine:`engine-1`},{bumper:`bumper-3`,turbo:`turbo-1`},{special:`avenger`,tire:`tire-1`,engine:`engine-1`}][e];return n?{...r,special:r.special||(e===5?`swarm`:`avenger`),tire:`tire-`+(e%2?4:3),engine:`engine-`+(e%2?3:4),armor:`armor-`+(e%3+1),turbo:`turbo-`+(e%2?2:3)}:r}function Sr(e,t,n,r,i){let a=t.special;if(a.active)return!0;let o=e.difficulty===3;if(a.cool||t.jam||t.ghost||e.t<8+2*t.id||e.t<e.nextSalvo||!n||r<8||r>(o?76:57)||n.shield||t.flight)return a.lock=0,!1;if(a.lock&&a.mark===n.id||(a.mark=n.id,a.lock=o?.72:1.1,n.id||e.message(t.name+` · `+a.spec.name+V(` 조준 중`),a.lock)),a.lock-=i,a.lock>0)return!0;a.lock=0;let s=r/Math.max(150,a.weapon.speed+t.v*.79-n.v),c=e.track.point(n.s+n.v*s,n.x+n.side*s,n.height*.57).sub(wr(e,t,0));return a.selected=!0,ni(e,t,c)?(e.nextSalvo=e.t+(o?2.1:3.4),t.gun=1.4,t.burst=0,!0):(a.selected=!1,!1)}function Cr(e,t,n){let r=_r(t);e.steeringResponse=r.response,e.top*=r.speed,e.grip*=r.grip,e.hp=e.maxHP+=r.hp,e.boostScale=r.boost;let i=gr[t.special];if(i)return e.special={spec:i,selected:!1,active:0,cool:0,shots:0,tips:br(e.height,i.id),weapon:{kind:{avenger:`gun`,swarm:`rocket`,prism:`laser`}[i.id],power:n*i.mult,range:i.range,speed:i.id===`swarm`?124:310}}}function wr(e,t,n){let[r,i,a]=t.special.tips[n],o=e.track.at(t.s),s=Math.cos(t.yaw),c=Math.sin(t.yaw);return e.pos(t,i).addScaledVector(o.r,r*s-a*c).addScaledVector(o.f,-a*s-r*c)}function Tr(e,t){let n=t.special.spec.range;return e.cars.filter(r=>r!==t&&!r.dead&&!r.ghost&&!r.finish&&e.gap(t,r)>0&&e.gap(t,r)<n).sort((n,r)=>e.pos(t).distanceToSquared(e.pos(n))-e.pos(t).distanceToSquared(e.pos(r)))}function Er(e,t){let n=t.special,{spec:r,weapon:i}=n,a=r.id===`avenger`?[]:Tr(e,t),o=e.track.at(t.s);n.shots++;for(let s=0;s<n.tips.length;s++){let c=wr(e,t,s),l=r.id===`swarm`,u=l?a[s%a.length]:a[0],d=u?e.pos(u,u.height*.53).sub(c).normalize():n.aim.clone();l&&d.lerp(o.f,.58).addScaledVector(o.u,.12).addScaledVector(o.r,n.tips[s][0]*.34).normalize();let f={owner:t,p:c,d,s:t.s-n.tips[s][2],age:0,travel:0,weapon:i,kind:i.kind,rocket:l,speed:i.speed+t.v*.79,socket:s,special:r.id,target:l?u:null,side:Math.sign(n.tips[s][0])||1};e.bullets.push(f),e.emit(`shot`,f)}}function ei(e,t){let n=e.special?.recoil;if(!n)return;n.elapsed=Math.min(n.duration,n.elapsed+t);let r=n.elapsed/n.duration,i=n.speed*(1-.1*r);e.v=Math.min(e.v,Math.max(e.inLoop?36:0,i)),n.elapsed>=n.duration-1e-8&&(e.special.recoil=null)}function ti(e){let t=e.special;t.lock=0,t.recoil=null,t.active>0&&(t.cool=30),t.active=0,t.selected=!1}function ni(e,t,n){let r=t.special;return e.t<0||r.active||r.cool||t.dead||t.finish||t.ghost||t.jam||(r.aim=n.clone().normalize(),r.spec.id===`avenger`&&r.aim.dot(e.track.at(t.s).f)<.28)?!1:(r.recoil={speed:Math.max(6,t.v),elapsed:0,duration:r.spec.duration||1},r.active=r.spec.duration,r.shots=0,Er(e,t),r.active||(r.cool=30,r.selected=!1),!0)}function ri(e,t,n){let r=t.special;if(r.cool=r.cool<=n+1e-8?0:r.cool-n,!r.active)return;if(t.dead||t.finish||t.jam)return ti(t);r.active=Math.max(0,r.active-n);let{duration:i,rate:a}=r.spec;for(;r.shots<i*a&&r.shots/a<=i-r.active+1e-8;)Er(e,t);r.active<1e-8&&(r.cool=30-r.active,r.active=0,r.selected=!1)}function ii(e,t,n){if(t.target.dead||t.target.finish||t.target.ghost){t.target=null;return}let r=e.pos(t.target,t.target.height*.54),i=e.track.at(t.target.s).f,a=Math.min(.23,r.distanceTo(t.p)/t.speed);r.addScaledVector(i,a*t.target.v).sub(t.p).normalize(),t.d.lerp(r,1-Math.exp(-n*19)).normalize()}var ai=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/asphalt_02-Diffuse-B-bb-8fc.webp`,oi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/asphalt_02-nor_gl-BNpJUS4W.webp`,si=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/asphalt_snow-Diffuse-BmhdF0GP.webp`,ci=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/belfast_sunset_puresky-BzQrBceR.webp`,li=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/cliff_side-Diffuse-BJgxkqu2.webp`,ui=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/cliff_side-nor_gl-DtFbcHNj.webp`,di=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/coast_sand_01-Diffuse-CGdmenQl.webp`,fi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/coast_sand_01-nor_gl-BCYbzK1K.webp`,pi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/concrete_wall_004-Diffuse-BNazQIJA.webp`,mi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/concrete_wall_004-nor_gl-uVrMbD_S.webp`,hi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/evening_road_01_puresky-CuHbMK9O.webp`,gi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/fern-Zp0WtMSx.webp`,_i=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/fir-bark-Tuqk3yS4.webp`,vi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/fir-spray-B9BjNIYk.webp`,yi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/kloofendal_48d_partly_cloudy_puresky-Vg6GKSAI.webp`,bi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/kloofendal_overcast_puresky-BcXHsur4.webp`,xi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/leaves_forest_ground-Diffuse-CR3wTRqm.webp`,Si=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/leaves_forest_ground-nor_gl-DM3M9GpP.webp`,Ci=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/marble_cliff_03-Diffuse-Br7s347b.webp`,wi=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/marble_cliff_03-nor_gl-D7_IL1tC.webp`,Ti=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/marble_cliff_05-Diffuse-D2yqfxy2.webp`,Ei=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/marble_cliff_05-nor_gl-Y4uAkv2C.webp`,ea=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/mossy_rock-Diffuse-Cqlwe8jW.webp`,ta=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/mossy_rock-nor_gl-BJuUVlAe.webp`,na=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/rock_face_03-Diffuse-CzIWVB3Q.webp`,ra=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/rock_face_03-nor_gl-C6kJhKgK.webp`,ia=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/rusty_metal_sheet-Diffuse-DEQgRRkD.webp`,aa=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/rusty_metal_sheet-nor_gl-DgP3Dvtf.webp`,oa=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/snow_02-Diffuse-B4Fch7UB.webp`,sa=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/snow_02-nor_gl-CG-FuwlN.webp`,ca=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/table_mountain_1_puresky-DABfV5Cx.webp`,la=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/worn_asphalt-Diffuse-C4yB4OR9.webp`,ua=new URL(`sun-0-BPZLkZSA.png`,import.meta.url).href,da=new URL(`sun-1-Dxv2FsPR.png`,import.meta.url).href,fa=new URL(`sun-2-ecQwCHl3.png`,import.meta.url).href,pa=new URL(`sun-3-w2y8liat.png`,import.meta.url).href,ma=new URL(`sun-4-BN_W1Meg.png`,import.meta.url).href,ha=new URL(`sun-5-uGdr5nT6.png`,import.meta.url).href,ga=new URL(`asphalt_snow-Diffuse-DdEvfP1u.jpg`,import.meta.url).href,_a=new URL(`belfast_sunset_puresky-DGoJNgBs.jpg`,import.meta.url).href,va=new URL(`brick-diff-BT1SIANt.jpg`,import.meta.url).href,ya=new URL(`brick-nor_gl-QCsMxnD2.jpg`,import.meta.url).href,ba=new URL(`cast-diff-BJkOtrfx.jpg`,import.meta.url).href,xa=new URL(`cast-nor_gl-C8-r5HuZ.jpg`,import.meta.url).href,Sa=new URL(`cliff_side-Diffuse-CRLZc1mW.jpg`,import.meta.url).href,Ca=new URL(`cliff_side-nor_gl-C4mUnLw9.jpg`,import.meta.url).href,wa=new URL(`coast_sand_01-Diffuse-BxSpwZ1G.jpg`,import.meta.url).href,Ta=new URL(`coast_sand_01-nor_gl-magADsLm.jpg`,import.meta.url).href,Ea=new URL(`concrete_wall_004-Diffuse-Dm4--GN4.jpg`,import.meta.url).href,eo=new URL(`concrete_wall_004-nor_gl-DUgHY1W7.jpg`,import.meta.url).href,to=new URL(`evening_road_01_puresky-Cn3RgMfr.jpg`,import.meta.url).href,no=new URL(`headland-diff-CXdfIsFG.jpg`,import.meta.url).href,ro=new URL(`headland-nor_gl-wUJfYjqQ.jpg`,import.meta.url).href,io=new URL(`kloofendal_48d_partly_cloudy_puresky-DYBUBoXl.jpg`,import.meta.url).href,ao=new URL(`kloofendal_overcast_puresky-BvYoAsTH.jpg`,import.meta.url).href,oo=new URL(`leaves_forest_ground-Diffuse-BAtERE6B.jpg`,import.meta.url).href,so=new URL(`leaves_forest_ground-nor_gl-I1uIHAG4.jpg`,import.meta.url).href,co=new URL(`lintel-diff-BpIKzofp.jpg`,import.meta.url).href,lo=new URL(`lintel-nor_gl-BZcqpXMT.jpg`,import.meta.url).href,uo=new URL(`marble_cliff_03-Diffuse-BuPEy6Bf.jpg`,import.meta.url).href,fo=new URL(`marble_cliff_03-nor_gl-D6o0bEhO.jpg`,import.meta.url).href,po=new URL(`marble_cliff_05-Diffuse-B0Y0NPpR.jpg`,import.meta.url).href,mo=new URL(`marble_cliff_05-nor_gl-DmY55kPL.jpg`,import.meta.url).href,ho=new URL(`mesa-diff-BCWTLCzV.jpg`,import.meta.url).href,go=new URL(`mesa-nor_gl-BKcZxBt_.jpg`,import.meta.url).href,_o=new URL(`moss-diff-C0HKuXY7.jpg`,import.meta.url).href,vo=new URL(`moss-nor_gl-CPSlBHBk.jpg`,import.meta.url).href,yo=new URL(`mossy_rock-Diffuse-mP5-x9qe.jpg`,import.meta.url).href,bo=new URL(`mossy_rock-nor_gl-DKvSJ8SQ.jpg`,import.meta.url).href,xo=new URL(`rusty_metal_sheet-Diffuse-BLrqVY-j.jpg`,import.meta.url).href,So=new URL(`rusty_metal_sheet-nor_gl-oURXVkIt.jpg`,import.meta.url).href,Co=new URL(`shutter-diff-G955rGww.jpg`,import.meta.url).href,wo=new URL(`shutter-nor_gl-CkuRy4Aj.jpg`,import.meta.url).href,To=new URL(`snow_02-Diffuse-C7YoI5fY.jpg`,import.meta.url).href,Eo=new URL(`snow_02-nor_gl-BgEps6Iv.jpg`,import.meta.url).href,es=new URL(`table_mountain_1_puresky-B7X0pdYI.jpg`,import.meta.url).href,ts=new URL(`window-diff-DSqvYnmb.jpg`,import.meta.url).href,ns=new URL(`window-nor_gl-CQ5UB42l.jpg`,import.meta.url).href,rs=new URL(`worn_asphalt-Diffuse-DF9kC_fY.jpg`,import.meta.url).href,is=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/beach-color-D_5cplKo.avif`,as=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/beach-normal-DbTAVL8j.avif`,os=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/crust-color-BT2HcZGZ.avif`,ss=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/firn-fracture-D4Pruzra.avif`,cs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/leafbed-color-Gt-4MW29.avif`,ls=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/leafbed-normal-DtYVh_oo.avif`,us=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/palm-bark-CGGPuiGx.avif`,ds=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/patchwork-color-BLFgD-t2.avif`,fs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/powder-color-BWykJgmb.avif`,ps=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/powder-normal-CFp5X1so.avif`,ms=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/sandstone-color-CQUuQGpn.avif`,hs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/sandstone-normal-CmPdsAaG.avif`,gs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/sandstone-surface-_UUWUagd.avif`,_s=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/schist-color-Bld8QQU0.avif`,vs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/schist-normal-DQHe1R1k.avif`,ys=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/tarmac-color-B054ml-h.avif`,bs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/tarmac-normal-CLFiTjN0.avif`,xs=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/tarmac-surface-uWzfXWiN.avif`,H=typeof window<`u`&&function({width:e,height:t,coarse:n,touches:r,userAgent:i}){let a=r>0&&/Macintosh|iPad/.test(i);return Math.min(e,t)>=600&&(n||a)}({width:screen.width,height:screen.height,coarse:matchMedia(`(any-pointer: coarse)`).matches,touches:navigator.maxTouchPoints,userAgent:navigator.userAgent}),Ss=[{pixels:1152e3,reach:190,probe:0},{pixels:1382400,reach:218,probe:0},{pixels:1728e3,reach:240,probe:0},{pixels:1728e3,reach:302,probe:18},{pixels:216e4,reach:324,probe:24},{pixels:2764800,reach:360,probe:30}];function Cs(e,t,n){let r=[Ss[e],Ss[0],Ss[3],{pixels:3686400,reach:395,probe:36}][t];return{...r,pixels:Math.max(r.pixels,Math.min(n,16e5)),shadows:t===3}}function ws(){let e=0,t=0;return(n,r,i)=>{let a=r>.021||i>8;e=Math.max(0,Math.min(.42,e+(a?.12:-r)));let o=a&&t<4;return t=o?t+1:0,o?-1:e>.14?Math.min(12,n):n}}var Ts=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/bole-diff-DtfVcK-k.avif`,Es=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/bole-nor_gl-BITXa4xF.avif`,ec=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/ledge-diff-BlCYsA-B.avif`,tc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/ledge-nor_gl-CKrU7ICF.avif`,nc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/strand-diff-D5_23o8K.avif`,rc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/strand-leaves-wsric07J.avif`,ic=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/strand-nor_gl-D2-1aucn.avif`,ac=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/block-diff-BYghMJ38.webp`,oc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/block-nor_gl-DIpGodmR.webp`,sc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/brick-diff-CsO7JqkW.webp`,cc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/brick-nor_gl-C_KnIUDf.webp`,lc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/cast-diff-kQkWYbj0.webp`,uc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/cast-nor_gl-CPPMVhMr.webp`,dc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/headland-diff-6dnrBlz0.webp`,fc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/headland-nor_gl-M7Ah7KYp.webp`,pc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/lintel-diff-D12Opx0-.webp`,mc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/lintel-nor_gl-4abRQGqf.webp`,hc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/mesa-diff-BmF3tGyo.webp`,gc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/mesa-nor_gl-DJHWSE-i.webp`,_c=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/moss-diff-BGnzKzOQ.webp`,vc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/moss-nor_gl-ahg2i5-d.webp`,yc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/shutter-diff-DLXSKPbM.webp`,bc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/shutter-nor_gl-wyi2BYEx.webp`,xc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/window-diff-cIYGM2sZ.webp`,Sc=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/window-nor_gl-oPltSGde.webp`,Cc=new URL(`block-BrZ7kjmH.bin`,import.meta.url).href,wc=new URL(`bole-GtrV4knP.bin`,import.meta.url).href,Tc=new URL(`headland-ByHmek2s.bin`,import.meta.url).href,Ec=new URL(`ledge-C9aUMUxK.bin`,import.meta.url).href,el=new URL(`mesa-RWHoVfoa.bin`,import.meta.url).href,tl=new URL(`moss-D56eM-Si.bin`,import.meta.url).href,nl=new URL(`strand-DhEw4e9Q.bin`,import.meta.url).href,rl=new URL(`works-CoXDiEXb.bin`,import.meta.url).href;function il(e,t){let n=new Map,r=[];for(let t=0;t<e.count;t++){let i=[e.getX(t),e.getY(t),e.getZ(t)].map(e=>Math.round(e*1e4)).join(`,`);n.has(i)||n.set(i,t),r.push(n.get(i))}let i=new Map,a=e.count;function o(e,t){let n=Math.min(e,t)*a+Math.max(e,t),r=(i.get(n)||0)+(e<t?1:-1);r?i.set(n,r):i.delete(n)}for(let e=0;e<t.length;e+=3){let n=r[t[e]],i=r[t[e+1]],a=r[t[e+2]];n!==i&&n!==a&&i!==a&&(o(n,i),o(i,a),o(a,n))}return Array.from(i,([e,t])=>{let n=Math.floor(e/a),r=e%a;return t>0?[n,r]:[r,n]})}function al(e,t){let{position:n,normal:r,uv:i}=e.attributes,a=new ot().setFromBufferAttribute(n).getSize(new L),o=new L(0,a.y*.13,-a.z*1.14),s=[],c=[],l=[],u=n.count;for(let e=0;e<u;e++)s.push(n.getX(e),n.getY(e),n.getZ(e)),c.push(r.getX(e),r.getY(e),r.getZ(e)),l.push(i.getX(e),i.getY(e));function d(e){return s.push(e.x,e.y,e.z),c.push(0,0,0),l.push(.5,.5),s.length/3-1}for(let r of[e,t]){let e=r.index.array,t=il(n,e);if(!t.length)continue;let i=d(o),l=new Map,u=Array.from(e);function f(e){if(l.has(e))return l.get(e);let t=new L().fromBufferAttribute(n,e),r=d(t),i=Math.sin(t.x*1.69+t.y*.67)+.45*Math.sin(t.y*3.41-t.z*2.36),o=t.y/a.y,s=d(new L(t.x*(.97+.036*i),t.y-a.y*(.14-.095*o+.034*i),t.z*.29-a.z*(.59+.046*i))),c=d(new L(t.x*(.78+.061*i),t.y*.94-a.y*(.43-.21*o+.074*i),-a.z*(.88+.06*i)));return l.set(e,[r,s,c]),l.get(e)}for(let[e,n]of t){let[t,r,a]=f(e),[o,s,c]=f(n);u.push(o,t,r,o,r,s,s,r,a,s,a,c,c,a,i)}let p=new L,m=new L,h=new L;for(let t=e.length;t<u.length;t+=3){let e=u[t]*3,n=u[t+1]*3,r=u[t+2]*3;p.fromArray(s,e),m.fromArray(s,n),h.fromArray(s,r),m.sub(p).cross(h.sub(p));for(let t of[e,n,r])c[t]+=m.x,c[t+1]+=m.y,c[t+2]+=m.z}r.setIndex(u)}let f=new Uint8Array(s.length/3);f.fill(1,u);let p={position:new b(s,3),normal:new b(c,3),uv:new b(l,2),rockReturn:new ce(f,1)},m=new L;for(let e=u;e<f.length;e++)m.fromBufferAttribute(p.normal,e),m.lengthSq()<1e-10&&m.set(0,0,-1),m.normalize(),p.normal.setXYZ(e,m.x,m.y,m.z);for(let n of[e,t]){for(let[e,t]of Object.entries(p))n.setAttribute(e,t);n.computeBoundingBox(),n.computeBoundingSphere()}}function ol(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+`-solid-`+n,e.onBeforeCompile=(e,n)=>{r(e,n),e.uniforms.returnMap={value:t.map},e.uniforms.returnBump={value:t.normalMap},e.vertexShader=`attribute float rockReturn; varying vec4 rockChart;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vec3 origin=instanceMatrix[3].xyz;
    vec3 samplePoint=(instanceMatrix*vec4(position,1.)).xyz;
    rockChart=vec4(samplePoint*.182+origin*.016,rockReturn);
   `),e.fragmentShader=`varying vec4 rockChart; uniform sampler2D returnMap,returnBump;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
    #include <map_fragment>
    vec3 outward=inverseTransformDirection(normalize(vNormal),viewMatrix);
    vec3 axisWeight=outward*outward;
    vec2 returnUV=vec2(dot(rockChart.xyz,vec3(.71,.14,.81)),rockChart.y+rockChart.z*.22);
    vec3 coarse=texture2D(returnMap,returnUV).rgb;
    diffuseColor.rgb*=clamp(.78+1.24*coarse.g,.73,1.42);
    if(rockChart.w>.5){
      vec3 slopes=axisWeight.x*texture2D(returnMap,rockChart.zy).rgb+
        axisWeight.y*texture2D(returnMap,rockChart.xz).rgb+
        axisWeight.z*texture2D(returnMap,rockChart.xy).rgb;
      diffuseColor.rgb=slopes*mix(vec3(.52,.51,.48),vec3(1.37,1.21,1.08),smoothstep(.04,.34,coarse.g));
    }
   `).replace(`#include <normal_fragment_maps>`,`
    #include <normal_fragment_maps>
    if(rockChart.w>.5){
      vec2 ribs=texture2D(returnBump,returnUV).rg*2.-1.;
      normal=normalize(normalize(vNormal)*faceDirection+mat3(viewMatrix)*vec3(ribs.x*.71,ribs.y,ribs.x*.81));
      roughnessFactor=.84;
    }
   `)}}var sl=`
varying vec3 pos;
varying vec2 surfaceSlope;
varying float waveTop;
uniform float t;

void waveTrain(vec2 p,vec2 k,float speed,float height,float time,inout vec3 delta,inout vec2 slope){
 float phi=dot(k,p)-time*speed;
 float crest=height*sin(phi);
 float flank=height*cos(phi);
 delta.y+=crest;
 delta.xz-=normalize(k)*flank*.63;
 slope+=flank*k;
}
void waves(vec2 p,float time,out vec3 delta,out vec2 slope){
 delta=vec3(0.);
 slope=vec2(0.);
 waveTrain(p,vec2(.126,.087),1.225,.271,time,delta,slope);
 waveTrain(p,vec2(.071,-.236),1.555,.182,time,delta,slope);
 waveTrain(p,vec2(.323,.114),1.834,.114,time,delta,slope);
 waveTrain(p,vec2(-.137,.446),2.139,.073,time,delta,slope);
}
void main(){
 // Concentrate a fixed budget of vertices near the car. The grid moves
 // with the camera, but every phase stays fixed to its world origin.
 vec2 u=position.xy/1100.;
 vec2 u2=u*u;
 vec2 q=cameraPosition.xz+u*(104.+996.*u2*u2)*vec2(1.,-1.);
 vec3 shift;
 waves(q,t,shift,surfaceSlope);
 float fade=1.-smoothstep(84.,240.,length(q-cameraPosition.xz));
 shift*=fade;
 surfaceSlope*=fade;
 waveTop=shift.y;
 pos=vec3(q.x,modelMatrix[3].y,q.y)+shift;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,cl=`
 // Advect short ripples with the swell, leaving less fine structure
 // at long range. Blend an unresolved rough sea towards its mean normal.
 float seaReach=1.-smoothstep(31.,231.,dist);
 vec2 wrinkles=vec2(.033*wave+.025*chop,-.039*chop+.021*wave);
 normal=normalize(vec3(-surfaceSlope.x,1.,-surfaceSlope.y)
     +vec3(n.x*.217+wrinkles.x,0.,n.y*.207+wrinkles.y)*seaReach);
`,ll=`
 // Forward light through an unbroken crest. A water column under the
 // trough absorbs more light and turns towards deeper blue.
 float crest=smoothstep(.02,.48,waveTop);
 float forwardLight=pow(max(0.,dot(-eye,sunDir)),3.);
 color*=.84+.24*crest+.19*surfaceSlope.x;
 color+=vec3(.008,.124,.092)*crest*(.28+.72*forwardLight);
 float churn=smoothstep(.019,.092,capillary.y*.41+.048*wave+.062*chop);
 float shoal=smoothstep(-12.,-4.,bed)*(1.-smoothstep(-2.8,.2,bed));
 float curl=smoothstep(.17,.43,waveTop+.11*wave-.09*chop);
 foam=max(foam*(.42+.58*crest),curl*churn*(.063+.93*shoal));
 foam=mix(foam,.043,smoothstep(49.,174.,dist));
 // A wider highlight integrates subpixel ripples towards the horizon.
 glint+=.094*pow(cosine,49.)*(1.-seaReach);
`;function ul(e,t,n){let r=t.id===3,i=r?6400:8200,a=new F,o=new Float32Array(i*4),c=211;for(let e=0;e<o.length;e++)c=Math.imul(c,1664525)+0x3c6ef35f>>>0,o[e]=c/4294967296;a.setAttribute(`fall`,new h(o,4)),a.setAttribute(`position`,new b([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),a.setIndex([0,1,2,2,1,3]),a.instanceCount=i;let l={value:new L},u={value:new ae},d={value:new L},f=new s({uniforms:{seconds:n,velocity:l,anchor:u,direction:d},defines:{SNOW:+!!r},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
   uniform float seconds;
   uniform vec3 velocity,direction;
   uniform vec4 anchor;
   attribute vec4 fall;
   varying vec2 spot;
   varying vec4 tint;
   void main(){
    vec3 initial=fall.xyz*54.;
    float radius=fall.w*fall.w;
    #if SNOW
      float phase=seconds*(1.03+.74*fall.w)+initial.y+initial.x;
      vec3 wind=vec3(2.17+.72*fall.z,-1.12-2.14*radius,.78);
      vec3 swirl=vec3(1.37*sin(phase),.29*sin(phase*2.2),.69*cos(phase));
      float width=mix(.008,.031,radius);
      float shutter=.0041;
    #else
      vec3 wind=vec3(3.5+fall.z,-10.1-6.4*radius,1.52);
      vec3 swirl=vec3(0.);
      float width=mix(.004,.011,radius);
      float shutter=.009;
    #endif
    vec3 rel=mod(initial+wind*seconds+swirl-cameraPosition+27.,54.)-27.;
    vec3 worldPoint=cameraPosition+rel;
    float range=length(rel);
    float visibility=smoothstep(1.1,4.8,range)*(1.-smoothstep(14.,26.,range));
    #if !SNOW
      // Clip each drop separately at the tunnel mouth so the driver
      // still sees rain outside, looking forward or in the rear view.
      float metre=anchor.w+dot(worldPoint-anchor.xyz,direction);
      float gate=mod(metre,610.);
      if(metre>=610.&&metre<2440.)visibility*=1.-smoothstep(.1,2.,gate)*(1.-smoothstep(69.,72.,gate));
    #endif
    vec4 eye=viewMatrix*vec4(worldPoint,1.);
    if(visibility<.001||eye.z>-.35){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 v=mat3(viewMatrix)*(wind-velocity);
    vec2 path=shutter*(v.xy+v.z*eye.xy/max(.75,-eye.z));
    float span=length(path);
    vec2 axis=span<.0001?vec2(0.,1.):path/span;
    float stroke=max(width,-eye.z*.00135);
    eye.xy+=axis*position.y*(stroke+span)+vec2(axis.y,-axis.x)*stroke*position.x;
    gl_Position=projectionMatrix*eye;
    spot=position.xy*2.;
    #if SNOW
      float flutter=.77+.23*cos(phase*4.);
      tint=vec4(vec3(1.09,1.21,1.36)*flutter,visibility*min(1.,width/stroke)*.83/(1.+span*8.));
    #else
      tint=vec4(.60,.78,1.02,visibility*min(1.,width/stroke)*(.25+.23*radius));
    #endif
   }`,fragmentShader:`
   varying vec4 tint;
   varying vec2 spot;
   void main(){
    float shape=1.-smoothstep(.02,1.,dot(spot,spot));
    #if !SNOW
     shape*=.68+.32*spot.y;
    #endif
    gl_FragColor=vec4(tint.rgb,tint.a*shape);
    #include <colorspace_fragment>
   }`}),p=new B(a,f);return p.name=r?`windblown-snow`:`rain-streaks`,p.frustumCulled=!1,p.userData.skipProbe=!0,e.add(p),n.updateWeather=e=>{let n=t.at(e.s);d.value.copy(n.f),l.value.copy(n.f).multiplyScalar(e.v).addScaledVector(n.r,e.side||0);let r=(e.s%t.length+t.length)%t.length;u.value.set(n.p.x,n.p.y,n.p.z,r)},n}var dl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/bluff-diff-BeWLWWh-.webp`,fl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/bluff-nor_gl-BC1LzZV4.webp`,pl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/crag-diff-B9Ttue55.webp`,ml=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/crag-nor_gl-BpLAzs_B.webp`,hl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/granite-diff-BAF-J-p1.webp`,gl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/granite-nor_gl-DtKj9xYZ.webp`,_l=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/ground-diff-CrG5Jand.webp`,vl=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/ground-nor_gl-DcOTqsWh.webp`,{sin:yl,cos:bl,abs:xl,min:Sl,sqrt:Cl,PI:wl}=Math,Tl=e=>Math.sign(e)*xl(e)**.68;function El(e,t,n,r){let i=n.getSize(new L),a=e.id===3,o=i.x>13,s=new L().setFromMatrixScale(t),c=i.y*s.y;if(c<(a?8:o?21:8.6))return!1;let l=new L().setFromMatrixPosition(t),u=1/0;for(let t=0;t<e.length;t+=5){let{x:n,z:r}=e.frames[t].p;u=Sl(u,(l.x-n)**2+(l.z-r)**2)}let d=Cl(u)-14;if(d<5)return!1;let f=l.x*.117+l.z*.094,p=Math.atan2(t.elements[2],t.elements[0]),m=Sl(d,i.x*s.x*((a?.87:.62)+.12*yl(f))),h=Sl(d*.83,i.z*s.z*(a?.91:.81)),g=o&&!a?48:30,_=c*(a?.72+.14*bl(f):.92+.085*yl(f)),v=.18*yl(f*3.1),y=.44+.14*yl(f*1.39),b=a?[[-.4,1.24],[.22,1.09],[y,.97],[y+.05,.78],[y+.09,.84],[.84,.79],[.94,.73],[.985,.41],[1,0]]:[[-.4,1.24],[.14,1.1],[y-.09,.89],[y-.025,.86],[y,.77],[y+.03,.81],[.7,.72],[.745,.61],[.78,.66],[.93,.61],[.98,.52],[1,.29],[1.02,0]],x=[],S;for(let e=0;e<g;e++){let t=2*wl*e/g,n=Math.max(0,bl(7*t+f+yl(3*t+f)))**4,r=.12*yl(4*t+f)+.083*bl(9*t-f)+.046*yl(13*t+f),i=a?.153*n+.084*yl(3*t+f)+.045*bl(6*t-f):.11*n+.048*yl(5*t+f)+.067*bl(2*t-f);x.push({u:Tl(bl(t)),v:Tl(yl(t)),groove:n,jut:r,drop:i})}for(let[e,t]of b){let n=x.map(({u:n,v:r,groove:i,jut:o,drop:s},c)=>{let u=Sl(1,t*2.7),g=i*(a?.34:.23),y=t*(.89+o-g+.042*yl(f+c*21+e*17)),b=m*(n*y+e*v),x=h*(r*y+.14*e*bl(f)),S=Sl(1,d/Math.max(.001,Math.hypot(b,x))),C=e<0?Sl(a?-11:-44,l.y-5):l.y+_*e*(1-u*s)+v*b*S;return new L(l.x+(b*bl(p)-x*yl(p))*S,C,l.z+(b*yl(p)+x*bl(p))*S)});if(!S){let e=l.clone();e.y=n[0].y-.3;for(let t=0;t<g;t+=2)r(e,n[t],n[t+1],n[(t+2)%g])}else if(t===0)for(let e=0;e<g;e+=2)r(n[0],S[(e+2)%g],S[e+1],S[e]);else for(let e=0;e<g;e++){let t=(e+1)%g;r(S[e],n[e],n[t],S[t])}S=n}return!0}function eu(e,t=`place`){e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`
    #ifdef USE_FOG
      float altitude=smoothstep(7.,83.,${t}.y-cameraPosition.y);
      float opticalDepth=vFogDepth*fogDensity*(.82-.38*altitude);
      float hazeAmount=(1.-exp(-opticalDepth*opticalDepth))*(.86-.38*altitude);
      vec3 mistTint=fogColor*mix(vec3(.91,.94,.98),vec3(.37,.45,.53),altitude);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,mistTint,hazeAmount);
    #endif
    `)}var tu={revision:`49e6e72e20f714326d5fb72ae43be9d5e697c7ca`},nu=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@`+tu.revision+`/public/`,ru=`https://raw.githubusercontent.com/fdx5/wreckfang/`+tu.revision+`/public/`,iu=e=>nu+e;async function au(e,t){try{return await t(iu(e))}catch(n){if(!ru)throw n;return t(ru+e)}}var ou=(e,t)=>au(t,t=>e.loadAsync(t)),su=e=>au(e,async t=>{let n=await fetch(t,{signal:AbortSignal.timeout?.(2e4)});if(!n.ok)throw Error(`Asset failed `+e+` `+n.status);return n.arrayBuffer()}),cu={crag:`HQA/ABAAJAAiAC8AKgAkAC8AMgA0ADUAMgBDAFUAPgA/AEAAQgBVAEMANAAyAFUALQYiBrMFswUiBq0FrgHNAc4BfAB9AMEIZwCuAagAdAB8AMEILAF5AI4ApQiVAJgAlgAsAY4ApwBnAKgACgFIBwABxAC6ALwAqgDBALsAuwC8AKoAywDEALwA2gDEAM4AzgDkANoAzgDEAOQAxADaALoACALvANoAAAHpAP0A7AB3A3EDvAC6AO8A7wC6ANoAAQEEAXQJ6QAAAQEB/QAKAQABdAkEAToH/QDpAFMI+gC8AO8A5AEbAR4B7wAIAh4BCAIQAuQB5AEeAQgCIgHTASQBsQF5ACwBsQEsAaQAiAIiADoBiAJXAiIAOgFkAYgCVwKIAowCIgC1AU8GnwAsAZYAIgBPBlIBWQFXAWQBOgFZAWQBHgEiAO8AsQF7AHkAwQh9ALAB7wBSAfoAUgHvACIAqgD6AHIBfAESAkYBrACqAHIBqgC8APoAtgh/AQMJcgH6AKwBIgG+AcgIrAH6AFIBKgHTASIBbwBrAXsAawFvAHwAsQFvAHsAzQGuAWcALAGfAKQA5AEZAhsBvgEiASQBjgCQAJYAlgCQAJ8AfQB+ALABowFVBWwEfAHLCOEBIgAMALUBcQM+B+wADAAQALUB9gEHAu0BPQPtAQcCNgI9AwcCfwG2CAsCFAIVAlIHGwK+ASsC+AFRBxACQQKNAhwCvgEkASsCSAfsAD4HgwIKAf0A3QEkAdMBCgGDAu0BGQAkAE4CTgJPAksCJAAqAE4CVwJYAlkCWgJPAmwCegIRBHYCTgIqAE8CQgBwAloCBARCAFoCbAJPAioAEgQEBFoCdgJABHoCjQJ9AmwCWgJ2AhIEQgR9AkECWgJsAn0CjQJBAn0CiAIcAo0CiAKLAowCWAKNAlkCWQKNAmwCkAIQAD8AHQAQAAwA3wKbAtICpwKbAt8CngKTAp8CqgInCKECmQKnAqkCogKqAqECogLZA6oCrQKSAvUDngKSApMCkgJBBPUDtwJCAEMAvwLSAuQHwwLbAr4CwwLAAtsCpgnRAtUC2wLAAuQCrgnRAqYJ8QLkAsACAwPRAsoCAwP1AtEC0QL1AuYCygIFAwMDAwMzA/UCAQNKA2kDkgLoAkEE2wIaA5IC5AIaA9sCGwPfAtICGwOnAt8CDwOxA+YCQQToAuYCsQNABOYCOABRADoDaQNKA1cDSQM0AFUARwNQA0gDUANHA1EAAQFTCOkAVwNoA2EDPQMKAe0BXwFPB2QDZANmA18BLAMYA1MDLAM0ABgDUwMYA98D7ABIB3cDBwJ3AzYCcwMJBWEDfwOAA2YDTgdmA2QDdwMKAT0DaQNtA8wDdwMHAnEDOAA6A3sDcwP4AjcEkwdmA04HTgePB5MHlwNkB1YHOgNRAEcD+AJzA2EDuAI4AHsDOgNHA8IJewM6A60DpAOuA90GsgMDAwUDBQOeCLIDMwMDAzMEzAO/CQEDAQNpA8wDXwFmA4ADaQMKBW0DGQcRB8kDuQdwAkIAAwQWA1MAFgMYA1MA3wMYAxYD+AJhA2gDsgMzBAMDQARBBOYCHwiZAqkC0gKZAuQH9wMDBFMACwQGBBEECwQRBHoCCwT/AwYEWwQGBBUEFQQGBP8DWwREAFUAegIYBAsEJgP/AxgE/wMLBBgEMwM0BPgCGAR6ArED+AI0BDcEGASxAyYDMwSyAz0FNwQ0BEkFRgVzAzcERgU3BEkFQgRGBEQEQQJGBEIE+QY8BFoEQgBbBFUAXgRCAAQEQASxA3oChAYpALIGlwR6BGwEDwUNBXcETwWHBZ0EnQSgBJcElwRsBFoFlwRaBU8FWASyBlcEKQBXBLIGFAXABPIEiwSiBKEEwASZAPIE8gSZAI4AkACOAJkAjgDOBPIE2QS7BDIF4ATtBOEEwATmBJkAuwRzA0YF5gTABO8EPQWyA+EE8gT2BMYEFQXGBAkFDQn2BPIExgQUBfIEdwSLBA8FcwMVBQkFvwQqBaEEKgUKBaEECgWLBKEECgUqBW0DKgXMA20DCgUPBYsEuwQVBXMDDAV3BA0FSQUyBUYFRgUyBbsEQwU9BeEE4QTtBEMFVQVaBWwEswVaBVUFnQSXBE8FWgWzBU8FhQWgBIcFpgWXBZYFdgWVBaYFpgWVBZcFlQWUBZIFlwUZByQFlwUkBZYFPASVBVwAogS/BKEEhQWHBQAGnQSHBaAEpwWWBaAEpgWWBacFTwWtBYcFJwaHBa0FTwWzBa0F9QUDBjsG5QXjBd4F3gXjBfEFPARcANIF8QUDBvUF8QXlBQMG0wX0BfEF9QXTBfEF5QXxBeMFCAYABgMGAAblBXYFkgXSBVwAXACVBZIFdgXlBd4FGgYbBg8GDwYOBhoGEgYnBigGrQUiBicG9AUnBhIGOwYnBvQFOwb0BdMFhwUnBgAGJwY7BgMGJwb/BQAGRAZLBk8GsgZEBk8GUgFPBqwBXQZYBm0GWQD5BkwEXQZLBmMGSwZdBm0GWAZxBm0GrAFtBnEGrAFPBm0GTwZLBm0GtQGQAk8GhAbdBq4DjAatA40GkAKyBk8GWQCkBvkGpAZZAGAGTgCkBmAG/QESABsApAZOAKkGqQZOAMEGWAREBrIGPgCEBrIGsgY/AD4AjQbOBocEzgaNBgIHkAI/ALIGjQYLBwIHTgAuAMEGhwSMBo0GzgYCB9wGCwc8BN4G3AbeBjwEPAQLB7IJ3AY8BPkGpAapBvoG+garBvsGwQbCBvsGsgmVBTwEqwbBBvsG3gYTBysHGQfCCREHGQeXBcIJ3gYNBwsHyQMkBRkHOgc5BzYHBAFEBzoHOQdHB0QHNgc5B0QHCgF3A0gHPQM2AncD5AAIAtoAUQdSBxUCFQIQAlEHTwdXARkCawf4AWIHlwNpB2QHUQf4AfkBcQdpB5cDYgftAYMCEAIVAuQBjwdOB4YITwdfAVcBHAJ/B0ECHAKIAokHiQeIAmQBiQdkAYwHkwePB38HiQeMB5MHfwOTB4wHfwNmA5MHkwd/B4kHiQd/BxwClgeXB/YHoQdACFYIqwfYB6IHogeDAv0Auge2Bx8IfwizB7sHxQfVB88HzgfhB8IH3Qd5CH8Iywf/BwAI5AeZAsUH4Af2B5cH1QfFB7YH5QeXB9wH5wflB9wHOAjbATQIlgfcB5cH4Qe7B8IH3Qd/CLsH4QfdB7sH3QfhB+sH/wefCfEH7AfdB+sH4AfnB/YH/AefCf8HAgjhBwQInAf/B8sH/wecB/wH2AerB2QH/AecBzgI2wE4CBIItgeZAh8IzwfVBxQIGgi2B7oHtgcaCNUHbAgfCB0I2wGiB/0APwihB0IIFAjVBxoIzgfCBwoIywcrCJwHOwg0CJIJoQc/CEAIoQcwCEIIQggwCCsINAg7CDgIZAcSCFYItgfFB5kCugdsCBoIugcfCGwISQgaCGwISgg/CEIIPwhKCFYIPwhWCEAIoQcrCDAI+Ac2CFAIEgg4CE8IEghkB6sHNAjbAYUJUwjbAf0AogfbARIIJwiqAtkDZQgnCNkDZAdWCFYHSgiGCFYHVghKCFYHHQiCCGwIcwn8BzsITwg4CJwH/Ac4CDsISQhsCIIIdgh1CD8JYAhBBIIIhghEBEYEhgiSCH8HkgiGCEYEjweGCH8HRgRBApIIQQJ/B5IIYAiCCB0IpQjgBJ4I4QSeCOAElQClCJ4IlQCeCJgA4QSyA54ItggdCQsCeQB7AM4EwAjTASoBeQDOBI4AyQjhAcsIDAXmCGwEEQniCOYIDAVsBHoEFQmBAaMB5ggMBRMJbATmCBUJ4gjsCOYIbAQVCaMBtggDCewI9Qj4CAAJ4gi2COwI+Aj1CO8IvgEbAsgIewBrAQ0JewANCc4EEQnECOIIzgQNCfIEDQlrAXwAEgkTCQwF9QgACRcJAwl/AR4J7wj1CBcJHQm2CCwJOgkrCUYBtgjiCCwJxAgsCeIILAnECLABfAFGASsJyQjLCDsJIgEoCcAIKwnLCHwBwAgoCSkJKgEiAcAIIgHICCgJbAlFCUYJbAlLCU4JdAk6BzYHzwlUCUsJPwmBCH4IPwl+CHYI0gk/CVEJRgnPCWwJnwlzCVQJSwlUCZ4JkglzCTsIdAk2B38JdAl/CYAJgAmBCXQJggmDCX8Jkgl5CZ4JgQmACX8JkgmeCXMJcwmeCVQJAQF+CYkJ/AdzCZ8JnglsCU4JYwlfCUkJkgk0CIUJnglOCUsJnQkBAYkJkwmdCYkJqwmqCdUCqwnVAqwJygKlCQUDpgmtCa4JpAkFA6UJBQOkCZ4IuAJ7A90GjQatAzoDxgmXBZUFwgmNBjoDzAMHB78JCwfCCbIJwgkLB40GwgmXBcYJtwK4At0GzwlGCTwJbAnPCUsJPwnNCYEI0gnNCT8JXwmBCEkJSQmBCM0J`,bluff:`ZAuRA9UKYwMaADkDIwAoABYAtgVCAFQAtgWxDEIAYgCgBbYFVABcALYFhwAqDHcAsQz2DUIAYwCxDBgMYwD2DbEMhAawClwLxA2kAJ8AnwCkAFIBnwCgAMQNfQ3fAaoIsQCYCIcNhw3nALEAMAEIAR4BUgGkAEAN3wBSAUANpAAPDUANsQAIAfgA+ABuAbEAbgGBCH0I+AB4AW4BdwF6AYEIdwF4AXoBjAF6AX4B8QCMAX4BjAGIAXoBoAGjAdEGmgGgAdEGsQDnAAgBCAHnAB4B3wA1DVIBwQHnAb4BxAHnAcEBzAGzAc0BvgjNAd8BxAHLCOcB6wFPCYoC7gHvAakC8wHvAfQB8wHuAfcBCQJHBAID8wFkAu8BZALzAQsA7gHxAfcBCQL3AfEB8QFHBAkCBQJHBPEBRwQFAtcC6wGKAqkCIAIUAhgCyAQaAikCHwIgAhgCJwImAigCJgIzAigCMwI5AjoC5wJOAhgCMgIUAiACOQIzAj8CPgJCAkUIMwIyAiACMgIzAjoCQggzAiYCSAI/AkYCRQhCAkYCJwIYAhoCFALnAhgCKQJOAsgEBwBtAk8JZAILAAcAbQJmAtMD0wNmAsEBfgJtAlMCigJPCX4CTwltAn4CVAJ+AlMCfwKAAqQCiQKKAosCjwKVAlQCiwKiAo0CjQKiAqMC7gGpAsUC3ALWAqcCxQKpAqwCrAKtArECgAKvAq0CrQKvAroCxAKsArECugKvAuACrALEAsUCqQKXAqQCywLuAcUCzAL5Ag0DzwLmCtEC7gHLAvYBpwKhA/oCxQLUAssC2QLaAtsCVAJ+Ap8CugLgAuMCxQLkAtQC5wLjAuACxQLEAuQC5ALnAtcC5ALEAu0C6wLsAucC7AJOAucCqQKKAokCqQKkAqwC9wL4AvkCDgMNA8YLXwMRA9oCSQgUAksIPgJLCBQCRwQUAq4GNQM2A6oDQANBAyMAHAB5A38CHAAdACgAbQKKA0oDYwM1A2oDtANqAzUDKAB5AxwAbQJKAxwAfwJMBj4J2gIjAF8DbQKCA4oDeQMoAI4LigOCA4YDqgN3A4gDjAONA18DIwDaAkADGgBUAzgDigNoAm0CEwP3AvkClgNxC/kK+QrRApYDEwP5AswCqgNKA3cDnQOEBmoD0QLmCqADzwKiA+YKOAM5AxoASgOqAzYDggNtAukDsgOIA7UDsgO0AzUDCASdA7QDagO0A50D0APpA9MD4AO1A4gDwQHQA9MD4APPA7UDbQLTA+kDAgTPAwYEwQG+AdADzwMCBLUDigbtDbUDAgQGBOcBtQMNBIoG0AVhBDQEFwQrBDMEQwRABhsEiwnQBTQENwQ4BIoJrgZIBEcEQgRKBEgEUwRUBFUEUAQCA0cEUwTEBWYCUwRUCVQEUwRmAlQJQgRQBEoEFwQbBEAGGwQXBDMEQwSxBkAGSASxBkIEQgSxBkMElAQ+CZAEkwSUBJAElgSXBIwEnASXBJYEpAQNCYgEqARKCYgE7AI+CZQENwmkBIgEiAQNCagElgS0BJwEyAROAp8ExQRCCCYC1wT/BNQEvgS9BNQEvgTbBNwE1AThBL4E6gS9BMUEnwQBBcgEyAQBBeoE5wmdBCwKAgUABQMFCwUPBeoEAAUQBf8ECwUHBc4JEAXUBP8E1AQQBd4EBAWcBLQEOAULBRwFHAUgBTQFOAUcBTQFDwU4BRcFCwU4BQ8F3gQCBQMFFwUrBQ8F5gTeBCsFKwUtBRYFFgUXBTgFIAU2BTQFPAU4BTQFPgUbCkAFsQlQBZwFUAWxCZ8JhwUmC3wMfgXVCYEFfwV+BYEFJgs7BIwKvgV9BbEMJguHBTsEfwU7BIcF1Ql+BVcFowUrAJwFsQmcBSsAoQVXBX4FnAVQBaMFVQWjBVAFoAWhBbIFfgWyBaEFoAWyBbYFtgW+BbEM8AX1BfoF8AX6BfsFwwbRBj8GTgYXBEAGpAJKBlQCowE/BtEGYQhdBlMGUwZiBmgGsQZIBK4G7g1kCHoGlgdvB2gG5giOBsIMwwauBsUFtwaUBp8GxQXEBsMGMQfhBOYE9AbcBNsE9AbbBNkG2gbbBtsEjgbMAcIM0wY+CL0EJQfrBuUGwgy3CO0GvQRCCMUE7wblBuMGlQeUBm8HCgf2BQwHYgZTBl0G7wYlB+UGwgztBuYIrgbcBecFzQFbCd8BEQceB+kFGwe3ByYHtwcuByYH9gUKBxEHLgdBB9MG0wb2Bi4HMQf2Br4EvgThBDEH0wZBBz4IvQS+BNMGFQd2BggHPgc/B0AH6QX2BREHGwdAB0sHXwfpBT8IbwdTBmgGPgdIB3YHPgdKB0gHdwdPB3kHTwd6B3kHTwd3B1AHTAcbB0sHhQeCB3oHhweIBwwHYgeNB6oHlgeVB28HhwdcB3oHUQdcB4cHVAcMB4gHGwelB7cHpgfnBWIH7QWnB6kHVgd6B1sHVgeFB3oHpQcbB0wHpQdfB7cHtwdBBy4Hpge5B+cFqgemB2IH5ge9B40I0gfHB2sIjQi9B8cH9gVfB6UHxwe9B48HxwePB8wHzAePBwgH+gexB+YH+QdrCMcHjwf6BwcJJgggCCoKBAgqCiAIFggHCAsIJggqCpwHPAVABREIBwgWCEAFEwgUCBUINwg6BRYIOgU7BRYIFgU4BSkHFggRCEAFbAclBykHbAcpBzgFbAf6BiUHbAc4BSQILQgsCCQIFAgTCH0LywkwCGwMHggLCCAIIAgLCAQILQgkCDgFywlsDNwJOAgWCDMINQg4CDMIPgJFCEsISwjcBUkI6QVfB/YFigbVAVcIWwhuCO4NbghkCO4NWwhtCG4IdAh1CJUHbgh7BmkIogd7Bm4Iawh+CNIHfghrCN4HiAioCI0I5gipCJUIbgF9CJgIbgGYCLEAjQiECJ0IjQiGCOYHxwfJB5AIhAiNCKgIxweICI0IugjaB28HughvB5QGzQjnAcsI1QHnAVcIzQhXCOcB6AjRCNgI3AjRCOgI3AjoCIgI7Qa3COYI3wGpCL4IvgipCOYIkAjJB+wIqQh9DZgIiAjoCKgIlAbNCLoI3wF9DakI8wiVB3cI7giUBncI4AiQCOwI+QhXCM0IzQjgCLoInQb5CM0Inwb5CJ0GAgkECZ8G7gifBpQGnwbuCAIJzQiUBpcG7gh1CHQI7wjgCOwIiAGBCHoB6wAHCeYH5wf5DekH+Q3nB4gBBwn6B+YHdwNKA4oDdQIcAH8CHABTAm0C4AJ/Aj4J7ALrAj4JgwM3CS0JiAQtCTcJMgkmCUQGNwk1CaQEPwk1CTcJQQlCCZAEQgmXBJAEDQlBCZAESgktCYgEQwmkBEUJVAMaABgAswFbCc0BYQTQBcwFwgXSBcEBwgXBAWYCwgVmAsQFYQTMBV8J3wFbCY0JfAmGCWsJZQl+CQUJcgl+CWUJhgnfAY0Jfwl8CQUJ3wGGCXwJkQUrAKMFjAmNCYUJhQmNCTcENwSKCYUJBAUBBZwEnwmoCaEJwAmfCbEJKwC/CbEJuwmlCbEJvQmxCaUJvwm2Ca8Jtgm/CbgJfQe7Cb8J7AoOA8YLxgvAC+wKKwDFCb8JFgq7CX0HJQqdCegJOwSfCaEJJQp3Cp0JBwobCj4F2wncCd0JBgqlCQsK7QkHBeMJ7QnOCQcF+QnvCSAF9AnyCe8JCwrnCQYK/AnyCQIK7wnyCSAFBQogBfIJBQr8CQIKBwhABRsKBgrnCSgKGwoMCAcIAgr0CRcKpQkWCgsKFgoXCgsKtgm5Ca8JFgqlCbsJGwocChYKFgoMCBsKIQoqCAwIKgghCmoH8gn0CQIKKArnCSwKKAolCugJLQowCjEKjApmCj0KSAo9CmYKZgqMCnkKjAp0CnkKhgpSCoUKPQpVCpUKQQk5CVcKSAo8Cj0KVwqMBEEJVwo5CUgKTApbCl8KjARXCosEfAxcBZUKYgpSCoYKLQpMCl8K1QGKBg0ElQpVCnwMiwRMCp0ELQosCkwKawpfClsKOwR1CowKcgpbCoIKeQqCClsKJQqDCncKOwShCXUKTAosCp0EPAqICj0KLQpfCoIKggqKCi0KKAotCoIKcApXCmoKNgpICjkJJQp5CoMKPApICjYKlQqUCj0KnwqZCogKYgqGCpkKpgpXDKsKjAo9CpQKqQpSCp8Kpwp8DFUKnwqICqkKPAqrCogKpgo2ClcMjAqRCiYLhAZcC2oDfQu8ChQIvQq8Cn0L1gLcAtEK0QrcAsQK3AlsDA8L4ArHCtUKOwzkC+YKBAPoCukK6wrsChQIyQpNCwwLvQrrChQIvQoUCLwKxwpjC9UK1QpjC2QLoQP5CnELFQgUCOwK/QKcAwwLDAv5CskKCguPCwwL+QoMC5wD/QIHAwgD3AkPCxALKAsiCykLLQuWCzcLLgsvCzALiwuOCygAXAs+C2MD2wLaAowD2gL7AowDPgtcC0ELjANfA0ELZAtjC88KagNcC2MDWAuKC2oLLQs3CzALjANUC/kCigtYC14LVAsNA/kCfQvBCr0KjAs3C5YLLgt9Cy8LNwmDA0QGIwBBAygAjANBC1QLjAP6AoELVAtLDAcDpwL6AowDSwxQDAcDcQv6CqEDLwt9C6cKmAyFCyILIguFCykLmAycC4ULAgsvC6cKqgoCC6kKpwp9C34LfguTDKcK7Aq1ChUItAuyCwsMUQwYDL0LvQsYDLEMsgu4CwsMuAvwC8sL4AvYC8YLuAvLC9gLxgvYC8sLdQKkAlQCpAJ1An8C5gs0DNoLOwwiDOQLMgwLDAAMBAMOA+wKtQrLC/AL7gu1CuwK2wn5C9wJ1wIUAkcEfgJUApUCpwu1CvALGgwADBsMMgwADBoMHAxjABgMGwwvDDcMtAsLDDIMIgxGDDEMOwxGDCIMVAI/DI8CDA4xDEYMSwxUC0ELVww2CloMpwqTDHwMpgxXDGEMWwxkDGUMMgk/CSYJFQhvDHAMcAxxDIYMtQpvDBUIpgyWC1cMPwkyCVsMdQwyCYsLegyGDHwMhgxxDHwMhAyFDJIMfAwmC4oMkgx/DIQMhwV8DHgMcwWHBXgMAgunCqkKkgyFDH4LVwyWC6sKfwybDIYMfwySDJsMhgybDHAMmAynDKAMjguLCzIJ7AroCgQDiAqqCqkKcAynDKgMmwynDHAMqgsFC6cLeAy0DHMFeAyqC7QMsgu9C6cLeAwFC6oLvQuxDKcLHA3dDL0N0gzdDNQM0gy9Dd0MvQ2DDRwN7gziDeIM4gygAdQB1AHuDOIM4g3gDOIM4gx8BKMB4gyjAZ4BEA0zBCsEHA0VDd0MFQ0XBN0MigkgDRwNigk4BCANEA0VDRwN3wBWDTUNnwBSATUNoACfAE4NnwA1DVYNTg2fAFYNyg3eDXQNdA3eDUMNew10DYoNAwHxAPsNdA19DYoNhg1WDd8AkA2KCRwNew2KDbINow2kDZANfgmQDQUJBQmQDZINkA2kDZINfQ2qCKkNkA1+CYgJsw0cDYMNtw3QDbkNzA3QDbcNzA23DbsNuw3ODcoNuw3KDcwNzg27DdANtA3KDXQNtA10DdEN1Q3ADcoNwA3eDcoNmgCdAN4N3g2dAEMN/QKPCwcD/QIMC48LnQMIBIQGfQZpCHsGjwe8BwgHdgb/BggHFQcIB7wHiAF2DfkN+w12DYgBAwH7DYgBCAEwAWwNMAEEDmwNiAGMAQMB8QADAYwBCAFsDfgA1wLnAhQCrgbhBcUF5wXhBa4GogM7DOYKBg4HDgkOogMKDjsMCQ4HDgsOfQe/CQ0OMQwqDCIMKgwxDHcA3As0DN4LNAw3DN4LGww3DDQM`,granite:`EAABABMAAQAdAAcAAQAXAB0AFwABABAAFwAZAB0AeAEHAB0AFwAnABkAJwBtARkAZAFzAS4AAQAHABMAOgAQABEABwBDABMAQwAHADEAMQBOAMkATgDuAMkATgCHAO4AXgBOAHgBZwCDAIcATgBnAIcAawBnAE4ATgBeAGsAZwB2AIMAZwBrAHUAdgBnAHUAgwB2AIQAfwCDAIQAfwCHAIMAfwDuAIcATwGUAEIBawBCAZQAdQBrAJQAtABrAaoAzwGqAJoAswBUAbQAlABPAbMAwQAQADoAQwAxAMwAwwDBAOsAwQA6AMYAwQDDABAAxgC9AMEAxAC9AMYAyQDMADEAyQDLAMwA0ADtAMQA7QDVANQA3ADVAO0AhQDcAIAA+QCyAb4B1ADpAO0A6QDUAOsA6QDrAMEAwQC9AOkA7QDpAL0AywDJAO4AvQDEAO0A7QDQAIAAgADcAO0A8gDzANUA+gADAQAB+gAAAfIAAAHzAPIAAwH6AM8BzwEGAQMBzwGaAAYBFAAMARUADAEuABUALgANAWQBGAEVARYBFQAYARQAFQAVARgBJgFkAQ0BDAEUAJoAGAEDAZoAmgADAQYBFAAYAZoAAAEYARYBAAEDARgBPgFeAHUBawFAATMBPgF1AS4BXgA+AUIBVAFAAbQAawBeAEIBTwFCAT4BcwFrATMBJgGqAGQBQAFrAbQAZAGqAGsBGQB1AR0AGQBtAXUBawFzAWQBbQEuAXUBHQB1AXgBdQFeAHgBeAFOADEABwB4ATEAiQHBAZkBzgGJAZgBmQGYAYkBnQF9AasBfQG1AY0BzgGrAYkBfQGJAasBjQGJAX0BjQGHAYkBtQHJAY0BhwHBAYkBvgHDAcEBhwG+AcEByQGHAY0ByQH5AIcB+QDJAbUB+QC+AYcB`},lu=class extends ft{constructor(e){super(e),this.type=gt}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=j.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=j.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=j.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=j.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case S:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=S;break;case gt:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=gt;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:et,minFilter:O,magFilter:O,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},U={},uu={},du={},fu={};function pu(e,t,n){let{lod:r}=e.userData;e.geometry=t?r.near:r.far,e.castShadow=!1;let i=e.userData.caster;t&&n&&!i&&(i=new te(r.shadow||r.far,e.material,e.instanceMatrix.count),i.instanceMatrix=e.instanceMatrix,e.boundingSphere&&(i.boundingSphere=e.boundingSphere.clone()),i.layers.set(3),i.userData.skipProbe=!0,i.castShadow=!0,e.add(i),e.userData.caster=i),i&&(i.visible=t&&n)}function mu(e,t){let n=Uint8Array.from(atob(cu[e]),e=>e.charCodeAt(0)),r=new tt;for(let[e,n]of Object.entries(t.attributes))r.setAttribute(e,n);return r.setIndex(new ce(new Uint16Array(n.buffer),1)),r}var hu=`surface/`;function gu(e){return!H&&e.capabilities.maxTextureSize>=8192&&!matchMedia(`(pointer:coarse)`).matches}async function _u(e){let t=new D;function n(n,r,i){let a=()=>ou(t,hu+n);if(!e||!r)return a();let o=r+(i?`-nor_gl`:`-diff`),s=new URL(Object.assign({"./scans/bluff-diff.webp":dl,"./scans/bluff-nor_gl.webp":fl,"./scans/crag-diff.webp":pl,"./scans/crag-nor_gl.webp":ml,"./scans/granite-diff.webp":hl,"./scans/granite-nor_gl.webp":gl,"./scans/ground-diff.webp":_l,"./scans/ground-nor_gl.webp":vl})[`./scans/${o}.webp`],import.meta.url).href;return t.loadAsync(s).catch(a)}await Promise.all([ou(new lu,hu+`speedway.hdr`).then(e=>{e.mapping=303,du.hdr=e}),...(H?[`rocks_ground_05`,`gravel`]:[`muddy_tracks`,`rocks_ground_05`,`gravel`]).map(async e=>{let[t,r]=await Promise.all([`Diffuse`,`nor_gl`].map(async t=>{let r=await n(e+`_`+t+`.webp`,e===`rocks_ground_05`?`ground`:null,t===`nor_gl`);return t===`Diffuse`&&(r.colorSpace=ut),r.wrapS=r.wrapT=se,r.anisotropy=H?2:8,r}));U[e]={map:t,normalMap:r}}),...[`crag`,`bluff`,`granite`,`race`,`rally`].map(async(e,t)=>{let r=t<3,[i,a,o]=await Promise.all((H&&!r?e===`race`?[`albedo`,`normal`]:[`albedo`]:[`albedo`,`normal`,`arm`]).map(async t=>{let i=await n(e+`-`+t+`.webp`,r&&t!==`arm`?e:null,t===`normal`);return t===`albedo`&&(i.colorSpace=ut),i.flipY=!r,i.anisotropy=H?r?2:4:r?6:8,i.wrapS=i.wrapT=se,i}));if(U[e]={map:i,normalMap:a,aoMap:o},r){let t=await su(hu+e+`.bin`),n=new Uint32Array(t,0,1)[0],r=new at(new Float32Array(t,4,n*8),8),i=new tt;i.setAttribute(`position`,new _(r,3,0)),i.setAttribute(`normal`,new _(r,3,3)),i.setAttribute(`uv`,new _(r,2,6)),i.setIndex(new ce(new Uint16Array(t,4+n*32),1)),i.computeBoundingBox();let a=i.boundingBox,o=a.getCenter(new L);i.translate(-o.x,-a.min.y,-o.z),uu[e]=i,fu[e]=mu(e,i),(e===`crag`||e===`bluff`)&&(i.userData.faceBounds=i.boundingBox.clone(),al(i,fu[e]))}})])}var vu=e=>Object.values(U).some(t=>t?.map===e);function yu(e,t,n,r){let i=U[e],a=new Ee({...i,color:t,roughness:n,normalScale:new re(r,r),roughnessMap:e===`rally`?null:i.aoMap??null,side:2});return a.aoMapIntensity=1,a}function bu(e,t,n=null,r=1){let i=U.local||U.rocks_ground_05,a=U.vault||U.rocks_ground_05,o=new Ee({side:2,roughness:.88,color:[0xffc296,0xd5b6a0,0x999d85,0xe4f5ff,0xbdc78a,0xfff3da][e]});return n&&(o.defines={...o.defines,BANK_LIGHT:1}),o.customProgramCacheKey=()=>`cut-`+e+`-`+t+`-`+!!n,o.onBeforeCompile=o=>{n&&(o.uniforms.bankSun={value:n},o.uniforms.lapMetres={value:r}),o.uniforms.soilMap={value:i.map},o.uniforms.soilBump={value:i.normalMap},o.uniforms.bedMap={value:a.map},o.uniforms.bedBump={value:a.normalMap},o.vertexShader=`varying vec3 bank; varying vec2 bankUV;
`+o.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
bank=position;bankUV=uv;`),o.fragmentShader=`
      varying vec3 bank;
      varying vec2 bankUV;
      uniform sampler2D soilMap,soilBump,bedMap,bedBump;
      #ifdef BANK_LIGHT
      uniform sampler2D bankSun;
      uniform float lapMetres;
      float shelter(){
        vec2 size=vec2(textureSize(bankSun,0));
        float strip=bankUV.y*8./lapMetres;
        vec2 grad=vec2(bankUV.x,strip*(size.y-16.))/size;
        vec2 coord=vec2((floor(strip)+.5)*size.x*.125+bankUV.x,8.+fract(strip)*(size.y-16.))/size;
        float shadow=textureGrad(bankSun,coord,dFdx(grad),dFdy(grad)).r;
        return shadow*step(98.,abs(bankUV.x))*(1.-smoothstep(44.,142.,distance(bank,cameraPosition)));
      }
      #endif
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec3 upN=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec2 weight=upN.xz*upN.xz;
      float side=weight.x/max(.0001,weight.x+weight.y);
      // Bend both albedo and normals in metres, so the grain follows
      // rock folds and keeps its scale at grazing angles.
      vec2 fold=sin(mat2(.146,.083,-.104,.129)*bank.xz+bank.y*.13);
      vec2 dirtUV=mat2(.187,-.119,.119,.187)*bank.xz+.21*fold;
      float deposit=texture2D(soilMap,bank.xz*.026+bank.y*.009).g;
      vec3 soil=texture2D(soilMap,dirtUV).rgb;
      vec3 p=bank*${t?`.072`:`.147`};
      p.xz+=.103*fold;
      p.y+=.054*fold.x-.09*fold.y;
      vec3 rock=mix(texture2D(bedMap,p.xy).rgb,texture2D(bedMap,p.zy).rgb,side);
      float pockets=smoothstep(.08,.4,deposit+.26*rock.g+.12*soil.r);
      float scar=smoothstep(.04,.24,soil.g+.43*rock.r-.23*deposit);
      float silt=pockets*(1.-scar);
      float shade=0.;
      #ifdef BANK_LIGHT
       shade=shelter();
      #endif
      float level=abs(upN.y)+.72*(deposit-.18)+.5*(soil.g-rock.g);
      float cover=smoothstep(${t?`.59,.98`:`.44,.87`},level);
      vec3 stone=rock*(.56+1.86*deposit);
      vec3 loose=soil*(.67+1.65*deposit);
      // Mix gravel and soil at two scales along the slope. Preserve the
      // fine scanned normals while the larger bands break up repetition.
      float wash=smoothstep(.048,.35,deposit+.39*rock.g-.17*soil.g);
      float ledge=smoothstep(.49,.93,abs(upN.y));
      ${e===3?`
        float drift=smoothstep(.04,.4,ledge+.65*deposit+.23*soil.g);
        loose=mix(loose,vec3(.65,.74,.83)*(.72+soil.g*.69),drift);
        stone*=vec3(.49,.59,.64);
        ${t?`
        // Snow collects on ledges and in the sheltered side of folds.
        // Dirty slate shows through vertical fractures in the ice.
        float cap=smoothstep(.24,.66,abs(upN.y)+.38*soil.r+.43*deposit-.13*rock.g);
        float stress=bank.y*.096+dot(bank.xz,vec2(.031,.013))+.26*deposit;
        float vein=smoothstep(.13,.36,rock.g+.41*soil.g+.06*sin(stress*7.));
        vec3 ice=mix(vec3(.034,.106,.131),vec3(.37,.59,.69),vein);
        float till=smoothstep(.14,.32,deposit+.16*rock.r+.07*sin(stress*3.));
        // Compressed blue bands follow the folded strata. Snow bridges
        // the shallow cracks but leaves deep vertical fractures open.
        float shear=stress*3.71+sin(stress*2.49+fold.x)*.41+.093*rock.r;
        float line=abs(fract(shear)-.5);
        float seam=(1.-smoothstep(.009,.052,line))*(1.-smoothstep(.046,.24,fwidth(shear)));
        float core=smoothstep(.14,.61,.29+fold.y+.31*sin(stress*4.6)-deposit*.62);
        ice=mix(ice,vec3(.012,.245,.29)*(.48+1.72*rock.g),core);
        stone=mix(ice,rock*vec3(.26,.33,.44),till*(.92-.65*core));
        stone+=vec3(.17,.23,.28)*seam*(.42+.58*core);
        cap*=.57+.43*ledge;
        loose=vec3(.77,.86,.92)*(.69+.61*soil.g+.37*rock.g);
        cover=cap;
        `:``}
      `:e===2||e===4?`
        vec3 loam=mix(vec3(.085,.051,.024),vec3(.037,.081,.019),wash);
        loose=mix(loose,loam*(.47+2.38*soil.g+.71*rock.g),.47+.22*ledge);
        float patchMask=smoothstep(.14,.52,deposit+.67*soil.r+.45*fold.x);
        float litter=smoothstep(.12,.46,rock.r+soil.r-.21*deposit);
        loose=mix(loose,vec3(.172,.077,.026)*(.48+soil.g*2.46),patchMask*litter*.79);
        stone=mix(stone*vec3(.68,.74,.78),vec3(.07,.119,.027)*(.41+2.12*soil.g),(1.-patchMask)*.65);
      `:e===0?`
        loose*=mix(vec3(.94,.67,.49),vec3(1.28,1.1,.93),wash);
        stone*=mix(vec3(.71,.53,.48),vec3(1.03,.96,.87),wash);
        ${t?`
        // Sedimentary beds continue around the buttress. Vary the
        // thickness of each seam and fade subpixel layers in the distance.
        float bed=bank.y*.41+.53*fold.x+.32*fold.y+.28*deposit+.17*rock.g;
        float stripe=bed+.3*sin(bed*.81+deposit);
        float aa=min(.5,fwidth(stripe));
        float joint=(1.-smoothstep(.015,.091+aa,abs(fract(stripe)-.5)))*(1.-smoothstep(.08,.48,aa));
        float rust=smoothstep(.13,.53,deposit+.55*rock.r+.09*sin(bed*1.6));
        stone*=mix(vec3(.58,.43,.38),vec3(1.41,1.04,.86),rust)*(1.-joint*.49);
        float band=smoothstep(.17,.69,.39+.33*sin(bed*1.54)+.57*deposit-.16*rock.r);
        stone*=mix(vec3(.63,.44,.38),vec3(1.34,1.28,1.22),band);
        float varnish=smoothstep(.085,.35,fold.y+deposit*.66-.31*rock.r+.064*sin(bed));
        float pale=smoothstep(.58,.84,.31*rock.g+.59*deposit+.3+.27*sin(bed*.57));
        stone*=mix(vec3(1.22,1.12,.97),vec3(.29,.37,.48),varnish*(1.-ledge));
        stone=mix(stone,vec3(.58,.31,.17)*(.49+2.*rock.g),pale*.72);
        loose*=vec3(1.26,.91,.69);
        `:``}
      `:e===5?`
        loose*=mix(vec3(.92,.77,.54),vec3(1.39,1.42,1.31),wash);
      `:`
        loose*=mix(vec3(.49,.45,.43),vec3(1.04,.92,.81),wash);
      `}
      cover=clamp(cover+.27*silt-.13*scar*(1.-ledge),0.,1.);
      // Grain follows the fall line of each cutting. Expose the bed below
      // runoff channels and retain sediment at the foot of the slope.
      float rangeFade=1.-smoothstep(17.,68.,length(vViewPosition));
      float runoff=smoothstep(.14,.45,rock.g+.52*soil.r+.31*deposit);
      float toe=smoothstep(.26,.84,abs(upN.y))*(1.-ledge);
      float grit=(soil.r+.64*soil.g)*cover;
      float eroded=(1.-cover)*(.43*deposit+rock.r);
      float bankHeight=rangeFade*(.032*grit+.058*eroded-.021*runoff*toe);
      float channels=smoothstep(.14,.59,deposit+.33*soil.r+.21*rock.g);
      float drainage=(1.-channels)*rangeFade*(1.-.7*toe);
      bankHeight-=.048*drainage;
      vec3 base=mix(stone,loose,cover);
      base*=mix(vec3(1.09,1.06,1.02),vec3(.58,.62,.64),drainage);
      base*=1.+rangeFade*(clamp(.81*grit+.51*eroded,.0,.47)-.16-.29*toe*runoff);
      base*=mix(vec3(.71,.67,.61),vec3(1.19,1.14,1.07),scar);
      diffuseColor.rgb*=base*mix(vec3(1.07,1.045,1.015),vec3(.41,.49,.63),shade);
      diffuseColor.rgb*=1.-.25*shade*silt;
      ${e===2||e===4?`float wetBed=smoothstep(.19,.77,deposit+shade*.27+silt*.39+soil.r*.17);diffuseColor.rgb*=mix(vec3(1.),vec3(.63,.74,.73),wetBed);`:``}
      ${e===5?`
        float soaked=1.-smoothstep(-2.94,-1.57,bank.y+.52*deposit);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.49,.53),soaked);
      `:``}
    `).replace(`#include <normal_fragment_maps>`,`
      vec2 soilN=texture2D(soilBump,dirtUV).rg*2.-1.;
      vec2 nx=texture2D(bedBump,p.zy).rg*2.-1.;
      vec2 nz=texture2D(bedBump,p.xy).rg*2.-1.;
      vec3 bump=mix(vec3(nz,0.),vec3(0.,nx.yx),side);
      vec2 localN=mat2(.842,.538,-.538,.842)*soilN;
      bump=mix(bump,vec3(localN.x,0.,localN.y),cover);
      roughnessFactor=clamp(.94-.12*scar-.14*silt,.46,1.);
      ${e===2||e===4?`roughnessFactor=mix(roughnessFactor,.37,wetBed);`:``}
      normal=normalize(normal+mat3(viewMatrix)*bump*${e===3?`.51`:`1.18`});
      vec3 bankX=dFdx(-vViewPosition),bankY=dFdy(-vViewPosition);
      vec3 horiz=cross(bankY,normal),vert=cross(normal,bankX);
      float handed=dot(bankX,horiz);
      vec3 localSlope=sign(handed)*(horiz*dFdx(bankHeight)+vert*dFdy(bankHeight))/max(1e-6,abs(handed));
      ${e===3?`localSlope*=.25*inversesqrt(1.+dot(localSlope,localSlope));`:``}
      normal=normalize(normal-localSlope);
      ${e===5?`roughnessFactor=mix(.88,.29,soaked);`:``}
    `),t&&eu(o,`bank`)},o}function xu(e){let t={};for(let n of Object.keys(uu)){let r=t[n]=yu(n,[0xffb89e,0xbaa78d,0x9c9394,9292031,7503464,0xd0b697][e.id],1,1.25);r.color.multiplyScalar(e.id===2?.83:1.12),r.defines={...r.defines,TRACK_ID:e.id,COMPACT_ROCK:Number(H)},r.onBeforeCompile=e=>{e.uniforms.cliffMap={value:(U.vault||U.rocks_ground_05).map},e.uniforms.cliffNormal={value:(U.vault||U.rocks_ground_05).normalMap},e.vertexShader=`varying vec3 rockCoord;varying float bankHeight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
         #include <begin_vertex>
         rockCoord=(instanceMatrix*vec4(position,1.)).xyz;
         bankHeight=position.y;
       `),e.fragmentShader=`uniform sampler2D cliffMap,cliffNormal;
        varying vec3 rockCoord;
        varying float bankHeight;
        const float strata=TRACK_ID==0?1.:.36;
        const float polarRock=TRACK_ID==3?1.:0.;
        const float forestRock=(TRACK_ID==2||TRACK_ID==4)?1.:0.;
        `+e.fragmentShader.replace(`#include <map_fragment>`,`
         #include <map_fragment>
         float h=rockCoord.y+.127*sin(rockCoord.z*.8)+.2*sin(rockCoord.x*.39);
         vec2 p=vec2(rockCoord.x*.25+rockCoord.z*.19,h*.33);
         vec3 rockAxis=inverseTransformDirection(normalize(vNormal),viewMatrix);
         vec3 weights=rockAxis*rockAxis;
         weights*=weights;
         weights/=max(.001,weights.x+weights.y+weights.z);
         vec3 chart=vec3(rockCoord.x,h,rockCoord.z)*mix(.217,.142,strata);
         #if COMPACT_ROCK
         // The scanned normals already carry the small-scale relief.
         vec3 noise=texture2D(cliffMap,p).rgb;
         #else
         vec3 noise=texture2D(cliffMap,chart.zy).rgb*weights.x+
         texture2D(cliffMap,chart.xz).rgb*weights.y+
         texture2D(cliffMap,chart.xy).rgb*weights.z;
         #endif
         float ridge=smoothstep(.65,1.,sin(h*4.+sin(h*1.6)+noise.g*2.));
         float grain=texture2D(cliffMap,p*2.31).g;
         // Warp strata across adjacent scans instead of painting parallel lines on each rock.
         vec2 flow=rockCoord.xz*.034+vec2(h*.006,-h*.003);
         vec3 fractured=texture2D(cliffMap,flow+noise.rg*.094).rgb;
         float bed=h+sin(dot(rockCoord.xz,vec2(.32,.175)))+1.15*fractured.g+noise.r*.6;
         float sediment=texture2D(cliffMap,vec2(p.x*.17,bed*.119)).g;
         float layer=.78+.39*smoothstep(.026,.29,sediment+grain*.26);
         // Keep bedding continuous between neighbouring rock scans. Use
         // the same mineral samples to recess the fine seams below.
         float strataY=bed*1.36+.51*sediment+.086*grain;
         float gritWidth=min(.49,fwidth(strataY));
         float fissure=(1.-smoothstep(.013,.088+gritWidth,abs(fract(strataY)-.5)))*
            (1.-smoothstep(.17,.47,gritWidth))*smoothstep(.046,.28,fractured.g+.51*grain);
         float cavities=smoothstep(.016,.31,noise.g*.83+fractured.r*.49);
         diffuseColor.rgb*=mix(vec3(.43,.46,.55),vec3(1.26,1.17,1.12),cavities);
         if(forestRock>.5){
            float slope=rockAxis.y;
            float moss=smoothstep(.39,.93,.67*slope+noise.g+fractured.r*1.55+.34*grain);
            // Moist crevices stay dark and cool. Keep dry faces exposed
            // between the moss on the upward-facing shelves.
            float moisture=(1.-smoothstep(.12,.76,slope))*(1.-.58*cavities);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*vec3(.39,.51,.28),.13+.65*moss);
            diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.72,.79),moisture);
         }
         diffuseColor.rgb*=mix(vec3(1.),vec3(layer,layer*.89,layer*.84),strata);
         if(strata>.9){
            float iron=smoothstep(.07,.32,sediment+.44*fractured.r);
            // Pale sandstone on the exposed shelves and darker iron
            // deposits in recessed beds share the same continuous field.
            float sand=smoothstep(.18,.74,rockAxis.y+sediment*.64+.2*grain);
            vec3 mineral=mix(vec3(1.12,.99,.87),vec3(1.31,.82,.58),iron);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*mineral,.58)*(.86+.38*iron)*(1.-.24*fissure);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.08,.83,.62)*(.082+.52*sediment+.42*grain),.49*sand);
         }
         diffuseColor.rgb*=.62+.33*smoothstep(.06,1.58,bankHeight);
         diffuseColor.rgb*=clamp(.57+1.55*noise.g+.48*grain-.08*ridge,.45,1.46);
         if(polarRock>0.){
           float ledge=rockAxis.y;
           float cap=smoothstep(.26,.69,ledge+grain*.58+ridge*.08);
           float depth=clamp(.19+diffuseColor.g*2.+.52*noise.b-.16*ridge,.0,1.);
           vec3 ice=mix(vec3(.013,.073,.148),vec3(.22,.6,.76),depth);
           // Irregular deep inclusions along the stress direction of the ice.
           float stress=rockCoord.x*.813+rockCoord.z*.67+h*.29+sin(h*.83+grain)*.81+noise.r*.94+fractured.r*3.4;
           ice*=mix(vec3(.27,.52,.76),vec3(1.15,1.22,1.18),smoothstep(.13,.46,.66*fractured.g+.84*noise.g+grain));
           float crack=abs(sin(stress*1.24+fractured.g*6.2+sediment*3.1));
           float seam=1.-smoothstep(.012,.055+fwidth(stress),crack);
           float blue=exp(-2.7*crack)*(.3+.7*ridge);
           ice=mix(ice,vec3(.016,.126,.212),blue*.47);
           ice+=vec3(.09,.19,.24)*seam;
           float snow=smoothstep(.24,.72,ledge+noise.g*.71+grain*.32-.16*blue);
           float ribbon=smoothstep(.2,.45,fractured.g+.22*noise.b+.04*sin(strataY));
           ice*=mix(vec3(.45,.69,.82),vec3(1.06,1.16,1.17),ribbon);
           ice+=vec3(.12,.19,.22)*fissure;
           diffuseColor.rgb=mix(ice,vec3(.61,.83,.95),max(cap,snow))*(.57+.52*grain+.28*noise.g-.079*ridge);
           float moraine=smoothstep(.22,.61,fractured.g+noise.r*.45+grain*.41-.52*ledge);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.132,.171)*(.53+1.9*noise.r),moraine*.78);
           // Thin caps expose grey moraine near the foot. Glacial
           // flour follows the compressed beds across adjacent scans.
           float firn=smoothstep(.23,.73,ledge+.56*noise.r+.32*fractured.g-.26*blue);
           float till=1.-smoothstep(.07,.92,bankHeight+.32*(grain-.22));
           vec3 slate=vec3(.095,.128,.163)*(.37+2.03*noise.r+1.21*sediment);
           diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.66,.91,.94),slate,.53*(1.-firn)+.23*till);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.88,.94)*(.68+grain*.54),firn*(.74-.49*till));
           diffuseColor.rgb*=.52+.48*smoothstep(.01,.94,bankHeight);
         }
       `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        // A secondary world-scale bump keeps detail on the larger cliff instances.
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
        vec3 ax=cross(sy,normal), ay=cross(normal,sx);
        float det=dot(sx,ax);
        float closeRock=1.-smoothstep(23.,105.,length(vViewPosition));
        float fineHeight=(grain*.019+fractured.r*.074-.016*strata*fissure)*closeRock;
        vec3 gradient=dFdx(fineHeight)*ax+dFdy(fineHeight)*ay;
        #if COMPACT_ROCK
        normal=normalize(normal-sign(det)*gradient/max(1e-5,abs(det)));
        #else
        // Fade unresolved microrelief before the three normal reads
        // disappear altogether. Preserve the original scan at distance.
        vec3 dx=dFdx(chart),dy=dFdy(chart);
        if(closeRock>0.){
          vec2 rx=textureGrad(cliffNormal,chart.zy,dx.zy,dy.zy).rg*2.-1.;
          vec2 ry=textureGrad(cliffNormal,chart.xz,dx.xz,dy.xz).rg*2.-1.;
          vec2 rz=textureGrad(cliffNormal,chart.xy,dx.xy,dy.xy).rg*2.-1.;
          vec3 relief=weights.x*vec3(0.,rx.yx)+weights.y*vec3(ry.x,0.,ry.y)+weights.z*vec3(rz,0.);
          normal=normalize(normal-sign(det)*gradient/max(1e-5,abs(det))+mat3(viewMatrix)*relief*(1.08*closeRock));
        }
        #endif
        if(polarRock>.5){
          float drift=smoothstep(.17,.72,inverseTransformDirection(normal,viewMatrix).y+grain*.3);
          roughnessFactor=mix(.41+.18*noise.r,.85,drift);
        }
      `)},uu[n].attributes.rockReturn&&ol(r,U.vault||U.rocks_ground_05,e.id)}return(n,r=0)=>{let i=new Map;return{add:function(t,n,a,o,s,c,l,u){let d=new ht;d.position.copy(e.roadside(n,a,o)),d.quaternion.copy(e.at(n).q),d.rotateY(s),d.scale.set(c,l,u),d.updateMatrix();let f=H&&uu[t].attributes.rockReturn,p=f?Math.max(0,Math.min(2,Math.floor((n-r)/28))):0,m=t+p;i.has(m)||i.set(m,{key:t,center:f?p*28+14:42,matrices:[]}),i.get(m).matrices.push(d.matrix)},finish:function(r){for(let{key:a,center:o,matrices:s}of i.values()){let i=(e.id===0||e.id===3)&&a!==`granite`?s.filter(t=>!El(e,t,uu[a].userData.faceBounds,r)):s;if(!i.length)continue;let c=new te(uu[a],t[a],i.length);c.name=`outcrop`,c.userData.center=o,c.userData.lod={near:uu[a],far:fu[a]},i.forEach((e,t)=>c.setMatrixAt(t,e)),c.receiveShadow=!0,c.castShadow=!0,n.add(c)}}}}}var Su=2.325;function Cu(e,t,n,r){let i=e.halfLength??Su,a=t.halfLength??Su,o=i+a+1;if(Math.abs(n)>o||Math.abs(r)>o)return null;let s=Math.cos(e.yaw),c=Math.sin(e.yaw),l=Math.cos(t.yaw),u=Math.sin(t.yaw),d=Math.abs(s*l+c*u),f=Math.abs(c*l-s*u),p=1/0,m,h;function g(e,t,i){let a=e*n+t*r,o=i-Math.abs(a);return o<=0?!1:(o<p&&(p=o,m=a<0?-e:e,h=a<0?-t:t),!0)}return!g(s,-c,e.halfWidth+t.halfWidth*d+a*f)||!g(c,s,i+a*d+t.halfWidth*f)||!g(l,-u,t.halfWidth+e.halfWidth*d+i*f)||!g(u,l,a+i*d+e.halfWidth*f)?null:{nx:m,nz:h,depth:p}}function wu(e,t,n,r){let{nx:i,nz:a,depth:o}=r;if(Math.abs(i)<=Math.abs(a)){n.s+=(o+.002)/a,n.spec&&(n.s=(n.s+e.length)%e.length);return}let s=(o+.002)/i,c=e.at(n.s),l=n.x;n.x=Math.min(Math.max(l+s*(n.dead?1:.52),-9.2-c.widthDelta-Math.min(0,c.works)+n.halfWidth),9.2+c.widthDelta-Math.max(0,c.works)-n.halfWidth),t.x-=s-(n.x-l)}function Tu(e,t,n,r=Su){return Math.max(0,Math.min(1,(e-Math.min(3,r+.2))/1.7))*Math.max(0,Math.min(1,(n+.88-Math.abs(t))/.88))}function Eu(e,t,n,r,i){let{nx:a,nz:o,depth:s}=i,c=Math.abs(a)>Math.abs(o),l=Math.sign(c?a:o),u=1/e.mass,d=1/t.mass,f=1/(u+d),p=e.side-t.side,m=e.v-t.v,h=p*a+m*o,g=p*o-m*a,_=(s+.002)*f*(c?1/(a*a):1);if(e.x-=_*u*a,t.x+=_*d*a,!c){let n=o>0?e:t;n.s-=(s+.002)*Math.abs(o)}if(h<=0)return{lateral:c,dir:l,closing:h};let v=(1+(.075+.18*Math.exp(-h/9)))*h*f,y=Math.sign(g)*Math.min(.18*v,Math.abs(g)*f),b=v*a+y*o,x=v*o-y*a;e.side-=b*u,t.side+=b*d,e.v=Math.max(0,e.v-x*u),t.v=Math.max(0,t.v+x*d);let S=ed(v*(o*n-a*r)*.086,1.65);return e.tailRate+=S*u,t.tailRate+=S*d,{lateral:c,dir:l,closing:h}}var ed=(e,t)=>Math.max(-t,Math.min(t,e));function td(e,t,n,r){let i=Math.max(0,e.v),a=Math.min(1,i/7),o=Math.atan2(e.side,Math.max(16,i)),s=.135+.031*(t.axle/1.47),c=ed(Math.atan2(n*e.steer*s,Math.max(26,i)),.175),l=a*(1-.59*e.slide),u=ed(ed(o*.95+(c+.024*e.steer)*l,.385)+e.tail,.61),d=10+t.steer*.85;e.yaw+=(u-e.yaw)*-Math.expm1(-d*r)}function nd(e,t,n){let r=e.kit===6?1.593+(.56+t.axle)*.5:t.axle*2,i=.145+.315/(1+(e.v/24)**2),a=ed(e.steer*i-e.tail*.98,.455),o=Math.tan(a);return Math.atan2(r*o,r-n*o)}function rd(e){return{lastV:e.v,lastSide:e.side,roll:0,pitch:0,lift:0,rollRate:0,pitchRate:0,liftRate:0}}function id(e,t,n,r){let i=Math.min(1.25,r*.029)/Math.sqrt(t.mass),a=n===`left`?1:n===`right`?-1:t.hitSide*.22;e.rollRate=ed(e.rollRate-2.38*a*i,3),e.pitchRate=ed(e.pitchRate+i*(n===`front`?-1.87:n===`rear`?1.87:-.33),2.45),e.liftRate=ed(e.liftRate+.93*i,1.72)}function ad(e,t,n,r,i,a){if(i<=0)return;let o=ed((t.v-e.lastV)/i,34),s=ed((t.side-e.lastSide)/i+n.k*t.v*t.v,40);e.lastV=t.v,e.lastSide=t.side;let c=Math.min(t.v/19,1),l=t.flight?0:(t.off?.045:n.dirt&&!a?.023:.004)*c,u=(e,t)=>l*(.56*Math.sin(e*.72+t)+.29*Math.sin(e*1.38-t*2)+.15*Math.cos(e*2.1)),d=u(t.s+1.36,t.x*.52),f=u(t.s-1.31,t.x*.52),p=ed(s*.00172*r*t.height/1.52+(u(t.s,t.x+.93)-u(t.s,t.x-.93))*.39,.098),m=ed(o*.00145*r+(d-f)*.28,.073),h=r*(d+f)*.55-.012*c*c*Math.min(1,t.v*t.v/5e3),g=19/Math.sqrt(.44+.56*r),_=Math.ceil(Math.min(i,.1)*120),v=Math.min(i,.1)/_;for(let t=0;t<_;t++)e.rollRate+=v*g*((p-e.roll)*g-1.23*e.rollRate),e.pitchRate+=v*g*((m-e.pitch)*g-1.27*e.pitchRate),e.liftRate+=v*g*((h-e.lift)*g*1.62-1.31*e.liftRate),e.roll+=v*e.rollRate,e.pitch+=v*e.pitchRate,e.lift+=v*e.liftRate}var od=[[`Metro`,`hatch`,3.67,1.68,1.49,0xffca35,.34,.84],[`Linea`,`sedan`,4.55,1.82,1.44,0xb6c8d9,.39,.69],[`Crest`,`sedan`,5.12,1.94,1.51,2437444,.36,.73],[`Comet`,`fastback`,4.81,1.89,1.4,9451581,.37,.64],[`Parcel`,`wagon`,4.74,1.86,1.53,5606290,.35,.88],[`City Cab`,`taxi`,4.68,1.83,1.48,0xffab0b,.37,.7],[`Kite`,`hatch`,4.15,1.79,1.42,2388410,.36,.78],[`Volt`,`fastback`,4.38,1.86,1.48,0xe2e2de,.32,.68],[`Veloce`,`gt`,4.57,1.99,1.22,0xe33721,.38,.61],[`Aria`,`coupe`,4.33,1.86,1.29,0xf2bd31,.43,.66],[`Sprint`,`roadster`,3.94,1.8,1.23,2388326,.45,.64],[`Meteor`,`gt`,4.89,2,1.32,4802435,.42,.68],[`Atlas`,`suv`,4.93,1.98,1.86,0xe0ded5,.34,.9],[`Nomad`,`cross`,4.41,1.86,1.65,0xba5021,.36,.76],[`Ranger`,`offroad`,4.2,1.93,1.91,7830088,.33,.91],[`Summit`,`suv`,5.21,2.03,1.89,2636092,.33,.86],[`Trail`,`pickup`,5.44,2.03,1.89,0x9d232c,.33,.59],[`Field`,`pickup`,5.06,1.92,1.78,0xb3bdc1,.34,.49],[`Voyager`,`mpv`,4.96,1.9,1.8,3692410,.27,.88],[`Transit`,`van`,5.76,2.07,2.55,0xe7e6dd,.22,.95],[`Shuttle`,`minibus`,6.34,2.13,2.73,0xeda12a,.2,.94],[`City 32`,`bus`,10.82,2.48,3.12,1411208],[`Horizon`,`coach`,11.88,2.52,3.55,3368365],[`Aggregate`,`dump`,7.83,2.52,3.32,0xf39815],[`Batch`,`mixer`,8.65,2.52,3.72,0xe9e6d9],[`Freight`,`box`,7.26,2.41,3.4,2643865],[`Fuel`,`tank`,8.78,2.51,3.35,0xb83922],[`Recovery`,`flatbed`,7.44,2.4,2.68,0xe8aa20],[`Rescue`,`fire`,8.36,2.48,3.15,0xc12f24],[`Lift`,`crane`,8.14,2.51,3.58,0xe18b15]].map(([e,t,n,r,i,a,o,s],c)=>({name:e,style:t,length:n,width:r,height:i,color:a,roofStart:o,roofEnd:s,index:c,heavy:o===void 0})),{abs:sd,min:cd,max:ld,sign:ud}=Math,dd=(e,t,n)=>cd(n,ld(t,e)),fd=18,pd=1.5;function md(e,t){let n=9.3+t.widthDelta-sd(t.works)*.5;return-t.works*.5+e.dir*n*(e.outer?.68:.28)}function hd(e,t){let n=e.stunt;return n?dd(ld(n.start-78-t,t-n.start-(n.span||n.gap)-77)/36,0,1):1}function gd(e,t){let{track:n,player:r}=e,i=e.random(),a=Math.floor(i*od.length),o=Array.from({length:fd},(o,s)=>{let c=od[(a+s*7)%od.length],l=s%2?-1:1,u=!!(s&2),d=119+(n.length-270)*(s+.5+.29*Math.sin(s*83+n.id+i*6.28))/fd,f=r.top*.5,p=t*.175,m=f*(u?.67:.89),h=hd(n,d),g={spec:c,id:s+e.cars.length,name:c.name,dir:l,outer:u,top:f,maxHP:p,hp:p,halfLength:c.length*.5,halfWidth:c.width*.5,height:c.height,mass:c.heavy?2.15:c.height>1.6?1.28:.92,s:d,cruise:m,v:l*m,x:0,side:0,air:0,yaw:l<0?Math.PI:0,alpha:h,ghost:h===0,dead:0,jam:0,shield:0,braking:!1,gear:3,roll:0,spin:0,damage:0};return g.x=md(g,n.at(d)),g});for(let t of o){let r=o.filter(e=>e.dir===t.dir&&e.outer===t.outer);t.ahead=r[(r.indexOf(t)+t.dir+r.length)%r.length].id-e.cars.length,t.spacing=n.length/r.length}return o}function _d(e,t,n,r,i,a,o){if(t.hp=ld(0,t.hp-n),t.damage=.28,e.emit(`hit`,{c:t,amount:n,part:r,source:i,impact:a,kind:o}),!t.hp){t.dead=2.4,t.v*=.25;let n=!!i&&e.cars[i.id]===i&&!i.dead&&!i.finish;n&&(i.wreckBoost=cd(2*pd,i.wreckBoost+pd)),e.emit(`wreck`,{c:t,source:i,rewarded:n,kind:o})}}function vd(e,t,n){let{track:r}=e,i=e.traffic[t.ahead];if(t.damage=ld(0,t.damage-n),t.jam=ld(0,t.jam-n),t.dead)t.v*=Math.exp(-3*n),t.side*=Math.exp(-4.5*n),t.dead=ld(0,t.dead-n),t.dead||(t.rejoining=!0,t.v=t.dir*t.cruise,t.side=t.roll=t.jam=0);else{let e=(t.dir*(i.s-t.s)+r.length)%r.length,a=sd(r.at(t.s+21*t.dir).k),o=cd(t.top,Math.sqrt(17/ld(.001,a)),ld(0,t.cruise+(e-t.spacing)*.043),ld(0,(e-12)*.72))*(t.jam?.5:1),s=sd(t.v);t.braking=s>o+1,t.v=t.dir*dd(o,ld(0,s-12*n),cd(t.top,s+5*n)),t.gear=1+Math.floor(sd(t.v)/13);let c=md(t,r.at(t.s+t.v*.21));t.side+=((c-t.x)*31-10*t.side)*n}t.s=(t.s+t.v*n+r.length)%r.length;let a=r.at(t.s);t.x=dd(t.x+t.side*n,-9.2-a.widthDelta-cd(0,a.works)+t.halfWidth,9.2+a.widthDelta-ld(0,a.works)-t.halfWidth),t.yaw=(t.dir<0?Math.PI:0)+dd(Math.atan2(t.side*t.dir,ld(12,sd(t.v))),-.29,.29),t.spin+=sd(t.v)*n,t.roll+=(dd(a.k*t.v*t.v*.0018,-.06,.06)*t.dir-t.roll)*cd(1,n*6);let o=hd(r,t.s);t.alpha=t.ghost&&o>0&&e.cars.some(n=>!n.finish&&sd(e.gap(n,t))<(n.id?12:36))?0:o,t.rejoining&&(e.cars.some(n=>sd(e.gap(n,t))<(n.id?45:225))?t.alpha=0:(t.rejoining=!1,t.hp=t.maxHP)),t.ghost=t.alpha===0}function yd(e,t,n){let r=1.55+e.difficulty*.12;for(let i of e.traffic){if(i.dead||i.ghost)continue;let a=e.gap(t,i);if(a<0||a>135||t.v<=i.v)continue;let o=ld(0,a-i.halfLength-2.32)/(t.v-i.v),s=t.halfWidth+i.halfWidth+.84;o>=r||sd(i.x-t.x)>s&&sd(i.x-n)>s||(r=o,n=i.x-ud(i.x)*s)}return n}function bd(e,t){for(let n of e.traffic)vd(e,n,t);for(let t of e.cars)if(!(t.finish||t.dead||t.flight))for(let n of e.traffic){if(n.ghost)continue;let r=e.gap(t,n);if(sd(r)>n.halfLength+3)continue;let i=n.x-t.x,a=Cu(t,n,i,r);if(!a)continue;t.id||(e.touched=!0);let{nx:o,nz:s}=a,c=(t.v-n.v)*s+(t.side-n.side)*o,l=sd(o)>sd(s),u=l?ud(o):ud(i)||-n.dir;if(wu(e.track,t,n,a),n.dead){!l&&sd(n.side)<5&&(n.side=(sd(n.x)>5?-ud(n.x):u)*8);continue}let d=t.id+`:`+n.id;if(c<1.5||e.t<(e.contacts.get(d)||0))continue;e.contacts.set(d,e.t+.85);let f=cd(10,c*.36);if(t.side-=u*f/t.mass,t.tailRate+=u*f*.12,n.side+=u*f*1.45/n.mass,n.v*=l?.92:.46,t.invalid=!0,t.ghost)continue;let p=cd(39,ld(2,Math.round(c*.62))),m=l?u>0?`right`:`left`:s>0?`front`:`rear`,h=l?u*n.dir>0?`left`:`right`:s*n.dir>0?`rear`:`front`;if(e.hit(t,Math.ceil(p*Math.sqrt(n.mass/t.mass)*(t.turbo?.48:1)),m,n),e.hit(n,Math.ceil(p*1.6*Math.sqrt(t.mass/n.mass)),h,t),(!n.dead||t.dead)&&(t.v-=cd(t.v*.53,ld(0,s)*c*.34*n.mass/t.mass)),t.dead)break}}var{abs:xd,min:Sd,max:Cd,sqrt:wd}=Math,Td=(e,t,n)=>Cd(t,Sd(n,e)),Ed=[0,6,12,19,27,36,46,57,69,83,99,117,138,162,189];function ef(e,t,n,r,i,a){let{track:o}=e;t.decision=(a?.116:.166)+e.random()*.048;let s=(t.skill-.885)/.063,c=(a?.948:.894)+.034*s,l=1/0,u=1/0,d=-6.36,f=6.36,p=Td(t.v*.44,12,39);for(let e of Ed){let r=o.at(t.s+e),i=t.grip*r.traction*(r.dirt?n.dirt:1);u=Sd(u,i*(a?59:54));let s=Cd(0,e-t.v*(a?.115:.158)-3);l=Sd(l,50*i*c/Cd(xd(r.k),1e-4)+u*s),e<=p+10&&(d=Cd(d,-6.38-r.widthDelta-Sd(0,r.works)),f=Sd(f,6.38+r.widthDelta-Cd(0,r.works)))}t.cornerPace=wd(l);let m=o.at(t.s+p).k*.7+o.at(t.s+p*.45).k*.3,h=Td(m*(a?335:297),-4.68,4.68)+Math.sin(t.id*4+t.s*.009)*.71;if(r&&i<10+Cd(0,t.v-r.v)*1.22+t.v*.09){let n=r.halfWidth+t.halfWidth+.92,a=r.x+Td(r.side*.24,-.86,.86),o=a-n,s=a+n,c=xd(o-t.x)+.55*xd(o-t.lane)+.43*xd(o-h),l=xd(s-t.x)+.55*xd(s-t.lane)+.43*xd(s-h);for(let a of e.cars){if(a===t||a===r||a.dead||a.ghost||a.finish)continue;let u=e.gap(t,a);u<-6||u>i+7||(xd(a.x-o)<n&&(c+=12),xd(a.x-s)<n&&(l+=12))}h=s>f||o>=d&&c<l?o:s}else if(!t.item&&i>19&&xd(m)<.009)for(let n of e.pads){if(n.type===`weapon`||n.ready>e.t||n.type===`repair`&&t.hp>t.maxHP*.92)continue;let r=(n.s-t.s%o.length+o.length)%o.length;if(r<47&&xd(n.x-t.x)<Sd(4.5,1.7+r*.087)&&xd(n.x-h)<4.95){h=n.x;break}}t.leftLimit=d,t.rightLimit=f,t.lane=Td(h,d,f)}function tf(e,t,n,r,i,a,o){let s=e.difficulty===3;t.decision-=o,(t.decision<=0||t.cornerPace===void 0)&&ef(e,t,r,i,a,s);let c=t.grip*n.traction*(n.dirt?r.dirt:1)*(t.off?.76:1),l=n.k*.72+e.track.at(t.s+t.v*.096).k*.28,u=Td((Td(yd(e,t,t.lane),t.leftLimit,t.rightLimit)-t.x)*.205-t.side*.066+l*t.v*t.v/(50*c),-1,1),d=Td((Sd(e.goal,e.player.s)-t.s)/135,0,1),f=t.v>t.cornerPace+(t.braking?-.5:1.1),p=i&&a<6+Cd(0,t.v-i.v)*.48&&xd(i.x-t.x)<t.halfWidth+i.halfWidth+.22,m=!f&&!p&&!t.off&&t.slide<.08&&e.t>(s?1.18:1.8)+t.id*.09&&t.v>11&&t.v+(t.turbo?1.2:s?4:6)<t.cornerPace&&xd(u)<(t.turbo?.94:.81);return{chase:d,gas:!f,brake:f,steer:u,boost:m}}var nf=[.214,.348,.487,.643,.812,1.08];function rf(e,t){let n=e.v/e.top,r=e.gear;if(!e.shift){for(;r<6&&n>=nf[r-1];)r++;for(;r>1&&n<nf[r-2]*.88;)r--}let i=Math.sign(r-e.gear);i&&(e.gear=r,e.shift=.19,e.upswing=i>0);let a=Math.min(1,Math.max(.115+.14*e.throttle,n/nf[r-1])+.035*e.scrub);return e.rev+=(a-e.rev)*-Math.expm1(-t*(e.shift?19:28)),i}function af(e){let t=1-e.shift/.19,n=e.shift&&e.upswing?1-.22*Math.sin(t*Math.PI*2):1;return(.84+.16*e.throttle)*n}var of=[[360,556],[988,1194],[1680,1898]],W=(e,t=0,n=1)=>Math.max(t,Math.min(e,n)),sf=(e,t)=>(e%t+t)%t,{sin:cf,cos:lf,abs:uf,sign:df,min:ff,max:pf}=Math,mf=[[`레드록 패스`,`RED ROCK`,[[0,0,0],[0,1,-118],[8,4,-209],[105,18,-274],[140,26,-362],[265,41,-410],[408,34,-345],[400,17,-190],[520,8,-108],[634,-8,45],[546,-16,222],[360,-10,176],[266,5,95],[181,13,200],[46,7,158],[0,1,83]],[[.245,.48],[.69,.79]]],[`아이언 밸리`,`IRON VALLEY`,[[0,0,0],[0,0,-180],[-89,9,-292],[-54,21,-420],[120,29,-460],[208,12,-325],[344,-2,-270],[453,12,-378],[570,21,-277],[553,8,-95],[465,-9,73],[292,-18,155],[170,-9,88],[45,0,164],[0,1,93]],[[.12,.27],[.43,.66],[.78,.89]]],[`스톰 리지`,`STORM RIDGE`,[[0,0,0],[0,3,-152],[57,11,-254],[188,37,-330],[247,55,-487],[401,49,-535],[481,24,-378],[603,13,-270],[531,-5,-140],[365,6,-128],[297,17,-32],[450,26,92],[403,10,240],[209,-9,265],[53,-3,181],[0,0,83]],[[.16,.45],[.59,.78]]],[`프리즘 빙하`,`PRISM ICE`,[[0,0,0],[0,2,-163],[-57,11,-315],[28,19,-405],[162,31,-341],[255,55,-424],[436,64,-397],[520,43,-267],[437,27,-131],[566,9,-39],[604,0,107],[468,8,179],[341,21,87],[228,10,141],[101,4,222],[4,1,138]],[[.112,.257],[.35,.54],[.66,.86]]],[`에코 동굴림`,`ECHO WOODS`,[[0,0,0],[0,3,-157],[88,12,-257],[137,21,-409],[281,35,-466],[381,26,-323],[307,10,-214],[394,3,-139],[557,7,-216],[664,18,-104],[611,33,41],[462,45,64],[402,34,203],[227,18,203],[135,12,103],[38,3,128]],[[.08,.265],[.357,.59],[.72,.895]]],[`아주르 코스트`,`AZURE COAST`,[[0,0,0],[0,1,-172],[24,8,-339],[163,14,-452],[334,4,-412],[499,0,-471],[618,2,-388],[642,8,-235],[560,17,-133],[620,24,15],[564,12,183],[390,2,204],[260,0,113],[127,1,166],[13,0,111]],[[.185,.26],[.382,.457],[.735,.827]]]],hf=[[`바이퍼 GT`,`머슬카  •  드리프트 특화`,76,12.8,1,270],[`바하 V8`,`픽업  •  비포장과 충각에 강함`,70,12.3,.9,373],[`팬텀 RS`,`스포츠카  •  가속과 최고속`,81,14.1,1.08,220],[`에어로 X1`,`포뮬러  •  포장도로와 고속 선회`,86,15.2,1.18,186],[`더스트 잭`,`버기  •  험로와 빠른 방향 전환`,73,14.9,1.12,239],[`헬벤트 32`,`핫로드  •  직선 가속과 긴 슬라이드`,83,16.1,.91,251],[`골리앗 6×6`,`헤비 트럭  •  중장갑과 충각`,65,10.9,.85,486],[`스위치 RX`,`랠리 해치  •  복합 노면과 급선회`,78,13.7,1.15,294]],gf=hf.map(([e,t,n,r,i,a])=>[e,t,n,r,i,a*1.5]),_f=[[1,1.46,.76,.86,11,.437,1,0,1],[1.42,2.12,1.02,.99,8.7,.318,.79,3,1.52],[.86,1.32,.66,.803,13,.395,1.28,2,.58],[.71,1.09,.54,.763,14.7,.232,1.51,4,.33],[.81,1.68,1.13,1.01,15.5,.387,1.16,1,1.91],[1.09,1.62,.68,.81,9.4,.495,.91,5,1.22],[1.85,2.73,.97,.95,7.2,.254,.67,6,1.38],[.96,1.72,1.04,.983,13.8,.352,1.08,7,.92]].map(([e,t,n,r,i,a,o,s,c],l)=>({mass:e,height:t,dirt:n,pace:r,steer:i,angle:a,engine:o,weapon:s,travel:c,mount:[[1.016,1.21,1],[.67,1.486,1.1],[.856,.588,.43],[.265,.493,.68],[.527,.827,.93],[.518,1.09,.81],[.786,1.39,1.05],[.593,1.108,.59]][l],front:[[.68,.726],[.825,1.04],[.756,.684],[.79,.26],[.58,.692],[.625,.756],[.79,.932],[.73,.88]][l],rear:[[.66,.749],[.898,1.06],[.705,.73],[.47,.59],[.59,.761],[.502,.72],[.896,.987],[.755,.904]][l],exhaust:[[.67,.28],[.626,.46],[.16,.49],[.118,.41],[.324,.533],[.432,.413],[.634,.67],[.56,.387]][l],axle:[1.47,1.47,1.47,1.619,1.354,1.389,1.837,1.317][l],rim:[.444,.552,.414,.407,.535,.528,.554,.413][l],breadth:[1,1.072,1.015,1.018,.923,.958,1.13,.902][l],width:[.973,.945,.973,1.028,1.025,.951,.97,.906][l]})),vf=[{name:`머신건`,kind:`gun`,interval:.093,heat:.091,speed:203,power:6,range:150},{name:`화염방사기`,kind:`flame`,interval:.074,heat:.061,speed:74,power:11,range:15},{name:`레이저포`,kind:`laser`,interval:.92,heat:.51,speed:1300,power:37,range:130},{name:`샷건`,kind:`scatter`,interval:.79,heat:.395,speed:178,power:5,range:34},{name:`레일건`,kind:`rail`,capacity:2,spacing:.16,interval:1.52,heat:.63,speed:1600,power:51,range:168},{name:`쌍열포`,kind:`twin`,interval:.285,heat:.158,speed:159,power:11,range:105},{name:`고폭포`,kind:`shell`,interval:1.83,heat:.61,speed:77,power:48,range:83},{name:`펄스포`,kind:`pulse`,rounds:3,spacing:.12,interval:1.15,heat:.397,speed:119,power:19,range:72}],yf=vf.find(e=>e.kind===`rail`),bf=5.5;function xf(e,t){if(e.rocket){if(e.rocket-=t,e.id)e.rocket=Math.max(0,e.rocket);else for(;e.rocket<=1e-9;){if(++e.rockets>=3){e.rocket=0;break}e.rocket+=bf}}}var Sf={kind:`rocket`,speed:107,power:56,range:153};vn(mf,[0]),vn(gf,[0,1]),vn(vf,[`name`]);var Cf=[2372679,0xe74718,0xfbb416,1473740,2666640,0xe5e7d7,0xae274b,7881136],wf=[`YOU`,`KNOX`,`RAVEN`,`AXEL`,`NOVA`,`COBRA`,`VICE`,`JUNO`],Tf=e=>Number.isFinite(e)&&e>0?Math.floor(Math.round(e*100)/6e3)+`:`+(Math.round(e*100)%6e3/100).toFixed(2).padStart(5,`0`):`--:--.--`,Ef=new L(0,1,0),ep=class{constructor(e){this.id=e;let t=new Se(mf[e][2].map(e=>new L(...e)),!0);t.arcLengthDivisions=4096;let n=t.getSpacedPoints(Math.round(t.getLength()));this.stunt=wn(e,n);let r=this.length=n.length-1,i=e=>n[sf(e,r)],a=e=>new L().subVectors(i(e+2),i(e-2)).normalize();this.frames=n.slice(0,r).map((t,n)=>{let i=a(n),o=i.clone().cross(Ef).normalize(),s=a(n+6).sub(a(n-6)).dot(o)/12,l=Tn(this.stunt,n,i,o);l.loop&&(s=0);let u=!l.deck&&!l.ramp&&mf[e][3].some(([e,t])=>n/r>e&&n/r<t),d=n-[1092,624,852,534,1410,1770][e],f=W(Math.min(d,187-d)/49),p=(e===1?-1:1)*3.46*f*f*(3-2*f),m=n/r,h=W((ff(n,r-n)-64)/64)*(1-f)*W(1.78*lf(2*Math.PI*(3*m+e*.21-.31))+.53*cf(2*Math.PI*7*m)-W(uf(s)*37)*.62,-1.87,1.64),g=W(-s*8,-.145,.145);l.loop||(o.y=g),o.normalize();let _=o.clone().cross(i).normalize();return{p:t,r:o,u:_,f:i,k:s,dirt:u,...l,traction:e===3?u?.81:.93:1,cave:e===4&&of.some(([e,t])=>n>=e&&n<t),works:p,widthDelta:h,q:new c().setFromRotationMatrix(new nt().makeBasis(o,_,i.clone().negate())).normalize()}}),this.turns=[];for(let e=0;e<r;e++){let t=this.frames[e].k;uf(t)<.0085||[-30,-19,-8,-1,1,8,19,30].every(n=>uf(this.at(e+n).k)<=uf(t))&&!this.turns.some(t=>e-t.s<68)&&this.turns.push({s:e,dir:df(t),curve:uf(t),dirt:this.at(e).dirt})}}at(e){return this.frames[sf(Math.floor(e),this.length)]}roadside(e,t=0,n=0){let r=this.at(e).widthDelta,i=this.at(e+1).widthDelta;return this.point(e,t+W(t/9.3,-1,1)*(r+(i-r)*(e-Math.floor(e))),n)}point(e,t=0,n=0){let r=this.at(e),i=this.at(e+1),a=e-Math.floor(e);return r.p.clone().lerp(i.p,a).addScaledVector(r.r,t*(1-a)).addScaledVector(i.r,t*a).addScaledVector(r.u,n*(1-a)).addScaledVector(i.u,n*a)}};function tp(e,t,n){let[,,r,i,a,o]=gf[t],s=e%2?-2.35:2.35;return{id:e,name:wf[e],kit:t,top:r,accel:i,grip:a,maxHP:o,mass:_f[t].mass,height:_f[t].height,halfWidth:1.06*_f[t].breadth,item:e?null:`shield`,guard:0,shield:0,jam:0,deflect:0,slide:0,tail:0,tailRate:0,scrub:0,throttle:0,charge:0,kick:0,wreckBoost:0,gear:1,rev:.115,upswing:!1,brakePressure:0,shift:0,hitSide:0,hitForce:0,air:0,flight:null,impactTime:0,inLoop:!1,pastCrest:!1,landingLoad:0,wounds:{},burn:0,weapon:_f[t].weapon,pickupWeapon:null,ignite:0,incendiary:null,smolder:0,destroyed:0,clean:0,passes:0,surge:0,off:!1,invalid:!1,wallHits:0,hp:o,s:-3-(7-e)*4.25,x:s,v:0,side:0,yaw:0,steer:0,lane:s,decision:0,skill:.885+n()*.063,boost:100,turbo:!1,draft:!1,thrust:0,gun:e?2+n()*5:0,rocket:0,rockets:e?1:3,railCells:yf.capacity,railTimer:0,heat:0,hot:!1,barrel:1,pulseBurst:null,burst:0,cooldown:0,dead:0,ghost:0,parts:[],damage:0,braking:!1,drift:!1,lap:1,splits:[],split:0,finish:null,respawns:0}}var np=class{constructor(e,t=0,n=()=>{},r=Math.random,i=3,a={},o=0){if(this.difficulty=o,this.track=e,this.emit=n,this.random=r,this.laps=i,this.goal=i*e.length,this.t=-3.6,this.cars=wf.map((e,n)=>tp(n,n===0?t:n===t?0:n,r)),this.player=this.cars[0],this.nextSalvo=0,o>=2)for(let e of this.cars.slice(1)){e.equipped=xr(e.id,o);let t=e.equipped.special===`avenger`?4:vf[_f[e.kit].weapon].power;Cr(e,e.equipped,t)}this.equipped=a,Cr(this.player,a,vf[_f[t].weapon].power);let s=this.player.maxHP-gf[t][5];this.traffic=gd(this,hf[t][5]+s),this.vehicles=this.cars.concat(this.traffic),this.bullets=[],this.trails=[],this.results=[],this.notice=``,this.toast=0,this.contacts=new Map,this.passedLap=new Uint8Array(this.cars.length),this.tow=null,this.chain=0,this.chainUntil=0,this.bestChain=0,this.pads=Array.from({length:8},(t,n)=>[-1,1].map((t,r)=>({s:Math.round(e.length*(.067+n*.12)),x:t*(n%2?4.7:3.1)-e.at(Math.round(e.length*(.067+n*.12))).works*.5,type:[`shield`,`repair`,`emp`][(n+r+e.id)%3],ready:0}))).flat();for(let t of this.pads)(e.at(t.s).gap||e.at(t.s).ramp)&&(t.s=e.stunt.start-52);for(let t=0;t<3;t++)this.pads.push({s:Math.round(e.length*(.104+t*.36)),x:[0,-3,3][t],type:`weapon`,weapon:t+e.id*3,taken:Array(8).fill(0)})}crate(e,t,n=e.lap){let r=_f[e.kit].weapon,i=(t.weapon+3*(n-1))%(vf.length-1);return i>=r?i+1:i}switchWeapon(e){if(e.dead||e.finish||e.jam)return!1;let t=_f[e.kit].weapon;if(e.special?.selected)ti(e),e.weapon=e.pickupWeapon??t;else if(e.weapon!==t)e.weapon=t;else if(e.special&&!e.special.cool)e.special.selected=!0;else if(e.pickupWeapon!==null)e.weapon=e.pickupWeapon;else return!1;return e.pulseBurst=null,!0}get speed(){return this.player.v*3.6}get order(){return this.cars.slice().sort((e,t)=>e.finish||t.finish?(e.finish??1/0)-(t.finish??1/0):t.s-e.s)}get rank(){return this.order.indexOf(this.player)+1}gap(e,t){let n=this.track.length;return sf(t.s-e.s+n/2,n)-n/2}message(e,t=1.35){this.notice=e,this.toast=t}pos(e,t=.84){let n=this.track.point(e.s,e.x,t);return n.y+=e.air,n}corner(e){let t=this.track.turns.find(t=>t.s>=sf(e.s-24,this.track.length))||this.track.turns[0];if(!t)return null;let n=sf(t.s-e.s+24,this.track.length)-24,r=ff(e.top,Math.sqrt(42*e.grip*this.track.at(t.s).traction*(t.dirt?_f[e.kit].dirt:1)/t.curve)),i=pf(0,(e.v**2-r**2)/(61*e.grip*this.track.at(e.s).traction*(this.track.at(e.s).dirt?.8:1)))+e.v*.21;return{...t,distance:n,speed:r,brakeDist:e.v>r+2?i:0,brake:n>-5&&e.v>r+2&&n<i}}tryItem(e){if(!e.item||e.dead||e.finish||this.t<0||e.ghost||e.jam)return!1;let t=e.item;if(t===`shield`){if(e.shield>0)return!1;e.shield=62,e.guard=5}else if(t===`repair`){if(e.hp>=e.maxHP&&!e.heat)return!1;e.hp=ff(e.maxHP,e.hp+42),e.heat=0,e.hot=!1,e.burn=e.ignite=e.smolder=0,e.incendiary=null}else for(let t of this.vehicles)t===e||t.dead||t.finish||t.ghost||this.pos(t).distanceToSquared(this.pos(e))>484||(t.shield?this.absorb(t,32,e,null):(t.jam=2,t.v*=.82,t.turbo=!1,this.emit(`jam`,{c:t})));return e.item=null,this.emit(`activate`,{c:e,type:t}),e.id||this.message({shield:V(`실드 전개`),repair:V(`긴급 수리`),emp:V(`EMP 방전`)}[t],.79),!0}absorb(e,t,n,r){let i=ff(t,e.shield);return e.shield-=i,e.deflect=.26,e.shield||(e.guard=0),this.emit(`block`,{c:e,source:n,amount:i,impact:r}),t-i}collect(e,t){for(let n of this.pads){let r=n.s+this.track.length*(e.lap-1);if(t>r||e.s<r||uf(e.x-n.x)>2.32||e.ghost||e.dead||e.finish||this.t<0)continue;if(n.type===`weapon`){if(n.taken[e.id]===e.lap)continue;n.taken[e.id]=e.lap;let t=this.crate(e,n);if(t===e.pickupWeapon)continue;e.pickupWeapon=t,(e.id||e.weapon!==_f[e.kit].weapon)&&(e.weapon=t),this.emit(`pickup`,{c:e,type:`weapon`,weapon:t}),e.id||this.message(vf[t].name+(e.weapon===t?V(` 장착`):V(` 획득`)),1.2);continue}if(e.item||n.ready>this.t)continue;n.ready=this.t+1.65;let i=uf(e.x-n.x)<.72;i&&(e.boost=ff(100,e.boost+10)),e.item=n.type,this.emit(`pickup`,{c:e,type:e.item}),e.id||this.message({shield:V(`실드 획득`),repair:V(`긴급 수리 획득`),emp:V(`EMP 획득`)}[e.item]+(i?V(`　·　정중앙 +10 NITRO`):``),1.1)}}hit(e,t,n,r,i=null,a=`contact`){if(e.dead||e.ghost||e.finish)return;if(e.spec)return _d(this,e,t,n,r,i,a);if(e.shield&&(t=this.absorb(e,t,r,i)),!t)return!1;let o=!!i&&e.parts.includes(n);if(o&&(t=Math.round(t*1.33)),a===`flame`&&(e.ignite=1.45,e.incendiary=r),a===`burn`&&(t=ff(t,e.hp)),e.wounds[n]=(e.wounds[n]||0)+t,e.hitSide=n===`left`?1:n===`right`||(r?.x??0)>e.x?-1:1,e.hitForce=W(t/30,.22,1.25),e.hp=pf(0,e.hp-t),e.hp<e.maxHP*.28&&(e.burn=1),i){let n=i.clone().sub(this.pos(e)).dot(this.track.at(e.s).r);uf(n)>.17&&(e.hitSide=-df(n)),e.side+=e.hitSide*ff(5,t*.125)/e.mass}e.hp===0&&(e.side=0),a!==`burn`&&(e.damage=.28),this.emit(`hit`,{c:e,source:r,amount:t,part:n,impact:i,breach:o,kind:a}),e.hp>0&&e.wounds[n]>=30&&!e.parts.includes(n)&&(e.parts.push(n),this.emit(`shed`,{c:e,part:n,source:r}));let s=e.hp/e.maxHP,c=s<=0?6:s<.26?3:s<.53?2:+(s<.81),l=new Set([n,...{rear:[`wing`,`rear`],front:[`hood`,`front`],left:[`front`,`rear`],right:[`front`,`rear`],hood:[`front`,`wing`]}[n]||[],`rear`,`left`,`right`,`front`,`hood`,`wing`]);for(let t of l){if(e.parts.length>=c)break;e.parts.includes(t)||(e.parts.push(t),this.emit(`shed`,{c:e,part:t,source:r}))}e.hp||(e.special&&ti(e),r&&!r.spec&&r.destroyed++,e.invalid=!0,e.dead=2.25,e.wreck={s:e.s,x:e.x,air:e.air,yaw:e.yaw,halfWidth:e.halfWidth,dead:!0,side:0,roll:0,lift:0},e.wreckBoost=0,e.v*=.32,e.side=0,e.turbo=!1,e.thrust=0,e.drift=!1,e.tail=e.tailRate=e.scrub=0,this.emit(`wreck`,{c:e,source:r,kind:a}))}muzzle(e,t){let n=this.track.at(e.s),[r,i]=_f[e.kit].mount,a=r*_f[e.kit].breadth;return this.pos(e,t?i:1.12).addScaledVector(n.f,2.35*lf(e.yaw)-t*a*cf(e.yaw)).addScaledVector(n.r,t*a*lf(e.yaw)+2.35*cf(e.yaw))}socket(e,t){return wr(this,e,t)}fire(e,t,n=!1){if(!n&&e.special?.selected)return ni(this,e,t);if(this.t<0||(n?e.id?e.rocket>0:!e.rockets:e.gun>0||e.hot)||e.dead||e.ghost||e.jam||e.finish)return!1;let r=this.track.at(e.s),i=t.clone().normalize();if(i.dot(r.f)<.42)return!1;let a=n?Sf:vf[e.weapon],o=n?0:e.barrel,s=!e.id&&a.kind===`rail`;if(s&&!e.railCells)return!1;if(n)e.id||e.rockets--,e.rocket||=bf;else{e.barrel*=-1,e.heat=W(e.heat+a.heat/(s?a.capacity:1)),e.heat>=1&&(e.hot=!0);let t=a.kind===`gun`?.0015+e.heat**2*.018:0;i.addScaledVector(r.r,(this.random()-.5)*t).addScaledVector(r.u,(this.random()-.5)*t).normalize(),s?(e.railCells--,e.railTimer||=a.interval,e.gun=e.railCells?a.spacing:pf(a.spacing,e.railTimer)):e.gun=a.interval}return a.kind===`pulse`&&(e.pulseBurst={weapon:a,side:o,age:0,fired:1,aim:i.clone().applyQuaternion(r.q.clone().invert()),disrupted:new Set}),this.launch(e,a,o,i,n,a.kind===`pulse`?e.pulseBurst:null),!0}advancePulse(e,t){let n=e.pulseBurst;if(n){if(e.dead||e.finish||e.ghost||e.jam||e.special?.selected||vf[e.weapon]!==n.weapon)e.pulseBurst=null;else for(n.age+=t;n.age+1e-9>=n.fired*n.weapon.spacing;){let t=n.aim.clone().applyQuaternion(this.track.at(e.s).q);if(n.fired++,this.launch(e,n.weapon,n.side,t,!1,n),n.fired===n.weapon.rounds){e.pulseBurst=null;break}}}}launch(e,t,n,r,i,a){let o=this.muzzle(e,n),s=this.track.at(e.s),c=t.kind===`scatter`?11:t.kind===`twin`?2:1;for(let l=0;l<c;l++){let u=r.clone();if(l&&t.kind===`scatter`){let e=l*2.4+this.random()*.39,t=.128*Math.sqrt(l/c);u.addScaledVector(s.r,lf(e)*t).addScaledVector(s.u,cf(e)*t*.65).normalize()}let d=t.kind===`twin`&&l===1,f={owner:e,p:d?this.muzzle(e,-n):o.clone(),d:u,speed:t.speed+e.v*.79,age:0,rocket:i,side:d?-n:n,s:e.s+2.35,weapon:t,kind:t.kind,travel:0};a&&(f.pulseIndex=a.fired-1,f.disrupted=a.disrupted),this.bullets.push(f),(!l||d)&&this.emit(`shot`,f)}}blast(e,t){if(this.emit(`impact`,e),e.rocket||e.kind===`shell`)for(let n of this.vehicles){if(n===e.owner||n===t||n.dead||n.ghost||n.finish)continue;let r=this.pos(n,.78).distanceTo(e.p);if(r>=4.6)continue;let i=Math.ceil(24*(1-r/4.6));this.hit(n,i,n.x>e.owner.x?`left`:`right`,e.owner,e.p.clone(),`blast`)}}projectiles(e){this.trails=this.trails.filter(t=>(t.age+=e)<t.life);for(let t of this.bullets){t.age+=e,t.target&&ii(this,t,e);let n=t.kind===`laser`||t.kind===`rail`,r=t.p.clone(),i=n?t.weapon.range:Math.min(e*t.speed,(t.weapon.range-t.travel)*(t.kind===`flame`?t.speed/t.weapon.speed:1)),a=Math.ceil(i/1.7);for(let e=0;e<a&&!t.spent;e++)this.sweep(t,i/a);t.travel+=i*(t.kind===`flame`?t.weapon.speed/t.speed:1),(n||t.kind===`gun`||t.kind===`scatter`||t.kind===`twin`||t.kind===`pulse`)&&this.trails.length<200&&this.trails.push({from:r,to:t.p,age:0,socket:t.socket,life:t.special===`prism`?.118:n?.218:t.kind===`scatter`?.058:.074,kind:t.kind,player:!t.owner.id,owner:t.owner,side:t.side}),!t.spent&&t.travel>=t.weapon.range-.001&&(t.spent=!0,t.rocket||t.kind===`shell`)&&this.blast(t)}this.bullets=this.bullets.filter(e=>!e.spent)}sight(e,t=!1){let n=this.player,r=!t&&n.special?.selected,i=t?Sf:r?n.special.weapon:vf[n.weapon];if(r&&n.special.spec.id!==`avenger`)return Tr(this,n)[0]||null;if(n.dead||n.finish||n.ghost||n.jam||this.t<0||e.dot(this.track.at(n.s).f)<.42)return null;let a=t?0:n.barrel,o=this.vehicles.filter(e=>e!==n&&!e.dead&&!e.finish&&!e.ghost&&this.gap(n,e)>0&&this.gap(n,e)<i.range+6);if(!o.length)return null;for(let t of i.kind===`twin`?[a,-a]:[a]){let a={p:r?wr(this,n,0):this.muzzle(n,t),s:n.s+2.35,d:e.clone().normalize(),owner:n,travel:0,kind:i.kind,probe:o,speed:i.speed+n.v*.79},s=i.kind===`flame`?i.speed/a.speed:1;for(let e=0;e<i.range&&!a.spent;e+=1.55*s){a.travel=e;let t=this.sweep(a,Math.min(1.55,(i.range-e)/s));if(t)return t}}return null}sweep(e,t){let n=e.p;e.p=n.clone().addScaledVector(e.d,t);let r=this.track.at(e.s);e.s+=t*e.d.dot(r.f);let i=e.p.clone().sub(this.track.point(e.s)),a=i.dot(r.u);if(a<.02||uf(i.dot(r.r)+r.works*.5)>9.3+r.widthDelta-uf(r.works)*.5&&a<.9)e.probe||this.blast(e),e.spent=!0;else for(let r of e.probe||this.vehicles){if(e.pierced?.has(r)||r===e.owner||r.dead||r.finish||r.ghost)continue;let i=e.probe&&e.kind!==`rail`&&e.kind!==`laser`?e.travel/(e.kind===`flame`?vf[1].speed:e.speed):0,a=r.s+i*r.v,o=a-e.s,s=this.track.length;if(uf(o-Math.round(o/s)*s)>9)continue;let c=this.track.at(a),l=this.track.point(a,r.x+i*r.side,(r.height+.08)/2);if(l.y+=r.air,e.p.distanceToSquared(l)>(r.spec?80:20))continue;let u=e.p.clone().sub(l),d=n.clone().sub(l),f=c.r.clone().multiplyScalar(lf(r.yaw)).addScaledVector(c.f,-cf(r.yaw)),p=c.f.clone().multiplyScalar(lf(r.yaw)).addScaledVector(c.r,cf(r.yaw)),m=0,h=1,g=`rear`,_=e.kind===`flame`?Math.min(.79,e.travel*.054):0;for(let[e,t,n,i]of[[p,r.halfLength??2.28,`rear`,`front`],[f,r.halfWidth+_,`left`,`right`],[c.u,(r.height-.08)/2+_*.55,`rear`,`hood`]]){let r=d.dot(e),a=u.dot(e)-r;if(uf(a)<1e-8){uf(r)>t&&(h=-1);continue}let o=(-t-r)/a,s=(t-r)/a;ff(o,s)>m&&(m=ff(o,s),g=a>0?n:i),h=ff(h,pf(o,s))}if(m<=h){if(e.probe)return r;e.p.lerp(n,1-m),e.spent=!0;let i=r.shield>0;this.hit(r,e.owner.id&&e.kind===`gun`&&!e.special?4:e.weapon.power,g,e.owner,e.p.clone(),e.kind),!i&&e.kind===`pulse`&&!e.disrupted?.has(r)&&(e.disrupted?.add(r),r.jam=Math.max(r.jam,.74),r.v*=.943,this.emit(`jam`,{c:r})),e.kind===`rail`&&!i&&((e.pierced??=new Set).add(r),e.pierced.size<3&&(e.spent=!1,e.p=n.clone().addScaledVector(e.d,t))),(e.rocket||e.kind===`shell`)&&this.blast(e,r),i||(r.v*=e.rocket?.916:e.kind===`laser`?.966:.998);break}}}rivalAttack(e,t,n,r){let i=this.difficulty,a=i>=2,o=1-i*.17;if(!(e.special&&Sr(this,e,t,n,r))&&t&&n<67&&!e.gun&&n>5&&uf(t.x-e.x)<3.8){if(a&&(e.hot||e.jam||e.ghost||n>vf[e.weapon].range+1.7))return;let r=a&&this.t>16&&n>11&&n<37&&!e.rocket&&!t.shield&&!e.burst&&this.random()<(i===3?.45:.29),s=r?Sf:vf[e.weapon],c=a?(n-2.35)/pf(42,s.speed+.79*e.v-t.v):n/(188+e.v*.7-t.v),l=this.track.point(t.s+t.v*c,t.x+t.side*c+(this.random()-.5)*(.8+n*.076)*o,(a?t.height*.54+t.air:.74)+(this.random()-.5)*.82*o);e.burst||=3+Math.floor(this.random()*4),(a?r:this.t>16&&n<33&&n>9&&!e.rocket&&this.random()<.026)?(this.fire(e,l.sub(this.muzzle(e,0)),!0)||!a)&&(e.rocket=13):this.fire(e,l.sub(this.muzzle(e,e.barrel))),--e.burst||(e.gun=(3.25+this.random()*4.9)*(1-i*.12))}}brain(e,t){let n=this.difficulty,r=n>=2,i=100,a=this.track.at(e.s),o=null,s=100;for(let t of this.cars){if(t===e||t.dead||t.ghost||t.finish)continue;let n=this.gap(e,t);r&&n<0&&-n<i&&uf(t.x-e.x)<5&&(i=-n),n>2&&n<s&&uf(t.x-e.x)<4.5&&(s=n,o=t)}if(e.item&&(e.item===`repair`&&e.hp<e.maxHP*.72||e.item===`shield`&&(e.damage||e.hp<e.maxHP*.61)||e.item===`emp`&&(s<18||i<16)||r&&e.item===`shield`&&i<24&&this.t>4||r&&e.item===`repair`&&(e.burn||e.ignite||e.maxHP-e.hp>=42))&&this.tryItem(e),r||(e.decision-=t),!r&&e.decision<=0){e.decision=(.55+this.random()*.62)*(1-n*.15);let t=W(this.track.at(e.s+35).k*310,-4.8,4.8)+cf(e.id*4+e.s*.011)*(2.7-n*.34);o&&s<21+n*2&&(t=o.x+(o.x>0?-1:1)*(2.5+this.random()*1.7));let r=!e.item&&this.pads.find(t=>t.type!==`weapon`&&t.ready<=this.t&&sf(t.s-e.s,this.track.length)<51&&uf(t.x-e.x)<5);e.lane=r&&s>14?r.x:W(t,-6.6,6.6)}if(this.rivalAttack(e,o,s,t),r)return tf(this,e,a,_f[e.kit],o,s,t);let c=pf(uf(a.k),uf(this.track.at(e.s+24).k),uf(this.track.at(e.s+50).k)*.85),l=W((ff(this.goal,this.player.s)-e.s)/98,-1,1),u=e.skill+.065+l*.11+n*(.027-.02*l),d=this.corner(e),f=ff(d&&d.distance<145?Math.sqrt(d.speed**2+pf(0,d.distance-18)*46):e.top,ff(e.top,Math.sqrt((a.dirt?32:45)*a.traction/pf(c,1e-4)))*(a.dirt?.91:1))*u,p=this.track.at(e.s+28),m=W((W(yd(this,e,e.lane),-6.6-p.widthDelta-ff(0,p.works),6.6+p.widthDelta-pf(0,p.works))-e.x)*.21-e.side*.04+a.k*e.v*e.v/(49*e.grip*(a.dirt?.78:1)),-1,1);return{chase:l,gas:e.v<f+1,brake:e.v>f+4,steer:m,boost:c<.007&&!d?.brake&&this.t>3+e.id*.65&&e.boost>(e.turbo?5:l>.2?30:68-n*11)&&(!a.dirt||l>.45)}}coast(e,t){let n=this.track,r=n.at(e.s),i=e.runout+=t;e.turbo=e.drift=e.draft=!1,e.thrust*=Math.exp(-t*5),e.damage=pf(0,e.damage-t),e.tail*=Math.exp(-t*4.8),e.scrub*=Math.exp(-t*6),e.ignite=pf(0,e.ignite-t),e.guard=pf(0,e.guard-t),e.guard||(e.shield=0);let a=pf(uf(r.k),uf(n.at(e.s+pf(10,e.v*.82)).k)),o=ff(36,Math.sqrt(28/pf(.001,a))),s=W((i-.26)/.94);e.braking=s>.28&&e.v>o+5,e.v+=t*W((o-e.v)*.85,-(1.8+13*s),6),e.throttle+=((e.v<o?.46:.09)-e.throttle)*ff(1,t*5);let c=W(e.finishLane,-4.45,4.45);e.side+=t*(8*(c-e.x)-5.6*e.side);let l=8+r.widthDelta-e.halfWidth+.98;e.x=W(e.x+e.side*t,-l,l),e.yaw+=(Math.atan2(e.side,pf(e.v,12))+e.tail-e.yaw)*ff(1,t*9),e.steer+=(W(r.k*27+e.side*.053,-1,1)-e.steer)*ff(1,t*6),e.s+=t*e.v*lf(e.yaw*.8)/W(1-r.k*e.x,.8,1.2)}advance(e,t,n){if(e.pulseBurst&&this.advancePulse(e,t),e.finish){e.runout<10&&!this.settling&&this.coast(e,t);return}let r=this.track,i=r.at(e.s);if(e.damage=pf(0,e.damage-t),e.special&&ri(this,e,t),e.dead){if(e.dead=pf(0,e.dead-t),e.v*=Math.exp(-t*2),e.dead&&e.wreck){let n=e.wreck,r=W((2.25-e.dead)/1.18),i=uf(cf(r*Math.PI*1.95))*(1-r)*2.32;n.x+=e.hitSide*1.5*(r-n.roll)+t*n.side,n.side*=Math.exp(-t*4.5),n.roll=r,n.yaw=e.yaw-r*2.63*e.hitSide,n.lift=r*e.height+i,n.air=e.air+i}e.dead||(e.wreck=null,e.respawns++,e.heat=0,e.railCells=yf.capacity,e.railTimer=0,e.hot=!1,e.hp=e.maxHP,e.brakePressure=e.throttle=0,e.rev=.115,e.gear=1,e.parts=[],e.wounds={},e.incendiary=null,e.ignite=e.smolder=0,e.surge=e.burn=e.jam=e.kick=e.slide=e.charge=e.shield=e.guard=0,e.item=`shield`,e.pickupWeapon=null,e.weapon=_f[e.kit].weapon,e.ghost=2.7,e.gun=1,e.v=24,e.flight&&(e.s=e.flight.lip-54,e.air=0,e.flight=null,e.v=36),e.x=W(e.x,-5,5),e.tail=e.tailRate=e.scrub=e.yaw=e.side=e.steer=0,this.placeRecovery(e),this.emit(`respawn`,{c:e}));return}if(e.ignite>0){if(e.ignite=pf(0,e.ignite-t),e.smolder+=t,e.smolder>=.31&&(e.smolder-=.31,this.hit(e,2,`hood`,e.incendiary,null,`burn`),e.dead))return;e.ignite||(e.smolder=0)}for(let n of[`guard`,`deflect`,`jam`,`kick`,`shift`,`surge`,`wreckBoost`])e[n]=pf(0,e[n]-t);if(e.guard||(e.shield=0),e.ghost=pf(0,e.ghost-t),e.gun=e.gun<=t+1e-9?0:e.gun-t,e.cooldown=pf(0,e.cooldown-t),xf(e,t),e.railTimer)for(e.railTimer-=t;e.railTimer<=1e-9;){if(++e.railCells>=yf.capacity){e.railTimer=0;break}e.railTimer+=yf.interval}e.heat=pf(0,e.heat-t*(e.hot?.48:.27)),e.heat<.14&&(e.hot=!1);let a=e.id?this.brain(e,t):n;if(e.flight&&ei(e,t),rr(this,e,t,a))return;let o=a.steer??+!!a.right-!!a.left,s=i.dirt,c=e.grip*i.traction*(s?_f[e.kit].dirt:1)*(e.off?.76:1),l=W(o,-1,1),u=l*e.steer<0,d=uf(l)<.02,f=W(uf(i.k)*e.v*e.v/50),p=_f[e.kit].steer*(1.1+.19*f);a.touch&&(p*=1.46),d?p=a.touch?40:25:u&&(p=a.touch?46:29),p*=e.steeringResponse??1,e.steer+=(l-e.steer)*-Math.expm1(-t*p),e.throttle+=(+!(!a.gas||a.brake)-e.throttle)*-Math.expm1(-t*15),e.brakePressure+=(+!!a.brake-e.brakePressure)*-Math.expm1(-t*26);let m=rf(e,t);m&&this.emit(`shift`,{c:e,up:m>0});let h=e.drift;e.braking=!!a.brake,e.drift=!!a.drift&&e.v>(h?19:23)&&!e.off&&(uf(e.steer)>.32||h&&uf(e.tail)>.105),e.drift?e.charge=ff(1,e.charge+t*(e.kit===0?1.34:1)*W(uf(e.tail)*4.6)):(h&&!a.drift&&e.charge>.52&&!e.jam&&!e.off&&e.v>21&&(e.kick=.42+e.charge*.53,e.boost=ff(100,e.boost+9),this.emit(`kick`,{c:e})),e.charge=0);let g=this.cars.some(t=>t!==e&&!t.dead&&!t.finish&&uf(e.x-t.x)<1.9&&this.gap(e,t)>4&&this.gap(e,t)<25);e.draft=g;let _=e.kick>0||e.wreckBoost>0,v=!e.jam&&(_||!!a.boost&&(!e.id||this.difficulty>=2||e.boost>0))&&(e.v>9||e.wreckBoost>0)&&!e.braking;v&&!e.turbo&&this.emit(`boost`,{c:e}),e.turbo=v,e.boost=W(e.boost+t*(v?_?0:-32:e.drift?14:g?11:2.2),0,100);let y=v?_?1:.66+.34*W(e.boost/15):0;e.thrust+=(y-e.thrust)*ff(1,t*(v?14:9));let b=1+Math.max(0,a.chase||0)*.065,x=e.surge>0&&a.boost,S=b*e.top*(s?_f[e.kit].pace:1)+(g?4.5:0)+(v?(x?23:19)*e.thrust*(e.boostScale||1):0),C=e.braking?-34*c*(.82+.18*e.brakePressure):v?_?31:(x?27:22)*y*(e.boostScale||1):a.gas?e.accel*af(e)*b*b*(1-.62*(e.v/S)**2):-(3.6+2.8*Math.min(1,(e.v/e.top)**2))*(1-.34*e.throttle);e.v=W(e.v+t*(C-8*i.f.y-uf(e.steer)*1.4-(e.drift?2:0)-pf(0,e.v-S)*2),0,pf(S,e.v-7*t)),ei(e,t);let w=i.k*e.v*e.v,T=50*c*ff(1,e.v/14)*(e.drift?1.075:1),E=e.steer*T,D=W((uf(w)-T)/pf(12,T*.76),0,1),O=(e.braking||!a.gas)&&!e.drift&&uf(w)<T*.92;e.slide=pf(e.slide-t*(O?1.18:.76),D);let k=E*(1-.39*e.slide)-W(w,-148,148),A=l*e.side<-.4,j=(e.drift?2.68:d?4.98:A?4.46:3.5)*(1-.64*e.slide);e.side=W(e.side+t*(k-j*e.side),-27,27),e.slide>.1&&(e.v*=Math.exp(-t*e.slide*(a.drift&&e.drift?.94:1.88))),e.x+=t*e.side;let M=Math.max(0,df(e.x)*i.works)-i.widthDelta+(e.halfWidth-1.06);e.off=uf(e.x)>7.45-M,e.off&&(e.v*=Math.exp(-t*(e.kit===1?.32:.64)),e.invalid=!0,e.charge=0),e.drift&&uf(w)>T*.65&&(e.v=pf(0,e.v-t*6));let N=_f[e.kit].angle,P=e.drift?e.steer*N*W(e.v/32):0,F=e.drift?10:12;e.tailRate+=(F*F*(P-e.tail)-1.65*F*e.tailRate)*t,e.tail+=t*e.tailRate,td(e,_f[e.kit],T,t);let I=W((e.v-12)/24),ee=W((uf(e.tail)-.048)*2.93),te=W((e.slide-.23)*.82)*W(uf(e.side)/9);if(e.scrub+=(I*pf(ee,te)-e.scrub)*ff(1,t*11),uf(e.x)>8.16-M){let n=uf(e.side);e.side=-df(e.x)*pf(4.8,n*.49),e.x=df(e.x)*(7.98-M),e.invalid=!0,!e.cooldown&&e.v>5&&(e.cooldown=.65,e.v*=W(.84-n*.009,.57,.84),e.wallHits++,e.kick=0,this.hit(e,Math.round(3+n*.58),e.x>0?`right`:`left`,null)),e.v*=Math.exp(-t*.67)}if(e.dead)return;let L=e.s,ne=Math.atan2(e.side,pf(16,e.v));if(e.s+=t*e.v*lf(ne)/W(1-i.k*e.x,.8,1.2),er(this,e,L),e.flight||this.collect(e,L),!e.id){let t=this.corner(e);if(t){let n=t.s+(e.lap-1)*r.length;L<n-58&&e.s>=n-58&&(e.invalid=e.off),L<n&&e.s>=n&&(e.apex=uf(e.x)<5.6&&(!a.touch||a.turnIntent===t.dir)&&uf(e.steer)>.16&&e.steer*t.dir>0&&e.v>t.speed*.57&&e.v<t.speed*1.19),L<n+21&&e.s>=n+21&&e.apex&&!e.invalid&&(e.clean++,e.kick=pf(e.kick,.91),e.boost=ff(100,e.boost+17),this.message(`CLEAN CORNER　+17 NITRO`,1.25),this.emit(`clean`,{c:e}))}}if(e.s>=e.lap*r.length){let n=this.t-t*(e.s-e.lap*r.length)/pf(.001,e.s-L);e.splits.push(n-e.split),e.split=n,e.lap>=this.laps?(e.special&&ti(e),e.finish=n,e.finishLane=e.x,e.runout=0,this.results.push(e),this.emit(`finish`,{c:e})):(e.lap++,e.id||(this.message(`LAP `+e.lap+`  /  `+this.laps+`    `+Tf(e.splits.at(-1)),2),this.emit(`lap`,{c:e})))}}pursuit(e){let t=this.player,n=e=>!e.dead&&!e.finish&&!e.ghost&&!e.off&&e.v>20;if(!n(t)||t.jam||this.touched){this.tow=null;return}if(!this.tow){let e=25;for(let r of this.cars){let i=r.s-t.s;r.id&&n(r)&&this.passedLap[r.id]!==t.lap&&i>5&&i<e&&uf(r.x-t.x)<1.9&&(this.tow={car:r,time:0,ready:!1,remaining:2.5},e=i)}}if(!this.tow)return;let r=this.tow,i=r.car,a=i.s-t.s,o=i.x-t.x;if(!n(i)||a>27||uf(o)>6.4)this.tow=null;else if(r.ready)r.remaining-=e,r.remaining<=0?this.tow=null:a>-5||(this.tow=null,this.passedLap[i.id]=t.lap,t.passes++,t.boost=ff(100,t.boost+25),t.surge=3,this.message(V(`클린 추월　+25 NITRO`),1.19),this.emit(`overtake`,{c:t,rival:i,side:df(o)}));else{if(a<4||a>=25||uf(o)>=1.9){this.tow=null;return}r.time+=e,r.ready=r.time>=.4}}placeRecovery(e){let t=this.track.at(e.s),n=8.9+t.widthDelta-e.halfWidth,r=e.x,i={...e,halfWidth:e.halfWidth+.22,halfLength:2.7};for(let a=0;a<=60;a++){let o=r+(a%2?1:-1)*Math.ceil(a/2)*.5;if(!(o<-n-ff(0,t.works)||o>n-pf(0,t.works))&&!this.vehicles.some(t=>{if(t===e||t.finish||t.flight?.miss||t.spec&&t.ghost)return!1;let n=t.wreck||t;return uf(n.air-e.air)<1.46&&Cu(i,n,n.x-o,this.gap(e,n))})){e.x=o;return}}}bump(e,t){if(e.finish||t.finish||e.flight?.miss||t.flight?.miss)return;if(e.dead||t.dead){let n=e.dead?t:e,r=(e.dead?e:t).wreck;if(!r||n.dead||uf(n.air-r.air)>1.46)return;let i=r.x-n.x,a=Cu(n,r,i,this.gap(n,r));if(!a)return;wu(this.track,n,r,a),uf(r.side)<5&&(r.side=8*(uf(r.x)>5?-df(r.x):df(i)||1)),n.id||(this.touched=!0);return}if(uf(e.air-t.air)>1.46)return;let n=this.gap(e,t),r=t.x-e.x,i=Cu(e,t,r,n);if(!i)return;e.id&&t.id||(this.touched=!0);let{lateral:a,dir:o,closing:s}=Eu(e,t,r,n,i);if(e.ghost||t.ghost)return;let c=e.id*8+t.id;if(s<1.9||this.t<(this.contacts.get(c)||0))return;this.contacts.set(c,this.t+.55);let l=W(Math.round(s*1.09),3,37),u=a?o>0?`right`:`left`:o>0?`front`:`rear`,d=a?o>0?`left`:`right`:o>0?`rear`:`front`;this.hit(e,Math.round(l*Math.sqrt(t.mass/e.mass)*(e.turbo?.48:1)),u,t),this.hit(t,Math.round(l*Math.sqrt(e.mass/t.mass)*(t.turbo?.48:1)),d,e)}settle(e=180){this.settling||(this.settling=!0,this.emit=()=>{},this.timeout=this.t+450);for(let t=0;t<e&&this.results.length<this.cars.length&&this.t<this.timeout;t++)this.step(1/60);return this.results.length===this.cars.length||this.t>=this.timeout}cleanSequence(e,t){let n=this.player;if(n.dead||n.off||n.ghost||this.touched||t||n.finish)this.chain=this.chainUntil=0;else if(this.t>=this.chainUntil&&(this.chain=0),e&&(this.chain+=e,this.chainUntil=this.t+8,this.bestChain=pf(this.bestChain,this.chain),this.chain>1)){let t=8*ff(e,this.chain-1);n.boost=ff(100,n.boost+t),this.message(`CLEAN ×`+this.chain+`　+`+t+` NITRO`,1.35)}}step(e,t={}){let n=this.t;if(this.t+=e,n<0&&Math.floor(n)!==Math.floor(this.t)&&this.emit(`count`,pf(0,Math.ceil(-this.t))),this.t<0)return;this.toast=pf(0,this.toast-e),this.touched=!1;let r=this.player,i=r.clean+r.passes,a=r.wallHits;for(let n of this.cars)this.advance(n,e,t);bd(this,e);for(let e=0;e<8;e++)for(let t=e+1;t<8;t++)this.bump(this.cars[e],this.cars[t]);this.projectiles(e),this.pursuit(e),this.cleanSequence(r.clean+r.passes-i,r.wallHits!==a),this.results.sort((e,t)=>e.finish-t.finish)}},{sin:rp,cos:ip,abs:ap}=Math,G=e=>ap(rp(e*31.223+4.72)*47813.7)%1,op=[[[222,326]],[[1e3,1152]],[[110,246]],[[1320,1454]],[],[[162,328],[684,872],[1240,1412],[2016,2172]]];function sp(e,t,n,r,i=!1){let a=t.id===3,o=t.id===5,c={value:0};if(a||o){c.coastline={value:null},c.traceWater={value:!1};let t=i&&o,l=a?1:t?96:64,u=new B(new dt(2200,2200,l,l),new s({uniforms:{t:c,ripple:{value:U.gravel.normalMap},coastline:c.coastline,traceWater:c.traceWater,polar:{value:+!!a},sunDir:{value:n},panorama:{value:r},useSky:{value:!!r}},vertexShader:t?sl:`varying vec3 pos;uniform float polar,t;
        void main(){pos=(modelMatrix*vec4(position,1.)).xyz;
        pos.y+=(1.-polar)*(.28*sin(dot(pos.xz,vec2(.063,.041))-t)+.14*sin(dot(pos.xz,vec2(.086,-.07))-t*.74));
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`${t?`varying vec2 surfaceSlope;varying float waveTop;`:``}
        varying vec3 pos;uniform float t,polar;uniform sampler2D ripple;
      uniform sampler2D panorama,coastline; uniform bool useSky,traceWater;uniform vec3 sunDir;
      void main(){
        vec2 q=pos.xz;
        vec3 eye=normalize(cameraPosition-pos);
        vec2 n=texture2D(ripple,q*vec2(.037,.12)+t*.013).rg+texture2D(ripple,q*vec2(.08,.023)-t*.008).gr-1.;
        float swell=sin(.186*q.x+.072*q.y-t*1.29+1.2*sin(q.y*.12+t*.43));
        float wave=sin(.59*q.x+.37*q.y+t*1.73+1.46*swell+4.*n.x);
        float chop=cos(.39*q.x-1.25*q.y-t*2.04+3.7*n.y+wave);
        float dist=length(pos-cameraPosition);
        float detail=1.-smoothstep(62.,287.,dist);
        // Cross-wind ripples break up reflection bands. Attenuate their
        // normals gradually as the underlying texels become subpixel.
        vec2 capillary=texture2D(ripple,q*vec2(.27,.43)+n*.13+vec2(.063,-.029)*t).rg-.5;
        n+=capillary*(1.-smoothstep(32.,135.,dist))*.53;
        vec3 normal=normalize(vec3((n.x*.32+.049*wave)*detail+.024*swell,1.,(n.y*.27+.045*chop)*detail+.026*swell));
        normal=normalize(mix(normal,vec3(n.x*.095,1.,n.y*.085),polar));
        ${t?cl:``}
        vec3 ray=reflect(-eye,normal);
        float cosine=max(0.,dot(ray,sunDir));
        float glint=.17*pow(cosine,58.)+(1.42*detail+.28)*pow(cosine,145.+525.*detail);
        float far=smoothstep(32.,296.,dist);
        // The filtered height field locates reefs and the foot of the cliffs
        // independently of the viewer. Keep the deep channel under bridges.
        vec2 coastUV=(q-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
        float bed=textureLod(coastline,coastUV+n*.001,1.).r*191.25-48.;
        float shallows=smoothstep(-32.,-4.,bed)*(1.-smoothstep(.4,4.,bed));
        float reef=textureLod(coastline,coastUV,4.).r*191.25-48.;
        float lagoon=textureSize(coastline,0).x>1 ?
          max(shallows,.62*smoothstep(-46.,-9.,reef)) : .68*(1.-far);
        vec3 color=mix(vec3(.003,.057,.107),vec3(.009,.46,.329),lagoon*lagoon);
        color=mix(color,vec3(.008,.17,.28),far*.51);
        color=mix(color,vec3(.023,.16,.26),polar);
        float caustic=texture2D(ripple,q*.008+n*.023+t*.002).r;
        color*=.65+.63*caustic+.41*n.y+.089*wave+.086*chop;
        float foam=smoothstep(1.97,2.41,wave+.73*chop+swell*.63+n.x*1.81);
        float wash=smoothstep(-6.,-2.6,bed+.64*wave)*(1.-smoothstep(-1.8,.8,bed));
        foam=max(foam,wash*smoothstep(.21,.8,caustic+.3*chop+.21*wave));
        // Narrow breaking fronts follow the edge of the reef, rather than
        // the camera. Wind tears the retreating foam into smaller streaks.
        float breaker=1.-smoothstep(.09,.44,abs(sin(bed*.84-.97*t+1.7*caustic+.8*wave)));
        float shelf=smoothstep(-9.,-3.,bed)*(1.-smoothstep(-2.1,1.4,bed));
        float lace=smoothstep(-.19,.56,n.y+caustic*.53+.38*chop);
        foam=max(foam,shelf*breaker*(.31+.69*lace)*(1.-polar));
        float bubbles=smoothstep(-.22,.29,capillary.r+.56*capillary.g+.19*wave);
        foam*=.42+.58*bubbles;
        color*=mix(vec3(1.),vec3(.45,.84,.91),.69*shelf*(1.-polar));
        // Wind drives broken crests across the channel. Attenuate
        // unresolved wave fronts before they shimmer in the distance.
        float phase=.34*q.x+.24*q.y-1.5*t+.66*swell+.56*caustic;
        float front=1.-smoothstep(.018,.095,abs(fract(phase*.15915)-.5));
        float spray=front*smoothstep(.43,.91,caustic+.36*wave+.17*chop);
        foam=max(foam,spray*(1.-polar)*(1.-smoothstep(.27,1.9,fwidth(phase))));
        ${t?ll:``}
        vec3 sky=vec3(.53,.79,.91);
        if(useSky){
          vec2 uv=vec2((atan(ray.x,-ray.z)-atan(sunDir.x,-sunDir.z))*.15915494+mix(.596,.639,polar),
           clamp(.228+.035*polar+asin(max(0.,ray.y))*.63662,.002,.998));
          sky=mix(sky,textureLod(panorama,uv,2.+2.*far).rgb,.72);
        }
        // At grazing angles the opposite shore hides the reflected sky.
        // Reuse the real height field with larger footprints downrange.
        float shore=0.;
        if(polar<.5 && dist<310. && textureSize(coastline,0).x>1){
          float span=6.;
          for(int i=0;i<6;i++){
            vec2 tap=coastUV+ray.xz*vec2(1.,-1.)*span/1024.;
            if(max(abs(tap.x-.5),abs(tap.y-.5))>.49) break;
            float h=textureLod(coastline,tap,1.25+float(i)*.49).r*191.25-48.;
            float cliff=h-pos.y-max(ray.y,0.)*span;
            shore=max(shore,smoothstep(.2,2.+span*.077,cliff)*(1.-span*.004));
            span*=1.93;
          }
          shore*=1.-smoothstep(170.,310.,dist);
        }
        sky=mix(sky,vec3(.026,.072,.066)*(.84+.46*caustic),shore);
        glint*=1.-shore;
        float fresnel=.022+.978*pow(1.-clamp(dot(normal,eye),0.,1.),5.);
        color=mix(color,sky,(.72-.05*polar)*fresnel+.067*far);
        color=mix(color,vec3(.8,.91,.98),foam*(1.-far)*.82);
        color+=vec3(1.,.93,.76)*glint*3.;
        color=mix(color,vec3(.32,.58,.71),smoothstep(235.,805.,dist));
        gl_FragColor=vec4(color,1.);
        // The HDR frame has signed coverage. Reserve the negative range
        // for ocean slopes, leaving positive wet-road coverage unchanged.
        ${!H&&o?`
          if(traceWater){
            vec2 tilt=clamp(floor(normal.xz*78.+16.),vec2(0.),vec2(31.));
            gl_FragColor.a=-(1.+tilt.x+32.*tilt.y)/1024.;
          }`:``}
        #include <colorspace_fragment>
      }`}));t&&(u.frustumCulled=!1),u.onBeforeRender=e=>{let t=e.getRenderTarget();c.traceWater.value=t?.texture.type===1016&&!t.isWebGLCubeRenderTarget},u.rotation.x=-Math.PI/2,u.renderOrder=5,u.position.set(270,a?-8:-3,-120),u.layers.enable(2),e.add(u)}if(i&&(a||t.id===2))return ul(e,t,c);if(t.id===2){let n=new tt,r=[],i=[];for(let e=0;e<3650;e++){let t=52*G(3*e),n=52*G(3*e+1),a=52*G(3*e+2);r.push(t,n,a,t,n,a),i.push(0,.064+.16*G(e+17))}n.setAttribute(`position`,new b(r,3)),n.setAttribute(`streak`,new b(i,1));let a=new ie(n,new s({uniforms:{time:{value:c.value},velocity:{value:new L},roof:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
        uniform float time,roof;uniform vec3 velocity;attribute float streak;varying float a;
        void main(){
          vec3 fall=vec3(3.1,-14.2,1.6);
          vec3 p=mod(position+fall*time-cameraPosition+26.,52.)-26.;
          float range=length(p);
          a=(1.-roof)*smoothstep(1.8,5.,range)*(1.-smoothstep(13.,25.,range))*(streak>0.?.037:.215);
          vec3 head=cameraPosition+p+streak*(fall-velocity)/14.2;
          gl_Position=projectionMatrix*viewMatrix*vec4(head,1.);
        }`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.64,.77,.91,a);}`}));a.frustumCulled=!1,a.userData.skipProbe=!0,e.add(a);let o=a.material.uniforms;return o.time=c,c.updateWeather=e=>{o.velocity.value.copy(t.at(e.s).f).multiplyScalar(e.v);let n=(e.s%t.length+t.length)%t.length,r=n%610;o.roof.value=n>=610&&n<2440?z.smoothstep(r,0,7)*(1-z.smoothstep(r,65,72)):0},c}let[l,u,f,p,m,h,g,_]=[[1030,1,.76,.48,2.4,-.27,16,.46],[780,1,.64,.34,1.8,.74,19,.57],null,[3700,.95,1,1,2,-3.1,17,.78],[1350,1,.91,.54,.97,-.63,22,.76],[710,.82,.96,1,3.2,.41,15,.44]][t.id];{let t=new tt,n=Float32Array.from({length:l*3},(e,t)=>G(t)*54-27);t.setAttribute(`position`,new ce(n,3));let r=new d(t,new s({transparent:!0,depthWrite:!1,uniforms:{t:c,wind:{value:new re(m,h)},size:{value:g},tint:{value:new ae(u,f,p,_)}},vertexShader:`uniform float t,size;uniform vec2 wind;varying float alpha;
      void main(){vec3 p=position+vec3(wind*t,.45*sin(.91*t+position.x));
        vec3 d=mod(p-cameraPosition+27.,54.)-27.;
        vec4 v=viewMatrix*vec4(cameraPosition+d,1.);
        alpha=smoothstep(1.2,4.,-v.z)*(1.-smoothstep(17.,26.,length(d)));
        gl_PointSize=clamp(size/max(1.,-v.z),1.,size*.24);
        gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec4 tint; varying float alpha;void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(tint.rgb,tint.a*alpha*(1.-smoothstep(.14,.5,length(d))));}`}));r.frustumCulled=!1,r.userData.skipProbe=!0,e.add(r)}return c}function cp(e,t,n,r,i,a){let o=(r,i,a)=>n(e+t*a,r,i),s=(e,t,n)=>{let r=e*Math.PI/27;return o((10.18+t)*ip(r),2.74+(4.38+t)*rp(r),n)};function c(e,t,n,a,o,c,l){r(i,s(e,n,o),s(t,n,o),s(t,a,c),s(e,a,c),void 0,l)}for(let t=0;t<27;t++){let n=t===13,i=n?5.37:5.14+.048*G(t+e),o=n?0xb4aba0:[7828843,6907484,7828327,8749428][t%4],l=t+.018,u=t+1-.018;c(t,t+1,0,1.95,4.94,4.94,3157545),c(t,t+1,0,0,.2,4.94,4276540),c(l,u,0,.102,4.94,i,o),c(l,u,.102,1.43,i,i,o),c(l,u,1.43,1.54,i,4.94,6119768),c(t,t+1,1.54,1.54,4.89,5.26,3157030),c(t,t+1,1.54,1.83,5.26,5.26,5724242),c(t,t+1,1.83,1.83,5.26,.15,5330758),t%4==1&&(c(t+.11,t+.89,-.086,-.086,3.54,4.51,1449248),r(a,s(t+.18,-.1,3.67),s(t+.82,-.1,3.67),s(t+.82,-.1,4.41),s(t+.18,-.1,4.41),void 0,0xffd698))}for(let e of[-1,1]){let t=(t,n,r)=>o(t*e,n,r);for(let[e,n,a,o]of[[-.42,.46,5.39,4737603],[.46,2.42,5.17,7960170],[2.42,2.76,5.37,5526350]])r(i,t(10.18,e,a),t(12.05,e,a),t(12.05,n,a),t(10.18,n,a),void 0,o),r(i,t(10.18,e,.2),t(10.18,e,a),t(10.18,n,a),t(10.18,n,.2),void 0,o),r(i,t(12.05,e,a),t(15,e,7.09),t(15,n,7.09),t(12.05,n,a),void 0,o),r(i,t(10.18,n,.2),t(10.18,n,a),t(12.05,n,a),t(12.05,n,.2),void 0,o);for(let e=0;e<8;e++){let n=.51+e*.197;r(i,t(10.26,n,5.2),t(10.87,n+.27,5.2),t(10.87,n+.467,5.2),t(10.26,n+.197,5.2),void 0,e%2?0xfab52e:1514266)}}}function lp(e,t,n,r,i,a,o,s){let c=of.find(([t,n])=>e>=t&&e<n);if(!c)return;let[l,u]=c;function d(e,n,r=0,i=0){let a=n*Math.PI/36,o=rp(e*.21+2.3*a)+.52*ip(e*.43-5*a)+.37*rp(7*a+e*.16),s=.32*rp(11*a+e*.47)+.14*rp(17*a-e*1.1),c=12.75+.79*o+s+r;return t(e+i,c*ip(a),-.34+c*rp(a)*(.787+.052*rp(.113*e))+.29*rp(3*a+.36*e))}let f=[e,e+1].map(e=>Array.from({length:37},(t,n)=>d(e,n)));for(let t=0;t<36;t++)n(r,f[0][t],f[1][t],f[1][t+1],f[0][t+1],[e/5,t/5,(e+1)/5,(t+1)/5]);if(G(e*5+12)<.103&&e>l+2&&e<u-3){let i=10+G(e)*16;for(let a=0;a<2+G(e+82)*6;a++){let o=e+a*.58,s=i+3.2*(G(e+a+83)-.5),c=d(o,s),l=t(o,0,0).sub(c),u=Math.min(l.length()*.225,.61+G(e+a*13)*1.59);l.normalize();let f=.26+u*.24,p;for(let t=0;t<5;t++){let i=f*[1.65,1.14,.81,.44,.108][t],d=Array.from({length:10},(n,r)=>{let o=r%9*2*Math.PI/9,s=i*(.83+.31*G(e+r%9*71+a));return c.clone().addScaledVector(l,u*t*.25-.32).add(new L(s*rp(o),0,s*ip(o)))});if(p)for(let e=0;e<9;e++)n(r,p[e],p[e+1],d[e+1],d[e],[o/5+e/14,s/5+(t-1)/11,o/5+(e+1)/14,s/5+t/11]);p=d}}}if(e===l||e===u-1){let a=e===l?l:u,c=e===l?-1:1;cp(a,c,t,n,s,i);for(let e of[-1,1]){for(let t=0;t<4;t++){let n=a+e*93+t*17;o.add(`crag`,a+c*(.75+G(n)*1.4),e*(13.8+G(n+8)*2.3),-2.1+t*3.71,-e*1.56+.14*(G(n+4)-.5),1.14+G(n+51)*.53,1.36+G(n+98)*.74,1.14),o.add(`granite`,a+c*(2+G(n+2)*4.6),e*(11.92+G(n+11)*1.68),-.59,G(n)*6.28,1.31,1.04+G(n+23)*1.27,1.07)}o.add(`bluff`,a+c*.86,e*10.13,8.66+G(a*e)*.99,e*.14,.88,1.49,1.28)}for(let e=-2;e<=2;e++){let t=a+e*71;o.add(`crag`,a+c*(1.08+G(t)*1.13),e*4.47,8.17+.96*G(t+97),G(t+76)*.47,1.16,1.37+G(t+38)*.72,1.12),o.add(`crag`,a-c*1.45,e*5.83,13.6+G(t+44)*1.35,G(t+11)*.46,1.93,1.91+G(t+29)*.98,2.12)}let p=f[e===l?0:1];for(let e=1;e<=9;e++){let t=e/9,i=Array.from({length:37},(e,n)=>{let r=rp(n*.52+a)+.47*ip(n*1.21),i=(9.5+r*1.27)*t;return d(a,n,i,c*((3.3+.52*r)*rp(t*Math.PI)-2.1*t*t))});for(let t=0;t<36;t++)n(r,p[t],i[t],i[t+1],p[t+1],[(a+c*(e-1))/5,t/5,(a+c*e)/5,(t+1)/5]);p=i}}for(let r of[-1,1]){let o=r*8.87;e%9==0&&(a(e,o,.02,.11,1.41,.14,3354152),n(i,t(e-.09,o-.12,1.15),t(e-.09,o+.12,1.15),t(e-.09,o+.12,1.46),t(e-.09,o-.12,1.46),void 0,0xffac49)),e%4!=0&&n(i,t(e,o,.15),t(e+1,o,.15),t(e+1,o,.217),t(e,o,.217),void 0,4568777)}}function up(e,t,n,r){let i=e+t*171,a=.59*rp(i*.019)+.31*ip(i*.049)+.17*rp(i*.083),o=Math.floor((e+t*7)/17);if(e+t*7-17*o===Math.floor(G(o+t*901)*10)&&a>(U.range?-.39:-.49)){let o=G(i)>.27,s=Math.max(.04,a+.13),c=1.16+1.12*G(i+12),l=(o?22:18)+c*1.6+5.4*G(i-9);n.add(o?`bluff`:`crag`,e,t*l,Math.min(-4.4,r(e,l)-2.15),-t*1.57+(o?.33:.81)*(G(i+4)-.5),o?2.18+G(i+23)*1.12:c*1.2,(7.7+s*(8.9+9.8*G(i+137))+3.6*G(i+13))/(o?7.18:4.96),c)}if(G(i*4.64)<.105){let o=13.4+G(i)*7,s=.78+(1.69+.85*a)*G(i+10);n.add(`granite`,e,t*o,r(e,o)-s*.86,6*G(i+4),.68+1.26*G(i+42),s,.91+1.14*G(i+2))}}function dp(e){let t=new Ee({vertexColors:!0,side:2,roughness:.67,alphaToCoverage:!0}),n=U.palm;return t.defines={...t.defines,PALM_BARK:Number(!!n)},t.onBeforeCompile=t=>{t.uniforms.breeze=e,n&&(t.uniforms.palmBark={value:n}),t.vertexShader=`uniform float breeze; varying vec2 leafUV;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        leafUV=uv;
        if(uv.y<2.){
          float arc=uv.x*uv.x;
          float gust=sin(1.79*breeze+position.z*.29+position.x*.47);
          float curl=sin(4.29*breeze+dot(position.xz,vec2(1.18,1.27)));
          transformed.x+=arc*(.17+.22*gust+.041*curl);
          transformed.y+=arc*(.15*sin(2.41*breeze+position.x*.89)+.074*curl*uv.y);
          transformed.z+=.081*arc*gust;
        }`),t.fragmentShader=`varying vec2 leafUV;uniform sampler2D palmBark;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     vec2 barkSlope=vec2(0.);
     float veinFold=0.;
     #if PALM_BARK
     if(leafUV.y>2.){
       vec3 tree=texture2D(palmBark,leafUV).rgb;
       diffuseColor.rgb*=vec3(1.11,.98,.84)*tree.r*tree.r;
       barkSlope=(tree.gb-.5)*1.98;
     }else
     #endif
     {
       float v=abs(leafUV.y);
       float u=leafUV.x-.11*v*(1.-.35*v);
       float f=u*43.+.18*sin(u*42.+leafUV.y*.87)+.67*leafUV.y;
       vec2 h=fract(vec2(.1031,.1197)*floor(f));
       h+=dot(h,h.yx+33.33);
       vec2 seed=fract((h.xx+h.yy)*h.yx);
       float slit=fract(f)-.5;
       float edge=smoothstep(.05,.96,v);
       float aa=clamp(fwidth(f),.003,.7);
       float fringe=1.-smoothstep(.44+.41*seed.x,.65+.35*seed.x,v);
       float halfWidth=.493-edge*(.24+.17*seed.y);
       float mask=1.-smoothstep(halfWidth-aa*.41,halfWidth+aa*.41,abs(slit));
       float afar=smoothstep(.31,.68,aa);
       float blades=mix(mask*fringe,(1.-edge*.55)*(1.-smoothstep(.56,.98,v)),afar);
       diffuseColor.a*=mix(1.,blades,smoothstep(.05,.17,v));
       if(diffuseColor.a<.23)discard;
       veinFold=slit*(1.-afar)*smoothstep(.08,.31,v);
       float dry=mix(seed.x,.5,afar);
       diffuseColor.rgb*=.48+.46*dry+.31*leafUV.x;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.69,1.09,.38),smoothstep(.64,1.,v+.155*dry));
       diffuseColor.rgb+=vec3(.14,.098,.022)*(1.-smoothstep(.01,.063,v));
     }
   `).replace(`#include <normal_fragment_maps>`,`
       #include <normal_fragment_maps>
       vec3 groundUp=mat3(viewMatrix)*vec3(0.,1.,0.);
       vec3 tangentPalm=cross(normal,groundUp);
       normal=normalize(normal+groundUp*(barkSlope.y+veinFold*.56)+tangentPalm*barkSlope.x);
       if(leafUV.y>2.)roughnessFactor=.91;`).replace(`#include <opaque_fragment>`,`
       if(leafUV.y<2.){
         // Waxy leaflets transmit warm green light from the far side.
         float sunBack=max(0.,dot(directionalLights[0].direction,normalize(-vViewPosition)));
         float through=max(0.,-dot(directionalLights[0].direction,normal));
         outgoingLight+=diffuseColor.rgb*vec3(1.04,1.28,.46)*(.071+.35*through+sunBack*sunBack*.39)*(.47+.59*leafUV.x);
       }
       #include <opaque_fragment>`)},t}function fp(e,t,n,r,i,a,o){let s=e+t*361,c=.92+.61*rp(e*.061+t)+.21*ip(e*.14);if(G(s*17)<c*(t>0?.092:.036)){let c=5.2+G(s+3)*6.3+1.3*rp(e*.084),l=.76+G(s+19)*.39,u=t*(12.2+G(s)*3.7),d=o(e,ap(u));if(n(e,u,d).y>-2.38){let o=2.9*(G(s+7)-.5),f=t*(G(s+11)*2.6-.86),p=t=>e+o*t*t+.24*rp(t*5),m=e=>u+f*e*e+.33*rp(e*4),h=(e,t)=>{let r=t*Math.PI/4,i=.214-.113*e+.19*Math.exp(-e*13)+.084*e**8;return n(p(e)+i*ip(r),m(e)+i*rp(r),d+c*e-.78)},g=!!U.palm,_=G(s+57),v=e=>Array.from({length:8},(t,n)=>h(e,n)),y=v(0);for(let e=0;e<15;e++){let t=e/15,n=(e+1)/15,o=v(n);for(let s=0;s<8;s++){let l=(s+1)%8;r(g?a:i,y[s],y[l],o[l],o[s],g?[_+s/8,3+_+t*c/2.45,_+(s+1)/8,3+_+n*c/2.45]:[-11,0,-11,1],g?e<2?7562578:e>12?0x9a916c:0xd9c9b5:e<2?5718322:e%2?8806209:0x997858)}y=o}let b=n(p(1),m(1),d+c-.78);for(let e=0;e<21;e++){let t=e*2.4+s+.72*G(e+s),n=e/20,i=l*(2.6+1.9*G(s+e))*(.43+.71*rp(n*2.75)),o=5.21-4.95*n+1.4*(G(s+e*9)-.5),c=(e,r)=>b.clone().add(new L(i*e*ip(t)-r*rp(t)+(.6+.29*G(s+91))*e*e,e*o-(2.75+n*.86)*e*e-ap(r)*(.64+.28*rp(t))+r*.51*rp(3.4*e+t),i*e*rp(t)+r*ip(t)));for(let t=0;t<6;t++){let n=t/6,i=(t+1)/6;for(let t of[-1,1]){let o=n=>(.021+(.35+.15*G(s+e*21))*rp(.112+2.99*n))*t;r(a,c(n,0),c(i,0),c(i+.058,o(i)),c(n+.058,o(n)),[n,0,i,t],e>18?7755056:[5538358,1922872,7772737,2777662][e%4])}}}}}if(t<0&&e%187==0){let t=n(e,-65,0);t.y=-3;let a=G(e+87)*2.4,o=(e,n,r)=>new L(e*ip(a)-n*rp(a),r,e*rp(a)+n*ip(a)).add(t),s=(e,t,n,a,o)=>r(i,e,t,n,a,void 0,o),c=[[-4,1,1.07],[-2,1.49,.98],[0,1.55,.98],[2,1.17,1.07],[4.7,.045,1.42]],l=([e,t,n],r,i)=>o(e*(.86+i*.14),r*t*(.57+.43*i),-.37+i*(n+.37));for(let e=1;e<c.length;e++){let t=c[e-1],n=c[e];for(let e of[-1,1]){let r=(r,i,a)=>s(l(t,e,r),l(n,e,r),l(n,e,i),l(t,e,i),a);r(0,.48,1058364),r(.48,.93,0xe2e2dc),r(.93,1,9262899)}s(l(t,-1,1),l(t,1,1),l(n,1,1),l(n,-1,1),0xc0ac8d)}let u=c[0];s(l(u,-1,0),l(u,1,0),l(u,1,1),l(u,-1,1),0xdee0d8);for(let e of[-1,1]){s(o(-2,e,.94),o(1.6,e,.94),o(.84,e*.81,1.73),o(-1.8,e*.81,1.73),0xeee6d6);for(let t=-1;t<=1;t++){let n=t*.75-.36;s(o(n-.31,e*.94,1.27),o(n+.31,e*.94,1.27),o(n+.27,e*.87,1.58),o(n-.29,e*.87,1.58),2308425)}}s(o(-1.8,-.81,1.73),o(-1.8,.81,1.73),o(.84,.81,1.73),o(.84,-.81,1.73),0xece2d4),s(o(-.08,0,1),o(.08,0,1),o(.06,0,12.3),o(-.06,0,12.3),3553857);for(let e of[-1,1]){let t=(t,n)=>o(e*(.13+t*3.94*(1-.986*n)),(.54*rp(t*Math.PI)-.96*e*t)*(1-n),2+(e<0?10:8.5)*n);for(let n=0;n<6;n++)for(let r=0;r<5;r++){let i=n/6,a=r/5;s(t(i,a),t(i+1/6,a),t(i+1/6,a+.2),t(i,a+.2),e>0&&r===2?0xc54224:n%2?0xfffce8:0xece4d6)}}}}var pp=[[-1,-1],[1,-1],[1,1],[-1,1]],mp=[[-.88,-1],[.88,-1],[1,-.88],[1,.88],[.88,1],[-.88,1],[-1,.88],[-1,-.88]],hp=[[-1,-1],[1,-1],[1,-.78],[.13,-.78],[.13,.78],[1,.78],[1,1],[-1,1],[-1,.78],[-.13,.78],[-.13,-.78],[-1,-.78]],gp=new L(0,1,0),_p=new L(1,0,0);function vp(){let e=[],t=[],n=[],r=[],i=[],a=[],o=new R;function s(a,s,c,l,u,d=1){e.push(a.x,a.y,a.z),t.push(s.x,s.y,s.z),n.push(c/3.4,l/3.4),r.push(o.r*d,o.g*d,o.b*d),i.push(u)}return{bar:function(t,n,r,i,c,l=`bar`,u=gp){o.set(c);let d=n.clone().sub(t),f=d.length();if(f<.001)return;d.normalize();let p=new L().crossVectors(Math.abs(d.dot(u))>.998?_p:u,d).normalize(),m=new L().crossVectors(d,p),h=l===`girder`?hp:l===`column`?mp:pp,g=h.map(([e,t])=>p.clone().multiplyScalar(e*r*.5).addScaledVector(m,t*i*.5)),_=t.y*.18+t.x*.076+t.z*.094;for(let r=0;r<g.length;r++){let i=g[r],o=g[(r+1)%g.length],c=o.clone().sub(i),l=c.length(),u=c.cross(d).normalize(),p=h===hp&&(r===3||r===9)?.64:1,m=e.length/3;for(let[e,r]of[[t,_],[n,_+f]])s(i.clone().add(e),u,-l*.5,r,l*.5,p),s(o.clone().add(e),u,l*.5,r,l*.5,p);a.push(m,m+1,m+2,m+2,m+1,m+3)}if(h!==hp)for(let o of[-1,1]){let c=e.length/3,l=d.clone().multiplyScalar(o);g.forEach((e,a)=>s(e.clone().add(o<0?t:n),l,h[a][0]*r*.5,h[a][1]*i*.5,0));for(let e=1;e<g.length-1;e++)o<0?a.push(c,c+e+1,c+e):a.push(c,c+e,c+e+1)}},tube:function(t,n,r,i=8){o.set(r);let c,l=0;for(let r=0;r<t.length;r++){let o=t[r],u=t[Math.max(0,r-1)],d=t[Math.min(r+1,t.length-1)].clone().sub(u).normalize();(c||=(Math.abs(d.y)>.95?_p:gp).clone()).addScaledVector(d,-c.dot(d)).normalize();let f=new L().crossVectors(d,c);l+=o.distanceTo(u);for(let t=0;t<=i;t++){let u=2*Math.PI*t/i,d=c.clone().multiplyScalar(Math.cos(u)).addScaledVector(f,Math.sin(u)),p=e.length/3,m=p-i-1;s(o.clone().addScaledVector(d,n),d,n*u,l,-1),r&&t&&a.push(m-1,m,p-1,p-1,m,p)}}},finish:function(){let o=new tt;for(let[a,s,c]of[[`position`,e,3],[`normal`,t,3],[`color`,r,3],[`uv`,n,2],[`flangeWidth`,i,1]])o.setAttribute(a,new b(s,c));o.setIndex(a);let s=U.bridgeSteel||U.steel||U.concrete||U.rocks_ground_05,c=new Ee({map:s.map,normalMap:s.normalMap,normalScale:new re(1.15,1.15),vertexColors:!0,roughness:.46,metalness:.48});c.onBeforeCompile=e=>{e.vertexShader=`attribute float flangeWidth; varying float plateWidth;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
plateWidth=flangeWidth;`),e.fragmentShader=`varying float plateWidth;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
          #include <color_fragment>
          vec3 steel=texture2D(map,vMapUv).rgb;
          vec2 metres=vMapUv*3.4;
          float edge=plateWidth-abs(metres.x);
          float pixel=max(fwidth(metres.y),.001);
          float shoulder=step(0.,edge)*(1.-smoothstep(.004,.022+pixel,edge));
          float seam=abs(mod(metres.y+1.5,3.)-1.5);
          float joint=(1.-smoothstep(.005,.012+pixel,seam))*step(.1,plateWidth);
          vec2 bolt=vec2(edge-.056,mod(metres.y+.13,.26)-.13);
          float rivet=(1.-smoothstep(.011,.022+pixel*.36,length(bolt)))*(1.-smoothstep(.012,.047,pixel))*step(.09,plateWidth);
          float wear=smoothstep(.03,.18,steel.r-steel.b+.04*joint);
          diffuseColor.rgb*=clamp(.62+1.72*steel.g,.56,1.3);
          diffuseColor.rgb=mix(diffuseColor.rgb,steel*vec3(.72,.48,.29),wear*.69);
          diffuseColor.rgb*=1.-.57*joint*(1.-smoothstep(.025,.12,pixel));
          diffuseColor.rgb+=shoulder*.068*(1.-smoothstep(.023,.099,pixel));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.071+.21*smoothstep(-.02,.02,bolt.y)),rivet);
        `).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=.39+.44*wear-.11*shoulder;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=.51+.18*shoulder-.42*wear;`)};let l=new B(o,c);return l.castShadow=l.receiveShadow=!0,l}}}function yp(){let e=[],t=[],n=[],r=[];function i(i,a,o,s,c){let l=new ye(o,s,c).translate(i,a,-.121),u=e.length/3;for(let e of l.index.array)r.push(u+e);e.push(...l.attributes.position.array),t.push(...l.attributes.normal.array),n.push(...l.attributes.uv.array)}for(let e of[-2.54,-.46])i(e,1.47,.16,1.77,.205);for(let e of[.673,2.26])i(-1.5,e,1.95,.184,.238);for(let e=1;e<5;e++)i(-2.47+e*.388,1.47,.039,1.44,.078);for(let e of[1.23,1.71])i(-1.5,e,1.96,.043,.092);let a=new tt;return a.setAttribute(`position`,new b(e,3)),a.setAttribute(`normal`,new b(t,3)),a.setAttribute(`uv`,new b(n,2)),a.setIndex(r),a}function bp(e,t,n,r,i,a){let{bar:o,tube:s}=t,c=3160377,l=9080969,u=e(0,0,1).sub(e(0,0,0)).normalize(),d=(t,n,r,i,a)=>o(e(...t),e(...n),r,i,a,`bar`,u);for(let e of[-9,-3,3,9]){d([e,-.4,.07],[e,9.38,.07],.23,.31,c);for(let t of[.17,2.94,5.94,8.93])d([e,t-.09,.07],[e,t+.09,.07],.36,.42,l)}for(let e of[2.98,6,9.05])d([-9.25,e,.19],[9.25,e,.19],.22,.33,c);let f=1.36+.76*a;for(let t=-9;t<9;t+=6){let a=(n,r)=>e(t+n,9.09+f*n/6,r);n(r,a(0,.21),a(6,.21),a(6,-4.18),a(0,-4.18),[0,0,2,1]);for(let i of[.14,-4.1])n(r,a(0,i),e(t+6,9.09,i),a(6,i),a(.19,i),[0,0,2,.7]),o(a(0,i),a(6,i),.13,.26,l,`bar`,u);for(let r=0;r<5;r++){let s=-r,l=a(6,s);o(e(t+6,9,s),l,.11,.12,c),r<4&&n(i,e(t+6,9.09,s),l,a(6,s-1),e(t+6,9.09,s-1))}o(a(6,.22),a(6,-4.21),.2,.19,c)}for(let t of[-1,1]){let r=9.31*t;for(let n=0;n<2;n++){let i=-.83-n*.64,a=9.55+.33*n,o=[e(r,-.56,i)];for(let n=0;n<=5;n++){let s=n*Math.PI/10;o.push(e(r+t*.55*(Math.cos(s)-1),a-.55+.55*Math.sin(s),i))}o.push(e(7.63*t,a,i),e(7.63*t,8.81,i)),s(o,.112+.04*n,n?l:0xb8582a);for(let a of[.63,3.17,6.17,8.74])s([e(r,a,i),e(r,a+.13,i)],.17+.045*n,c),d([8.98*t,a,i],[r,a,i],.11,.13,c)}let a=(n,r)=>e(9.075*t,r,-3.72+n);n(i,a(0,4),a(1.56,4),a(1.56,6.2),a(0,6.2));for(let e=0;e<=9;e++)o(a(0,4+.245*e),a(1.56,4+.245*e),.23,.094,l)}}function xp(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+Math.ceil(t/4)*4,i=n.map(([t,n,i,a,o])=>{let s=new tt,c=new at(new Float32Array(e,r,i*8).slice(),8),l;if(r+=i*32,s.setAttribute(`position`,new _(c,3,0)),s.setAttribute(`normal`,new _(c,3,3)),s.setAttribute(`uv`,new _(c,2,6)),s.setIndex(new ce(new Uint16Array(e,r,a),1)),r+=2*(a+a%2),s.computeBoundingBox(),/\d$/.test(t)){let e=s.boundingBox,t=e.getCenter(new L);s.translate(-t.x,-e.min.y,-t.z)}if(o){l=new tt;for(let[e,t]of Object.entries(s.attributes))l.setAttribute(e,t);l.setIndex(new ce(new Uint16Array(e,r,o),1)),r+=2*(o+o%2)}return{key:t,material:n,geometry:s,far:l}});if(r!==e.byteLength)throw Error(`Invalid scenery pack`);return i}var Sp=[`mesa`,`works`,`moss`,`headland`,`moss`,`headland`],Cp=[`lintel`,`window`,`window`,`shutter`,`brick`],wp=e=>e.replace(`https://cdn.jsdelivr.net/gh/`,`https://fastly.jsdelivr.net/gh/`),Tp;async function Ep(e,t,n=!1){let r=new D,i=new Map,a=Sp[e];async function o(e,i=!1){let a=i?new URL(Object.assign({"./sites/bole-diff.avif":Ts,"./sites/bole-nor_gl.avif":Es,"./sites/ledge-diff.avif":ec,"./sites/ledge-nor_gl.avif":tc,"./sites/strand-diff.avif":nc,"./sites/strand-leaves.avif":rc,"./sites/strand-nor_gl.avif":ic})[`./sites/${e}.avif`],import.meta.url).href:n?new URL(Object.assign({"./scenic/asphalt_snow-Diffuse.jpg":ga,"./scenic/belfast_sunset_puresky.jpg":_a,"./scenic/brick-diff.jpg":va,"./scenic/brick-nor_gl.jpg":ya,"./scenic/cast-diff.jpg":ba,"./scenic/cast-nor_gl.jpg":xa,"./scenic/cliff_side-Diffuse.jpg":Sa,"./scenic/cliff_side-nor_gl.jpg":Ca,"./scenic/coast_sand_01-Diffuse.jpg":wa,"./scenic/coast_sand_01-nor_gl.jpg":Ta,"./scenic/concrete_wall_004-Diffuse.jpg":Ea,"./scenic/concrete_wall_004-nor_gl.jpg":eo,"./scenic/evening_road_01_puresky.jpg":to,"./scenic/headland-diff.jpg":no,"./scenic/headland-nor_gl.jpg":ro,"./scenic/kloofendal_48d_partly_cloudy_puresky.jpg":io,"./scenic/kloofendal_overcast_puresky.jpg":ao,"./scenic/leaves_forest_ground-Diffuse.jpg":oo,"./scenic/leaves_forest_ground-nor_gl.jpg":so,"./scenic/lintel-diff.jpg":co,"./scenic/lintel-nor_gl.jpg":lo,"./scenic/marble_cliff_03-Diffuse.jpg":uo,"./scenic/marble_cliff_03-nor_gl.jpg":fo,"./scenic/marble_cliff_05-Diffuse.jpg":po,"./scenic/marble_cliff_05-nor_gl.jpg":mo,"./scenic/mesa-diff.jpg":ho,"./scenic/mesa-nor_gl.jpg":go,"./scenic/moss-diff.jpg":_o,"./scenic/moss-nor_gl.jpg":vo,"./scenic/mossy_rock-Diffuse.jpg":yo,"./scenic/mossy_rock-nor_gl.jpg":bo,"./scenic/rusty_metal_sheet-Diffuse.jpg":xo,"./scenic/rusty_metal_sheet-nor_gl.jpg":So,"./scenic/shutter-diff.jpg":Co,"./scenic/shutter-nor_gl.jpg":wo,"./scenic/snow_02-Diffuse.jpg":To,"./scenic/snow_02-nor_gl.jpg":Eo,"./scenic/table_mountain_1_puresky.jpg":es,"./scenic/window-diff.jpg":ts,"./scenic/window-nor_gl.jpg":ns,"./scenic/worn_asphalt-Diffuse.jpg":rs})[`./scenic/${e}.jpg`],import.meta.url).href:new URL(Object.assign({"./sites/block-diff.webp":ac,"./sites/block-nor_gl.webp":oc,"./sites/brick-diff.webp":sc,"./sites/brick-nor_gl.webp":cc,"./sites/cast-diff.webp":lc,"./sites/cast-nor_gl.webp":uc,"./sites/headland-diff.webp":dc,"./sites/headland-nor_gl.webp":fc,"./sites/lintel-diff.webp":pc,"./sites/lintel-nor_gl.webp":mc,"./sites/mesa-diff.webp":hc,"./sites/mesa-nor_gl.webp":gc,"./sites/moss-diff.webp":_c,"./sites/moss-nor_gl.webp":vc,"./sites/shutter-diff.webp":yc,"./sites/shutter-nor_gl.webp":bc,"./sites/window-diff.webp":xc,"./sites/window-nor_gl.webp":Sc})[`./sites/${e}.webp`],import.meta.url).href,o=await r.loadAsync(a).catch(()=>r.loadAsync(wp(a)));if(o.flipY=!1,!t&&o.image.width===2048&&typeof createImageBitmap==`function`)try{o.image=await createImageBitmap(o.image,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`}),o.needsUpdate=!0}catch{}return o.anisotropy=n?3:6,o.wrapS=o.wrapT=se,(e.endsWith(`-diff`)||e.endsWith(`-leaves`))&&(o.colorSpace=ut),o}async function s(e){let t=new URL(Object.assign({"./sites/block.bin":Cc,"./sites/bole.bin":wc,"./sites/headland.bin":Tc,"./sites/ledge.bin":Ec,"./sites/mesa.bin":el,"./sites/moss.bin":tl,"./sites/strand.bin":nl,"./sites/works.bin":rl})[`./sites/${e}.bin`],import.meta.url).href;async function n(t){let n=await fetch(t);if(!n.ok)throw Error(`Missing `+e);let r=xp(await n.arrayBuffer());if(e===`headland`)for(let{geometry:e,far:t}of r)al(e,t);return r}return n(t).catch(()=>n(wp(t)))}let c=t&&!n?[`ledge`,null,`bole`,null,`bole`,`strand`][e]:null,[l,u,d,...f]=await Promise.allSettled([n?[]:s(`block`),s(a),c?async function(e){let t=await Promise.allSettled([s(e),o(e+`-diff`,!0),o(e+`-nor_gl`,!0),e===`strand`?o(`strand-leaves`,!0):null]);if(t.some(e=>e.status===`rejected`)){for(let e of t)e.value?.dispose?.();throw Error(`Incomplete `+e)}let[[n],r,a,c]=t.map(e=>e.value);return i.set(e,{map:r,normalMap:a}),{...n,map:r,normalMap:a,leaves:c}}(c):null,...Array.from(new Set([...n?[]:[`block`],`cast`,...a===`works`?Cp:[a]])).map(async function(e){let[t,n]=await Promise.all([o(e+`-diff`),o(e+`-nor_gl`)]);i.set(e,{map:t,normalMap:n})})]);Tp?.addition?.leaves?.dispose();for(let e of Tp?.maps.values()||[])e.map.dispose(),e.normalMap.dispose(),e.map.image.close?.(),e.normalMap.image.close?.();[l,u,d,...f].some(e=>e.status===`rejected`)&&console.warn(`Some roadside assets unavailable`),Tp={id:e,compact:n,maps:i,addition:d.value,components:[...l.value||[],...u.value||[],...d.value?.key===`ledge0`?[d.value]:[]]}}function em(e,t){return(e+(t===1?37:0)+40)%67}function tm(e){if(Tp?.id!==e.id)return null;let{maps:t,components:n,compact:r}=Tp,i=[];for(let{geometry:a,far:o,key:s,material:c}of n){let n=s===`block0`,l=e.id===1&&!n,u=s===`ledge0`?`ledge`:n?`block`:l?Cp[c]:Sp[e.id];if(!t.has(u))continue;let d=l&&c===2;if(r&&s===`casement`&&c===1){let e=yp();i.push({key:s,geometry:e,far:e,mat:new Ee({color:7827036,metalness:.38,roughness:.47}),placements:[]});continue}let f=new Ee({...t.get(u),side:2,color:d?6649220:u===`mesa`||u===`ledge`?0xe49a72:e.id===3&&!n?0xb4e0ff:0xffffff,metalness:d?.72:l&&c===3?.44:.018,roughness:d?.14:u===`moss`?.77:.85});l||n||!U.vault||r&&u!==`headland`||(f.onBeforeCompile=t=>{t.uniforms.weathered={value:U.vault.map},t.uniforms.rockBump={value:U.vault.normalMap},t.uniforms.district={value:e.id},t.vertexShader=`varying vec3 formation;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          formation=(instanceMatrix*vec4(position,1.)).xyz;
        `),t.fragmentShader=`varying vec3 formation;uniform sampler2D weathered,rockBump;uniform float district;
`+t.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec3 slopeN=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec3 axis=slopeN*slopeN;
        axis*=axis;
        axis/=max(.001,axis.x+axis.y+axis.z);
        vec3 st=formation*(district==0.?.081:.129);
        vec3 sampleRock=axis.x*texture2D(weathered,st.zy).rgb+
          axis.y*texture2D(weathered,st.xz).rgb+axis.z*texture2D(weathered,st.xy).rgb;
        float grit=dot(sampleRock,vec3(.28,.58,.14));
        float line=formation.y+.37*sin(formation.x*.26+formation.z*.092)+.72*grit;
        float deposit=texture2D(weathered,vec2(dot(formation.xz,vec2(.037,.046)),line*.39)).r;
        float mineral=smoothstep(.065,.32,deposit*.82+grit*.65);
        float cap=smoothstep(.13,.63,slopeN.y+.56*(grit-.18)+.13*mineral);
        diffuseColor.rgb*=clamp(.45+1.73*grit+.42*mineral,.44,1.47);
        if(district==3.){
          vec3 blue=vec3(.041,.154,.24)*(.12+3.45*grit);
          diffuseColor.rgb=mix(mix(diffuseColor.rgb,blue,.68),vec3(.74,.84,.94)*(.46+grit),cap);
        }else if(district==0.){
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(1.11,.84,.67),.53)*(.55+.68*mineral);
        }else if(district==5.){
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(.74,.81,.89),.56);
          float tide=1.-smoothstep(-2.8,-.34,formation.y+deposit);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.31,.45,.42),tide);
        }else{
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(.38,.51,.38),.33+.34*cap);
        }
      `).replace(`#include <normal_fragment_maps>`,`
          #include <normal_fragment_maps>
          vec2 sx=texture2D(rockBump,st.zy).rg*2.-1.;
          vec2 sy=texture2D(rockBump,st.xz).rg*2.-1.;
          vec2 sz=texture2D(rockBump,st.xy).rg*2.-1.;
          vec3 detail=axis.x*vec3(0.,sx.y,sx.x)+axis.y*vec3(sy.x,0.,sy.y)+axis.z*vec3(sz,0.);
          float strength=(1.-smoothstep(32.,105.,length(vViewPosition)))*(1.-.54*cap);
          normal=normalize(normal+mat3(viewMatrix)*detail*strength);
          if(district==3.)roughnessFactor=mix(.4+.18*grit,.87,cap);
        `)}),a.attributes.rockReturn&&ol(f,U.vault||U.rocks_ground_05,e.id),i.push({key:s,geometry:a,far:o,mat:f,placements:[]})}let a=t.has(`cast`)?new Ee({...t.get(`cast`),roughness:.84,side:2}):null,o=new ht;function s(t,n,r,a,s,c=1,l=1,u=1,d=0){if(o.position.copy(e.roadside(n,r,a)),o.quaternion.copy(e.at(n).q),t===`headland0`){let t=e.id===5?-6:-11;l+=Math.max(0,o.position.y-t)/10,o.position.y=Math.min(t,o.position.y);let r=e.at(n).f;o.rotation.set(0,Math.atan2(-r.x,-r.z),0)}o.rotateY(s),o.translateX(d),o.scale.set(c,l,u),o.updateMatrix();for(let e of i)e.key===t&&e.placements.push(o.matrix.clone())}let c=e=>Math.abs(Math.sin(e*357.41)*56114)%1;return{chunk:function(n,l,u,d,f,p){let m;for(let n=l;n<u;n++){if(e.at(n).deck||e.at(n).gap)continue;let i=e.at(n);if(!(i.cave||op[e.id].some(([e,t])=>n>=e&&n<t))){if(!r&&i.works&&n%2==0){let t=Math.sign(i.works),r=e.at(n+1).works-i.works;s(`block0`,n,t*9.25-i.works,-.07,-t*Math.PI/2+Math.atan(r),1.24,1.03,1.18)}if(!(n<95||n>e.length-95))for(let l of[-1,1]){let u=n+(l===1?37:0),h=-l*Math.PI/2;if(e.id===1&&em(n,l)===0&&Math.abs(i.k)<.014){let t=l*15.91;for(let e=0;e<3;e++){let r=9-e*6;for(let e of[`door`,`doorway`])s(e,n,t,-.11,h,1,1,1,r);for(let e=1;e<=2;e++)for(let i=0;i<2;i++){for(let a of[`wall`,`casement`])s(a,n,t,e*3-.11,h,1,1,1,r-3*i);s(`cornice`,n,t,(e+1)*3-.11,h,1,1,1,r-3*i)}}if(a){let r=e.roadside(n,t,-.13),i=(e,t,n)=>new L(e,t,n).applyQuaternion(o.quaternion).add(r);m??=vp(),bp(i,m,d,a,f,c(u+28));for(let e of[-9,9])d(a,i(e,0,0),i(e,0,-4),i(e,9,-4),i(e,9,0),[0,0,1,2]);d(a,i(-9,9,0),i(9,9,0),i(9,9,-4),i(-9,9,-4),[0,0,4,1]),d(a,i(-9,0,-4),i(9,0,-4),i(9,9,-4),i(-9,9,-4),[0,0,4,2])}}if(e.id===0&&t.has(`ledge`)&&u%11==0&&c(u+40)<.62&&Math.abs(i.k)<.031){let e=14.85+c(u)*1.8,t=p[+(l>0)].ground(n,e);s(`ledge0`,n,l*e,Math.min(.55,t)-.84,h+(c(u+37)-.5)*.44,3.4+1.8*c(u+7),2.7+2.7*c(u+4),2.8)}else e.id===0&&u%(r?15:11)==0&&s(`mesa0`,n+c(u+781)*5-2.5,l*(13.24+c(u)*3.2),-.54,u*4,.87+c(u),.68+c(u+4)*1.21,1.16);(e.id===4||e.id===2)&&u%(r?11:8)==1&&s(`moss`+u%3,n+c(u+471)*4-2,l*(12.36+c(u)*2.74),-.33,u*7,.85,.87+1.18*c(u+87),1.11),(e.id===3||e.id===5)&&u%49==0&&Math.abs(i.k)<.017&&(e.id===3||l>0||u%4==0)&&s(`headland0`,n,l*(e.id===5&&l<0?65:30+c(u+3)*12),e.id===5?-4:-3,h+(c(u+22)-.5)*.82,.76+c(u)*.37,e.id===3&&U.range?.29+.53*c(u+2):(e.id===3?1.28:.63)+c(u+2)*.84,1.31)}}}if(m){let e=m.finish();e.name=`mill-services`,e.userData.skipProbe=!0,n.add(e)}for(let e of i){let t=e.placements;if(!t.length)continue;let r=new te(e.geometry,e.mat,t.length);r.name=`site-`+e.key,e.far&&(r.userData.lod={near:e.geometry,far:e.far},r.userData.skipProbe=/^(block|mesa|moss)/.test(e.key)),r.receiveShadow=r.castShadow=!0,t.forEach((e,t)=>r.setMatrixAt(t,e)),n.add(r),t.length=0}},concrete:a,addition:Tp.addition,cast:t.get(`cast`)}}var nm=new URL(`glacier_hi-CHDauuxN.bin`,import.meta.url).href,rm=new URL(`kauai_hi-BwIj-jnw.bin`,import.meta.url).href,im=new URL(`rainier_hi-BvvEmcf6.bin`,import.meta.url).href,am=new URL(`wasatch_hi-tNaYHl2G.bin`,import.meta.url).href,om=new URL(`yosemite_hi-DVVhdBWe.bin`,import.meta.url).href,sm=new URL(`zion_hi-DjZYss37.bin`,import.meta.url).href,cm=new URL(`glacier-BcZwxS0B.bin`,import.meta.url).href,lm=new URL(`kauai-Ddu8RPXz.bin`,import.meta.url).href,um=new URL(`rainier-D-KOoBAq.bin`,import.meta.url).href,dm=new URL(`wasatch-08KyJwol.bin`,import.meta.url).href,fm=new URL(`yosemite-BBbFtXzO.bin`,import.meta.url).href,pm=new URL(`zion-_UuCintp.bin`,import.meta.url).href;function mm(e){let t=new DataView(e),n=[],r=0,i=new Float64Array(1025),a=new Float64Array(1025);for(let e=0;e<=1024;e++){let t=e%1024*Math.PI/512;i[e]=Math.sin(t),a[e]=Math.cos(t)}for(let e=0;e<8;e++){let o=[],s=[],c=[0],l=0,u=0;for(let e=0;e<8;e++){let e=t.getUint16(r,!0),n=t.getUint16(r+2,!0);if(r+=4,e<3||e>4257||n<3||n%3||n>24576)throw Error(`Invalid terrain cell`);o.push({n:e,k:n,offset:r}),r+=e*6+n*2,l+=e,u+=n,c.push(u)}let d=new Float32Array(l*3),f=new Float32Array(l*2),p=new Uint8Array(l*2),m=new Uint16Array(u),h=0,g=new L;for(let n=0;n<8;n++){let{n:r,k:l,offset:u}=o[n],_=new ot;for(let o=0;o<r;o++){let r=u+o*6,s=o+h,c=t.getUint8(r),l=t.getUint8(r+1);if(c>128||l>32)throw Error(`Invalid terrain coordinate`);let m=e*128+c,v=(n*32+l)/256,y=Tt(v);g.set(298+i[m]*y,t.getInt16(r+2,!0)/16,-123-a[m]*y),g.toArray(d,3*s),_.expandByPoint(g),f[2*s]=m/1024,f[2*s+1]=v,p[2*s]=t.getUint8(r+4),p[2*s+1]=t.getUint8(r+5)}s.push(_);for(let e=0;e<l;e++){let i=t.getUint16(u+6*r+2*e,!0);if(i>=r)throw Error(`Invalid terrain triangle`);m[c[n]+e]=h+i}h+=r}let _=new tt;_.setAttribute(`position`,new ce(d,3)),_.setAttribute(`uv`,new ce(f,2)),_.setAttribute(`skyAccess`,new ce(p,2,!0)),_.setIndex(new ce(m,1)),n.push({geometry:_,cells:s,bandStarts:c})}if(r!==e.byteLength)throw Error(`Unexpected terrain bytes`);return n}var hm=2350,gm=122,_m=20,vm=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e);function ym(e,t,n){let{data:r,width:i}=e.image,a=i-1,o=i*i,s=new Uint8Array(2*o*_m),c=[.528,.518,.427,.504,.512,.557][n],l=gm/_m,u=Math.max(.14,t.y),d=t.x*l*i/(hm*u),f=t.z*l*i/(hm*u),p=Math.floor(d),m=Math.floor(f),h=d-p,g=f-m,_=l/(u*47),v=Float32Array.from({length:256},(e,t)=>Math.exp(-_*t/255));for(let e=19;e>=0;e--){let t=(e+.5)/_m,n=.108*(t-.3)**2+.15*t**4+.067*(1-vm(t*5)),l=vm(8*t)*vm((1-t)*7),u=Math.round(t*5);for(let t=0;t<i;t++){let d=t*i,f=(t-u&a)*i,_=(t+m&a)*i,y=(t+m+1&a)*i,b=2*(e+1)*o+1;for(let m=0;m<i;m++){let x=2*(e*o+d+m),S=r[f+(m+u&a)],C=r[(m*3+t+e&a)+(t*3-m+47&a)*i],w=r[(m*9+t*2+117-e&a)+(t*9-m*2+e*2&a)*i],T=(.78*S+.22*C+.19*(w-125))/255,E=Math.round(255*l*vm((T-c-n)/.14)),D=255;if(e<19){let e=b+2*(m+p&a),t=b+2*(m+p+1&a);D=(s[e+2*_]*(1-h)+s[t+2*_]*h)*(1-g)+(s[e+2*y]*(1-h)+s[t+2*y]*h)*g}s[x]=E,s[x+1]=Math.round(D*v[E])}}}let y=new lt(s,i,i,_m);return y.format=ct,y.wrapS=y.wrapT=se,y.minFilter=y.magFilter=O,y.needsUpdate=!0,y}var bm=`
 uniform highp sampler3D skyVolume;
 const float skyBase=456.;
 const float skyThickness=${gm}.;
 const float skySpan=${hm}.;
 vec2 windUV(vec2 p,float t){return (p+vec2(6.2,2.3)*t)/skySpan;}
 float sunOpening(vec3 p,vec3 sunDir,float t){
    float h=clamp((p.y-skyBase)/skyThickness,0.,1.);
    vec2 hit=p.xz+max(0.,skyBase-p.y)*sunDir.xz/max(.14,sunDir.y);
    return textureLod(skyVolume,vec3(windUV(hit,t),h),0.).g;
 }
`,xm=bm+`
 uniform float cloudTime;
 uniform sampler2D turbulence;
 vec3 atmosphere(vec3 clear,vec3 d){
   if(d.y<=.016)return clear;
   float cosine=max(dot(axis,d),0.);
   float phase=1./(1.+17.*(1.-cosine));
   float dusk=1.-smoothstep(.5,1.5,band);
   vec3 sunColor=mix(vec3(1.,.949,.861),vec3(1.28,.723,.365),dusk);
   // Distant cloud detail vanishes into the photographic horizon.
   // Fade the forward halo separately so the sun has no horizontal seam.
   vec3 halo=sunColor*.096*phase*smoothstep(.016,.055,d.y);
   if(d.y<=.055)return clear+halo;
   float forward=pow(cosine,7.);
   float overcast=band==2.?1.:0.;
   vec3 ambient=mix(vec3(.179,.252,.367),vec3(.215,.153,.149),dusk);
   float dy=max(.078,d.y);
   vec2 march=d.xz/dy;
   vec2 start=windUV(cameraPosition.xz+march*(skyBase-cameraPosition.y),cloudTime);
   vec2 travel=march*skyThickness/skySpan;
   float absorption=skyThickness/(16.*dy*47.);
   float tr=1.;
   vec3 radiant=vec3(0.);
   // Stagger the sample origins across pixels to break up flat bands
   // on grazing rays. Keep the phase fixed in the reflection captures.
   float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   for(int i=0;i<16;i++){
      float h=(float(i)+j)/16.;
      vec2 q=start+h*travel;
      vec2 field=textureLod(skyVolume,vec3(q,h),0.).rg;
      if(field.r<.002)continue;
      float curl=textureLod(turbulence,q*22.+vec2(h*.12,cloudTime*.004),0.).r;
      float mass=max(0.,field.r+(curl-.48)*min(.89,3.*field.r));
      float alpha=1.-exp(-mass*absorption);
      // Sunlight passes through the thin windward fringe. Shade the
      // dense base with cool diffuse light from the surrounding sky.
      float scatter=.31*sqrt(field.g)+.69*field.g;
      float fringe=max(0.,1.-mass)*field.g;
      float rim=phase*(.41+2.76*scatter)*(1.-.67*mass)+fringe*(.16+.42*forward);
      vec3 light=ambient*(.68+.92*h+.19*fringe)+sunColor*(scatter*(.57+.54*forward)+rim);
      radiant+=tr*alpha*light;
      tr*=1.-alpha;
      if(tr<.015)break;
   }
   float horizon=smoothstep(.055,.19,d.y);
   vec3 air=mix(haze,clear,.62)+sunColor*(.28*phase+.044*forward);
   float weight=mix(.74,.66,dusk)*horizon;
   vec3 cumulus=mix(air,radiant/max(.001,1.-tr),horizon)*(1.-.46*overcast);
   // Preserve the panorama in gaps and soften the low horizon. Keep the
   // solar disc bright enough to drive the existing lens glare.
   vec3 color=mix(clear,cumulus,(1.-tr)*weight);
   return color+halo*(1.-.84*(1.-tr)*horizon);
 }
`;async function Sm(e){let t=new URL(Object.assign({"./peaks/glacier_hi.bin":nm,"./peaks/kauai_hi.bin":rm,"./peaks/rainier_hi.bin":im,"./peaks/wasatch_hi.bin":am,"./peaks/yosemite_hi.bin":om,"./peaks/zion_hi.bin":sm})[`./peaks/${yt[e]}_hi.bin`],import.meta.url).href,n=async e=>{let t=await fetch(e);if(!t.ok)throw Error(`Fine elevation unavailable`);return mm(await t.arrayBuffer())};try{return await n(t)}catch(e){if(t.includes(`cdn.jsdelivr.net`))return n(t.replace(`cdn.jsdelivr.net`,`fastly.jsdelivr.net`));throw e}}async function Cm(t,n=!1){let r=n?Sm(t).catch(()=>null):null,i=new URL(Object.assign({"./ranges/glacier.bin":cm,"./ranges/kauai.bin":lm,"./ranges/rainier.bin":um,"./ranges/wasatch.bin":dm,"./ranges/yosemite.bin":fm,"./ranges/zion.bin":pm})[`./ranges/${yt[t]}.bin`],import.meta.url).href;async function a(e){let t=await fetch(e);if(!t.ok)throw Error(`Range data unavailable`);let n=await t.arrayBuffer();if(n.byteLength!==1261568)throw Error(`Incomplete range data`);return n}let o=await a(i).catch(e=>{if(!i.includes(`cdn.jsdelivr.net`))throw e;return a(i.replace(`cdn.jsdelivr.net`,`fastly.jsdelivr.net`))}),s=new le(new Uint8Array(o,81920),Ct,384,ct);return s.wrapS=se,s.generateMipmaps=!0,s.minFilter=e,s.magFilter=O,s.needsUpdate=!0,{heights:new Int16Array(o,0,40960),field:s,peaks:await r}}function wm(e,t,n,r={value:0},i,a=null){let{heights:o,field:c,peaks:l}=U.range,u=new s({side:2,uniforms:{lighting:{value:c},weather:{value:i},seconds:r,...a?{skyVolume:a}:{},rock:{value:(U.vault||U.rocks_ground_05).map},air:{value:e.fog.color},sun:{value:n}},defines:{REGION:t,FINE_RANGE:+!!l,MOVING_CLOUDS:+!!i},vertexShader:`
 #if FINE_RANGE
 attribute vec2 skyAccess;varying vec2 accessLight;
 #endif
   varying vec2 chart;varying vec3 terrain;
   void main(){
    chart=uv;terrain=position;
    #if FINE_RANGE
    accessLight=skyAccess;
    #endif
    vec4 eye=viewMatrix*vec4(position,1.);
    float depth=-eye.z;
    // The road probe only reaches 125 m. Reserve its last metre
    // for the distant skyline so glass reflects ridges, not empty sky.
    if(projectionMatrix[3][2]/(projectionMatrix[2][2]+1.) < 130. && depth>123.){
      eye.xyz*=(123.+1.9*(1.-123./depth))/depth;
    }else if(depth>420.){
      float packedDepth=420.+469.*(1.-420./depth);
      eye.xyz*=packedDepth/depth;
    }
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
 #if FINE_RANGE
 varying vec2 accessLight;
 #endif
   varying vec2 chart;varying vec3 terrain;
   uniform sampler2D lighting,rock,weather;
   uniform float seconds;
   ${a?bm:``}
   uniform vec3 sun,air;
   void main(){
    vec2 bake=texture2D(lighting,chart).rg;
    vec3 delta=terrain-cameraPosition;
    float dist=length(delta);
    float sunward=pow(max(dot(sun,delta/dist),0.),6.);
    // Follow the fold of the ridge rather than stretching rock across
    // a whole radial chart. A sloping dirt band breaks up vertical cuts.
    vec2 plane=terrain.xz*.0021;
    float fold=texture2D(rock,plane).g;
    vec2 uv=vec2(chart.x*89.+fold*.24,terrain.y*.027+chart.y*7.+fold*.11);
    vec3 stone=texture2D(rock,uv).rgb;
    float grain=texture2D(rock,terrain.xz*.009+vec2(.13,.034)*stone.g).g;
    vec2 scarp=vec2(chart.x*55.+fold*.21,terrain.y*.012+chart.y*4.);
    vec3 fracture=texture2D(rock,scarp+vec2(grain,stone.g)*.094).rgb;
    float slope=clamp(bake.g+.47*(stone.g-.19)+.26*(fracture.r-.25),0.,1.);
    float face=smoothstep(.085,.49,slope);
    float y=terrain.y;
    float light=clamp((bake.r-.223)*1.38,0.,1.);
    // Read valley depth at two footprints of the baked drainage field.
    vec2 flank=texture2D(lighting,chart,3.8).rg;
    float ravine=smoothstep(.025,.24,flank.r-bake.r+.11*(flank.g-bake.g));
    float treeline=1.-smoothstep(95.,301.,y+67.*fold+83.*slope-49.*ravine);
    // Isolate local crests and gullies from the broad slope. Fade the
    // relief with distance so the skyline stays stable at racing speed.
    float broad=texture2D(lighting,chart,2.2).r;
    float relief=clamp((bake.r-broad)*2.9,-.48,.38)*(1.-smoothstep(800.,2250.,dist));
    light=clamp(light+relief*.63,0.,1.12);
    float skylight=(.135+.44*bake.r)*(1.+min(0.,relief)*.67);
    vec3 albedo;
    #if REGION == 0
     float beds=y+stone.r*4.+sin(terrain.x*.032)*1.4+2.7*sin(terrain.z*.016);
     float band=texture2D(rock,vec2(chart.x*46.+grain*.28,beds*.019+fracture.g*.19)).g;
     vec3 oxide=mix(vec3(.22,.062,.024),vec3(.58,.246,.105),smoothstep(.04,.22,band));
     albedo=mix(oxide,vec3(.63,.44,.27),smoothstep(200.,340.,beds+grain*51.))*(.54+2.1*stone.g);
     albedo=mix(albedo,vec3(.083,.071,.042),.67*(1.-face)*(1.-smoothstep(55.,192.,y)));
    #elif REGION == 3
     // Snow stays in sheltered chutes while the wind scours exposed rock.
     vec2 fallLine=vec2(chart.x*217.+grain*.51,terrain.y*.012+fold*.4);
     vec3 seams=texture2D(rock,fallLine).rgb;
     float fluting=smoothstep(.05,.46,seams.g+.23*stone.r);
     float pack=.33+.00041*y-.79*slope+.24*grain+.28*fracture.r-relief*.17+.15*ravine;
     float snow=smoothstep(.144,.32,pack+.26*fluting-.151*face);
     vec3 slate=vec3(.118,.152,.19)*(.27+1.9*stone.r+.71*fluting);
     vec3 firn=vec3(.74,.82,.91)*(.45+.47*grain+.65*stone.g+.32*fracture.r);
     albedo=mix(slate,firn,snow);
     light*=.72+.49*fluting;
     skylight+=.034;
    #elif REGION == 5
     vec3 green=mix(vec3(.009,.023,.018),vec3(.056,.105,.048),smoothstep(.065,.38,grain));
     // Humid windward valleys carry dense tree cover well above
     // the water. Bare basalt shows through on the steepest ridges.
     float humid=smoothstep(.06,.31,fold+.39*grain+.18*ravine);
     green*=mix(vec3(.54,.77,.79),vec3(1.04,1.19,1.08),humid);
     float rockFace=smoothstep(.31,.71,slope+.21*fracture.g-.34*grain-.17*humid);
     vec3 basalt=mix(vec3(.053,.059,.065),vec3(.21,.17,.143),smoothstep(.11,.37,stone.r+.13*fold));
     albedo=mix(green,basalt*(.41+.96*fracture.g),rockFace);
     light=mix(light,bake.r,.27);
     skylight+=.085;
     albedo=mix(vec3(.66,.57,.32),albedo,smoothstep(-3.,4.,y+grain*3.));
    #elif REGION == 1
     albedo=mix(vec3(.13,.092,.064),vec3(.32,.188,.106),face)*(.69+grain*1.33);
    #else
     vec3 shale=vec3(.132,.15,.155)*(.58+stone.g*2.19);
     vec3 alpine=vec3(.043,.082,.051)*(.44+grain*2.8);
     albedo=mix(alpine,shale,smoothstep(.2,.67,slope+grain*.37));
     albedo=mix(albedo,vec3(.49,.58,.64),smoothstep(305.,425.,y+grain*86.-slope*154.));
    #endif
    #if REGION==2 || REGION==4 || REGION==5
      float timber=treeline*(1.-smoothstep(.19,.58,slope+.27*fold-.41*grain));
      float crown=texture2D(rock,terrain.xz*.037+stone.rg*.062).r;
      vec3 greenSlope=mix(vec3(.008,.019,.012),vec3(.049,.096,.033),smoothstep(.014,.27,crown+grain*.31));
      float grove=smoothstep(.062,.36,crown+.46*grain-.22*fracture.r);
      greenSlope*=mix(vec3(.44,.55,.63),vec3(1.22,1.25,1.08),grove);
      albedo=mix(albedo,greenSlope,timber*.86);
      light*=.89+.28*grove;
    #endif
    albedo*=mix(.52,1.,1.-ravine);
    vec3 key=vec3(1.,.956,.851);
    vec3 bounce=vec3(.58,.74,1.);
    #if REGION < 2
     key=vec3(1.39,.79,.41);
     bounce=vec3(.62,.63,.81);
    #elif REGION == 2
     key=vec3(.72,.84,1.);
     skylight+=.18;
    #endif
    #if FINE_RANGE
      // Sky visibility and occlusion along the solar ray were traced
      // separately. A valley can see cool sky even in direct shadow.
      float skyView=accessLight.x;
      float litFace=accessLight.y;
      float canopySky=.065+.24*skyView*skyView;
      float beam=max(0.,bake.r-canopySky);
      float ledge=smoothstep(.018,.19,beam+relief*.11);
      light=mix(light,clamp(beam*1.64+relief*.28,0.,1.25),.58)*(.55+.45*litFace);
      skylight=mix(skylight,.095+.31*skyView*skyView+.052*ledge,.68);
      bounce=mix(bounce*vec3(.72,.86,1.06),bounce,litFace);
      // Diffuse interreflection from the opposite sunlit slope.
      float spill=(1.-skyView)*(1.-litFace)*smoothstep(.22,.54,flank.r);
      bounce+=vec3(.44,.27,.14)*spill;
      #if REGION == 3
       albedo=mix(albedo,vec3(.052,.086,.124)*(1.+fracture.g),.55*smoothstep(.25,.59,slope+.14*relief));
       skylight+=.052;
      #elif REGION==5
       albedo*=mix(vec3(.79,.87,.82),vec3(1.24,1.33,1.07),skyView);
      #endif
    #endif
    // Broad cloud shadows use a world-space projection, independent
    // of camera angle. Preserve blue skylight in shaded ravines.
    #if MOVING_CLOUDS
      vec2 ground=terrain.xz+(94.-y)*sun.xz/max(.14,sun.y);
      vec2 q=(ground+seconds*vec2(1.36,.56))*.0037;
      float density=.75*textureLod(weather,q,0.).r+.25*textureLod(weather,q*3.65,0.).r;
      float gap=1.-smoothstep(.39,.64,density);
      ${a?`gap=.19+.81*sunOpening(terrain,sun,seconds);`:``}
      light*=.39+.82*gap;
      skylight*=.86+.18*gap;
    #endif
    // Reuse the two drainage footprints to reveal narrow gullies,
    // talus fans and the illuminated shoulders between them.
    float incision=smoothstep(.037,.24,flank.r-bake.r+.24*(slope-flank.g));
    float apron=(1.-face)*smoothstep(.072,.23,grain+.21*fracture.g);
    albedo*=mix(vec3(.57,.65,.74),vec3(1.14,1.1,1.03),1.-incision);
    albedo*=.8+.31*apron+.4*fracture.g;
    vec3 lit=albedo*(bounce*skylight+key*light*1.29);
    lit*=clamp(.59+1.33*fracture.g+.58*stone.g,.62,1.41);
    float base=1.-smoothstep(0.,225.,y+grain*24.);
    // Optical depth through the low valley layer drops as the camera
    // climbs. Preserve the face lighting of ridges that rise above it.
    float valley=1.-smoothstep(8.,164.,.48*cameraPosition.y+.52*y+grain*23.);
    // The far side of the basin still looks through the air above the
    // road. Account for that first stretch even on a high sight line.
    float column=1.-smoothstep(.065,.37,delta.y/dist);
    float mist=1.-exp(-dist*(.00024+.00019*base+.00021*valley)-.53*column);
    vec3 haze=mix(vec3(.23,.37,.56),air,.28+.56*base);
    #if REGION < 2
     haze=mix(vec3(.307,.231,.215),air,.31+.56*base);
     mist=1.-exp(-dist*(.00031+.00032*base+.00023*valley)-.88*column);
    #elif REGION == 5
     haze=mix(vec3(.124,.26,.39),air,.105+.19*base);
     mist=1.-exp(-dist*(.00033+.00022*base+.00021*valley)-.28*column);
    #endif
    float ray=sunward*(.035+.078*base);
    float gully=1.-smoothstep(.16,.51,bake.r);
    float drift=smoothstep(.09,.36,grain+.41*fracture.g);
    float belt=valley*gully*(.27+.73*drift)*smoothstep(250.,1380.,dist);
    lit*=mix(vec3(.68,.74,.83),vec3(1.12,1.06,.98),smoothstep(.16,.62,bake.r));
    float clearAir=1.-smoothstep(540.,1870.,dist);
    float path=mist*(.82-clearAir*(.38-.16*valley));
    #if FINE_RANGE
      // Keep the first crest clear, then build up optical depth in the
      // lowlands between successive ridges. Preserve high snow in the sun.
      float nearRidge=1.-smoothstep(710.,1910.,dist);
      float basin=1.-smoothstep(18.,194.,y);
      float sheltered=(1.-skyView)*basin;
      path=path*(.77+.25*smoothstep(930.,2180.,dist));
      path+=.105*smoothstep(920.,2420.,dist)*basin+.16*sheltered;
      lit*=mix(vec3(.82,.9,1.),vec3(1.17,1.1,1.02),clamp(litFace*ledge+.19*skyView,0.,1.));
      lit*=1.+nearRidge*clamp(.87*relief,-.21,.18);
    #endif
    vec3 rgb=mix(lit,haze,clamp(path+.12*belt,0.,.94))+key*ray;
    rgb+=key*(.072*belt+.037*sunward)*drift;
    #if REGION >= 2
      float cloudHeight=REGION==3 ? 542. : REGION==5 ? 175. : 207.;
      float vapour=abs(y-cloudHeight+68.*grain-56.*fracture.g);
      float cloud=(1.-smoothstep(0.,94.,vapour))*smoothstep(.045,.39,fracture.r+.28*grain);
      rgb=mix(rgb,air*.89,cloud*(.055+.11*base)*(.34+.66*ravine));
    #endif
    vec3 fogBank=mix(haze,air,.42)+key*sunward*.16;
    float stratus=abs(y-49.-79.*fold-24.*grain);
    float settled=valley*(1.-smoothstep(2.,68.,stratus))*smoothstep(320.,980.,dist);
    rgb=mix(rgb,fogBank,settled*(.14+.35*gully)*(1.-face*.43)*(.46+.54*drift));
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
   }`}),d=l?Tm(l):null,f=d?Array.from({length:33},(e,t)=>Math.round(t*79/32)):xt(o,H?40:80);for(let t=0;t<8;t++){let n=[],r=[],i=[],a=f.length;for(let e=0;e<a;e++){let a=f[e],s=a/79,c=Tt(s);for(let l=0;l<=64;l++){let u=t*64+l,d=u%512*2*Math.PI/512,f=o[a*512+u%512]/16;n.push(298+Math.sin(d)*c,f,-123-Math.cos(d)*c),r.push(u/512,s);let p=e*65+l;if(a&&l){let e=p-64-2,t=p-1,r=p-64-1;Math.abs(n[e*3+1]-f)<=Math.abs(n[t*3+1]-n[r*3+1])?i.push(e,t,p,e,p,r):i.push(e,t,r,t,p,r)}}}let s=new tt;s.setAttribute(`position`,new b(n,3)),s.setAttribute(`uv`,new b(r,2)),s.setIndex(i);let c=new B(l?l[t].geometry:s,u),p=Array.from({length:8},()=>new ot),m=new L;for(let e=0;e<a;e++){let t=Math.min(p.length-1,Math.floor(e*p.length/(a-1))),n=Math.max(0,Math.floor((e-1)*p.length/(a-1)));for(let r=0;r<=64;r++)m.fromBufferAttribute(s.attributes.position,e*65+r),p[t].expandByPoint(m),n!==t&&p[n].expandByPoint(m)}if(c.frustumCulled=!1,c.userData.rangeCells=p,c.userData.bandStarts=Array.from({length:p.length+1},(e,t)=>Math.ceil(t*(a-1)/p.length)*64*6),d){let e=new Uint8Array(n.length/3*2);for(let n=0;n<a;n++)for(let r=0;r<=64;r++){let i=(n*65+r)*2,a=(n*512+(t*64+r)%512)*2;e[i]=d[a],e[i+1]=d[a+1]}s.setAttribute(`skyAccess`,new ce(e,2,!0)),c.userData.lod={near:c.geometry,far:s},c.userData.mirrorBands=c.userData.bandStarts,c.userData.bandStarts=l[t].bandStarts;for(let e=0;e<8;e++)p[e].union(l[t].cells[e])}c.matrixAutoUpdate=!1,c.layers.enable(2),c.renderOrder=6,e.add(c)}}function Tm(e){let t=16896,n=new Uint16Array(t),r=new Float32Array(t),i=new Float32Array(t);for(let{geometry:t}of e){let{uv:e,skyAccess:a}=t.attributes;for(let t=0;t<e.count;t++){let o=Math.round(e.getX(t)*512)%512+512*Math.round(e.getY(t)*32);n[o]++,r[o]+=a.getX(t),i[o]+=a.getY(t)}}let a=new Uint8Array(t*2);for(let e=0;e<33;e++)for(let t=0;t<512;t++){let o=t+512*e,s=n[o],c=r[o],l=i[o];for(let a=1;!s&&a<=4;a++)for(let o of[e-a,e+a]){if(o<0||o>32)continue;let e=o*512+t;s+=n[e],c+=r[e],l+=i[e]}a[2*o]=s?Math.round(c*255/s):211,a[2*o+1]=s?Math.round(l*255/s):171}return a}var Em=[[`table_mountain_1_puresky`,`snow_02`],[`kloofendal_48d_partly_cloudy_puresky`,`leaves_forest_ground`],[`kloofendal_48d_partly_cloudy_puresky`,`coast_sand_01`]];function eh(e){return Object.assign({"./terrain/asphalt_02-Diffuse.webp":ai,"./terrain/asphalt_02-nor_gl.webp":oi,"./terrain/asphalt_snow-Diffuse.webp":si,"./terrain/belfast_sunset_puresky.webp":ci,"./terrain/cliff_side-Diffuse.webp":li,"./terrain/cliff_side-nor_gl.webp":ui,"./terrain/coast_sand_01-Diffuse.webp":di,"./terrain/coast_sand_01-nor_gl.webp":fi,"./terrain/concrete_wall_004-Diffuse.webp":pi,"./terrain/concrete_wall_004-nor_gl.webp":mi,"./terrain/evening_road_01_puresky.webp":hi,"./terrain/fern.webp":gi,"./terrain/fir-bark.webp":_i,"./terrain/fir-spray.webp":vi,"./terrain/kloofendal_48d_partly_cloudy_puresky.webp":yi,"./terrain/kloofendal_overcast_puresky.webp":bi,"./terrain/leaves_forest_ground-Diffuse.webp":xi,"./terrain/leaves_forest_ground-nor_gl.webp":Si,"./terrain/marble_cliff_03-Diffuse.webp":Ci,"./terrain/marble_cliff_03-nor_gl.webp":wi,"./terrain/marble_cliff_05-Diffuse.webp":Ti,"./terrain/marble_cliff_05-nor_gl.webp":Ei,"./terrain/mossy_rock-Diffuse.webp":ea,"./terrain/mossy_rock-nor_gl.webp":ta,"./terrain/rock_face_03-Diffuse.webp":na,"./terrain/rock_face_03-nor_gl.webp":ra,"./terrain/rusty_metal_sheet-Diffuse.webp":ia,"./terrain/rusty_metal_sheet-nor_gl.webp":aa,"./terrain/snow_02-Diffuse.webp":oa,"./terrain/snow_02-nor_gl.webp":sa,"./terrain/table_mountain_1_puresky.webp":ca,"./terrain/worn_asphalt-Diffuse.webp":la})[`./terrain/${e}.webp`]}var th=[`cliff_side`,`rusty_metal_sheet`,`mossy_rock`,`marble_cliff_05`,`mossy_rock`,`marble_cliff_03`];function nh(e){e.dispose(),e.image?.close?.()}var rh,ih=[`evening_road_01_puresky`,`belfast_sunset_puresky`,`kloofendal_overcast_puresky`],ah,oh;async function sh(e,t){if(rh===e)return;let n=gu(t),r=[];function i(e){let i=e.image;return!n||i.width<4096||!i.decode||!t.initTexture||typeof createImageBitmap!=`function`||r.push((async()=>{let n;try{n=await createImageBitmap(i,{imageOrientation:e.flipY?`flipY`:`none`,colorSpaceConversion:`none`,premultiplyAlpha:`none`})}catch{return}try{e.image=n,t.initTexture(e)}finally{e.image=i,n.close()}})().catch(()=>{e.needsUpdate=!0})),e}let a=Ep(e,n,H),o=Em[e-3],s=new D,c=Math.min(n?12:4,t.capabilities.getMaxAnisotropy());async function l(t,r=!1){let i=H&&!t.startsWith(`fir-`)?new URL(Object.assign({"./scenic/asphalt_snow-Diffuse.jpg":ga,"./scenic/belfast_sunset_puresky.jpg":_a,"./scenic/brick-diff.jpg":va,"./scenic/brick-nor_gl.jpg":ya,"./scenic/cast-diff.jpg":ba,"./scenic/cast-nor_gl.jpg":xa,"./scenic/cliff_side-Diffuse.jpg":Sa,"./scenic/cliff_side-nor_gl.jpg":Ca,"./scenic/coast_sand_01-Diffuse.jpg":wa,"./scenic/coast_sand_01-nor_gl.jpg":Ta,"./scenic/concrete_wall_004-Diffuse.jpg":Ea,"./scenic/concrete_wall_004-nor_gl.jpg":eo,"./scenic/evening_road_01_puresky.jpg":to,"./scenic/headland-diff.jpg":no,"./scenic/headland-nor_gl.jpg":ro,"./scenic/kloofendal_48d_partly_cloudy_puresky.jpg":io,"./scenic/kloofendal_overcast_puresky.jpg":ao,"./scenic/leaves_forest_ground-Diffuse.jpg":oo,"./scenic/leaves_forest_ground-nor_gl.jpg":so,"./scenic/lintel-diff.jpg":co,"./scenic/lintel-nor_gl.jpg":lo,"./scenic/marble_cliff_03-Diffuse.jpg":uo,"./scenic/marble_cliff_03-nor_gl.jpg":fo,"./scenic/marble_cliff_05-Diffuse.jpg":po,"./scenic/marble_cliff_05-nor_gl.jpg":mo,"./scenic/mesa-diff.jpg":ho,"./scenic/mesa-nor_gl.jpg":go,"./scenic/moss-diff.jpg":_o,"./scenic/moss-nor_gl.jpg":vo,"./scenic/mossy_rock-Diffuse.jpg":yo,"./scenic/mossy_rock-nor_gl.jpg":bo,"./scenic/rusty_metal_sheet-Diffuse.jpg":xo,"./scenic/rusty_metal_sheet-nor_gl.jpg":So,"./scenic/shutter-diff.jpg":Co,"./scenic/shutter-nor_gl.jpg":wo,"./scenic/snow_02-Diffuse.jpg":To,"./scenic/snow_02-nor_gl.jpg":Eo,"./scenic/table_mountain_1_puresky.jpg":es,"./scenic/window-diff.jpg":ts,"./scenic/window-nor_gl.jpg":ns,"./scenic/worn_asphalt-Diffuse.jpg":rs})[`./scenic/${t}.jpg`],import.meta.url).href:eh(t),a=await s.loadAsync(i).catch(()=>s.loadAsync(i.replace(`https://cdn.jsdelivr.net/gh/`,`https://fastly.jsdelivr.net/gh/`)));if(a.wrapS=se,r||(a.wrapT=se),t===`fern`&&(a.flipY=!1),t.endsWith(`-nor_gl`)||(a.colorSpace=ut),a.anisotropy=r?2:c,!n&&!r&&a.image.width===2048&&a.image.height===2048&&typeof createImageBitmap==`function`)try{a.image=await createImageBitmap(a.image,{resizeWidth:1024,resizeHeight:1024,resizeQuality:`high`,imageOrientation:`flipY`}),a.flipY=!1,a.needsUpdate=!0}catch{}if(r&&e<3){let e=a.image;if(typeof createImageBitmap==`function`&&e.width===8192&&e.height===4096)try{a.image=await createImageBitmap(e,0,0,8192,2304,{imageOrientation:`flipY`}),a.flipY=!1,a.needsUpdate=!0}catch{}a.generateMipmaps=!1,a.minFilter=O}return a}async function u(e){let t=await Promise.allSettled(e),n=t.find(e=>e.status===`rejected`);if(n){for(let e of t)e.value?.isTexture&&nh(e.value);throw n.reason}return t.map(e=>e.value)}let d=async e=>{let[t,n]=await u([l(e+`-Diffuse`),l(e+`-nor_gl`)]);return{map:t,normalMap:n}};async function f(e,t){let n=new URL(Object.assign({"./scans/beach-color.avif":is,"./scans/beach-normal.avif":as,"./scans/crust-color.avif":os,"./scans/firn-fracture.avif":ss,"./scans/leafbed-color.avif":cs,"./scans/leafbed-normal.avif":ls,"./scans/palm-bark.avif":us,"./scans/patchwork-color.avif":ds,"./scans/powder-color.avif":fs,"./scans/powder-normal.avif":ps,"./scans/sandstone-color.avif":ms,"./scans/sandstone-normal.avif":hs,"./scans/sandstone-surface.avif":gs,"./scans/schist-color.avif":_s,"./scans/schist-normal.avif":vs,"./scans/tarmac-color.avif":ys,"./scans/tarmac-normal.avif":bs,"./scans/tarmac-surface.avif":xs})[`./scans/${e}-${t}.avif`],import.meta.url).href,r=await s.loadAsync(n).catch(e=>{if(!n.includes(`cdn.jsdelivr.net`))throw e;return s.loadAsync(n.replace(`cdn.jsdelivr.net`,`fastly.jsdelivr.net`))});return r.wrapS=r.wrapT=se,t===`color`&&(r.colorSpace=ut),r.anisotropy=c,r}async function p(e,t){if(!n||!e)return d(t);try{let[t,n,r]=await u([f(e,`color`),f(e,`normal`),e===`tarmac`||e===`sandstone`?f(e,`surface`):null]);return i(t),t.userData.surface=e,r?{map:t,normalMap:n,aoMap:r}:{map:t,normalMap:n}}catch(n){return console.warn(`Using fallback scan`,e,n),d(t)}}async function m(e){let t=await fetch(e);if(!t.ok)throw Error(`Fern download failed`);let n=await t.arrayBuffer();if(n.byteLength!==22976)throw Error(`Incomplete fern geometry`);return n}let h=async()=>{if(H){let[e,t]=await u([l(`fir-bark`),l(`fir-spray`)]);return{bark:e,sprays:t}}let e=new URL(new URL(`fern-G_2J2qh_.bin`,import.meta.url).href,``+import.meta.url).href,[t,n,r,i]=await u([l(`fir-bark`),l(`fir-spray`),l(`fern`),m(e).catch(()=>m(e.replace(`https://cdn.jsdelivr.net/gh/`,`https://fastly.jsdelivr.net/gh/`)))]);return{bark:t,sprays:n,fern:r,data:i}},g=o?.[0]||(n||H?ih[e]:null),_=async(e,t)=>{if(!U[e])try{U[e]=await p(e===`paving`?`tarmac`:null,t)}catch(e){console.warn(`Using standard material`,t,e)}},v=H?_(`concrete`,`concrete_wall_004`):Promise.all([async function(){if(!n||e===3||U.understory)return;let t=new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@2b4972a98b557760d220f0215586bde5df9f17db/assets/understory-BJ_7oLky.avif`,``+import.meta.url).href;try{let e=await s.loadAsync(t);e.flipY=!1,e.colorSpace=ut,e.anisotropy=4,U.understory={map:e}}catch{console.warn(`Falling back to blade geometry`)}}(),_(`paving`,`asphalt_02`),_(`concrete`,`concrete_wall_004`)]),y=e===3?`asphalt_snow`:`worn_asphalt`,b=await Promise.allSettled([g?l(g,!0):null,o?p([`powder`,`leafbed`,`beach`][e-3],o[1]):null,e===2||e===4?h():null,p(e===0?`sandstone`:e===5||e===2?`schist`:null,th[e]).catch(t=>{if(H||e===1)throw t;return d(`rock_face_03`)}),n?f(e===3?`crust`:`patchwork`,`color`).catch(()=>l(y+`-Diffuse`)):l(y+`-Diffuse`),Cm(e,n),!H&&e!==1&&e!==4?d(`rusty_metal_sheet`):null,n&&e===3?f(`firn`,`fracture`).catch(()=>null):null,n&&e===5?f(`palm`,`bark`).catch(()=>null):null]);for(let e of b)e.status===`rejected`&&console.warn(`Using standard terrain`,e.reason);rh=b.every(e=>e.status===`fulfilled`)?e:void 0;for(let e of[ah,oh?.bark,oh?.sprays,oh?.fern,...Object.values(U.local||{}),...Object.values(U.vault||{}),...Object.values(U.steel||{}),...Object.values(U.bridgeSteel||{}),U.wear,U.range?.field,U.firn,U.palm])e&&nh(e);let[x,S,C,w,T,E,k,A,j]=b.map(e=>e.value);return U.firn=A,U.palm=j,U.bridgeSteel=k,U.range=E,ah=x,U.local=S,oh=C,U.vault=e===1?null:w,U.steel=e===1?w:null,U.wear=T,await Promise.all([v,a]),{uploads:Promise.all(r)}}async function ch(e,t){let n=await fetch(`/api/`+e,t?{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t),keepalive:!0}:{});if(!n.ok)throw Object.assign(Error(`Request failed`),{status:n.status});return n.json()}var lh=()=>ch(`session`),uh=(e,t,n)=>ch(`login`,{handle:e,guest:t,...n}),dh=(e,t,n,r)=>ch(`shop`,{handle:e,item:t,action:n,kit:r}),fh=(e,t,n,r,i)=>ch(`start`,{handle:e,id:t,course:n,kit:r,difficulty:i}),ph=()=>ch(`logout`,{}),mh=e=>`wfPending:`+e,hh=null,gh=[],_h=``;function vh(){try{localStorage.setItem(mh(_h),JSON.stringify(gh))}catch{}}var yh;function bh(e=0){yh=e;let t=e?V(e===401?`세션 만료 · 새로고침`:`저장 대기 · 재시도`):``,n=document.querySelector(`#sync`);n.textContent=t,n.hidden=!t}var xh;function Sh(e,t){xh=t,_h=e;try{gh=JSON.parse(localStorage.getItem(mh(_h)))||[]}catch{gh=[]}gh.length&&wh()}function Ch(e,t){if(!_h)return;gh.length>1&&!gh.at(-1).race&&gh.at(-1).state.kit===e.kit&&gh.pop();let{wins:n,records:r,...i}=e;return gh.push({handle:_h,state:structuredClone(i),race:t}),vh(),wh()}function wh(){return hh||=(async()=>{try{for(;gh.length;){let e;try{e=await ch(`save`,gh[0])}catch(e){if(e.status!==403||gh[0].state?.difficulty!==void 0)throw e;gh.shift(),vh();continue}gh[0].race&&xh?.(e,gh[0].race.id),gh.shift(),vh()}return bh(),!0}catch(e){return bh(e.status||500),!1}})().finally(()=>hh=null)}function Th(){_n(()=>bh(yh)),document.querySelector(`#sync`).onclick=async()=>{yh===401?location.reload():await wh()},addEventListener(`online`,()=>wh())}var Eh=e=>Math.floor(e/6e4)+`:`+String(Math.floor(e/1e3)%60).padStart(2,`0`)+`.`+String(e%1e3).padStart(3,`0`);function eg(e,t,n,r,i){let a={mine:!1,course:r,order:`fast`,page:0},o=e.querySelector(`.timings`),s=e.querySelector(`.pageNumber`),c=e.querySelector(`[data-list=prev]`),l=e.querySelector(`[data-list=next]`),u=0,d=async()=>{let r=++u;c.disabled=l.disabled=!0,o.textContent=V(`기록을 불러오는 중…`),s.textContent=a.page+1;for(let t of e.querySelectorAll(`[data-course]`))t.setAttribute(`aria-pressed`,+t.dataset.course===a.course);let d=i[a.course];e.querySelector(`.recordBest`).textContent=a.course<0?V(`전체 서킷`):d?V(`내 최고 `)+Eh(Math.round(d.race*1e3))+`　/　LAP `+Eh(Math.round(d.lap*1e3)):V(`개인 기록 없음`);for(let t of e.querySelectorAll(`[data-list=all],[data-list=mine]`))t.setAttribute(`aria-pressed`,t.dataset.list===`mine`===a.mine);try{await wh();let i=await ch(`records`,{...a,handle:t});if(r!==u)return;e.scrollTop=0,s.textContent=a.page+1+` / `+i.pages+`　·　`+i.total+V(`건`),c.disabled=!a.page,o.scrollTop=0,l.disabled=!i.more,o.textContent=``,i.runs.length||(o.textContent=V(`아직 완주 기록이 없습니다.`));for(let e of i.runs){let r=document.createElement(`div`);r.className=`timing`+(e.handle===t?` self`:``);let i=!a.mine&&e.position>0&&e.position<=3;r.innerHTML=`<span class="rank">${i?n(`cup`):``}${a.mine?hn(e.place):e.position??`—`}</span>
       <strong></strong><span>${gf[e.kit][0]}</span>
       <span>${mf[e.course][0]}</span><time>${new Date(e.finished_at*1e3).toLocaleString(`sv-SE`).slice(2,16)}</time>
       <b>${Eh(e.finish_ms)}</b><b>${Eh(e.best_lap)}</b>`,i&&r.firstChild.classList.add(`trophy`+e.position),r.querySelector(`strong`).textContent=e.handle,r.querySelector(`strong`).title=e.handle,o.append(r)}}catch{r===u&&(o.textContent=V(`기록을 불러오지 못했습니다. 다시 선택해 주세요.`))}};for(let t of e.querySelectorAll(`[data-course]`))t.onclick=()=>{a.course=Number(t.dataset.course),a.page=0,d()};e.querySelector(`[name=order]`).onchange=e=>{a.order=e.target.value,a.page=0,d()};for(let t of e.querySelectorAll(`[data-list]`))t.onclick=()=>{let n=t.dataset.list;n===`next`?a.page++:n===`prev`?a.page--:(a.mine=n===`mine`,a.page=0,e.querySelector(`[name=order]`).value=a.order=a.mine?`latest`:`fast`,e.querySelector(`.rankNote`).textContent=a.mine?V(`왼쪽 순위는 해당 경기의 최종 순위입니다.`):V(`코스별 개인 최고 기록에 순위를 표시합니다.`)),d()};d()}var tg=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/horizons-Dv4WRu-E.webp`,ng=new URL(`echo-k-NSuGvU.jpg`,import.meta.url).href,rg=new URL(`iron-valley-B5MLL16-.jpg`,import.meta.url).href,ig=new URL(`storm-ridge-C8wL2HHh.jpg`,import.meta.url).href,ag=new URL(`prism-ice-CSCSOLby.jpg`,import.meta.url).href,og=new URL(`echo-woods-Kq6R9DqW.jpg`,import.meta.url).href,sg=new URL(`azure-coast-utqrcfc0.jpg`,import.meta.url).href,cg=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/tempest-DATEdtcw.webp`,lg={gas:[`가속`,`KeyW`],brake:[`제동`,`KeyS`],left:[`왼쪽`,`KeyA`],right:[`오른쪽`,`KeyD`],drift:[`드리프트`,`Space`],boost:[`니트로`,`Shift`],fire:[`주무기`,`KeyF`],rocket:[`로켓`,`KeyE`],item:[`아이템`,`KeyQ`],look:[`후방 확인`,`KeyC`],weapon:[`다음 무기`,`KeyR`],center:[`조준 초기화`,`KeyH`],aimLeft:[`조준 ←`,`KeyJ`],aimRight:[`조준 →`,`KeyL`],aimUp:[`조준 ↑`,`KeyI`],aimDown:[`조준 ↓`,`KeyK`]};vn(lg,[0]);var ug={ArrowLeft:`left`,ArrowRight:`right`,ArrowUp:`gas`,ArrowDown:`brake`},dg=()=>Object.fromEntries(Object.entries(lg).map(([e,[,t]])=>[e,t])),fg=e=>/^Shift(Left|Right)$/.test(e)?`Shift`:e,pg=e=>e.replace(/^Key|^Digit/,``).toUpperCase();function mg(e,t){return ug[t]??Object.keys(e).find(n=>e[n]===fg(t))}var hg=e=>/^(Key[A-Z]|Space|Shift|Digit[09]|Numpad[0-9]|Comma|Period|Slash|Semicolon|Quote|BracketLeft|BracketRight|Minus|Equal)$/.test(e)&&e!==`KeyM`;function gg(e){let t=dg();if(!e)return t;for(let n of Object.keys(t)){if(!hg(e[n]))return dg();t[n]=e[n]}return new Set(Object.values(t)).size===Object.keys(t).length?t:dg()}function _g(e,t,n){let r=fg(n);if(!hg(r)||!Object.hasOwn(lg,t))return!1;let i=mg(e,r);return i&&(e[i]=e[t]),e[t]=r,!0}var vg=`wreckfang.touch.v1`;function yg(e){let t=(e,t,n,r)=>Number.isFinite(e)?Math.max(t,Math.min(e,n)):r;return{size:t(e?.size,85,125,100),lift:t(e?.lift,0,100,0),right:e?.right===!0,dragFire:e?.dragFire===!0}}function bg(e){try{localStorage.setItem(vg,JSON.stringify(yg(e)))}catch{}}function xg(e,t,n,r){let i=e-n.box.left-n.box.width/2,a=r.buttons?Math.abs(i)<3||n.direction&&Math.sign(i)!==n.direction&&Math.abs(i)<7?0:Math.sign(i):function(e,t,n){let r=(e-t.left)*2/t.width-1,i=Math.max(0,(Math.abs(r)-.055)/.49);return i?Math.sign(r)*Math.min(1,i**(100/n)):0}(e,n.box,r.steering);a&&(n.direction=Math.sign(a));let o=n.y-t,s=Math.max(35,Math.min(52,(n.box.height||84)*.5));n.drift=n.key===`drift`||o>=s*(n.drift?.47:1);let c=n.drift?{drift:!0}:{};return(n.key!==`drift`||Math.abs(e-n.x)>=10)&&(c.steer=a),c}var Sg=class{reset(){this.direction=0,this.duration=0,this.braking=!1,this.tap=0,this.tapTime=0,this.lastTurn=0,this.turnTime=0}constructor(){this.reset()}tapDirection(e){this.tap=e,this.tapTime=e?.085:0}sample(e,t,n,r){let i=e.player,a=t.steer??(this.tapTime>0?this.tap:+!!t.right-!!t.left);this.tapTime=Math.max(0,this.tapTime-r);let o=Math.sign(a);this.turnTime=o?.4:Math.max(0,this.turnTime-r),o&&(this.lastTurn=o),(o!==this.direction||!o||i.dead)&&(this.duration=0),this.direction=o,this.duration+=r;let s=n.steering/100,c=a;if(n.buttons&&o&&!t.drift){let e=o*i.side<-1?1:Math.min(1,this.duration*s/.275);c*=1-(1-.46*s)*(1-e)**2}let l=n.assist&&!t.drift&&!i.dead&&e.t>=0;if(l){let t=e.track.at(i.s),n=e.track.at(i.s+i.v*.14),r=(t.k*.65+n.k*.35)*i.v**2/(50*i.grip*t.traction);(!o||o*r>0)&&(c+=Math.max(-.55,Math.min(.55,r*.64))*(1-Math.abs(c))),o||(c-=Math.max(-.56,Math.min(.56,i.side*.085)))}let u=l&&n.automatic&&!t.boost&&!t.brake?e.corner(i):null;return this.braking=!!u&&(u.brake||this.braking&&u.distance>-5&&i.v>u.speed),{...t,touch:!0,turnIntent:this.turnTime>0?this.lastTurn:0,steer:Math.max(-1,Math.min(1,c)),gas:t.gas&&!this.braking,brake:t.brake||this.braking}}};function Cg(e,t,n,r,i,a,o=!1){let s=Math.hypot(e,t)/Math.max(5,n),c=Math.min(1,Math.max(0,(s-.11)/.78)),l=(.81+1.65*c*c*(3-2*c))*a/100*(o?.79:1);return{x:e*l/Math.min(r,810),y:t*l*.69/Math.min(i,650)}}var wg=class{sources=new Map;held={};automatic=!1;press(e,t){this.sources.set(e,t),this.merge()}release(e){this.sources.delete(e)&&this.merge()}reset(e=!1){for(let[t,n]of this.sources)e&&n.gas||this.sources.delete(t);this.merge()}merge(){let e=this.held;for(let t in e)delete e[t];for(let t of this.sources.values())Object.assign(e,t);(this.automatic||e.boost)&&(e.gas=!0),e.brake&&(e.gas=!1,e.boost=!1)}},Tg=(e,t)=>e===6?[-1.593,.56,t.axle]:[-t.axle,t.axle],Eg=1448738,e_=6318707,t_=592911,n_=[-1,1];function r_(e,t,n,{box:r,beam:i,face:a,cyl:o,add:s,accent:c}){let l=[1,4,5,6].includes(e),u=e>=3&&e<=5,d=[2.35,2.31,2.315,2.287,2.284,2.318,2.34,2.285][e],[f,p]=n.exhaust,m=l?.36:e===3?.15:.207,h=l?.518:e===3?.29:.447,_=Tg(e,n),v=[[-2.01,.86,.105],[_[0],1,.167],[_[0]+.52,1.06,0],[_[1]-.49,1.06,0],[_[1],1,.173],[d-.15,.84,.144]];for(let o of n_){let c=([e,t,n],r,i)=>[o*(h*t+r*.057),m+n+i*.063,e];for(let e=1;e<v.length;e++){let t=v[e-1],n=v[e];for(let e of n_)a([c(t,e,-1),c(n,e,-1),c(n,e,1),c(t,e,1)],Eg,`trim`),a([c(t,-1,e),c(t,1,e),c(n,1,e),c(n,-1,e)],3422529,`trim`);l||a([c(t,1,-1),c(n,1,-1),[0,m+n[2]-.06,n[0]],[0,m+t[2]-.06,t[0]]],Eg,`trim`)}l&&i([o*h,m,_[0]+.52],[-o*h,m,_[1]-.49],.038,e_);let u=o*f,g=e===3?.079:e===2||l?.102:.086;i([o*h*.68,m+.082,.93],[u,p,d-.15],g*.79,8414283);let y=(e,n)=>s(new ne(n.map(([e,t])=>new re(e*g,t)),t?12:32),e,u,p,d,Math.PI/2);if(y(e_,[[.8,-.22],[.97,-.155],[.97,.02]]),y(4208961,[[.97,.02],[1.115,.051],[1.115,.122]]),y(l?0xae754a:6453143,[[1.115,.122],[1.09,.146]]),y(0xd4ced0,[[1.09,.146],[1.04,.157],[.945,.157],[.89,.145]]),y(1512983,[[.89,.145],[.83,.041],[.77,-.066],[0,-.066]]),!t){y(9273464,[[1.115,.076],[1.161,.081],[1.16,.087],[1.115,.091]]),y(5390410,[[.89,.141],[.816,.135],[.77,.108]]);for(let e=0;e<18;e++){let t=(e,t)=>[u+g*(.82+.035*t)*Math.cos(e*Math.PI/9),p+g*(.82+.035*t)*Math.sin(e*Math.PI/9),d+.093+.032*t];a([t(e,0),t(e+.47,0),t(e+.47,1),t(e,1)],1578266,`trim`)}}if(i([u,p+g*.87,d-.09],[o*h,m+.22,d-.19],.019,e_),l){let e=n.axle+.55;r(Eg,o*.94,.418,e,.328,.494,.034),r(9849136,o*.94,.233,e+.018,.309,.029,.006)}}i([0,m+.084,_[0]],[0,m+.084,n.axle],.059,e_);for(let a of _){let d=e===5&&a<0?.371:n.rim;r(Eg,0,m+.169,a,h*2.1,.095,.13),o(3553854,0,d,a,.054,n.width*2,`x`,`trim`,10),a>0&&(o(3553082,0,d,a,l?.171:.126,.29,`z`,`trim`,12),o(e_,0,d,a+.15,l?.139:.094,.019,`z`,`trim`,12));for(let e of n_){let r=e*(n.width-.14);for(let t of n_)i([e*h,m+.095,a+t*.318],[r,d-.075,a],.031,e_),u&&i([e*h*.82,d+.144,a+t*.182],[r,d+.081,a],.022,Eg);if(!l)continue;let o=e*.673;if(i([o,d-.106,a+.086],[o,d+.314,a+.086],.046,0xa96d36),i([o,d+.312,a+.086],[e*h,d+.23,a],.043,e_),t||a<0&&!u)continue;let f=Array.from({length:61},(e,t)=>{let n=t/60,r=12*Math.PI*n;return new L(.078*Math.cos(r),.334*n,.078*Math.sin(r))});s(new g(new Se(f),60,.013,5),c,o,d-.056,a+.086)}}if(!u&&e!==6)for(let e of n_){let t=(e>0?n.rear:n.front)[1]-.083,a=e>0?2.113:-2.102;r(t_,0,t,a,1.33,.361,.138);for(let n=-4;n<=4;n++)r(n%2?e_:4540756,0,t+n*.034,a+.076*e,1.27,.012,.015);for(let n of n_)r(e_,n*.578,t,a+.09*e,.032,.399,.026),i([n*.69,t-.185,a+.104*e],[n*.27,t+.169,a+.104*e],.022,4540755)}return d+.157}function i_(e,t,n){let r=new Map,i=17;return e.traverse(e=>{if(e.parent.name===`muzzle`||e.material!==t.paint&&e.material!==t.trim)return;let{position:a,color:o}=e.geometry.attributes,s=e.parent.position,c=e.parent.scale;for(let e=0;e<a.count;e++){let t=a.getX(e)*c.x+s.x,l=a.getY(e)*c.y+s.y,u=a.getZ(e)*c.z+s.z,d=Math.round(t*100)*1048576+Math.round(l*100)*1024+Math.round(u*100),f=r.get(d);f===void 0&&(f=r.size,r.set(d,f),i=Math.imul(i^d,16777619)),n(f,t,l,u,o.array,3*e)}}),i}function a_(e,t,n){if(!n)return;let r=atob(n[1]);i_(e,t,(e,t,n,i,a,o)=>{if(e>=r.length*2)return;let s=.386+.614*(r.charCodeAt(e>>1)>>(e&1)*4&15)/15;a[o]*=s,a[o+1]*=s,a[o+2]*=s})}var{sin:K,cos:o_,PI:q,abs:s_,sqrt:c_,max:l_}=Math,u_=z.lerp,d_=z.smoothstep,f_=(e,t)=>Math.exp(-((e/t)**2)),p_=592913,J=2106411,m_=0xa1abb6,h_=2701130,g_=[-1,1];function __({add:e,body:t},n){return{patch:function(r,i,a,o=t,s=`paint`){n&&(r=Math.ceil(r*.58),i=Math.ceil(i*.58));let c=new tt,l=[],u=[];for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){l.push(...a(t/r,e/i));let n=e*(r+1)+t,o=n+r+1;t<r&&e<i&&u.push(n,o,n+1,o,o+1,n+1)}c.setAttribute(`position`,new b(l,3)),c.setIndex(u),c.computeVertexNormals(),e(c,o,0,0,0,0,0,0,s)},line:function(t,r,i=p_,a=`trim`,o=16){n&&(o=Math.max(3,Math.ceil(o*.5)));let s=new Se(Array.from({length:o+1},(e,n)=>new L(...t(n/o))));e(new g(s,o,r,n?4:7,!1),i,0,0,0,0,0,0,a)}}}function v_(e,t,n){let{body:r,stripe:i,add:a,box:o,cyl:s,beam:c,finish:l,shell:u,part:d,decal:f,number:m}=n,{patch:h,line:g}=__(n,t),{axle:_,rim:v,front:y,rear:b}=_f[e],x=e===1,S=e===7,[C,w,T,E,D,O]=x?[-.95,-.51,.44,.57,2.015,.84]:S?[-1.03,-.31,1.24,1.78,1.617,.77]:[-1.012,-.083,.609,1.69,1.386,.644],k=v+(x?.092:.058),A=_-k,j=x?.53:S?.328:.269,M=e=>(x?1.283:S?1.018:.965)+.048*e+.04*f_(e+1.47,.52)-.079*d_(-e,1.54,2.3),N=t=>(x?1.063:S?.992:1.012)+(x?.126:.166)*f_(s_(t)-_,.536)-.048*d_(s_(t),1.73,2.3)+(e===0?.058*f_(t-1.59,.61)-.048*f_(t-.22,.68):0),P=e=>(x?.076:.132)*f_(s_(e)-_,.63),F=(t,n)=>M(n)+P(n)*f_(s_(t)-.82,.211)+.038*(1-t*t)+(e===0?.071*f_(s_(t)-.87,.129)*f_(n-1.7,.626)-.044*f_(n-1.86,.4)*f_(t,.61):0),I=(e,t,n=0)=>[N(t)*e,F(e,t)+n,t],ee=e=>s_(s_(e)-_)<k-1e-6?v+c_(l_(0,k**2-(s_(e)-_)**2)):j,te=(t,n,r,i=0,a=ee(n))=>{let o=1-r;return[t*(N(n)+i+.028*K(q*r)-.066*o*o-.027*f_(r-.26,.159)-(e===0?.082*f_(n-.44,.49)*f_(r-.41,.29):0)),u_(a,F(1,n),r),n]},ne=(e,t,n)=>{let r=u_(e?E:C,e?T:w,n),i=(e?1:-1)*(.069*(1-t*t)+.052*K(q*n));return[t*u_(N(r)*.875,O,n),u_(F(t*.875,r),D-.047*t*t,n)+.034*K(q*n),r+i]},re=(e,t,n)=>{let r=ne(!1,e,n),i=ne(!0,e,n),a=u_(r[2],i[2],t);return[e*(u_(N(a)*.875,O,n)+.03*K(q*n)),u_(F(.875,a),D-.047,n)+.034*K(q*n)+.039*K(q*t)*n,a]};o(p_,0,j+.163,0,1.42,.327,4.41,.07),o(J,0,M(-1.4)-.184,-1.413,1.26,.244,1.41,.067);for(let e=-4;e<=4;e++)o(p_,.127*e,M(-1.47)-.055,-1.46,.051,.054,.774);for(let e of g_){for(let t of g_){let n=(n,r=0,i=0)=>{let a=t*_+(k+r)*o_(q*n),o=v+(k+r)*K(q*n);return[e*(N(a)-.057+i+.06*K(q*n)),o,a]};if(h(36,4,(e,t)=>n(e,.046*t,.019*K(q*t)),x?J:r,x?`trim`:`paint`),h(36,1,(e,t)=>n(e,0,-.38*t),p_,`trim`),g(e=>n(e,0,.008),.017),x||S)for(let e=1;e<10;e++)s(m_,...n(e/10,.024,.039),.011,.018,`x`,`trim`,8);h(36,10,(t,r)=>{let i=n(t),a=te(e,i[2],r,0,i[1]);return a[0]=u_(i[0],a[0],d_(r,0,.62)),a}),h(5,9,(n,r)=>te(e,t*u_(_+k,2.251,n),r,0,j))}o(J,e*1.004,j-.007,0,.176,.122,2*A+.07,.045),o(x?m_:r,e*1.081,j-.027,0,.046,.037,A*2,.012,`paint`);for(let t of g_)for(let n of g_){let r=t*_+n*k;h(5,3,(t,n)=>[e*(N(r)-.065-.37*n),u_(j,v,t),r],p_,`trim`)}h(6,64,(t,n)=>I(e*u_(.854,1,t),u_(-2.25,2.25,n))),h(24,12,(t,n)=>re(e,t,n),h_,`glass`);for(let[t,n]of[[0,.039],[x?.925:S?.889:.786,1]])h(6,14,(r,i)=>{let a=re(e,u_(t,n,r),i);return a[0]+=e*.012,a});for(let t of[0,1])g(n=>re(e,n,t),.018);g(t=>re(e,t,.018),.007,m_);for(let t of[0,x?.93:S?.55:.654,1])g(n=>re(e,t,n),t===0?.041:.029,t===0?r:p_);o(J,e*.81,M(0)-.116,0,.136,.199,1.89,.02)}for(let e of[!1,!0]){h(28,14,(t,n)=>ne(e,2*t-1,n),h_,`glass`);for(let t of[0,1])g(n=>ne(e,2*n-1,t),.021)}for(let e of g_)g(t=>ne(!1,e*.45-.36+.74*t,.083+t*.091),.011);let ie=(e,t)=>[O*e,D-.047*e*e+.039*K(q*t),u_(w,T,t)+.069*(1-e*e)*(2*t-1)];h(24,18,(e,t)=>ie(2*e-1,t));for(let e of g_)g(t=>ie(e*.96,t),.012,J),g(t=>ie(e,t),.029,r,`paint`),x||h(5,16,(t,n)=>{let r=ie(e*(.079+.18*t),n);return r[1]+=.005,r},i);if(h(32,6,(e,t)=>I((2*e-1)*.879,u_(C-.17,C+.015,t))),x){o(p_,0,.867,1.386,1.812,.085,1.68,.034);for(let e=-6;e<=6;e++)o(J,.123*e,.922,1.419,.049,.046,1.51);o(r,0,1.124,.612,1.941,.493,.093,.023,`paint`),o(r,0,1.102,2.18,1.916,.534,.147,.039,`paint`);for(let e of g_)o(p_,e*.899,1.114,1.4,.081,.474,1.66),c([e*.824,1.321,.709],[e*.824,1.95,.709],.056,J),c([e*.824,1.938,.709],[e*.861,1.39,1.738],.054,J),c([e*.824,1.297,.72],[-e*.824,1.907,.72],.029,m_),g(t=>I(e*.89,u_(.69,2.215,t)),.042);c([-.82,1.95,.71],[.82,1.95,.71],.053,J),a(new p(.361,.144,12,36),p_,0,1.074,1.418,q/2),s(m_,0,1.09,1.418,.232,.229,`y`),s(J,0,1.156,1.418,.209,.137,`y`);for(let e of g_)c([e*.552,.931,1.007],[-e*.541,1.004,1.858],.023,0xcf471c);o(p_,0,2.052,-.409,1.444,.099,.137,.021);for(let e=-9;e<=9;e++)o(0xffecc3,e*.072,2.052,-.484,.055,.044,.01,0,`light`)}else{h(36,14,(e,t)=>I((2*e-1)*.879,u_(E-.007,2.25,t)));for(let e of g_)h(4,8,(t,n)=>I(e*(.065+.15*t),u_(E+.072,2.25,n),.006),i)}if(!x)for(let e of g_){let t=(t,n,r=0)=>I(e*(.323+t*(.24-.038*n)),u_(E+.092,2.188,n),r);h(8,8,(e,n)=>t(e,n,.009),p_,`trim`);for(let e=0;e<5;e++)h(6,2,(n,r)=>t(n,(e+.08+.78*r)/5,.014+.024*r*(.72+.28*K(n*q))),J,`trim`);g(e=>t(e,.991,.018),.007,m_,`trim`,8)}if(S){o(r,0,1.676,.13,.72,.115,.549,.055,`paint`),o(p_,0,1.672,-.149,.621,.067,.047,.019);for(let e of g_)c([e*.173,1.646,-.171],[e*.173,1.696,-.171],.011,m_);for(let e of g_)for(let t of[-_,_])o(p_,e*.959,.297,t+.493,.346,.367,.036,.011,`trim`,.097)}if(x)for(let e of g_)c([e*.75,.58,-2.374],[e*.576,1.186,-2.389],.047,J),c([e*.928,.431,-.77],[e*1.209,.431,-.648],.044,m_),c([e*1.209,.431,-.648],[e*1.209,.431,.688],.055,m_),c([e*1.209,.431,.688],[e*.928,.431,.735],.044,m_);if(x&&c([-.576,1.186,-2.389],[.576,1.186,-2.389],.048,J),e===0){if(!t){let e=(e,t,n)=>{let r=e*(.028+.016*K(q*t))*(1-.93*n)*K(q*t),i=.121+.274*t+.065*n,a=ie(r/O,(i-w)/(T-w));return a[1]+=.006+(.138*t+.025)*K(q*t)*n,a};for(let t of g_)h(14,5,(n,r)=>e(t,n,r),J,`trim`),g(n=>e(t,n,0),.0065,p_,`trim`,11)}let e=(e,t,n)=>{let r=ne(!0,(2*e-1)*(.47-.044*(1-t)),.832+.115*t);return r[1]+=.013+n,r[2]+=.006+n*.41,r};h(18,3,(t,n)=>e(t,n,0),p_,`trim`),h(20,2,(t,n)=>e(.054+.892*t,.23+.46*n,.005),9636615,`light`),g(t=>e(t,.78,.004),.008,J,`trim`,14);for(let e of g_){let t=(t,n)=>{let r=ne(!0,e*(1-.177*n),t),i=K(q*t);return r[1]+=.008+.087*i*(1-n*n),r[0]+=e*.041*i*(1-n),r};h(18,6,t),g(e=>t(e,1),.011,p_),h(18,2,(n,r)=>{let i=t(n,0);return i[0]-=e*.041*r*K(q*n),i[1]-=r*(.014+.087*K(q*n)),i},J,`trim`)}}l(u);for(let t of g_){h(24,12,(e,n)=>te(t,u_(-A,A,e),n,0,j));for(let e of g_)g(n=>te(t,e*(A-.055-.081*n),n,.002,j),.007);for(let e of[.13,.182,.782])g(n=>te(t,u_(-A,A,n),e,.004,j),e===.13?.019:.006,e===.182?i:J);if(e===0){let e=(e,n,r=0)=>{let i=.155+.27*n+.058*K(n*q),a=A-.062-i*(1-e)-.071*n;return te(t,a,.19+.53*n,r+.012+.054*e*K(q*n),j)};h(9,12,e,p_,`trim`),h(4,14,(t,n)=>e(1-.14*t,n,.009+.033*K(q*n)*K(q*t)),r),g(t=>e(.02,t,.009),.009,J,`trim`,12);for(let t=1;t<5;t++){let n=t/5;h(6,2,(t,r)=>e(.09+t*.74,n+.04*(r-.5),.006+.017*r),J,`trim`)}}let n=te(t,A-.316,.842,.014,j);o(p_,...n,.045,.058,.218,.022),o(m_,n[0]+t*.02,n[1]+.011,n[2],.036,.024,.157,.009);let a=M(-.56)+.123;c([t*.887,a-.115,-.45],[t*1.119,a,-.503],.024,J);let s=(e,n,r=1)=>{let i=2*q*e,o=r*Math.cos(n*q*.5),s=o*Math.cos(i);return[t*(1.157+s*.147),a+o*.071*Math.sin(i)+s*.012,-.422-.17*Math.sin(n*q*.5)+s*.027]};if(h(24,7,s,r,`paint`),g(e=>s(e,0),.011,p_,`trim`,22),h(24,4,(e,t)=>{let[n,r,i]=s(e,0,.93*(1-t));return[n,r,i+.006*t]},7965849,`glass`),g(e=>s(.71+.31*e,.41),.008,J,`trim`,9),g(e=>s(.91+.18*e,.43,1.025),.005,0xffaf39,`light`,8),S)for(let e=0;e<3;e++)h(3,10,(n,r)=>te(t,-.681+.152*e+.104*n+.46*r,.226+.751*r,.011,j),e===1?0xff4718:i);f(d(t>0?`right`:`left`,t,j+.261,0),m,.391,.249,t*(x?.098:.05),x?.12:.061,0,t*q/2)}h(36,20,(e,t)=>I((2*e-1)*.875,u_(-2.25,C-.169,t)));for(let n of g_)if(g(e=>I(n*.855,u_(-2.25,C-.17,e)),.008),h(6,20,(e,t)=>I(n*(.06+e*.168),u_(-2.25,C-.17,t),.006),i),h(6,8,(e,t)=>I(n*(.31+e*.219),-1.861+.53*t,.009),p_,`trim`),e===0&&!t){let e=(e,t,r)=>I(n*(.31+e*.219),-1.861+.53*t,r);for(let t of[0,1])h(3,15,(n,r)=>e(t+(t-.5)*.13*n,r,.011+.016*K(n*q)),r);for(let t=0;t<6;t++)h(9,4,(n,r)=>e(.028+n*.944,(t+.14+.735*r)/6,.012+(.013+.023*r)*K(q*n)),J,`trim`),g(n=>e(.028+n*.944,(t+.875)/6,.014+.036*K(q*n)),.004,6910842,`trim`,8)}else for(let e=0;e<6;e++)g(t=>I(n*(.32+t*.201),-1.805+.079*e,.029),.016,J,`trim`,5);d(`hood`,0,M(-1.55),-1.57);for(let n of g_){let l=n===1,u=n*2.25,_=l?b[1]:y[1],v=l?b[0]:y[0],C=(e,t,r=0)=>[u_(N(u),te(1,u,t,0,j)[0],e**4)*e,u_(j,F(e,u),t),n*(2.25+.069*K(q*t)*(1-e*e)+r)];if(l&&e===0){y_({patch:h,line:g,box:o,cyl:s,body:r,stripe:i,deck:I,id:t}),f(d(`rear`,0,_,u),`WF `+m,.425,.118,0,.662-_,.161);continue}if(h(44,16,(e,t)=>C(2*e-1,t)),o(J,0,j+.009,n*2.237,2.104,.108,.295,.049),o(x?m_:r,0,j-.017,n*2.373,2.023,.024,.055,.009,`paint`),S&&!l)for(let e of[-.383,-.128,.128,.383]){s(p_,e,.788,-2.391,.138,.156,`z`),s(m_,e,.788,-2.474,.128,.026,`z`),s(0xffefbb,e,.788,-2.495,.103,.021,`z`,`light`);for(let t of[-1,0,1])o(J,e+.052*t,.788,-2.512,.007,.171,.007)}if(l){g(e=>C(1.981*e-.99,.956,.009),.012,J);for(let e of g_)g(t=>C(e*.834,.488+t*.456,.008),.008),o(J,e*.818,j+.157,2.295,.271,.095,.078,.03),o(0xa51209,e*.818,j+.168,2.341,.199,.029,.019,.006,`light`);if(!x&&!S)for(let e of g_)h(6,10,(t,n)=>C(e*(.065+.15*t),u_(.637,1,n),.006),i),o(J,e*.937,_+.013,2.28,.103,.246,.153,.049);let e=(e,t)=>[(2*e-1)*.963,_+(t-.5)*.234,2.332-.026*(2*e-1)**4];h(32,5,e,p_,`trim`),o(3422785,0,-.036+_,2.344,.617,.188,.044,.014),o(p_,0,_-.036,2.363,.591,.169,.012);for(let e of g_)if(o(m_,e*.234,_+.072,2.352,.092,.014,.023),o(0xffe5bc,e*.234,_+.064,2.362,.061,.006,.012,0,`light`),!t){for(let t of g_)s(m_,e*.246,_-.036+t*.058,2.374,.007,.006,`z`,`trim`,6);if(!x)for(let t of[.832,.881])g(n=>C(e*n*.091,t+.041*n,.014),.009,m_,`trim`,5)}for(let t of[0,1])h(32,2,(n,r)=>{let i=e(n,t);return i[2]-=r*.097,i},J,`trim`),g(n=>e(n,t),.012,J,`trim`,28);o(p_,0,j+.054,2.243,1.38,.236,.151,.049);for(let e of g_)o(p_,e*.953,_,2.268,.038,.221,.079,.018);let n=(e,t)=>{let n=s_(e),r=n**4,i=.029*o_(q*t)+.021*K(q*t);return[e*(1.017-.041*t*t),_-.13-.082*t-.029*r+.026*f_(n-.77,.155),2.344+i-.071*r-.041*f_(n-.63,.14)]};h(34,5,(e,t)=>n(2*e-1,t),r,`paint`),g(e=>n(e*2-1,0),.009,5132886,`trim`,28);let a=(e,t)=>[e*(.647-.12*t),u_(_-.206,j+.082,t)+.024*e*e,2.342-.019*t-.038*e*e];h(18,3,(e,t)=>a(e*2-1,t),526862,`trim`);for(let e of g_){g(t=>a(e,t),.021,J,`trim`,7);let t=(t,n)=>[e*(.819+.142*t+.041*n),_-.159-(_-j-.246)*n-.017*t,2.347-.071*t-.035*n];h(9,3,(e,n)=>t(2*e-1,n),p_,`trim`),g(e=>t(1,e),.025,r,`paint`,8);for(let e=1;e<=3;e++)h(7,2,(n,r)=>{let i=t(n*1.85-.93,e/4+.045*r);return i[2]+=.009+.024*r,i},5263704,`trim`)}if(!t){for(let e=-12;e<=12;e++){let t=e/13;h(1,3,(e,n)=>{let r=a(t+.01*(e-.5),n);return r[2]+=.012,r},5460821,`trim`)}for(let e=1;e<5;e++)h(12,1,(t,n)=>{let r=a(t*2-1,(e+.19*n)/5);return r[2]+=.009,r},4277063,`trim`)}let c=(e,t)=>[e*(.381+.147*t),j-.029+.151*t*t+.027*e*e,2.04+.38*t];h(18,8,(e,t)=>c(2*e-1,t),J,`trim`),g(e=>c(2*e-1,1),.012,5461594,`trim`,16);for(let e=-3;e<=3;e++){let t=(t,n,r)=>{let[i,a,o]=c(e/3,t);return[i+r*.009,a-(.052+.124*t*t)*n,o-.034*n]};for(let e of g_)h(8,1,(n,r)=>t(n,r,e),p_,`trim`);h(8,1,(e,n)=>t(e,1,2*n-1),J,`trim`),h(1,1,(e,n)=>t(1,n,2*e-1),5462115,`trim`)}x||o(0xff1508,0,_+.055,2.348,1.373,.016,.012,0,`light`)}else{let e=(_+j)/2+.011,t=_-j+.041,n=(n,r,i=0)=>{let a=x?.525:.537-.106*(1-r)**3-.036*r**6;return[(2*n-1)*a,e+t*(r-.5),-2.351+.021*(2*n-1)**2-i]};h(18,10,n,p_,`trim`);for(let e of[0,1])g(t=>n(e,t,.019),.018,x?m_:J,`trim`,10),g(t=>n(t,e,.019),.017,e?m_:J,`trim`,12);for(let e=1;e<22;e++)h(1,6,(t,r)=>n(e/22+(t-.5)*.009,r,.009),J,`trim`);for(let e=1;e<6;e++)g(t=>n(t,e/6,.015),x?.01:.006,4344145,`trim`,7);for(let e of g_)c([0,_-.084,-2.379],[e*.103,_-.031,-2.379],.015,m_)}for(let e of g_){let n=e*v;if(l){let r=x?.102:.269;if(h(20,4,(t,i)=>[n+e*r*(t*2-1)*1.06,_+(i*2-1)*(.057+.042*t*t)*(x?2:1),2.346-.043*t*t+.005*K(i*q)],5442066,`trim`),!t)for(let t of g_)g(i=>[n+e*r*(i*2-1),_+t*(.059+.044*i*i)*(x?2:1),2.348-.041*i*i],.005,0x9a6264,`trim`);for(let t of[-1,1])g(i=>[n+e*r*(i*2-1),_+t*(.036+.044*i*i)*(x?2:1),2.357-.04*i*i],x?.017:.014,0xff1a09,`light`);for(let t=-4;t<=4;t++)o(9700103,n+r*t*.212,_,2.354-.036*(e*t/4+1)**2/4,r*.127,x?.144:.056,.017,0,`light`)}else{o(p_,e*.786,j+.154,-2.261,.351,.187,.095,.047);for(let t=-1;t<=1;t++)o(J,e*.786,j+.155+.045*t,-2.314,.304,.021,.019,.008);let r=x?.356:.528,i=(t,i,a=0)=>[n+e*(t-.5)*r*(1-.086*(2*i-1)**4),_+.047*(t-.5)+(.201-.043*t)*(i-.5),-2.339+.031*t*t-a];h(16,6,i,p_,`trim`);for(let e of[0,1])g(t=>i(t,e,.006),.011,J,`trim`,10),g(t=>i(e,t,.006),.011,J,`trim`,6);for(let e of x?[.29,.71]:[.252,.545,.797]){let[n,r,o]=i(e,.48),c=x?.067:.076-e*.022;s(6844794,n,r,o-.009,c,.038,`z`),s(p_,n,r,o-.029,c*.89,.011,`z`),t||a(new p(c*.78,.006,5,22),m_,n,r,o-.038),a(new xe(c*.59,t?8:16,t?5:9).scale(1,1,.49),0xddeeff,n,r,o-.036,0,0,0,`light`)}if(g(e=>i(.047+e*.916,.928,.037),.009,0xfff7e9,`light`),g(e=>i(.961,.928-.67*e,.037),.009,0xfff7e9,`light`,5),!t)for(let e=0;e<4;e++)g(t=>i(.07+.041*e+t*.022,.119,.024),.006,0xffa025,`light`,3)}}let w=d(l?`rear`:`front`,0,_,u);l&&f(w,`WF `+m,.555,.151,0,-.036,.121)}let ae=S?1.253:2.088,oe=S?1.697:x?1.422:1.456;for(let e of g_){x||c([e*.657,S?D-.052:F(.57,ae),ae-.073],[e*.672,oe,ae+.086],.031,J);let t=(t,n,r)=>[e*(1.002+.019*n+.012*r),oe+.098*(n*2-1)+.047*(t-.5)+.028*(1-n)*K(q*t),ae-.208+.385*t+.051*n];for(let e of g_)h(8,3,(n,r)=>t(n,r,e),J,`trim`);for(let e of[0,1])h(8,1,(n,r)=>t(n,e,r*2-1),e?r:J,e?`paint`:`trim`),h(3,1,(n,r)=>t(e,n,r*2-1),5461851,`trim`)}if(!t&&!x)for(let e of g_){let t=(t,n)=>{let r=.253+.734*t;return[e*r,oe+.038+.034*r*r+.029*n,ae+.15+.009*n]};h(18,2,t,J,`trim`),g(e=>t(e,1),.0047,8949395,`trim`,16);for(let e=0;e<4;e++){let[n,r,i]=t(.11+.26*e,.48);s(0xc5bab0,n,r,i+.006,.007,.01,`z`,`trim`,6)}}let se=(e,t,n)=>{let r=e*2-1,i=.293-.039*r*r*(1-t),a=.054*c_(t)*(1-t);return[r*1.006,oe+.038*t-.019*K(q*t)+.034*r*r+n*a,ae+.146-i*(1-t)]};for(let e of g_)h(22,10,(t,n)=>se(t,n*n,e),x?r:J,x?`paint`:`trim`);if(!x)for(let e of g_){let n=F(.57,ae);if(h(7,3,(t,r)=>[e*(.655+.019*r),u_(n,oe,r),ae-.126+.212*r+t*(.155-.061*r)-.042*K(r*q)],J,`trim`),o(J,e*.657,n+.012,ae-.045,.122,.033,.227,.012),!t)for(let t of[-.113,.021])s(m_,e*.657,n+.034,ae+t,.013,.012,`y`,`trim`,6)}if(g(e=>[2.012*(e-.5),oe+.038+.034*(2*e-1)**2,ae+.146],.016,x?J:r,`paint`),!x){o(p_,0,oe+.023,ae+.147,.464,.044,.029,.009);for(let e=-7;e<=7;e++)o(9700103,.028*e,oe+.024,ae+.164,.024,.018,.008,0,`light`);for(let e of g_)if(o(3422528,e*.665,oe-.046,ae+.064,.071,.078,.15,.012),!t)for(let t of[-.074,.078])s(m_,e*1.026,oe+.018,ae+t,.011,.012,`x`,`trim`,6)}if(e===0){for(let e of g_)h(22,6,(t,n)=>{let r=t*2-1;return[r*1.014,oe+.077+.043*n+.034*r*r+e*.009*K(q*n),ae+.084+.119*n]},J,`trim`),c([e*.653,F(.57,ae),ae+.046],[e*.677,oe-.02,ae-.092],.017,m_),o(4409424,e*.665,oe+.055,ae+.106,.028,.112,.067,0,`trim`,.33);g(e=>[(2*e-1)*1.014,oe+.12+.034*(2*e-1)**2,ae+.203],.009,m_)}d(`wing`,0,oe,ae);let ce=x?.077:S?.134:.186;u.traverse(e=>{if(!e.isMesh||!e.geometry.attributes.skin)return;let{skin:t,normal:n,position:r}=e.geometry.attributes,i=new L;for(let e=0;e<t.count;e++){let a=t.getX(e),o=t.getZ(e);if(s_(o)<1.84)continue;let s=Math.min(1,(s_(o)-1.84)/.435),c=ce*Math.sign(o)*s*s*(3-2*s),l=-c*a**4,u=1-ce*6*s*(1-s)*a**4/.435;i.fromBufferAttribute(n,e),i.z/=l_(.19,u),i.x+=4*c*a**3*i.z,i.normalize(),n.setXYZ(e,i.x,i.y,i.z),t.setZ(e,o+l),r.setZ(e,r.getZ(e)+l)}})}function y_({patch:e,line:t,box:n,cyl:r,body:i,stripe:a,deck:o,id:s}){let c=(e,t)=>{let n=2*e-1,r=n*n,i=o(n,2.25),a=.102*r+.026*r*r;switch(t){case 0:return i;case 1:return[n*1.026,i[1]+.022,2.352];case 2:return[n*1.028,.916+.079*r,2.403];case 3:return[n*1.012,.86+a,2.423];case 4:return[n*1.008,.834+a,2.365];case 5:return[n*.984,.571+.039*r,2.349];case 6:return[n*1.012,.552+.049*r,2.429];case 7:return[n*1.005,.49+.031*r,2.421];case 8:return[n*.971,.448-.113*r,2.34];case 9:return[n*.981,.329-.125*r,2.413];default:return[n*.979,.284-.132*r,2.219]}},l=(e,t,n)=>{let r=c(t,e+1),i=c(t,e).map((e,t)=>u_(e,r[t],n));return e===1&&(i[2]+=.014*K(q*n)),i};for(let t of[0,1,2,3,4,5,6,7,8,9]){let n=t<3||t===6||t===7;if(e(36,t===1?5:1,(e,n)=>l(t,e,n),n?i:t===4||t===8?p_:J,n?`paint`:`trim`),t<3)for(let n of g_)e(4,t===1?5:1,(e,r)=>l(t,.5+n*(.033+.075*e),r).map((e,t)=>e+(t===1?.002:t===2?.004:0)),a);for(let n of[0,1])e(1,2,(e,r)=>{let i=l(t,n,r);return i[0]=u_(i[0],(2*n-1)*(.942+.061*i[1]),e),i[2]=u_(i[2],2.216,e),i},i)}let u=(e,t,n,r=0)=>{let i=.272+.692*t+.036*n;return[e*i,.673+.1*i*i+(.149+.019*t)*n+.044*t**5,2.378+.019*t+r]};for(let r of g_){if(e(18,5,(e,t)=>u(r,e,t),4196106,`trim`),t(e=>u(r,e,.88,.019),.015,0xff1d09,`light`,20),t(e=>u(r,e,.05,.019),.007,0xff1909,`light`,18),s)for(let t=0;t<6;t++)e(3,3,(e,n)=>u(r,(t+.09+.56*(r<0?e:1-e)+.25*n)/6,.19+.53*n,.014),t%2?9700103:0xff1309,`light`);e(16,2,(e,t)=>u(r,e,-.14-.38*t),p_,`trim`);for(let e=0;e<2;e++)t(t=>u(r,t,-.19-.23*e,.013),.008,5330525,`trim`,12);if(!s){for(let t of[0,1])e(16,1,(e,n)=>u(r,e,t+(t?1:-1)*n*.081,.013-.028*n),1380632,`trim`),e(1,3,(e,n)=>u(r,t+(t?1:-1)*e*.018,n,.019-.032*e),4669508,`trim`);for(let t=0;t<6;t++){let n=(t+.86)/6;e(1,2,(e,t)=>u(r,n+.019*e+.037*t,.12+.66*t,.016-.022*e),6430755,`trim`)}for(let t=0;t<6;t++){let n=e=>(t+.09+.25*e)/6;e(3,4,(e,t)=>u(r,n(t)+e*.093,.19+.53*t,.016+.011*K(q*e)),t%2?9700103:0xff170b,`light`),e(2,2,(e,t)=>u(r,n(t)-.014*e,.19+.53*t,.016-.017*e),8665649,`trim`),e(2,2,(e,t)=>u(r,n(t)+.094+.013*e,.19+.53*t,.016-.017*e),2167832,`trim`)}t(e=>u(r,e,1.048,.024),.006,9651265,`trim`,22),t(e=>l(1,.5+r*(.247+.24*e),.2+.076*e),.006,2627098,`trim`,14);for(let e=0;e<5;e++)n(1119514,r*(.08+.088*e),.366,2.432,.014,.099,.042,0,`trim`,-.12,0,.12*r);for(let t=0;t<16;t++)e(1,1,(e,n)=>u(r,(t+.2+n*.27+e*.44)/16,-.5+.31*n,.019-.022*e),t%2?3158585:2172202,`trim`);let i=(e,t)=>[r*(.014+.484*e),.186+.061*t+.036*e*e,2.062+.39*t-.027*e*e];e(8,3,i,2237996,`trim`),e(8,1,(e,t)=>{let n=i(e,1);return n[1]+=.039*t,n[2]+=.015*t,n},6843245,`trim`);for(let t=0;t<3;t++)e(6,1,(e,n)=>[r*(.015+.474*e),.296+.039*t+.015*n-.021*e*e,2.423+.022*n],t===2?4342857:2500652,`trim`)}let i=(e,t)=>{let n=e*q;return[r*(.67+(.132+.067*t)*o_(n)),.275+(.128+.059*t)*K(n),2.46-.035*t]};e(16,2,i,J,`trim`),t(e=>i(e,.08),.009,8881546,`trim`,16),t(e=>[r*(.24+.65*e),.527+.043*e*e,2.435],.007,7698820,`trim`,14);for(let t of[.25,.465,.855]){let n=(e,n,i)=>[r*(t+.034*e+.009*i),.152+.047*e+n*(.235-.076*t*t),1.843+.579*e+.057*n];for(let t of g_)e(1,1,(e,r)=>n(e,r,t),J,`trim`);e(1,1,(e,t)=>n(1,e,2*t-1),.5<t?6513256:3619138,`trim`)}for(let e=0;e<3;e++)n(m_,r*(.036+.064*e),.809,2.397,.035,.058-.011*e,.021,0,`trim`,0,0,-r*.47)}n(p_,0,.662,2.38,.492,.178,.053,.016);for(let e of g_)r(m_,e*.23,.665,2.41,.01,.013,`z`,`trim`,6);t(e=>[(e-.5)*.616,.859+.009*(e*2-1)**2,2.429],.009,0xff1805,`light`)}function b_(e,t,n){let{add:r,box:i,beam:a,cyl:o,body:s,stripe:c,finish:l,shell:u}=n,{line:d,patch:f}=__(n,t),{axle:m,rim:h}=_f[e],g=(e,t,n,r,i,a,o,s)=>{let c=(a,c)=>{let l=u_(o,s,a)*q,u=n+.039*K(c*q);return[e*(r+i*c),h+u*K(l),t+u*o_(l)]};f(32,9,c,a),d(e=>c(e,1),.026,p_),d(e=>c(e,.862),.011,m_),f(32,2,(e,t)=>{let n=c(e,1);return n[1]-=t*.052,n},J,`trim`)};if(e===6){let e=(e,t)=>[e*(1.003-.081*t),2.618+.242*K(q*t*.59)-.094*e*e,-1.89+1.442*t+.085*e*e];if(f(24,16,(t,n)=>e(2*t-1,n)),!t)for(let t of g_){for(let n of[.44,.78])d(r=>e(t*n,.09+r*.855),.013,m_,`trim`,18);for(let n=0;n<5;n++){let r=.47+n*.083;d(n=>e(t*(.095+.271*n),r),.023,p_,`trim`,7)}a([t*1.113,1.046,-.527],[t*1.113,1.636,-.527],.019,m_);for(let e of[1.049,1.634])a([t*1.033,e,-.527],[t*1.12,e,-.527],.026,p_);for(let e of[2.229,2.53,2.65])r(new p(.107,.012,5,24),m_,t*.881,e,-.108,q/2)}for(let t of g_)f(16,3,(n,r)=>{let i=e(t,n);return i[1]=u_(2.526,i[1],r),i});f(20,4,(t,n)=>{let r=e(2*t-1,1);return r[1]=u_(2.57,r[1],n),r});for(let e=0;e<16;e++){let t=e*q/8;o(m_,.449*K(t),1.26+.449*o_(t),2.25,.019,.066,`z`,`trim`,8)}for(let e of[.332,1.04,1.737])d(t=>[.632*o_(q*t),1.276+.655*K(q*t),e],.045,J,`trim`,32),d(t=>[.67*o_(q*t),1.276+.693*K(q*t),e],.016,m_,`trim`,32)}if(e===3){if(!t){for(let e of g_){a([e*.283,.899,.079],[e*.369,.681,.305],.032,J),d(t=>[e*(.166+.185*K(q*t)),.7-.024*t,-.499+.719*t],.022,p_,`trim`,16);for(let t=0;t<6;t++)i(m_,e*(.219+.063*t),.674,.474+t*.085,.057,.013,.019)}i(J,0,.725,-.336,.368,.091,.08,.024),i(p_,0,.778,-.32,.23,.043,.023);for(let e=-4;e<=4;e++)i(e<0?7470925:0xff4917,.023*e,.786,-.306,.014,.011,.006,0,`light`)}f(32,24,(e,t)=>[.206*(1-.78*t)*o_(2*q*e),.937-.432*t+.154*K(2*q*e),.246+1.488*t]),d(e=>[.198*o_(2*q*e),.938+.146*K(2*q*e),.241],.026,s,`paint`,32),f(24,1,(e,t)=>[t*.191*o_(2*q*e),.938+t*.146*K(2*q*e),.238],p_,`trim`)}for(let n of g_){if(e===2){f(30,6,(e,t)=>[n*(1.052+.093*t+.044*K(q*e)),.183+.05*t+.25*e**5,u_(-.873,.989,e)],J,`trim`),d(e=>[n*(1.145+.044*K(q*e)),.233+.25*e**5,u_(-.873,.989,e)],.011,c);for(let e=0;e<6;e++){let t=1.324+.098*e;f(14,3,(r,i)=>[n*(.17+.432*r),1.01-.023*e+.037*K(q*r)-.031*i,t+.076*i],J,`trim`)}}if(e===3){let e=(e,t)=>{let r=q*2*t;return[n*(.615-.326*e*e+(.263-.076*e)*o_(r)),.463+.205*K(r)-.085*e*e,-.791+1.936*e]};f(24,22,e),d(t=>e(0,t),.021,s,`paint`,24),f(22,1,(e,t)=>[n*(.615+.26*o_(2*q*e)*t),.463+.199*K(2*q*e)*t,-.787],p_,`trim`);for(let e=-2;e<=2;e++)i(J,n*.621,.461+e*.058,-.806,.349,.016,.035);d(t=>e(t,.053),.013,c),f(24,5,(e,t)=>[n*(.655+.336*t),.183+.035*t+.084*e**5,-1.032+2.17*e],p_,`trim`);for(let e=0;e<5;e++)i(J,n*(.296+.074*e),.302,1.963,.025,.237,.618,.012,`trim`,-.168)}if(e===4){for(let e of[-m,m]){g(n,e,.674,.785,.475,s,.253,.737);for(let t of g_)a([n*.48,.777,e],[n*1.009,1.079,e+t*.387],.027,J)}for(let e of[-.519,.451])a([n*.555,.408,e],[n*.877,.364,e],.045,m_);a([n*.887,.364,-.529],[n*.887,.364,.459],.048,J);for(let e of[-1.18,1.271])d(t=>[n*(.821-.257*t+.068*K(24*q*t)),.593+.521*t,e+.068*o_(24*q*t)],.014,0xff6419,`trim`,t?56:108);d(e=>[n*(.582+.376*K(q*e)),.479+.383*e,-2.338+.974*e],.048,m_)}if(e===5){g(n,m,.623,.635,.546,s,.004,.976);for(let e=0;e<4;e++){let t=-1.548+e*.241;o(m_,n*.343,1.171,t,.079,.303,`y`),o(m_,n*.343,1.332,t,.098,.044,`y`),o(p_,n*.343,1.358,t,.082,.017,`y`)}for(let e=0;e<8;e++)i(J,n*.472,.943,-1.808+e*.13,.056,.141,.051,.016);d(e=>[n*(.413+.273*e),.859+.262*K(q*e),-2.163+.067*e],.027,m_),d(e=>[n*(.753+.127*e),.454+.075*K(q*e),-.426+1.422*e],.044,J),a([n*.667,1.493,1.16],[n*.583,.969,1.862],.042,s)}if(e===6){g(n,-1.593,.697,.812,.453,J,.027,.986),i(J,n*1.118,1.498,-.738,.027,.064,.221,.012);for(let e of[-1,1]){i(m_,n*1.189,1.287,1.143+.89*e,.026,.152,.451,.012);for(let t=-1;t<=1;t++)i(0xff8819,n*1.216,1.307,1.143+.89*e+t*.14,.019,.061,.098,.007,`light`)}}}l(u)}var x_;function S_(){if(x_)return x_;let e=new Uint8Array(262144),t=12699,n=Uint8Array.from({length:65536},()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)>>>24);for(let t=0,r=0;t<256;t++)for(let i=0;i<256;i++,r+=4){for(let a=0;a<2;a++){let o=a?4:16,s=i/o,c=t/o,l=Math.floor(s),u=Math.floor(c),d=256/o,f=s-l,p=c-u,m=(u+a*64)*256,h=(l+1)%d,g=((u+1)%d+a*64)*256;e[r+a]=(n[m+l]*(1-f)+n[m+h]*f)*(1-p)+(n[g+l]*(1-f)+n[g+h]*f)*p}e[r+2]=n[t*256+i],e[r+3]=255}let r=new le(e,256,256);return r.generateMipmaps=!0,r.minFilter=me,r.magFilter=O,r.wrapS=r.wrapT=se,r.needsUpdate=!0,x_=r}var C_=`
uniform float travel;
vec3 rivulet(vec3 p){
  vec2 uv=vec2((p.x+.31*p.z)*22.,(-p.y+.85*p.z)*3.1);
  float pixel=length(fwidth(uv));
  float strip=floor(uv.x);
  vec3 jitter=fract(strip*vec3(.3197,.1721,.2187)+.131);
  jitter+=dot(jitter,jitter.yzx+23.15);
  jitter=fract(jitter.xxy*jitter.yzz);
  float phase=travel*(.71+.61*jitter.x)+jitter.z;
  float dx=fract(uv.x)-.5-.52*(jitter.y-.5)-.043*sin(uv.y*6.1+strip);
  float dy=fract(uv.y-phase+.78)-.78;
  float tip=length(vec2(dx,dy*4.7));
  float blur=min(.15,pixel*.51);
  float body=1.-smoothstep(.044,.109+blur,tip);
  float tail=(1.-smoothstep(.009,.033+blur,abs(dx)))*smoothstep(-.72,-.09,dy)*(1.-smoothstep(-.024,.001,dy));
  float wet=(1.-smoothstep(.11,.46,pixel))*smoothstep(.37,.75,jitter.y);
  float bend=(body+.48*tail)*wet;
  return vec3(clamp(dx*9.,-1.,1.)*bend,-dy*38.*body*wet,wet*(body*(.29+smoothstep(.002,.016,dy))+.13*tail));
}
`,w_=8;function T_(e,t,n=!1){let r=Array.from({length:w_},()=>new ae(0,0,0,0)),i=Array.from({length:w_},()=>new ae),a=new ae(0,0,0,0),o=new L,s={value:0},c=0,l={value:0},u={value:0},d={value:0},f={value:0},p={value:0},m={flame:[.58,1],laser:[.276,2],rail:[.369,4],shell:[.88,1],rocket:[1.01,1],blast:[.96,1],contact:[.48,3],pulse:[.41,5],scatter:[.138,0],twin:[.184,0],gun:[.196,0]},h=new Float32Array(4);for(let[o,c]of Object.entries(e)){if(o===`tire`)continue;let e=c.onBeforeCompile,m=c.customProgramCacheKey(),g=n&&(o===`paint`||o===`glass`),_=n&&o===`paint`;c.customProgramCacheKey=()=>m+`-impacts-`+o+(g?`-drops`:``),c.onBeforeCompile=(n,c)=>{e(n,c),Object.assign(n.uniforms,{scars:{value:r},energy:{value:i},activeMarks:l,wreckSource:{value:a},wreckAge:s,grime:u,rain:d,airflow:p,travel:f,bodyMap:{value:t},scarMap:{value:S_()},lampHits:{value:h}}),n.vertexShader=`attribute vec3 skin;varying vec3 panel;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
panel=skin;`),_&&(n.fragmentShader=n.fragmentShader.replace(`#include <clearcoat_normal_fragment_maps>`,`
        #include <clearcoat_normal_fragment_maps>
        float dropGlint=0.;
        float dropShade=0.;
        if(rain>.01){
          vec2 uvDrop=vec2(panel.x+.68*panel.z,panel.y-.67*panel.z)*81.;
          vec2 span=fwidth(uvDrop);
          vec3 hash=fract(floor(uvDrop).xyx*vec3(.1031,.11369,.13787));
          hash+=dot(hash,hash.yzx+19.19);
          vec3 jitter=fract((hash.xxy+hash.yzz)*hash.zyx);
          vec2 delta=fract(uvDrop)-.5-.52*(jitter.xy-.5);
          delta.y*=1.-airflow*.24;
          float radius=.061+.163*jitter.z*jitter.z;
          vec2 d=delta/radius;
          float edge=dot(d,d);
          float cover=(1.-smoothstep(.52,1.16,edge))*(1.-smoothstep(.23,.75,length(span)));
          float crown=max(0.,dot(clearcoatNormal,mat3(viewMatrix)*vec3(0.,1.,0.)));
          cover*=rain*(.5+.5*crown);
          clearcoatNormal=normalize(clearcoatNormal+vec3(d*.68,0.)*cover);
          vec2 focus=d-vec2(-.25,.32);
          dropGlint=cover*(1.85*max(0.,1.-dot(focus,focus)*3.2)+.28*edge);
          dropShade=cover*.56;
          vec3 flow=rivulet(panel)*rain;
          clearcoatNormal=normalize(clearcoatNormal+vec3(flow.xy*.54,0.));
          dropGlint+=flow.z*.54;
        }`));let m=o!==`light`,v=m?`#include <normal_fragment_begin>`:`#include <opaque_fragment>`;n.fragmentShader=n.fragmentShader.replace(v,`
         ${E_(o)}
         ${v}
         ${m?e1:``}
      `),o===`paint`&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_physical_fragment>`,`
         #include <lights_physical_fragment>
         #ifdef USE_CLEARCOAT
         material.clearcoat*=1.-max(rupture,scorch);
         material.clearcoatRoughness=max(material.clearcoatRoughness,.62*max(rupture,scorch));
         clearcoatNormal=normalize(clearcoatNormal+scarBend);
         #endif
      `)),n.fragmentShader=`
       varying vec3 panel;
       uniform int activeMarks;
       uniform vec4 scars[8];
       uniform vec4 energy[8];
       uniform vec4 wreckSource; uniform float wreckAge;
       uniform sampler2D bodyMap,scarMap;
       ${g?`#define MOVING_DROPS
`+C_:``}
       uniform float grime,rain,airflow;uniform float lampHits[4];
     `+n.fragmentShader.replace(`#include <opaque_fragment>`,`
       // The weather and accumulated dirt are uniform per vehicle.
       // A dry, clean car needs neither of the two spray samples.
       float mud=0.,flecks=0.,noise=0.;
       if(grime>0.||rain>.01){
         vec2 proj=vec2(panel.x+panel.z*.72,panel.y+.19*panel.x);
         float filmNoise=texture2D(bodyMap,proj*vec2(.51,.7)).r;
         noise=texture2D(bodyMap,proj*2.32).r;
         float spray=1.-smoothstep(.26,1.03,panel.y+.32*(filmNoise-.39)-.155*abs(panel.x));
         float speckle=1.-smoothstep(.17,.53,filmNoise*.53+noise*.47);
         mud=grime*(spray*(.24+.61*speckle)+.18*speckle);
         flecks=smoothstep(.62,.94,filmNoise+.22*noise);
       }
       ${o===`trim`||o===`paint`?`
       // The underside receives little skylight. A change of finish on the
       // rocker panels makes the surface read differently from the roof.
       float skyAccess=smoothstep(.09,.98,panel.y);
       float horizon=dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
       outgoingLight*=mix(.49,1.,skyAccess)*(.85+.19*smoothstep(-.65,.62,horizon));
       if(rain>.01){
          outgoingLight*=1.-rain*(.09+.08*flecks);
          ${_?`outgoingLight=outgoingLight*(1.-dropShade)+vec3(.81,.92,1.)*dropGlint;`:``}
       }
       `:``}
       outgoingLight=mix(outgoingLight,vec3(.19,.098,.047)*(.27+.82*noise),mud);
       ${o===`light`?`if(abs(panel.z)>1.76&&abs(panel.x)>.35)outgoingLight*=1.-.985*smoothstep(9.,29.,lampHits[(panel.z>0.?2:0)+(panel.x>0.?1:0)]);`:``}
       outgoingLight*=1.-.78*scorch;
       outgoingLight+=incandescence;
       ${o===`glass`?`outgoingLight+=vec3(.53,.66,.78)*splinters; diffuseColor.a=max(diffuseColor.a,splinters);`:``}
       ${o===`light`?`outgoingLight*=1.-.93*max(pitMark,abrasion);`:``}
       #include <opaque_fragment>
     `)}}return{hit:function(e,t,n,a=0){if(!e||t===`burn`)return;let[s,u]=m[t]||m.gun;o.copy(e);let d=Math.sin(17.61*e.x+8.57*e.y+23.17*e.z),f=s*(1+.1*d)*(u===3?z.clamp(n/19,.54,1.64):u===0?.65:1),p=z.clamp(a,-1,1)*.23+d*(u===3?.14:.47),g=z.clamp(.3+n/(u===0?14:43),.33,1),_=-1;for(let t=0;t<l.value;t++){let n=r[t];if(i[t].y===u&&Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<f*(u===0?.19:.35)){_=t;break}}let v=_<0?g:Math.max(g,i[_].w);if(_<0)_=c,c=(c+1)%w_,r[_].set(e.x,e.y,e.z,f);else{let e=r[_];e.w=Math.max(e.w,Math.min(f*1.48,e.w+f*.12))}if(i[_].set(u===3?0:1,u,p,v),l.value=Math.max(l.value,_+1),Math.abs(e.z)>1.69&&Math.abs(e.x)>.33&&e.y<1.39){let t=(e.z>0?2:0)+ +(e.x>0);h[t]+=n}},glow:h,wreck(e){let t=[`rocket`,`shell`,`blast`,`flame`,`burn`].includes(e),n=l.value?o:new L(.22,.9,-1.35);return a.set(n.x,n.y,n.z,t?1:.58),s.value=0,n.clone()},reset(){l.value=c=f.value=u.value=0,h.fill(0),a.set(0,0,0,0),s.value=0,o.set(0,0,0)},tick(e,t,r,o=!1){a.w>0&&(s.value+=t),d.value=+!!o,p.value=z.smoothstep(e.v,5,58),o&&n&&(f.value+=t*(.197+.538*p.value)),r&&!e.dead&&(u.value=Math.min(1,u.value+t*e.v/425));for(let e=0;e<l.value;e++)i[e].x=Math.max(0,i[e].x-t*(i[e].y===1?.78:i[e].y===2?1.19:3.12))}}}function E_(e){return`
 float abrasion=0.,pitMark=0.,scorch=0.,primer=0.,relief=0.,splinters=0.;
 vec3 incandescence=vec3(0.);
 vec2 chart=vec2(panel.x+.79*panel.z,panel.y-.32*panel.z+.26*panel.x);
 float pixelWidth=clamp(length(fwidth(panel)),.0007,.048);
 vec2 grainUV=chart*.73;
 vec2 grainUV2=vec2(panel.z-.56*panel.y,panel.x+.73*panel.y)*1.68;
 if(activeMarks>0 || wreckSource.w>0.){
   vec3 fine=texture2D(scarMap,grainUV2).rgb;
   vec3 grain=texture2D(scarMap,grainUV).rgb;
   vec2 irregular=mix(grain.rg,fine.gr,.31);
   float grit=clamp(dot(grain.gb,vec2(.46,.84))+.47*fine.b-.38,0.,1.);
   float jag=(irregular.r-.5)*.49+(grit-.5)*.18;
   for(int i=0;i<8;i++){
     if(i>=activeMarks)break;
     vec4 hit=scars[i],eventInfo=energy[i];
     vec3 delta=panel-hit.xyz;
     float radius2=dot(delta,delta);
     if(radius2>hit.w*hit.w*2.2)continue;
     float tilt=eventInfo.z;
     float force=eventInfo.w;
     bool side=abs(hit.x)>.69 && abs(hit.z)<1.93;
     bool roof=!side && abs(hit.z)<1.85;
     vec2 coord=side ? delta.zy : roof ? delta.xz : delta.xy;
     float depth=side ? delta.x : roof ? delta.y : delta.z;
     vec2 q=vec2(coord.x+tilt*coord.y,coord.y-tilt*coord.x)/hit.w;
     float aa=min(.35,pixelWidth/hit.w);
     float heat=eventInfo.x*eventInfo.x;
     float d=length(vec3(q,depth/hit.w));
     if(eventInfo.y==3.){
       // Shallow grazing contact drags streaks across the slipping panel.
       // Three ribbons with independent taper and interrupted bare edges.
       float along=abs(q.x);
       float taper=1.-smoothstep(.41,1.27,along+.3*jag);
       float path=q.y+.054*q.x*q.x+.025*sin(q.x*6.+tilt*44.)+.05*jag;
       float gap=abs(path);
       float scrape=min(gap, min(abs(path-.113+.036*q.x),abs(path+.071-.025*q.x)));
       float width=(.008+.019*force+.013*grit)*taper;
       float hair=(1.-smoothstep(width*.36,width+aa*.53,scrape))*taper;
       float patchiness=smoothstep(.13,.74,grit+.41*irregular.g-.21*along);
       float rub=(1.-smoothstep(.02,.26,gap+abs(jag)*.44))*taper;
       float contact=(1.-smoothstep(.1,.53,abs(depth)/hit.w))*force;
       abrasion=max(abrasion,contact*(hair*(.47+patchiness)+rub*.24));
       primer=max(primer,contact*rub*(.33+patchiness*.66));
       relief-=contact*hair*.002;
     }else if(eventInfo.y==1.){
       // Convection draws soot up the body. Paint blisters at the hot
       // boundary, leaving bright fragments between darker carbon deposits.
       float plume=length(vec3(q.x,q.y*(q.y>0.?.69:1.49),depth/hit.w));
       float burn=plume+.83*jag+.12*sin(q.x*8.+tilt*23.+q.y*4.);
       float fringe=1.-smoothstep(.1,.49,abs(burn-.49));
       scorch=max(scorch,force*(1.-smoothstep(.17,1.08,burn)));
       primer=max(primer,fringe*.67);
       abrasion=max(abrasion,fringe*smoothstep(.42,.73,grit)*.76);
       incandescence+=vec3(1.62,.182,.014)*heat*fringe*smoothstep(.56,.91,grit+.17*(irregular.r-.5));
       relief-=.009*(1.-smoothstep(.08,.64,plume));
     }else{
       // Recessed puncture, raised lip, primer and locally chipped enamel.
       bool arc=eventInfo.y==2.||eventInfo.y==4.;
       float edge=d+jag*.43;
       if(arc)edge+=.49*abs(q.y);
       float core=1.-smoothstep(.083-aa*.21,.156+aa*.43,edge);
       float lip=(1.-smoothstep(.022,.109+aa*.3,abs(edge-.188)));
       float peel=(1.-smoothstep(.21,.59,edge))*(.24+.76*smoothstep(.29,.59,grit+jag));
       float halo=1.-smoothstep(.12,.97,edge);
       pitMark=max(pitMark,core);
       primer=max(primer,peel);
       abrasion=max(abrasion,lip*.91+peel*.5);
       scorch=max(scorch,halo*(arc?.74:.37));
       relief+=lip*.0027-core*.009-halo*.002;
       vec3 tint=eventInfo.y==5.?vec3(.12,1.6,.91):arc?vec3(2.6,.87,.19):vec3(2.27,.32,.024);
       incandescence+=tint*heat*(lip+core*.28);
       if(arc)incandescence+=halo*(1.-core)*mix(vec3(.017,.04,.094),vec3(.11,.048,.013),smoothstep(.21,.64,d));
     }
     ${e===`glass`?`
       vec2 crackUV=vec2(q.x+q.y*.39,q.y-q.x*.39);
       float scale=mix(.17,.096,force);
       float stepMask=(1.-smoothstep(.09,.41,abs(depth)))*smoothstep(.31,.81,force);
       float fractures=fracture(crackUV*scale+vec2(jag*.006));
       splinters=max(splinters,stepMask*max(fractures,1.-smoothstep(.04,.16,d)));
     `:``}
   }
   if(wreckSource.w>0.){
     vec3 offset=panel-wreckSource.xyz;
     float wave=length(offset*vec3(.72,.93,.54))+.59*jag+.19*irregular.g;
     float plume=1.-smoothstep(.18,.94+wreckSource.w*.71,wave);
     float ash=clamp(plume+.16*irregular.r+.13*(1.-smoothstep(.18,.78,panel.y)),0.,1.);
     scorch=max(scorch,min(1.,ash+.12*plume));
     ${e===`glass`?`
     // Stress from a failed pillar propagates into the nearest pane.
     vec3 pillar=vec3(clamp(wreckSource.x,-.68,.68),1.09,clamp(wreckSource.z,-1.25,1.48));
     vec3 shard=panel-pillar;
     vec2 sheet=vec2(shard.x-.6*shard.z,shard.y+.51*shard.z);
     splinters=max(splinters,fracture(sheet*.37+.003*jag)*(1.-smoothstep(.17,.65,length(shard))));
     `:``}
     float flakes=smoothstep(.41,.72,grit+irregular.r*.23)*plume;
     abrasion=max(abrasion,flakes*.68);
     float embers=smoothstep(.71,.96,grit+.55*(grain.r-.63))*plume*plume;
     incandescence+=vec3(2.72,.291,.009)*embers*wreckSource.w*exp(-wreckAge*.84);
   }
 }
 abrasion=clamp(abrasion,0.,1.);
 float rupture=max(pitMark,max(primer,abrasion));
 `}var e1=`
 // Convert a relief field in metres to a screen-space surface gradient.
 // Scratches bend the specular reflection as well as changing the pigment.
 vec3 scarBend=vec3(0.);
 vec3 du=dFdx(-vViewPosition),dv=dFdy(-vViewPosition);
 vec2 slope=vec2(dFdx(relief),dFdy(relief));
 if(activeMarks>0||wreckSource.w>0.){
   vec3 across=cross(dv,normal),up=cross(normal,du);
   float area=dot(du,across);
   vec3 gradient=sign(area)*(slope.x*across+slope.y*up)/max(abs(area),.0000001);
   scarBend=-gradient*.64/(1.+length(gradient));
   normal=normalize(normal+scarBend);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.104,.086),primer*.85);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.54,.49),abrasion);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.003,.002,.001),pitMark);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.019,.014,.012),scorch*.89);
   roughnessFactor=mix(roughnessFactor,.68,primer);
   roughnessFactor=mix(roughnessFactor,.31,abrasion);
   roughnessFactor=mix(roughnessFactor,.92,max(scorch,pitMark));
   metalnessFactor=mix(metalnessFactor,.81,abrasion)*(1.-max(scorch,pitMark));
 }
`;function t1(e,t,n){let{mats:r,shell:i}=e.userData,a=[0,1,4,5,7].includes(t)?0xffdb9e:0xc5eaff,{front:o,rear:c}=_f[t],l={value:new Float32Array(4)},u={value:0},d={value:1},f=new tt,p=[],m=[],h=[];for(let e of[-1,1]){let[n,r]=o;for(let[i,a,o]of[[n,r,t===2?-2.15:-2.32],[...c,t===2?2.42:2.34]]){let t=p.length/3;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])p.push(i*e,a,o),m.push(t,n);h.push(t,t+1,t+2,t,t+2,t+3)}}f.setAttribute(`position`,new b(p,3)),f.setAttribute(`corner`,new b(m,2)),f.setIndex(h);let g=new B(f,new s({transparent:!0,depthWrite:!1,blending:2,uniforms:{braking:u,on:d,lampHits:l,beam:{value:new R(a)}},vertexShader:`
 attribute vec2 corner;uniform float lampHits[4];
 uniform float braking;
 varying float back,angle;
 varying vec2 coords;
 void main(){
   back=step(0.,position.z);coords=corner;
   vec4 center=modelViewMatrix*vec4(position,1.);
   vec3 direction=normalize(modelViewMatrix[2].xyz)*sign(position.z);
   angle=smoothstep(.09,.87,dot(direction,normalize(-center.xyz)));
   angle*=1.-smoothstep(9.,29.,lampHits[(position.z>0.?2:0)+(position.x>0.?1:0)]);
   center.xy+=corner*vec2(1.21,.72)*mix(1.,.48+.39*braking,back);
   center.z+=.095;
   gl_Position=projectionMatrix*center;
 }`,fragmentShader:`
 uniform float braking,on;
 uniform vec3 beam;
 varying float back,angle;
 varying vec2 coords;
 void main(){
  float d=length(coords*vec2(1.62,1.));
  float lens=exp(-7.*d)+.128*exp(-3.9*d);
  // Integrate the horizontal streak over the pixel footprint at distance.
  float band=max(.012,fwidth(coords.y)*.53);
  float streak=exp(-abs(coords.y)/band)*(.012/band)*pow(max(0.,1.-abs(coords.x)),3.);
  vec3 color=mix(beam*1.85,vec3(1.,.027,.003)*(.43+braking*2.8),back);
  gl_FragColor=vec4(color,angle*on*(.68*lens+.19*streak));
  #include <colorspace_fragment>
 }`}));g.renderOrder=3,i.add(g),r.light.onBeforeCompile=e=>{e.uniforms.braking=u,e.vertexShader=`varying float incidence;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      incidence=abs(dot(normalize(normalMatrix*normal), normalize(-mvPosition.xyz)));
    `),e.fragmentShader=`varying float incidence; uniform float braking;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    if(vColor.g<.09 && vColor.r>.2){
       bool stopOnly=vColor.r<.36;
       // Prismatic reflector flutes resolve into a continuous strip in the distance.
       float cell=panel.x*52.+panel.y*21.;
       float detail=1.-smoothstep(.24,.73,fwidth(cell));
       float lens=sin(cell*6.28318);
       float driver=(stopOnly?.082+braking*18.:1.76+braking*5.2);
       // Lens ribs over individual light pipes on the rear cluster.
       float strip=abs(panel.x)*23.+.07;
       float pipeAA=clamp(fwidth(strip),.002,.65);
       float pipe=1.-smoothstep(.22-pipeAA*.3,.43+pipeAA*.3,abs(fract(strip)-.5));
       float module=mix(.72,pipe,1.-smoothstep(.31,.64,pipeAA));
       float ruby=1.-smoothstep(.034,.083,abs(panel.y-.69));
       float axis=smoothstep(.21,.96,incidence);
       // Keep the dark partitions visible through the tinted housing.
       // Resolve the narrow core into the same average at a distance.
       float core=smoothstep(.7,1.,module)*axis;
       diffuseColor.rgb*=driver*(.28+1.09*module+.27*detail*lens)*(.58+.52*axis);
       diffuseColor.gb+=diffuseColor.r*vec2(.022,.003)*module*(.56+.44*ruby);
       diffuseColor.gb+=vec2(.046,.01)*core*(.28+braking);
       diffuseColor.gb+=vec2(.11,.019)*braking+vColor.r*vec2(.042,.012)*detail*smoothstep(.43,1.,lens);
    }else {
       float prism=panel.y*91.;
       float aperture=smoothstep(.2,.93,incidence);
       float optic=panel.x*62.+panel.y*12.;
       float facets=sin(optic*6.28318)*(1.-smoothstep(.26,.61,fwidth(optic)));
       diffuseColor.rgb*=(.38+.72*aperture+.19*facets)*vec3(.95,.98,1.06);
       diffuseColor.rgb*=2.21+.64*sin(prism*6.28318)*(1.-smoothstep(.28,.55,fwidth(prism)));
    }
    `)};let _=[],v;if(n){for(let t of[-1,1]){let n=new x(a,186,32,.325,.78,2);n.position.set(t*o[0],o[1],-2.41),n.target.position.set(t*1.38,-.5,-13.7),e.add(n,n.target),_.push(n)}(v=new P(0xff1b07,1.26,3.9)).position.set(0,.64,2.68),e.add(v)}e.userData.setLamps=(t,n)=>{u.value=+!!t.braking,d.value=t.dead?0:1-n,g.visible=d.value>.05,r.light.color.setScalar(t.dead?.015:1);let i=e.userData.finish.glow;l.value=i;for(let e=0;e<_.length;e++){let n=e?1:-1,r=z.clamp(t.steer*1.75-t.tail*4,-1.8,1.8);_[e].target.position.x=n*1.38+r,_[e].intensity=t.dead?0:(210+Math.max(0,n*r)*32)*(1-z.smoothstep(i[e],9,29))}v&&(v.intensity=t.dead?0:(t.braking?6.8:.41)*(1-.4*(Number(i[2]>29)+Number(i[3]>29))))}}function n1(e,{box:t,cyl:n,add:r,finish:i,shell:a}){let{front:[o,s],rear:[c,l]}=_f[e],u=(e,t,n,i,a,o=`trim`)=>r(new p(i,.009,6,24),a,e,t,n,0,0,0,o),d=(e,r,i,a)=>{u(e,r,i,a,0xb7bfc4),u(e,r,i-.004,a*.75,3420994),n(0xfff5e8,e,r,i-.005,a*.41,.019,`z`,`light`);for(let n=-2;n<=2;n++)t(9669489,e+n*a*.316,r,i-.007,.003,a*(1.52-n*n*.15),.004)};for(let r of[-1,1])if(e===0)for(let e of[.58,.778])d(r*e,s,-2.298,.082);else if(e===1){for(let e of[.746,.895])d(r*e,s,-2.311,.073);for(let e=0;e<3;e++)t(9700103,r*c,.93+e*.124,2.341,.126,.032,.01,0,`light`)}else if(e===2)for(let e of[.551,.851]){let i=.727+.088*(e-.551);u(r*e,i,2.39,.064,0xada29b),n(9700103,r*e,i,2.396,.054,.012,`z`,`light`);for(let n=0;n<9;n++)t(6163730,r*e,i+(n-4)*.012,2.404,.093,.003,.003)}else d(r*o,s,-2.321,e===3?.086:.129),u(r*c,l,2.295,e===6?.119:.085,8747629),n(9700103,r*c,l,2.3,e===6?.083:.052,.012,`z`,`light`);let[f,m,h]=[[.95,2.25,.54],[1.271,2.33,.56],[.846,2.369,.73],[.596,2.297,.29],[.765,2.275,.28],[.762,2.265,.3],[1.16,2.39,.72],[.996,2.235,.48]][e];t(2363413,0,f,m,h+.025,.049,.038,.012);for(let e=-6;e<=6;e++)t(9700103,e*h/13,f,m+.021,h/15,.027,.01,0,`light`);i(a)}var r1=[[1,1.4,.82,.35,-.73],[1.31,1.97,.91,.16,-.779],[.83,1.34,.665,.253,-.742],null,null,[.99,1.537,.645,.657,-.089],[1.614,2.514,.955,-.911,-1.94],[1.02,1.56,.81,.498,-.884]];function i1(e,{box:t,beam:n,add:r,finish:i,shell:a}){if(!r1[e])return;let[o,s,c,l,u]=r1[e],d=s-o,f=592913;t(f,0,o+.014,(l+u)*.5,c*1.87,.072,l-u+.46,.035),t(1448220,0,o+.048,u,c*1.84,.11,.279,.035);for(let r of[-1,1]){let i=r*c*.475;t(1646117,i,o+d*.146,l,c*.609,d*.867,.149,.061,`trim`,-.112),t(2500657,i,o+d*.663,l+.037,c*.396,d*.318,.139,.051);for(let e of[-1,1])n([i+e*.105,o,l-.104],[i+e*.056,o+d*.534,l-.056],.013,0xad4a16);e!==2&&n([r*c*.914,o,l+.237],[r*c*.889,s-.04,l+.237],.031,f)}if(e===0||e===7)for(let e of[-1,1])n([e*.64,o+.015,l+.48],[-e*.57,s-.071,l+.256],.024,9200967);r(new p(.142,.019,7,24),f,-c*.47,o+.06,u+.21,-.393),t(1448478,0,s-.127,u+.37,.248,.067,.046,.012),i(a)}function a1(e,t,n){let[r,i]=r1[t]||[.71,1.47];e.transparent=!0,e.forceSinglePass=!0,e.depthWrite=!1,e.metalness=.32,e.roughness=.091,e.onBeforeCompile=e=>{e.uniforms.wearGlass=n,e.uniforms.glassLimits={value:new re(r,i)},e.vertexShader=`varying vec3 pane,glassCurve;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pane=skin;glassCurve=mat3(modelMatrix)*vec3(.21*pane.x,.13*(pane.y-1.),0.);`),e.fragmentShader=`varying vec3 pane,glassCurve;
 uniform vec2 glassLimits;
 uniform float wearGlass;
 float shardHash(float x){return fract(sin(x*32.271)*1334.17);}
 float fracture(vec2 p){
 float r=length(p);
 float theta=atan(p.y,p.x+.000001)*1.90986;
 float ray=floor(theta+.5);
 float jitter=shardHash(ray);
 float kink=.082*sin(r*92.+jitter*6.)+.045*sin(r*231.+ray);
 float radial=abs(theta-ray+(jitter-.5)*.63+kink)*r;
 float ring=(r+.018*sin(theta*3.14)+.004*sin(17.*theta))*28.;
 float web=abs(fract(ring)-.5);
 float wire=1.-smoothstep(.00042,.0027,radial);
 float arc=(1.-smoothstep(.007,.067,web))*step(.38,shardHash(floor(ring)+ray));
 return max(wire,arc*.67)*(1.-smoothstep(.037,.105+.124*jitter,r));
 }
 `+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
 #include <normal_fragment_maps>
 // Gentle cylindrical curvature across the rear laminate. Keep it attached
 // to the vehicle even while the chase camera swings around a bend.
 // Use the factory chart across the door pivots as well as the rear
 // screen. Dents must not shift a heater wire or move the ceramic edge.
 float aft=smoothstep(.36,.91,abs(pane.z))*(1.-smoothstep(.59,.96,abs(pane.x)));
 normal=normalize(normal+mat3(viewMatrix)*glassCurve*aft);
 #ifdef MOVING_DROPS
 float filmLight=0.;
 #endif
 // Rivulets bend reflections through the glass. The local chart moves with
 // the cabin and the longer axis of the droplets follows airflow at speed.
 if(rain>.01){
   vec2 uvRain=vec2(pane.x+pane.z*.67,pane.y-.36*pane.z);
   vec2 beads=uvRain*vec2(41.,29.);
   vec2 cell=floor(beads);
   vec3 key=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
   key+=dot(key,key.yzx+33.33);
   vec3 hash=fract((key.xxy+key.yzz)*key.zyx);
   vec2 offset=fract(beads)-.25-.5*hash.xy;
   offset.y*=1.-.49*airflow;
   float size=.083+.19*hash.z;
   float detail=1.-smoothstep(.26,.99,length(fwidth(beads)));
   float bead=(1.-smoothstep(size*.71,size,length(offset)))*detail;
   normal=normalize(normal+vec3(offset*bead*2.41,0.));
   #ifdef MOVING_DROPS
    vec3 run=rivulet(pane);
    normal=normalize(normal+vec3(run.xy*.75,0.));
    filmLight=run.z;
   #endif
 }`).replace(`#include <opaque_fragment>`,`
 float height=clamp((pane.y-glassLimits.x)/(glassLimits.y-glassLimits.x),0.,1.);
 float side=smoothstep(.555,.786,abs(pane.x));
 float rear=smoothstep(.46,.95,pane.z);
 float edge=1.-smoothstep(.013,.063,min(height,1.-height));
 float band=smoothstep(.792,.892,height);
 float fresnel=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),3.);
 vec3 tint=mix(vec3(.009,.016,.024),vec3(.047,.092,.126),height);
 // Laminated edges have a denser ceramic border and a stippled transition.
 vec2 dots=vec2(pane.x*96.+pane.z*51.,pane.y*107.);
 float frit=(1.-smoothstep(.21,.38,length(fract(dots)-.5)))*(1.-smoothstep(.3,.95,length(fwidth(dots))));
 float seal=clamp(edge+frit*(1.-smoothstep(.035,.118,min(height,1.-height))),0.,1.);
 outgoingLight=outgoingLight*.46+tint*(.27+.41*side);
 outgoingLight=mix(outgoingLight,vec3(.008,.011,.016),seal*.83);
 outgoingLight*=1.-.51*band-.18*edge;
 float wire=pane.y*19.+.34*pane.x*pane.x;
 float thread=abs(fract(wire)-.5);
 float filterWidth=max(.01,fwidth(wire)*.5);
 float lines=(1.-smoothstep(.0,.035+filterWidth,thread))*rear*(1.-side)*(.038/(.038+filterWidth));
 #ifdef MOVING_DROPS
 outgoingLight+=vec3(.51,.66,.77)*filmLight*(1.-seal);
 #endif
 outgoingLight+=vec3(.148,.081,.032)*lines;
 diffuseColor.a*=clamp(.62+.13*side+.155*rear+.33*band+.39*seal+.65*fresnel,.62,1.);
 #include <opaque_fragment>
 `)}}function o1(e){let[t,n,r,i]=e.map(e=>new L(...e)),a=Math.abs(t.x+n.x+r.x+i.x)>1.6,o=a?Math.sign(t.x):0,s=a?0:Math.sign(t.z),c=[],l=[];for(let e=0;e<=6;e++)for(let u=0;u<=16;u++){let d=u/16,f=e/6,p=t.clone().lerp(n,d).lerp(i.clone().lerp(r,d),f),m=Math.sin(d*Math.PI)*Math.sin(f*Math.PI)*(a?.029:.064);p.x+=o*m,p.z+=s*m,c.push(...p.toArray());let h=e*17+u;u&&e&&l.push(h-18,h-17,h,h-18,h,h-1)}let u=new tt;return u.setAttribute(`position`,new b(c,3)),u.setIndex(l),u.computeVertexNormals(),u}function s1(e,{body:t,stripe:n,accent:r,add:i,box:a,cyl:o,beam:s,finish:c,part:l,shell:u,number:d,decal:f,face:m},h=!1){let g=1053723,_=6646128,v=0xa7aeb1,y=1319217,b=(e,n,r,i,o,s,c=.035,l=0)=>a(t,e,n,r,i,o,s,c,`paint`,l),x=[-1,1],{axle:S,rim:C,width:w,front:T,rear:E}=_f[e],D=e===3||e===4||e===5,O=e===6,k=(e,t,n,r,i,o)=>a(g,e,t,n,r,i,o,.023),A=(e,t,n,r,i)=>{o(g,e,t,n,r+.027,.081,`z`),o(i,e,t,n+Math.sign(n)*.049,r,.032,`z`,`light`)},j=(e,t,n,r,i,o)=>{for(let s=0;s<i;s++)a(_,e,t+s*o,n,r,.016,.027,.004)},M=O?[-1.593,.56,S]:[-S,S];for(let t of M){o(g,0,C,t,.082,w*2);for(let n of x){for(let e of[-1,1])s([n*.29,C+.11,t+e*.36],[n*w,C,t],.029,_);if(e===4||O){s([n*.85,C,t],[n*.51,C+.47,t],.062,g);for(let e=0;e<8;e++)o(r,n*(.81-e*.036),C+.064+e*.05,t,.082,.022,`y`,`trim`,9)}}}let N=(e,n,r,i,a,o)=>{let c=i-r;m([[-a,r,n],[a,r,n],[a-.04,i,n],[-a+.04,i,n]],y,`glass`),m([[-a,r,e],[a,r,e],[a-.04,i,e+o],[-a+.04,i,e+o]],y,`glass`),b(0,i,(e+o+n)/2,a*2+.067,.109,n-e-o+.114,.054);for(let l of x)m([[l*a,r,e],[l*a,r,n],[l*(a-.04),i,n],[l*(a-.04),i,e+o]],y,`glass`),s([l*a,r,e],[l*(a-.04),i,e+o],.049,t),b(l*(a-.026),r+c/2,n,.101,c,.153),k(l*(a+.096),r+.129,e+.207,.21,.132,.173)};if(k(0,C-.09,0,D?1.11:1.736,D?.26:.466,4.39),e===3){for(let e of x){for(let t of[-S,S]){for(let n of[.303,.486])for(let r of[-.35,.35])s([e*.263,n,t+r],[e*.993,n-.033,t],.026,g);s([e*.265,.594,t],[e*.943,.289,t],.028,v)}for(let n=0;n<3;n++)a(n===1?t:g,e*.607,.211+n*.081,-2.087+n*.068,.831,.043,.239,.016,`paint`,-.276),a(g,e*1.006,.226+n*.078,-2.096+n*.039,.033,.136,.477,.016);s([e*.323,.597,-.454],[e*.797,.747,-.518],.016,t),b(e*.813,.763,-.524,.247,.102,.138,.046);for(let t=0;t<6;t++)a(1315605,.418*e,.639,.471+t*.085,.355,.042,.05,.009,`trim`,.215)}for(let e=0;e<16;e++){let n=e=>{let t=-2.29+e*4.437,n=Math.sin(e*Math.PI);return[[-.146-.247*n,.283,t],[-.132-.225*n,.441+.252*n,t],[.132+.225*n,.441+.252*n,t],[.146+.247*n,.283,t]]},r=n(e/16),i=n((e+1)/16);for(let e=0;e<3;e++)m([r[e],r[e+1],i[e+1],i[e]],t)}b(0,.427,.126,1.108,.494,2.41,.221),k(0,.184,0,1.573,.067,2.4),i(new xe(.273,24,14),y,0,.721,-.08,0,0,0,`glass`),i(new p(.359,.034,7,32),g,0,.919,-.09,1.54),s([0,.61,-.62],[0,.93,-.44],.044,g),b(0,.737,.84,.383,.488,1.43,.128,.207),k(0,.978,.366,.271,.133,.19);for(let e of x)s([e*.21,.416,1.81],[e*.48,1.023,2.01],.041,_)}else if(e===4){b(0,.613,-1.28,1.31,.294,1.618,.138);for(let e of x){let t=(t,n,r)=>[e*t,n,r];s(t(.69,.652,-1),t(.58,1.552,-.448),.062,r),s(t(.58,1.552,-.448),t(.58,1.597,.574),.062,r),s(t(.58,1.597,.574),t(.725,.635,2.03),.062,r),s(t(.58,1.597,.574),t(-.63,.583,.83),.045,_),s(t(.58,1.597,.574),t(.709,.512,.693),.06,g),k(e*.334,.891,.212,.449,.742,.24),k(e*.334,1.272,.226,.239,.267,.206);for(let t of[-S,S])b(1.019*e,1.134,t,.519,.081,.957,.034,t>0?.197:-.197)}if(m([[-.659,.76,-.92],[.659,.76,-.92],[.57,1.531,-.44],[-.57,1.531,-.44]],y,`glass`),b(0,1.594,.016,1.276,.078,1.151),i(new p(.343,.155,10,28),g,0,1.034,1.645,-.889),h){let e=(e,t)=>i(e,t,0,1.034,1.645,-.889);e(new p(.218,.033,6,36).translate(0,0,.087),_),e(new oe(.212,.212,.168,28).rotateX(Math.PI/2),g),e(new oe(.071,.071,.102,8).rotateX(Math.PI/2).translate(0,0,.126),v);for(let t=0;t<32;t++){let n=t*Math.PI/16;for(let t of x)e(new ye(.056,.084,.147).rotateX(t*.25).translate(t*.068,.464,t*.058).rotateZ(n),1645342);t%4==0&&e(new ye(.048,.149,.035).translate(0,.133,.096).rotateZ(n),_),t%2==0&&e(new st(.009,6).translate(0,.217,.121).rotateZ(n),v)}for(let e of x){for(let t of x)s([e*.335+t*.073,.725,.035],[e*.335+t*.097,1.2,.068],.026,0xbd4120);s([e*.584,1.32,-.59],[e*.841,1.289,-.655],.019,_),a(g,e*.831,1.293,-.662,.197,.119,.085,.026),a(v,e*.831,1.293,-.613,.165,.088,.01)}}for(let e of x)s([e*.31,.781,2.1],[-e*.366,1.379,1.042],.036,r)}else if(e===5){N(-.303,1.199,.99,1.573,.697,.243),b(0,.731,.687,1.441,.622,2.45,.149),b(0,.669,1.866,1.244,.423,.782,.179),a(_,0,.772,-1.355,.89,.614,1.327,.1),a(v,0,.789,-2.167,.924,.982,.127,.06),k(0,.796,-2.231,.83,.876,.067);for(let e=-6;e<=6;e++)a(_,e*.059,.792,-2.276,.023,.813,.026);for(let e of x){for(let t=0;t<4;t++){let n=-1.426+t*.194;s([e*.344,1.044,n],[e*.704,.631,n+.181],.069,v),s([e*.704,.631,n+.181],[e*.829,.365,.063+t*.175],.065,v)}o(_,.432*e,.413,1.92,.105,.907,`z`)}}else if(O){for(let e of x){for(let t=0;t<3;t++)k(1.069*e,.45+.18*t,-.626,.276,.098,.552),a(v,1.21*e,.467+.18*t,-.626,.021,.022,.48);for(let t of[1.681,2.278])s([1.021*e,t,-1.791],[1.291*e,t,-1.953],.021,g);k(1.293*e,1.993,-1.943,.102,.477,.153);for(let t=0;t<6;t++)o(_,e*.886,1.82+t*.059,-.108,.117,.022,`y`);for(let t=0;t<9;t++)a(g,e*.86,.845+t*.062,-2.213,.262,.024,.045,.007);for(let t=0;t<3;t++)A(e*(.609+t*.144),1.158,2.315,.049,t===0?0xf2eacb:0xff3506);s([.704*e,.78,2.362],[.233*e,.638,2.367],.022,_),k(.992*e,.413,2.326,.413,.569,.073)}for(let e of x)s([.821*e,1.699,-2.267],[.218*e,1.837,-2.224],.017,g);b(0,1.264,-1.291,2.142,.912,1.837,.107),N(-2.213,-.408,1.605,2.587,1.024,.17),k(0,1.298,-2.202,1.524,.58,.115),j(0,1.094,-2.271,1.408,7,.061),k(0,2.427,-2.162,2.23,.132,.33),k(0,2.631,-1.198,1.576,.116,1.34);for(let e=-3;e<=3;e++)A(e*.237,2.626,-1.952,.061,0xffb536);s([0,1.665,-2.237],[0,2.517,-2.051],.051,g);for(let e of x){o(_,e*.881,1.677,-.108,.108,1.933,`y`),o(g,e*.881,2.659,-.108,.085,.04,`y`),b(.953*e,1.229,1.155,.54,.156,2.365);for(let t=0;t<3;t++)k(.985*e,1.342,.393+t*.778,.495,.076,.213);for(let t=0;t<4;t++)a(r,e*.877,1.242,-1.395+t*.209,.42,.671,.091,.017,`trim`,.37)}o(6580338,0,1.273,1.079,.624,2.163,`z`);for(let e of[.124,.654,1.47,2.044])i(new p(.632,.051,8,32),_,0,1.276,e);o(g,0,1.281,2.161,.494,.13,`z`),o(_,0,1.281,2.233,.389,.04,`z`),o(3159098,0,1.281,2.263,.309,.036,`z`),i(new p(.297,.021,6,36),v,0,1.281,2.284);for(let e=0;e<12;e++){let t=e*Math.PI/6;o(v,Math.cos(t)*.353,1.281+Math.sin(t)*.353,2.263,.025,.027,`z`,`trim`,6)}k(0,1.281,2.29,.433,.116,.05),a(0xffc751,0,1.281,2.32,.386,.039,.012);for(let e=0;e<3;e++)a(g,.086*(e-1),1.281,2.328,.036,.042,.008,0,`trim`,0,0,-.52);for(let e of x){s([e*.689,1.47,.142],[e*.689,1.47,2.17],.032,_);for(let t of[.21,.86,1.54,2.15])s([e*.69,1.23,t],[e*.69,1.47,t],.019,_);for(let t of[.745,.959])s([e*t,1.47,-.185],[e*t,2.59,-.185],.023,v);for(let t=0;t<6;t++)s([e*.745,1.51+t*.192,-.165],[e*.959,1.51+t*.192,-.165],.018,v);k(e*.749,2.508,-.315,.348,.131,.145),a(0xff4e12,e*.749,2.514,-.234,.29,.052,.016,.008,`light`),s([e*.892,1.67,-.306],[e*.33,2.468,-.292],.042,_),s([e*.732,1.627,-2.326],[e*.741,1.081,-2.344],.048,_)}for(let e=0;e<4;e++)o(e%2?_:g,0,1.927+.046*e,.48,.216,.05,`y`);for(let e=0;e<4;e++)a(g,0,1.936,.904+e*.227,1.082,.038,.146,.012);for(let e of[-.492,.492])s([e,1.971,.759],[e,1.971,2.032],.026,v)}for(let e of x)A(T[0]*e,T[1],-2.254,D?.087:.129,0xfff4cc),A(E[0]*e,E[1],2.227,O?.119:.085,0xff2010);c(u);let P=[0,0,0,.427,.651,.734,1.293,.695][e],F=[0,0,0,.736,.737,.765,1.084,1.003][e];for(let t of x){let n=O?-1.145:e===5?.474:0;b(t*(F-.105),P,n,.225,O?.66:D?.323:.55,O?1.286:1.489,.056),(e===4||e===5)&&s([t*F,P-.133,n-.683],[t*F,P+.167,n+.672],.025,g),e===3&&k(t*.566,.444,-.76,.323,.237,.071),f(l(t>0?`right`:`left`,t*F,P,n),d,.443,.202,.038*t,0,-.212,t*Math.PI*.5)}if(e===5){if(a(v,0,1.169,-1.124,.692,.332,.868,.079),h){for(let e=-1;e<=1;e++)i(new p(.09,.011,6,22),v,e*.213,1.185,-1.636),o(0x9b6a36,e*.213,1.185,-1.637,.069,.006,`z`,`trim`,18),a(_,e*.213,1.185,-1.644,.165,.014,.009);for(let e=-3;e<=3;e++)a(e===0?r:g,e*.055,1.337,-1.122,.025,.009,.696);for(let e of x){s([e*.238,1.351,-1.478],[e*.238,1.351,-.778],.016,_);for(let t=0;t<4;t++)o(v,e*.238,1.361,-1.45+.211*t,.021,.02,`y`,`trim`,6)}}for(let e=-1;e<=1;e++)o(g,e*.213,1.185,-1.575,.097,.119,`z`)}else e===3?a(n,0,.553,-1.528,.237,.045,1.341,.019,`trim`,-.174):O?k(0,1.567,-2.211,1.533,.131,.084):b(0,.774,-1.624,1.23,.114,1.011);l(`hood`,0,O?1.55:P+.3,-1.635);for(let t of x){let n=O?.669:D?.303:.425;if(k(0,n,t*2.242,O?2.287:2.033,O?.319:.183,.213),h&&D){for(let r of x){for(let e=0;e<3;e++){let i=r*(.575+.154*e);o(_,i,n,t*2.354,.046,.018,`z`,`trim`,12),o(395276,i,n,t*2.365,.036,.009,`z`,`trim`,12)}e!==3&&s([r*.395,n,t*2.25],[r*.558,n+.36,t*2.058],.03,_)}e!==3&&i(new p(.047,.014,6,16),r,-.461,n,t*2.372)}if(e===3&&b(0,n-.094,t*2.224,2.077,.073,.438),O)for(let e=-4;e<=4;e++)a(0xffab1a,e*.23,n,t*2.358,.129,.31,.025,.004,`trim`,0,0,.43);e===4&&s([-.713,n+.37,t*2.26],[.713,n+.37,t*2.26],.068,r);let c=l(t===1?`rear`:`front`,0,n,t*2.242);t===1&&f(c,`WF `+d,.356,.139,0,0,.122)}if(e===3){let e=1.082;for(let t of x)b(t*.943,e,2.051,.055,.307,.515);for(let n of[0,1])a(n?t:g,0,e+.141*n,1.989+.142*n,1.903,.061,.338,.02,`paint`,-.23);if(h){for(let e of x){for(let t=0;t<4;t++)a(g,e*.973,1.013+t*.049,2.088,.009,.023,.279,0,`trim`,-.23);a(v,e*.944,1.238,2.067,.056,.015,.451)}a(g,0,1.275,2.286,1.89,.037,.026)}l(`wing`,0,e,2.05)}else if(e===4){k(0,1.68,-.335,1.197,.153,.162);for(let e=-2;e<=2;e++)A(e*.216,1.681,-.443,.075,0xffeabe);l(`wing`,0,1.68,-.335)}else if(O){k(0,1.991,1.06,1.293,.126,1.937);for(let e=0;e<6;e++)a(_,0,2.071,.193+.331*e,1.296,.049,.058);if(h){for(let e of x){for(let t of[.193,.855,1.517,1.848])s([e*.626,2.064,t],[e*.626,2.193,t],.019,_),o(v,e*.543,2.103,t,.019,.023,`y`,`trim`,6);s([e*.626,2.193,.193],[e*.626,2.193,1.848],.02,v)}for(let e=-4;e<=4;e++)a(4343115,e*.103,2.066,1.019,.04,.012,1.786)}l(`wing`,0,1.99,1.06)}else k(0,1.059,1.769,1.335,.132,.304),l(`wing`,0,1.059,1.769)}function c1({body:e,stripe:t,add:n,box:r,cyl:i,beam:a,finish:o,part:s,shell:c,number:l,decal:u}){let d=526864,f=1382433,m=5593960,h=t===0xffecd2?0xff5014:0xffeccc,{sin:_,cos:v,PI:y,abs:x,pow:S,sqrt:C,max:w}=Math,T=(e,t,n)=>e+(t-e)*n,E=(e,t)=>Math.exp(-((e/t)**2)),D=(e,t,n)=>z.smoothstep(e,t,n);function O(t,r,i,a=e,o=`paint`){let s=[],c=[];for(let e=0;e<=r;e++)for(let n=0;n<=t;n++)if(s.push(...i(n/t,e/r)),n&&e){let r=e*(t+1)+n;c.push(r-t-2,r-t-1,r,r-t-2,r,r-1)}let l=new tt;l.setAttribute(`position`,new b(s,3)),l.setIndex(c),l.computeVertexNormals(),n(l,a,0,0,0,0,0,0,o)}function k(e,t,r,i,a=`trim`){let o=Array.from({length:e+1},(n,r)=>new L(...t(r/e)));n(new g(new Se(o),e,r,6,!1),i,0,0,0,0,0,0,a)}let A=e=>e<0?-1.48:1.47,j=e=>E(e-A(e),.61),M=e=>1.016+.179*j(e)+.03*D(e,0,1)-.083*D(x(e),1.87,2.38),N=e=>.832+.09*D(e,.17,1.89)-.302*D(-e,.84,2.56),P=e=>.785+.249*j(e)+.062*D(e,.22,1.5)-.212*D(-e,1.77,2.36),F=(e,t,n=0)=>{let r=x(e)/M(t);return[e,T(N(t),P(t),D(r,.36,.86))-.112*S(r,20)-.019*E(r-.48,.083)+n,t]},I=(e,t)=>{let n=.528*D(t,-1.149,.04)*(1-D(t,.22,1.763)),r=(x(e)/.845)**2;return[e,N(t)+n*(1-.18*r-.82*r**3.32)-.014*r,t]};r(d,0,.336,0,1.544,.314,4.38,.104),r(f,0,.405,-1.46,1.311,.206,1.43,.065);for(let[n,r,i,a]of[[-1.165,-.184,2108476,`glass`],[-.184,.59,e,`paint`],[.59,1.82,1317925,`glass`]]){let e=a===`paint`;if(O(40,14,(e,t)=>I((2*e-1)*.845,T(n,r,t)),e?1516595:i,`glass`),e){O(22,8,(e,t)=>{let i=I((2*e-1)*.586,T(n,r,t));return i[1]+=.012,i});for(let[e,i,a]of[[0,.338,t],[.208,.039,h],[-.208,.039,h]])O(6,6,(t,a)=>{let o=I(e+i*(t-.5),T(n,r,a));return o[1]+=.019,o},a)}}for(let t of[-1,1]){k(32,e=>I(t*T(.777,.572,D(e,0,.51)),T(-1.087,.57,e)),.028,e,`paint`),k(16,e=>I(t*T(.565,.779,e),T(.59,1.55,e)),.048,e,`paint`),k(6,e=>I(t*T(.819,.563,e),T(.644,.38,e)),.02,d);for(let e=3;e<6;e++){let n=.784+.145*e;O(8,2,(r,i)=>{let a=I(t*r*(.589+e*.017),n+.055*i);return a[1]+=.021+i*.032,a},f,`trim`)}k(12,e=>I(t*.752*e,-1.05+.092*e*e),.019,d);let n=(e,n)=>{let r=I(t*.354-.281+.56*e,-.932+.093*e);return r[1]+=n,r};k(12,e=>n(e,.029),.009,f),a(n(.51,.045),[t*.357+.23,.859,-1.049],.009,m),k(16,e=>I(t*.624*e,.59),.014,d);for(let[e,n]of[[-2.338,-1.98],[-1.98,-.98],[-.98,.97],[.97,1.97],[1.97,2.32]]){let r=x(e-n)>1?30:24;if(O(13,r,(r,i)=>{let a=T(e,n,i);return F(t*T(e<=-1.98?.653:0,M(a),r),a)}),e===-.98)continue;let i=e=>{let t=x(e-A(e));return t<=.501?.415+C(w(0,.5**2-t*t)):.188},a=(e,n)=>{let r=M(n),a=F(r,n);return[t*(r+.018*_(e*y)-.047*e*e),T(a[1],i(n),e),n]};O(5,r,(t,r)=>a(t,T(e,n,r)))}for(let n of[-1.48,1.47]){let r=(e,r,i)=>[t*i,.414+_(y*e)*r,n+v(y*e)*r];O(3,34,(e,t)=>r(t,.476+e*.046,1.194-.013*e),e),O(2,34,(e,t)=>r(t,.476,T(1.194,.786,e)),d,`trim`);for(let r of[-1,1])O(4,4,(e,i)=>[t*T(1.19-.033*i,1.06,e),.433-i*.249,n+r*(.477+.112*e)],e)}a([t*.865,.803,-.74],[t*1.095,.921,-.581],.019,m),r(e,1.116*t,.948,-.59,.219,.089,.164,.044,`paint`,0,.22*t),r(m,1.117*t,.946,-.511,.161,.061,.018,.012,`glass`,0,.22*t),r(d,1.013*t,.177,0,.214,.127,2.013,.042),r(h,t*1.116,.162,0,.018,.026,1.947,.01)}for(let e of[-1,1]){let t=(t,n,r)=>F(e*(.515+.478*t-.032*n),-2.297+.123*t+.197*n,r);O(12,5,(e,n)=>t(e,n,.014),d,`trim`);for(let e of[.03,.965])k(12,n=>t(n,e,.023),.009,m);for(let e of[.14,.87])k(12,n=>t(.073+.853*n,e,.032),.009,0x98d6ff,`light`);for(let e of[.23,.48,.74]){let r=t(e,.49,.033);n(new p(.041,.008,8,20),9873597,...r,.73),n(new xe(.032,12,8),0xb1e8ff,...r,0,0,0,`light`)}}for(let e of[-1,1]){for(let t=0;t<5;t++)r(f,e*.861,.986-t*.013,1.534+t*.078,.237,.034,.049,.012,`trim`,.146);for(let t=0;t<12;t++){let n=t*Math.PI/6;i(0xffb093,e*.551+Math.sin(n)*.111,.727+Math.cos(n)*.111,2.392,.009,.012,`z`,`light`,5)}}for(let e=0;e<4;e++)r(d,0,.924,1.738+e*.082,.789,.03,.052,.009);r(d,0,.726,2.254,2.104,.369,.191,.084),r(e,0,.887,2.281,2.078,.103,.123,.049,`paint`);for(let e of[-1,1]){for(let t of[.551,.851]){let r=.727+.088*(t-.551);i(d,e*t,r,2.346,.147,.054,`z`,`trim`,32);for(let[i,a,o,s]of[[.131,.011,m,`trim`],[.111,.019,0xff1b09,`light`],[.082,.006,0xff3710,`light`]])n(new p(i,a,6,32),o,e*t,r,2.378,0,0,0,s);i(6689803,e*t,r,2.38,.059,.012,`z`,`trim`)}for(let t=0;t<4;t++)r(m,e*.316,.656+.044*t,2.357,.162,.012,.017)}r(0xff2407,0,.846,2.355,.787,.021,.017,0,`light`),o(c),u(c,`WF `+l,.408,.165,0,.732,2.36);for(let e of[-1,1]){let n=(t,n,r=0)=>{let i=T(-.976,.966,n),a=F(M(i),i),o=.117*E(i-.613,.294)*_(t*y);return[e*(M(i)+.027*_(t*y)-.054*t*t-o+r),T(a[1],.218,t),i]};O(10,32,n),O(6,12,(e,t)=>n(.16+.79*e,.918-.323*e+.07*t,.009),d,`trim`),O(3,22,(e,t)=>n(.59+.216*e,.008+.978*t,.016),t),O(2,22,(e,t)=>n(.824+.061*e,.008+.978*t,.017),h);for(let e of[.01,.985])k(6,t=>n(t,e,.005),.008,d);r(f,e*1.045,.698,.258,.031,.032,.192,.012),u(s(e>0?`right`:`left`,e,.515,0),l,.476,.215,.093*e,.049,-.36,e*y/2)}O(22,28,(e,t)=>F((e-.5)*1.32,T(-2.338,-.98,t),.002));for(let[e,n,r]of[[-.171,.171,t],[.19,.229,h],[-.229,-.19,h]])O(4,24,(t,r)=>F(T(e,n,t),T(-2.338,-1.087,r),.012),r);for(let e of[-1,1]){k(20,t=>F(.651*e,T(-2.338,-1.085,t),.003),.008,d);for(let t=0;t<6;t++)O(8,2,(n,r)=>F((.315+.235*n)*e,-1.913+.091*t+.053*r+.034*n,.018+.016*r),d,`trim`)}s(`hood`,0,.695,-1.67),O(34,4,(e,t)=>{let n=(2*e-1)*.99,r=F(n,-2.338);return r[1]=T(.41,r[1],t),r[2]-=.028*(1-t),r}),r(e,0,.425,-2.244,1.998,.158,.215,.068,`paint`),r(d,0,.327,-2.295,2.048,.268,.235,.083);for(let t of[-1,1]){r(e,t*.562,.351,-2.399,.075,.276,.111,.027,`paint`,0,0,-.388*t);for(let e=0;e<3;e++)r(m,t*.793,.277+.052*e,-2.417,.343,.012,.041,.004)}for(let e=-7;e<=7;e++)r(m,.06*e,.323,-2.413,.011,.169,.018);r(f,0,.168,-2.239,2.136,.093,.532,.042),r(h,0,.176,-2.498,1.952,.019,.013),s(`front`,0,.378,-2.279),r(e,0,.481,2.239,2.093,.211,.178,.074,`paint`),r(d,0,.297,2.22,2.123,.223,.253,.062);for(let e of[-1,1])r(h,e*.688,.529,2.328,.657,.033,.027,.008),r(f,e*.692,.447,2.313,.546,.079,.06,.018);r(f,0,.212,2.268,1.971,.078,.303,.016,`trim`,-.19);for(let e=-4;e<=4;e++)r(2566445,e*.219,.21,2.238,.022,.129,.393,.009,`trim`,-.24);s(`rear`,0,.39,2.269);for(let t of[-1,1]){for(let e of[1.885,2.023])a([t*.471,.87,e],[t*.567,1.194,2.133],.021,m);r(e,t*1.101,1.199,2.111,.041,.196,.419,.018,`paint`,-.132)}O(28,6,(e,t)=>[(e-.5)*2.2,1.179+.063*t*t+.034*(2*e-1)**2,1.916+t*.381],f,`trim`),r(f,0,1.196,2.101,2.186,.037,.315,.016,`trim`,-.105),k(16,e=>[(e-.5)*2.2,1.234+.034*(2*e-1)**2,2.298],.017,h),s(`wing`,0,1.18,2.12)}var l1=new L;function u1(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;l1.copy(t),l1[r]=0,l1.normalize();let l=.5*o/(o+s),u=1-l1.angleTo(e)/c;return Math.sign(l1[n])===1?u*l:s/(o+s)+l+l*(1-u)}var d1=class e extends ye{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=u1(m,c,`z`,`y`,i,n),f[a+1]=1-u1(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-u1(m,c,`z`,`y`,i,n),f[a+1]=1-u1(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-u1(m,c,`x`,`z`,i,e),f[a+1]=u1(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-u1(m,c,`x`,`z`,i,e),f[a+1]=1-u1(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-u1(m,c,`x`,`y`,i,e),f[a+1]=1-u1(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=u1(m,c,`x`,`y`,i,e),f[a+1]=1-u1(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function f1(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new tt;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=p1(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=p1(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function p1(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ce(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function m1(e){let t=[[1,-.181,3423817],[1,-.125,6904398],[1.05,-.116,0xbbab93],[1.04,-.103,9398591],[1,-.094,0xa35e46],[1,-.062,7755391],[1,-.036,4746916],[1.025,-.019,6917804],[1.05,-.008,0xb8c1bb],[1.02,.003,0xe8e3d8],[.914,.008,0xbbbbb0],[.864,.001,6378322],[.847,-.022,3944502],[.83,-.071,1840928],[.79,-.138,526603]],n=new ne(t.map(([t,n])=>new re(t*e,n)),24).rotateX(Math.PI/2),r=new ce(new Float32Array(n.attributes.position.count*3),3),i=t.map(([,,e])=>new R(e));for(let e=0;e<r.count;e++){let n=i[e%t.length];r.setXYZ(e,n.r,n.g,n.b)}return n.setAttribute(`color`,r)}function h1(e,t,{box:n,piece:r,cylinder:i}){let a=1515564,o=9147546,s=1053465;for(let c of[-1,1]){let l=c*.49;n(l,e-.338,0,.206,.095,.87,s);for(let t of[-1,1]){let r=t*.326;n(l,e-.299,r,.234,.062,.184,o),n(l,e-.252,r,.28,.077,.126,a),n(c*.663,e-.206,r,.077,.106,.089,o),i(c*.66,e-.217,r+t*.052,.021,.022,2435891)}n(.66*c,e-.219,0,.133,.132,1.094,a),n(.661*c,e-.144,0,.107,.026,1.047,7832202),n(.661*c,e-.126,0,.051,.014,.744,0xe55217),n(.458*c,e-.172,0,.555,.101,.177,3950673);let u=t===`avenger`?.499:t===`swarm`?.278:.406,d=t===`avenger`?.5:.69;for(let t=0;t<2;t++){let n=t*.052,a=[[u,.052-n,d-.038],[u+.018,.04-n,d+.074],[u+.021,-.085-n,d+.109],[.52+n,-.152,.647],[.566+n,-.157,.474],[.566+n,-.18,.238]],l=new Se(a.map(([e,t,n])=>new L(e*c,t,n)));r(new g(l,13,.017,6,!1),0,e,0,t?0xb45320:s),i(c*u,e+.052-n,d+.012,.026,.078,o)}n(.591*c,e-.136,.42,.109,.041,.044,o)}n(0,e-.213,.528,1.24,.092,.049,2370616);for(let t=-5;t<=5;t++)n(t*.055,e-.216,.555,.028,.065,.009,461327)}function g1(e,t,n,{piece:r,box:i}){let a=Math.sign(e);i(e,t-.083,n,.108,.077,.244,2633787),i(e,t-.031,n,.15,.014,.288,0xb6b6ae);for(let i of[-1,1])r(new oe(.024,.024,.12,6).rotateZ(Math.PI/2),e,t-.082,n+i*.073,0xabb7bc),r(new oe(.012,.012,.011,6).rotateZ(Math.PI/2),e+a*.06,t-.082,n+i*.073,1120288)}function _1(e,t,n){let r=new ye(e,t,n),{position:i,normal:a}=r.attributes,o=Math.min(.039,.24*Math.min(e,t,n)),s=Array.from({length:8},()=>[]),c=Array.from(r.index.array);for(let e=0;e<i.count;e++){let t=+(i.getX(e)>0)|(i.getY(e)>0?2:0)|(i.getZ(e)>0?4:0);for(let n=0;n<3;n++)a.getComponent(e,n)?s[t][n]=e:i.setComponent(e,n,i.getComponent(e,n)-(t>>n&1?o:-o))}for(let e=0;e<8;e++){let[t,n,r]=s[e],i=e===1||e===2||e===4||e===7;i?c.push(t,n,r):c.push(t,r,n);for(let t=0;t<3;t++){if(e&1<<t)continue;let n=e|1<<t,r=(t+1)%3,a=(t+2)%3,o=s[e][r],l=s[e][a],u=s[n][r],d=s[n][a];i?c.push(l,o,u,l,u,d):c.push(o,l,d,o,d,u)}}return r.setIndex(c),r.clearGroups(),r}function v1(){let e=new fe({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 lampAxis;varying vec2 opticUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
lampAxis=normal;opticUV=uv;`),e.fragmentShader=`varying vec3 lampAxis;varying vec2 opticUV;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 lens=opticUV*2.-1.;
      float radius=length(lens);
      float cap=smoothstep(.86,.98,abs(lampAxis.z));
      float glint=1.-smoothstep(.02,.23,length(lens-vec2(-.24,.32)));
      float lensAA=max(.008,fwidth(radius));
      float core=1.-smoothstep(.33,.96,radius);
      float edge=1.-smoothstep(.78,1.,radius);
      float angle=atan(lens.y,lens.x+.0001);
      float facet=cos(angle*24.)*(1.-smoothstep(.035,.125,lensAA));
      float slit=1.-smoothstep(.16,.46,abs(opticUV.y-.5));
      diffuseColor.rgb*=mix(.18+.91*slit,.115+.52*edge+.106*facet+core*.83,cap);
      diffuseColor.rgb+=vColor.rgb*(.12+.23*core)*cap+vec3(.54,.66,.72)*glint*cap;
    `)},e}function y1(e){let t=new Ee({vertexColors:!0,map:e,metalness:.69,roughness:.31});return t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 fitting;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
fitting=position;`),e.fragmentShader=`varying vec3 fitting;
`+e.fragmentShader.replace(`#include <map_fragment>`,`vec4 ink=texture2D(map,vMapUv);`).replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Work in metres so the diagonal twill changes direction across a
      // rolled edge. Fade the weave to its mean below a pixel footprint.
      float carbon=(1.-smoothstep(.019,.042,diffuseColor.g))*step(.009,diffuseColor.g);
      vec2 cloth=mat2(.8,.6,-.6,.8)*vec2(fitting.x+fitting.y,fitting.z-.61*fitting.y)*99.;
      float detail=1.-smoothstep(.23,.68,length(fwidth(cloth)));
      float over=step(1.5,mod(floor(cloth.x)-floor(cloth.y),4.));
      float yarn=cos(6.28318*mix(cloth.x,cloth.y,over));
      float twill=carbon*detail*(.4-over+.44*yarn);
      float facing=clamp(abs(dot(normalize(vViewPosition),normalize(vNormal))),0.,1.);
      diffuseColor.rgb*=1.+twill*.48+carbon*.25;
      diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb,ink.a*.94);
      float metalTone=dot(diffuseColor.rgb,vec3(.27,.62,.11));
      float anodized=smoothstep(.10,.42,abs(diffuseColor.r-diffuseColor.b));
      float bare=smoothstep(.018,.23,metalTone)*(1.-anodized);
      float reach=1.-smoothstep(7.,23.,length(vViewPosition));
      vec2 grain=vec2(fitting.z*96.+fitting.x*35.,fitting.y*173.+fitting.x*61.);
      float resolve=1.-smoothstep(.22,.66,length(fwidth(grain)));
      float tool=sin(grain.y*6.283+sin(grain.x*.61))*resolve;
      float dust=fract(52.982*fract(dot(floor(grain*vec2(.42,1.)),vec2(.06711,.00584))))-.5;
      float cut=reach*(.48*tool+.67*dust*resolve)*(1.-carbon);
      diffuseColor.rgb*=1.+cut*.32+bare*.15;
      vec2 lattice=vec2(fitting.z+fitting.x,fitting.y)*49.;
      float footprint=length(fwidth(lattice));
      if(vMapUv.x>1.5) {
        lattice.x+=.5*mod(floor(lattice.y),2.);
        vec2 hole=fract(lattice)-.5;
        float port=1.-smoothstep(.29,.44,length(hole));
        diffuseColor.rgb*=mix(.46,1.1-.98*port,1.-smoothstep(.22,1.,footprint));
      }
      float rim=1.-facing;
      diffuseColor.rgb+=vec3(.043,.057,.069)*rim*rim*(1.-anodized);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.49-.28*bare-.19*anodized+.17*cut-.18*carbon+.11*twill+.085*ink.a,.145,.61);
    `).replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      metalnessFactor=mix(.42+.53*bare-.22*anodized,.12,carbon)*(1.-.87*ink.a);
    `)},t}function b1(e,t,n,r){let i=new ye(2,2,1,10,1,7),a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i),s=a.getZ(i)+.5,c=n*(.083+1.42*Math.sqrt(s)*(1-s));a.setXYZ(i,o*e*.5,r*(s-.5)+.041*o*o-.022*Math.sin(s*Math.PI)+a.getY(i)*c,(s-.5)*t+.068*o*o*(1-s))}return i.computeVertexNormals(),i}function x1(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`),n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)},r=(e,n,r,i,a)=>{t.font=`italic 900 `+r+`px Arial, sans-serif`,t.fillStyle=a,t.fillText(i,e,n)},i=`#fa6324`,a=`#f3ece0`;n(0,12,1024,8,i),n(0,210,1024,5,a),r(184,151,96,`WRECKFANG`,a);for(let e=0;e<5;e++)for(let t=0;t<5;t++)(t+e)%2==0&&(n(24+24*t,56+e*24,24,24,a),n(880+24*t,56+e*24,24,24,a));n(0,264,490,239,`#08111b83`),n(22,289,13,164,i),r(61,378,77,`WF  //  27`,a),r(65,417,24,`COMPOSITE   ARMOUR`,a);for(let e=0;e<8;e++)n(334+e*14,440,9,24,e%3==0?i:a);n(536,280,476,195,`#0e151a`),n(545,290,461,57,i),r(569,332,39,`CAUTION   /   HOT`,`#080b12`);for(let e=0;e<51;e++)n(569+e*8,377,1+e*7%6,54,a);let o=new de(e);return o.colorSpace=ut,o.anisotropy=4,o}function S1(e,t){let{uv:n,normal:r}=e.attributes;for(let e=0;e<n.count;e++){let i=Math.abs(r.getX(e))>.94,a=r.getY(e)>.88,o=n.getX(e),s=n.getY(e);t===`wing`&&a?n.setXY(e,.02+.96*o,.54+.46*s):t===`armor`&&i?n.setXY(e,.48*o,.48*s):t===`warning`&&a?n.setXY(e,.52+.48*o,.48*s):n.setXY(e,t===`grille`?2:0,1)}}function C1(e,t,n){let r=t>=8?yr(t):null,i=r?.mode||0;e.metalness=i===3?.94:i===5?.69:i===4?.38:e.metalness,e.roughness=i===3?.133:i===1?.18:i===4?.275:e.roughness,i>=4&&(e.iridescence=i===5?.87:.33,e.iridescenceIOR=1.55);let a=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+`-livery`,e.onBeforeCompile=(e,t)=>{a(e,t),e.uniforms.paintMode={value:i},e.uniforms.tailHue={value:new R(r?.end||0xffffff)},e.uniforms.graphic={value:gr[n.decal]?.level||0},e.fragmentShader=`uniform int paintMode,graphic; uniform vec3 tailHue;
`+e.fragmentShader.replace(`// Keep the automotive`,`
    float lateral=abs(panel.x);
    float zed=panel.z,band=panel.y+.09*zed;
    float facing=1.-abs(dot(normalize(vViewPosition),normalize(vNormal)));
    if(paintMode==2)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,smoothstep(-1.82,1.72,zed)*.96);
    if(paintMode==3)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.91,1.),.38);
    if(paintMode>=4)diffuseColor.rgb=mix(diffuseColor.rgb,tailHue,pow(facing,paintMode==4?2.6:1.25)*.95);
    if(graphic>0){
     float m=0.,x=panel.x;
     vec2 uv=vec2(zed,lateral>.78?panel.y:x);
     if(graphic==1)m=step(.5,fract((floor(uv.x*5.)+floor(uv.y*5.))*.5))*step(.44,band)*step(band,1.2);
     if(graphic==2)m=smoothstep(.115,.125,lateral)*(1.-smoothstep(.34,.35,lateral));
     if(graphic==3)m=step(band,.83+.14*sin(zed*5.+x)+.075*cos(zed*13.))*step(.4,band);
     if(graphic==4)m=step(.91,max(fract(uv.x*4.),fract(uv.y*4.)));
     if(graphic==5)m=step(.48,fract((zed+band*.84)*3.))*step(abs(zed-.28+band*.6),.66);
     if(graphic==6){vec2 q=uv*6.;q.x+=mod(floor(q.y),2.)*.5;m=step(.35,length(fract(q)-.5))*step(zed,.52);}
     if(graphic==7){vec2 q=vec2(mod(uv.x+.48,.96)-.48,uv.y-.82);m=step(length(q),.22+.095*cos(5.*atan(q.y,q.x))); }
     if(graphic==8)m=step(.77,fract(4.*uv.y+sin(uv.x*3.)));
     if(graphic==9)m=step(.68,fract(zed*1.85+lateral*.75+.18*sin(band*6.+zed*5.)));
     if(graphic==10)m=step(abs(zed+.98),.3)+step(abs(zed-1.3),.14);
     vec3 ink=dot(diffuseColor.rgb,vec3(.21,.71,.08))>.37?vec3(.009,.015,.024):vec3(.99,.86,.61);
     diffuseColor.rgb=mix(diffuseColor.rgb,ink,m*.92);
    }
    // Keep the automotive`)}}function w1(e,t,n,r,{box:i,cylinder:a,piece:o,bake:s,detailed:c}){let{wheels:l,shell:u}=e.userData,d=r(`spring`),f=r(`engine`),p=r(`armor`),m=r(`turbo`),h=1120288,_=0x9daab6,v=5070184;if(d){let t=[],r=[],a=[0,0xffbb0c,0xfa3432,1498879][d];e.userData.damping=1-d*.11;let c=new L(0,1,0),f=new L;for(let c of l){let{x:l,y:u,z:f}=c.position,p=Math.sign(l),m=n===6&&f===.56,y=p*Math.max(Math.abs(l)+.115,[1.083,1.11,1.09,.94,.93,.93,1.04,1.09][n]),b=m?-1:-Math.sign(f),x=n===6&&f>1?.58:u+.1,S=new L(y,u*.64,f+b*x),C=new L(y-.076*p,u*1.8+.086,f+b*(x+.17)),w=C.distanceTo(S);r.push({edge:y,side:p,head:C});let T=new A;T.name=`coilover`,i(-.16*p,.032,0,.39,.072,.11,v),i(-.32*p,.036,-b*.115,.082,.075,.32,h);let E=(e,t,n,r)=>o(new oe(e,e,t,12),0,n,0,r);E(.041,w*.92,w*.5,_),E(.058,w*.4,w*.24,v);for(let e of[.055,.22,.83,.95])E(.083,.036,w*e,e===.22?a:h);let D=5+d,O=[];for(let e=0;e<=D*10;e++){let t=e*Math.PI/5;O.push(new L(.068*Math.cos(t),w*(.24+.57*e/(D*10)),.068*Math.sin(t)))}o(new g(new Se(O),D*10,.014+d*.001,5,!1),0,0,0,a),s(T),e.add(T),t.push({unit:T,wheel:c,head:C,foot:S,length:w,y:u})}for(let{edge:e,side:t,head:n}of r)i(e-t*.245,n.y,n.z,.57,.1,.17,h),i(e,n.y,n.z,.055,.074,.095,_);e.userData.updateSprings=e=>{for(let{unit:n,wheel:r,head:i,foot:a,length:o,y:s}of t)n.visible=!e&&r.visible,n.position.copy(a),n.position.y+=r.position.y-s,f.copy(i).applyQuaternion(u.quaternion).add(u.position).sub(n.position),n.scale.y=f.length()/o,n.quaternion.setFromUnitVectors(c,f.normalize())},e.userData.updateSprings(!1)}if(f){let e=[.972,1.29,.737,.559,.83,1.265,2.709,1.02][n],t=n===3?.35:.45+f*.087,r=.07+f*.047,s=[0,_,0xe78f20,0xda2825,3573231][f];if(i(0,e-.043,-1.6,t+.055,.18,.62,h),i(0,e+r*.5,-1.58,t,r,.51,v),c){let n=_1(t+.052,.049,.583),a=n.attributes.position;for(let e=0;e<a.count;e++){let t=a.getZ(e)+.292;a.setX(e,a.getX(e)*(1-.25*t)),a.setY(e,a.getY(e)-.059*t)}n.computeVertexNormals(),o(n,0,e+r+.015,-1.59,s),o(new ye(t-.03,r*.73,.024),0,e+r*.55,-1.842,3489608,!1,`grille`),i(0,e+.013,-1.852,t+.006,.027,.069,h)}else i(0,e+r,-1.58,t+.035,.04,.55,s),i(0,e+r*.55,-1.842,t-.03,r*.73,.025,263947);for(let n=0;n<f+1;n++)i(0,e+r+(c?.024+n*.005:.026),-1.385-n*.09,t*.82,.026,.038,h);for(let n of[-1,1])if(i(n*t*.46,e+r*.51,-1.856,.022,r,.032,_),f>=3){let i=n*t*.237;a(i,e+r*.53,-1.861,t*.115,.077,_),a(i,e+r*.53,-1.902,t*.089,.014,h)}}for(let r of[-1,1]){if(p){let e=r*[1,1.034,1,.755,.731,.811,.884,.981][n],a=[.6,.765,.546,.464,.52,.611,.714,.62][n],s=n===6?1.16:Math.min(1.48,2*(t.axle-t.rim-.38)),l=n===6?-.54:0,u=[0,0xabbac2,5531253,2698808][p];i(e-r*.12,a,l,.35,.3,s,h);for(let t=0;t<p;t++){let n=l-s/2+(t+.5)*s/p;if(c?o(_1(.083,.28+.04*p,s/p-.027),e+r*.066,a,n,u,!1,t===Math.floor(p/2)?`armor`:void 0):i(e+r*.066,a,n,.083,.28+.04*p,s/p-.027,u),i(e+r*.11,a-.075,n,.018,.029,s/p-.077,0xf89521),c){for(let t of[-1,1]){let i=n+t*(.5*s/p-.061);o(new oe(.031,.031,.012,8).rotateZ(Math.PI/2),e+r*.111,a+.108,i,1054235),o(new oe(.021,.021,.018,6).rotateZ(Math.PI/2),e+r*.115,a+.108,i,0x9eaaad)}let c=s/p-.099;i(e+r*.109,a-.028,n,.012,.016,c,1053205),i(e+r*.111,a-.02,n,.012,.005,c,6450812),t!==Math.floor(p/2)&&o(new ye(.013,.069,c),e+r*.109,a+.038,n,4805727,!1,`grille`)}else for(let t of[-1,1])i(e+r*.114,a+.09,n+t*(s/p*.5-.058),.026,.037,.037,_)}}if(m){let[n,i]=t.exhaust,s=r*n,l=Math.min(n*.94,.119+.016*m),u=2.5+.055*m;e.userData.nozzle=u+.012;let d=[0,0xff8816,2998015,9394431][m];if(c){o(m1(l),s,i,u,null);let e=u-.148-2.19;a(s,i,2.19+e/2,l*.97,e,h),a(s,i,u-.128,l*.84,.014,d,!0),a(s,i,u-.115,l*.61,.021,592655);continue}a(s,i,(2.19+u)/2,l,u-2.19,h);for(let e=0;e<=m;e++)a(s,i,u-.084-e*.055,l*1.06,.025,e%2?v:_);a(s,i,u-.026,l*1.08,.052,_),a(s,i,u+.002,l*.89,.008,d,!0),a(s,i,u+.009,l*.69,.006,263952)}}}function T1(e,t,n,r,i=!0){let{shell:a,wheels:o}=e.userData,c=e=>gr[n[e]]?.level||0,l,u,d=new Map,f=1252646,p=6846080,m=0xff6617,h=(e,t,n,r,a,o,s,c=0)=>g((i&&Math.min(r,a,o)>.04?_1(r,a,o):new ye(r,a,o)).rotateZ(c),e,t,n,s);function g(e,t,n,r,a,o=!1,s){if(i&&!o&&S1(e,s),e.translate(t,n,r),a!==null){let t=new R(a),n=new Float32Array(e.attributes.position.count*3);for(let e=0;e<n.length;e+=3)t.toArray(n,e);e.setAttribute(`color`,new ce(n,3))}d.has(o)||d.set(o,[]),d.get(o).push(e)}let _=(e,t,n,r,a,o,s=!1)=>g(new oe(r,r,a,i?r<.039?6:r<.125?12:20:r<.125?7:10).rotateX(Math.PI/2),e,t,n,o,s);function v(e){for(let[t,n]of d){let r=new B(f1(n),t?u??=i?v1():new fe({vertexColors:!0}):i?l??=y1(x1()):new Ee({vertexColors:!0,metalness:.61,roughness:.34}));r.name=t?`equipment-lights`:`equipment`,r.castShadow=!t,r.receiveShadow=!0,e.add(r),n.forEach(e=>e.dispose())}d.clear()}function y(e,t,n,r,i){for(let a=0;a<i;a++){let o=a*2*Math.PI/i;_(e+r*Math.cos(o),t+r*Math.sin(o),n,.015,.016,0xb8c3c7)}}w1(e,t,r,c,{box:h,cylinder:_,piece:g,bake:v,detailed:i});let b=c(`bumper`),x=c(`wing`),S=c(`neon`);if(b)for(let e of[-1,1]){let t=e*2.38;h(0,.44,t,2.12,.12+.012*b,.18,f),h(0,.49,t+e*.096,1.95,.034,.018,b%2?m:p);for(let n of[-1,1]){h(n*.78,.44,t-e*.28,.11,.135,.59,f),h(n*.74,.55,t,.106,.28+.032*b,.17,p,n*.032*b);for(let r=0;r<b;r++)h(n*(.12+.075*r),.42,t+e*.098,.033,.145,.02,m,.38)}if(i){for(let n of[-1,1]){g(new ye(.21,.081,.015),n*.606,.421,t+e*.093,5661033,!1,`grille`),h(n*.606,.369,t+e*.095,.23,.013,.028,9673628),h(n*.929,.44,t,.22,.17,.21,4215651,n*.088);for(let r of[.895,.968])_(r*n,.44,t+e*.108,.019,.018,0xbccace)}if(e>0)for(let e of[-.56,-.31,0,.31,.56])g(new ye(.027,.119,.44).rotateX(-.18),e,.325,t-.07,2304051)}b>=4&&h(0,.74,t,1.68,.063,.097,p)}if(x){let n=e.userData.parts.wing,o=n&&[0,1,2,3,7].includes(r),s=Math.max(t.height*.8+.24+x*.058,o?n.position.y+.04:0),c=o?n.position.z:1.76,l=1.9+x*.09;if(!i&&o)n.scale.x=l/2;else{if(o){v(a);for(let e of n.children)e.geometry?.dispose();n.clear(),n.position.set(0,s,c)}for(let e of[-1,1]){let t=r===7?.29:s*.51;g(_1(.058,t,.164).rotateX(.18),e*.614,s-.47*t,c-.052,f),g(_1(.042,t*.77,.069).rotateX(-.27),e*.615,s-.44*t,c+.04,p),i?g1(e*.614,s,c,{piece:g,box:h}):h(e*.614,s-.056,c,.126,.05,.271,6582137);let n=e*(l*.5-.012),a=_1(.047,.193+.019*x,.483),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e),n=o.getZ(e);o.setY(e,t+n*.24),o.setZ(e,n+.37*t)}a.computeVertexNormals(),g(a,n,s+.036,c+.026,2436149);for(let t=-1;t<=1;t++)g(new ye(.007,.129,.046).rotateX(.56),n+e*.024,s+.036+t*.018,c+.026+t*.078,t===1?0xe1d8c0:m);for(let t of[-1,1]){let r=t*.176;g(new oe(.017,.017,.014,6).rotateZ(Math.PI/2),n+e*.024,s+.039+.23*r,c+.025+r,0xb7bdc1)}}if(g(b1(l,.415,.062,.063),0,s,c,1580841,!1,`wing`),x>3&&g(b1(l,.17,.03,.078),0,s+.076,c+.138,3621708),o){v(n);for(let e of n.children)e.geometry.translate(0,-s,-c)}}}if(c(`tire`))for(let e of o)e.scale.x*=1+.035*c(`tire`);if(S){let t=[0,5295871,0xff770a,9587455,8716032,0xff1154,65470][S];for(let e of[-1,1])g(new ye(.053,.045,2.75),e*.946,.245,0,t,!0);let n=new B(new dt(4.3,6.8),new s({transparent:!0,depthWrite:!1,blending:2,uniforms:{ink:{value:new R(t)}},vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 ink;void main(){vec2 d=abs(v-.5)*2.;gl_FragColor=vec4(ink,.72*(1.-smoothstep(.3,.99,length(d*vec2(1.,.98)))));}`}));n.rotation.x=-Math.PI/2,n.position.y=.077,e.add(n)}if(v(a),!n.special)return;let C=n.special,w=new A,T=new A,E=t.height+.32;w.scale.x=1/t.breadth,e.add(w),i&&h1(E,C,{box:h,piece:g,cylinder:_}),h(0,E-.23,0,1.53,.105,1.02,f);for(let e of[-1,1])h(e*.495,E-.395,0,.14,.39,.8,p),i||h(e*.665,E-.17,0,.076,.054,1.01,m);if(C===`avenger`){_(0,E,.25,.28,1.05,f);for(let e of[-.23,.04,.53,.78])_(0,E,e,.29,.051,p);if(_(0,E,.823,.215,.05,m),_(0,E,.86,.133,.05,f),i){_(0,E,.888,.112,.018,p),_(0,E,.901,.087,.015,527630),_(0,E,.911,.044,.015,0xa3acb2),y(0,E,.851,.177,10);for(let e of[-1,1]){h(.39*e,E,.67,.239,.369,.057,f);for(let t=-2;t<=2;t++)h(.39*e,E+t*.052,.704,.194,.019,.025,9147802);g(new ye(.234,.034,.207),.39*e,E+.238,.319,4413028,!1,`warning`),_(.39*e,E-.139,.705,.023,.02,m,!0)}}for(let e of[-1,1]){h(.39*e,E,.3,.29,.42,.71,p);for(let t=0;t<6;t++)h(.39*e,E,.06+t*.09,.303,.438,.031,f)}v(w),T.position.y=E,w.add(T);for(let e=0;e<7;e++){let t=e*Math.PI*2/7,n=Math.cos(t)*.162,r=Math.sin(t)*.162;_(n,r,-.93,.052,1.38,5529967),_(n,r,-1.621,.039,.006,132104),i&&(_(n,r,-1.593,.059,.039,9799542),_(n,r,-1.572,.061,.015,3159876))}for(let e of[-1.48,-.94,-.45])_(0,0,e,.224,.09,f),i&&g(new oe(.226,.226,.021,20,1,!0).rotateX(Math.PI/2),0,0,e-.024,0xb28b64);v(T)}else for(let[e,n,r]of br(t.height,C)){let t=C===`swarm`,a=t?.17:.19;h(e,n,-.018,a*2.05,.39,1.37,f);for(let t=0;t<5;t++)h(e,n,.61-t*.195,a*2.11,.408,.045,p);if(_(e,n,.69,a,.065,p),_(e,n,.735,a*.74,.04,t?0xf16012:2667737,!0),i){y(e,n,.729,a*.869,8),_(e,n,.758,a*.6,.021,f),_(e,n,.774,a*.42,.022,t?8008213:2118501),_(e,n,.791,a*.27,.018,t?0xffab45:9568255,!0);for(let t of[-1,1]){h(e+t*a*.75,n+.202,-.029,.029,.043,1.17,9083810);for(let r=0;r<5;r++)h(e+t*a*1.043,n-.035,-.535+r*.076,.023,.16,.036,5990512,0)}h(e,n+.205,-.021,a*.93,.034,1.18,3489611),g(new ye(a*1.21,.015,.124),e,n+.229,.31,4344923,!1,`warning`),h(e,n+.225,-.27,.036,.012,.42,t?m:2740952),_(e,n,r-.007,a*.41,.023,1317923),_(e,n,r-.02,a*.235,.01,t?0xc73a1c:0xd4ffff,!0)}if(_(e,n,-.72,a,.14,p),_(e,n,-.8,a*.87,.08,f),_(e,n,r+.04,a*.55,.08,t?0xff4a23:8388607,!0),!t){_(e,n,-.985,.112,.47,p);for(let t=0;t<4;t++){let r=-.86-t*.099;_(e,n,r,.14,i?.018:.043,3589887,!0),i&&_(e,n,r+.028,.146,.032,3622485)}}}if(v(w),!i){let n=new A;if(n.scale.copy(w.scale),n.visible=!1,e.add(n),h(0,E-.24,0,1.48,.15,.97,f),C===`avenger`)h(0,E,.22,.95,.48,1.09,p),_(0,E,-.92,.207,1.39,f);else for(let[e,n,r]of br(t.height,C))h(e,n,0,.34,.39,1.36,f),_(e,n,r*.5,.125,-r,p);v(n),e.userData.rackDetail=(e,t)=>{let r=e>(n.visible?78:94);w.visible=!t&&!r,n.visible=!t&&r}}e.userData.accessories=(e,t)=>{w.visible=!e.dead,e.special?.active&&(T.rotation.z+=t*31)}}function E1(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new de(r);return i.colorSpace=ut,i.anisotropy=4,i}var e0=Math.PI/2,t0=7567746,n0=1185051,r0=395280,i0=0xc2c7cb;function a0(e,t=0,n=t,r=null,i={}){let a=new A,o=new A,s={},l=[];a.add(o);let u=n<8?Cf[n]:new R(yr(n).base).getHex(),d=t===0?0xff5309:0xffb819,f=[1,2,4,5].includes(n)?n0:0xffecd2,m={paint:new it({clearcoat:.96,clearcoatRoughness:.083,map:r,metalness:e===6?.32:.48,roughness:e===6?.354:.248,vertexColors:!0,side:2}),trim:new Ee({metalness:.56,roughness:.369,vertexColors:!0,side:2}),glass:new Ee({metalness:.63,roughness:.058,vertexColors:!0,side:2}),tire:new Ee({metalness:.07,roughness:.88,vertexColors:!0}),light:new fe({vertexColors:!0})},h={};function g(e,t,n,r,i,a=0,o=0,s=0,c=`trim`){let l=e.index?e.toNonIndexed():e;l.rotateX(a),l.rotateY(o),l.rotateZ(s),l.translate(n,r,i);let u=new Float32Array(l.attributes.position.count*3),d=new R(t);for(let e=0;e<u.length;e+=3)d.toArray(u,e);if(l.setAttribute(`color`,new ce(u,3)),c===`paint`){let e=l.attributes.position,t=[];for(let n=0;n<e.count;n++)t.push((e.getX(n)+e.getZ(n)*.62)*.26+.5,(e.getY(n)+e.getZ(n)*.19)*.55);l.setAttribute(`uv`,new b(t,2))}else l.deleteAttribute(`uv`);(h[c]??=[]).push(l)}function _(e,n,r,i,a,o,s,c=0,l=`trim`,u=0,d=0,f=0){g(c?new d1(a,o,s,l===`paint`&&!t?3:1,c):new ye(a,o,s),e,n,r,i,u,d,f,l)}function v(e,n,r,i,a,o,s=`x`,c=`trim`,l=24){g(new oe(a,a,o,t?Math.min(14,l):l),e,n,r,i,s===`z`?e0:0,0,s===`x`?e0:0,c)}function y(e,t,n=`paint`){if(n===`glass`&&e.length===4){g(o1(e),t,0,0,0,0,0,0,n);for(let t=0;t<4;t++)S(e[t],e[(t+1)%4],.019,1053724);return}let r=new tt,i=[];for(let t=1;t<e.length-1;t++)i.push(...e[0],...e[t],...e[t+1]);r.setAttribute(`position`,new b(i,3)),r.computeVertexNormals(),g(r,t,0,0,0,0,0,0,n)}function x(e,n=0,r=0,i=0){for(let[a,o]of Object.entries(h)){let s=f1(o);a!==`tire`&&s.setAttribute(`skin`,s.attributes.position.clone()),s.translate(-n,-r,-i);let c=new B(s,m[a]);c.castShadow=a!==`light`&&(!t||a!==`trim`),c.receiveShadow=!0,e.add(c)}return e.position.set(n,r,i),h={},e}function S(e,t,n,r){let i=new L(...e),a=new L(...t).sub(i),o=i.clone().addScaledVector(a,.5),s=new oe(n,n,a.length(),8);s.applyQuaternion(new c().setFromUnitVectors(new L(0,1,0),a.normalize())),g(s,r,...o.toArray())}let C=String([27,16,88,31,7,44,63,92][t]).padStart(2,`0`),w=_f[e];a.scale.x=w.breadth;let T={body:u,stripe:f,accent:d,add:g,box:_,cyl:v,beam:S,finish:x,part:function(e,t,n,r){let i=x(new A,t,n,r);return i.name=e,o.add(i),s[e]=i,i},shell:o,number:C,decal:function(e,t,n,r,i,a,o,s=0){let c=E1(256,112,e=>{let n=t.length>2;e.fillStyle=n?`#101722`:`#ede4c7`,e.fillRect(0,0,256,112),e.fillStyle=n?`#dfc99f`:`#15171d`,e.fillRect(0,0,256,21),e.fillStyle=n?`#212121`:`#f3e6c8`,e.font=`bold 17px Arial`,e.textAlign=`center`,e.fillText(n?`RED ROCK COUNTY`:`WRECKFANG    /    WORKS`,128,16),e.fillStyle=n?`#f9eed0`:`#16191c`,e.font=n?`900 81px Arial`:`italic 900 85px Arial`,e.fillText(t,128,98,224),n||(e.fillStyle=`#f45c18`,e.fillRect(0,21,19,91),e.fillRect(237,21,19,91))}),l=new B(new dt(n,r),new Ee({map:c,metalness:.14,roughness:.4,emissiveMap:c,emissive:t.length>2?3290936:7895160}));l.position.set(i,a,o),l.rotation.y=s,e.add(l)},face:y};[0,1,7].includes(e)?v_(e,t,T):(e===2?c1(T):s1(e,T,!t),b_(e,t,T),n1(e,T)),i1(e,{box:_,beam:S,add:g,finish:x,shell:o});let E={};for(let n of[-1,1]){let r=n*w.mount[0];vt(n,!t,{add:g,box:_,cyl:v});let i=E[n]=x(new A);i.position.x=r,i.name=`barrel`,i.position.y=w.mount[1],i.scale.set(e===2?.71:1,e===2?.65:1,w.mount[2]),i.position.z=-2.35+w.mount[2],i.userData.home=i.position.z,o.add(i),I(i,i)}let D=[null,0xcad2e1,0xffb22f,0xf26324,2001407,0xdc1646,0xfdf9ff][gr[i.rim]?.level??0],O=gr[i.tire]?.level||0,k=[0xefe7c8,6675962,0xffc427,0xff4840,0xb994ff][O],j=(e,n,r)=>new p(e,n,t?4:5,t?22:r);for(let n of[-.945,.945])for(let r of Tg(e,w)){let i=Math.sign(n);if(g(new ne([[.276,-.164],[.366,-.181],[.4,-.174],[.428,-.15],[.439,-.114],[.442,0],[.439,.114],[.428,.15],[.4,.174],[.366,.181],[.276,.164]].map(e=>new re(...e)),t?22:44),2105379,0,0,0,0,0,e0,`tire`),v(4408134,.181*i,0,0,.334,.019),v(r0,.196*i,0,0,.308,.018),v(6841187,.199*i,0,0,.245,.013),!t)for(let e of[.127,.169,.202,.235,.245])g(new mt(e-.002,e+.002,36),3158068,i*.207,0,0,0,e0);if(v(r0,i*.209,0,0,.124,.012),g(j(.299,.013,40),r0,.216*i,0,0,0,e0),g(j(.351,.008,42),3421239,.178*i,0,0,0,e0),!t)for(let e=0;e<32;e++){let t=e*Math.PI/16;g(new st(.009,6),r0,.208*i,.222*Math.sin(t),.222*Math.cos(t),0,i*e0)}g(j(.317,D?.017:.014,40),D??8751241,(D?.218:.212)*i,0,0,0,e0),g(j(.379,.013,38),855568,.172*i,0,0,0,e0);let o=[5,7,6,15,6,5,8,12][e],s=D??[6317162,4406840,0xa48662,2106412,0xe1a431,0xb0aba5,7038811,0xe7e5d3][e],c=[1,4,6].includes(e);for(let n=0;n<o;n++){let r=n*2*Math.PI/o,a=c?.088:e===5?.069:e===0?.054:.026;for(let n of e===2||e===0?[1,-1]:[1]){let o=r+n*(e===2?.133:.058),c=(e,t,r,a)=>{let s=o+n*t;return[[-.5,-.024],[-.5,-.006],[-.36,0],[.36,0],[.5,-.006],[.5,-.024]].map(([t,n])=>[i*(a+n),e*Math.cos(s)-r*t*Math.sin(s),e*Math.sin(s)+r*t*Math.cos(s)])},l=[c(.063,-.034,a,.24),c(.175,.076,a*.62,.231),c(.302,.139,a*1.07,.244)];for(let e=1;e<l.length;e++){let n=l[e-1],r=l[e];for(let e=0;e<5;e++)t&&e!==2||y([n[e],r[e],r[e+1],n[e+1]],e===2?s:e===0||e===4?n0:i0,`trim`)}}}c&&(v(3420982,.216*i,0,0,.163,.056),g(j(.29,.022,36),s,.223*i,0,0,0,e0)),v(t0,.226*i,0,0,.081,.048),v(D??d,.25*i,0,0,.052,.016),t||(v(t0,.261*i,0,0,.038,.012,`x`,`trim`,6),v(n0,.268*i,0,0,.024,.003,`x`,`trim`,6),g(new mt(.307,.314,48),i0,.228*i,0,0,0,e0),v(n0,.241*i,.273,.035,.009,.045,`x`,`trim`,8),v(i0,.265*i,.273,.035,.01,.009,`x`,`trim`,8));for(let e=0;e<5;e++)v(i0,.251*i,.066*Math.cos(e*1.257),.066*Math.sin(e*1.257),.01,.016,`x`,`trim`,6);if(!t)for(let e=0;e<24;e++)v(c?i0:n0,(c?.251:.225)*i,.28*Math.cos(e*.262),.28*Math.sin(e*.262),.011,.012,`x`,`trim`,6);if(O){g(new p(.392,.011,6,56),k,i*.178,0,0,0,e0);for(let e=0;e<2;e++)for(let t=0;t<O;t++){let n=e*Math.PI+1.33+t*.115;_(k,i*.183,.363*Math.cos(n),.363*Math.sin(n),.006,.03,.022,0,`trim`,n)}}if(c&&!O)for(let e=0;e<24;e++){let t=e*Math.PI/12;_(1381913,0,.433*Math.cos(t),.433*Math.sin(t),.374,.031,.073,0,`tire`,t)}let u=x(new A);for(let e of u.children)e.castShadow=e.material===m.tire;if(!c&&!t){let t=new B(new d1(.048,.169,.079,1,.014),new Ee({color:e===3?0xffb803:0xae2010,metalness:.32,roughness:.29}));t.position.set(.195*i,0,.196),u.add(t),t.name=`caliper`}let f=e===5&&r<0?.371:w.rim,h=[r>0?1.23:1,1.27,1.065,r>0?1.39:1.19,1.146,r>0?1.54:.798,1.39,1.057][e];if(u.scale.set(h,f/.444,f/.444),u.position.set(w.width*i,f,r),!t){let e=E1(384,384,e=>{e.translate(192,192),e.fillStyle=`#`+k.toString(16).padStart(6,`0`),e.font=`bold 22px Arial`,e.textAlign=`center`;for(let t of[`W R E C K F A N G`,[`R A C I N G   /   R S`,`T O U R I N G`,`S E M I   S L I C K`,`C O M P O U N D`,`U L T R A`][O]]){e.save();for(let n=0;n<t.length;n++)e.save(),e.rotate((n-t.length/2)*.082),e.fillText(t[n],0,-153),e.restore();e.restore(),e.rotate(Math.PI)}}),t=new B(new dt(.879,.879),new fe({map:e,alphaTest:.4}));t.position.x=.185*i,t.rotation.y=i*e0,u.add(t)}a.add(u),l.push(u)}v(2762533,-.071,0,0,.061,.215),v(5392449,0,0,0,.212,.034),v(9471872,.018,0,0,.202,.008),v(4932930,.025,0,0,.126,.027),v(8549995,.05,0,0,.073,.046);for(let e=0;e<5;e++){let t=e*Math.PI*.4;v(9670016,.054,.098*Math.cos(t),.098*Math.sin(t),.013,.052,`x`,`trim`,6)}_(8597015,.006,.018,.176,.094,.163,.071,.013);let M=x(new A);M.visible=!1,a.add(M),m.tire.onBeforeCompile=e=>{e.uniforms.compound={value:O},e.vertexShader=`varying vec3 tyre;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 tyre=position;`),e.fragmentShader=`uniform int compound; varying vec3 tyre;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     #include <color_fragment>
     float tread=smoothstep(.391,.423,length(tyre.yz));
     float tile=atan(tyre.y,tyre.z)*10.186+abs(tyre.x)*3.8;
     float groove=1.-smoothstep(.021,.115,abs(fract(tile)-.5));
     float line=1.-smoothstep(.023,.094,abs(fract(tyre.x*14.)-.5));
     if(compound==1) groove=max(groove,1.-smoothstep(.055,.12,abs(fract(tile*2.)-.5)));
     if(compound==2){line=1.-smoothstep(.005,.014,abs(abs(tyre.x)-.078));groove*=smoothstep(.08,.12,abs(tyre.x));}
     if(compound==3){line=1.-smoothstep(.012,.021,abs(tyre.x));groove*=.35;}
     if(compound==4){line=1.-smoothstep(.003,.009,abs(abs(tyre.x)-.113));groove=0.;}
     float treadMask=1.-smoothstep(.16,.65,fwidth(tile));
     float sipes=mix(.12,groove,treadMask);
     float channels=max(line,sipes)*tread;
     float sideRing=length(tyre.yz);
     float rib=1.-smoothstep(.001,.004+fwidth(sideRing),abs(sideRing-.383));
     float mould=1.-smoothstep(.001,.003+fwidth(sideRing),abs(sideRing-.365));
     float ridges=sin(tile*18.84956)*(1.-smoothstep(.06,.19,fwidth(tile)));
     float shoulder=smoothstep(.365,.38,sideRing)*(1.-tread);
     diffuseColor.rgb*=(1.19+.39*tread-1.04*channels+.3*rib-.23*mould+.24*shoulder*ridges);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.67+.17*channels-.11*rib+.06*tread-.08*shoulder*ridges,.49,.94);
      `).replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
      vec3 aRubber=cross(ty,normal),bRubber=cross(normal,tx);
      float relief=.0016*rib-.0048*channels*treadMask;
      float detRubber=dot(tx,aRubber);
      normal=normalize(normal-sign(detRubber)*(dFdx(relief)*aRubber+dFdy(relief)*bRubber)/max(abs(detRubber),1.e-7));
      `)},e===6&&o0(o);let N=r_(e,t,w,T),P=o.children.find(e=>e.material===m.trim);if(P){let e=P.geometry,t=f1(h.trim);t.setAttribute(`skin`,t.attributes.position.clone()),P.geometry=f1([e,t]),e.dispose(),t.dispose(),h={}}else x(o);let F={value:0};a1(m.glass,e,F),!t&&r&&(m.trim.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
          #include <roughnessmap_fragment>
          vec2 uvTwill=vec2(panel.x+.64*panel.z,panel.y-.58*panel.z);
          vec2 tow=vec2(uvTwill.x+uvTwill.y,uvTwill.x-uvTwill.y)*64.;
          float visibility=1.-smoothstep(.31,1.12,length(fwidth(tow)));
          float graphite=1.-smoothstep(.019,.084,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
          vec2 thread=fract(tow);
          float crossOver=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
          float strand=mix(thread.x,thread.y,crossOver);
          float rib=4.*strand*(1.-strand);
          float weave=(rib-.64)*visibility*graphite;
          float polished=(1.-graphite)*smoothstep(.14,.33,diffuseColor.g);
          // Crossed fibres flash alternately under the sky. Anodised
          // collars pick up a thin blue to straw heat band near the outlets.
          float grain=sin(uvTwill.y*628.+.7*sin(uvTwill.x*45.));
          float satin=(1.-smoothstep(.004,.018,fwidth(uvTwill.y)))*grain;
          float band=sin(panel.z*43.+panel.x*7.);
          float titanium=smoothstep(2.19,2.38,panel.z)*(1.-smoothstep(.29,.52,panel.y))*(1.-graphite);
          diffuseColor.rgb*=1.+weave*.56+.12*polished*satin;
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.49,.72,1.19),vec3(1.16,.89,.58),.5+.5*band),titanium);
          roughnessFactor=clamp(roughnessFactor-.132*polished-.11*weave,.17,.56);
        `).replace(`#include <metalnessmap_fragment>`,`
          #include <metalnessmap_fragment>
          metalnessFactor=mix(metalnessFactor,.86,polished);
        `)}),r&&(m.paint.onBeforeCompile=e=>{e.uniforms.damage=F,e.vertexShader=`varying vec3 vWorldCurve;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      // The common shell coordinates keep reflections continuous across
      // panels with different local pivots. Round the painted shoulder.
      float roll=smoothstep(.58,1.08,abs(skin.x));
      float belt=smoothstep(.64,.98,skin.y)*(1.-smoothstep(1.04,1.27,skin.y));
      float haunch=smoothstep(.68,1.83,skin.z)*smoothstep(.53,.98,abs(skin.x));
      float bend=sin(clamp((skin.y-.85)*18.,-3.14,3.14));
      // Flared shoulders and a recessed sill bend the reflected
      // skyline along the stamped belt line, even on straight panels.
      float flank=roll*(1.-smoothstep(1.65,2.32,abs(skin.z)));
      float lower=smoothstep(.26,.51,skin.y)*(1.-smoothstep(.51,.84,skin.y));
      vec3 crease=vec3(sign(skin.x)*.069,bend*.138,.049)*haunch;
      crease+=vec3(sign(skin.x)*.079*lower, .155*bend*belt-.123*lower,skin.z*.042)*flank;
      // Give the tail a convex return below the lip. Use continuous
      // body coordinates so the stripes follow the same reflection.
      float tail=smoothstep(1.9,2.37,skin.z)*smoothstep(.44,.86,skin.y);
      crease+=tail*vec3(.156*skin.x,.19*sin(clamp((skin.y-.94)*12.,-1.57,1.57)),0.);
      vWorldCurve=mat3(modelMatrix)*(vec3(skin.x*(.069+.117*roll*belt),.033*roll*belt,skin.z*.034)+crease);`),e.fragmentShader=`varying vec3 vWorldCurve;
`+e.fragmentShader,e.fragmentShader=`uniform float damage;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
 #include <color_fragment>
 // Keep the automotive colour underneath a distinct, much smoother clear layer.
 vec2 sampleCell=floor(vMapUv*761.);
 float flake=fract(52.982*fract(dot(sampleCell,vec2(.06711,.00584))));
 float detailFade=1.-smoothstep(.00068,.0024,length(fwidth(vMapUv)));
 diffuseColor.rgb*=.966+(.11*flake-.053)*detailFade;
 // Damage is uniform for each car, so intact paint skips both reads
 // without introducing a derivative discontinuity at the chip edges.
 float exposed=0.,ash=0.;
 if(damage>0.){
   float patina=texture2D(map,vMapUv*1.65).r;
   ash=damage*smoothstep(.31,.91,1.-patina)*.16;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.023,.014,.011),ash);
   if(damage>.35){
     float stain=texture2D(map,vMapUv*.68+.22).g;
     float chips=1.-smoothstep(.02,.165,patina-.115*damage);
     exposed=.21*chips*smoothstep(.35,.97,damage);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.073,.063)*stain,exposed*.92);
     diffuseColor.rgb+=vec3(.27,.21,.16)*smoothstep(.785,.88,stain)*exposed*damage;
   }
 }
 `),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        float polishBand=smoothstep(.25,.88,panel.y);
        roughnessFactor=clamp(roughnessFactor+.48*exposed+.09*(flake-.5)*detailFade+.07-.118*polishBand-.044*rain,.115,.93);
      `).replace(`#include <clearcoat_normal_fragment_maps>`,`
        #include <clearcoat_normal_fragment_maps>
        #ifdef USE_CLEARCOAT
        vec2 peel=texture2D(map,vMapUv*12.).rg-.5;
        // Bind microtexture to the stamped panel. Transform surface slopes
        // through the local tangent frame so highlights turn with the car.
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);
        vec3 alongY=cross(py,normal),alongX=cross(normal,px);
        vec3 tu=alongY*ux.x+alongX*uy.x;
        vec3 tv=alongY*ux.y+alongX*uy.y;
        float invSpan=inversesqrt(max(1.e-21,max(dot(tu,tu),dot(tv,tv))));
        vec3 orangePeel=(tu*peel.x+tv*peel.y)*invSpan;
        vec3 bent=mat3(viewMatrix)*vWorldCurve;
        clearcoatNormal=normalize(clearcoatNormal+orangePeel*.017+bent);
        normal=normalize(normal+bent*.74);
        // Angle-dependent pigment under the clear coat. Break up highlights
        // at flake scale only inside the camera's sampling limit.
        float grazingCoat=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        float intactCoat=1.-max(exposed,ash);
        // Dark pigment at face-on angles, cooler reflected light on the shoulder.
        diffuseColor.rgb*=mix(vec3(.92,.92,.93),vec3(.84,1.06,1.36),grazingCoat*intactCoat);
        float shoulder=smoothstep(.62,.89,abs(panel.x))*(1.-smoothstep(.81,1.32,panel.y));
        diffuseColor.rgb*=1.+.138*polishBand-.20*(1.-polishBand)-.135*shoulder;
        // Metallic flakes return light through the pigment twice. Keep
        // the tint on the base layer and let the clear layer reflect white.
        float flop=smoothstep(.06,.81,grazingCoat)*intactCoat*polishBand;
        diffuseColor.rgb*=1.-.32*flop;
        diffuseColor.rgb+=sqrt(diffuseColor.rgb)*vec3(.059,.081,.095)*flop;
        float coverage=1.-smoothstep(.33,1.62,339.*length(abs(ux)+abs(uy)));
        vec2 grainId=floor(vMapUv*339.);
        vec2 scatter=fract(vec2(.75487766,.56984029)*dot(grainId,vec2(31.73,17.39)))-.5;
        float sparkle=coverage*intactCoat*smoothstep(.015,.18,dot(scatter,scatter));
        normal=normalize(normal+invSpan*(tu*scatter.x+tv*scatter.y)*(.18*sparkle));
        roughnessFactor=clamp(roughnessFactor+.024*(1.-coverage)-.024*sparkle,.105,.96);
        // Saturated colour under a transparent top coat. Preserve white
        // decals and bare metal even on the edge facing away from the sun.
        float chroma=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
        float pigment=clamp(intactCoat*smoothstep(.02,.23,chroma),0.,1.);
        // Saturated base coats absorb stray light on both passes through
        // the binder. Keep the dielectric clear layer and vinyl neutral.
        vec3 tintRoot=sqrt(max(diffuseColor.rgb,vec3(0.)));
        diffuseColor.rgb*=mix(vec3(1.),.49+.39*tintRoot,pigment);
        roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.234),pigment*.73);
        #endif
      `)});function I(e,t){t.updateMatrix();for(let n of e.children)n.geometry.attributes.skin.applyMatrix4(t.matrix)}let ee=-1;function te(e){if(ee!==e){for(let n of[-1,1]){let r=E[n],i=r.getObjectByName(`muzzle`);i&&(i.removeFromParent(),i.traverse(e=>e.geometry?.dispose()));let a=bt(e,n,{box:_,cyl:v,finish:x,add:g,detail:!t,group:new A});a.name=`muzzle`,I(a,r),r.add(a)}ee=e}}return a.userData={nozzle:N,knuckle:M,guns:E,parts:s,wheels:l,shell:o,mats:m,wear:F,equip:te},t1(a,e,t===0),!t&&r&&C1(m.paint,n,i),a.userData.finish=T_(m,r,!t),a_(o,m,tn[e]?.[+!!t]),te(w.weapon),(!t||Object.keys(i).length)&&T1(a,w,i,e,!t),a}function o0(e){let t=new L;e.traverse(e=>{if(!e.isMesh||e.geometry.type===`PlaneGeometry`||e.parent.name===`barrel`)return;let{position:n,normal:r}=e.geometry.attributes,i=e.parent.position,a=(e,t,n)=>z.smoothstep(e,t,n);for(let o=0;o<n.count;o++){t.fromBufferAttribute(n,o).add(i);let{x:s,y:c,z:l}=t,u=Math.abs(s),d=Math.abs(l),f=a(u,.29,1.14),p=a(d,1.55,2.452),m=a(c,1.98,2.74),h=Math.exp(-((d-1.45)**2)/.19),g=.32;t.x*=1+g*(.057*h-.047*p-.072*m),t.z-=Math.sign(l)*g*f*p*(l>0?.122:.194),t.y+=g*(h*f*.064-m*u*u*.122-(l<0?.071:.035)*p),e.geometry.attributes.skin?.setXYZ(o,t.x,t.y,t.z),t.sub(i),n.setXYZ(o,t.x,t.y,t.z),t.fromBufferAttribute(r,o),t.x+=g*Math.sign(s)*(.185*f*p*Math.abs(t.z)+m*u*.2*t.y),t.normalize(),r.setXYZ(o,t.x,t.y,t.z)}e.geometry.computeBoundingSphere()})}var s0={weapon:[`무기`,0xffaf37],shield:[`실드`,4443391],repair:[`수리`,6684576],emp:[`EMP`,0xc58aff]};vn(s0,[0]);function c0(e){let t=`#`+s0[e][1].toString(16);return E1(176,176,n=>{n.lineJoin=`round`,n.lineCap=`round`,n.lineWidth=9,n.strokeStyle=t;let r=n.createLinearGradient(0,20,24,173);r.addColorStop(0,`#36495b`),r.addColorStop(.46,`#101d29`),r.addColorStop(.49,`#0a121d`),r.addColorStop(1,`#182536`),n.fillStyle=r;let i=new Path2D(`M88 7 L164 50 V126 L88 169 L12 126 V50 Z`);n.fill(i),n.lineWidth=5,n.stroke(i),n.save(),n.clip(i),n.fillStyle=`#0004`;for(let e=8;e<172;e+=5)n.fillRect(8,e,159,1.24);for(let e=0;e<6;e++){let t=e*Math.PI/3,r=88+68*Math.sin(t),i=88+68*Math.cos(t);n.beginPath(),n.arc(r,i,4.15,0,Math.PI*2),n.fillStyle=`#030a12`,n.fill(),n.beginPath(),n.arc(r,i-.65,2.33,0,Math.PI*2),n.fillStyle=`#909fa8`,n.fill()}n.restore(),n.shadowColor=t,n.shadowBlur=8,n.lineWidth=9,n.fillStyle=t;let a=new Path2D({weapon:`M45 118 V68 L56 48 L67 68 V118 Z M76 118 V55 L88 34 L100 55 V118 Z M109 118 V68 L120 48 L131 68 V118 Z M45 126 H131 V136 H45Z`,shield:`M88 39 L126 55 Q126 113 88 137 Q50 113 50 55 Z`,repair:`M74 43 H102 V74 H133 V102 H102 V133 H74 V102 H43 V74 H74Z`,emp:`M106 31 L52 97 H86 L70 145 L129 79 H94 Z`}[e]);e===`shield`?n.stroke(a):n.fill(a)})}function l0(e,t){let n=new dt(4.56,6.84);n.rotateX(-Math.PI/2),n.translate(0,0,1.14);let r=new s({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{cycle:t,ink:{value:new R(e)}},vertexShader:`
      varying vec2 road;
      void main(){
        road=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 road;
      uniform float cycle;
      uniform vec3 ink;
      void main(){
        float r=length(road);
        float aa=clamp(fwidth(r),.01,.15);
        float lit=1.-smoothstep(.045,.09+aa,abs(r-1.09));
        float fade=1.-smoothstep(1.78,2.21,r);
        float pulse=1.-smoothstep(.016,.062+aa,abs(r-1.16-cycle*.96));
        float x=abs(road.x);
        float z=road.y-.66*x;
        float stripe=1.-smoothstep(.053,.124+aa,abs(mod(z-.8+.53,1.06)-.53));
        float marks=stripe*smoothstep(1.08,1.22,x)*(1.-smoothstep(1.79,1.93,x))*
          smoothstep(.43,.58,z)*(1.-smoothstep(3.16,3.27,z));
        float beam=max(lit,max(marks*.91,pulse*(1.-cycle)*fade*.71));
        float glow=fade*(.09+.2/(1.+42.*(r-1.09)*(r-1.09)));
        float contact=.62*(1.-smoothstep(.15,1.12,length(road*vec2(.91,1.48))));
        float alpha=clamp(beam*.83+glow+contact,0.,.95);
        gl_FragColor=vec4(ink*(beam*.94+glow*.84)/max(alpha,.01),alpha);
        #include <colorspace_fragment>
      }`});return new B(n,r)}function u0(e,t,n){let r={value:0},i=Object.fromEntries(Object.keys(s0).map(e=>[e,c0(e)])),a=new Set,o=t.pads.map(n=>{let o=s0[n.type][1],s=new A,c=l0(o,r),l=new B(new dt(1.98,1.98),new fe({map:i[n.type],forceSinglePass:!0,transparent:!0,side:2,depthWrite:!1}));s.position.copy(t.track.point(n.s,n.x,.067)),s.quaternion.copy(t.track.at(n.s).q);let u=new A,d=new Ee({color:6120297,metalness:.72,roughness:.28}),f=new fe({color:o}),m=new T;for(let e=0;e<6;e++){let t=e*Math.PI/3;m[e?`lineTo`:`moveTo`](Math.sin(t)*.918,Math.cos(t)*.918)}m.closePath();let h=new B(new be(m,{depth:.42,bevelSegments:2,bevelSize:.067,bevelThickness:.065}),d);h.position.z=-.21,h.castShadow=!0;let g=new B(new p(.936,.024,5,6),f);if(g.rotation.z=Math.PI/6,g.position.z=.25,l.position.z=.288,u.add(h,g,l),s.add(u,c),n.type===`weapon`){let e=e=>{e.fillStyle=`#140e08fa`,e.fillRect(0,0,320,88*t.laps),e.fillStyle=`#ffc465`,e.font=`900 53px KR, sans-serif`,e.textAlign=`center`;for(let r=0;r<t.laps;r++)e.fillText(vf[t.crate(t.player,n,r+1)].name,160,88*r+63,304)},r=E1(320,88*t.laps,e);s.userData.refreshLabel=()=>{e(r.image.getContext(`2d`)),r.needsUpdate=!0},r.repeat.y=1/t.laps;let i=new B(new dt(3.5,.96),new fe({map:r,forceSinglePass:!0,transparent:!0,depthWrite:!1,side:2}));i.position.y=1.51,u.add(i)}return a.has(n.type)||(a.add(n.type),s.traverse(e=>{e.isMesh&&(e.userData.launchDraw=!0)})),e.add(s),{group:s,dock:u,p:n}}),c=new xe(1,40,24),l=new mt(.934,1,80),u=n.map((t,n)=>{let r=new s({transparent:!0,depthWrite:!1,blending:2,uniforms:{pulse:{value:0},ink:{value:new R(4374527)}},vertexShader:`varying vec3 n;varying vec2 v;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;varying vec2 v;uniform float pulse;uniform vec3 ink;
 void main(){
 vec2 p=v*vec2(26.,13.);
 p.x+=mod(floor(p.y),2.)*.5;
 float line=step(.944,max(fract(p.x),fract(p.y)));
 float edge=pow(1.-abs(normalize(n).z),2.);
 gl_FragColor=vec4(ink,.032+.14*line+.71*edge+pulse*(.27+.72*line));
 #include <colorspace_fragment>
 }`}),i=new B(c,r);i.position.y=.87,i.scale.set(1.58,1.53,3.05);let a=new B(l,new fe({transparent:!0,color:0xc78bff,blending:2,depthWrite:!1,side:2}));return n||(i.userData.launchDraw=a.userData.launchDraw=!0),a.rotation.x=-Math.PI/2,t.add(i),e.add(a),{bubble:i,wave:a,life:0}});return{refreshLabels(){for(let{group:e}of o)e.userData.refreshLabel?.()},activate(e,n){let r=u[e.id];r.life=n===`emp`?.48:.32,r.type=n,r.wave.position.copy(t.pos(e,.64)),r.wave.material.color.set(s0[n][1])},update(e){r.value=t.t*1.38%1;for(let{group:e,dock:n,p:r}of o){if(e.visible=!t.player.finish&&(r.type===`weapon`?r.taken[0]!==t.player.lap:r.ready===0||t.t>=r.ready)&&Math.abs(sf(r.s-t.player.s+t.track.length/2,t.track.length)-t.track.length/2)<186,e.visible&&r.type===`weapon`&&(n.children[3].material.map.offset.y=1-t.player.lap/t.laps),!e.visible)continue;let i=t.t*2.4+r.s;n.position.y=1.35+.14*Math.sin(i),n.rotation.y=.48*Math.sin(i*.67),n.rotation.x=-.15+.052*Math.cos(i)}u.forEach((r,i)=>{let{bubble:a,wave:o}=r,s=t.cars[i];if(a.visible=!s.dead&&!(n[i].userData.fade>.28)&&!!(s.shield||s.deflect||s.jam),a.visible&&(a.material.uniforms.ink.value.set(s.jam?0xc47aff:4377343),a.material.uniforms.pulse.value=s.deflect*3+(s.jam?.12*Math.sin(46*t.t):0)),r.life=Math.max(0,r.life-e),o.visible=!!r.life,r.life){let e=r.life/(r.type===`emp`?.48:.32);o.scale.setScalar((1-e)*(r.type===`emp`?22:4)),o.material.opacity=e}})}}}var d0=new WeakMap;function f0(e){let t=d0.get(e);if(t)return t;let n=e.attributes.position;t=[];let r=new L;for(let e=0;e<n.count;e+=144){let i=Math.min(n.count,e+144),a=new ot;for(let t=e;t<i;t++)a.expandByPoint(r.fromBufferAttribute(n,t));t.push({box:a,start:e,end:i})}return d0.set(e,t),t}function p0(e){e.traverse(e=>{e.isMesh&&e.geometry.attributes.skin&&!e.geometry.index&&f0(e.geometry)})}function m0(e,t,n){let r=n.clone().sub(t).normalize();if(!r.lengthSq())return t;let i=new rt(t.clone().addScaledVector(r,-.86),r),a=new rt,o=new nt,s=new L,c=new L,l=new L,u=new L,d=new L,f=1/0;return e.traverseVisible(e=>{if(!e.isMesh||!e.geometry.attributes.skin||e.parent.name===`factory-panels`)return;let t=e.geometry;if(t.index){let t=new Te(i.origin,r,0,3.6).intersectObject(e,!1)[0];t&&t.distance<f&&(f=t.distance,d.copy(t.point));return}a.copy(i).applyMatrix4(o.copy(e.matrixWorld).invert());let n=t.attributes.position,p=e.material.side;for(let{box:r,start:o,end:m}of f0(t))if(a.intersectsBox(r))for(let t=o;t<m;t+=3){if(c.fromBufferAttribute(n,t),l.fromBufferAttribute(n,t+1),u.fromBufferAttribute(n,t+2),!(p===1?a.intersectTriangle(u,l,c,!0,s):a.intersectTriangle(c,l,u,p!==2,s)))continue;let r=s.applyMatrix4(e.matrixWorld).distanceTo(i.origin);r<=3.6&&r<f&&(f=r,d.copy(s))}}),f<1/0?d:t}function h0(e,t,n,r,i=`contact`,a=null){let o=e.userData.shell.worldToLocal(t.clone()),s=new L(r===`right`?-1:+(r===`left`),r===`hood`?-1:.085,r===`rear`?-1:+(r===`front`)),c=i===`contact`?`contact`:[`rocket`,`blast`,`shell`].includes(i)?`blast`:`round`,l=z.clamp(n/48,0,1),u=c===`round`?i===`rail`?.37:.18:c===`blast`?.73+.36*l:.47+.62*l;r===`wing`&&s.set(0,-.67,-.57);let{shell:d,parts:f}=e.userData,p=f[r];for(let r of p?.visible?[...d.children,...p.children]:d.children){if(!r.isMesh||!r.geometry.attributes.color||r.material===e.userData.mats?.glass&&c===`round`)continue;let i={mesh:r,localHit:r.parent===d?o:r.parent.worldToLocal(t.clone()),dir:s,radius:u,amount:n,impactType:c,list:f0(r.geometry),next:0};a?a.add(e,i):_0(i,0,i.list.length)}let m=e.userData.parts[r];if(m&&m.visible){let e=c===`round`?.001:.009+.045*l;m.rotation.x=z.clamp(m.rotation.x+(o.z>0?1:-1)*e,-.128,.128),m.rotation.y=z.clamp(m.rotation.y+e*o.x*.55,-.12,.12)}}function g0(){let e=[];return{add(t,n){e.length<96&&e.push({obj:t,job:n})},reset(t){e=e.filter(e=>e.obj!==t)},draw(t){if(!e.length)return;let n=performance.now()+t;do{let{job:t}=e[0],n=Math.min(t.list.length,t.next+8);_0(t,t.next,n),t.next=n,n===t.list.length&&e.shift()}while(e.length&&performance.now()<n)}}}function _0({mesh:e,localHit:t,dir:n,radius:r,amount:i,impactType:a,list:o},s,c){let{position:l,color:u,normal:d}=e.geometry.attributes,f=e.userData,p=new L,m=new L,h=(a===`round`?.0016:a===`blast`?.0041:.0031)*Math.min(49,i),g=Math.abs(n.x)>.5,_=g?n.x:n.z,v=g?t.z:t.x,y=.13+.24*Math.sin(v*4.7+_),b=g?.157:.22,x=l.array,S=l.count,C=-1;for(let e=s;e<c;e++){let{box:i,start:s,end:c}=o[e];if(!(i.distanceToPoint(t)>=r))for(let e=s;e<c;e++){let o=e*3,s=x[o],c=x[o+1],_=x[o+2],v=s-t.x,w=c-t.y,T=_-t.z,E=g?T:v,D=v*v+w*w*(a===`contact`?2.35:1.18)+T*T;if(D>=r*r)continue;let O=Math.sqrt(D),k=1-O/r;f.initial||(f.initial=l.array.slice(),f.rgb=u.array.slice(),f.normals=d.array.slice()),S=Math.min(S,e),C=e;let A=k*k*(3-2*k),j=(w+E*y)/r,M=Math.exp(-34*j*j),N=h*A*(.79+.21*M);m.fromBufferAttribute(d,e);let P=h*6*k*(1-k)*m.dot(n)/(r*(O||1)),F=h*A*M*j*9/r;m.set(m.x+v*P,m.y+w*P+F,m.z+T*P).normalize(),d.setXYZ(e,m.x,m.y,m.z);let I=N,ee=f.initial;p.set(z.clamp(s+n.x*I,ee[o]-b,ee[o]+b),z.clamp(c+n.y*I+j*N*.21,ee[o+1]-.234,ee[o+1]+.234),z.clamp(_+n.z*I,ee[o+2]-.234,ee[o+2]+.234)),l.setXYZ(e,p.x,p.y,p.z),i.expandByPoint(p);let te=1-.22*A;u.setXYZ(e,u.getX(e)*te,u.getY(e)*te,u.getZ(e)*te)}}if(!(C<0))for(let e of[l,d,u])e.updateRanges.length<8?e.addUpdateRange(3*S,3*(C-S+1)):(e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length)),e.needsUpdate=!0}function v0(e){e.userData.knuckle&&(e.userData.knuckle.visible=!1),e.userData.shell.traverse(e=>{let{initial:t,rgb:n}=e.userData;if(!t)return;let{position:r,color:i,normal:a}=e.geometry.attributes;for(let e of[r,i,a])e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length);a.array.set(e.userData.normals),a.needsUpdate=!0,r.array.set(t),i.array.set(n),r.needsUpdate=i.needsUpdate=!0});for(let t of Object.values(e.userData.parts))t.visible=!0,t.rotation.set(0,0,0),t.userData.buckled=!1;for(let t of e.userData.wheels)t.visible=!0,t.rotation.z=0,t.userData.bend=0}var y0=e=>e.toLocaleString(`ko-KR`)+` G`;function b0(e,t,n,r,i,a){let o=``,s=r.kit,c=!1,l=e=>dr(n.owned,e);function u(e){s=e,l(e)&&(r.kit=e,r.color=n.garage[e].color,p=r.color<8?0:yr(r.color).mode,n.equipped=n.garage[e].equipped,i())}let d=!1,f=`kit`,p=r.color<8?0:yr(r.color).mode,m=`decal`,h,g=!1,_={kit:V(`차량`),color:V(`도색`),style:V(`외관`),tune:V(`성능`),special:V(`특수 무기`)};e.innerHTML=`<section class="shop"><header><h2>${V(`상점`)}</h2><strong data-gold></strong><button data-go="back">${V(`나가기 ↗`)}</button></header><nav></nav><div class="shelf"></div><footer></footer></section><div class="inspect"><b></b><span>${V(`드래그하여 회전`)}</span></div>`;let v=e.querySelector(`.shop`),y=v.querySelector(`nav`),b=v.querySelector(`.shelf`),x=v.querySelector(`footer`),S=(e,t)=>e===t?` aria-pressed="true"`:` aria-pressed="false"`;function C(e){h=gr[e]||null,d=!1}function w(i=!1){let a=i?0:b.scrollTop,u=f===`kit`?s:r.kit,g=n.garage[u],w={...g.equipped};h&&!d&&(w[h.slot]=h.id);let T=_r(w),E=gf[u],D=JSON.stringify([u,g.color,w]);o!==D&&(t.garage(u,g.color,w),o=D),e.querySelector(`.inspect b`).textContent=u!==r.kit||h&&!d&&n.equipped[h.slot]!==h.id?V(`미리보기`):E[0],v.querySelector(`[data-gold]`).textContent=y0(n.gold),y.innerHTML=Object.entries(_).map(([e,t])=>`<button data-tab="${e}"${S(f,e)}>${t}</button>`).join(``);let O=``,k=``,A=E[0],j=E[1],M=``;if(f===`kit`){let e=gf.filter((e,t)=>l(t)).length;O=`<div class="swatches"><button data-filter="all"${S(c,!1)}>${V(`전체 차량`)}</button><button data-filter="mine"${S(c,!0)}>${V(`내 차량 ·`)} ${e}</button></div><div class="cars">`+gf.map(([e],t)=>{if(c&&!l(t))return``;let n=l(t)?t===r.kit?V(`선택 중`):V(t<2?`기본 · 불러오기`:`보유 · 불러오기`):y0(lr[t]);return`<button data-go="kit${t}" data-car="${t}"${S(u,t)}><small>0${t+1}</small>${e}<em class="${l(t)?`saved`:`price`}">${n}</em></button>`}).join(``)+`</div>`;let t=lr[u];M=vf[_f[u].weapon].name+`　/　`+(gr[w.special]?.name||V(`특수 무기 미장착`)),l(u)?c&&(j=vr[g.color<8?0:yr(g.color).mode]+` `+(g.color<8?g.color+1:(g.color-8)%72+1)+V(` · 장착 `)+Object.keys(w).length+V(`종 · 자동 저장`)):k=`<div class="checkout"><button data-action="buy" ${n.gold<t?`disabled`:``}>${n.gold<t?y0(t-n.gold)+V(` 부족`):y0(t)+V(` 구매 · 탑승`)}</button></div>`}else if(f===`color`)A=vr[p],j=V(`도색 무료 · 선택 즉시 적용`),O=`<div class="swatches">`+vr.map((e,t)=>`<button data-mode="${t}"${S(p,t)}>${e}</button>`).join(``)+`</div><div class="spectrum `+(p?``:`stock`)+`">`+Array.from({length:p?72:8},(e,t)=>{let n=p?(p-1)*72+t+8:t,i=n<8?`#`+Cf[n].toString(16).padStart(6,`0`):yr(n).preview;return`<button aria-label="${vr[p]} ${t+1}" data-go="color${n}" data-color="${n}" style="background:${i}"${S(n,r.color)}></button>`}).join(``)+`</div>`;else{let e=f===`special`?fr:mr.filter(e=>e.slot===m);f!==`special`&&(O=`<div class="swatches">`+Object.entries(pr).filter(([e],t)=>f===`style`?t<5:t>=5).map(([e,[t]])=>`<button data-slot="${e}"${S(e,m)}>${t}</button>`).join(``)+`</div>`),h||C(n.equipped[m]||e[0].id),O+=`<div class="wares">`+e.map((e,t)=>{let r=n.owned.includes(e.id),i=n.equipped[m]===e.id;return`<button data-choice="${e.id}"${S(h.id,e.id)}><small>0${t+1}</small><span>${e.name}<em>${e.duration===void 0?e.info:(e.id===`swarm`?V(`4발 × 3회`):e.duration+V(`초 연속`))+V(` · 위력 ×`)+e.mult+V(` · 대기 30초`)}</em></span><b>${i?V(`장착 중`):r?V(`보유`):y0(e.price)}</b></button>`}).join(``)+`</div>`,A=h.name,j=h.info+(f===`special`?V(` · 반동 감속 {percent}%`).replace(`{percent}`,10):``);let t=n.owned.includes(h.id),r=n.equipped[m]===h.id,i=r?`remove`:t?`equip`:`buy`;k=`<div class="checkout">${f===`special`?V(`<button data-listen>소리 듣기</button>`):``}<button data-action="${i}" ${!t&&n.gold<h.price?`disabled`:``}>${r?V(`장착 해제`):t?V(`장착하기`):n.gold<h.price?y0(h.price-n.gold)+V(` 부족`):y0(h.price)+V(` 구매 · 장착`)}</button></div>`}b.innerHTML=O,b.scrollTop=a,i&&b.querySelector(`[aria-pressed=true][data-choice]`)?.scrollIntoView({block:`nearest`}),x.innerHTML=`<b class="chosen">${A}</b><p role="status">${j}</p>${M?`<p>`+M+`</p>`:``}<div class="performance"><span>${Math.round(E[2]*3.6*T.speed)} km/h</span><span>HP ${E[5]+T.hp}</span><span>${V(`접지 +`)}${Math.round((T.grip-1)*100)}%</span><span>${V(`니트로 +`)}${Math.round((T.boost-1)*100)}%</span></div>${k}`}function T(e){f=e,s=r.kit,m=f===`style`?`decal`:f===`tune`?`engine`:`special`,C(f===`kit`||f===`color`?null:n.equipped[m]||(m===`special`?fr[0]:mr.find(e=>e.slot===m)).id)}v.onclick=async e=>{let o=e.target.closest(`button`);if(!o||o.dataset.go===`back`||(e.stopPropagation(),g))return;let l=o.dataset;if(a.unlock(),(`tab`in l||`choice`in l)&&a.sample?.src.stop(),`listen`in l)a.preview(h.id);else{if(a.event(`select`),l.tab)T(l.tab);else if(l.filter)c=l.filter===`mine`,s=r.kit;else if(l.slot)m=l.slot,C(n.equipped[m]||mr.find(e=>e.slot===m).id);else if(l.choice)C(l.choice);else if(l.mode)p=+l.mode;else if(l.car||l.color)l.car?u(+l.car):(n.garage[r.kit].color=r.color=+l.color,i());else if(l.action){g=!0,v.inert=!0;try{if(!await wh())throw Error(`sync`);let e=f===`kit`,t=e?s:r.kit;Object.assign(n,await dh(n.handle,e?ur(t):h.id,l.action,t)),e&&u(t),d=l.action===`remove`,a.event(`repair`)}catch(e){x.querySelector(`p`).textContent=e.status===402?V(`골드가 부족합니다.`):V(`저장에 실패했습니다. 연결을 확인하세요.`);return}finally{g=!1,v.inert=!1}}if(v.isConnected&&(w(!!(l.tab||l.slot||l.mode||l.filter)),l.slot||l.tab||l.choice)){let e={engine:2.51,tire:1.26,spring:1.7,armor:1.62,turbo:.48,wing:.67,rim:1.43,bumper:2.74}[m];e!==void 0&&h&&(t.orbit=e,t.lift=m===`engine`?.26:.12,t.inspectTime=2.3)}}},w()}var x0=[{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@22415af9af5ece6d94f2541b771071625e3bec75/assets/touge-drift-CShMGyFj.mp3`,``+import.meta.url).href,gain:1.035},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@22415af9af5ece6d94f2541b771071625e3bec75/assets/touge-drift-2-CXfkVyf7.mp3`,``+import.meta.url).href,gain:1.109},{url:new URL(`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@22415af9af5ece6d94f2541b771071625e3bec75/assets/nitro-overdrive-CqD4aCN_.mp3`,``+import.meta.url).href,gain:1.084}];function S0(e,t=x0,n=Math.random){let r=[],i,a,o,s=new Set;function c(t){e.src=t,e.play().catch(()=>{})}function l(){if(!r.length){if(r=t.filter(e=>!s.has(e)),!r.length)return;for(let e=r.length-1;e>0;--e){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}if(r.length>1&&r[0]===a){let e=1+Math.floor(n()*(r.length-1));[r[0],r[e]]=[r[e],r[0]]}}i=r.shift(),o=i.url.replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/fdx5\/wreckfang@/,`https://raw.githubusercontent.com/fdx5/wreckfang/`),c(i.url)}return e.addEventListener(`ended`,()=>{a=i,s.clear(),l()}),e.addEventListener(`error`,()=>{if(o!==i.url){let e=o;o=i.url,c(e)}else s.add(i),l()}),e.loop=!1,e.preload=`auto`,e.volume=.45,l(),t=>{let n=(t?.7:.45)*i.gain;e.volume!==n&&(e.volume=n)}}var{PI:C0,sin:w0,cos:T0,exp:E0,tanh:ev,min:tv,max:nv}=Math,rv=2*C0,iv=e=>nv(0,tv(1,e));function av(e){let t=tv(32e3,e.sampleRate),n=73311;function r(r,i,a=!1,o=!1){let s=Math.round(r*t),c=e.createBuffer(a?2:1,s,t),l=o?Math.round(.086*t):0;for(let e=0;e<c.numberOfChannels;e++){let r=c.getChannelData(e),a=0,u=0,d=0;for(let c=0;c<s+l;c++){n=Math.imul(1664525,n)+0x3c6ef35f>>>0;let f=n/0x80000000-1;a+=.021*(f-a),u+=.102*(f-u),d+=.45*(f-d);let p=.94*ev(i(c/t,a,u-a,d-u,f-d,e));if(!o)r[c]=p*tv(1,c/24,(s-1-c)/124);else if(c<s)r[c]=p;else{let e=c-s,t=C0*.5*e/l;r[e]=T0(t)*p+w0(t)*r[e]}}}return c}let i=(e,t,n,r)=>rv*(t*e+(n-t)*(1-E0(-r*e))/r);return{unload:r(.46,(e,t,n,r,a)=>.74*w0(i(e,82,196,30))*E0(-21*e)+(.62*r+.29*a)*E0(-34*e)+(.29*w0(1298*e)+n)*E0(-17*e)+(4.5*t+1.65*n+.33*r)*(1-E0(-25*e))*E0(-7*e)),strut:r(.68,(e,t,n,r)=>{let a=i(e,47,135,33);return(1.43*w0(a)+.67*w0(a*2.07)+.22*w0(1332*e))*E0(-9.8*e)+(5.8*t+2*n)*E0(-12*e)+(r*2.9+.72*w0(2894*e))*E0(-53*e)}),bite:r(.31,(e,t,n,r,a)=>{let o=w0(i(e,516,1160,16)+n*.85);return(2.63*n+1.85*r+.56*a)*E0(-19*e)+o*(1-E0(-65*e))*E0(-18*e)*.51+w0(932*e)*.47*E0(-18*e)}),grit:r(.55,(e,t,n,r,i)=>{let a=nv(0,w0(354*e+5*w0(97*e))+.37*T0(720*e));return(3.7*n+(2.1*r+.94*i)*a+3.1*t)*E0(-8.8*e)}),rushAir:r(1.24,(e,t,n,r,i,a)=>(4.25*t+1.23*n+.32*r+.036*i)*(.82+.14*w0(14*e+a)+.08*T0(31*e)),!0,!0),girder:r(.39,(e,t,n,r)=>{let i=e=>e<0?0:(.53*w0(492*e)+.42*w0(977*e)+.32*w0(1914*e)+.21*w0(3276*e))*E0(-19*e);return i(e)+.69*i(e-.043)+(n*2.1+r*1.44)*E0(-35*e)+t*3.2*E0(-12*e)}),overTop:r(.84,(e,t,n,r,a,o)=>{let s=e-.114-.057*o,c=1/(1+86*s*s);return(1-E0(-37*e))*c*(t*4.7+n*1.49+r*.64+.26*w0(i(e,87,370,7.1)))+.59*E0(-5*e)*w0(i(e,52,145,10))})}}function ov(e,t,{c:n,impact:r,dirt:i}){let a=e.ac.currentTime,o=nv(.68,tv(1.9,n.mass)),s=iv(n.v/87),c=(.93+.13*s)/o**.23,l=(t,n,r,i=0,o=0)=>e.play(t,n,r,!1,a+i,e.fx,o);if(t===`land`){let e=.27+.73*r;l(`strut`,.93*e,c),l(i?`grit`:`bite`,e*.61,c*1.03,.003,-.43),l(`strut`,.48*e,.82*c,.034+.035*(1-s),.22),l(i?`grit`:`bite`,e*.4,.81*c,.084,.51)}else t===`launch`?l(`unload`,.51+.28*s,c):t===`loop`?(l(`girder`,.77,c),l(`unload`,.44,c*.78,.056)):t===`inverted`?l(`overTop`,.86,.84+.33*s):t===`loopExit`&&(l(`strut`,.46,c*.96),l(`bite`,.31,c,.035),l(`unload`,.34,c*1.19,.092))}function sv(e,t,n,r){let i=t?.player,a=n&&i.flight&&!i.flight.miss,o=n&&i.inLoop&&t.track.stunt?.span;if(!a&&!o){e.rushBed&&=(e.rushBed.gain.setTargetAtTime(0,r,.025),e.rushBed.src.stop(r+.16),null),e.lastBeam=-1;return}let s=iv(i.v/90);e.rushBed||=e.play(`rushAir`,0,1,!0,r);let c=e.rushBed,l,u;if(o){let n=t.track.stunt,a=nv(0,tv(n.span,i.s%t.track.length-n.start)),o=rv*a/n.span,c=Math.floor(a/12),d=.5+.5*T0(o),f=.5-.5*w0(o);l=.12+.11*d+.19*s+.08*f,u=.53+.55*s+.25*f,c!==e.lastBeam&&c>0&&a<n.span-3&&e.play(`girder`,(.08+.28*d)*(.55+.65*s),.63+.46*s,!1,r,e.fx,c%2?.52:-.52),e.lastBeam=c}else{let e=iv(-i.flight.vy/19);l=.25+.29*s+.16*e,u=.7+.43*s+.18*e}c.gain.setTargetAtTime(l,r,.051),c.src.playbackRate.setTargetAtTime(u,r,.064)}function cv(e){let{sin:t,exp:n,tanh:r,PI:i}=Math,a=i*2,o=20868;function s(t,i){let s=e.sampleRate,c=e.createBuffer(1,Math.round(s*t),s),l=c.getChannelData(0),u=0,d=0,f=1-n(-a*410/s),p=1-n(-a*3100/s);for(let e=0;e<l.length;e++){o=Math.imul(o,1664525)+0x3c6ef35f>>>0;let t=o/0x80000000-1;u+=(t-u)*f,d+=(t-d)*p;let a=e/s;l[e]=.91*r(i(a,u,d-u,t-d))*(1-n(-a*2600))*Math.min(1,(l.length-1-e)/96)}return c}let c=(e,t,r,i)=>a*(t*e+r*(1-n(-i*e))/i);return{pulseLaunch:s(.31,(e,r,i,a)=>{let o=c(e,73,233,68),s=(1.36*t(o)+.54*t(o*2.01)+.34*t(o*3.013))*n(-e*21),l=c(e,302,1770,39),u=t(l+1.31*t(l*.49)*n(-e*22))+.44*t(l*1.51),d=(a*.92+i*1.42)*n(-e*147);return s+u*.68*n(-e*31)+d+(r*3.8+i*.74)*n(-e*19)}),pulseTail:s(.54,(e,r,i)=>{let a=c(e,53,68,26),o=t(a)+.38*t(2.02*a)+.23*t(3.06*a);return(1-n(-e*89))*((o+r*1.83)*n(-e*9)+i*.57*n(-e*15))}),pulseImpact:s(.26,(e,r,i,o)=>{let s=c(e,123,328,69),l=1.26*t(s)+.59*t(s*2.04)+1.38*i,u=t(a*1743*e+.8*o)+.7*t(a*2749*e)+o;return(l+r*2.7)*n(-e*24)+u*.61*n(-e*67)}),railLaunch:s(.82,(e,r,i,a)=>{let o=c(e,54,182,53),s=t(o)+.59*t(o*2.008)+.38*t(o*3.03),l=(1.84*i+.53*a+1.16*t(c(e,351,1950,158)))*n(-e*103),u=Math.max(0,e-.042),d=(1-n(-u*290))*n(-u*34)*(t(c(u,143,338,75))+1.49*i);return l+s*1.45*n(-e*12)+.81*d+(r*5.8+i*1.13)*n(-e*12.8)+r*1.74*n(-e*5.4)}),railEcho:s(1.24,(e,r,i)=>(1-n(-e*57))*n(-e*4.7)*(.72*(t(c(e,41,49,13))+.41*t(a*91*e))+4.9*r+i*.63)*(1+.21*t(e*49))),railImpact:s(.43,(e,r,i,o)=>{let s=c(e,86,402,67),l=t(a*417*e+.68*i)+.49*t(a*751*e)+.32*o;return(1.42*t(s)+4.65*r+1.82*i)*n(-e*17)+l*.86*n(-e*31)})}}function lv(e,t,n){let r=t.x-e.x,i=Math.hypot(n,r,1.25),a=(n*(t.v-e.v)+r*(t.side-e.side))/i,o=343/(343+Math.max(-46,Math.min(46,a))),s=.96*r/i,c=Math.abs(t.v),l=Math.max(0,Math.min(1,(c-(t.gear-1)*13)/13)),u=t.spec?t.spec.heavy?.68:.94:_f[t.kit].engine;return{pan:s,pitch:(.31+.33*l+.0045*c)*u*o,volume:Math.max(0,1-i/58)**2*(.053+.14*Math.min(1,c/35))*(t.shift>.09?.62:t.turbo?1.21:.85)/(1+.063*i),doppler:o}}function uv(e,t){let n=(t%e.length+e.length)%e.length;return e.at(t).cave?.59:e.id===2&&n>=610&&n<2440&&n%610<72?.36:op[e.id].some(([e,t])=>n>=e&&n<t)?.088:e.id===4?.124:.036}function dv(e,t,n){let r=e.createGain(),i=e.createBiquadFilter();r.gain.value=0,i.type=`lowpass`,i.frequency.value=3440,i.Q.value=.31,t.connect(r),r.connect(i);for(let[t,r,a]of[[.037,-.71,.56],[.067,.78,.48],[.121,-.36,.3],[.192,.45,.19],[.284,-.11,.118]]){let o=e.createDelay(.32),s=e.createGain();if(o.delayTime.value=t,s.gain.value=a,i.connect(o),o.connect(s),e.createStereoPanner){let t=e.createStereoPanner();t.pan.value=r,s.connect(t),t.connect(n)}else s.connect(n)}return r.gain}function fv(e,t,n,r){let i=t?.player;e.room.setTargetAtTime(n?uv(t.track,i.s):0,r,.103);for(let a=1;a<Math.max(t?.vehicles.length||0,e.traffic.length);a++){let o=t?.vehicles[a],s=n?t.gap(i,o):1/0,c=e.traffic[a];if(Math.abs(s)>58||o.dead||o.ghost||o.finish&&o.runout>=8){c&&(c.gain.setTargetAtTime(0,r,.042),c.src.stop(r+.22),e.traffic[a]=null);continue}let l=lv(i,o,s),u=o.mass>1.2?`power`:a%2?`engine`:`rev`;if(c?.fallback&&e.buffers[u]&&(c.gain.setTargetAtTime(0,r,.04),c.src.stop(r+.19),c=null),!c){let t=e.buffers[u]?u:`motor`,n=e.ac.createStereoPanner?.();n?.connect(e.fx);let r={power:1,engine:1.82,rev:1.78,motor:2.15}[t];c=e.traffic[a]={...e.play(t,0,l.pitch*r,!0,0,n||e.fx),rate:r,fallback:t===`motor`,pan:n,z:s,next:0}}c.pan?.pan.setTargetAtTime(l.pan,r,.035),c.gain.setTargetAtTime(l.volume,r,.054),c.src.playbackRate.setTargetAtTime(l.pitch*c.rate,r,.048);let d=Math.abs(o.v-i.v);if(c.z>0!=s>0&&Math.abs(c.z-s)<8&&d>5&&r>c.next&&Math.abs(o.x-i.x)<8){c.next=r+1.3;let t=e.play(`wind`,0,2.19,!1,r,e.fx,l.pan);t.gain.linearRampToValueAtTime(.24+Math.min(.43,d*.017),r+.051),t.gain.exponentialRampToValueAtTime(1e-4,r+.418),t.src.playbackRate.exponentialRampToValueAtTime(.76,r+.33),t.src.stop(r+.44)}c.z=s}}var pv=Math.PI*2,mv=class{constructor(e){this.s=e}loadSamples(){this.samples??=`avenger.swarm.prism.power.coast.coil.vent.breach.hammer.blastwave.flash.boom.whip.engine.idle.rev.load.wreck.cannon.blast.sub.smash.shards.rip.bark.smack.rupture.pulse.punch.crackle.slug.report`.split(`.`).map(async e=>{try{return[e,await su(`audio/`+e+`.wav`)]}catch{}})}unlock(){if(!this.disabled)try{this.startAudio()}catch{this.disabled=!0;let e=this.ac;this.ac=null,this.song?.pause(),e?.close?.()?.catch(()=>{})}}startAudio(){if(this.ac){this.ac.state!==`running`&&this.ac.resume().catch(()=>{}),this.song?.paused&&!this.song.error&&!this.song.ended&&this.song.play().catch(()=>{});return}let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;let t=this.ac=new e,n=t.createDynamicsCompressor();n.threshold.value=-13,n.knee.value=8,n.ratio.value=5,n.attack.value=.004,n.release.value=.2,n.connect(t.destination),this.master=t.createGain(),this.master.connect(n),this.music=t.createGain(),this.music.connect(this.master),this.fx=t.createGain(),this.fx.connect(this.master),this.apply();let r=(e,n)=>{let r=t.createBuffer(1,Math.floor(t.sampleRate*e),t.sampleRate),i=r.getChannelData(0),a=0,o=0;for(let e=0;e<i.length;e++){let r=Math.random()*2-1;a+=(r-a)*.023,o+=(r-o)*.27,i[e]=n(e/t.sampleRate,r,a,o,e/i.length)*Math.min(1,(i.length-e)/80)}return r},{exp:i,sin:a,tanh:o}=Math;this.buffers={laser:r(.62,(e,t,n,r)=>{let s=pv*(156*e+118*(1-i(-e*13.8))),c=1-i(-e*680),l=a(s+.58*a(s*2.01)*i(-e*15)),u=a(s*1.018+.45*a(e*68)),d=a(pv*(77*e+14*(1-i(-e*64))));return c*o((l+.36*u+.22*a(s*1.502))*i(-e*7.9)+.88*d*i(-e*20)+.54*(t-r)*i(-e*85)+(r-n)*.36*i(-e*9))}),pingPlate:r(.37,(e,t,n,r)=>{let s=pv*e;return o((a(908*s)+.6*a(1722*s)+.48*a(2751*s))*i(-e*25)*.425+(t-r)*i(-e*135)*1.6+a(s*206)*i(-e*33)+r*2.7*i(-e*37))}),bolt:r(.32,(e,t,n,r)=>{let s=pv*(84*e+12*(1-i(-e*51)));return o(a(s)*1.32*i(-17*e)+(r-n)*i(-e*26)*3.4+(t-r)*i(-e*154))}),...cv(t),...av(t),torchRoar:r(1.5,(e,t,n,r)=>{let i=.73+.12*a(e*pv*19)+.1*a(e*pv*7);return o((n*5.7+.36*r+.12*a(e*pv*66))*i)}),arc:r(.34,(e,t,n,r)=>{let s=a(pv*(630*e+29*(1-i(-e*57)))+1.35*r);return(1-i(-e*850))*o((r-n)*2.1*i(-e*13)+s*.54*i(-e*23)+(t-r)*.45*i(-e*21))}),motor:r(2,(e,t,n,r,i)=>{let s=e*pv*23;return o(.42*a(2*s)+.55*a(s*4+.3*a(2*s))+.31*a(8*s)+.2*a(12*s)+.16*a(9*s)+.07*a(17*s)+.53*r*(.7+a(4*s))+.65*n)*Math.min(1,i*300)}),gravel:r(5.71,(e,t,n,r,i)=>(1.53*n+.17*r)*Math.min(1,i*520)),sand:r(3.17,(e,t,n,r,i)=>(.68*(r-n)+.08*t)*Math.min(1,i*340)),skid:r(3.8,(e,t,n,r,i)=>(1.55*n+.31*r)*(.88+.07*a(31*e)+.053*a(57*e))*Math.min(1,i*40,(1-i)*40)),jet:r(3.6,(e,t,n,r,i)=>o(4.7*n+.52*r+.067*t)*(.84+.106*a(38*e)+.05*a(17*e))*Math.min(1,i*89,(1-i)*89)),wind:r(3,(e,t,n,r,i)=>(n+.16*r+.018*t)*Math.min(1,i*9,(1-i)*9)),gun:r(.32,(e,t,n,r)=>o(2.4*(r+t*.33)*i(-27*e)+a(pv*(85*e+1.4*(1-i(-75*e))))*i(-22*e)+1.35*n*i(-10*e))),metal:r(.17,(e,t,n,r)=>(t*.33+r+.4*a(21317*e)+.23*a(13441*e))*i(-46*e)),blast:r(2.1,(e,t,n,r)=>o((6*n+1.4*r*i(-6*e)+t*.4*i(-14*e)+.65*a(pv*(32*e+2.7*(1-i(-26*e))))*i(-4*e))*i(-2.45*e))*Math.min(1,e*850)),boost:r(1.4,(e,t,n,r)=>(r*.53+n*2+a(pv*(43*e+145*e*e))*.15)*Math.min(1,e*12)*i(-2.9*e)),kick:r(.5,e=>o(2*a(pv*(46*e+1.8*(1-i(-42*e))))*i(-9*e))),snare:r(.34,(e,t,n,r)=>(t*.55+r+.6*a(pv*167*e))*i(-14*e)),hat:r(.13,(e,t,n,r)=>(t-r)*i(-42*e)),bass:r(.46,e=>{let t=pv*41.2*e;return o(2.4*a(t)+a(t*2)+.6*a(t*3.009)+.36*a(t*6.02))*i(-5*e)*Math.min(1,e*170)}),lead:r(.69,e=>{let t=pv*329.6*e+.52*a(30*e);return(a(t)+.6*a(2*t)+.32*a(t*.501))*i(-5*e)*Math.min(1,e*120)}),riff:r(.55,e=>{let t=pv*82.4*e;return(o(3*a(t)+a(t*1.5)+a(t*2.001))+o(3*a(t*.995)+a(t*1.496)+a(t*2.02)))*.5*i(-4.9*e)*Math.min(e*160,1)})},this.motor=this.play(`motor`,0,1,!0),this.wind=this.play(`wind`,0,1,!0),this.gravel=this.play(`gravel`,0,1,!0),this.sandFilter=t.createBiquadFilter(),this.sandFilter.type=`lowpass`,this.sandFilter.Q.value=.36,this.sandFilter.connect(this.fx),this.sand=this.play(`sand`,0,1,!0,0,this.sandFilter),this.nextSand=0,this.grain=1,this.tyreFilter=t.createBiquadFilter(),this.tyreFilter.type=`lowpass`,this.tyreFilter.Q.value=.24,this.tyreFilter.connect(this.fx),this.skid=this.play(`skid`,0,1,!0,0,this.tyreFilter),this.room=dv(t,this.fx,this.master),this.traffic=[];let s=this.song=new window.Audio;s.crossOrigin=`anonymous`,t.createMediaElementSource(s).connect(this.music),this.setMusicLevel=S0(s),this.jet=this.play(`jet`,0,1,!0),this.torch=this.play(`torchRoar`,0,1,!0),this.fireUntil=0,this.beat=0,this.next=0,this.loadSamples();for(let e of this.samples)e.then(async e=>{if(!e)return;let[n,r]=e;this.buffers[n]=await t.decodeAudioData(r),[`engine`,`idle`,`rev`,`load`,`power`,`coast`].includes(n)&&(this[n]=this.play(n,0,1,!0))}).catch(()=>{})}apply(){this.ac&&(this.master.gain.setTargetAtTime(this.s.mute?0:.69,this.ac.currentTime,.02),this.music.gain.setTargetAtTime(this.s.music/121,this.ac.currentTime,.02),this.fx.gain.setTargetAtTime(this.s.sfx/100,this.ac.currentTime,.02))}play(e,t,n=1,r=!1,i=0,a=this.fx,o=0){if(!this.ac)return;let s=this.ac.createBufferSource(),c=this.ac.createGain();if(this.buffers[e]){if(s.buffer=this.buffers[e],s.loop=r,s.playbackRate.value=n,c.gain.value=t,s.connect(c),o&&this.ac.createStereoPanner){let e=this.ac.createStereoPanner();e.pan.value=o,c.connect(e),e.connect(a)}else c.connect(a);return s.start(i),{src:s,gain:c.gain}}}preview(e){this.sample?.src.stop(),this.sample=this.play(e,.86),this.sample&&this.sample.src.stop(this.ac.currentTime+2.5),this.play(e===`swarm`?`slug`:e===`avenger`?`hammer`:`flash`,.48,.84)}ping(e,t=.11,n=0,r=.12){if(!this.ac)return;let i=this.ac.currentTime+n,a=this.ac.createOscillator(),o=this.ac.createGain();a.type=`triangle`,a.frequency.value=e,a.connect(o),o.connect(this.fx),o.gain.setValueAtTime(t,i),o.gain.exponentialRampToValueAtTime(1e-4,i+r),a.start(i),a.stop(i+r)}stunt(e,t){this.ac&&ov(this,e,t)}event(e,t){if(!this.ac)return;let n=this.ac.currentTime,r=.914+Math.random()*.166,i=(e,t,r,i=0,a=0,o=.24)=>{let s=n+i,c=this.play(e,t,r,!1,s,this.fx,a);c&&(c.gain.setValueAtTime(t,s+o*.35),c.gain.exponentialRampToValueAtTime(1e-4,s+o),c.src.stop(s+o+.01))};switch(e){case`overtake`:i(`vent`,.19,1.28,0,t.side*.48,.34),this.ping(660,.046,0,.116),this.ping(990,.049,.087,.22);break;case`shift`:this.blip=n+(t.up?.072:.179),t.up||(i(`coast`,.39,.77*_f[t.c.kit].engine,.025,-.06,.36),i(`smack`,.13,.72)),this.play(`smack`,t.up?.21:.16,t.up?.85:.66),t.up&&t.c.throttle>.5?this.play(`crackle`,.073,1.31):t.up||this.play(`report`,.055,.86);break;case`flame`:n>this.fireUntil&&(i(`flash`,.37,.7),i(`vent`,.37,.71,0,0,.48),i(`bolt`,.39,.45)),i(`jet`,.14,.73*r,0,t.side*.18,.15),this.fireUntil=n+.12;break;case`laser`:{let e=.98+Math.random()*.04;this.play(`laser`,.84,e),this.play(`laser`,.17,e*.94,!1,n+.086,this.fx,-.42),this.play(`laser`,.09,e*.89,!1,n+.173,this.fx,.49)}break;case`rail`:i(`railLaunch`,1.05,.995+.29*(r-1)+t.side*.024,0,t.side*.13,.81),i(`railEcho`,.59,.96,.056,-t.side*.34,1.27),i(`railEcho`,.34,1.09,.129,t.side*.61,1.14);break;case`pulse`:{let e=t.pulseIndex??0,n=(t.side||0)*.21,a=[1.04,1.13,.91][e]*(1+.12*(r-1));i(`pulseLaunch`,e===2?.96:.85,a,0,n,.24),e===2&&i(`pulseTail`,.67,.94,.017,-n,.52);break}case`scatter`:i(`report`,.82,.74,0,0,.5),i(`cannon`,.57,.94,.014,-.2,.32),i(`bolt`,.74,.53,.02,.16,.5),i(`breach`,.37,1.26,.29,-.27,.16),i(`hammer`,.41,1.6,.417,-.24,.13);break;case`twin`:i(`slug`,.51,r*.82,t.side<0?.034:0,t.side*.54,.29),i(`bolt`,.56,r*.85,t.side<0?.034:0,t.side*.47,.22),i(`hammer`,.18,1.67,.107,-t.side*.3,.11);break;case`shell`:i(`cannon`,.8,.64,0,0,.81),i(`slug`,.77,.6,.015,0,.74),i(`sub`,.79,.75,0,0,.72),i(`vent`,.23,.94,.17,.27,.51),i(`breach`,.29,.75,.41);break;case`strike`:{let e=t.distance||0,a=t.c.id?Math.min(.78,Math.max(-.78,(t.lateral||0)*.1-(t.c.hitSide||0)*.11)):t.c.hitSide*.51,o=t.c.id?.93/(1+e*.013):1,s=(t,n,s,c=0,l=.28)=>i(t,n*o,r*s,c+e/343,a,l);if(t.kind===`flame`){if(n-this.lastScorch<.14)return;this.lastScorch=n,s(`crackle`,.38,1.46),s(`torchRoar`,.29,.74,.01,.23);break}if(t.kind===`scatter`){if(n-this.scatterHit<.075)return;this.scatterHit=n;for(let e=0;e<4;e++)i(`pingPlate`,.29*o,r*(.69+.26*e),e*.019,a+.18*(e%2?1:-1),.15);s(`smash`,.41,.88)}else if(t.kind===`laser`)s(`arc`,.78,1,t.c.id?.074:0,.34),s(`pingPlate`,.17,1.54,.092,.14);else if(t.kind===`rail`)s(`railImpact`,.94,.97,t.c.id?.046:0,.42),s(`rip`,.41,.72,.082,.34);else if(t.kind===`pulse`)s(`pulseImpact`,.77,.94,.004,.22),s(`arc`,.36,1.22,.019,.18);else if(t.kind===`shell`||t.kind===`rocket`||t.kind===`blast`)s(`shards`,.34,.91,.09),s(`rip`,.34,.81,.03);else{let e=t.kind===`twin`;s(`pingPlate`,e?.41:.33,e?.56:1.15,.012,e?.24:.147),s(e?`breach`:`hammer`,e?.49:.37,e?.91:1.42,0,.16),s(`smack`,e?.41:.31,1.22,.012,.115)}if(n-(this.lastPanel??-1)>.052){this.lastPanel=n;let r=t.amount>=19,c=t.part===`hood`?1.23:t.part===`rear`?.88:1.06;s(`smash`,r?.46:.19,c*(r?.74:1.29),.017,r?.29:.136),(r||t.breach)&&s(`sub`,.36,.92,.028,.28),i(`metal`,.11*o,c*1.4,.064+e/343,-a*.77,.12)}t.breach&&s(`shards`,.24,1.22,.09);break}case`shed`:this.play(`rip`,t.c.id?.23:.48,r*.82),this.play(`shards`,t.c.id?.18:.37,r*.72,!1,this.ac.currentTime+.084);break;case`jam`:case`activate`:this.play(`pulse`,t.type===`emp`?.63:.36,t.type===`emp`?1:1.73);break;case`block`:this.play(`smash`,.26,1.73),this.ping(638,.15,0,.14);break;case`pickup`:case`clean`:this.ping(745,.23),this.ping(1120,.18,.084);break;case`gun`:{let e=t.side*.36;i(t.side>0?`bark`:`punch`,.68,r*.89,0,e,.179),i(`flash`,.18,r*1.33,0,e,.122),i(`bolt`,.63,r*1.17,0,e,.158),i(`hammer`,.168,r*1.91,.051,e*1.9,.091),i(`punch`,.098,r*.81,.117,-e,.17);break}case`metal`:case`damage`:{let e=t?.part===`left`?-1:+(t?.part===`right`),n=Math.min(1,(t?.amount||5)/32),a=e*.68,o=r*(1.14-.41*n);i(`metal`,.19+.37*n,o,0,a,.19+n*.22),i(`smash`,.13+.62*n,o*.81,.012,a,.36),e&&i(`rip`,.12+.21*n,o*1.24,.043,a*.89,.19+.24*n),n>.29&&(i(`sub`,.57*n,.81,.019,a*.33,.33),i(`shards`,.36*n,r*1.08,.094,-a*.37,.41));break}case`blast`:case`detonate`:{let n=t.dist||0;if(n>120)break;let a=Math.max(-.84,Math.min(.84,(t.lateral||0)/Math.max(6,n*.38))),o=n/343,s=1/(1+.026*n),c=e===`blast`,l=r*(t.tanker?.64:t.kind===`shell`?.78:c?.89:1),u=(e,t,n,r,c,u=a)=>i(e,t*s,l*n,o+r,u,c);u(c?`slug`:`blastwave`,.84,.95,0,.84),u(c?`blast`:`boom`,.79,.93,.017,1.24),u(`rupture`,.66,.85,.078,.85),u(`shards`,.54,.91,.217,.62,-a*.45),c&&(u(`sub`,.75,.92,.03,.92,a*.26),u(`wreck`,.67,.91,.127,1.26),t.tanker&&u(`boom`,.72,.91,.31,1.32));break}case`boost`:i(`vent`,.59,1.04,0,0,.46),i(`boom`,.59,1.43,0,0,.45),i(`jet`,.43,1.24,.065,0,.68);break;case`rocket`:i(`bolt`,.66,.54,0,0,.34);let a=this.play(`torchRoar`,.63,.76);a.src.playbackRate.exponentialRampToValueAtTime(2.48,n+.45),a.gain.exponentialRampToValueAtTime(.001,n+.91),a.src.stop(n+.92),i(`blastwave`,.45,1.32,.015,0,.31),i(`jet`,.39,1.23,.024,0,.81),i(`vent`,.46,.82,.053,0,.68);break;case`warning`:this.ping(970,.24),this.ping(720,.21,.12);break;case`repair`:case`pit`:[440,660,880].forEach((e,t)=>this.ping(e,.23,.09*t,.38));break;case`select`:this.play(`metal`,.18,.79),this.ping(350,.18),this.ping(660,.1,.05)}}update(e,t){if(!this.ac)return;let n=this.ac.currentTime,r=e?.player,i=t&&!r.dead,a=i&&r.special?.active&&r.special.spec.id!==`swarm`?r.special.spec.id:null;if(this.specialLoop&&this.specialLoop.id!==a){let{src:e,gain:t,id:r}=this.specialLoop;t.setTargetAtTime(0,n,.043),e.stop(n+.22),i&&this.play(r===`avenger`?`vent`:`coil`,.36,.76),this.specialLoop=null}a&&!this.specialLoop&&this.buffers[a]&&(this.specialLoop={id:a,...this.play(a,.82,1,!0)},this.play(a===`avenger`?`hammer`:`flash`,.6,.78));let o=i&&!!r.flight;sv(this,e,i,n);let s=i&&!o&&e.track.at(r.s).dirt;fv(this,e,i,n);let c=e?.track.id,l=c===3,u=c===4,d=c===5,f=i&&!o?r.scrub:0,p=s?Math.min(1,r.v/64):0;p&&n>=this.nextSand&&(this.nextSand=n+.42+Math.random()*1.09,this.grain=.82+Math.random()*.36),this.gravel.gain.setTargetAtTime((l?.017:d?.051:u?.113:.15)*Math.sqrt(p),n,o?.023:.14),this.gravel.src.playbackRate.setTargetAtTime((l?.29:u?.46:.59)+.39*p+.1*this.grain,n,.24),this.sandFilter.frequency.setTargetAtTime((l?1710+1630*f:d?510+850*p:u?750+1160*f:820+1280*p+620*f)*this.grain,n,.22),this.sand.gain.setTargetAtTime(p*((l?.142:d?.126:.068)+.086*f)*this.grain,n,o?.023:.15),this.sand.src.playbackRate.setTargetAtTime(.52+.31*p+.32/this.grain,n,.26),this.tyreFilter.frequency.setTargetAtTime(540+f*765,n,.09),this.skid.gain.setTargetAtTime(s?0:.179*f**1.18,n,.071),this.skid.src.playbackRate.setTargetAtTime(.68+.29*f+(i?r.v/420:0),n,.13);let m=(i?r.v:0)/85;i&&(r.braking||r.turbo||r.throttle);let h=i?e.t<0?.28+.18*Math.sin(n*9):Math.max(0,(r.rev-.115)/.885):0,g=i?_f[r.kit].engine:1,_=i?r.throttle*+!r.braking:0,v=i&&r.braking,y=this.blip>n?Math.max(0,this.blip-n):0,b=g*(.257+(.425-.174*m)*h+.329*m+.092*_+(o?_*.14*(1-Math.exp(-r.flight.elapsed*9)):i&&r.impactTime>0?-.09*r.landingLoad*Math.exp(-12*(.4-r.impactTime)):0)+.057*f+(v?y*.78:0));this.spin=(this.spin??b)+(b-(this.spin??b))*(1-Math.exp(-Math.min(.1,n-(this.lastMix??n))*(_>.65?20:9))),this.lastMix=n;let x=this.spin,S=o?.58:i&&r.shift>.09?.49:1,C=(e,t,r,a=.056)=>{e&&(e.gain.setTargetAtTime(i?t:0,n,a),e.src.playbackRate.setTargetAtTime(r,n,a))},w=i?r.thrust:0,T=Math.min(1,m*6);if(C(this.idle,.25*(1-T),x*1.93),C(this.power,(.083+.38*_+.074*w)*S*T,x,.039),C(this.coast,(v?.49:.397)*(1-_)*T*S,x*.925,.048),C(this.engine,.149*(1-.49*m),x*1.82),C(this.load,.148*_*S,x*1.64),C(this.rev,.134*m*(_+.12),x*1.78),C(this.motor,.046,x*2.15),C(this.jet,w*.36,.81+m*.58,.066),C(this.torch,n<this.fireUntil?.44:r?.burn?.119:0,.713+.028*Math.sin(n*15),.051),C(this.wind,(r?.draft?.38:.656)*m**2,.72+m*.72,.108),i&&r.v>27&&this.drive>.73&&_<=.73){this.play(`crackle`,.177,.742,!1,n+.051);let e=this.play(`jet`,.189,.83,!1,n);e&&(e.src.playbackRate.exponentialRampToValueAtTime(.37,n+.381),e.gain.exponentialRampToValueAtTime(1e-4,n+.391),e.src.stop(n+.414)),this.play(`bark`,.081,.73,!1,n+.145)}if(this.drive=_,this.song&&!this.song.error)this.setMusicLevel(t);else if(!(document.hidden||this.s.mute||!this.s.music))for(this.next<n&&(this.next=n+.01);this.next<n+.09;){let e=this.beat++%64,n=e%16,r=2**(([0,0,3,-2][Math.floor(e/16)]+(n===14?7:n===11?3:0))/12),i=(e,t,n=1)=>this.play(e,t,n,!1,this.next,this.music);[0,6,8,11].includes(n)&&i(`kick`,t?.68:.44),n%8==4&&i(`snare`,.32),(n%2==0||t&&n>11)&&i(`hat`,n%4==2?.18:.087,1+Math.random()*.14),[0,3,6,8,10,11,14].includes(n)&&i(`bass`,.46,r),([0,6,8,14].includes(n)||t&&n%2==0)&&i(`riff`,t?.24:.12,r),t&&[0,3,6,10,14].includes(n)&&i(`lead`,.115,2**([0,7,12,10,7,0,7,14,12,10,3,7,10,12,15,5,3,2,-2,2][Math.floor(e/16)*5+[0,3,6,10,14].indexOf(n)]/12)),this.next+=15/(t?141:102)}}};function hv(e){let{shell:t,mats:n,wheels:r}=e.userData;e.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert(),a=new nt,s=[],c=[],l=[],u=new Map,d=new L;function f(e,t,n){let r=t.attributes.position,i=t.index?.array,a=i?i.length:r.count;function o(e){d.fromBufferAttribute(r,i?i[e]:e).applyMatrix4(n);let t=(Math.round(d.x*58)*2048+Math.round(d.y*58))*2048+Math.round(d.z*58),a=u.get(t);return a===void 0&&(a=s.length/3,u.set(t,a),s.push(d.x,d.y,d.z)),a}let f=c.length;for(let e=0;e<a;e+=3){let t=o(e),n=o(e+1);if(t===n)continue;let r=o(e+2);t!==r&&n!==r&&c.push(t,n,r)}l.push({object:e,start:f,end:c.length})}e.traverse(e=>{e.isMesh&&e.name===`equipment`&&f(e,e.geometry,a.multiplyMatrices(i,e.matrixWorld))}),t.traverse(e=>{e.isMesh&&e.parent.name!==`factory-panels`&&(e.material===n.paint||e.material===n.trim||e.material===n.glass)&&f(e,e.geometry,a.multiplyMatrices(i,e.matrixWorld))});let p=new oe(.438,.438,.317,16).rotateZ(Math.PI/2);for(let e of r)e.updateWorldMatrix(!0,!1),f(e,p,a.multiplyMatrices(i,e.matrixWorld));p.dispose();let m=new tt;m.setAttribute(`position`,new b(s,3)),m.setIndex(c);let h=m.index.array.slice();return m.index.setUsage(o),m.userData.syncPanels=()=>{let t=0;for(let{object:n,start:r,end:i}of l){let a=n;for(;a&&a!==e&&a.visible;)a=a.parent;a===e&&(m.index.array.set(h.subarray(r,i),t),t+=i-r)}m.setDrawRange(0,t),m.index.needsUpdate=!0},m.userData.syncPanels(),m}function gv(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+`-chassis-sun`,e.onBeforeCompile=(e,i)=>{r(e,i),Object.assign(e.uniforms,t),e.vertexShader=`uniform mat4 carLight;varying vec3 carTexel;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      carTexel=(carLight*(modelMatrix*vec4(transformed,1.))).xyz*.5+.5;`),e.fragmentShader=`
    uniform highp sampler2DShadow carDepth;
    uniform float carShade;
    varying vec3 carTexel;
    float chassisOcclusion(float bias){
      vec3 p=carTexel;
      if(carShade<=0. || any(greaterThan(abs(p-.5),vec3(.499))))return 0.;
      p.z-=bias;
      vec2 r=vec2(.84/384.,.36/384.);
      float lit=texture(carDepth,p+vec3(r,0.))+texture(carDepth,p-vec3(r,0.))
        +texture(carDepth,p+vec3(-r.y,r.x,0.))+texture(carDepth,p+vec3(r.y,-r.x,0.));
      return (1.-.25*lit)*carShade;
    }
`+e.fragmentShader,e.fragmentShader=n?e.fragmentShader.replace(`vec3 eye=normalize(vViewPosition);`,`outgoingLight*=1.-vec3(.78,.73,.64)*chassisOcclusion(.001);
         vec3 eye=normalize(vViewPosition);`):e.fragmentShader.replace(`#include <lights_fragment_begin>`,rn.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
          { float carFacing=abs(dot(normalize(vNormal),directLight.direction));
          directLight.color*=1.-.91*chassisOcclusion(.00063+.00158*(1.-carFacing)); }`))}}function _v(e,n,r){let{shell:i,mats:a}=e.userData,o=new N(384,384,v);o.compareFunction=515,o.minFilter=o.magFilter=O;let s=new t(384,384,{format:ve,depthTexture:o});r.initRenderTarget(s);let c=new u,l=new pt(-3.45,3.45,3.45,-3.45,.1,25),d=new B(hv(e),new Ce({side:2,colorWrite:!1}));c.add(d);let f={carLight:{value:new nt},carDepth:{value:o},carShade:{value:0}},p=new Set([a.paint,a.glass,a.trim,a.tire,n]);e.traverse(e=>{e.isMesh&&e.name===`equipment`&&p.add(e.material)});for(let e of p)gv(e,f,e===n);let m=new L,h=new L,g=new L(0,.89,0),_=new nt,y=new nt,b=-1,x;return{update(t,n,r,a){if(f.carShade.value=r,!r)return!1;i.updateWorldMatrix(!0,!1),_.copy(i.matrixWorld).invert(),h.copy(n).transformDirection(_),(a.parts.length!==b||a.weapon!==x)&&(b!==-1&&x!==a.weapon?(d.geometry.dispose(),d.geometry=hv(e)):d.geometry.userData.syncPanels(),b=a.parts.length,x=a.weapon,m.setScalar(0));let o=m.distanceToSquared(h)>115e-6;if(o){l.position.copy(g).addScaledVector(h,9),l.lookAt(g),l.updateMatrixWorld(!0),y.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let e=t.getRenderTarget();try{t.setRenderTarget(s),t.render(c,l),m.copy(h)}finally{t.setRenderTarget(e)}}return f.carLight.value.multiplyMatrices(y,_),o},dispose(){d.geometry.dispose(),d.material.dispose(),s.dispose()}}}var vv=256,yv=8,bv=4,xv=`
 const float side = ${vv}.;
 const vec2 tiles = vec2(${yv}.,${bv}.);
 const vec2 originXZ = vec2(298.,-123.);
 vec2 planUV(vec3 p){return (p.xz-originXZ)*vec2(1.,-1.)/1024.+.5;}
`;function Sv(e,n,r,i){let a=new t(vv*yv,vv*bv,{depthBuffer:!1,generateMipmaps:!1,minFilter:O,magFilter:O}),o=new u,c=new dt(2,2),l=new s({uniforms:{relief:{value:n.height},sunDepth:{value:n.shadow},toLight:{value:n.matrix},sun:{value:r},key:{value:new R([0xffc893,0xffb36b,0xdce8ff,0xd3eaff,0xffdfa1,0xfff4da][i])}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D relief;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 toLight;
      uniform vec3 sun,key;
      ${xv}
      void main(){
        vec2 cell=floor(gl_FragCoord.xy/side);
        vec2 uv=fract(gl_FragCoord.xy/side);
        float h=(cell.x+tiles.x*cell.y)*4.-16.;
        vec2 xz=originXZ+vec2(1.,-1.)*(uv-.5)*1024.;
        float blocked=0.;
        vec3 indirect=vec3(0.);
        vec2 dir=vec2(.965926,.258819);
        for(int i=0;i<12;i++){
          float horizon=0.;
          float radius=3.;
          for(int j=0;j<4;j++){
            vec2 offset=dir*radius;
            vec2 q=uv+offset*vec2(1.,-1.)/1024.;
            vec4 field=textureLod(relief,q,float(j)+.35);
            float top=191.25*field.r-48.;
            float rise=top-h-.57;
            float elev=max(rise,0.)*inversesqrt(rise*rise+radius*radius);
            float visible=max(0.,elev*elev-horizon);
            if(visible>.003){
              vec3 p=vec3(xz.x+offset.x,top,xz.y+offset.y);
              vec3 coord=(toLight*vec4(p,1.)).xyz*.5+.5;
              coord.z-=.00087;
              float lit=textureLod(sunDepth,coord,0.);
              float facing=max(0.,-dot(sun.xz,dir));
              vec3 pigment=field.gba*field.gba;
              indirect+=visible*pigment*(.13+key*lit*(.23+.94*facing));
            }
            horizon=max(horizon,elev*elev);
            radius*=2.57;
          }
          blocked+=horizon;
          dir=mat2(.8660254,.5,-.5,.8660254)*dir;
        }
        float sky=1.-blocked/12.;
        gl_FragColor=vec4(sqrt(clamp(indirect/12.,0.,1.)),sky);
      }`}),d=e.getRenderTarget();try{return o.add(new B(c,l)),e.setRenderTarget(a),e.render(o,new pt(-1,1,1,-1,0,1)),a}catch(e){throw a.dispose(),e}finally{e.setRenderTarget(d),c.dispose(),l.dispose()}}var Cv=`
  uniform sampler2D wfVolume;
  varying vec4 wfIncident;
  ${xv}
  vec2 tileUV(vec2 xy,float layer){
    return (vec2(mod(layer,tiles.x),floor(layer/tiles.x))+xy)/tiles;
  }
  vec4 lookupSky(vec3 p){
    vec2 uv=planUV(p);
    float boundary=max(abs(uv.x-.5),abs(uv.y-.5));
    float fade=1.-smoothstep(.447,.494,boundary);
    fade*=1.-smoothstep(96.,108.,p.y);
    if(fade<=0.)return vec4(0.,0.,0.,1.);
    float slice=clamp((p.y+16.)*.25,0.,31.);
    float a=floor(slice);
    vec4 lo=textureLod(wfVolume,tileUV(uv,a),0.);
    vec4 hi=textureLod(wfVolume,tileUV(uv,min(a+1.,31.)),0.);
    vec4 data=mix(lo,hi,fract(slice));
    data.rgb*=data.rgb;
    return mix(vec4(0.,0.,0.,1.),data,fade);
  }
`;function wv(e,t,n){let r=new Map,i={value:t.texture},a={value:n.shadow},o={value:n.matrix};return e.traverse(e=>{let t=e.material;if(!t||r.has(t)||!(t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial))return;r.set(t,[t.onBeforeCompile,t.customProgramCacheKey]);let n=t.onBeforeCompile,s=t.customProgramCacheKey(),c=!!t.userData.lightRoad;t.customProgramCacheKey=()=>s+`-valleyLight`+(c?`-pavement`:``),t.onBeforeCompile=function(e,t){n.call(this,e,t),e.uniforms.wfVolume=i,e.uniforms.wfLight=o,e.uniforms.wfStatic=a,e.vertexShader=Cv+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        wfIncident=lookupSky(cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz);
      `),e.fragmentShader=`
       ${c?`#define WF_ROAD`:``}
       varying vec4 wfIncident;
       uniform mat4 wfLight;
       uniform highp sampler2DShadow wfStatic;
       `+e.fragmentShader.replace(`#include <lights_fragment_end>`,`
       #include <lights_fragment_end>
       vec3 wfN=transpose(mat3(viewMatrix))*normal;
       // Asphalt already uses its own sun mask in road coordinates.
       #ifndef WF_ROAD
       vec3 wfP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
       float wfD=length(vViewPosition);
       // Local PCF supplies the tyres and fine silhouettes. Beyond its
       // frustum the static sun capture replaces the direct term only.
       float wfBlend=smoothstep(19.,41.,wfD)*(1.-smoothstep(260.,465.,wfD));
       vec3 wfUV=(wfLight*vec4(wfP+wfN*.24,1.)).xyz*.5+.5;
       if(wfBlend>0. && max(abs(wfUV.x-.5),abs(wfUV.y-.5))<.498){
         wfUV.z-=.00032;
         vec2 wfTap=vec2(.000179,.00035);
         float wfSun=.5*(texture(wfStatic,wfUV+vec3(wfTap,0.))+texture(wfStatic,wfUV-vec3(wfTap,0.)));
         float wfDirect=1.-wfBlend*(1.-wfSun)*.95;
         reflectedLight.directDiffuse*=wfDirect;
         reflectedLight.directSpecular*=wfDirect;
       }
       #endif
       float wfShelter=1.-wfIncident.a;
       reflectedLight.indirectDiffuse*=vec3(1.07,1.088,1.12)-wfShelter*vec3(.91,.92,.89);
       reflectedLight.indirectSpecular*=1.-.72*wfShelter;
       vec3 wfBounce=wfIncident.rgb*diffuseColor.rgb*(1.17-.48*wfN.y);
       #ifdef STANDARD
         wfBounce*=1.-metalnessFactor;
       #endif
       reflectedLight.indirectDiffuse+=wfBounce;
       `)}}),()=>{for(let[e,[t,n]]of r)e.onBeforeCompile=t,e.customProgramCacheKey=n;r.clear()}}var{smoothstep:Tv,clamp:Ev}=z;function ey(e,t,n,r,i,a,o){let s=e.stunt,c,l,u,d,f,p;if(!s)return null;if(t.flight&&!t.flight.miss){let e=t.flight,r=Math.max(0,t.v*n.f.y-e.vy),i=Math.max(0,t.air)/Math.max(1,r),a=r>0?Tv(i,.044,.41):1;c=Tv(e.elapsed,0,.43)*a*Tv(t.air,.14,2.32),l=(s.gap?1:-1)*4.1,u=7.28,d=2.05+.44*Math.max(0,e.vy/14),f=l*.016,p=-10}else if(s.span&&t.inLoop){let n=Ev((t.s%e.length-s.start)/s.span,0,1);c=Tv(n,0,.33)*(1-Tv(n,.65,.97)),l=4.85,u=7.91,d=2.47,f=.245*Math.sin(Math.PI*n),p=-7.8}else if(t.impactTime>0){let e=.4-t.impactTime,r=t.landingLoad*Math.exp(-11*e)*Math.sin(30*e);return i.addScaledVector(n.u,-.41*r),a.addScaledVector(n.u,.13*r),null}else return null;if(c<1e-4)return null;c*=Ev(o*.93,.44,1);let m=Ev(t.x+l,-7.32,7.32)-t.x,h=r.clone().addScaledVector(n.f,-u).addScaledVector(n.r,m).addScaledVector(n.u,d+Math.max(0,t.height-1.6)),g=r.clone().addScaledVector(n.f,1.23).addScaledVector(n.u,t.height*.52);return i.lerp(h,c),a.lerp(g,c),{roll:f*c,zoom:p*c}}function ty(e,t,n,r,i,a){let o=z.clamp((n+3.6)/3.1,0,1),s=z.smootherstep(o,.32,1),c=2.63*(1-z.smootherstep(.16+o*.84,0,1)),l=z.clamp(1.28-r,0,.8),u=t.height,d=5.8+.35*(u-1.46)+.48*o,f=(t.x<0?-1:1)*Math.min(8.54,Math.abs(t.x)+d*Math.sin(c)),p=e.point(t.s-d*Math.cos(c),f,u*(.41+.32*o)+.06),m=e.point(t.s-.16*o,t.x,u*.49);return i.lerp(p,1-s),a.lerp(m,1-s*s),{weight:1-s,fov:45+3*o+47*l+3*Math.max(0,u-1.5),focus:p.distanceTo(m)}}function ny(e){let t=new nt,r=new n,i=e.userData.lod?.near||e.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();let a=[],o=e.count,s=[],c=Uint32Array.from({length:o},(e,t)=>t),l=e.instanceMatrix.array.slice(),u=e.instanceColor?.array.slice();e.updateWorldMatrix(!0,!1),e.computeBoundingSphere();for(let n=0;n<o;n++)e.getMatrixAt(n,t),r.copy(i.boundingSphere).applyMatrix4(t).applyMatrix4(e.matrixWorld),r.radius+=2,s.push(r.clone()),a.push(i.boundingBox.clone().applyMatrix4(t).applyMatrix4(e.matrixWorld).expandByScalar(2));e.name===`outcrop`&&(e.userData.rockBounds=a);let d=new Uint32Array(o);function f(e,t){for(;t&&!e.intersectsBox(a[c[t-1]]);)t--;return t}let p=o,m=o;return e.onBeforeShadow=()=>{e.count=m},e.onAfterShadow=()=>{e.count=p},(t,n,r,i,h)=>{let g=0,_=o,v=-1;function y(t){if(c[g]!==t){c[g]=t,_=Math.min(_,g),v=g;for(let n=0;n<16;n++)e.instanceMatrix.array[16*g+n]=l[16*t+n];if(u)for(let n=0;n<3;n++)e.instanceColor.array[3*g+n]=u[3*t+n]}g++}let b=0,x=o;for(let e=0;e<o;e++){let o=s[e];t.intersectsBox(a[e])||r&&o.center.distanceToSquared(n)<=(r+o.radius)**2?y(e):h?.intersectsBox(a[e])?d[b++]=e:i?.intersectsBox(a[e])&&(d[--x]=e)}p=g;for(let e=0;e<b;e++)y(d[e]);m=h&&!b?f(h,g):g;for(let e=o-1;e>=x;e--)y(d[e]);return v>=_&&(ry(e.instanceMatrix,_,v),u&&ry(e.instanceColor,_,v)),e.count=i?x===o?f(i,g):g:p,e.userData.caster&&(e.userData.caster.count=m),p}}function ry(e,t,n){let r=e.itemSize;e.updateRanges.length>=4?(e.clearUpdateRanges(),e.addUpdateRange(0,e.array.length)):e.addUpdateRange(t*r,(n-t+1)*r),e.needsUpdate=!0}function iy(e,t){for(let n=0;n<4;n++){let{normal:r,constant:i}=t[n];if(r.x*(r.x>=0?e.max.x:e.min.x)+r.y*(r.y>=0?e.max.y:e.min.y)+r.z*(r.z>=0?e.max.z:e.min.z)+i<0)return!1}return!0}function ay(e){let t=e.index.array,n=e.attributes.position,r=[],i=new L;for(let e=0;e<t.length;e+=384){let a=new ot,o=Math.min(e+384,t.length);for(let r=e;r<o;r++)a.expandByPoint(i.fromBufferAttribute(n,t[r]));r.push(a.expandByScalar(.15))}return(n,i,a)=>{if(a){e.setDrawRange(0,t.length);return}let o=0,s=r.length;for(;o<s&&!n.intersectsBox(r[o])&&!i?.intersectsBox(r[o]);)o++;for(;s>o&&!n.intersectsBox(r[s-1])&&!i?.intersectsBox(r[s-1]);)s--;let c=Math.min(t.length,o*384);e.setDrawRange(c,Math.min(s*384,t.length)-c)}}function oy(e){let t=e.count,n=[],r=new L,i=new nt;e.updateWorldMatrix(!0,!1),e.computeBoundingSphere();for(let a=0;a<t;a+=32){let o=new ot,s=0;for(let n=a;n<Math.min(a+32,t);n++)e.getMatrixAt(n,i),r.setFromMatrixPosition(i),o.expandByPoint(r),s=Math.max(s,i.getMaxScaleOnAxis());n.push(o.expandByScalar(s+.25).applyMatrix4(e.matrixWorld))}return r=>{let i=n.length;for(;i&&!r.intersectsBox(n[i-1]);)i--;e.count=Math.min(t,i*32)}}function sy(e,t){let n=[],r=[],i=[],a=[],o=new nt,s=new f,c=new f;e.traverse(e=>{if(e.userData.rangeCells&&r.push(e),e.isInstancedMesh&&e.name===`loose-gravel`&&i.push([e,oy(e)]),e.userData.hillside||e.userData.trackStrip&&e.geometry.index.count>768){let r=e.userData.lod,i=r?.near||e.geometry,a=r?.far||i,o=ay(i),s=a===i?o:ay(a),c=0,l=1/0;if(e.castShadow&&t){let t,n;e.onBeforeShadow=()=>{let r=e.geometry;t=r.drawRange.start,n=r.drawRange.count,r.setDrawRange(c,l)},e.onAfterShadow=()=>e.geometry.setDrawRange(t,n)}n.push([e,(t,n,r)=>{let a=e.geometry===i?o:s;n&&(a(n,null,!1),c=e.geometry.drawRange.start,l=e.geometry.drawRange.count),a(t,null,r)},a,s])}e.isInstancedMesh&&(e.name.startsWith(`site-`)||[`district`,`outcrop`,`evergreen`,`timber`,`fern`,`grass`].includes(e.name))&&a.push({mesh:e,update:ny(e),visible:e.count})});let l=new f,u=[],d=[],p=0;function m(e){let t=u[p]??(u[p]={});p++,t.geometry=e,t.start=e.drawRange.start,t.count=e.drawRange.count}function h(){for(let e of d)e.mesh.count=e.visible;for(d.length=0;p;){let{geometry:e,start:t,count:n}=u[--p];e.setDrawRange(t,n)}}return(e,u,f)=>{h();let p=f?.isCamera?l.setFromProjectionMatrix(o.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)):null;o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(o);for(let[e,t]of i)e.parent.visible&&e.visible&&t(s);if(t&&u){let e=t.shadow.camera;o.identity().lookAt(t.position,t.target.position,e.up).setPosition(t.position).invert().premultiply(e.projectionMatrix),c.setFromProjectionMatrix(o)}for(let e of r){let{rangeCells:t,bandStarts:n}=e.userData,r=t.length,i=-1,a=t.length,o=-1,c=!1,l=!1;for(let e=0;e<t.length;e++){let n=iy(t[e],s.planes),u=f===!0||p&&iy(t[e],p.planes);(n||f===!0)&&(r=Math.min(e,r),i=e),n&&(c=!0),u&&(l=!0,a=Math.min(e,a),o=e)}if(c?e.layers.enable(0):e.layers.disable(0),l?e.layers.enable(2):p&&e.layers.disable(2),n&&i>=0&&e.geometry.setDrawRange(n[r],n[i+1]-n[r]),n&&p&&l){let t=e.userData.mirrorBands||n,r=e.userData.lod?.far||e.geometry;m(r),r.setDrawRange(t[a],t[o+1]-t[a])}}for(let[e,r,i,a]of n){if(!e.parent.visible||!e.visible)continue;let n=e.layers.isEnabled(2);r(s,e.castShadow&&u&&t?c:null,e.castShadow&&u&&!t||n&&f===!0),n&&p&&(m(i),a(p,null,!1))}for(let n of a){let{mesh:r,update:i}=n;if(!r.parent.visible||!r.visible)continue;let a=f===!0&&r.layers.isEnabled(2)?143:!t&&u&&r.name!==`district`&&(r.name!==`outcrop`||r.castShadow||r.userData.caster?.visible)?103:0,o=r.layers.isEnabled(2)?p:null;n.visible=i(s,e.position,a,o,t&&u&&(r.castShadow||r.userData.caster?.visible)?c:null),o&&n.visible!==r.count&&d.push(n)}return p?h:void 0}}function cy(e,t,n,r,i){let{x:a,y:o,z:s}=e.position,c=e.name===`right`||e.name===`left`,l=e.name===`wing`,u=e.name===`hood`,d=Math.max(0,Math.abs(t.x-a)-(c?0:.86)),f=Math.max(0,Math.abs(t.z-s)-(c?.92:u?.56:.16)),p=Math.max(0,Math.abs(t.y-o)-(c?.41:.23)),m=Math.hypot(d,p,f),h=[`rocket`,`shell`,`blast`].includes(n)?1.43:n===`contact`?1.05:.82,g=Math.max(0,1-m/(h+.76)),_=r>=(l?32:c?78:70)||i&&m<h,v=Math.max(Math.min(r/52,1),g*(i?1:.68)),y=Math.sign(c?a:t.x||.01),b=u?-.14:l?.18:c?-.04*t.z:.045*Math.sign(s);return e.rotation.x+=b*v,e.rotation.y+=y*v*(c?.095:.043),e.rotation.z-=y*v*(c?.046:u?.041:.092),_}function ly(e){let t=e.isMesh?new B(e.geometry,e.material):new A;t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.castShadow=e.castShadow,t.receiveShadow=e.receiveShadow;for(let n of e.children)n.visible&&t.add(ly(n));return t}function uy(e,t,n){let r=[`rocket`,`shell`,`blast`].includes(n),i=null,a=r?2.16:n===`contact`?1.38:.89;for(let n of e){let e=t.distanceTo(n.position);e<a&&(i=n,a=e);let o=Math.max(0,1-e/2.85);n.userData.bend=Math.sign(n.position.x)*o*(r?.86:.61)}return i}function dy(e,t,n,r=256){if(!e.extensions.has(`EXT_color_buffer_float`))return null;let i=t.material,a=new s({defines:{COURSE_LIGHT:1},side:1,depthWrite:!1,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...i.uniforms,earthTint:{value:new R([0xb06742,9785393,4411990,0xb1d1ed,4612153,0xc7a877][n])},skyGain:{value:[1.76,1.95,1.92,1.47,1.72,1.62][n]}}}),o=new u;o.add(new B(t.geometry,a));let c=new on(e);try{return c.fromScene(o,0,.1,900,{size:r})}finally{c.dispose(),a.dispose()}}function fy(e,t,n,r,i=!1){let a=new an(H?128:i?384:256,{type:e.extensions.has(`EXT_color_buffer_float`)?gt:ee,generateMipmaps:!0,minFilter:me});H||(a.depthTexture=new _e(a.width));let o=new we(.28,125,a);o.layers.set(2),o.coordinateSystem=k,o.updateCoordinateSystem();let s=[];for(let e of[n.sky,...n.chunks.map(e=>e.group)])e.traverse(e=>{e.userData.skipProbe||(e.layers.enable(2),e.userData.lod&&s.push(e))});t.traverse(e=>{e.isLight&&e.layers.enable(2),e.userData.mirrorBands&&s.push(e)});let c=new L,l=Array.from({length:6},()=>new L),u={value:0};for(let e of r){let{paint:t,glass:n}=e.userData.mats;for(let e of[t,n]){let t=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+(i?`-fine`:``)+(e===n?`-glass`:`-body`)+`-local`,e.onBeforeCompile=(r,o)=>{t(r,o),r.uniforms.localMap={value:a.texture},H||(r.uniforms.wfProbeDepth={value:a.depthTexture}),r.uniforms.localMix=u,r.uniforms.localOrigin={value:c},r.uniforms.faceOrigins={value:l},r.fragmentShader=(H?``:`uniform highp samplerCube wfProbeDepth;
`)+`uniform samplerCube localMap;uniform float localMix;uniform vec3 localOrigin; uniform vec3 faceOrigins[6];
`+r.fragmentShader.replace(`#include <opaque_fragment>`,`
         if(localMix>0.){
         vec3 coatN=normal;
         #ifdef USE_CLEARCOAT
            coatN=clearcoatNormal;
         #endif
         vec3 eyeVector=normalize(vViewPosition);
         vec3 screenRay=reflect(-eyeVector,coatN);
         vec3 directionWorld=inverseTransformDirection(screenRay,viewMatrix);
         // Project the shell onto a finite roadside enclosure. Nearby posts
         // move across the glass with the viewer. Sky rays stay at infinity.
         vec3 relative=cameraPosition-localOrigin-transpose(mat3(viewMatrix))*vViewPosition;
         float dist2=dot(relative,relative);
         float nearCar=1.-smoothstep(10.,96.,dist2);
         float horizonWeight=1.-smoothstep(.12,.79,directionWorld.y);
         float radius=mix(38.,13.,horizonWeight);
         float along=dot(relative,directionWorld);
         float reach=sqrt(max(.01,radius*radius-dist2+along*along))-along;
         vec3 enclosure=relative+max(reach,.01)*directionWorld;
         vec3 axis=abs(enclosure);
         float dominant=max(axis.x,max(axis.y,axis.z));
         vec3 weights=smoothstep(vec3(.74*dominant),vec3(dominant+.0001),axis);
         weights/=max(.0001,weights.x+weights.y+weights.z);
         vec3 stamp=weights.x*(enclosure.x>0.?faceOrigins[0]:faceOrigins[1])
                   +weights.y*(enclosure.y>0.?faceOrigins[2]:faceOrigins[3])
                   +weights.z*(enclosure.z>0.?faceOrigins[4]:faceOrigins[5]);
         vec3 lag=localOrigin-stamp;
         float slip=dot(lag,lag);
         vec3 corrected=normalize(enclosure+lag*inversesqrt(1.+.056*slip));
         ${H?`directionWorld=normalize(mix(directionWorld,corrected,nearCar*horizonWeight));`:`
         // Perspective depth is measured along the cube face axis. Turn
         // it into a radial distance before projecting the specular ray.
         if(nearCar>.001){
           vec3 origin=relative+lag;
           vec3 ray=corrected;
           float trust=1.;
           for(int k=0;k<2;k++){
             float depth=textureLod(wfProbeDepth,ray,0.).r;
             float viewDepth=35./(125.-124.72*depth);
             vec3 axisSize=abs(ray);
             float hit=viewDepth/max(axisSize.x,max(axisSize.y,axisSize.z));
             float travel=dot(ray*hit-origin,directionWorld);
             trust=min(trust,smoothstep(.1,1.6,travel)*(1.-smoothstep(74.,120.,viewDepth)));
             vec3 nextRay=normalize(origin+directionWorld*max(.05,travel));
             trust*=smoothstep(.63,.94,dot(nextRay,ray));
             ray=nextRay;
           }
           float confidence=trust*(1.-smoothstep(12.,144.,slip));
           // A missed depth intersection at a post edge should return to
           // the local enclosure, not jump to the infinitely distant sky.
           vec3 fallback=mix(directionWorld,corrected,.76*horizonWeight);
           directionWorld=normalize(mix(directionWorld,mix(fallback,ray,confidence),nearCar));
         }`}
         float fr=pow(1.-clamp(dot(coatN,eyeVector),0.,1.),5.);
         // Filter the cubemap footprint on curved panels and narrow trim.
         float freshness=1.-.62*horizonWeight*smoothstep(12.,176.,slip);
         float blend=localMix*freshness*(.66+.34*nearCar)*(1.-.9*max(scorch,max(rupture,splinters)));
         float level=${e===n?`.07+1.7*wearGlass`:`.16+2.1*damage+1.6*mud`};
${i?`         // Curved highlights often cover several texels along one axis,
         // but only a fraction of a texel across the panel crease.
         vec3 du=dFdx(directionWorld),dv=dFdy(directionWorld);
         float pixels=.5*float(textureSize(localMap,0).x);
         float major=max(length(du),length(dv))*pixels;
         float minor=length(cross(du,dv))*pixels*pixels/max(.001,major);
         float floorLod=level+1.08*(1.-nearCar);
         vec3 probeColor;
         if(nearCar>.8 && major>1.7*max(exp2(floorLod),minor)){
           vec3 wide=dot(du,du)>dot(dv,dv)?du:dv;
           float lod=max(floorLod,log2(max(major*.48,minor)));
           probeColor=.5*(textureLod(localMap,directionWorld-wide*.26,lod).rgb
                          +textureLod(localMap,directionWorld+wide*.26,lod).rgb);
         }else probeColor=textureLod(localMap,directionWorld,max(floorLod,log2(max(1.,major)))).rgb;`:`vec3 spread=max(abs(dFdx(directionWorld)),abs(dFdy(directionWorld)));
float footprint=max(max(spread.x,spread.y),spread.z)*float(textureSize(localMap,0).x)*.5;
         vec3 probeColor=textureLod(localMap,directionWorld,max(level+1.08*(1.-nearCar),log2(max(footprint,1.)))).rgb;`}
         // Preserve a neutral specular highlight while retaining reflected
         // colour in the shadows. A hard per-channel clamp turns sunlit
         // rock and cloud edges into identical white bands.
         float probePeak=max(probeColor.r,max(probeColor.g,probeColor.b));
         float knee=max(0.,probePeak-1.32);
         probeColor*=min(1.,(1.32+2.68*knee/(2.68+knee))/max(probePeak,.001));
         ${e===n?`float clarity=(1.-.32*band)*(1.-.65*splinters)*(1.-.92*seal);
                // Soft film tint deepens toward the roof seal.
                vec3 film=mix(vec3(.72,.88,.97),vec3(.41,.61,.74),smoothstep(.69,.98,height));
                // The outer surface reflects daylight before it reaches
                // the tinted interlayer. Keep grazing reflections neutral.
                film=mix(film,vec3(.97,.985,1.),.19+.81*fresnel);
                float reflectance=.116+.57*fresnel+.314*fr;
                vec3 laminate=outgoingLight*.44+probeColor*film*reflectance*clarity;
                outgoingLight=mix(outgoingLight,laminate,blend);
                diffuseColor.a=mix(diffuseColor.a,1.,blend*clarity*fresnel);`:i?`// The sky convolution is still used for illumination. Substitute the
                // local reflection once, at distinct clear and pigmented widths.
                float intact=clamp((1.-damage*.78)*(1.-.96*mud)*(1.-rupture),0.,1.);
                float varnish=material.clearcoat*intact;
                vec3 varnishF=Fcc*varnish;
                vec3 transmittance=vec3(1.)-varnishF;
                // The pigment cannot resolve finer detail than the
                // projected pixel footprint, even at a sharp crease.
                float footprint=max(major*.48,minor);
                float underLod=clamp(log2(max(footprint,pixels*max(.005,roughnessFactor*roughnessFactor)*1.18)),.6,5.9);
                vec3 wideReflection=textureLod(localMap,directionWorld,underLod).rgb;
                vec3 pigmentF=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
                vec3 baseF=mix(pigmentF,vec3(1.),fr*.84);
                // Compensate for the compressed highlight range in the captured
                // sky and keep the edge reflection neutral over dark paint.
                float brightSky=smoothstep(.24,1.12,max(probeColor.r,probeColor.g));
                float coatReturn=1.11+.46*polishBand+1.26*brightSky;
                vec3 localCoat=probeColor*varnishF*coatReturn;
                // Resolve narrow clear-coat highlights against a broad
                // metallic base without adding another environment lookup.
                vec3 contour=max(probeColor-wideReflection,vec3(0.));
                localCoat+=contour*varnish*(.104+.18*fr)*polishBand;
                vec3 localBase=wideReflection*baseF*transmittance*transmittance*(.52+.19*polishBand);
                vec3 oldSky=clearcoatSpecularIndirect*varnish+reflectedLight.indirectSpecular*transmittance;
                float strength=blend*intact*(.54+.45*nearCar);
                outgoingLight=max(vec3(0.),outgoingLight-strength*min(outgoingLight*.72,oldSky*.92));
                outgoingLight+=strength*(localCoat+localBase);`:`// Replace the broad sky reflection by local radiance, leaving
                // the direct sun and light from the pigmented base intact.
                float clear=(.066+fr*.934+.038*rain)*(1.-damage*.78)*(1.-.91*mud);
                float lightBreak=smoothstep(.22,1.12,max(probeColor.r,probeColor.g));
                vec3 reflected=probeColor*(.82+.91*lightBreak);
                vec3 pigment=mix(vec3(1.),sqrt(max(vec3(0.),diffuseColor.rgb)),metalnessFactor);
                vec3 specular=reflected*(clear+pigment*.124*polishBand);
                vec3 shelter=min(outgoingLight,reflectedLight.indirectSpecular*.64);
                float incidence=1.-clamp(dot(coatN,eyeVector),0.,1.);
                float coat=polishBand*(1.-mud)*(1.-damage);
                float gloss=coat*(.053+.22*incidence*incidence);
                outgoingLight+=blend*(specular+gloss*(reflected-outgoingLight)-shelter);`}
         }
         #include <opaque_fragment>
       `)}}}let d=[0,1,2,3,4,5],f=[0,4,1,5,2,0,4,1,5,3],p=0,m=new L,h=[],g=0,_=0;return{capture:function(r,v,y=1/60,b,x=!1){if(c.copy(r),!v){u.value=0,p=0,g=0;return}if(p>=12){if(x||(g+=Math.min(1,y*v))<.99999)return;g=Math.max(0,g-1)}if(p>=12&&r.distanceToSquared(m)<.0016&&++_%5!=0)return;m.copy(r),o.position.copy(r),o.updateMatrixWorld(!0);let S=i&&p>=12?f:d,C=(p<12?p:p-12)%S.length,w=S[C],T=o.children[w],E=b?n.cull(b,e.shadowMap.enabled,T):void 0,D=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;try{for(let e of s)e.parent.visible&&e.visible&&e.geometry!==e.userData.lod.far&&(h.push(e),e.geometry=e.userData.lod.far);a.texture.mipmapsAutoUpdate=S===f?C%5==4:C===5,e.setRenderTarget(a,w),e.render(t,T),p++,l[w].copy(r),u.value=Math.min(1,Math.max(0,p-5)*.17)}finally{E?.();for(let e of h)e.geometry=e.userData.lod.near;h.length=0,e.setRenderTarget(null),e.shadowMap.autoUpdate=D}return!0},texture:a.texture,weight:u,dispose:()=>a.dispose()}}function py(){let e=[[0,-.2,4408134],[.27,-.2,3487033],[.31,-.19,8750473],[.33,-.18,2105379],[.41,-.17,2105379],[.44,-.11,2105379]];for(let t=e.length-1;t>=0;t--){let[n,r,i]=e[t];e.push([n,-r,i])}let t=new ne(e.map(([e,t])=>new re(e,t)),14).rotateZ(Math.PI/2),n=t.attributes.position.count,r=new ce(new Float32Array(3*n),3),i=e.map(([,,e])=>new R(e));for(let e=0;e<n;e++){let{r:t,g:n,b:a}=i[e%i.length];r.setXYZ(e,t,n,a)}return t.setAttribute(`color`,r)}function my(e,t){let{skin:n}=e.attributes,r=new Map,i=new Int32Array(n.count),a=[];for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=(Math.round(o/t)*1024+Math.round(s/t))*1024+Math.round(c/t),u=r.get(l);if(u===void 0)u=a.length,a.push([o,s,c,1]),r.set(l,u);else{let e=a[u];e[0]+=o,e[1]+=s,e[2]+=c,e[3]++}i[e]=u}let o=[];for(let e=0;e<i.length;e+=3){let t=i[e],n=i[e+1],r=i[e+2];t!==n&&n!==r&&r!==t&&o.push(e,e+1,e+2)}for(let[t,n]of Object.entries(e.attributes)){let r=n.itemSize,s=new Float32Array(o.length*r);for(let e=0;e<o.length;e++)if(t===`skin`){let t=a[i[o[e]]];for(let n=0;n<3;n++)s[3*e+n]=t[n]/t[3]}else for(let t=0;t<r;t++)s[r*e+t]=n.array[r*o[e]+t];e.setAttribute(t,new ce(s,r))}}function hy(e,t=!1){let{shell:n,mats:r,wheels:i}=e.userData,a=new te(py(),r.tire,i.length);a.receiveShadow=a.castShadow=!0,a.visible=!1,a.instanceMatrix.setUsage(o),e.add(a),e.userData.updateRims=()=>{if(a.visible){for(let e=0;e<i.length;e++)i[e].updateMatrix(),a.setMatrixAt(e,i[e].matrix);a.instanceMatrix.needsUpdate=!0}};let s=!1,c=!1,l=new A,u=new L,d=new L,f=new L;for(let e of[r.paint,r.trim,r.glass,r.light]){let t=[],i=0;if(n.traverse(n=>{if(n.material!==e||!n.geometry.attributes.skin||n.parent.name===`muzzle`||n.parent.name===`barrel`)return;let a=n.geometry.attributes,o=[];for(let t=0;t<a.skin.count;t+=3)e===r.trim&&(u.fromBufferAttribute(a.skin,t),d.fromBufferAttribute(a.skin,t+1).sub(u),f.fromBufferAttribute(a.skin,t+2).sub(u),d.cross(f).lengthSq()<4e-6)||o.push(t);o.length&&t.push({attrs:a,keep:o}),i+=3*o.length}),!i)continue;let a=new tt;for(let e of[`skin`,`normal`,`color`,`uv`]){let n=t[0].attrs[e];if(!n)continue;let r=n.itemSize,o=new Float32Array(i*r),s=0;for(let{attrs:n,keep:i}of t){let t=n[e].array;for(let e of i){let n=e*r;for(let e=0;e<3*r;e++)o[s++]=t[n+e]}}a.setAttribute(e,new ce(o,r))}if(my(a,e===r.trim?.057:e===r.light?.021:.043),!a.attributes.skin.count)continue;a.setAttribute(`position`,a.attributes.skin);let o=new B(a,e);if(e===r.trim||e===r.paint){let t=new tt;for(let[e,n]of Object.entries(a.attributes))e!==`position`&&t.setAttribute(e,n);my(t,e===r.trim?.144:.106),t.setAttribute(`position`,t.attributes.skin),t.attributes.position.count&&(o.userData.lod={near:a,far:t})}o.receiveShadow=!0,l.add(o)}let p=new A;if(t){let t=new fe({vertexColors:!0,side:2});t.onBeforeCompile=e=>{e.vertexShader=`varying float skyFacing;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        skyFacing=.53+.47*abs(normalize(mat3(modelMatrix)*normal).y);
      `),e.fragmentShader=`varying float skyFacing;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        diffuseColor.rgb*=skyFacing;
      `)};for(let e of l.children){let n=e.userData.lod?.far??e.geometry,r=new B(n,t);r.layers.set(2),p.add(r)}p.name=`reflected-rival`,p.visible=!1,e.add(p)}return l.name=`distant-body`,l.visible=!1,e.add(l),(e,r,o=!1)=>{t&&(p.visible=r&&!o&&e<38,p.visible&&(p.position.copy(n.position),p.quaternion.copy(n.quaternion)));let u=!o&&e>(s?26:31);if(s!==u){s=u,a.visible=s;for(let e of i)e.visible=!s}let d=r&&e>(l.visible?46:52);if(l.visible=d,n.visible=!d,d){let t=e>(c?126:147);if(t!==c){c=t;for(let e of l.children){let t=e.userData.lod;t&&(e.geometry=c?t.far:t.near)}}l.position.copy(n.position),l.quaternion.copy(n.quaternion)}}}function gy(e,t,n){let r=Object.values(e.attributes),i=new Uint32Array(t),a=e.attributes.skin.array,o=0;for(let e=0;e<t;e++){let t=o;e:for(let n=o-1;n>=Math.max(0,o-8);n--)if(a[3*e]===a[3*n]){for(let{array:t,itemSize:i}of r)for(let r=0;r<i;r++)if(t[e*i+r]!==t[n*i+r])continue e;t=n;break}if(t===o){for(let{array:t,itemSize:n}of r)for(let r=0;r<n;r++)t[o*n+r]=t[e*n+r];o++}i[e]=t}for(let[t,r]of Object.entries(e.attributes))if(n&&t===`normal`){let n=new Int16Array(o*r.itemSize);for(let e=0;e<n.length;e++)n[e]=Math.round(z.clamp(r.array[e],-1,1)*32767);e.setAttribute(t,new ce(n,r.itemSize,!0))}else e.setAttribute(t,new ce(r.array.slice(0,o*r.itemSize),r.itemSize));return o<65535?new Uint16Array(i):i}function _y(e,t=!1){let{shell:n,parts:r}=e.userData,i=new Map;for(let e of Object.values(r))for(let t of e.children){if(!t.isMesh||!t.geometry.attributes.skin||t.geometry.index)continue;let e=t.material;i.has(e)||i.set(e,[]),i.get(e).push(t)}let a=new A;a.name=`factory-panels`,n.add(a);let s=[];for(let[e,n]of i){if(n.length<2)continue;let r=0,i=n.map(e=>{let t=r,n=e.geometry.attributes.position;return r+=n.count,{mesh:e,start:t,end:r,mask:e.layers.mask,position:n,version:n.version,joined:null}}),c=new tt;for(let[e,t]of Object.entries(n[0].geometry.attributes)){if(e===`position`)continue;let n=new Float32Array(r*t.itemSize);for(let{mesh:r,start:a}of i)n.set(r.geometry.attributes[e].array,a*t.itemSize);c.setAttribute(e,new ce(n,t.itemSize))}let l=gy(c,r,t);c.setAttribute(`position`,c.attributes.skin);let u=l.slice();c.setIndex(new ce(u,1).setUsage(o));let d=new B(c,e);d.castShadow=n[0].castShadow,d.receiveShadow=n[0].receiveShadow,a.add(d),s.push(e=>{let t=!1;for(let n of i){let{mesh:r,position:i}=n,a=r.parent;e&&(n.version=i.version);let o=a.visible&&r.visible&&a.quaternion.w===1&&i.version===n.version;o!==n.joined&&(n.joined=o,r.layers.mask=o?0:n.mask,t=!0)}if(!t)return;let n=0;for(let{joined:e,start:t,end:r}of i)e&&(u.set(l.subarray(t,r),n),n+=r-t);c.setDrawRange(0,n),c.index.needsUpdate=!0,d.visible=n>0})}return(e=!1)=>{for(let t of s)t(e)}}var Y=1513760,vy=1052692,yy=7765638,by=0xd2d7de,xy=1648950,Sy=[-1,1],Cy=new L(0,1,0),wy=new c,Ty=new L,Ey=new Map;function e2(e,t){return Ey.has(e)||Ey.set(e,t()),Ey.get(e)}function t2(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=s,d=[0,0,0],f=new R,p=new L,h=new L,g=(e=!0)=>u=e?c:s,_=e&&!e.heavy,v=_?e.length*.5:0,x=_?(e.height<1.36?.174:e.height<1.61?.143:.087)/(e.width*.5)**2:0;function S(e,s,c,l,u,p,m,h=0,g=0){if(_&&!d[0]&&Math.abs(c)>v-.48){let t=Math.min(1,(Math.abs(c)-v+.48)/.48),n=Math.sign(c),r=x*(n>0?.66:1),i=r*t*t*(3-2*t);c-=n*i*e*e,p/=1-12.5*r*t*(1-t)*e*e,l+=n*2*i*e*p;let a=1/(Math.hypot(l,u,p)||1);l*=a,u*=a,p*=a}t.push(e,s,c),n.push(Math.round(l*32767),Math.round(u*32767),Math.round(p*32767)),r.push(Math.round(f.r*65535),Math.round(f.g*65535),Math.round(f.b*65535)),i.push(m),a.push(...d),o.push(Math.round(h*65535),Math.round(g*65535))}function C(e,n,r,i,a,o,s,d,m,g,_=0){let v=t.length/3;f.set(n);let y=e.attributes;for(let e=0;e<y.position.count;e++){if(p.fromBufferAttribute(y.position,e),_){let e=Math.sign(p.x),t=Math.sign(p.y),n=Math.sign(p.z);h.set(p.x-e/6,p.y-t/6,p.z-n/6).normalize(),p.set(e*(s*.5-_),t*(d*.5-_),n*(m*.5-_)).addScaledVector(h,_)}else h.fromBufferAttribute(y.normal,e),p.set(p.x*s,p.y*d,p.z*m),h.set(h.x/s,h.y/d,h.z/m).normalize();g&&(p.applyQuaternion(g),h.applyQuaternion(g)),S(p.x+i,p.y+a,p.z+o,h.x,h.y,h.z,r,r===2?y.uv.getX(e)/4:0,r===2?1-y.uv.getY(e)/9:0)}for(let t of e.index.array)u.push(v+t);if(u!==c){if(_)for(let e=v;e<v+96;e+=16)l.push(e,e+12,e+3,e+12,e+15,e+3);else if(e.type===`CylinderGeometry`){if(s<.028&&r!==5&&r!==6)return;let t=e.parameters.radialSegments,n=v+t+1,i=Math.min(t,8);for(let e=0;e<i;e++){let r=Math.floor(e*t/i),a=Math.floor((e+1)*t/i);l.push(v+r,n+r,v+a,n+r,n+a,v+a),e>0&&e<i-1&&l.push(v,v+r,v+a,n,n+a,n+r)}}else if(Math.max(s,d,m)>.145||r>=5)for(let t of e.index.array)l.push(v+t)}}return{box:function(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=0){let f=l||u||d?wy.setFromEuler(new w(l,u,d)):null;c?C(e2(`fillet`,()=>new ye(1,1,1,3,3,3)),e,s,t,n,r,i,a,o,f,Math.min(i/2,a/2,o/2,c)):C(e2(`box`,()=>new ye),e,s,t,n,r,i,a,o,f)},rod:function(e,t,n,r,i=3,a=8,o=r){Ty.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]);let s=Ty.length();if(s<1e-5)return;let c=wy.setFromUnitVectors(Cy,Ty.normalize());C(r===o?e2(a,()=>new oe(1,1,1,a)):new oe(o/r,1,1,a),e,i,(t[0]+n[0])*.5,(t[1]+n[1])*.5,(t[2]+n[2])*.5,r,s,r,c)},grid:function(e,n,r=0,i=0,a=1){let o=n[0].length,c=t.length/3,d=new L,m=new L;f.set(e);for(let e=0;e<n.length;e++){let t=n[e];for(let f=0;f<o;f++){d.fromArray(t[Math.min(f+1,o-1)]).sub(p.fromArray(t[Math.max(0,f-1)])),m.fromArray(n[Math.min(e+1,n.length-1)][f]).sub(p.fromArray(n[Math.max(0,e-1)][f])),h.crossVectors(d,m).normalize();let g=f/(o-1),_=e/(n.length-1);if(S(...t[f],h.x,h.y,h.z,r,(i%4+g)/4,1-(Math.floor(i/4)+_)/9),f&&e){let t=c+e*o+f;if(u.push(t-o-1,t-o,t,t,t-1,t-o-1),u===s&&(e%a===0||e===n.length-1)){let n=(e%a||a)*o;l.push(t-n-1,t-n,t,t,t-1,t-n-1)}}}}},geometry:function(){let e=new tt;return e.setAttribute(`position`,new b(t,3)),e.setAttribute(`normal`,new m(n,3,!0)),e.setAttribute(`color`,new y(r,3,!0)),e.setAttribute(`surfaceKind`,new _t(i,1)),e.setAttribute(`axle`,new b(a,3)),e.setAttribute(`uv`,new y(o,2,!0)),e.setIndex(s.concat(c,l)),e.userData.near=s.length+c.length,e.userData.distant=l.length,e.setDrawRange(0,e.userData.near),e.computeBoundingSphere(),e},detail:g,rotate:(...e)=>d=e}}function n2(e,t,n,r,i){let{box:a,rod:o,rotate:s,detail:c,grid:l}=e,u=t.width/2,d=t.heavy?.32:i?.27:.215,f=r*(i?.79:t.heavy?.58:.68),p=t.heavy?8:i?5:7;for(let e of Sy)for(let m of n){let n=e*(u+.009),h=(t,i,a,s,c,l=24)=>o(t,[n+i*e,r,m],[n+a*e,r,m],s,c,l);h(vy,-d,-.022,r,4,32),h(2171173,-.024,-.005,r*.96,4,32),h(Y,-.006,.002,f,1),c(),h(yy,.002,.005,f*.77,3),h(2631980,.005,.009,f*.54,1);for(let[t,i,a]of[[f,.011,by],[r*.88,.001,3158067],[f*.9,.009,yy]]){let o=[];for(let a=0;a<=32;a++){let s=a*Math.PI/16;o.push([t-.009,t].map(t=>[n+i*e,r+t*Math.sin(s),m+t*Math.cos(s)]))}l(a,o,a===0xd2d7de?3:1)}i&&a(0xd4271b,n+.011*e,r,m+f*.68,.033,.144,.056,0,.009),s(1,r,m);let g=(t,i,a)=>[n+e*a,r+Math.sin(t)*i,m+Math.cos(t)*i];for(let e=0;e<p;e++){let n=2*Math.PI*e/p;for(let e of i?[-.15,.15]:[.065])l(i?9673380:by,[[g(n-.23,f*.19,.029),g(n+.23,f*.19,.029)],[g(n+e-.078,f*.81,.017),g(n+e+.078,f*.81,.017)],[g(n+e-.083,f*.99,.011),g(n+e+.083,f*.99,.011)]],3);t.heavy&&o(Y,g(n,.11,.032),g(n,.11,.046),.016,1,6)}h(yy,.011,.032,f*.32,3,16),h(Y,.032,.036,f*.18,1,12),s(0,0,0),c(!1)}}function r2(e,t,n,r,i,a=!1){let{box:o,rod:s,grid:c,detail:l}=e,u=i?-1:1,d=t.length*.5*u,f=i?5:6,p=i?0xe3f5ff:0xff1c0d,m=t.width*(t.heavy?.174:a?.235:.209),h=t.heavy?.204:a?.098:.144,g=[`roadster`,`offroad`,`coupe`].includes(t.style),_=[`fastback`,`gt`,`cross`].includes(t.style);for(let e of Sy){let a=e*r;if(g){let e=t.style===`offroad`?.132:.088;for(let r of t.style===`offroad`?[0]:[-.106,.106]){let t=e=>[a+r,n,d+u*e];s(Y,t(-.036),t(.021),e+.027,1,24),s(by,t(.021),t(.036),e+.009,3,24),s(i?4215912:8852232,t(.036),t(.042),e,0,24),s(p,t(.042),t(.047),e*.81,f,24),s(Y,t(.047),t(.051),e*.62,1,24),s(p,t(.051),t(.058),e*.32,f,16)}}else if(_){let t=(t,r)=>[a+e*t*m,n+t*.064+r,d+u*.043];c(Y,[[t(-.53,.043),t(.52,.071)],[t(-.53,-.036),t(.52,-.067)]],1);let r=(e,t)=>s(p,[e[0],e[1],e[2]+u*.009],[t[0],t[1],t[2]+u*.009],.014,f);r(t(-.47,.021),t(.44,.044)),r(t(.44,.044),t(.31,-.029)),r(t(.31,-.029),t(-.24,-.016))}else{o(Y,a,n,d,m+.052,h+.042,.052,1,.022),o(i?8557989:9112333,a,n,d+u*.026,m,h,.024,i?3:0,.011),o(p,a,n+h*.29,d+u*.041,m*.94,.029,.012,f),l();for(let e=-1;e<=1;e++){let t=a+e*m*.265;i?(s(Y,[t,n-.012,d+u*.039],[t,n-.012,d+u*.045],h*.29,1,12),s(p,[t,n-.012,d+u*.046],[t,n-.012,d+u*.05],h*.19,5,12)):o(p,t,n-h*.113,d+u*.044,m*.173,h*.34,.015,6)}o(0xf28818,a+e*m*.45,n-.016,d+u*.043,.036,h*.52,.016,7),l(!1)}}}function i2(e,t,n){let{box:r,grid:i,detail:a}=e,o=t.length/2;a(),r(Y,0,n,o+.012,.565,.157,.046,1,.016),i(0xffffff,[[[-.254,n+.062,o+.037],[.254,n+.062,o+.037]],[[-.254,n-.062,o+.037],[.254,n-.062,o+.037]]],8,5+t.index),r(by,0,n+.123,o+.024,.102,.037,.026,3,.011),a(!1)}function a2(e,t){let{box:n,rod:r,grid:i,rotate:a,detail:o}=e,{style:s,color:c,length:l,height:u}=t,d=t.width/2,f=l/2,p=-f,m=s===`bus`||s===`coach`,h=s===`coach`,g=m?l:s===`fire`?3.03:2.19,_=m?u-.16:Math.min(u,3.03),v=p+g+.14,y=f-v,b=(f+v)/2,x=m?.48:.505,S=[p+(m?2.27:1.18),f-(m?2.28:1.16)];[`bus`,`box`,`flatbed`].includes(s)||S.push(S[1]-1.17),n(Y,0,.658,0,d*1.41,.528,l-.278,1,.116),n(c,0,(_+.82)/2,p+g/2,d*1.975,_-.82,g,0,.173),n(c,0,.679,p+.274,d*1.97,.69,.552,0,.099),n(Y,0,.507,p+.044,d*1.94,.264,.115,1,.038);let C=m?1.18:1.84;if(n(Y,0,(C+_)/2-.057,p+.017,d*1.84,_-C+.023,.123,1,.055),n(xy,0,(C+_)/2-.049,p-.031,d*1.754,_-C-.126,.067,2,.031),m){n(Y,0,.913,p-.027,1.64,.163,.051);for(let e=0;e<4;e++)n(by,0,.856+e*.039,p-.056,1.58,.011,.019,3);n(by,0,1.104,p-.024,1.984,.031,.051,3),r(yy,[0,C,p-.076],[0,_-.318,p-.076],.022);for(let e of Sy){n(0xffe9ae,e*.922,.412,p-.027,.19,.066,.046,5,.022),n(Y,e*1.059,1.183,f,.163,.68,.061,1,.03);for(let t=0;t<4;t++)n(t===3?0xff9014:0xf31c09,e*1.059,.962+.141*t,f+.041,.121,.103,.039,t===3?7:6,.018);for(let t=0;t<4;t++){let r=p+3.11+t*1.131;n(Y,e*d*.981,.657,r,.036,.686,1.116),n(c,e*d*.994,.657,r,.023,.638,1.077,0),n(yy,e*d*1.01,.881,r,.036,.043,.217,3)}}n(Y,0,_-.284,p-.076,1.89,.318,.056),i(0xffffff,[[[.853,_-.139,p-.106],[-.853,_-.139,p-.106]],[[.853,_-.429,p-.106],[-.853,_-.429,p-.106]]],8,h?3:2),n(xy,0,_-.752,f-.025,d*1.775,1.13,.143,2,.057),n(c,0,.759,f-.29,d*1.96,.882,.575,0,.091),n(0xbfc4c3,0,u-.104,.46,1.8,.232,3.37,3,.092);for(let e=0;e<19;e++)n(Y,0,u+.014,-.87+e*.142,1.36,.021,.058);n(Y,0,1.043,f,1.248,.456,.057);for(let e=0;e<7;e++)n(yy,0,.861+e*.06,f+.038,1.19,.022,.029,3)}else{n(Y,0,1.384,p,1.62,.782,.066,1,.031);for(let e=0;e<8;e++)n(e===7?by:yy,0,1.081+e*.086,p-.049,1.525,.03,.044,3);n(by,0,1.447,p-.072,.309,.097,.03,3),n(Y,0,.608,f-.203,d*1.94,.379,.406),n(yy,0,.34,f-.077,d*1.838,.121,.127,3);for(let e of Sy)r(yy,[e*.73,1.034,f-.323],[e*.73,.342,f-.077],.054)}for(let e of Sy){let t=e*d,i=m?8:s===`fire`?2:1,a=(g-.31)/i;for(let r=0;r<i;r++){let i=p+.149+a*(r+.5),o=s===`bus`&&e===1&&(r===0||r===4),c=o?.398:m?h?1.579:1.284:1.807,l=_-c-.159;n(Y,t*.982,c+l/2,i,.089,l+.078,a,1,.043),n(xy,t*1.012,c+l/2,i,.045,l,a-.092,2,.021),o?n(Y,t*1.035,c+l/2,i,.036,l,.082):m?(n(Y,t*1.035,_-.428,i,.019,.035,a-.079),n(0xe3e0d7,t*.99,1.167,i,.039,.149,a,0),n(Y,t*.997,1.024,i,.037,.039,a)):(n(Y,t,1.653,i+.329,.061,.071,.247),n(by,t*1.026,1.668,i+.329,.025,.03,.174,3),n(Y,t,1.429,i+a*.44,.021,.71,.016))}for(let e of S)n(vy,t*.872,.531,e+.574,.309,.778,.062,4),n(Y,t*.901,1.037,e,.279,.081,1.123,1,.037);for(let e=0;e<3;e++)n(yy,t*.86,.399+.17*e,p+.343,.322,.052,.438,3);for(let e of[C+.136,_-.244])r(Y,[t,e,p+.277],[t*1.217,e,p-.079],.031,1);n(Y,t*1.218,(C+_)/2,p-.078,.238,.634,.19,1,.074),n(yy,t*1.218,(C+_)/2,p+.022,.196,.556,.032,3,.016);for(let t=0;t<2;t++)r(Y,[e*(.24+t*.319),C+.013,p-.087],[e*(.56+t*.327),C+.319,p-.092],.014,1);if(!m){n(yy,t*.695,.777,v+.79,.603,.631,1.41,3,.126);for(let e of[v+.268,v+1.29])n(Y,t*.919,.775,e,.079,.573,.081)}for(let r=0;r<5;r++)n(0xffa02a,t*1.01,1.092,p+.31+(l-.62)*r/4,.048,.07,.157,7),n(0xffaf21,e*(.15+.19*r),_-.068,p+.017,.092,.066,.091,7)}r2(e,t,.706,d*.719,!0),r2(e,t,.605,d*.717,!1),i2(e,t,.565);let w=1.197;if(!m){n(yy,0,1.104,b,d*1.965,.19,y,3);for(let e of Sy)for(let t=0;t<9;t++)n(t%2?0xffe9ba:0xd4311c,e*d*.988,1.115,v+(t+.5)*y/9,.028,.075,y/9)}if(s===`dump`){n(4800568,0,1.441,b,d*1.93,.48,y,1);for(let e of Sy){n(c,e*(d-.167),2.043,b,.202,1.67,y,0,.058,0,0,-e*.095);for(let t=0;t<=7;t++)n(c,e*(d-.058),2.065,v+.096+(y-.192)*t/7,.139,1.613,.104,0,0,0,0,-e*.095);n(yy,e*(d-.068),2.867,b,.162,.14,y,3)}n(c,0,2.26,v,2.46,2.086,.164,0),n(c,0,3.26,v-.71,2.484,.134,1.69,0),n(c,0,2.065,f-.136,2.33,1.62,.16,0,0,.076);for(let e=-2;e<=2;e++)n(0xbf6a12,e*.426,2.034,f-.037,.083,1.521,.109,0,0,.076);for(let e of Sy)n(Y,e*.91,1.395,f-.067,.182,.317,.228)}if(s===`mixer`||s===`tank`){let e=s===`mixer`,t=e?1.045:1.008,o=w+t+.071,l=t=>[0,o+(e?.447*t:0),v+t*y],d=e?[[0,.45],[.21,1],[.36,1],[.52,.946],[.83,.44]]:[[.01,.76],[.061,1],[.934,1],[.991,.76]];for(let t of[.134,.724]){let i=v+y*t;n(Y,0,1.2950000000000002,i,2.196,.234,.325,1,.038);for(let n of Sy)r(yy,[n*.996,w,i],[n*.681,o+(e?.447*t:0)-.292,i],.142,3),r(Y,[n*.759,o-.482,i-.16],[n*.759,o-.482,i+.16],.156,1,16)}e&&a(2,o,v);for(let n=1;n<d.length;n++){let[i,a]=d[n-1],[o,s]=d[n];r(e?c:0xbac2c8,l(i),l(o),t*a,e?0:3,36,t*s)}for(let n of e?[.236,.321]:[.103,.304,.678,.894])r(e?1204910:yy,l(n),l(n+.021),t+.019,e?0:3,36);if(e){for(let e=0;e<5;e++){let n=[];for(let r=0;r<=32;r++){let i=.36+r*.0145,a=t*(i<.52?1-(i-.36)*.3375:.946-(i-.52)*1.633)+.02;n.push([0,.132,.264,.396,.528].map(t=>{let n=e*Math.PI*.4+i*5.34+t;return[a*Math.cos(n),l(i)[1]+a*Math.sin(n),l(i)[2]-a*Math.sin(n)*.447/y]}))}i(1401778,n)}a(0,0,0),r(yy,[0,2.38,f-.637],[0,u-.052,f-.637],.227,3,12,.619),r(by,[0,u-.052,f-.637],[0,u,f-.637],.635,3,16),r(Y,[0,u,f-.637],[0,u+.004,f-.637],.585,1,16),r(0xe1981d,[0,2.51,f-.632],[.69,1.26,f-.018],.187,0,12);for(let e of Sy)r(yy,[e*.96,w,f-.734],[e*.43,2.63,f-.96],.09)}else{for(let e of Sy)n(c,e*1.008,o,b,.047,.248,y*.87,0);for(let e of[b-1.19,b,b+1.19])r(Y,[0,u-.107,e],[0,u,e],.281,1,16);n(0xff8120,0,1.85,f-.02,.529,.389,.052)}for(let e of[-.879,-.478])r(yy,[e,w,f],[e,u-.342,f],.03);for(let e=0;e<8;e++)r(by,[-.879,w+e*.261,f],[-.478,w+e*.261,f],.023)}if(s===`fire`||s===`box`){let e=s===`fire`,t=u-w-(e?.329:0);n(e?c:0xe0ddd6,0,w+t/2,b,d*1.958,t,y,0,.063);for(let a of Sy){n(yy,a*.553,w+t/2,f,1.073,t-.146,.047,3),r(by,[a*.234,1.244,f+.067],[a*.234,w+t-.047,f+.067],.026);for(let e of[1.377,w+t-.192])n(Y,a*.972,e,f+.048,.203,.087,.044);if(e){for(let e=0;e<3;e++){let r=v+y*(e+.5)/3;n(yy,a*d,w+t/2,r,.054,t-.154,y/3-.116,3),o();for(let e=0;e<13;e++)n(by,a*(d+.03),1.341+e*.104,r,.022,.024,y/3-.146,3);o(!1)}r(by,[a*.37,u-.104,p+.191],[a*.37,u-.104,f],.052),n(1798655,a*.738,_+.038,p+.36,.519,.141,.319,5,.053)}else{let e=a*d*.987;i(0xffffff,[[[e,u-.39,b+a*1.87],[e,u-.39,b-a*1.87]],[[e,u-1.36,b+a*1.87],[e,u-1.36,b-a*1.87]]],8,4),n(c,e,1.448,b,.036,.163,y,0)}}if(e)for(let e=0;e<26;e++)r(yy,[-.37,u-.104,p+.28+e*.311],[.37,u-.104,p+.28+e*.311],.024)}if(s===`crane`||s===`flatbed`){for(let e of Sy){for(let t=0;t<6;t++)n(Y,e*.98,1.234,v+.26+t*y/6,.129,.079,.118);n(c,e*.849,_+.046,p+.456,.194,.161,.194,7,.064)}if(s===`crane`){r(Y,[0,w,v+1],[0,1.715,v+1],.884,1,20),n(c,0,2.051,v+.94,1.423,1.554,1.037,0,.083),n(c,0,2.652,b-.41,.734,.614,y-.16,0,.056,-.153);for(let e of Sy)r(yy,[e*.24,2.788,v+.147],[e*.24,u-.05,f-.57],.052,3),r(Y,[e*.24,u-.05,f-.57],[e*.24,3.12,f-.491],.065,1);n(yy,0,2.166,b+.201,.541,.419,y-.714,3,.037,-.153);for(let e of Sy){r(by,[e*.479,1.309,v+1],[e*.479,2.716,f-.859],.09),n(Y,e*.871,1.497,b,.513,.412,1.68);for(let t=0;t<7;t++)n(t%2?Y:c,e*1.139,1.496,b-.66+t*.22,.034,.36,.169)}r(Y,[0,2.231,f-.395],[0,1.62,f-.395],.021),r(c,[0,1.632,f-.395],[0,1.403,f-.395],.134,0)}else{for(let e of Sy){n(yy,e*.75,1.238,b,.533,.091,y,3);for(let t=0;t<24;t++)n(Y,e*.75,1.288,v+.128+t*y/24,.413,.018,.061);n(c,e*1.074,1.3780000000000001,b,.068,.362,y,0),r(yy,[e*.883,w,v+.101],[e*.883,2.28,v+.101],.054)}for(let e=0;e<5;e++)n(yy,0,1.429+e*.201,v+.101,1.804,.074,.073,3);r(Y,[-.469,1.47,v+.441],[.469,1.47,v+.441],.219,1,16)}}return n2(e,t,S,x,!1),x}function o2(e,t,n,r,i,a){let{grid:o,box:s,detail:c}=e,l=t.style,u=[`Volt`,`Nomad`,`Voyager`,`Kite`,`Meteor`].includes(t.name),d=[`Crest`,`Atlas`,`Ranger`,`Field`,`Aria`].includes(t.name),f=[`pickup`,`offroad`,`suv`,`van`,`minibus`].includes(l),p=[`gt`,`roadster`,`coupe`].includes(l),m=n+(u?-.085:p?-.032:f?.077:.047),h=Math.max(r+.126,m-(f?.359:p?.167:d?.249:u?.126:.174)),g=u?[.28,.35,.414]:d?[.368,.413,.341]:f?[.39,.413,.409]:p?[.298,.373,.31]:l===`hatch`?[.261,.39,.273]:[.41,.366,.26],_=e=>m+(h-m)*e,v=e=>a*(e<.3?g[0]+(g[1]-g[0])*e/.3:g[1]+(g[2]-g[1])*(e-.3)/.7),y=(e,t,n,r)=>o(e,[0,.3,1].map(e=>[-1,0,1].map(r=>[r*(v(e)+t),_(e)+t*(1-2*e),i-n])),r);if(y(d||f?by:Y,.022,.015,d||f?3:1),y(vy,0,.023,4),u&&(s(Y,0,n,i-.016,a*.91,.079,.033,1),s(0xe0f5ff,0,n+.019,i-.041,a*.89,.016,.013,5)),f&&!d){s(yy,0,r+.077,i-.058,a*1.29,.082,.092,3,.021);for(let e of Sy)s(0xffeba4,e*a*.824,n-.052,i-.051,.023,.215,.026,5)}c();let b=d?11:f?6:3;for(let e=1;e<=b;e++){let t=e/(b+1);d?s(by,(t*2-1)*Math.min(v(0),v(1)),_(.5),i-.036,.018,m-h,.027,3):s(f?yy:4277322,0,_(t),i-.033,v(t)*2,.012,.018,3)}s(by,0,u?n:_(.36),i-.054,.103,.052,.018,3,.008),c(!1),s(Y,0,r+.123,i-.039,a*(p?.719:.865),.067,.037,1)}function s2(e,t){let{grid:n,rod:r,box:i,detail:a}=e,{length:o,height:s,style:c,color:l,roofStart:u,roofEnd:d}=t,f=t.width*.5,p=-o*.5,m=o*.5,h=[`gt`,`coupe`,`roadster`].includes(c),g=c===`van`||c===`minibus`,_=c===`pickup`,v=c===`offroad`,y=s>1.6,b=v||g||[`mpv`,`wagon`,`hatch`,`suv`,`cross`].includes(c),x=g?.397:y?.384:h?.346:.321,S=[p+o*(g?.193:.203),m-o*(b?.18:.211)],C=s*(g?.525:y?.611:h?.681:.637),w=y?.285:h?.139:.193,T=p+o*u,E=p+o*d,D=T-o*(g?.111:v?.074:h?.204:.17),O=E+Math.min(m-E-.068,o*(_?.034:b?.079:c===`fastback`?.251:.15)),k=s-.061,A=f*(g||v?.91:h?.727:.802),j=f*.931;function M(e){let t=Math.max(0,(D-e)/(D-p)),n=Math.max(0,(e-O)/(m-O));return C-(h?.226:v?.062:g?.096:.135)*t**2-(h?.087:.036)*n**2}function N(e){let t=Math.max(0,(Math.abs(e)/m-.822)/.178),n=Math.exp(-((e-.09)**2)/1.03);return f*(1-(h?.128:v?.049:.087)*t**2-(h?.043:.013)*n)}let P=[p,p+.065,D,O,m-.073,m];for(let e=1;e<19;e++)P.push(p+o*e/19);for(let e of S)for(let t=0;t<=16;t++)P.push(e+(x+.065)*Math.cos(t*Math.PI/16));P.sort((e,t)=>e-t);let F=P.filter((e,t)=>!t||e-P[t-1]>1e-4),I=e=>{let t=Math.min(...S.map(t=>Math.abs(t-e)));return t>x+.065?w:x+Math.sqrt(Math.max(0,(x+.065)**2-t*t))};for(let e of Sy){n(l,F.map(t=>{let n=M(t),r=e*N(t),i=Math.min(n-.104,I(t)),a=Math.max(0,Math.min(1,(D-t)/(D-p))),o=.68-a*(h?.27:.16),s=(h?.045:.026)*Math.sin(a*Math.PI);return[[r*.922,i,t],[r*.968,i+.052,t],[r*.987,(n+i)*.5,t],[r,n-.117,t],[r*.994,n-.062,t],[r*.936,n,t],[r*(o+.085),n+.014+s*.49,t],[r*o,n+.018+s,t],[r*(o-.038),n+.019+s*.26,t],[0,n+.029,t]]}),0,0,2);for(let t of S){let r=[];for(let n=0;n<=24;n++){let i=Math.PI*n/24;r.push([x+.031,x+.05,x+(y?.098:.07)].map((n,r)=>[e*(f+(r===1?.018:-.003)),x+Math.sin(i)*n,t+Math.cos(i)*n]))}n(y?Y:l,r,+!!y,0,2)}let t=S[0]+x+.06,r=S[1]-x-.06;i(y?Y:l,e*f*.96,w+.017,(t+r)/2,.096,.094,r-t,+!!y,.031),i(yy,e*f*.998,w+.014,(t+r)/2,.036,.022,r-t,3),y&&c!==`cross`&&i(yy,e*(f+.04),w-.029,(t+r)/2,.146,.047,r-t,3,.018)}i(Y,0,w+.063,0,f*1.72,.153,o-.19,1,.071);for(let e of Sy){let t=e*m,r=M(t),a=N(t)*2;n(l,[-.96,-.86,-.72,-.52,-.32,0,.32,.52,.72,.86,.96].map(n=>{let i=n*a*.5,o=n*n;return[[i,w+.047,t-e*.024],[i,w+.111,t+e*.012],[i,r-.17,t+e*.004],[i,r-.048,t+e*.002],[i,r+.029-.028*o,t]]}),0,0,2),i(l,0,(r+w)/2,t-e*.162,a,r-w+.017,.297,0,.113),i(Y,0,w+.052,t-e*.052,a,.128,.143,1,.037),i(h?Y:by,0,w+.012,t+e*.024,a*.936,.026,.047,3)}let ee=(T+E)/2,te=c===`roadster`||c===`cross`?Y:l;n(te,Array.from({length:9},(e,t)=>{let n=t/8,r=T+n*(E-T);return[-1,-.95,-.72,0,.72,.95,1].map(e=>[A*e*(1+.032*Math.sin(n*Math.PI)),k+.038*(1-e*e)+.022*Math.sin(n*Math.PI),r])}),c===`roadster`?4:0,0,2);for(let e of Sy){let t=e<0?D:O,i=e<0?T:E,o=(n,r)=>[n*(j+(A-j)*r),C+.016+(k-C-.016)*r+(1-n*n)*(.016+.021*r),t+(i-t)*r+e*.049*(1-n*n)*(1-r)];n(xy,[0,.5,1].map(e=>Array.from({length:11},(t,n)=>o(n/5-1,e))),2);for(let t of Sy)r(te,o(t,0),o(t,1),e>0&&b?.065:.046,0);a();for(let t=0;t<(e>0?8:2);t++){let n=e>0?.16+t*.084:.064,i=o(e>0?-.84:-.87+t*.9,n),a=o(e>0?.84:-.14+t*.9,n+(e>0?0:.045));i[2]+=.021*e,a[2]+=.021*e,r(e>0?6765607:Y,i,a,e>0?.002:.011,1,5)}a(!1)}let L=h||_&&E-ee<.5||v?1:2,ne=L===1?E-.055:T+(E-T)*(b?.408:.505),re=g?T+1.06:E;for(let e of Sy){let t=t=>[e*j,C+.004,t],o=t=>[e*A,k,t],u=g?re:E-(b?.065:.142),d=g?re+.081:O-(b?.135:h?.377:.303);if(n(xy,[[t(D),t(d)],[o(T),o(u)]],2),n(te,[[t(d),t(O)],[o(u),o(E)]]),r(Y,t(d),o(u),.019,1),r(Y,o(T),o(E),.028,1),r(by,t(D),t(O),.017,3),!g&&L>1&&r(Y,t(ne+.041),o(ne),.046,1),b&&!g&&r(te,t(E-.16),o(E-.247),.051,0),g&&c===`minibus`)for(let t=0;t<3;t++){let r=re+t*(E-re)/3+.041,i=(E-re)/3-.082;n(xy,[[r,r+i].map(t=>[e*(j+.01),C+.032,t]),[r,r+i].map(t=>[e*(A+.018),k-.13,t])],2)}a();for(let t of[S[0]+x+.1,ne+.06,...L>1?[Math.min(E+.06,S[1]-x-.086)]:[]]){let n=e*N(t);r(Y,[n*.965,w+.082,t],[n*.988,(w+C)*.5,t],.008,1,5),r(Y,[n*.988,(w+C)*.5,t],[n,C-.098,t],.008,1,5),r(Y,[n,C-.098,t],[e*j,C,t],.008,1,5)}for(let t of[ne-.103,...L>1?[Math.min(E-.14,S[1]-x-.16)]:[]])i(Y,e*N(t),C-.133,t,.027,.044,.192,1,.012),i(by,e*(N(t)+.019),C-.12,t,.021,.028,.153,3,.01);i(0xff9c18,e*f,C-.13,S[0]+x+.027,.025,.032,.11,7);for(let t=0;t<8;t++){let n=t=>{let n=S[0]+t*(S[1]-S[0])/8;return[e*N(n),C-.094+.023*t/8,n]};r(l,n(t),n(t+1),.009,0)}if(a(!1),r(Y,[e*j,C+.063,D+.19],[e*(f+.106),C+.14,D+.25],.033,1),i(l,e*(f+.125),C+.155,D+.25,.213,.122,.145,0,.052),i(yy,e*(f+.125),C+.155,D+.322,.174,.086,.018,3,.009),b&&y&&!g){for(let t of[T+.14,E-.148])i(Y,e*A*.87,s,t,.061,.095,.151);r(yy,[e*A*.87,s+.035,T+.12],[e*A*.87,s+.035,E-.12],.027)}if(_&&(i(l,e*(f-.065),C+.041,(m+O)/2,.094,.15,m-O,0,.034),i(Y,e*(f-.066),C+.114,(m+O)/2,.097,.032,m-O)),h||e>0){let t=[e*f*.68,w+.059,m],n=[e*f*.68,w+.059,m+.094];r(by,t,n,.071,3,16),r(vy,n,[n[0],n[1],n[2]+.006],.055,4,16)}}if(_){i(vy,0,C+.035,(m+O)/2,f*1.82,.028,m-O,4);for(let e=-6;e<=6;e++)i(Y,e*f*.124,C+.054,(m+O)/2,.046,.024,m-O);i(l,0,C+.042,m-.051,f*1.85,.146,.102,0,.022)}if(c===`taxi`){i(Y,0,s+.016,ee,.66,.046,.249),i(0xffb62b,0,s+.107,ee,.61,.162,.2,7,.035),n(0xffffff,[[[-.212,s+.166,ee+.103],[.212,s+.166,ee+.103]],[[-.212,s+.046,ee+.103],[.212,s+.046,ee+.103]]],8,1);for(let e of Sy)for(let t=0;t<24;t++)i(Y,e*f,C-.205-t%2*.064,-.78+.065*t,.016,.065,.065)}if(c===`gt`||b&&!g){let e=c===`gt`?m-.139:E+.065,t=c===`gt`?C+.23:k+.017;for(let n of Sy)i(Y,n*.52,t-.097,e,.049,.203,.085);i(te,0,t,e,f*1.69,.056,.229,0,.023,-.095)}if(c===`gt`||c===`coupe`)for(let e of Sy)for(let t=0;t<5;t++){let n=p+.354+t*.068;i(Y,e*.444,M(n)+.038,n,.197,.024,.049,1,.011,-.17,e*.16)}let ie=M(p)-.124;o2(e,t,ie,w,p,f),r2(e,t,ie,f*.652,!0,h),r2(e,t,M(m)-.136,f*.661,!1,h),i2(e,t,M(m)-.298);let ae=M(m)-.136;for(let e of Sy){let t=e*f;i(Y,t*.654,w+.167,p-.009,h?.493:.324,y?.15:.114,.053,1,.026,0,0,-e*.096);for(let e=0;e<3;e++)i(yy,t*.654,w+.138+e*.031,p-.036,.263,.009,.014,3);(y||g)&&i(0xffe4b2,t*.683,w+.165,p-.047,.13,.064,.032,5,.015),i(Y,t*.684,w+.159,m,.345,.061,.062,1,.028),i(0xb51911,t*.684,w+.163,m+.037,.25,.027,.021,6,.01);for(let r of Sy){let i=r*m,a=M(i)-.136;n(r===1?9963794:6515831,[[[t*.79,a+.081,i+r*.022],[t*.79,a-.078,i+r*.022]],[[e*N(i),a+.053,i],[e*N(i),a-.053,i]],[[e*N(i-r*.33),a+.038,i-r*.33],[e*N(i-r*.33),a-.029,i-r*.33]]],r===1?0:3)}if(h){let e=S[1]-x-.14;n(Y,[[[t,w+.077,e],[t,w+.114,e-.414]],[[t,C-.208,e+.063],[t,C-.267,e-.033]]],1)}(g||_||c===`hatch`)&&(i(7542041,t*.801,ae-.124,m+.015,.121,.385,.065,0,.032),i(0xff3822,t*.801,ae-.129,m+.052,.052,.284,.015,6)),y&&i(Y,t*.61,w+.064,m+.019,.25,.123,.119,1,.039)}if((c===`fastback`||c===`gt`||c===`cross`)&&(i(Y,0,ae,m+.019,f*1.31,.101,.041),i(0xff1708,0,ae+.029,m+.043,f*1.38,.026,.019,6)),h){i(Y,0,w+.071,m+.02,1.238,.156,.175,1,.045);for(let e=-3;e<=3;e++)i(3487298,e*.159,w+.024,m+.066,.023,.141,.181)}return v&&(r(vy,[0,C-.062,m+.035],[0,C-.062,m+.296],x,4,32),r(yy,[0,C-.062,m+.292],[0,C-.062,m+.318],x*.63,3,24),r(Y,[0,C-.062,m+.315],[0,C-.062,m+.331],x*.38,1,20)),i(0xff1111,0,k-.032,E+.052,.381,.028,.018,6),n2(e,t,S,x,h),x}function c2(){return E1(2048,1152,e=>{e.textAlign=`center`,e.textBaseline=`middle`;for(let[t,[n,r,i]]of[[`WF  27-81`,`#efecde`,`#182133`],[`TAXI`,`#fcbe15`,`#121210`],[`32   CENTRAL`,`#0e1415`,`#ffb733`],[`EXPRESS`,`#13161e`,`#e7efff`],[`FANG   //   LOGISTICS`,`#15387a`,`#fefefe`],...od.map(({index:e,name:t})=>[t.slice(0,2).toUpperCase()+` • `+(1037+e*293),e%4==2?`#f3c53f`:`#efecde`,`#182133`])].entries()){if(e.save(),e.translate(t%4*512,Math.floor(t/4)*128),e.fillStyle=r,e.fillRect(0,0,512,128),e.fillStyle=i,e.font=`900 98px Arial`,e.fillText(n,256,68,458),t>=5){e.fillStyle=`#123772`,e.fillRect(0,0,24,128),e.fillStyle=`#545252`;for(let t of[42,486])e.fillRect(t,12,9,9)}e.restore()}})}function l2(e,t,n,r){let i=new it({map:e,vertexColors:!0,side:2,clearcoat:.94,clearcoatRoughness:.077});return i.onBeforeCompile=e=>{e.uniforms.dynamic={value:n},e.uniforms.localMap={value:t.texture},e.uniforms.localMix=t.weight,e.uniforms.cabin={value:new ae(r.width*.5,r.height,r.length*.5,+!!r.heavy)},e.vertexShader=`
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      attribute float surfaceKind;
      attribute vec3 axle;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      vec3 animatePart(vec3 v,float point){
        if(axle.x<.5)return v;
        vec2 center=axle.yz*point;
        bool drum=axle.x>1.5;
        float angle=drum?dynamic.y:-dynamic.x;
        mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
        if(drum){
          vec3 dir=normalize(vec3(0.,.0708,1.));
          vec3 q=v-vec3(0.,center);
          return vec3(0.,center)+q*cos(angle)+cross(dir,q)*sin(angle)+dir*dot(dir,q)*(1.-cos(angle));
        }
        return vec3(v.x,center+spin*(v.yz-center));
      }
    `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      #include <beginnormal_vertex>
      objectNormal=animatePart(objectNormal,0.);
    `).replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      kind=surfaceKind;
      panelCurve=normalMatrix*vec3(position.x*.12,(position.y/cabin.y-.51)*.16,position.z*.044);
      cabinRay=position-(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
      transformed=animatePart(transformed,1.);
    `),e.fragmentShader=`
      varying float kind;
      varying vec3 cabinRay;
      varying vec3 panelCurve;
      uniform vec4 cabin;
      uniform vec4 dynamic;
      uniform samplerCube localMap;
      uniform float localMix;
    `+e.fragmentShader.replace(`#include <map_fragment>`,`
      if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
      bool coated=kind<.5, pane=abs(kind-2.)<.5, alloy=abs(kind-3.)<.5;
      if(kind>7.5)diffuseColor*=texture2D(map,vMapUv);
    `).replace(`#include <roughnessmap_fragment>`,`
      float roughnessFactor=coated?.204:pane?.058:alloy?.25:kind<1.5?.52:.79;
    `).replace(`#include <metalnessmap_fragment>`,`
      float metalnessFactor=coated?.46:pane?.67:alloy?.81:.074;
    `).replace(`#include <lights_physical_fragment>`,`
      #include <lights_physical_fragment>
      if(!coated&&!pane)material.clearcoat=.0;
    `).replace(`#include <opaque_fragment>`,`
      if(pane||coated){
        vec3 eye=normalize(vViewPosition);
        // A slight crown on stamped panels keeps a long highlight from
        // snapping across an entire flat door when the car passes.
        vec3 polish=coated?normalize(normal+panelCurve):normal;
        vec3 ray=inverseTransformDirection(reflect(-eye,polish),viewMatrix);
        float edge=pow(1.-min(1.,abs(dot(eye,normal))),3.);
        vec3 env=min(textureLod(localMap,ray,pane?.26:.65).rgb,vec3(4.));
        float reflectance=pane?.37+.52*edge:.125+.68*edge;
        outgoingLight=mix(outgoingLight,env*vec3(.88,.94,1.),reflectance*localMix);
        if(pane){
          float laminate=smoothstep(.04,.35,abs(dot(normal,eye)));
          outgoingLight*=mix(vec3(.83,.89,.98),vec3(.51,.68,.76),laminate);
          // The glass charts cover a single atlas cell. Black ceramic edging,
          // a sun strip and a recessed parcel shelf follow each pane.
          vec2 paneUV=vec2(vMapUv.x*4.,(1.-vMapUv.y)*9.);
          vec2 border=min(paneUV,1.-paneUV);
          float frame=smoothstep(.008,.04,min(border.x*1.82,border.y));
          float skyBand=smoothstep(.72,1.,paneUV.y);
          vec3 rayIn=normalize(cabinRay);
          vec3 seat=panel+rayIn*mix(.46,.84,cabin.w);
          float h=seat.y/cabin.y;
          float dx=abs(abs(seat.x)/cabin.x-.48);
          vec2 pad=vec2(dx,abs(h-.756)*1.66)-vec2(.096,.042);
          float head=length(max(pad,0.))-.052;
          float back=max(dx-.235+.28*max(0.,h-.54),h-.695);
          float posts=max(abs(dx-.067)-.01,h-.748);
          float seatMask=1.-smoothstep(-.012,.014,min(head,min(back,posts)));
          float cab=1.-smoothstep(.22,.68,abs(rayIn.y));
          float inside=smoothstep(.55,.74,h)*(1.-seatMask)*cab;
          float shelf=1.-smoothstep(.04,.23,paneUV.y);
          vec3 interior=vec3(.008,.012,.016)+vec3(.042,.056,.061)*inside;
          interior*=1.-.68*shelf;
          vec3 tinted=outgoingLight*(.51+.32*edge)+interior;
          tinted*=mix(vec3(1.),vec3(.46,.63,.72),skyBand);
          outgoingLight=mix(vec3(.009,.012,.015)+outgoingLight*.26,tinted,frame);
        }
      }
      if(kind>4.5&&kind<7.5)outgoingLight+=diffuseColor.rgb*dynamic.z*(kind<5.5?5.:kind<6.5?dynamic.w:1.02);
      outgoingLight*=.22+.78*dynamic.z;
      #include <opaque_fragment>
    `)},i}function u2(e,t,n,r){let i=c2(),a=t.traffic.map((t,a)=>{let o=function(e){let t=t2(e),n=e.heavy?a2(t,e):s2(t,e),r=t.geometry();return r.setAttribute(`skin`,r.attributes.position),r.userData.radius=n,r}(t.spec),s=new ae,c=l2(i,r,s,t.spec),l=T_({paint:c},n.wearplate),u=new B(o,c);a||(u.userData.launchDraw=!0),u.name=t.name,u.receiveShadow=!0;let d=new B(new dt(t.spec.width*1.62,t.spec.length*1.37),new fe({map:n.shadow,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.054;let f=new A;return f.add(u,d),e.add(f),{root:f,car:u,shadow:d,state:s,finish:l,c:t}}),{track:o,player:s}=t;function c(e,t){e.position.copy(o.point(t.s,t.x)),e.quaternion.copy(o.at(t.s).q).slerp(o.at(t.s+1).q,t.s-Math.floor(t.s)),e.rotateY(-t.yaw)}return{draw:function(e,n){for(let{root:r,car:i,shadow:l,state:u,finish:d,c:f}of a){let a=t.gap(s,f),p=Math.abs(a),m=n?a:-a,h=f.alpha*Math.min(1,(215-p)/38,f.dead?f.dead*2:1);if(r.visible=h>0,!r.visible)continue;c(r,f);let g=m<11+f.halfLength?Tu(m,s.x-f.x,f.halfWidth,f.halfLength):0;i.material.opacity=h*(1-.855*g),i.castShadow=p<52&&h>.65,i.rotation.z=f.roll,l.material.opacity=h*.78;let _=i.geometry,v=p>(_.drawRange.start?53:61);_.setDrawRange(v?_.userData.near:0,v?_.userData.distant:_.userData.near),u.set(f.spin/_.userData.radius,f.spin*.041,+!f.dead,f.braking?6.4:1.49),f.hp===f.maxHP&&i.userData.damaged&&d.reset(),i.userData.damaged=f.hp<f.maxHP,d.tick({v:Math.abs(f.v),dead:f.dead},e,o.at(f.s).dirt,o.id===2)}},hit:function(e){let{c:n}=e,{root:r,finish:i}=a[n.id-t.cars.length];a[n.id-t.cars.length].car.userData.damaged=!0,c(r,n);let o=e.impact?r.worldToLocal(e.impact.clone()):new L(e.part===`left`?-n.halfWidth:e.part===`right`?n.halfWidth:0,.72,e.part===`front`?-n.halfLength:e.part===`rear`?n.halfLength:0);i.hit(o,e.kind,e.amount)},fleet:a}}function d2(e,t,n=[]){let r=t*_f[e.kit].width,i=_f[e.kit].axle,a=Math.cos(e.yaw),o=Math.sin(e.yaw);return n[0]=e.s-i*a-r*o,n[1]=e.x+r*a-i*o,n}function f2(e,t=4096){let n=Math.min(t,e.length*(e.length*2<=t?2:1)),r=n/e.length,i=new Uint8Array(336*n*4),a=new le(i,336,n);a.name=`circuit-wheel-traces`,a.wrapT=se,a.magFilter=a.minFilter=O,a.needsUpdate=!0;let o=[],s=new Map;function c(e,t,r,a){let o=(e%n+n)%n,c=168+t*14-.5,l=.127+.058*a,u=Math.max(0,Math.floor(c-5)),d=Math.min(336,Math.ceil(c+6));if(u>=d)return;let f=!1;for(let e=u;e<d;e++){let t=4*(o*336+e),n=(e-c)/14,s=Math.abs(n),u=1-z.smoothstep(s,l*.48,l+.039),d=r?Math.round(u*(165+90*a)):0,p=r?Math.round(230*(1-z.smoothstep(Math.abs(s-l-.038),.005,.085))):0,m=Math.round(255*u*a);(d>i[t]||p>i[t+1]||m>i[t+2])&&(d>i[t]&&(i[t+3]=Math.round(127.5+Math.max(-1,Math.min(1,n/.22))*127.5)),i[t]=Math.max(i[t],d),i[t+1]=Math.max(i[t+1],p),i[t+2]=Math.max(i[t+2],m),f=!0)}if(!f)return;let p=s.get(o);p?(p.first=Math.min(u,p.first),p.end=Math.max(d,p.end)):s.set(o,{first:u,end:d})}return{map:a,update:function(t){s.clear();for(let n of t.cars){let t=e.at(n.s),i=Math.max(z.smoothstep(n.scrub,.11,.82),n.braking?.21:0),a=t.dirt||e.id===3,s=!(n.flight||n.dead||n.ghost||t.gap)&&Math.abs(n.v)>1;for(let t=-1;t<=1;t+=2){let l=n.id*2+ +(t===1);if(!s){o[l]=null;continue}let u=o[l];if(!u){o[l]=d2(n,t);continue}let d=u[0],f=u[1],[p,m]=d2(n,t,u);if(!a&&!i)continue;let h=p-d;if(!(h-=Math.round(h/e.length)*e.length)||Math.abs(h)>6||Math.abs(m-f)>2.4)continue;let g=(p-h)*r,_=Math.sign(h);for(let e=Math.floor(g*_+.5);e+.5<=p*r*_;e++){let t=((e+.5)*_-g)/(h*r);c(_===1?e:-1-e,f+t*(m-f),a,i)}}}if(s.size){for(let[e,{first:t,end:n}]of s)a.addUpdateRange(4*(e*336+t),4*(n-t));a.needsUpdate=!0}}}}function p2(e,t){if(t.id!==2&&t.id!==3)return null;let n=t.id===3,r=2048,i=new F;i.setAttribute(`position`,new b([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),i.setIndex([0,1,2,2,1,3]);function a(e){let t=new h(new Float32Array(r*4),4).setUsage(o);return i.setAttribute(e,t),t}let c=a(`startPoint`),l=a(`ejection`),u={value:0},d=new s({uniforms:{seconds:u},defines:{POWDER:+!!n},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
   attribute vec4 startPoint,ejection;
   uniform float seconds;
   varying vec2 spot; varying float opacity;varying vec3 colour;
   void main(){
    float age=seconds-startPoint.w;
    float seed=abs(ejection.w);
    float lifetime=mix(.24,.55,seed);
    if(age<0.||age>=lifetime){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float drag=2.7-1.4*seed;
    float t=(1.-exp(-drag*age))/drag;
    vec3 head=startPoint.xyz+ejection.xyz*t;
    head.y-=(age-t)*9.81/drag;
    vec3 velocity=ejection.xyz*(1.-drag*t);
    velocity.y-=9.81*t;
    vec4 eye=viewMatrix*vec4(head,1.);
    float z=max(1.,-eye.z);
    vec3 v=mat3(viewMatrix)*velocity;
    vec2 ds=v.xy+v.z*eye.xy/z;
    float speed=length(ds);
    vec2 dir=speed<.001?vec2(1.,0.):ds/speed;
    float size=mix(.006,.024,seed);
    #if POWDER
      size*=1.88;
    #endif
    float width=max(size,.0014*z);
    float lengthM=width+min(.087,speed*.0042);
    eye.xy+=position.x*width*vec2(-dir.y,dir.x)+position.y*lengthM*dir;
    gl_Position=projectionMatrix*eye;
    spot=position.xy*2.;
    float fade=smoothstep(1.45,3.6,z)*(1.-smoothstep(22.,54.,z));
    opacity=fade*min(1.,size/width)*(1.-smoothstep(.36,1.,age/lifetime));
    #if POWDER
     colour=vec3(.81,.91,1.)*(.82+.73*seed);
     opacity*=.84;
    #else
     colour=vec3(.59,.76,.93)*(.65+1.61*seed*seed);
     opacity*=.53;
    #endif
    if(ejection.w<0.)colour+=vec3(1.86,.067,.009)*(1.-smoothstep(0.,.18,age));
   }`,fragmentShader:`
   varying vec2 spot;varying float opacity;varying vec3 colour;
   void main(){
     float edge=1.-smoothstep(.02,1.,dot(spot,spot));
     gl_FragColor=vec4(colour,edge*opacity);
     #include <colorspace_fragment>
   }`}),f=new B(i,d);f.userData.skipProbe=!0,f.name=`wheel-spray`,f.visible=!1,f.renderOrder=3,f.frustumCulled=!1,e.add(f);let p=new Float32Array(8),m=[],g=new L,_=0,v=0,y=0,x=0,S=31741;function C(){return(S=Math.imul(S,1664525)+0x3c6ef35f>>>0)/4294967296}return{emit:function(e,i,a){if(i<=0||a<.07||e.dead||e.flight||e.v<9)return;let o=t.at(e.s),s=(e.id?194:585)*(n?.87:1)*a;p[e.id]+=Math.min(.05,i)*s;let d=Math.floor(p[e.id]);if(d){p[e.id]-=d;for(let n of[-1,1]){let[s,f]=d2(e,n,m),p=t.point(s,f,.105);for(let t=0;t<d;t++){let s=.001+C()*.998,f=Math.min(.05,i)*(t+C())/d,m=n*(C()-.32)*.265,h=-e.v*f,y=(.88+C()*3.31)*(.52+.64*a);g.copy(o.f).multiplyScalar(e.v*(.21+.46*C())).addScaledVector(o.u,y).addScaledVector(o.r,n*(.7+3.9*C())+(e.side||0)*.21),c.setXYZW(_,p.x+h*o.f.x+m*o.r.x,p.y+h*o.f.y+m*o.r.y,p.z+h*o.f.z+m*o.r.z,u.value+i-f),l.setXYZW(_,g.x,g.y,g.z,e.braking?-s:s),_=(_+1)%r,v=Math.min(r,v+1),x++}}y=u.value+i+.56}},draw:function(e){if(u.value+=e,f.visible=u.value<y,f.visible||(v=_=x=0),i.instanceCount=v,x){for(let e of[c,l]){let t=Math.min(r,x),n=(_+r-t)%r,i=Math.min(t,r-n);e.addUpdateRange(n*4,i*4),i<t&&e.addUpdateRange(0,(t-i)*4),e.needsUpdate=!0}x=0}}}}function m2(e,t,n,r=!1){let i=r?p2(e,t):null,a=new R,c={value:0},l=new F,u=new dt(1,1);l.setIndex(u.index),l.setAttribute(`position`,u.attributes.position),l.setAttribute(`uv`,u.attributes.uv);function d(e,t){let n=new h(new Float32Array(340*t),t).setUsage(o);return l.setAttribute(e,n),n}let f=d(`birth`,4),p=d(`drift`,4),m=d(`props`,3),g=d(`plume`,3),_=[f,p,m,g],v=new s({uniforms:{vapour:{value:n},seconds:c},transparent:!0,depthWrite:!1,vertexShader:`
 attribute vec4 birth,drift;
 attribute vec3 props,plume;
 uniform float seconds;
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 void main(){
 float age=seconds-birth.w;
 if(age>=drift.w||age<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float t=age/drift.w;
 // Integrate exponential drag and buoyancy directly from birth. No
 // dependence on frame rate, including the first frame after a hitch.
 vec3 point=birth.xyz+drift.xyz*((1.-exp(-1.62*age))/1.62);
 point.y+=.8*t*age;
 vec4 p=modelViewMatrix*vec4(point,1.);
 fade=smoothstep(2.15,5.36,-p.z);
 if(fade<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float radius=props.x*(.22+sqrt(t)*1.67);
 p.xy+=position.xy*vec2(radius,radius*.76);
 local=uv*2.-1.;
 params=vec4(radius,props.y*pow(1.-t,1.59),props.z,t);
 tint=plume;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 uniform sampler2D vapour;
 void main(){
 // Hold the field in the expanding parcel. Feather its whole perimeter,
 // independent of the noise, so a dense eddy cannot reveal a quad edge.
 float r2=dot(local,local);
 if(r2>=1.)discard;
 vec2 q=local*.43+vec2(params.z,-params.w*.21);
 float flow=texture2D(vapour,q).r;
 float billow=texture2D(vapour,q*2.7+flow*.14).r;
 float n=clamp(1.8*flow+.78*billow-.75,0.,1.);
 float edge=1.-smoothstep(.045,1.,r2);
 float opacity=fade*params.y*edge*edge*(.13+1.31*n);
 // A thin illuminated perimeter and denser shadowed interior.
 gl_FragColor=vec4(tint*(.89-.29*n+.26*billow+.18*local.y),opacity);
 #include <colorspace_fragment>
 }`}),y=new B(l,v);y.name=`wake`,y.userData.launchDraw=!0,y.frustumCulled=!1,l.instanceCount=0,y.renderOrder=2,e.add(y);let b=new Float32Array(8),x=0,S=0,C=0;function w(e,t,n,r,i,o){S>=340||o<=0||r<=0||(a.set(i),f.setXYZW(x,e.x,e.y,e.z,c.value),p.setXYZW(x,t.x,t.y,t.z,o),g.setXYZ(x,a.r,a.g,a.b),m.setXYZ(x,n,r,Math.random()*30),C=Math.max(C,c.value+o),x=(x+1)%340,S++)}return{tyres:function(e,n){let r=t.at(e.s),a=r.dirt||e.off,o=t.id===2,s=a?Math.min(1,e.v/41):o?Math.min(1,e.v/57):e.scrub;if(!(e.dead||s<.089||e.v<7))for(i&&i.emit(e,n,Math.min(1,s+.22*(e.scrub||0))),b[e.id]+=n*(e.id?16:52)*Math.sqrt(s);b[e.id]>=1;){b[e.id]--;for(let n of[-1,1]){let[c,l]=d2(e,n);w(t.point(c,l,.119),r.f.clone().multiplyScalar(e.v*(e.id?.21:.51)).addScaledVector(r.r,n*(1.42+Math.random()*2)+e.side*.34).addScaledVector(r.u,.86+Math.random()*1.6),(o?1.28:a?2.03:1.47)+Math.random()*.81,s*(o?e.id?i?.147:.175:.085:a?t.id===3?i?.225:.29:e.id?.29:.19:.39),a?[0xba875e,9926494,9081237,0xe1f5ff,8877656,0xead2a0][t.id]:o?0xadc2d4:0xd2d7e1,o?.45:e.id?.94:.63)}}},puff:w,draw:function(e){if(i?.draw(e),c.value+=e,y.visible=c.value<C,!y.visible){x=S=l.instanceCount=0;return}if(!S)return;l.instanceCount=Math.min(340,l.instanceCount+S);let t=(x+340-S)%340,n=Math.min(S,340-t);for(let e of _){let r=e.itemSize;e.clearUpdateRanges(),e.addUpdateRange(t*r,n*r),n<S&&e.addUpdateRange(0,(S-n)*r),e.needsUpdate=!0}S=0}}}var h2=class e extends B{constructor(n,r={}){super(n),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let o=this,c=r.color===void 0?new R(8355711):new R(r.color),l=r.textureWidth||512,u=r.textureHeight||512,d=r.clipBias||0,f=r.shader||e.ReflectorShader,p=r.multisample===void 0?4:r.multisample,m=new a,h=new L,g=new L,_=new L,v=new nt,y=new L(0,0,-1),b=new ae,x=new L,S=new L,C=new ae,w=new nt,T=new t(l,u,{samples:p,type:gt}),E=new s({name:f.name===void 0?`unspecified`:f.name,uniforms:i.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=c,E.uniforms.textureMatrix.value=w,this.material=E,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(g.setFromMatrixPosition(o.matrixWorld),_.setFromMatrixPosition(n.matrixWorld),v.extractRotation(o.matrixWorld),h.set(0,0,1),h.applyMatrix4(v),x.subVectors(g,_),x.dot(h)>0&&this.forceUpdate===!1)return;x.reflect(h).negate(),x.add(g),v.extractRotation(n.matrixWorld),y.set(0,0,-1),y.applyMatrix4(v),y.add(_),S.subVectors(g,y),S.reflect(h).negate(),S.add(g),r.position.copy(x),r.up.set(0,1,0),r.up.applyMatrix4(v),r.up.reflect(h),r.lookAt(S),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(r.projectionMatrix),w.multiply(r.matrixWorldInverse),w.multiply(o.matrixWorld),m.setFromNormalAndCoplanarPoint(h,g),m.applyMatrix4(r.matrixWorldInverse),b.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let i=r.projectionMatrix;r.isOrthographicCamera?(C.x=(Math.sign(b.x)+i.elements[8])/i.elements[0],C.y=(Math.sign(b.y)+i.elements[9])/i.elements[5],C.z=-n.far,C.w=1):(C.x=(Math.sign(b.x)+i.elements[8])/i.elements[0],C.y=(Math.sign(b.y)+i.elements[9])/i.elements[5],C.z=-1,C.w=(1+i.elements[10])/i.elements[14]),b.multiplyScalar(2/b.dot(C)),i.elements[2]=b.x,i.elements[6]=b.y,r.isOrthographicCamera?(i.elements[10]=b.z-d,i.elements[14]=b.w-1):(i.elements[10]=b.z+1-d,i.elements[14]=b.w),o.visible=!1;let a=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(T),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l),o.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),o.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};h2.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function g2(e){let t=new Map,n=-1;for(let r of e.turns)if(!(r.s<140||r.s>e.length-72)){for(let i of[100,50]){let a=r.s-i;if(a<96||a<=n+16||t.has(a))continue;let o=e.at(a);o.works||o.loop||o.deck||o.gap||o.ramp||o.landing||o.cave||Math.abs(o.k)>.0065&&o.k*r.dir<0||t.set(a,{side:-r.dir,distance:i})}n=r.s}return t}var _2=(e,t,n,r)=>[(e+4)/1024,1-(t+r-4)/768,(e+n-4)/1024,1-(t+4)/768],v2=[0,128,256].map(e=>_2(0,e,1024,128)),y2=_2(0,384,640,320),b2={100:_2(640,384,384,192),50:_2(640,576,384,192)};function x2(e,t,n,r){return e(1024,768,e=>{e.textAlign=`center`,e.textBaseline=`middle`;let i=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)},a=`#fff6e0`,o=`#121820`;for(let[s,c]of[`WRECKFANG`,`OVERDRIVE`,t].entries()){e.save(),e.translate(0,s*128);let t=s===1?o:a;i(s===1?`#ff7029`:s===2?r:o,0,0,1024,128);for(let r of[0,832])for(let a=0;a<5;a++)e.save(),e.translate(r+a*35,0),e.transform(1,0,-.39,1,26,0),i(s===2?n:t,0,0,23,128),e.restore();e.fillStyle=t,e.font=`italic 100px Anton, Impact, sans-serif`,e.fillText(c,512,69,610),e.restore()}i(`#aeb0a6`,0,384,640,384),i(o,10,394,620,300);for(let t=0;t<3;t++){e.fillStyle=`#ffb126`,e.beginPath();for(let[n,r]of[[0,0],[84,0],[192,134],[84,268],[0,268],[108,134]])e.lineTo(24+t*200+n,410+r);e.closePath(),e.fill()}for(let[t,n]of[100,50].entries()){let r=384+t*192;e.save(),e.translate(640,r),i(`#aba99f`,0,0,384,192),i(`#111318`,6,6,372,180),i(a,14,14,356,164);let s=t?`#ff4514`:`#ffb005`;for(let e of[14,328]){i(s,e,14,42,164);for(let n=0;n<=t;n++)i(o,e,79+35*n-t*16,42,28)}e.fillStyle=`#0b1016`,e.font=`150px Anton, Impact, sans-serif`,e.fillText(String(n),192,102,246),e.restore()}})}var S2=[[0xe55620,7350293,0xc6b49c,1.02,.48,9],[0xffb02d,3687507,8094860,-.38,.19,10],[4435654,1523789,9740189,.18,.31,8],[3443139,1848649,0xe2eff9,1.1,.26,9],[0xe1aa3a,1656890,9542271,.45,.6,8],[2209204,0xf4359,0xe9e5d3,1.52,.84,7]];function C2(e,t){let n=e<t/2?e:e-t;return Math.abs(n)<=84&&n%12==0?7+n/12:-1}function w2(e){let t=Math.imul(e^0x9e3779b9,0x7feb352d);return(((t=Math.imul(t^t>>>15,0x846ca68b))^t>>>16)>>>0)/4294967296}var T2=[[76,10,250,440],[275,2,469,435],[488,7,670,441],[689,28,874,440],[890,4,1070,440],[1091,20,1270,440],[1287,3,1489,440],[1508,16,1669,439],[83,467,247,889],[273,436,453,889],[484,470,656,889],[684,461,850,889],[889,477,1062,889],[1103,449,1267,889],[1300,466,1468,889],[1492,443,1681,889]];function E2(e,t){let r=[],i=[],a=[],o=new ot;return{add:function(e,t,n,s){let c=Math.floor(w2(t+21)*16),[l,u,d,f]=T2[c],p=(1.58+.3*w2(t+35))*(c===1||c===9||c===15?1.08:1),m=p*(d-l)/(f-u)*(.93+.13*w2(t-13));r.push(e.x,e.y,e.z,p),a.push((w2(t+36)<.5?-1:1)*(.01+.98*w2(t+39)),s*(1.09-.041*n)*(.83+.47*w2(t-37)),1.23+w2(t-53)*2.1,m),i.push(l/1756,1-f/896,d/1756,1-u/896),o.expandByPoint(e)},finish:function(){if(!r.length||!t)return;let s=new F;s.setAttribute(`position`,new b([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,2,1,3]);for(let[e,t]of[[`place`,r],[`chart`,i],[`variation`,a]])s.setAttribute(e,new h(new Float32Array(t),4));s.instanceCount=r.length/4,o.expandByVector(new L(.61,2.18,.61)),s.boundingBox=o,s.boundingSphere=o.getBoundingSphere(new n);let c=new B(s,t);c.name=`spectators`,c.userData.movingScenery=!0,c.renderOrder=2,e.add(c)}}}function e4(e,t,n,{p:r,quad:i,slab:a,plain:o,pitWall:s,light:c,crowd:l,compact:u}){let[d,f,p,m,h,g]=S2[n],_=3686730,v=8884889,y=8947586,b=[-10,0,-10,1],x=(t,n,i)=>r(e+t,-n,i),S=(t,n,r,i,o,s,c)=>a(e+t,-n,r,i,o,s,c);function C(e,t,n,r,a,s=-6,c=6,l=o,u=b){i(l,x(s,e,t),x(c,e,t),x(c,n,r),x(s,n,r),u,a)}function w(e,t,n,r,a,s,c){let l=x(e,t,n),u=x(e,r,a),d=new L().subVectors(u,l).normalize(),f=new L().subVectors(x(e+.23,t,n),l).normalize(),p=new L().crossVectors(d,f).normalize();for(let e of[p,f]){let t=e.multiplyScalar(s*.5);i(o,l.clone().sub(t),u.clone().sub(t),u.clone().add(t),l.clone().add(t),b,c)}}let T=12.14,E=2.25,D=.884,O=.456,k=T+g*D,A=E+O*(g-1);C(11.56,-2.3,11.56,2.12,y,-6,6,o,[0,0,4,1]),C(11.5,2.11,T,E,v);let j=t%4*.25,M=1-Math.floor(t/4)*.125;C(11.49,.91,11.49,2.08,0xffffff,-5.97,5.97,s,[j+.002,M-.121,j+.248,M-.004]),S(0,11.47,2.07,.12,.098,12,f);for(let e=0;e<g;e++){let r=T+e*D,i=E+e*O;C(r,i,r+D,i,7895671,-6,6,o,[0,0,5,.31]),C(r+D,i,r+D,i+O,4739161),C(r+D*.5,i,r+D*.5,i+O*.5,0x99988c,4.53,5.91),C(r+D*.5,i+O*.5,r+D,i+O*.5,0xaaa99a,4.53,5.91),C(r+D*.5,i+O*.5+.012,r+D*.5+.086,i+O*.5+.012,d,4.53,5.91);let a=(t+e)%6==0?d:f;C(r+D-.23,i+.23,r+D-.06,i+.65,a,-5.63,4.29),C(r+D-.55,i+.23,r+D-.23,i+.23,a,-5.63,4.29);let s=u?12:15;for(let a=0;a<s;a++){let o=n*50027+t*7291+e*181+a*313,c=-5.58+(a+.5)*9.82/s;if(e>g-3&&t%4==2&&Math.abs(c)<1.39||w2(o)<.081+.19*w2(501*t+e*347))continue;let u=x(c+(w2(o+82)-.5)*.08,r+.28+.18*w2(o+3),i+.014);l.add(u,o,e,.87+.21*w2(t+n))}}for(let e of[4.45,5.92]){w(e,T,3.09,k,A+1.34,.063,v);for(let t=0;t<g;t+=3)S(e,T+t*D,E+t*O,.066,.89,.068,v)}for(let e=0;e<6;e++)S(-5.94+e*2,11.74,2.1,.088,1.28,.077,_);for(let e of[2.63,3.36])S(0,11.74,e,.071,.063,12,v);let N=A+3.48,P=10.89,F=N+m,I=k+1.21;C(I,-1.6,I,A+1.27,f),C(I,A+1.27+h*1.84,I,N,_),C(k,A+.454,I,A+.454,y);for(let e of[-5.91,0,5.91]){S(e,I-.25,A+.28,.23,3.25,.19,_);let t=k-.43;if(S(e,t,A+.18,.177,3.57,.192,v),w(e,P,F-.14,I,N-.14,.21,_),w(e,P,F-.26,t,N-1.23,.124,v),w(e,t,N-1.23,I,N-.27,.147,_),!u)for(let n=0;n<6;n++){let r=n/6,i=(n+1)/6;w(e,P+(t-P)*r,(e=>F-.27-(.96+m)*e)(r),P+(t-P)*i,F-.19-m*i*(t-P)/(I-P),.067,v)}}C(P,F,I,N,p),C(P,F-.38,P,F+.034,d),C(10.867,F-.36,10.867,F-.258,f);for(let e=0;e<=4;e++)S(0,P+(I-P)*e/4,F-.15-m*e/4,.115,.137,12,_);for(let e of[-3,3]){let t=F-m*.154-.31;S(e,12.350000000000001,t,.46,.16,3.57,_),C(12.18,t-.019,12.55,t-.019,0xfff3ce,e-1.64,e+1.64,c)}if(!t||t===14){let e=t?5.99:-5.99;for(let t=0;t<g;t++){let n=T+D*t,r=E+O*t;i(o,x(e,n,-2.2),x(e,n+D,-2.2),x(e,n+D,r+.15),x(e,n,r+.15),[0,0,1,2],y)}}}var t4=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/race-fans-BSXsRH6K.webp`;function n4(e,t,n,r,i,a){let{sin:o,cos:s,PI:c}=Math,l=(r,i,a)=>e.roadside(t+r,n*Math.max(11.86,i),a),u=(i(13)-.5)*3.21,d=(i(64)-.5)*.34,f=2.97+r*(5.91+4.97*i(610)),p=18+5.8*i(444),m=4+Math.floor(2*i(279)),h=p/m;function g(e,t,n,r,i,o=.19){let s=(e.distanceTo(t)+n.distanceTo(r))*.5*o,c=(e.distanceTo(r)+n.distanceTo(t))*.5*o;a(e,t,n,r,[0,0,s,0,s,c,0,c],new R().setScalar(i))}function _(e,t,n){for(let r=0;r<e.length;r++){let i=(r+1)%e.length;g(e[r],e[i],t[i],t[r],n*(e.length===12?[.59,.86,1,.66,.39,.87,1.12,.8,.59,.61,.58,.62][r]:.94))}}function v(e,t,n){let r=e.reduce((e,t)=>e.add(t),new L).multiplyScalar(1/e.length);r.y+=t;for(let t=0;t<e.length;t+=2)g(r,e[t],e[t+1],e[(t+2)%e.length],n)}function y(e,t,n,r,a){let o=4+Math.floor(4*i(r+8)),s=n.clone().sub(e);s.y=0,s.normalize();let c=new L(-s.z,0,s.x);for(let l=0;l<o;l++){let u=(l+.32+.34*i(r+12+l))/o,d=u<.5?e.clone().lerp(t,2*u):t.clone().lerp(n,2*u-1),f=.053+.137*i(r+24+l),p=Math.min(a*.48,.32+f*(3.1+9.7*i(r+33+l))),m=(e,t)=>[s,c,s,c].map((n,r)=>{let i=d.clone().addScaledVector(n,(r>1?-1:1)*t*f);return i.y+=e,i}),h=m(.18,1),v=m(-p,.095);_(h,v,1.23),g(...h.reverse(),.85),g(...v,1.14)}}let b=Array.from({length:m+1},(e,t)=>(t-m*.5+(t&&t<m?(i(217+t)-.5)*.51:0))*h);for(let e=0;e<m;e++){let n=e*137+440,r=(b[e]+b[e+1])*.5,a=(b[e+1]-b[e])*.5,p=4.1+2.3*i(n),h=13.63+2.62*i(n+3)+.81*o(r*.42+t),g=f*(.41+.86*i(n+4))*(1-.024*Math.abs(r)),x=(i(n+43)-.5)*.66,S=.19+.28*i(n+82),C=(i(n+41)-.5)*1.93,w=[[-1,.49],[-.94,.14],[-.76,-.045],[-.52,.021],[-.34,-.09],[-.18,S],[.006,-.084],[.33,.022+.15*i(n+44)],[.69,-.08],[.99,.22],[.84,.97],[-.76,1]],T=i(n+21)**1.5,E=(e,t,s,f)=>w.map(([m,_],v)=>{let y=Math.max(0,e),b=(u+C)*y+x*(_-.5),S=o(6.4*m+1.9*_+n)+.53*o(11*m-n),w=o(y*c)*(.13*S+.12*(i(n+v+76)-.5)),T=r+(m*t+.096*y*S)*a+b+(v===6?.29:v===4?-.14:0)*y,E=+(v===5),D=(i(n+v+Math.floor(193*y))-.5)*y,O=(1-_)*(s+f*(i(n+62+v)-.5)),k=(i(n+v+12)-.5)*.22+.072*S+x*m*.81-(v===5?.28:v===7?.09:0),A=e<0?-8.8:e*g+y*g*k+.57*g*w+d*T+.16*(_-.5);return l(T,h+_*p+O+.36*S*y+.69*D+E*y*.81,A)}),D=.26+.39*i(n+77),O=E(-1,1.12,-1.27,.62),k=E(.14,1.04,-.51,1.1),A=E(D,1.01,-.21+T*1.29,1.19),j=E(D+.049,.99,-.31-T*.58,1.07),M=E(.814+.065*i(n+71),.937,.09,1.41),N=E(.936,.85,-.18,1.12),P=E(1,.52+.23*i(n+71),.93,1.18),F=g*(.071+.199*i(n+61));for(let e of[M,N,P]){let t=e===M?.24:1;e[5].y-=t*F,e[4].y-=t*F*.36,e[6].y+=t*F*.21,e[9].y-=t*g*.102*i(n+74)}if(v(O.slice().reverse(),-.12,.27),_(O,k,.51),_(k,A,.79),_(A,j,.64-.34*T),g>6&&D<.54){let e=E((D+.89)*.5,.97,-.43,1.58);_(j,e,.84),_(e,M,1.1)}else _(j,M,.94+.22*i(n+90));if(_(M,N,1.25),_(N,P,1.49),v(P,.19+.073*g*i(n+2),1.3),e===0||e===m-1){let t=e===0?-1:1,u=(e,u,d)=>Array.from({length:6},(f,p)=>{let m=p*c/3+.18,_=s(m)*a*u;return l(r+t*(a*.94+d)+_,h+.36+o(m)*u*1.97,e<0?-5.3:e*g*(.25+.17*i(n+88))*(1-.38*t*s(m)+.19*o(m*2)))}),d=u(-1,1.61,.67),f=u(.68,1.19,.16),p=u(1,.68,-.19);v(d.slice().reverse(),-.16,.44),_(d,f,.71),_(f,p,1.29),v(p,.16,1.24)}(e===1||e===m-1&&g>6.4)&&y(j[6],j[7],j[8],n+81,g);let I=i(n+32)>.47,ee=I?g*(.52+.43*i(n+49)):Math.min(3.1,g*(.19+.17*i(n+27))),te=(i(n+28)-.5)*1.74,L=I?.24*a:(.49+.52*i(n+72))*a,ne=h-.79-1.06*i(n+46),re=(e,t,u)=>Array.from({length:6},(d,f)=>{let p=f*c/3+.41,m=s(p)*L*t;return l(r+m+u+(I?-.41:.18)*a,ne+o(p)*t*(.62+.76*i(n+22)),e<0?-3.8:ee*(e+.32*s(p+.42)*e))}),ie=re(-1,1,0),ae=re(.84,.91,te*.7),oe=re(1,.46,te);v(ie.slice().reverse(),-.07,.36),_(ie,ae,.69),_(ae,oe,1.22),v(oe,.13,1.27)}}var r4=[1,129,128,127,-1,-129,-128,-127];function i4({joints:e,colors:t}){if(!e?.size)return;let n=1/0,r=1/0;for(let t of e.keys())n=Math.min(n,t.x),r=Math.min(r,t.z);let i=new Float32Array(16384).fill(-1/0),a=e=>{let t=Math.round(e.x-n)+6,i=Math.round(e.z-r)+6;return t<122&&i<122?t+i*128:-1};for(let t of e.keys()){let e=a(t);e>=0&&i[e]<t.y&&(i[e]=t.y)}for(let[n,r]of e){let e=a(n);if(e<0)continue;let o=0;for(let t of r4){let r=Math.max(0,i[e+t]-n.y-.24,(i[e+2*t]-n.y-.31)*.5,(i[e+3*t]-n.y-.39)*.333,(i[e+5*t]-n.y-.46)*.2);o+=r/(r+1.4)}let s=Math.min(1,Math.max(0,i[e]-n.y-.33)*.35),c=Math.min(.61,o*.094+s*.092);for(let e of r)t[e*3]*=1-c,t[e*3+1]*=1-.87*c,t[e*3+2]*=1-.71*c}}var a4=(e,t,n)=>new L(e,t,n),o4=[-1,1],s4=3422268,c4=0xcacbc3,l4=0xffbd52,u4=2180953,d4=9856059,f4=4599072,p4=[706,818,1430];function m4(e,t){let{p:n,r}=e.at(t),i=a4(0,1,0),a=a4(r.x,0,r.z).normalize(),o=a.clone().cross(i),s=new nt().makeBasis(a,i,o).setPosition(n);return{basis:s,point:(e,n,r)=>a4(n,r,t-e).applyMatrix4(s)}}function h4(){let{bar:e,tube:t,finish:n}=vp();return{box:(t,n,r,i,a,o,s,c)=>e(a4(t-i/2,n,r),a4(t+i/2,n,r),o,a,s,c),bar:e,tube:t,build:function(e){let t=n(),r=t.material;t.name=e,t.userData.launchDraw=!0;let i=t.geometry.attributes.color,a=new Uint8Array(i.count);for(let[e,t]of[u4,l4,d4,f4].entries()){let{r:n,g:r,b:o}=new R(t);for(let t=0;t<i.count;t++)Math.abs(i.getX(t)-n)+Math.abs(i.getY(t)-r)+Math.abs(i.getZ(t)-o)<1e-5&&(a[t]=Math.min(e+1,3))}return t.geometry.setAttribute(`surfaceType`,new ce(a,1)),r.normalScale.set(.33,.33),r.onBeforeCompile=e=>{e.vertexShader=`attribute float surfaceType; varying float surfaceId;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surfaceId=surfaceType;`),e.fragmentShader=`varying float surfaceId;
`+e.fragmentShader.replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`
 #include <color_fragment>
 bool pane=surfaceId>.5 && surfaceId<1.5;
 bool lamp=surfaceId>1.5 && surfaceId<2.5;
 bool timber=surfaceId>2.5;
 vec2 uv=timber?vMapUv*vec2(8.,.55):vMapUv;
 float patina=texture2D(map,uv).g;
 if(!pane && !lamp) diffuseColor.rgb*=clamp(.64+1.4*patina,.58,1.28);
 `).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=pane?.105:(timber?.84:.45+.23*patina);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=timber?0.:(pane?.58:.24);`).replace(`#include <normal_fragment_maps>`,`if(!pane && !lamp){
#include <normal_fragment_maps>
}`).replace(`#include <emissivemap_fragment>`,`if(lamp)totalEmissiveRadiance=vec3(3.8,1.75,.38);`)},t}}}function g4(e,t,r,i,a){let s=new te(t.geometry,t.material,r);s.name=t.name,s.userData.launchDraw=!0,s.receiveShadow=!0,s.instanceMatrix.setUsage(o),s.userData.movingScenery=!0,s.boundingSphere=new n(a4(0,14,0),i),e.add(s);let c=new nt,l=t=>{if(e.visible){for(let e=0;e<r;e++)a(c,t,e),s.setMatrixAt(e,c);s.instanceMatrix.needsUpdate=!0}};return l(0),{fleet:s,update:l}}function _4(e,t){let{box:n,tube:r,build:i}=h4();n(0,12.02,0,12.1,.36,2.9,s4),n(0,11.92,0,12.7,.23,.5,s4),n(0,13.94,0,11.85,3.46,2.88,0xe8e6dc,`column`);for(let e of o4){for(let t=-12;t<=12;t++)n(.45*t,13.92,e*1.47,.115,3.22,.12,0xbebcb1);for(let t of[12.31,15.54])n(0,t,e*1.44,11.89,.18,.22,0xfff9e8);n(-3.82,14.55,e*1.55,2.72,.62,.09,c4);for(let t of[4.4,4.68,5.35])n(t,14.18,e*1.55,.16,1.8,.08,c4);n(e*5.84,13.91,0,.22,3.51,3.02,0xb6b3aa),n(e*4.5,11.63,0,2.6,.4,2.18,s4);for(let t of[3.8,5.2])for(let n of o4)r([a4(e*t,11.43,n*.67),a4(e*t,11.43,n*1.02)],.46,2368291,8)}let{fleet:a,update:o}=g4(e,i(`container-wagons`),6,46,(e,n,r)=>{let i=z.euclideanModulo(r*12.7+n*(t===1?-11:9.75),76.2);e.makeTranslation(i-38.1,0,0)});for(let[e,t]of[0xb94023,2189178,0xe0a133,9454897,3495018,0xbaa07e].entries())a.setColorAt(e,new R(t));return o}function v4(e,t){let{bar:n,box:r,tube:i,build:a}=h4(),o=e=>15.2+t*e+.004*e*e;for(let e of o4){let t=23*e,a=o(t);r(t,a-24,0,1.08,46,1.23,5857640,`column`),r(t,a-26,0,2.13,33,2.3,7962499,`column`),r(t,a-9.49,0,2.42,.36,2.45,c4);for(let e=2;e<10;e+=2)r(t,a-e,0,1.19,.16,1.38,s4);r(t,a-.84,0,1.4,.48,6.6,s4),r(t,a-.54,0,1.51,.15,6.7,c4),r(t,a-.08,0,.3,.78,.3,l4);for(let e of o4){n(a4(t,a-4,0),a4(t,a-.91,e*2.84),.24,.28,s4),r(t,a-.36,e*2.3,3.4,.28,.42,s4);for(let n=-2;n<=2;n++)i([a4(t+.65*n,a-.16,e*2.3-.19),a4(t+.65*n,a-.16,e*2.3+.19)],.19,6776164,8)}let s=e*39,c=o(s);r(s,c-5.94,0,9.62,.85,9.51,s4),r(s,c-5.51,0,9.76,.17,9.63,c4);for(let t of o4){let i=s+t*2.98;r(i,c-28,0,1.54,44,7.38,8619655,`column`);for(let e=0;e<4;e++){let a=c-6.1-e*5.23;n(a4(i,a,0),a4(s-t*2.98,a-5.23,0),.55,.48,s4),r(i,a-4.98,0,1.78,.48,7.69,5332582)}r(s-e*4.32,c-2.21,t*2.3,.16,5.44,3.52,1581353),r(s-e*4.44,c-.48,t*3.98,.39,1.06,.29,l4)}r(s,c-2.55,0,8.6,6.1,8.8,9057320,`column`),r(s,c+.64,0,9.42,.58,9.35,0xedf7ff,`column`);for(let e of o4){r(s,c-2.1,e*4.45,7.91,1.96,.2,u4);for(let t=-3;t<=3;t++)r(s+t*1.25,c-2.1,e*4.59,.09,2.12,.12,c4);r(s,c-3.17,e*4.52,8.54,.25,.41,c4),r(s,c-4.74,e*4.94,9.15,.19,1.33,s4),r(s,c-3.78,e*5.51,9.12,.082,.083,s4);for(let t=-4;t<=4;t++)r(s+t*1.11,c-4.22,e*5.51,.068,.99,.068,s4)}i(Array.from({length:41},(t,n)=>a4(n*2-40,o(n*2-40),e*2.3)),.08,s4)}e.add(a(`cableway`));let s=h4(),c=0xe32e14;s.box(0,-1,0,.17,2,.24,s4),s.box(0,-.05,0,1.31,.32,.36,s4),s.box(0,-3.03,0,3.06,2.64,2.25,u4,`column`),s.box(0,-3.99,0,3.28,1.09,2.46,c,`column`),s.box(0,-3.51,0,3.32,.13,2.48,c4),s.box(0,-1.81,0,3.3,.37,2.49,c,`column`),s.box(0,-1.59,0,3.12,.14,2.32,c4);for(let e of o4){for(let t of[-1.47,-.54,.54,1.47])s.box(t,-2.7,e*1.12,.09,1.62,.1,s4);s.box(0,-3.03,e*1.16,.068,2.05,.08,s4),s.box(0,-4.55,e*.86,2.85,.12,.21,s4)}return g4(e,s.build(`gondolas`),4,43,(e,n,r)=>{let i=r%2?1:-1,a=i*((n*4.6+Math.floor(r/2)*39+(t>0?29:15))%78-39);e.makeTranslation(a,o(a),i*2.3)}).update}function y4(e,t){let{box:n,bar:r,build:i}=h4(),a=(e,n,r)=>a4(t+e*(3.43-.088*n),n,r*(3.43-.088*n));for(let e of o4){for(let t of o4){r(a(e,-12,t),a(e,14,t),.48,.48,f4);for(let n=-2;n<14;n+=4)r(a(e,n,t),a(e,n+4,-t),.18,.22,d4),r(a(e,n,t),a(-e,n+4,t),.18,.22,d4),r(a(e,n,t),a(-e,n,t),.26,.32,f4)}for(let r of[14.64,15.18])n(t,r,e*3.72,7.55,.12,.12,d4),n(t+e*3.72,r,0,.12,.12,7.55,d4);for(let r=-3;r<=3;r++){let i=r*1.21;n(t+i,14.62,e*3.72,.1,1.17,.1,f4),n(t+e*3.72,14.62,i,.1,1.17,.1,f4)}for(let r=-2;r<=2;r++)n(t+r*1.22,16.19,e*2.42,.13,2.19,.13,d4),n(t+e*2.42,16.19,r*1.22,.13,2.19,.13,d4);r(a4(t,18.75,0),a4(t+e*3.63,17.29,0),7.22,.29,3751225)}for(let e=0;e<4;e++){let i=e%2?1:-1;for(let r=0;r<16;r++)n(t+i*(r*.23-1.72),e*4+r*.25-1.88,i*.72,.31,.13,1.36,d4);r(a4(t-i*1.95,e*4-2.24,i*.72),a4(t+i*1.95,e*4+1.81,i*.72),.22,.25,f4),n(t+i*1.96,e*4+1.97,0,.6,.18,3,f4)}n(t,14,0,7.75,.4,7.75,d4),n(t,14.73,0,5.07,1.14,5.07,f4),n(t,16.22,0,4.81,1.95,4.81,u4),n(t,17.26,0,5.61,.32,5.61,d4),n(t,20.26,0,.14,4.81,.14,s4),n(t,22.71,0,.28,.41,.28,l4);for(let e of[21.15,21.94])n(t,e,0,1.65,.09,.1,s4);e.add(i(`fire-lookout`))}function b4(e,t){let{bar:n,tube:r,box:i,build:a}=h4(),o=(e,n,r)=>a4(t+n*Math.cos(r),e,n*Math.sin(r)),s=(e,n,i,a)=>r([a4(t,e,0),a4(t,e+n,0)],i,a,24);s(-14,16,8.6,7827042),s(1.61,.41,8.92,0xbab3a1),i(t,1.95,0,12.2,.21,12.2,0xc5c0af),s(2,1.31,4.52,5721671);for(let e=0;e<6;e++){let t=3.25+e*3.62;s(t,3.64,4.1-e*.35,e%2?0xbe3624:0xfff9dc),s(t-.09,.19,4.17-e*.35,0xd6c5ae);for(let r=0;r<4;r++){let i=(r+e*.5)*Math.PI/2;n(o(t+1.04,4.08-e*.35,i),o(t+2.6,4.08-e*.35,i),.54,.54,s4)}}s(24.96,.68,3.7,s4),s(25.61,.44,2.09,0x9c2418),s(26,2.61,1.53,l4),s(28.52,.27,2.31,s4);for(let e=0;e<16;e++){let r=e*Math.PI/8;n(o(25.6,3.49,r),o(26.88,3.49,r),.1,.1,c4),n(o(25.71,1.84,r),o(28.59,1.84,r),.14,.14,s4),n(o(28.75,2.16,r),a4(t,30.54,0),.88,.21,9515810),n(o(2,8.31,r),o(2.79,8.31,r),.35,.35,s4)}for(let e of[26.18,26.86])r(Array.from({length:33},(t,n)=>o(e,3.49,n*Math.PI/16)),.068,c4,6);s(30,1.93,.14,s4),i(t,31.92,0,.28,.29,.28,l4),e.add(a(`harbour-light`))}function x4(e,t,n){let r=[],i=(i,a)=>{let o=new A;o.name=`track-landmark`,o.matrixAutoUpdate=!1,o.matrix.copy(m4(t,i).basis),o.matrixWorldNeedsUpdate=!0;let s=a(o);s&&r.push(s),n.push({first:i,group:o}),e.add(o)},a=t.id;return a<3&&i(p4[a],e=>_4(e,a)),a===3&&(i(1108,e=>v4(e,.112)),i(1633,e=>v4(e,-.148))),a===4&&(i(818,e=>y4(e,-16)),i(1944,e=>y4(e,17))),a===5&&i(932,e=>b4(e,-34)),e=>{for(let t of r)t(e)}}var{sin:S4,cos:C4,min:w4,max:T4,abs:E4}=Math,e3=e=>E4(S4(e*131.38+49.64)*26841.5)%1,t3=[-10,0,-10,1],n3=5068122,r3=9804178,i3=0xa44822;function a3(e,t){let{id:n,length:r}=e,i=[new Float32Array(r+1),new Float32Array(r+1)],a=new Map;for(let o=132;o<r-170;o+=80){let r=o+n*313,s=n===5||e3(r)>.5?1:-1,c=36+4*Math.floor(e3(r+1)*8),l=o+c;if(t.some(([e,t])=>l>=e-4&&o<=t+4))continue;let u=!0;for(let t=o-3;t<=l+3;t++){let n=e.at(t);if(n.k*s>.016||n.cave||n.gap||n.ramp||n.landing||n.deck||n.works||n.loop){u=!1;break}}if(!u)continue;let d=[5.1,2.5,3.4,3.9,4.8,3.2][n]*(.69+.65*e3(r+3)),f=i[+(s>0)];for(let e=o;e<=l;e++){let t=z.smoothstep(w4(e-o,l-e),0,12);f[e]=d*t*(1+.16*S4(e*.219)+.073*C4(e*.568)+.06*e3(e))}(n===1||e3(r+73)>.31)&&a.set(o,{side:s,width:c,height:d})}return{profiles:i,cuts:a}}var o3=[0,.024,.35,.95,1.32,.69,0],s3=[0,.58,1,.91,1.25,.74,0],c3=[0,.29,.98,1.02,.88,1.36,1.11,.69,0];function l3(e,t,n,r){let i=t[n];return i?i*(e===3?o3:e===5?s3:c3)[r]*(1+.096*S4(.47*n+2.8*r)+.061*C4(.17*n-r)):0}function u3(e,t,{p:n,quad:r,slab:i,plain:a,light:o,meshWire:s}){function c(e,t,n,i,o,s,c,l){let u=s*.5/Math.hypot(i-t,o-n),d=(n-o)*u,f=(i-t)*u,p=[[t+d,n+f],[i+d,o+f],[i-d,o-f],[t-d,n-f]],m=p.map(([t,n])=>e(t,n,-c/2)),h=p.map(([t,n])=>e(t,n,c/2));r(a,...m,t3,l),r(a,...h,t3,l);for(let e of[0,2])r(a,m[e],m[e+1],h[e+1],h[e],t3,e?n3:r3)}function l(e){for(let t of[-1,1]){let a=(r,i,a)=>n(e+a,r*t,i),s=(e,t,n,r,i,o,s)=>c(a,e,t,n,r,i,o,s);i(e,t*9.46,-1.34,1.59,2.96,1.47,n3),i(e,t*9.46,1.5,1.72,.18,1.62,i3),s(9.33,1.65,9.33,6.49,.64,.82,i3),s(9.33,6.3,5.63,9.45,.7,.82,i3),s(5.83,9.38,0,9.38,.58,.82,n3),s(9.72,2.2,10.54,7.11,.29,.55,r3),s(10.6,7,6.03,10.87,.33,.55,r3),s(6.21,10.8,0,10.8,.32,.55,r3);for(let e=0;e<4;e++)s(e*1.5,e%2?10.78:9.4,(e+1)*1.5,e%2?9.4:10.78,.17,.33,i3);s(9.34,6.36,8.51,8.75,.27,.46,n3),s(8.51,8.75,6.69,8.65,.27,.46,n3),s(8.93,4.31,5.01,9.17,.23,.42,n3),i(e,t*4.18,8.71,2.61,.46,1.01,2632493),r(o,a(3.04,8.7,-.48),a(5.31,8.7,-.48),a(5.31,8.7,.47),a(3.04,8.7,.47),void 0,0xffce87),r(o,a(9.11,3,-.415),a(9.57,3,-.415),a(9.57,3.21,-.415),a(9.11,3.21,-.415),void 0,0xff4622)}}function u(e,{width:t,side:o,height:l}){let u=d===3?0xf6faff:0xbeb9a8,f=[0xa2846c,9671051,7961452,8688022,8618354,0xafa99b][d],p=d===3?10.31:10.68;for(let m=8;m<t-8;m+=4){let h=e+m,g=h+4,_=.72+l*.54*w4(1,(m-4)/10,(t-m-8)/10),v=(e,t,r=0)=>n(e,o*(p+.16*t+r),t),y=(e,t,n,i,o,s,c=a)=>r(c,v(e,n,o),v(t,n,o),v(t,i,o),v(e,i,o),[1e4+e,3+n,1e4+t,3+i],s);if(y(h,g,-1,_,0,f),d!==1&&_>1.29){let n=(e,t,n)=>v(h+2.13+t*C4(e*Math.PI/4),.86+t*S4(e*Math.PI/4),n);for(let e=0;e<8;e++)r(a,n(e,.122,-.02),n(e+1,.122,-.02),n(e+1,.087,-.083),n(e,.087,-.083),t3,7950905),r(a,n(e,.087,-.083),n(e+1,.087,-.083),n(e+1,.081,-.021),n(e,.081,-.021),t3,2696737);if(y(h+2.045,h+2.215,.775,.945,-.017,1447704),s&&l>2.85&&m>=16&&m+18<=t){let n=(e,t,n=0)=>v(e,_+.06+t,.13-.314*t+n),a=1.36+.24*e3(e);r(s,n(h,0),n(g,0),n(g,a),n(h,a),[0,0,3.4,1.21]),c(n,h,0,h,a+.085,.099,.107,n3),m+22>t&&c(n,g,0,g,a+.085,.099,.107,n3),c(n,h,a,g,a,.049,.059,r3),c(n,h,.49,h+.57,0,.069,.058,i3),i(h,o*(p+.16*_+.12),_,.29,.143,.277,n3)}}y(h,g,.12,.46,-.014,4999744),y(h,g,_-.12,_+.06,-.06,u),r(a,v(h,_+.06,-.06),v(g,_+.06,-.06),v(g,_+.06,1),v(h,_+.06,1),void 0,u);for(let e of[h,g])r(a,v(e,-.47),v(e,_+.06,-.06),v(e,_+.06,1),v(e,-.47,1),void 0,f);if(y(h,h+.073,.12,_,-.03,3683894),c((e,t,n)=>v(e,t,n-.12),h+.15,.07,h+.15,_,.26,.24,d===1?i3:n3),d===1)for(let e=0;e<2;e++){let t=.87+.52*e;for(let n=0;n<6;n++){let i=e=>v(e,t+.204*C4(n*Math.PI/3),-.41+.204*S4(n*Math.PI/3)),o=e=>v(e,t+.204*C4((n+1)*Math.PI/3),-.41+.204*S4((n+1)*Math.PI/3));r(a,i(h),i(g),o(g),o(h),t3,e?0xb45a2a:9146504)}}else for(let e of[h+1.14,g-.89]){let t=.67*_,n=.08+e3(e)*.24;r(a,v(e-n,.46,-.019),v(e+.1,.46,-.019),v(e+.19,t,-.019),v(e-n*.63,t,-.019),void 0,6511436),i(e,o*(p+.16*t-.074),t-.18,.21,.36,.39,n3),i(e,o*(p+.16*t-.216),t-.066,.134,.132,.132,9994341)}}}let{id:d,stunt:f}=e;return(e,a)=>{let s=t.cuts.get(e);if(s&&u(e,s),!f)return;let d=e-f.start;if(a.deck){if(d>=0&&d<=f.span&&d%36==0&&l(e),d%12==0&&d+12<=f.span+64)for(let t of[-1,1]){let r=(r,i,a)=>n(e+r,t*(9.48+a),i);c(r,0,1.08,6,2.64,.16,.17,r3),c(r,6,2.64,12,1.08,.16,.17,r3);for(let e=0;e<12;e+=4)c(r,e,2.64,e+4,2.64,.18,.21,n3);i(e+6,t*9.48,.9,.31,1.91,.36,i3),i(e,t*9.48,.9,.23,1.81,.28,n3)}}else if(a.ramp&&d%6==0)for(let t of[-1,1]){i(e,t*9.72,-1,.59,3.42,.64,n3),i(e,t*9.72,1.65,.65,.58,.72,i3);let a=(r,i)=>n(e-.37,t*r,i);r(o,a(9.48,1.78),a(9.96,1.78),a(9.96,2.1),a(9.48,2.1),void 0,0xff8f28)}if(f.gap&&(d===f.gap||d===-1)){let t=e+(d>0?.57:-.57);i(t,0,-2.18,21.4,2.14,1.14,n3);for(let e of[-2.23,-.48])i(t,0,e,21.55,.24,1.55,i3);for(let e=-10;e<=10;e+=2)i(t,e,-2,.16,1.6,1.36,r3);for(let e of[-1,1])i(t,e*7,-26,2.13,24,2.2,9473666,[0,0,1,1]),i(t,e*7,-3,3.41,.91,2.6,0xb4ac96,[0,0,1,1]),c((r,i,a)=>n(t+a,e*r,i),7,-7,2,-2,.59,.85,n3)}}}var{sin:d3,cos:f3}=Math,p3=Array.from({length:9},(e,t)=>t/8),m3=Array.from({length:7},(e,t)=>t/6),h3=[0,.045,.086,.17,.36,.62,1];function g3(e,t,n,r){let i=e=>t*(100+24*e/r);return[i(n),e,i(n+1),e+1]}function _3(e,t,n,r,i,a,o){let s=Math.min(1,Math.max(0,(o-9.29)/a)),c=1;for(;i[c]<s;)c++;let l=(s-i[c-1])/(i[c]-i[c-1]);return(r(t,c-1).y*(1-l)+r(t,c).y*l-e.roadside(t,n*o).y)/e.at(t).u.y}function v3(e){let t=[[],[]],n=[-1,-1];return(r,i)=>{if(!Number.isInteger(r)||!Number.isInteger(i))return e(r,i);let a=r&1;return n[a]!==r&&(n[a]=r,t[a].length=0),t[a][i]??=e(r,i)}}function y3(e,t,n,r){let i=e.id,a=(t,n,r)=>e.roadside(t,n,r),o=e=>(i===3?26:18)+5*d3(e*.033)+3*f3(e*.071),s=e=>1.34*d3(e*.048)+.86*d3(e*.149)+.59+(i===2?1.55:i===4?2.65+1.65*d3(e*.037):0),c=i===3||i===5,l=i===3?h3:i===5?m3:p3,u=v3(c?(e,s)=>{let c=l[s],u=a(e,t*(9.29+c*o(e)),-.09),d=i===5?-3:-8,f=u.y;if(u.y=z.lerp(f,d-1.3,c*c)+d3(c*Math.PI)*(.65*d3(e*.12)+.19*d3(e*.82+s*1.3)),i===3&&s>0&&s<5){let n=.92+.42*d3(e*.117+t)+.26*f3(.032*e)+.17*r(e*t);u.y+=n*[0,.76,1,.52,.12][s]}return u.y+=l3(i,n,e,s),u}:(e,r)=>{let o=r/8;return a(e,t*(9.29+14.71*o),-.046+o*s(e)+l3(i,n,e,r)+d3(o*Math.PI)*(.88*d3(e*.083+o*8)+.25*d3(e*.74+r*1.48)))});return{bank:u,h:s,ground:(n,r)=>_3(e,n,t,u,l,c?o(n):14.71,r)}}var{sin:b3,cos:x3,PI:S3,abs:C3}=Math,w3=e=>C3(b3(e*39.41+2.29)*19882.422)%1;function T3(e,t){if(e===1)return null;let n=U.vault||U.rocks_ground_05,r=new Ee({...n,vertexColors:!0,side:2,roughness:.86,normalScale:new re().setScalar(e===3?.48:1.64)}),i=e===3?U.firn:null;return r.defines={...r.defines,REGION:e,FIRN_MAP:Number(!!i)},r.onBeforeCompile=n=>{i&&(n.uniforms.firnMap={value:i}),n.uniforms.fractureMap={value:t},n.vertexShader=`varying vec3 shelf;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shelf=position;`),n.fragmentShader=`uniform sampler2D fractureMap,firnMap;varying vec3 shelf;
`+n.fragmentShader.replace(`#include <map_fragment>`,`
     // Crossfade two differently scaled charts over broad erosion patches.
     // Keep a common weight for the pigment and the relief.
     float field=texture2D(map,shelf.xz*.058+shelf.y*.022).g;
     float blend=smoothstep(.07,.33,field);
     vec2 altUV=vMapUv*vec2(-.68,1.24)+vec2(.381,.647);
     vec3 face=mix(texture2D(map,vMapUv).rgb,texture2D(map,altUV).rgb,blend);
     vec2 root=shelf.xz*.026;
     vec2 grainUV=vec2(root.x-.7*root.y,shelf.y*.075);
     float chip=texture2D(map,vMapUv*3.71+root).g;
     float weather=texture2D(map,grainUV+face.rg*.064).g;
     float bed=shelf.y+.48*sin(dot(root,vec2(2.16,3.25)))+.47*weather+.32*face.g;
     float deposit=texture2D(map,vec2(root.x+root.y,bed*.29)).r;
     vec3 rockN=inverseTransformDirection(normalize(vNormal),viewMatrix);
     float up=abs(rockN.y);
     float film=0.;
     // Strata cross chart boundaries. Filter the narrow bedding planes
     // before differentiating the same field for displacement shading.
     float layer=bed*.42+dot(root,vec2(.54,-.84))+.17*deposit;
     #if REGION == 3
       layer+=dot(root,vec2(4.6,3.1))+.46*field;
     #endif
     float aa=1.-smoothstep(.055,.27,fwidth(layer));
     float edge=abs(fract(layer)-.5);
     float parting=(1.-smoothstep(.008,.065,edge))*aa*(1.-up);
     float lip=(1.-smoothstep(.025,.13,abs(edge-.113)))*aa;
     float inclusion=smoothstep(.29,.76,.48+.32*sin(layer*1.52)+.71*(field-.23)+.25*weather);
     float stain=smoothstep(.14,.37,weather+field*.41+.31*chip);
     float strata=.051*inclusion+.036*lip-.083*parting;
     #if REGION == 0
       float oxide=smoothstep(.08,.48,deposit+.37*chip);
       vec3 beds=mix(vec3(.48,.28,.22),vec3(1.35,1.17,.92),oxide);
       diffuseColor.rgb*=face*beds*(.59+weather*2.24+chip*.96);
       vec3 pigment=mix(vec3(.59,.46,.44),vec3(1.39,1.49,1.51),inclusion);
       pigment=mix(pigment,vec3(1.68,1.91,2.17),lip*stain*.67);
       diffuseColor.rgb*=pigment*mix(vec3(.68,.63,.59),vec3(1.12),stain);
       // Desert varnish collects in wet vertical grooves. Bleached
       // sandstone interrupts it along the softer sedimentary beds.
       float runoff=texture2D(map,vec2(root.x*7.-root.y*8.+face.r*.086,shelf.y*.026)).g;
       float varnish=smoothstep(.174,.437,runoff+.37*field+.16*deposit)*(1.-up);
       float ash=smoothstep(.59,.86,.42+.34*sin(layer*1.18)+.26*deposit+.24*weather);
       diffuseColor.rgb*=mix(vec3(1.19,1.04,.93),vec3(.23,.25,.34),varnish);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.318,.173)*(.35+2.07*face.g),ash*(.81-.52*varnish));
       strata+=.045*ash-.058*varnish;
     #elif FIRN_MAP
       // A world-space stress field crosses chart and mesh boundaries.
       // The brittle surface and the deeper layer have different optical
       // paths. Only the latter shifts with the viewing angle.
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       vec3 axis=rockN*rockN;
       float axisW=smoothstep(.18,.82,axis.x/max(.001,axis.x+axis.z));
       vec3 vs=normalize(cameraPosition-shelf);
       vec3 flow=shelf*vec3(.073,.051,.073);
       float compress=.022*sin(dot(shelf.xz,vec2(.24,-.157))+.52*shelf.y);
       flow.y+=.031*field+compress;
       flow.xz+=.009*vec2(face.g,weather)+.016*sin(.49*shelf.y+shelf.xz*.32);
       vec3 wall=mix(texture2D(firnMap,flow.xy).rgb,texture2D(firnMap,flow.zy).rgb,axisW);
       vec2 below=vec2(.61*shelf.x+.72*shelf.z,shelf.y+.17*shelf.z)*vec2(.118,.091);
       vec3 travel=refract(-vs,gl_FrontFacing?rockN:-rockN,.763);
       below+=(travel.xy+.63*travel.zy)*.026+vec2(.057*field,compress);
       vec3 old=texture2D(firnMap,below).rgb;
       float lee=smoothstep(.08,.42,weather+.38*field);
       float wind=texture2D(map,shelf.xz*.139+flow.y+.079*face.rg).g;
       float ledge=upward+.37*(wind-.18)+.32*(field-.17)+.22*(face.r-.21);
       float cornice=smoothstep(.23,.72,ledge+.14*wall.b-.13*wall.r);
       float hoar=smoothstep(.23,.67,field*.76+wind*.46+chip*.22+.23*wall.g-.21*wall.r);
       float snow=clamp(cornice+.28*hoar,0.,1.);
       float body=clamp(.34+.41*sin(layer*1.1)+.33*lee+.26*weather-.26*old.r,0.,1.);
       // Light traverses more clear ice inside fissures. Cloudy crushed
       // edges scatter light back before the red wavelengths are absorbed.
       vec3 core=mix(vec3(.017,.131,.214),vec3(.174,.443,.571),body);
       float trail=wall.b*(.26+.41*lee);
       float milk=clamp(.52*hoar+trail+.27*old.b+.19*wind,0.,.86);
       vec3 iceBody=mix(core,vec3(.56,.75,.84),milk);
       iceBody*=.64+.77*face.g+.32*chip+.33*field;
       iceBody*=1.-.43*old.r;
       iceBody+=vec3(.104,.217,.245)*old.g;
       iceBody=mix(iceBody,vec3(.008,.048,.092),wall.r*.88);
       iceBody+=vec3(.35,.422,.484)*wall.g*(.51+.45*lee);
       vec3 powder=vec3(.76,.859,.94)*(.51+.54*wind+.49*chip+.52*face.g);
       diffuseColor.rgb*=mix(iceBody,powder,snow)*(.68+.32*smoothstep(-.74,.18,upward));
       film=(1.-snow)*(.91-.48*wall.b);
       strata=.049*field+.067*wind+.068*face.r+.092*snow-.174*wall.r+.039*wall.g-.014*parting;
     #elif REGION == 3
       // Ice is dense and blue below the firn line. Long transparent
       // seams reveal the older, tilted layers through adjoining blocks.
       float foldY=shelf.y*.48+dot(shelf.xz,vec2(.061,-.084))+.17*sin(dot(shelf.xz,vec2(.22,.16)));
       float shear=foldY+.043*face.g+.19*field+.058*weather;
       float column=texture2D(map,vec2(dot(shelf.xz,vec2(.37,.33))+.067*field,shelf.y*.036)).g;
       float upward=gl_FrontFacing?rockN.y:-rockN.y;
       // Wind strips the exposed wall. Thin snow fingers persist in
       // the lee of a crack and build a soft, irregular rim on ledges.
       vec2 fall=vec2(dot(shelf.xz,vec2(.173,-.244)),shelf.y*.049);
       vec3 flutes=texture2D(map,fall+.124*face.gr+weather*.087).rgb;
       float scour=smoothstep(.043,.31,flutes.g+.4*column-.32*chip);
       float snow=smoothstep(.23,.71,upward+.39*field+.32*chip+.25*scour-.18);
       float rind=smoothstep(.11,.46,column+.41*face.g+.12*deposit);
       float dust=smoothstep(.29,.7,field+weather*.52+.14*rind+.15*sin(shear*2.9));
       float rate=fwidth(shear);
       float ribbon=(1.-smoothstep(.018,.073+rate,abs(fract(shear)-.5)))*(1.-smoothstep(.035,.18,rate));
       float base=smoothstep(.15,.78,.36+.22*sin(shear*2.68)+.42*field+.24*column);
       vec3 glass=mix(vec3(.006,.052,.098),vec3(.023,.319,.36),base);
       vec3 cloudy=mix(vec3(.13,.36,.46),vec3(.63,.82,.89),rind);
       vec3 shell=mix(glass,cloudy,clamp(.19+.44*dust+.38*rind,0.,1.));
       // Intersect folded melt lines and finer stress cracks. Feather
       // subpixel fractures in screen space to avoid crawling at speed.
       float tear=dot(shelf.xz,vec2(.46,.21))+.103*shelf.y+.21*weather+.63*field;
       float cut=abs(fract(tear)-.5);
       float crack=(1.-smoothstep(.006,.026,cut))*(1.-smoothstep(.01,.14,fwidth(tear)));
       shell*=.59+.91*face.g+.44*chip;
       shell+=vec3(.33,.52,.64)*crack*(.28+.61*rind);
       shell*=.69+.48*rind;
       shell+=vec3(.19,.26,.24)*ribbon*(.46+.54*rind);
       float cleft=smoothstep(.29,.77,scour-.45*upward+.23*weather-.36*rind);
       vec3 slate=vec3(.046,.069,.081)*(.29+1.91*face.g+1.27*flutes.r+.92*deposit);
       shell=mix(shell*(.69+.43*rind+.3*chip),slate,.59*cleft);
       // Trace vertical melt channels continuously across chart seams.
       // Sample the steepest projections in world metres, then let wind
       // redistribute the snow into the resulting recesses.
       vec2 projected=rockN.xz*rockN.xz;
       float sideWeight=projected.x/max(.0001,projected.x+projected.y);
       vec3 flowUV=shelf*vec3(.263,.053,.263);
       flowUV.xz+=.054*sin(.91*shelf.y+shelf.zx*.71)+.093*field;
       float ribs=mix(texture2D(map,flowUV.xy).g,texture2D(map,flowUV.zy).g,sideWeight);
       float foot=smoothstep(.12,.44,ribs+.31*chip+.19*weather);
       float channel=smoothstep(.13,.54,.49-ribs+.23*column-.53*face.r);
       // Windblown coverage varies across a single face, even on a broad cap.
       float wind=texture2D(map,shelf.xz*.177+shelf.y*.081+face.rg*.14).g;
       float firn=.43*wind+.24*foot+.56*upward+.12*field+.12*chip-.21*channel;
       snow=smoothstep(.35,.81,firn+.14*snow);
       shell=mix(shell*vec3(.81,1.06,1.),vec3(.014,.168,.219)*(.47+1.39*ribs),channel*.61);
       shell+=vec3(.097,.152,.175)*foot*(.51+crack);
       vec3 powder=vec3(.83,.901,.94)*(.43+.61*wind+.41*chip+.34*foot+.29*face.r);
       diffuseColor.rgb*=mix(shell,powder,snow);
       diffuseColor.rgb*=.64+.36*smoothstep(-.67,.13,upward+.21*scour);
       film=(1.-snow)*(.95-.37*dust);
       strata=.013*ribbon-.012*parting+.022*column+.047*flutes.r-.041*cleft+.081*foot+.12*wind+.104*snow-.061*channel;
     #elif REGION == 5
       film=1.-smoothstep(-2.95,-.54,shelf.y+weather*.96);
       diffuseColor.rgb*=face*mix(vec3(.42,.46,.51),vec3(1.19,1.06,.87),smoothstep(.12,.63,weather+deposit*.56));
       diffuseColor.rgb*=mix(vec3(1.),vec3(.23,.35,.37),film);
     #else
       float matting=smoothstep(.31,.78,.53*up+weather+.46*deposit+chip*.6);
       vec3 granite=vec3(.75,.81,.86)*dot(face,vec3(.27,.6,.13));
       vec3 lichen=face*vec3(.57,1.03,.32);
       diffuseColor.rgb*=mix(granite,lichen,matting)*(.46+chip*1.87+weather);
       film=(1.-matting)*smoothstep(.1,.48,deposit);
     #endif
     #if REGION == 3
       diffuseColor.rgb*=1.-.23*parting*(1.-snow);
     #else
       diffuseColor.rgb*=1.-.62*parting;
     #endif
     #if REGION != 0 && REGION != 3
       diffuseColor.rgb*=mix(vec3(.59,.64,.61),vec3(1.23,1.2,1.08),.51*inclusion+.49*stain);
     #endif
     // Stone flakes, chipped lips and mineral joints share one relief
     // field. Work in physical face coordinates, including steep returns.
     vec3 flaws=texture2D(fractureMap,vMapUv*vec2(.72,1.27)+root*.32).rgb;
     #if REGION == 3
       float reach=1.-smoothstep(42.,139.,length(vViewPosition));
     #else
       float reach=1.-smoothstep(21.,81.,length(vViewPosition));
     #endif
     float splitLine=flaws.r*reach*(.58+.42*(1.-up));
     float peel=flaws.g*reach;
     float patina=smoothstep(.12,.37,weather+.31*face.g);
     #if REGION == 3
       // Scatter light on the chipped edges instead of staining them brown.
       diffuseColor.rgb*=1.-.49*splitLine;
       diffuseColor.rgb+=vec3(.18,.28,.32)*peel*film;
     #else
     diffuseColor.rgb*=1.-.73*splitLine-.32*peel;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.68,.56),patina*(1.-up)*.51);
     #endif
     #if REGION == 0 && defined(USE_AOMAP)
       // Registered height / roughness channels follow both eroded charts.
       vec3 deposits=mix(texture2D(aoMap,vMapUv).rgb,texture2D(aoMap,altUV).rgb,blend);
       float fissure=1.-smoothstep(.23,.63,deposits.b);
       diffuseColor.rgb*=vec3(1.08,.78,.63)*(1.-.51*fissure);
       strata+=.077*(deposits.b-.61);
     #endif
     float relief=(flaws.b*.011-.009*peel-.026*splitLine+.029*chip+strata)*reach;
   `).replace(`#include <normal_fragment_maps>`,`
        vec2 A=texture2D(normalMap,vMapUv).rg*2.-1.;
        vec2 B=(texture2D(normalMap,altUV).rg*2.-1.)*vec2(-1.,1.);
        vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
        vec3 ax=cross(ty,normal),ay=cross(normal,tx);
        float det=dot(tx,ax);
        vec3 grad=(ax*dFdx(relief)+ay*dFdy(relief))*sign(det)/max(abs(det),1e-5);
        #if REGION == 3
          // Limit the high-frequency slope on white snow and clear ice.
          #if FIRN_MAP
           grad*=(.36+.56*film)*inversesqrt(1.+dot(grad,grad)*1.97);
          #else
           grad*= (.56+.56*film)*inversesqrt(1.+dot(grad,grad)*1.62);
          #endif
        #endif
        normal=normalize(normalize(tbn*vec3(mix(A,B,blend)*normalScale,1.))-grad);
        `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(.91,.33,film);
 #if REGION == 0 && defined(USE_AOMAP)
 roughnessFactor=clamp(deposits.g+.19+.14*fissure,.44,.92);
 #endif
`),e===3&&(n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
      // Shallow forward scatter within the clear ice. The vertex tint
      // darkens the recessed underside even under a bright winter sky.
      float grazing=1.-abs(dot(normal,normalize(vViewPosition)));
      float forwardIce=max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction));
      float wrap=smoothstep(-.71,.34,dot(normal,directionalLights[0].direction));
      float through=pow(forwardIce,3.)*(.28+.72*grazing);
      outgoingLight+=vec3(.013,.127,.148)*film*vColor.g*(.25+.6*wrap+grazing*grazing+1.56*through);
      outgoingLight+=vec3(.053,.073,.075)*snow*through*vColor.g;
      #if FIRN_MAP
       outgoingLight+=vec3(.18,.26,.31)*wall.g*(.19+through+.32*grazing)*(1.-snow);
      #endif
      #include <opaque_fragment>
    `))},r}function E3(e,t,n=!1){let r=new L,i=new L;for(let a of t.values()){r.set(0,0,0);for(let t of a)r.add(i.fromBufferAttribute(e,t));r.normalize();for(let t of a){i.fromBufferAttribute(e,t);let a=n?z.smoothstep(i.dot(r),.05,.81)*.94:z.smoothstep(i.dot(r),.22,.77)*.79;i.lerp(r,a).normalize(),e.setXYZ(t,i.x,i.y,i.z)}}}function e6(e,t=!1){let{pos:n,uv:r,colors:i,joints:a,index:o}=e,s=[];for(let[e,n]of a){for(let t of n)s[t]=e;if(!t&&n.length>1)for(let e=0;e<3;e++){let t=0;for(let r of n)t+=i[r*3+e];t/=n.length;for(let r of n)i[r*3+e]=.87*t+.13*i[r*3+e]}}let c=new Map,l=[],u=t?3.65:5.76,d=new Map;function f(e,o){let l=s[e],f=s[o];if(!l||!f||l.distanceToSquared(f)<u)return-1;let p=Math.min(e,o)*s.length+Math.max(e,o);if(d.has(p))return d.get(p);let m=a.get(l)[0],h=a.get(f)[0],g=Math.min(m,h)*s.length+Math.max(m,h),_=c.get(g);if(!_){_=l.clone().lerp(f,.5);let e=2.26*_.x+.83*_.y+1.17*_.z,n=t?Math.min(.253,l.distanceTo(f)*.079):Math.min(.29,l.distanceTo(f)*.061);if(_.x+=n*b3(e),_.z+=n*x3(e*1.53),_.y+=n*.66*b3(e*.51),t){let e=b3(.92*_.x+.74*_.y-1.67*_.z);_.y+=n*(.48+1.29*e)*z.smoothstep(_.y,-3,4),_.z+=n*.66*e;let t=b3(2.7*_.x-1.67*_.z+.24*_.y)+.46*x3(5.78*_.x+3.41*_.z);_.x+=n*.63*t,_.z-=n*.48*t}a.set(_,[]),c.set(g,_)}let v=n.length/3;d.set(p,v),a.get(_).push(v),n.push(_.x,_.y,_.z);for(let t=0;t<2;t++)r.push(.5*(r[2*e+t]+r[2*o+t]));for(let t=0;t<3;t++)i.push(.5*(i[3*e+t]+i[3*o+t]));return v}function p(e,t,n,r,i,a){if(r<0&&i<0&&a<0)l.push(e,t,n);else{if(r<0||i<0&&a>=0)return p(t,n,e,i,a,r);i<0?l.push(e,r,n,r,t,n):a<0?l.push(e,r,n,r,t,i,r,i,n):l.push(e,r,a,r,t,i,a,i,n,r,i,a)}}for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1],r=o[e+2];p(t,n,r,f(t,n),f(n,r),f(r,t))}e.index=l}function t6(e,t,n,r){let i=e.id,a=i===3,o=i===5,s=i===0,c=i===2||i===4;if(i===1||t<117||t>e.length-114)return;let l=t+n*1367+i*7149,u=e=>w3(e+l);t+=Math.floor(11*u(951))-5;let d=e.at(t).k*n;if(d>.018||op[i].some(([e,n])=>t>e-13&&t<n+13))return;for(let r=-12;r<=12;r+=2){let a=e.at(t+r);if(a.cave||a.gap||a.ramp||a.deck||a.loop||a.landing||a.works*n>0||i===2&&(t+r)%610<76)return}if(o&&n<0)return;let f=.49+.29*b3(t*.037+n*2.5)+.19*x3(t*.067+i)+.21*u(37);if(f<.32||u(89)<(d>.004?.53:.12))return;if(a)return n4(e,t,n,f,u,r);let p=s?7+f*16:o?3+f*7:2+f*(i===2?5:7),m=s?5.7:o?2.2:3.8,h=o?-3.4:-1.55,g=(u(84)-.5)*.41,_=(s||c?2:o?4:3)+Math.floor(u(279)*3),v=s?6.1:o?2.48:5.3;for(let i=0;i<_;i++){let a=i*211,l=(i-(_-1)*.5)*v,d=t+l+(u(a+251)-.5)*v*.62,f=(c?12.78:s?14.9:13.16)+u(a+44)*2.8,y=p*(.45+.59*u(a+2))*(1-.041*C3(l)),b=m*(.8+.52*u(a+6)),x=v*(.56+.31*u(a+3)),S=(u(a+79)-.5)*(s?2.1:.89),C=s?3+Math.floor(3*u(a+381)):o?2:2+Math.floor(2*u(a+341)),w=o?8:14,T=[],E=u(a+61)*2*S3,D=(s?.31:.24)*(.65+.56*u(a+63)),O=e=>Math.sign(e)*C3(e)**(s?.72:.84);for(let e=0;e<w;e++){let t=(e+.34*u(a+e+4))*2*S3/w,n=Math.max(0,x3(t*3+E))**5,r=1-D*n;T.push([O(x3(t))*x*r*(.79+.32*u(a+e+68)),O(b3(t))*b*r*(.78+.32*u(a+e+93)),n])}if(!o){let e=Math.floor(w*(.61+.22*u(a+525))),[t,n]=T[e],[r,i]=T[e+1],o=.49+.29*u(a+522),s=(e,a,o)=>[(t+(r-t)*e)*a,(n+(i-n)*e)*a,o];T.splice(e+1,0,s(.31,1.08,0),s(.59,o,1)),T.splice(3,1),T.splice(1,1)}let k=(s?.14:c?.28:.19)*(.82+.37*u(a+333)),A=(t,r,i,o)=>T.map(([c,l,p],m)=>{let _=(t-h)/(y-h),v=r*(1-(s?.26+.18*u(a+124):.24)*_)+o*(.21*(u(a+m+i*11)-.5)+.42*(u(a+m+165)-.5)),C=c*v+S*_+(u(a+453)-.5)*x*_,w=t+g*C-p*Math.max(0,_)*y*.16+(.15+C3(g)*.4)*l+(u(a+m+302)-.5)*(s?1.29:.41)*(.58+.4*_),T=Math.max(11.85,f+b+l*v+_*(s?1.55:S));return e.roadside(d+C,T*n,w)}),j=s?[0xe6b89d,0xb99783,0xffdcbb,0xe9b18f][i%4]:c?0xb8c5a4:0xaba89b,M=A(h-2.4,1.16,0,.14),N=M,P=[u(a)],F=N.map(e=>e.y*k);for(let e=0;e<w;e++)P.push(P[e]+.67*k*N[e].distanceTo(N[(e+1)%w]));function I(e,t){let n=e.map((e,t)=>F[t]+k*e.distanceTo(M[t])),i=new R(j).multiplyScalar(t),a=new R;for(let t=0;t<w;t++){let o=(t+1)%w,s=P[t],c=P[t+1];r(M[t],M[o],e[o],e[t],[s,F[t],c,F[o],c,n[o],s,n[t]],a.copy(i).multiplyScalar(1-.408*(T[t][2]+T[o][2])))}for(let e=0;e<w;e++)F[e]=n[e];M=e}for(let e=1;e<=C;e++){let t=h+(y-h)*(e/C+(e===C?0:(u(a+122+e)-.5)*.31/C)),n=Math.min((y-h)/C*.23,.44),r=1.03+.083*u(a+13+e)-.11*e/C;s&&y>7&&I(A(t-(y-h)/C*.45,r+.017,e+13,.19),.72+.4*u(a+e+41)),I(A(t-n,r,e,.183),(.78+.43*u(a+42+e))*(e===1?.78:1)),I(A(t,r-(e===C?.12+.24*u(a+319):.068),e,.17),1.12),e<C&&I(A(t+.084,r-.084-.086*u(a+e+421),e,.165),.41)}let ee=N.reduce((e,t)=>e.add(t),new L).multiplyScalar(1/w);ee.y-=.36;let te=M.reduce((e,t)=>e.add(t),new L).multiplyScalar(1/w);te.y+=.25;let ne=e=>[e.x*k,e.z*k];for(let e=0;e<w;e+=2){let t=(e+1)%w,n=(e+2)%w;r(ee,N[n],N[t],N[e],[...ne(ee),...ne(N[n]),...ne(N[t]),...ne(N[e])],j),r(te,M[e],M[t],M[n],[...ne(te),...ne(M[e]),...ne(M[t]),...ne(M[n])],j)}}}function n6(e,t,n,r,i,a){let o=t*61+n*1997+e*773;if(e===1||t<82||t%3||i.deck||i.cave||i.gap||i.works||i.ramp||i.loop||i.landing)return;let s=e=>w3(o+e),c=.45+.25*b3(t*.058+n)+.21*x3(t*.142+e);if(s(14)>c)return;let l=e===0,u=e===3,d=1+Math.floor(s(6)*(u?2:3)),f=(.38+s(43)**2*1.1)*(u?.69:1),p=new R([0xdca581,0,0xa9afa0,0xe5f6ff,0xb8b893,0xe2c9a3][e]),m=r(t,d),h=r(t,d+1),g=r(t+1,d+1),_=r(t+1,d),v=_.clone().sub(m);v.y=0,v.normalize();let y=new L(v.z,0,-v.x);y.negate();let b=2+Math.floor(3*s(34));for(let e=0;e<b;e++){let t=37*e,n=s(t+11),r=s(t+12),i=m.clone().multiplyScalar(1-Math.max(n,r)).addScaledVector(g,Math.min(n,r)).addScaledVector(n>r?_:h,Math.abs(n-r)),o=f*(e?.22+.53*s(t+5):1),c=o*(l?.44+.42*s(t+13):.76+.81*s(t+13)),d=(s(t+9)-.5)*.59,b=s(t+3)*2*S3,x=[],S=[],C=[],w=p.clone().multiplyScalar(.53+.75*s(t+10)),T=i.clone();T.y-=c*.61;let E=i.clone();E.y+=c*.96;for(let e=0;e<5;e++){let n=b+e*S3*.4,r=o*x3(n)*(.68+.43*s(t+16+e)),a=.67*o*b3(n),l=(e,t)=>{let n=i.clone().addScaledVector(v,r*t).addScaledVector(y,a*t);return n.y+=e*c+d*r,n};x.push(l(-.57,.87)),S.push(l(.28+.18*s(t+22+e),1)),C.push(l(.69+.24*s(t+29+e),.53+.2*s(t+25+e)))}let D=(e,n,r,i,o)=>{let c=s(t+92),l=s(t+93);a(e,n,r,i,[c,l,c+.35*Math.max(e.distanceTo(n),r.distanceTo(i)),l+.35*e.distanceTo(i)],w.clone().multiplyScalar(o))};for(let e=0;e<5;e++){let t=(e+1)%5;D(x[e],x[t],S[t],S[e],.44),D(S[e],S[t],C[t],C[e],.87),D(C[e],C[t],E,E,u?1.62:1.14),D(x[t],x[e],T,T,.29)}}}function r6(e,t,n,r,i){let a=e.id,o=a===3,s=a===5;if(a===1||t<100||t>e.length-121)return;let c=t+n*841+a*1613,l=e=>w3(c*17+e),u=.5+.26*b3(c*.069)+.19*x3(c*.117);if(l(22)>u+.19||s&&n<0&&l(33)<.76)return;let d=6+Math.floor(9*l(4));if(op[a].some(([e,n])=>t<=n&&t+d>=e))return;for(let r=t;r<=t+d;r++){let t=e.at(r);if(t.cave||t.ramp||t.landing||t.deck||t.works||t.gap||t.loop||n*t.k>.017||a===2&&r%610<76)return}let f=o?2:1+Math.floor(l(8)*(s?2:3)),p=(o?2.65:a===0?2.09:1.43)*(.36+.76*l(11)+.38*u),m=new R([0xeab18c,0,9213832,0xe6f6ff,0xadba83,0xe8d2a9][a]),h=(e,t,n,r,a)=>{let o=.21*(e.distanceTo(t)+r.distanceTo(n))*.5,s=.21*(e.distanceTo(r)+t.distanceTo(n))*.5;i(e,t,n,r,[0,0,o,0,o,s,0,s],m.clone().multiplyScalar(a))},g;for(let e=0;e<=4;e++){let n=t+Math.round(e*d/4),i=r(n,f),a=r(n,f+2),o=p*(e===0||e===4?.23:.72+.38*l(12+e)),s=(e,t)=>{let n=i.clone().lerp(a,e);return n.y+=t,n},c=.06+.24*l(34+e),u=[s(c,-1.61),s(c*.8,o*(.19+.23*l(43+e))),s(.26+.21*l(e+65),o*.81),s(.48+.29*l(71+e),o),s(.96,o*.31),s(.91,-1.61)];if(g)for(let e=0;e<6;e++){let t=(e+1)%6;h(g[e],g[t],u[t],u[e],[.39,.84,1.26,.81,.47,.25][e])}if(e===0||e===4){let[t,n,r,i,a,o]=e?u:u.slice().reverse();h(t,n,r,i,.73),h(t,i,a,o,.57)}g=u}}function i6(e,t){let n=e.id;return n===5&&t>86&&t<e.length-85||!op[n].some(([e,n])=>t>=e&&t<n)&&(e.at(t).dirt||t>145&&t<e.length-150&&Math.sin(t*.019)>.075)}var{sin:a6,cos:o6,abs:s6}=Math,c6=e=>s6(a6(e*1.421+3.62)*31977.312)%1;function l6(e=47){let t=new tt,n=[],r=[],i=[];for(let t=0;t<e;t++){let e=t*2.4,a=Math.sqrt(c6(t+12))*.43,o=(.58+.53*c6(t+91))*(1-a*.81),s=.21+.51*c6(t+29),c=t%9==0,l=.59+.49*c6(t+13),u=c?.009:.009+.014*c6(t+17),d=n.length/3,f=c?[0,.51,.81,.92,1]:[0,.55,1];for(let t=0;t<f.length;t++){let p=f[t],m=a+p*p*s,h=(c?o*1.45:o)*p-.08,g=c&&t===3?.023:u*(1-p*p);for(let i of[-1,1]){n.push(o6(e)*m-a6(e)*i*g,h,a6(e)*m+o6(e)*i*g);let a=l*(.14+p*.96)*(i===1?.93:1.06);c&&t>=2?r.push(1.43,1.09,.71):r.push(a*(.77+.46*p),a,a*.81)}let _=d+t*2;t&&(i.push(_-2,_-1,_),p<1&&i.push(_-1,_+1,_))}}return t.setAttribute(`position`,new b(n,3)),t.setAttribute(`color`,new b(r,3)),t.setIndex(i),t.computeVertexNormals(),t}function u6(e,t,n=!1,r=null){if(e.id===3)return null;let i=l6(n?14:r?35:47),a=r&&d6(),o=r&&f6(r,t),s=new pe({vertexColors:!0,side:2});s.onBeforeCompile=e=>{e.uniforms.tick=t,e.vertexShader=`uniform float tick;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     float gust=tick*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
     transformed.xz+=position.y*position.y*vec2(.095*sin(gust),.062*cos(gust*1.74));
   `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     normal=normalize(normal*.62+mat3(viewMatrix)*vec3(0.,.72,0.));
   `)};let c=new ht,l=new R([0xccaa67,0xb29855,6460748,0,7706948,0xb5b862][e.id]);return(t,r,u,d)=>{let f=[],p=[];for(let t=r;t<u;t++)if(!(e.at(t).deck||e.at(t).gap)&&!(t<89||t>e.length-90||e.at(t).cave||op[e.id].some(([e,n])=>t>=e&&t<n)))for(let r of[-1,1]){let i=t+r*1277,o=d?.[+(r>0)].ground;if(a&&o&&p6(e,r,t,i,o,p,c),!(c6(i)>.53+a6(t*.126+r)*.24))for(let a=0;a<(n?2:3);a++){let n=i*7+a,s=c6(n+21),u=t+s,d=9.29+(.04+.164*c6(n+81))*(e.id===5?18+5*a6(u*.033)+3*o6(u*.071):14.71),p=o?z.lerp(o(t,d),o(t+1,d),s)-.06:-.14;c.position.copy(e.roadside(u,d*r,p)),c.rotation.y=c6(n+1)*6.28;let m=.54+.59*c6(n+3);c.scale.set(m,.52+.79*c6(n+49),m),c.updateMatrix(),f.push([c.matrix.clone(),l.clone().multiplyScalar(.42+c6(n+31)*.76)])}}function m(e,n,r){if(!e.length)return;let i=new te(n,r,e.length);i.receiveShadow=!0,i.name=`grass`,i.userData.skipProbe=!0,e.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),t.add(i)}m(f,i,s),p.length&&m(p,a,o)}}function d6(){let e=[],t=[],n=[];for(let r=0;r<3;r++){let i=r*Math.PI/3;for(let a=0;a<3;a++){let o=a*.5-.5;for(let n of[0,1]){let s=o*(.82+.18*n),c=.21*Math.abs(o)+.05*n;e.push(s*o6(i)-c*a6(i),n,c*o6(i)+s*a6(i)),t.push(a*.5+2*r,n)}let s=e.length/3-2;a&&n.push(s-2,s,s+1,s-2,s+1,s-1)}}let r=new tt;return r.setAttribute(`position`,new b(e,3)),r.setAttribute(`uv`,new b(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function f6(e,t){let n=new pe({map:e,side:2,alphaTest:.26,alphaToCoverage:!0});return n.onBeforeCompile=e=>{e.uniforms.windClock=t,e.vertexShader=`uniform float windClock;varying float tipHeight;
`+e.vertexShader.replace(`#include <uv_vertex>`,`
    #include <uv_vertex>
    float viewIndex=floor(uv.x*.5);
    vec2 cell=vec2(mod(instanceColor.r+viewIndex,4.),floor(instanceColor.r*.25));
    vMapUv=(cell+vec2(uv.x-2.*viewIndex,1.-uv.y))*.25;
   `).replace(`#include <color_vertex>`,`
    #include <color_vertex>
    vColor.rgb=instanceColor.g*mix(vec3(.73,.96,.84),vec3(1.22,1.,.66),instanceColor.b);
   `).replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    tipHeight=position.y;
    float gust=windClock*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
    transformed.xz+=tipHeight*vec2(.065*sin(gust),.041*cos(gust*1.74));
    transformed.y*=1.-smoothstep(55.,81.,length(cameraPosition-instanceMatrix[3].xyz));
   `),e.fragmentShader=`varying float tipHeight;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     normal=normalize(normal*.37+mat3(viewMatrix)*vec3(0.,.81,0.));
   `).replace(`#include <opaque_fragment>`,`
     float backLight=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.47,.56,.64),vec3(1.31,1.24,1.09),tipHeight);
     outgoingLight+=diffuseColor.rgb*vec3(1.82,1.38,.42)*backLight*tipHeight;
     #include <opaque_fragment>
   `)},n}function p6(e,t,n,r,i,a,o){let s=e.id===2||e.id===4,c=e.id<=1,l=a6(.068*n+t*1.31)+.67*o6(n*.229+t),u=r*37;if(l<-.96||c6(u+6)>(s?.77:c?.42:.56)+.2*l)return;let d=c6(Math.floor(n/13)+t*467)>(s?.86:.67),f=2+Math.floor(2.6*c6(u+2)+Math.max(0,l));for(let r=0;r<f;r++){let s=u+r*141,f=c6(s+26),p=f<.28&&d?3:f<.59?0:c?2:f<.94?1:2,m=c6(s+51),h=10.23+c6(s+73)*(p===3?1.1:p===0?2.4:4.3),g=z.lerp(i(n,h),i(n+1,h),m),_=(.74+.82*c6(s+92))*(1+l*.14),v=[.84,1.43,1.39,.54][p]*_,y=[1.21,1.24,1.68,.68][p]*_;o.position.copy(e.roadside(n+m,t*h,g-.08*v-.025)),e.id===5&&o.position.y<-2.93||(o.rotation.y=c6(s+101)*6.283,o.scale.set(y,v,y),o.updateMatrix(),a.push([o.matrix.clone(),new R(4*p+Math.floor(4*c6(s+33)),.81+c6(s+47)*.67,c?.66+c6(s)*.34:.45*c6(s))]))}}var{sin:m6,cos:h6,PI:g6}=Math,_6=e=>Math.abs(Math.sin(e*41.51+1.787)*65342.212)%1;function v6(e=0){let t=[0,.95,-.63][e],n=[4.6,6.7,2.68][e],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=n=>new L(.19*m6(n*.29)+t*(n/20)**2,n,.27*m6(n*.18+e));function f(e,t,n,s,c,l){let u=t.clone().sub(e).normalize(),d=new L(0,0,1).cross(u).normalize(),f=u.clone().cross(d);for(let u=0;u<=c;u++){let p=2*g6*u/c;for(let o of[0,1]){let m=o?t:e,h=o?s:n;r.push(...m.clone().addScaledVector(d,h*h6(p)).addScaledVector(f,h*m6(p)).toArray()),i.push(u/c,m.y*.35),a.push(l*.95,l,l*.78)}let m=r.length/3-4;u&&o.push(m,m+2,m+1,m+1,m+2,m+3)}}for(let e=0;e<10;e++){let t=e=>.042+.41*(1-e/10)+.39*Math.exp(-e*3);f(d(e*2),d(e*2+2),t(e),t(e+1),9,1.18+.43*_6(e))}for(let e=0;e<6;e++){let t=e*2.4;f(d(1.94),new L(h6(t)*1.7,0,m6(t)*1.7),.24,.1,5,1.06)}let p=[[.64,.014,.99,.37],[.3,.414,.646,.782],[.64,.41,.98,.837]];function m(e,t,n,r,i,a,o,d){let[f,m,h,g]=p[o%3],_=s.length/3;for(let o=0;o<3;o++){let p=o*.5;for(let o of[-1,1]){let u=o*r;s.push(e.x+h6(t)*p*n-m6(t)*u*h6(a),e.y+p*i-.13*n*m6(p*g6)+u*m6(a),e.z+m6(t)*p*n+h6(t)*u*h6(a)),c.push(o<0?f:h,1-g+p*(g-m));let _=d*(.48+.68*p);l.push(1.14*_,_,.82*_)}let v=_+2*o;o&&u.push(v-2,v-1,v,v,v-1,v+1)}}for(let r=0;r<15;r++){let i=r/15,a=n+(19.8-n)*i,o=r<11?7:5;for(let n=0;n<o;n++){let s=17*r+n+e*301,c=r*2.39996+n*2*g6/o+_6(s)*.45,l=(.68+4.19*(1-i)**.76)*(.75+.42*_6(s+102))*(1-t*.2*h6(c))*(e===2?.82:1),u=d(a+_6(s+71)*.78),p=l*(.49*i-.29+.07*t+.31*_6(s+22)),h=(.62+1.07*i)*(.62+.88*_6(s+88))*(1.05+.32*h6(c)),g=u.clone().add(new L(h6(c)*l*.56,p*.48-.24,m6(c)*l*.56));n%2==0&&r<10&&f(u,g,.094,.024,4,.74),m(u,c,l,l*.43,p,_6(s)*.64-.32,s,h);for(let e of[-1,1])m(u.clone().lerp(g,.7),c+e*(.39+.28*_6(s+12)),l*.71,l*.3,p*.57+.21,e*(.52+.63*_6(s+5)),s+1,h)}}let h=(e,t,n,r)=>{let i=new tt;return i.setAttribute(`position`,new b(e,3)),i.setAttribute(`uv`,new b(t,2)),i.setAttribute(`color`,new b(n,3)),i.setIndex(r),i.computeVertexNormals(),i};return[h(r,i,a,o),h(s,c,l,u)]}function y6(e){if(e.byteLength!==22976)throw Error(`Unexpected fern geometry size`);let t=new tt;for(let[n,r,i,a]of[[`position`,0,1695,3],[`normal`,6780,1695,3],[`uv`,13560,1130,2]])t.setAttribute(n,new ce(new Float32Array(e,r,i),a));return t.setIndex(new ce(new Uint16Array(e,18080,2448),1)),t}function b6(e,t,n,r){if(!t)return null;let i=r?.key===`bole`;function a(e,t){let n=new tt;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setIndex(new ce(t,1)),n}let o=[0,1,2].map(e=>{let[t,n]=v6(e),o=a(n,n.index.array.filter((e,t)=>t%36<12)),s=a(t,t.index.array.slice(0,540)),c=new Uint16Array(n.attributes.position.count);for(let e=0;e<c.length;e+=6)c.set([e,e+1,e+4,e+4,e+1,e+5],e);return{wood:t,needles:n,distant:o,trunk:s,shadow:a(n,c),...i?x6(r,e):{}}}),s=!t.data,c=s?null:y6(t.data),l=i?new Ee({map:r.map,normalMap:r.normalMap,roughness:.84,color:0xeed9c2}):new pe({map:t.bark,vertexColors:!0});function u(t,r){let i=new pe({map:t,side:2,alphaTest:r?.38:.21,vertexColors:!r,alphaToCoverage:!0});return i.customProgramCacheKey=()=>r?`fern`:`fir`,i.onBeforeCompile=t=>{t.uniforms.windTime=n,t.uniforms.sunAxis={value:new L(...en[e.id]).normalize()},t.vertexShader=`uniform vec3 sunAxis; varying float exposureToSun; varying float sunGap;uniform float windTime;varying vec2 growth;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
       #include <begin_vertex>
       // Round the crown using its radial distance from the trunk.
       vec3 branch=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
       float sunSide=dot(branch,sunAxis)*inversesqrt(dot(branch,branch)+.32);
       exposureToSun=smoothstep(-.7,1.,sunSide+clamp(position.y*.057,0.,1.)*.68-.27);
       vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
       vec2 key=crown.xz-crown.y*sunAxis.xz/max(.22,sunAxis.y);
       // Project broken patches of sun across adjacent branches. A
       // vertex field preserves the spray atlas and the alpha-test budget.
       sunGap=smoothstep(-.85,.91,sin(key.x*.76+key.y*.49)+.59*sin(key.y*1.37-key.x*.31)+.27*sin(key.x*2.67));
       growth=vec2(fract(dot(instanceMatrix[3].xz,vec2(.193,.337))),clamp(position.y*.057,0.,1.));
       float wave=windTime*1.45+instanceMatrix[3].x*.29+instanceMatrix[3].z*.099;
       transformed.x+=sin(wave+position.z*.38)*position.y*${r?`.097`:`.0039`};
       transformed.y+=sin(wave*1.57+position.x*.63)*length(position.xz)*.024;
     `),t.fragmentShader=`varying float exposureToSun;varying float sunGap;varying vec2 growth;
`+t.fragmentShader.replace(`#include <normal_fragment_begin>`,`
       #include <normal_fragment_begin>
       normal=normalize(normal*.46+mat3(viewMatrix)*vec3(0.,.8,0.));
     `).replace(`#include <opaque_fragment>`,`
       vec3 palette=mix(vec3(.56,.78,.96),vec3(1.34,1.03,.63),growth.x);
       outgoingLight*=palette*mix(${r?`.83`:`.42`},1.32,growth.y);
       outgoingLight+=diffuseColor.rgb*vec3(.09,.14,.17);
       outgoingLight*=mix(vec3(.59,.68,.82),vec3(1.44,1.30,1.04),exposureToSun);
       outgoingLight*=mix(vec3(.48,.62,.78),vec3(1.59,1.33,1.09),sunGap);
       float transmission=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),4.);
       outgoingLight+=diffuseColor.rgb*vec3(3.42,2.12,.64)*transmission*(.34+growth.y)*(.41+.96*sunGap);
       float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
       outgoingLight+=diffuseColor.rgb*rim*vec3(.54,.47,.23);
       #include <opaque_fragment>
     `)},i}let d=u(t.sprays,!1),f=c&&u(t.fern,!0),p=new ht;return(t,n,r,i)=>{let{wood:a,needles:u,distant:m,trunk:h,shadow:g}=o[Math.floor(_6(n+e.id)*o.length)],_=[],v=[],y=e.id===4,b=s?y?12:17:y?6:10;for(let t=n;t<r;t++){if(e.at(t).cave||op[e.id].some(([e,n])=>t>=e&&t<n))continue;let n=t<88||t>e.length-87;for(let r of[-1,1]){let a=r*373+t+e.id*997;function o(n,o,s,c,l){let u=_6(a+12)*.77;if(i){let{ground:e}=i[+(r>0)];s=z.lerp(e(t,o),e(t+1,o),u)-(n===v?.09:.47)}p.position.copy(e.roadside(t+u,r*o,s)),p.rotation.set((_6(a+7)-.5)*.085,_6(a+34)*6.28,(_6(a+8)-.5)*.144),p.scale.set(c,l,c*(.86+.28*_6(a+6))),p.updateMatrix(),n.push([p.matrix.clone(),new R().setHSL(.176+.188*_6(a+10),.15+_6(a+19)*.21,.43+.41*_6(a+33))])}let l=Math.floor(a/b),u=.5+.5*m6(t*.056+r*1.96);if(!n&&a-l*b===Math.floor(b*_6(l+384))){let e=.49+.38*u+.82*_6(a+31);o(_,12.81+_6(a)*5,-1.16,.63+_6(a+4)*.49,e)}if(!s&&y&&a%7==0&&Math.sin(t*.031+r*1.7)>-.59&&o(_,21+_6(a+2)*3,-2,.97+.86*_6(a+6),1.18+_6(a+3)*.72),c&&!n&&_6(a+63)<(.08+.46*u)*(y?1:.5)){let e=(2.08+_6(a+9)*5.1)*(.68+.49*u);o(v,10.76+_6(a+5)*2.47,-.23,e,e)}}}function x(e,n,r,i,o){if(!e.length)return;let c=new te(n,r,e.length);c.name=i,c.userData.skipProbe=s||i===`fern`,i===`timber`&&(c.userData.lod={near:a,far:h}),i===`evergreen`&&(c.userData.lod={near:u,far:m,shadow:g}),e.forEach(([e,t],n)=>{c.setMatrixAt(n,e),c.setColorAt(n,t)}),c.castShadow=o,c.receiveShadow=!0,t.add(c)}x(_,a,l,`timber`,!0),x(_,u,d,`evergreen`,!0),x(v,c,f,`fern`,!1)}}function x6(e,t){let{geometry:n,far:r}=e,i=n.clone(),a=i.attributes.position,o=[0,.95,-.63][t],s=[0,.02,.04,.06,.105,.15,.15,.24,.29,.33],c=[0,-.02,-.01,-.01,-.03,-.05,-.15,-.235,-.35,-.42];for(let e=0;e<a.count;e++){let n=Math.max(0,a.getY(e)*.5),r=Math.floor(n),i=a.getY(e)*1.155,l=e=>z.lerp(e[r],e[r+1],n-r);a.setXYZ(e,2.12*(a.getX(e)-l(s))+.19*m6(i*.29)+o*(i/20)**2,i,2.12*(a.getZ(e)-l(c))+.27*m6(i*.18+t))}i.computeBoundingBox(),i.computeBoundingSphere();let l=new tt;for(let[e,t]of Object.entries(i.attributes))l.setAttribute(e,t);return l.setIndex(r.index),{wood:i,trunk:l}}function S6(){let e=[],t=[],n=[];for(let r=0;r<16;r++){let i=e.length/3,a=5.4*((r%8+.5)/8-.5),o=r%4,s=Math.floor(r/4);for(let n of[0,1])for(let i of[0,1]){let c=(i-.5)*5.4;e.push(...r<8?[c,n*5.4,a]:[a,n*5.4,c]),t.push((o+i)*.25,(s+1-n)*.25)}n.push(i,i+1,i+2,i+2,i+1,i+3)}let r=new tt;return r.setAttribute(`position`,new b(e,3)),r.setAttribute(`uv`,new b(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function C6(e,t,n){if(e.id!==5||n?.key!==`strand`)return null;let{geometry:r,far:i,map:a,normalMap:o,leaves:s}=n,c=new Ee({map:a,normalMap:o,roughness:.87}),l=S6(),u=new pe({map:s,side:2,alphaTest:.24,alphaToCoverage:!0});u.onBeforeCompile=e=>{e.uniforms.breeze=t,e.vertexShader=`uniform float breeze; varying vec3 crown;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     crown=mat3(instanceMatrix)*position/length(instanceMatrix[1].xyz);
     float phase=instanceMatrix[3].x*.43+instanceMatrix[3].z*.11+1.7*breeze;
     transformed.x+=.004*position.y*position.y*sin(phase+position.z*.51);
     transformed.y+=.013*position.y*sin(phase*1.71+position.x*1.4);
   `),e.fragmentShader=`varying vec3 crown;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
     #include <normal_fragment_begin>
     vec3 radial=normalize(vec3(crown.x,.75+crown.y*.29,crown.z));
     normal=normalize(mat3(viewMatrix)*radial);
   `).replace(`#include <opaque_fragment>`,`
     float lightThrough=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.51,.63,.61),vec3(1.18,1.14,.9),smoothstep(.8,4.5,crown.y));
     outgoingLight+=diffuseColor.rgb*vec3(1.7,1.32,.52)*lightThrough;
     #include <opaque_fragment>
   `)};let d=new ht;return(t,n,a,o)=>{let s=[];for(let t=n;t<a;t++)if(!(t<88||t>e.length-90||e.at(t).cave||e.at(t).deck||e.at(t).gap||op[5].some(([e,n])=>t>=e&&t<n)))for(let n of[-1,1]){let r=t+n*483;if(r%13!=0||_6(r+5)<(n>0?.16:.63))continue;let i=13.6+2.53*_6(r+4),a=o[+(n>0)].ground(t,i);if(d.position.copy(e.roadside(t,n*i,a-.32)),d.position.y<-3.05)continue;d.rotation.set(0,6.28*_6(r+11),0);let c=1.1+_6(r)*.83;d.scale.set(c,c*(.85+_6(r+1)*.43),c),d.updateMatrix(),s.push(d.matrix.clone())}if(s.length)for(let[e,n,a]of[[r,c,`timber`],[l,u,`evergreen`]]){let o=new te(e,n,s.length);s.forEach((e,t)=>o.setMatrixAt(t,e)),o.name=a,o.userData.lod={near:e,far:e===r?i:e,shadow:e===r?i:e},o.receiveShadow=!0,t.add(o)}}}var w6=new URL(`weathering-CmQR1emi.png`,import.meta.url).href,T6=`https://cdn.jsdelivr.net/gh/fdx5/wreckfang@1fc1df0429c0b6ebcb01a77776be5947ea542143/assets/flora-BAn4sc2v.webp`;function E6(e,t,n){let r=[],i=[],a=[],o=t===2||t===3||t===4,c=[[-134,-103],[-83,-43],[-56,-17],[-48,.14],[-35,.32],[-28,.44],[-25,.53],[-18,.61],[-13,.73],[-6,.86],[0,1],[36,1]];for(let e=0;e<2;e++)for(let n=0;n<=896;n++){let s=n*2*Math.PI/896,l=n=>Math.sin(n*s+n*3.1*e+t),u=648+e*104+l(5)*23+l(8)*21+l(47)*4+l(131)*2,d=l(8)+l(13)*.55+l(19)*.37,f=Math.abs(l(37)+.53*l(64)+.34*l(91)+.21*l(213)),p=t===5,m=((t===5?Math.max(-37,83*Math.tanh(d*1.5)-23+l(47)*8.37-11*f):o?(t===3?143:113)+53*d+l(72)*9-25*f:51+51*Math.tanh(d*2.6)+l(29)*4-f*6)+e*(t===5?4:32)+l(187)*1.75)*(t===1?.41:1);for(let e=0;e<c.length;e++){let[t,d]=c[e],h=Math.max(0,1-Math.abs(d-.44)*1.78),g=u+t-(o||p?38:0)*(1-Math.max(0,d))+l(11+e*3)*(e<5?5:1.2)-h*(8*f+5*l(113)),_=e<3?d:d*m+l(43+e*3)*1.58-h*f*4,v=r.length/3,y=c.length;r.push(298+g*Math.cos(s),_,-123+g*Math.sin(s)),a.push(n*81/896,_*.019+t*.015),n&&e&&i.push(v-1-y,v-y,v,v-1-y,v,v-1)}}let l=new tt;l.setAttribute(`position`,new b(r,3)),l.setAttribute(`uv`,new b(a,2)),l.setIndex(i),l.computeVertexNormals();let u=new s({side:2,uniforms:{rock:{value:(U.vault||U.rocks_ground_05).map},hue:{value:new R([0xa05939,8735030,3360339,0x9fc7e2,4547666,2520151][t])},haze:{value:e.fog.color},zone:{value:t},lightAxis:{value:n}},vertexShader:`
 varying vec2 coord;
 varying vec3 world,n;
 void main(){
 coord=uv;world=position;n=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec2 coord;
 varying vec3 world,n;
 uniform sampler2D rock;
 uniform vec3 hue,haze,lightAxis;uniform float zone;
 void main(){
  float d=distance(cameraPosition,world);
  float grain=texture2D(rock,coord).r;
  float bands=texture2D(rock,coord*vec2(.37,2.1)+.068*grain).r*3.-.38;
  vec3 facet=normalize(n)*(gl_FrontFacing?1.:-1.);
  float sun=dot(facet,lightAxis);
  vec3 face=hue*(.34+.46*sun+grain*1.57+.23*bands);
  if(zone==3.){
     vec2 rockUV=vec2(coord.x*1.86+world.y*.007,world.y*.0142);
     float valley=texture2D(rock,rockUV*vec2(1.,.52)).r;
     float fractures=texture2D(rock,rockUV*vec2(3.4,1.41)+valley*.16).g;
     float apron=1.-smoothstep(13.,96.,world.y);
     float deposit=smoothstep(.34,.69,.21*abs(n.y)+valley*.89+fractures*.49+.61*apron);
     face=mix(vec3(.07,.105,.16)*(.59+1.66*grain),vec3(.69,.82,.93),deposit)*(.59+fractures*.54+sun*.18);
  }else if(zone==5.){
     face=mix(vec3(.24,.21,.16),vec3(.035,.146,.075),smoothstep(-1.,6.,world.y+grain*3.))*(grain*1.4+.65+sun*.32);
  }
  // A second, anisotropic scale breaks up repeated strata and deepens gullies.
  vec2 veinUV=coord*vec2(.71,2.18)+vec2(.05,.14)*grain;
  vec2 cuts=texture2D(rock,veinUV).rg;
  float shelf=smoothstep(.24,.6,abs(n.y)+.26*cuts.y);
  float exposure=clamp(grain+cuts.x*.77+sun*.26,.0,1.);
  face*=.66+.59*exposure+.14*shelf;
  if(zone==0.||zone==1.){
    float seam=sin(world.y*.32+cuts.y*1.72+coord.x*.382);
    face*=mix(vec3(.67,.57,.49),vec3(1.36,1.18,1.01),smoothstep(-.84,.83,seam));
    face+=vec3(.19,.09,.032)*shelf;
  }
  if(zone==2.||zone==4.){
    float treeline=1.-smoothstep(24.,126.,world.y+grain*26.);
    face=mix(face,vec3(.035,.125,.074)*(.33+exposure*1.9),treeline*shelf);
  }
  float mass=texture2D(rock,world.xz*.014+world.y*.008).g;
  float crags=texture2D(rock,vec2(coord.x*3.4,world.y*.021+cuts.g*.3)).r;
  float folds=smoothstep(.14,.53,crags*.77+mass*.6+cuts.r*.49);
  face*=mix(.61,1.44,folds);
  if(zone==5.)face=mix(face,vec3(.105,.087,.065)*(.61+folds),.83*(1.-smoothstep(.09,.49,shelf+mass*.46)));
  float distanceFog=smoothstep(139.,798.,d);
  float sunward=pow(max(0.,dot(normalize(world-cameraPosition),lightAxis)),6.);
  float rim=smoothstep(.21,.84,sun+.31*(cuts.x-.32));
  vec3 key=mix(vec3(1.26,1.03,.76),vec3(1.,1.12,1.18),step(1.5,zone));
  face*=mix(vec3(.46,.56,.71),key*1.31,rim);
  if(zone==5.){
    float surf=1.-smoothstep(-3.,1.6,world.y+cuts.y*2.);
    face=mix(face,vec3(.74,.83,.78),.63*surf);
  }
  float dust=1.-smoothstep(-44.,62.,world.y);
  float weight=clamp(.113+.143*dust+.37*distanceFog,.11,.74);
  vec3 lit=mix(face,haze*(.56+.24*distanceFog),weight*(zone==3.?.84:1.));
  lit+=haze*sunward*(.12+.27*distanceFog);
  float altitude=smoothstep(4.,97.,world.y-cameraPosition.y);
  vec3 lowerHaze=haze*mix(vec3(.93,.94,.98),vec3(.39,.47,.57),altitude);
  if(zone==2.) {
     float deck=smoothstep(.05,.22,normalize(world-cameraPosition).y);
     lowerHaze*=mix(vec3(.88,.92,.97),vec3(.24,.33,.45),deck);
     lit=mix(lit,face*vec3(.64,.82,1.1)+lowerHaze*.26,.65*deck);
  }
  lit=mix(lit,lowerHaze,smoothstep(559.,888.,d)*(.93-.28*altitude));
  gl_FragColor=vec4(lit,1.);
  #include <colorspace_fragment>
 }`}),d=new B(l,u);d.layers.enable(2),d.matrixAutoUpdate=!1,e.add(d)}var{sin:eb,cos:tb,PI:nb}=Math,rb=e=>Math.abs(eb(e*7.233+4.274)*7832.575)%1;function ib(e,t,n,r,i,a=!1){let o=t.id===5;if(!o&&t.id!==1)return;let s=[[],[],[],[]],c=[],l=new pe;l.onBeforeCompile=e=>{e.uniforms.weatherMap={value:i},e.uniforms.concrete={value:(U.concrete||U.rocks_ground_05).map},e.uniforms.localTime=n,e.vertexShader=`varying vec3 site; varying vec2 panelSize; varying vec2 tex;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
  #include <begin_vertex>
  site=(instanceMatrix*vec4(position,1.)).xyz;
  panelSize=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
  tex=uv;
 `),e.fragmentShader=`varying vec3 site; varying vec2 panelSize; varying vec2 tex;uniform sampler2D weatherMap,concrete;uniform float localTime;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
   float rust=texture2D(weatherMap,vec2(dot(site.xz,vec2(.123,.086)),site.y*.033)).r;
   float vertical=1.-abs(inverseTransformDirection(normal,viewMatrix).y);
   outgoingLight*=.58+.57*smoothstep(.04,.32,rust)+.28*smoothstep(.1,.83,tex.y);
   float span=max(fwidth(site.y),.001);
   if(${o?`false`:`true`} && panelSize.x>5. && panelSize.y>5. && vertical>.7){
      vec2 q=tex*max(vec2(1.),floor(panelSize/vec2(2.28,3.51)));
      vec2 frame=abs(fract(q)-.5);
      float intensity=fract(37.23*fract(dot(floor(q),vec2(.31,.156))));
      float border=max(frame.x,frame.y*1.5);
      outgoingLight*=.73+.27*smoothstep(.26,.38,border);
      outgoingLight*=.81+.19*smoothstep(.026,.088,fract(tex.y*panelSize.y*.289));
      float window=(1.-smoothstep(.265,.315,border))*(1.-smoothstep(.48,1.9,span));
      vec3 slab=texture2D(concrete,tex*panelSize*.18).rgb;
      outgoingLight*=.4+3.6*slab;
      float panes=smoothstep(.018,.059,min(abs(fract(q.x*4.)-.5),abs(fract(q.y*3.)-.5)));
      float warmth=step(.76,intensity)*(.72+.44*rust);
      vec3 glazing=mix(vec3(.016,.034,.056)*(.56+intensity*1.85),vec3(1.21,.54,.197),warmth);
      glazing+=vec3(.13,.17,.19)*smoothstep(.39,.59,fract(q.y))*(.2+intensity);
      outgoingLight=mix(outgoingLight,glazing*(.18+.82*panes),window);
      outgoingLight*=.52+.48*smoothstep(.0,.082,abs(fract(q.x)-.164));
   }
   if(panelSize.y>11. && panelSize.x<5.){
     float seam=abs(fract(site.y*.32)-.5);
     outgoingLight*=1.-.52*(1.-smoothstep(.018,.052,seam))*(1.-smoothstep(.1,.7,span));
   }
   if(vColor.r>.96&&vColor.g<.24)outgoingLight+=vec3(4.,.29,.025)*smoothstep(-.48,.12,sin(localTime*3.9+site.x*.21));
   #include <opaque_fragment>
 `)};let u=new ht;function d(e,t,n,r,i,a,o,c,l=0,d=0){u.position.set(t,n,r),u.rotation.set(0,l,d,`YXZ`),u.scale.set(i,a,o),u.updateMatrix(),s[e].push([u.matrix.clone(),new R(c)])}let f=(e,t,n,r,i,a)=>d(1,e,t,n,r,i,r,a),p=(e,t,n,r,i,a,o,s=0)=>d(0,e,t,n,r,i,a,o,s),m=4869460,h=9733750;function g(e,t,n,r){let i=0xe79831,o=(i,a,o,s,c,l,u=0,f=0)=>d(0,e+i*tb(r)+f*eb(r),t+a,n-i*eb(r)+f*tb(r),o,s,c,l,r,u);function s(e,t,n,r,i,a,s=0){o((e+n)*.5,(t+r)*.5,Math.hypot(n-e,r-t),i,i,a,Math.atan2(r-t,n-e),s)}for(let e of[-1,1]){for(let t of[-1,1])o(t,-25,.26,54,.26,i,0,e);let t=a?8:4;for(let n=a?-48:-52;n<0;n+=t)s(-1,n,1,n+t,.16,i,e),s(1,n,-1,n+t,.16,i,e),o(0,n,2.12,.18,.18,m,0,e);o(12,0,54,.21,.21,i,0,e);for(let t=-15;t<39;t+=3)s(t,0,t+1.5,1.65,.13,i,e),s(t+1.5,1.65,t+3,0,.13,i,e);s(e*1.65,1,0,9,.27,i)}o(12,1.65,54,.22,1.92,i);for(let e of[-14,19,38])s(0,9,e,1.65,.105,m);o(-12,.7,5.1,3,2.6,m),o(2,-1.3,2.9,2.3,2.7,i),o(2,-1.1,3,1.34,2.78,2508378);for(let e of[21.7,22.3])o(e,-5.6,.079,11,.079,m);o(22,-11.33,1.04,1.12,.81,i);for(let e of[-15,39])o(e,2.06,.5,.54,.56,0xff340d)}let _=(o?47:24)*(a?2:1);for(let e=0;e<t.length;e+=_)for(let n of[-1,1]){if(t.at(e).deck)continue;let i=e+n*322,s=t.roadside(e,n*(o?65+rb(i)*96:44+rb(i)*105)),{x:l,z:u}=s,_=1/0;for(let e=0;e<t.length;e+=8){let n=t.frames[e].p;_=Math.min(_,(n.x-l)**2+(n.z-u)**2)}if(_<1444||c.some(e=>(l-e.x)**2+(u-e.z)**2<(o?47:25)**2))continue;c.push(s);let v=t.at(e).p.y,y=rb(i+9)*nb;if(!o&&c.length%9==1&&g(l,v+35+11*rb(i+63),u,y),o){if(rb(i+4)<.46)continue;let e=6+rb(i+20)*21;for(let t=0;t<(a?3:7);t++){let n=e*(1-t*.112),r=10+rb(i+t)*11;d(3,l+eb(t*2.4)*t*2.3,-6,u+tb(t*2.4)*t*2.3,r/2.51,(n+6)/1.872,r*.41,0xe5dbcb,y+t)}if(c.length%3==0){d(2,l,e+3,u,6,18,6,0xfaf4db),f(l,e-2.3,u,6.12,.92,8550507),f(l,e-1.72,u,5.95,.32,0xbcb098);for(let t=0;t<4;t++){let n=.12+t*3.42,r=3-1.62*(n+6)/18;for(let t=0;t<4;t++){let i=t*nb/2,a=r-.054;p(l+a*eb(i),e+n,u+a*tb(i),.55,1.32,.26,2109499,i),p(l+a*eb(i),e+n-.67,u+a*tb(i),.81,.14,.52,0xc6c0ac,i)}}f(l,e+8,u,4.1,2.1,0xc63519),f(l,e+11.46,u,3.94,.55,0xfaf4db);for(let t=0;t<12;t++){let n=t*nb/6,r=(t,r,i,a,o,s=n)=>p(l+t*eb(s),e+r,u+t*tb(s),i,a,.095,o,s);r(1.55,13.08,.107,1.86,m),r(2.53,12.86,.091,1.26,m);for(let e of[12.85,13.48])r(2.45,e,1.34,.068,m,n+nb/12)}f(l,e+12,u,5.4,.55,m),f(l,e+13,u,3.1,1.6,2307915),d(2,l,e+14.5,u,4.8,1.5,4.8,0xc63519),f(l,e+15.46,u,.62,.42,m),f(l,e+15.78,u,.48,.38,0xff4517),f(l,e+16.81,u,.083,1.72,m)}continue}let b=v+8+rb(i+7)*21,x=[6906718,9395784,4670788,6841449][c.length%4];if(p(l,b-4-(b+39)*.5,u,16+5*rb(i),b+39,17,x,y),p(l,b-4,u,21,.56,18,m,y),!a)for(let e of[-1,1]){let t=e*8.79*eb(y),n=e*8.79*tb(y);for(let e of[b-3.61,b-2.99,b-2.48])p(l+t,e,u+n,21,.094,.1,h,y);for(let e=-5;e<=5;e++){let r=l+t+2*e*tb(y),i=u+n-2*e*eb(y);p(r,b-3.05,i,.082,1.32,.089,m,y),e%4==0&&f(r,b-17,i,.22,27,h)}}for(let e=-1;e<=1;e++){let t=l+tb(y)*e*6,n=u-eb(y)*e*6,o=b+rb(i+e*9)*23;if(f(t,(b+o)*.5-2,n,2.5,o-b+4,e?h:x),!a)for(let e of[0,2.8,5.6])f(t,o-e,n,3.26,.45,m);e||(f(t,o-1.45,n,2.56,1.96,0xca4c28),f(t,o+.37,n,.68,.49,0xff3811),c.length%3==1&&r.push(new L(t,o+.75,n)))}let S=10.1*(rb(i+11)>.5?1:-1),C=(e,t,n,r,i,a)=>{d(1,l+tb(y)*e+eb(y)*S,b+t,u-eb(y)*e+tb(y)*S,n,r,n,a,y,i?nb*.5:0)},w=-6.7-3.2*rb(i+84);for(let e of[-1,1]){let t=e<0?0xa55529:h,n=w+1.15*e;C(0,n,.97,17.9,!0,t),C(e*8.65,n-6.6,1.02,13.7,!1,t),C(e*8.65,n-.93,1.24,.32,!1,m),C(e*8.65,n-12.96,1.24,.43,!1,m);let r=e*8.65,i=S*.81;d(1,l+tb(y)*r+eb(y)*i,b+n-13.19,u-eb(y)*r+tb(y)*i,1.04,4.5,1.04,t,y-nb*.5,nb*.5)}if(!a)for(let e of[-1,1]){let t=e*11.2*eb(y),n=e*11.2*tb(y);d(1,l+t,b-7,u+n,1.1,26,1.1,0x9f522d,y,nb*.5);for(let e of[-1,1])p(l+t+e*9*tb(y),b/2-19,u+n-e*9*eb(y),.6,b+31,.62,m,y)}}if(!o&&(p(298,-27,-120,1970,2,1970,7031606),!a)){let e=[-126,75,258,460,658],t=-212,n=(e,t,n,r=m)=>{let i=new L(...e),a=new L(...t);u.position.lerpVectors(i,a,.5),u.scale.set(n,i.distanceTo(a),n),u.quaternion.setFromUnitVectors(u.up,a.sub(i).normalize()),u.updateMatrix(),s[0].push([u.matrix.clone(),new R(r)])};for(let[r,i]of e.entries()){let a=(e,n)=>{let r=1.26+5.2*((64-e)/92)**2;return[i+(n%4<2?r:-r),e,t+(n%3==0?r:-r)]};for(let e=-28;e<64;e+=11.5)for(let t=0;t<4;t++){let r=(t+1)%4;n(a(e,t),a(e+11.5,t),.38),n(a(e,t),a(e+11.5,r),.185),n(a(e,r),a(e+11.5,t),.185),n(a(e,t),a(e,r),.235)}for(let a of[49,61]){let o=a===61?8:11;p(i,a,t,.82,.51,2*o,h);for(let s of[-1,1]){let c=t+o*s;if(n([i,a+3,t],[i,a,c],.23,h),f(i,a-1.44,c,.51,2.88,3496022),!r)continue;let l=i-e[r-1],u=e=>[i-e*l,a-2.88-33*e*(1-e),c];for(let e=0;e<12;e++)n(u(e/12),u((e+1)/12),.116,2368554)}}p(i,64,t,3,.43,3,h),f(i,64.6,t,.62,1.04,0xff2b0a)}}let v=[new ye,new oe(.5,.5,1,a?6:9),new oe(.23,.5,1,8)];s.forEach((t,n)=>{if(!t.length){v[n]?.dispose();return}n===3&&(v[n]=mu(`granite`,uu.granite));let r=n===3?yu(`granite`,0xc2a788,.82,1.35):l;n===3&&(r.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rockPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rockPos=(instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 rockPos;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
       #include <map_fragment>
       vec3 mottling=texture2D(map,rockPos.xz*.131+rockPos.y*.074).rgb;
       float ledge=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
       diffuseColor.rgb*=.51+1.63*mottling;
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.12,.037)*(.53+mottling.r*2.),smoothstep(.24,.77,ledge+.41*mottling.r)*smoothstep(-1.,4.,rockPos.y));
       diffuseColor.rgb*=.41+.59*smoothstep(-2.8,-.84,rockPos.y+mottling.g*.81);
     `)});let i=new te(v[n],r,t.length);t.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),i.name=`district`,i.userData.skipProbe=a,e.add(i)})}function ab(e,t,n,r,i){let a=t.id===3,o=t.id===5;if(t.id<2)return;let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let e=0;e<r.length;e+=3){if(rb(e+7)>(a?.53:.83))continue;d.fromArray(n,r[e]*3),f.fromArray(n,r[e+1]*3),p.fromArray(n,r[e+2]*3);let t=d.clone().lerp(f,rb(e+1)).lerp(p,rb(e+9)*.75);if(t.y<(o?.4:-5)||t.y>(a?42:o?84:106))continue;let i=new L().crossVectors(f.sub(d),p.sub(d));if(i.y<(o?.28:.36)*i.length()||i.y<6)continue;let m=.5+.3*eb(.071*t.x+.035*t.z)+.2*eb(t.z*.13);if(rb(e+29)>.4+m)continue;let h=1+Math.min(3,Math.floor(i.y*m/(o?41:73)));for(let n=0;n<h;n++){let r=e+17971*n;if(n){let e=Math.sqrt(rb(r+57)),n=rb(r+29);if(t.copy(d).addScaledVector(f,e*(1-n)).addScaledVector(p,e*n),t.y<(o?.4:-5))continue}let i=(o?4.1:6)*(.69+1.34*rb(r+20)+.54*m)*(n?.72:1),h=o||!a&&rb(e+27)>.89,g=(h?.85:.43)+rb(r+47)*.32,_=s.length/3;for(let[e,n]of[[0,0],[1,0],[1,1],[0,1]]){s.push(t.x,t.y-i*.135,t.z);let a=rb(r)>.5?1-e:e;c.push((h?830+a*420:441+a*349)/1254,1-(414-n*411)/1254),l.push((e-.5)*i*g,n*i,n,rb(r+13))}u.push(_,_+1,_+2,_,_+2,_+3)}}let m=new tt;m.setIndex(u);for(let[e,t,n]of[[`position`,s,3],[`uv`,c,2],[`offset`,l,4]])m.setAttribute(e,new b(t,n));let h=new fe({map:i,alphaTest:.4,alphaToCoverage:!0,side:2});h.onBeforeCompile=e=>{e.uniforms.sunAxis={value:new L(...en[t.id]).normalize()},e.vertexShader=`uniform vec3 sunAxis;attribute vec4 offset;varying vec3 tones;varying vec3 place;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
   vec3 transformed=position+right*offset.x+vec3(0.,offset.y,0.);
   // Light the crown on the side facing the actual sun, even as the
   // cutout turns to face the driver. Let deep stands share a shadow.
   float side=dot(right,sunAxis)*offset.x;
   float key=smoothstep(-2.,3.,side+1.9*offset.z+sin(dot(position.xz,vec2(.17,.061))));
   float back=max(0.,dot(normalize(position-cameraPosition),sunAxis));
   tones=vec3(offset.zw,key+.26*back*back*offset.z);place=transformed;
   `),e.fragmentShader=`varying vec3 tones;varying vec3 place;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
   #include <map_fragment>
   float top=tones.x;
   diffuseColor.rgb*=mix(vec3(.13,.23,.32),vec3(1.09,1.12,.97),top)*(.56+tones.y*.86);
   diffuseColor.rgb*=mix(vec3(.26,.4,.58),vec3(1.31,1.14,.84),tones.z);
   float colour=smoothstep(-1.,1.,sin(place.x*.106+place.z*.24)+.44*tones.y);
   diffuseColor.rgb*=mix(vec3(.72,.94,1.07),vec3(1.24,1.03,.72),colour);
   ${a?`diffuseColor.rgb+=vec3(.45,.63,.84)*top*smoothstep(.016,.074,diffuseColor.g);`:``}
   `),eu(e)};let g=new B(m,h);g.layers.enable(2),g.renderOrder=4,e.add(g)}var{sin:ob,cos:sb,abs:cb,PI:lb}=Math,ub=e=>Math.abs(ob(e*47.271+2.017)*27123.456)%1;function db(){let e=new dt(1620,1620,48,48);e.rotateX(-Math.PI/2),e.translate(298,-24,-123);let t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e);t.setY(e,-26+1.7*Math.cos(.038*n)*Math.sin(.023*r)+1.1*ub(e))}e.computeVertexNormals();let n=new pe({color:8484981});n.onBeforeCompile=e=>{e.uniforms.yardMap={value:(U.concrete||U.rocks_ground_05).map},e.vertexShader=`varying vec3 yard;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
yard=position;`),e.fragmentShader=`varying vec3 yard; uniform sampler2D yardMap;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
  vec2 yardUV=mat2(.8,.6,-.6,.8)*yard.xz;
  vec2 parcel=abs(fract(yardUV/vec2(74.,53.))-.5);
  float lane=smoothstep(.406,.474,max(parcel.x,parcel.y));
  float dust=texture2D(yardMap,yardUV*.061).g;
  float stain=texture2D(yardMap,yardUV*.012).r;
  diffuseColor.rgb*=vec3(.114,.091,.072)+dust*.85+stain*.41;
  diffuseColor.rgb*=mix(vec3(.67,.66,.65),vec3(1.1,1.15,1.22),lane);
  `)};let r=new B(e,n);return r.renderOrder=4,r}function fb(e,t){let n=new A;if(e.id===1)return n.add(db()),n;let r=e.id===5,i=e.id===0,a=e.id===3,o=[],s=[],c=[],l=new Map,u=i?[1,.91,.77,.68,.53,.42,.393,.39,.358,.34,.302,0]:[1,.95,.87,.82,.71,.62,.56,.51,.39,.34,.22,0],d=i?[4927522,9986889]:a?[2702934,9812438]:r?[5524543,3171143]:[2108720,3428665];for(let t=0;t<e.length;t+=U.range?54:36){let n=ub(t+34)>.47?1:-1;if(r&&n<0&&ub(t+5)<.6)continue;let s=e.roadside(t,n*(78+ub(t)*108)),f=1/0;for(let t=0;t<e.length;t+=6){let n=e.frames[t].p;f=Math.min(f,(s.x-n.x)**2+(s.z-n.z)**2)}let p=Math.min(53+ub(t+2)*56,Math.sqrt(f)-27);if(p<27)continue;let m=r?-6:a?-13:-49,h=r?7+p*(.13+ub(t+31)*.41):s.y-m+p*(.21+ub(t+21)*(i?.81:a?1.17:.82));if(U.range){let e=.5+.5*ob(t*.017+n*1.7),o=r?.49:i?.62:a?.59:.63;h=(r?-m:s.y-m)+p*(.048+e*e*o)*(.61+.6*ub(t+21))}let g=Math.floor(s.x/270)+`,`+Math.floor(s.z/270);l.has(g)||l.set(g,{faces:[],distant:[]});let{faces:_,distant:v}=l.get(g),y=o.length/3,b=U.range?48:64,x=ub(t+18)*lb,S=.45+.38*ub(t+21),C=sb(x),w=ob(x),T=ub(t+55)*.54-.27,E=new R(d[0]),D=new R(d[1]),O=.23+ub(t+93)*.64;for(let e=0;e<u.length;e++){let n=e/(u.length-1),r=E.clone().lerp(D,z.smoothstep(n,.25,.86));for(let l=0;l<b;l++){let d=l*2*lb/b,f=ob(5*d+t*.27)+.58*ob(11*d+x)+.31*sb(16*d),g=Math.abs(ob(13*d+x+.21*n)+.48*sb(23*d+t)+.24*ob(39*d)),v=.78+.121*ob(3*d+t)+.097*f+.042*ub(t*9+l+17*e)-.068*g,y=Math.sin(2*d+x)*.12+.071*Math.cos(7*d+t),E=ob(d-x),D=sb(d-x),k=cb(ob(6*d+x+.74*n)+.47*ob(13*d+t+.6*n)),A=Math.min(1,4*n,6*(1-n)),j=p*u[e]*Math.min(1,v+y*n),M=j*D+p*T*n,N=j*E*S,P=.056*f+.083*sb(2*d+t)+.046*ub(t+e+l),F=U.range?.67:1,I=A*(.085*k+.062*g),ee=(.174*cb(D)-.072+.084*D)*A,te=Math.min(1,11*(1-n))*Math.max(0,(n-.54)*2.25),L=(.055*f-.132*k+.073*D)*te,ne=m+h*(n+F*(P*(i?.38:.81)+y*O-.063*g)*Math.min(1,n*3,(1-n)*8))+p*(ee-I+L)*(i?.49:a?1.16:.9),re=(.56+.47*n)*(.84+.22*f+.26*ub(t+e));o.push(s.x+C*M-w*N,ne,s.z+w*M+C*N);let ie=re*(1-.98*I);c.push(r.r*ie,r.g*ie,r.b*ie);let ae=o.length/3-1,oe=l===b-1?ae-l:ae+1;e&&(_.push(ae-b,ae,oe-b),e!==u.length-1&&_.push(oe-b,ae,oe))}}let k=[0,4,7,9,10,11];for(let e=0;e<b;e+=2){let t=e+1,n=(e+2)%b;for(let r=1;r<k.length;r++){let i=y+k[r-1]*b,a=y+k[r]*b;r<=2?v.push(i+e,a+e,i+n,i+n,a+e,a+n):r===3?v.push(i+e,a+e,a+t,i+e,a+t,i+n,i+n,a+t,a+n):(v.push(i+e,a+e,i+t,i+t,a+t,i+n),r!==k.length-1&&v.push(i+t,a+e,a+t,i+n,a+t,a+n))}}}let f=new Ee({vertexColors:!0,roughness:.91});f.customProgramCacheKey=()=>`foothills-`+e.id,f.onBeforeCompile=e=>{e.uniforms.stone={value:(U.vault||U.rocks_ground_05).map},e.uniforms.reliefMap={value:(U.vault||U.rocks_ground_05).normalMap},e.uniforms.cliff={value:(U.local||U.rocks_ground_05).map},e.vertexShader=`varying vec3 place;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
place=position;`),e.fragmentShader=`uniform sampler2D stone,cliff,reliefMap; varying vec3 place;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 w=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
      w*=w;w*=w;
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=place*.034;
      vec3 erosion=texture2D(stone,vec2(dot(place.xz,vec2(.007,.009)),place.y*.017)).rgb;
      p+=erosion.gbr*.106;
      vec3 strata=w.x*texture2D(stone,p.zy).rgb+w.y*texture2D(stone,p.xz).rgb+w.z*texture2D(stone,p.xy).rgb;
      float stoneValue=dot(strata,vec3(.28,.59,.13));
      float face=texture2D(stone,place.xz*.039+place.y*.042).r;
      float shelf=smoothstep(.28,.72,w.y+.41*stoneValue);
      vec2 fault=place.xz*.031+place.y*vec2(.0014,.0031);
      vec2 detail=texture2D(cliff,fault+stoneValue*.047).rg;
      float vein=texture2D(cliff,vec2(dot(place.xz,vec2(.046,.033)),place.y*.01+detail.g*.095)).r;
      float relief=smoothstep(.065,.45,detail.r*.5+vein*.71+face*.34);
      diffuseColor.rgb*=(.44+stoneValue*1.41+.56*face)*(.43+relief*.83);
      diffuseColor.rgb+=vec3(.019,.018,.017)*shelf*relief;
      ${a?`float drift=smoothstep(.31,.76,w.y+.14*face+.29*stoneValue+.14*relief+.11*sin(place.y*.49+vein*7.));
          vec3 slate=vec3(.079,.104,.136)*(.28+1.8*stoneValue+.91*face);
          float scour=texture2D(stone,place.xz*.012+vec2(.01,.04)*place.y).r;
          vec3 powder=vec3(.69,.8,.9)*(.46+.45*stoneValue+.29*scour+.24*relief);
          float chute=smoothstep(.077,.34,vein+.47*stoneValue-.18*scour);
          slate*=.46+.91*chute+.82*face;
          diffuseColor.rgb=mix(slate,powder,drift*(.68+.32*chute));`:i?`float shale=place.y+.6*sin(place.x*.14)+1.4*sin(place.z*.077)+face*.72;
      float mineral=texture2D(stone,vec2(place.x*.013+place.z*.016,shale*.047+erosion.r*.18)).g;
      float layer=smoothstep(.04,.31,mineral+.37*stoneValue);
      diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.97,.71,.59),.54);
      diffuseColor.rgb*=mix(vec3(.39,.41,.45),vec3(1.06,1.01,.98),layer)+.13*shelf;
      diffuseColor.rgb+=shelf*vec3(.039,.026,.016);`:`diffuseColor.rgb=mix(diffuseColor.rgb,strata*vec3(.29,.34,.37),.45);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.032,.081,.023)*(.24+2.3*stoneValue),shelf);
      diffuseColor.rgb*=.69+.77*smoothstep(.09,.31,face);`}
      ${r?`
        float headland=smoothstep(.02,.48,w.y+.38*relief+.28*face-.18*vein);
        vec3 scrub=mix(vec3(.008,.033,.017),vec3(.078,.136,.038),relief)*(.46+1.5*stoneValue);
        diffuseColor.rgb=mix(diffuseColor.rgb,scrub,headland*smoothstep(-.5,3.,place.y));
        float surf=smoothstep(-3.,-.31,place.y+1.4*stoneValue);
        diffuseColor.rgb=mix(vec3(.054,.051,.044)*(.52+2.*vein),diffuseColor.rgb,surf);`:``}
    `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec2 a=texture2D(reliefMap,p.zy).rg*2.-1.;
      vec2 b=texture2D(reliefMap,p.xz).rg*2.-1.;
      vec2 c=texture2D(reliefMap,p.xy).rg*2.-1.;
      vec3 crags=w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c,0.);
      normal=normalize(normal+mat3(viewMatrix)*crags*1.28);
      diffuseColor.rgb*=.63+.54*smoothstep(.036,.24,erosion.r+stoneValue*.24);
    `),eu(e)};for(let{faces:e,distant:t}of l.values()){let r=new Map,i=[],a=[],l=[];for(let t of e){if(s.push(t),!r.has(t)){r.set(t,r.size);let e=t*3;i.push(o[e],o[e+1],o[e+2]),a.push(c[e],c[e+1],c[e+2])}l.push(r.get(t))}let u=new tt;u.setAttribute(`position`,new b(i,3)),u.setAttribute(`color`,new b(a,3)),u.setIndex(l),u.computeVertexNormals();let d=new B(u,f);d.renderOrder=4;let p=new tt;for(let[e,t]of Object.entries(u.attributes))p.setAttribute(e,t);p.setIndex(t.map(e=>r.get(e))),u.computeBoundingBox(),d.userData.lod={near:u,far:p},d.userData.hillside=!0,d.layers.enable(2),n.add(d)}return ab(n,e,o,s,t),n}function pb(e,t,n,r){if(!t.length)return;let i=new F().copy(new dt(2,2)),a=[];for(let[e,n]of t.entries())for(let t=0;t<16;t++)a.push(...n.toArray(),t/16+ub(e));i.setAttribute(`source`,new h(new Float32Array(a),4)),i.instanceCount=a.length/4;let o=new s({transparent:!0,depthWrite:!1,uniforms:{seconds:n,noiseMap:{value:r}},vertexShader:`
      uniform float seconds;
      attribute vec4 source;
      varying vec2 coord;
      varying float alpha,phase;
      void main(){
        float t=fract(seconds*.095+source.w);
        float id=source.w*54.;
        vec3 center=source.xyz+vec3(t*t*37.+t*sin(id)*3.,t*29.,t*cos(id)*4.);
        vec4 mv=viewMatrix*vec4(center,1.);
        coord=position.xy;
        phase=t+source.w;
        float radius=1.65+t*10.;
        mv.xy+=coord*radius;
        alpha=(1.-smoothstep(135.,275.,-mv.z))*smoothstep(0.,.074,t)*(1.-t)*.33;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 coord;
      varying float alpha,phase;
      uniform sampler2D noiseMap;
      void main(){
        float f=texture2D(noiseMap,.17*coord+vec2(phase*.13,-phase*.31)).r;
        float cloud=1.-smoothstep(.12,.89,dot(coord,coord)+.23-f*1.5);
        gl_FragColor=vec4(mix(vec3(.087,.064,.059),vec3(.62,.47,.35),clamp(.45+.41*coord.y+f,0.,1.)),cloud*alpha);
        #include <colorspace_fragment>
      }`}),c=new B(i,o);c.frustumCulled=!1,e.add(c)}function mb(e,t,n,r,i,a,o){let s=e%610,c=s===0||s===71,l=(n,r,i)=>t(e+n,r,i),u=(t,n,a,o,s,c=i)=>r(c,l(0,t,n),l(1,t,n),l(1,a,o),l(0,a,o),[e*.2,n*.18,(e+1)*.2,o*.18],s);for(let t of[-1,1]){let d=[[9.65,0],[9.65,4.24],[9.25,5.41],[8.15,6.61],[6.1,7.39],[3,7.84],[0,8]];for(let n=1;n<d.length;n++){let[f,p]=d[n-1],[m,h]=d[n],g=e%6==0||c;if(u(t*f,p,t*m,h,g?3289656:6840150),g){let n=+(e%610==71);r(i,l(n,f*t,p),l(n,m*t,h),l(n,m*t*.97,h*.96),l(n,f*t*.97,p*.96),void 0,2697522),u(t*f*.97,p*.96,t*m*.97,h*.96,4801350)}if(c){let e=s===0?0:1,n=s===0?-.16:1.16;r(i,l(n,f*t,p),l(n,m*t,h),l(n,m*t*1.083,h*1.08),l(n,f*t*1.083,p*1.08),void 0,4539208),r(a,l(n*1.01,f*t*1.017,p*1.017),l(n*1.01,m*t*1.017,h*1.017),l(n*1.01,m*t*1.024,h*1.024),l(n*1.01,f*t*1.024,p*1.024),void 0,0xff8926),r(o,l(e,f*t,p),l(e,m*t,h),l(e,m*t*1.53,h*1.68),l(e,f*t*1.53,p*1.68),[f*.19,p*.19,m*.19,h*.19,m*1.53*.19,h*1.68*.19,f*1.53*.19,p*1.68*.19])}}for(let e=0;e<4;e++)u(9.26*t,3.03+e*.15,9.26*t,3.12+e*.15,3550507);if(u(9.29*t,1.42,9.29*t,1.61,0xc49151),u(9.29*t,1.62,9.29*t,1.74,0xded3a1),u(5.87*t,6.98,5.87*t,7.17,1513756),e%6<4&&u(5.53*t,6.97,5.88*t,6.91,0xf8e6bf,a),e%6==0&&(n(e,9.21*t,1.28,.19,.81,.25,1381912),r(a,l(-.135,9.08*t,1.45),l(-.135,9.29*t,1.45),l(-.135,9.29*t,1.97),l(-.135,9.08*t,1.97),void 0,0xff7e24),n(e,9.47*t,.14,.46,4.01,.41,3618104)),c){let r=s===0?-.38:1.38;n(e+r,10.65*t,-.61,2.3,7.41,.99,5591130),n(e+r,10*t,.21,.74,4.22,1.16,2301470);for(let i=0;i<6;i++)n(e+r,10*t,.24+i*.71,.751,.341,1.18,0xf49115)}}}var{sin:hb,cos:gb,abs:_b,PI:vb}=Math,yb=e=>_b(hb(e*13.73+23.67)*43857.343)%1,bb=[[23,0,419,418],[439,0,792,417],[823,0,1253,418],[3,430,408,789],[428,432,811,789],[840,430,1253,789],[1,800,408,1253],[424,830,822,1235],[835,804,1253,1248]];function xb(e,t,n,r,i,a,o,s=!1,c){let l=e.id===2||e.id===4,u=e.id*9871;function d(t,n,r,o,s,c,l,u=2){let d=e.roadside(t,n,r),[f,p,m,h]=bb[c],g=e.at(t).r,_=Math.atan2(g.z,g.x)+(yb(t*2+n)-.5)*.94,v=new R(l).multiplyScalar(.8+.33*yb(t*5+n)),y=c===0?.411:c===6?.355:.5;for(let e=0;e<u;e++){let t=_+e*Math.PI/u,n=new L(gb(t),0,hb(t)),r=(e,r)=>d.clone().addScaledVector(n,(e-y)*o).add(new L(-hb(t)*_b(e-y)*o*.26,s*r,gb(t)*_b(e-y)*o*.26)),c=e=>(f+(m-f)*e)/1254,l=s>4?2:1;for(let e=0;e<l;e++){let t=e/l,n=(e+1)/l;a(i,r(t,0),r(n,0),r(n,1),r(t,1),[c(t),1-h/1254,c(n),1-p/1254],v)}}}function f(t,n,r,i){let o=e.roadside(t,n,-.18);for(let e=0;e<17;e++){let t=2.39996*e+r,n=new L(gb(t),0,hb(t)),s=new L(-n.z,0,n.x),l=e/16,u=i*(.87+.35*yb(r+e)),d=(e,t)=>{let r=e*(.28+.81*l)*u,i=.011+.118*u*hb(.39+e*2.72),a=o.clone().addScaledVector(n,r).addScaledVector(s,i*t);return a.y+=u*e*(1.53-.68*l-.66*l*e)+_b(t)*i*.36,a};for(let t of[-1,1]){let n=e>13?9925188:t===1?5664850:7439203;for(let e=0;e<3;e++){let r=e/3,i=(e+1)/3;a(c,d(r,0),d(i,0),d(i,t),d(r,t),void 0,n)}}}}for(let t=n;t<r;t++)if(!(t<87||t>e.length-88||e.at(t).cave||e.at(t).deck||e.at(t).gap||op[e.id].some(([e,n])=>t>=e&&t<n)))for(let n of[-1,1]){let r=u+t+n*1291,i=e.id===4,a=e.id===5,p=hb(r*.13)+gb(r*.049);if(yb(r+67)<(l?.7:a?.11:.25)+p*.16){let e=.87+yb(r)*1.35,i=l?yb(r+5)>.63?3:4:a?8:[5,7,7,8][Math.floor(yb(r+3)*4)];d(t,n*(10.17+yb(r+7)*2.23),-.26,e,e*(.58+yb(r+31)*.46),i,l?0x9eb593:0xcebea3)}if(c&&(e.id===0||a)&&yb(r+918)<.078){let e=.7+.85*yb(r+24);f(t,n*(10.83+e),r,e),yb(r+61)>.46&&f(t+1.24,n*10.77,r+41,.62*e)}if(a)continue;if(!l){r%17==0&&yb(r+29)>.3&&d(t,n*(13+yb(r)*2),-.79,4,2+yb(r)*1.8,7,0xb39577);continue}if(i&&s)continue;if(r%4==0&&yb(r+49)>.12){let e=12+yb(r+78)*13,a=i&&yb(r+45)>.49?2:yb(r+29)>.56?0:1;d(t+yb(r+14)*2,n*(20+yb(r+3)*5),-3,e*(a===2?.85:.54),e,a,0x9eafa3,1)}if(s||r%5!=0||yb(r+212)<(i?.13:.27))continue;let m=n*(14.2+yb(r+132)*4.9),h=7+yb(r+176)*12,g=i&&yb(r+17)>.64?2:yb(r+653)>.63?0:1,_=h*(g===2?.85:g===1?.425:.63);d(t,m,-1.49,_,h,g,i?0xe5ead1:0xc3d1c4,3),g!==1&&o(t,m,-2,.25,h*.28,.25,3615002),yb(r+29)>.34&&d(t+.7,m*.91,-1.2,4.7,3.7,3,9939849)}let p=[],m=[],h=new ht;for(let t=n;t<r;t++){if(e.at(t).deck||e.at(t).gap)continue;let n=e.at(t).dirt;if(n||t%3==0)for(let r=0;r<(n?11:2);r++){let i=t*62+r*9.854,a=(r%2?1:-1)*(n?5.68+3.52*yb(i):7.43+.66*yb(i)),o=n?.023+yb(i+13)**3*.127:.028,s=n?.087*z.smoothstep(_b(a),6.55,9.45):0;h.position.copy(e.roadside(t+yb(i+39),a,s)),h.rotation.set(.21,yb(i+9)*6,.14),h.scale.set(o,.67*o,o*.79),h.updateMatrix(),p.push(h.matrix.clone()),m.push(new R(l?9933190:0xba8860).multiplyScalar(.36+yb(i+8)))}}let g=new te(new I(1,0),new pe,p.length);p.forEach((e,t)=>{let n=p.length-t-1;g.setMatrixAt(n,e),g.setColorAt(n,m[t])}),g.userData.skipProbe=!0,g.name=`loose-gravel`,g.receiveShadow=!0,t.add(g)}function Sb(e,t,n,r,i,a,o,s){if(t<98||i.works||i.deck||i.gap||i.ramp||i.landing||i.cave)return;let c=t+n*3743+e*637,l=e===2||e===4,u=e===3,d=e===5;if(e===1&&yb(c+328)<.61)return;let f=hb(.078*t+n*1.98)+.65*gb(t*.19+e),p=(l||u)&&yb(c+716)<(u?.27:.24)&&f>(u?.29:-.44);if(!p&&(!s||u||f+yb(c+1)<(l?.07:.49))||e===2&&t%610<79)return;let m=p?u?4:6+Math.floor(3*yb(c+113)):1+Math.floor((d?2:4)*yb(c+2)),h=!p&&f>.48&&yb(c+375)<.6;g(m,c,1),h&&(g(m===1?2:m-1,c+301,.54),!d&&m<4&&f>1&&g(m+1,c+452,.72));function g(e,n,i){let s=r(t,e).clone();if(d&&s.y<-2.71)return;let[c,f,m,h]=bb[p?u||yb(n+14)>.28?1:0:l?yb(n+14)>.42?4:3:d?8:yb(n+13)>.37?7:5],g=p?(u?4:8.5)*(1+.91*yb(n+27)):i*(l?1.52:1.08)*(.62+yb(n+88)),_=g*(p?.38+.25*yb(n+56):.85+yb(n+961));s.y-=g*(p?.124:.19);let v=new R(u?0xb9d4ee:p?7969159:l?0x9ead77:d?0xa9ba72:0xd5be90).multiplyScalar(.71+.48*yb(n+95)),y=yb(n+37)*vb,b=new L,x=new L(.073*g*hb(n),g,.039*g*gb(n));for(let e=0;e<2;e++){let t=y+e*vb*.5;b.set(gb(t),0,hb(t)).multiplyScalar(_*.5);let r=s.clone().sub(b),i=s.clone().add(b),l=yb(n+4+e)>.5;o(a,r,i,i.clone().add(x),r.clone().add(x),[(l?m:c)/1254,1-h/1254,(l?c:m)/1254,1-f/1254],v)}}}var Cb=`
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float impound(vec2 road,float grit,float rut,float dirt,float shoulder,float distanceZ){
   vec2 basin=road*vec2(.091,.044);
   float depth=textureLod(macro,basin,4.6).r;
   vec2 runoff=vec2(.211*road.x+.039*road.y,.073*road.y);
   float drainage=textureLod(macro,runoff+depth*.34,3.3).g;
   float head=depth*.91+drainage*.64+.008*shoulder+.009*rut*dirt;
   float rim=.005+.024*smoothstep(16.,48.,distanceZ);
   float level=TRACK_ID==2?.137:TRACK_ID==4?.153:.158;
   return smoothstep(level-rim,level+rim,head+.052*(grit-.08));
 }
 #endif
`,wb=`
 vec3 binderLine(vec2 metres,float grit,float noise){
   vec2 tile=floor((metres+vec2(1.6,4.))/vec2(5.6,21.));
   vec2 at=metres+vec2(1.6,4.)-(tile+.5)*vec2(5.6,21.);
   vec3 seed=fract(vec3(tile.xyx)*vec3(.163,.147,.119));
   seed+=dot(seed,seed.yzx+18.37);
   seed=fract((seed.xxy+seed.yzz)*seed.zyx);
   float footprint=clamp(fwidth(metres.x)+.22*fwidth(metres.y),.006,.36);
   float close=1.-smoothstep(.058,.19,footprint);
   float x=at.x+(seed.x-.5)*1.82+at.y*(seed.y-.5)*.23;
   float y=at.y+(seed.z-.5)*6.3;
   vec2 cut=abs(vec2(x,y))-vec2(.52+.91*seed.y,1.17+seed.x*4.9);
   float rim=max(cut.x,cut.y)+.32*(grit-.15)+.098*(noise-.21);
   float activePatch=smoothstep(.39,.51,seed.z);
   float fresh=(1.-smoothstep(-footprint,footprint,rim))*activePatch;
   float strip=abs(x+.31*sin(at.y*1.62+seed.z*17.)+.63*(noise-.16)+.33*(grit-.13));
   float split=max(strip,.59*(abs(y)-4.3));
   float tar=min(abs(rim)+(1.-activePatch),abs(split)+activePatch);
   float line=(1.-smoothstep(.012,.048+footprint,tar))*.05/(.05+footprint);
   return vec3(fresh*mix(.43,1.,close),line*close,seed.y);
 }
`,Tb=`
 uniform sampler2D sunMask;
 vec3 sunTransmission(vec2 metres){
   vec2 size=vec2(textureSize(sunMask,0));
   float row=metres.y*8./lapMetres;
   vec2 p=vec2(metres.x*9.,row*(size.y-16.))/size;
   vec2 coord=(vec2((floor(row)+.5)*size.x*.125+metres.x*9.,8.+fract(row)*(size.y-16.)))/size;
   float blocker=textureGrad(sunMask,coord,dFdx(p),dFdy(p)).r;
   float edge=smoothstep(7.32,9.35,abs(metres.x));
   return (1.-edge*edge*.29)*(1.-blocker*vec3(.49,.404,.318));
 }
`;function Eb(e,t,n){if(n){let t=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+`-surfacing`,e.onBeforeCompile=(e,r)=>{t(e,r),e.uniforms.weatherMap={value:n};let i=H?`#include <lights_phong_fragment>`:`#include <lights_physical_fragment>`;e.fragmentShader=`uniform sampler2D weatherMap;
`+e.fragmentShader.replace(i,`
        // Project one physical wear chart onto both rendering paths.
        // Rotate away from the paving seam and break up the footprint.
        vec2 roadChart=mat2(.119,.077,-.077,.119)*road;
        roadChart+=.036*sin(road.yx*vec2(.25,.51))+.051*drainage;
        vec3 defects=texture2D(weatherMap,roadChart).rgb;
        float edgeDist=smoothstep(5.8,8.9,abs(x));
        float bond=smoothstep(.048,.27,drainage+.31*edgeDist);
        float footprint=1.-smoothstep(.051,.24,fwidth(s));
        float exposedStone=defects.g*(.38+.62*bond);
        float split=defects.r*(.12+.88*bond)*(1.-dirt);
        float gritStone=defects.b*(.36+.64*max(dirt,edgeDist));
        float loss=clamp((.78*split+.56*exposedStone+.34*gritStone)*footprint,0.,1.);
        vec3 ballast=mix(vec3(.076,.068,.055),diffuseColor.rgb*.61,dirt);
        diffuseColor.rgb=mix(diffuseColor.rgb,ballast,exposedStone*(1.-dirt)*.71);
        diffuseColor.rgb*=1.-loss+.57*gritStone*footprint;
        float relief=(.006*gritStone-.013*split-.004*exposedStone)*footprint;
        vec3 rx=dFdx(-vViewPosition),ry=dFdy(-vViewPosition);
        vec3 gx=cross(ry,normal),gy=cross(normal,rx);
        float handed=dot(rx,gx);
        vec3 displaced=gx*dFdx(relief)+gy*dFdy(relief);
        normal=normalize(normal-sign(handed)*displaced/max(abs(handed),1.e-7));
        ${H?`specularStrength*=1.-.65*loss;`:`roughnessFactor=mix(roughnessFactor,.84,loss);`}
        ${i}`)}}return t&&(e.defines.ROAD_MASK=1),t&&e.addEventListener(`dispose`,()=>t.dispose()),e}function e8(e,t,n,r){let i=new he({map:U.race.map,normalMap:U.race.normalMap,normalScale:new re(.92,.92),specular:6579300,shininess:28}),a=Array.from({length:4},()=>new ae),o=new Float32Array(a.length);return i.addEventListener(`dispose`,()=>n.map.dispose()),i.userData.lightRoad=e=>{n.update(e);let t=0;for(let n of e.cars)if(!(n.dead||n.flight||n.ghost||Math.abs(e.gap(e.player,n))>62)&&(o[t]=n.thrust,a[t++].set(n.x,n.s,Math.sin(n.yaw),n.braking?1:.32),t===a.length))break;for(;t<a.length;)a[t++].w=0},i.defines={...i.defines,TRACK_ID:e.id},i.onBeforeCompile=i=>{r&&(i.uniforms.sunMask={value:r}),Object.assign(i.uniforms,{climate:{value:[.015,.24,.91,.18,.43,.095][e.id]},tailLamps:{value:a},exhaustPower:{value:o},macro:{value:t},traceMap:{value:n.map},earth:{value:(U.local||U.rally).map},worn:{value:U.wear||U.race.map},surfaceBump:{value:(U.local||U.rally).normalMap},lapMetres:{value:e.length}}),i.vertexShader=`attribute vec4 surface;attribute vec2 roadWidth; varying vec4 pavingData;
`+i.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pavingData=vec4(surface.x,surface.y,roadWidth);`),i.vertexShader=i.vertexShader.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      vNormalMapUv = uv * vec2(.154,.107) + vec2(.03*sin(uv.y*.049),0.);
    `),i.fragmentShader=`
 varying vec4 pavingData;
 uniform sampler2D macro,traceMap,earth,worn,surfaceBump;
 uniform float lapMetres,climate;
 ${r?Tb:``}
 ${wb}
 ${Cb}
 uniform vec4 tailLamps[4];
 uniform float exhaustPower[4];
 `+i.fragmentShader.replace(`#include <map_fragment>`,`
 vec2 road=vMapUv;
 float x=road.x,s=road.y;
 float lane=x*pavingData.z;
 float center=abs((lane+.5*pavingData.w)/(pavingData.z-abs(pavingData.w)/18.6));
 float aa=max(fwidth(center)*.61,.004);
 float dash=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float stripe=max(dash*(1.-smoothstep(.073-aa,.073+aa,abs(center-4.38))),
                   1.-smoothstep(.088-aa,.088+aa,abs(center-8.21)));
 float median=1.-smoothstep(.058-aa,.058+aa,abs(center-.132));
 float grain=texture2D(macro,road*vec2(.43,.19)).r;
 float drainage=texture2D(macro,road*vec2(.064,.042)).r;
 vec3 asphalt=texture2D(map,vNormalMapUv).rgb;
 vec3 chips=texture2D(map,road*.52).rgb;
 // Tie the colour and relief of the road cut to the same local scan.
 vec2 drift=vec2(.105*sin(s*.087),.066*sin(x*.51+s*.058));
 vec2 soilChart=road*.18+drift;
 vec3 earthColor=texture2D(earth,soilChart).rgb;
 float lineOffset=x-pavingData.y+.67*sin(.038*s)+.19*sin(.109*s);
 float groove=abs(abs(lineOffset)-1.01);
 float rubber=1.-smoothstep(.06,.56,groove);
 float ridge=1.-smoothstep(.08,.38,abs(groove-.47));
 float paired=abs(abs(x+3.68*sign(-x)+.49*sin(s*.091)+.29*sin(s*.033))-1.03);
 float winding=min(groove,paired+.028);
 float trackBed=(1.-smoothstep(.075,.32,winding+.09*grain))*(.41+.59*smoothstep(.042,.21,drainage+.46*grain));
 float dirt=smoothstep(.24,.82,pavingData.x+.44*(grain-.14));
 float shoulder=smoothstep(6.4,9.34,abs(x)+grain*1.8);
 // The long wave follows runoff. A second scale exposes aggregate between
 // paired tyre grooves without adding a second surface or a decal pass.
 float mottling=smoothstep(.074,.26,drainage+.31*grain+.14*chips.g);
 float grit=smoothstep(.043,.29,chips.g*.79+grain*.61);
 float polish=smoothstep(.072,.25,drainage+.49*grain)*rubber;
 float wet=climate*clamp(.16+.93*smoothstep(.065,.24,drainage+.21*grain)-.12*rubber,0.,1.);
 float seam=abs(mod(s+.07*sin(x*2.)+grain*.41,17.)-8.5);
 float closeDetail=1.-smoothstep(.042,.22,fwidth(s));
 float seal=(1.-smoothstep(.019,.057+fwidth(s),seam))*closeDetail;
 asphalt=mix(asphalt,chips,.34)*(2.38+4.5*grain-.55*rubber-.86*seal);
 asphalt*=1.-.31*wet+.82*shoulder;
 asphalt=mix(asphalt,earthColor,.23*shoulder);
 // Worn road paint and scattered aggregate. The chip pattern fades
 // before it becomes smaller than a pixel at grazing angles.
 float aggregateEdge=closeDetail*smoothstep(.095,.28,grain+.4*chips.g);
 stripe*=clamp(.64+grain*2.9-.28*rubber-.45*aggregateEdge,.2,1.);
 median*=1.-.41*aggregateEdge;
 asphalt*=1.-.36*shoulder*aggregateEdge;
 vec3 soil=earthColor*vec3(1.56,1.12,.83);
 vec3 gravel=texture2D(earth,vec2(.38*x+.12*s,.38*s-.12*x)).rgb;
 float sediment=smoothstep(.12,.47,earthColor.g+.47*gravel.g+.29*grain);
 asphalt*=.83+.26*mottling+.158*grit*closeDetail-.17*polish;
 asphalt=mix(asphalt,gravel*vec3(.93,.84,.72),.33*shoulder*sediment);
 float gravelBed=clamp(.29+shoulder*.36+.31*ridge+.21*mottling-.34*rubber,0.,1.);
 soil=mix(soil,gravel*vec3(1.52,1.21,.98),gravelBed);
 soil*=.67+.46*mottling+.37*grit*closeDetail+.24*ridge-.17*polish;
 #if TRACK_ID == 3
 soil=vec3(.51,.61,.72)*(.68+grain+earthColor.g*.61+gravel.r*.48);
 float hardpack=clamp(.52*rubber+.34*mottling+.36*grit-.22*ridge-.45*shoulder,0.,1.);
 soil=mix(soil,vec3(.114,.21,.312)*(.67+gravel.g+grain),hardpack*.73);
 wet=max(wet,dirt*hardpack*.72);
 asphalt=mix(asphalt,soil,.32);
 #elif TRACK_ID == 2 || TRACK_ID == 4
 asphalt*=vec3(.58,.69,.79);
 soil*=mix(vec3(.58,.49,.44),vec3(.95,.91,.83),sediment);
 #if TRACK_ID == 2
 wet=max(wet,.89*smoothstep(.11,.25,drainage+.37*grain-.057*ridge));
 soil*=1.-wet*.38;
 #endif
 #elif TRACK_ID == 5
 soil*=vec3(1.35,1.51,1.48);
 soil*=1.-.23*smoothstep(.18,.27,drainage+grain*.4);
 #elif TRACK_ID == 0
 soil*=mix(vec3(.91,.69,.51),vec3(1.33,1.08,.82),sediment);
 #endif
 // A worn surface scan supplies exposed stones. Break up the repeat
 // with staggered repair strips and silt along the softened joins.
 vec2 wearUV=road*vec2(.163,.138)+vec2(.142*sin(.083*s),.024*x);
 vec3 wornBed=texture2D(worn,wearUV).rgb;
 float scoured=smoothstep(.025,.118,wornBed.g+.077*grain);
 vec3 repaired=binderLine(road,grain,drainage);
 float repairPatch=repaired.x;
 float jointMask=repaired.y;
 #if TRACK_ID==3
 float salt=smoothstep(.045,.31,wornBed.g);
 soil*=.67+.49*salt+.36*wornBed.g;
 soil=mix(soil,vec3(.092,.213,.336)*(wornBed.b+.41),rubber*(.37+.38*hardpack));
 asphalt=mix(asphalt,wornBed*vec3(.91,1.1,1.31),.46);
 #else
 vec3 stoneGrain=wornBed*vec3(1.04,1.31,1.62);
 asphalt=mix(asphalt,stoneGrain,clamp(.27+.29*shoulder+.19*scoured-.19*polish,.09,.79));
 asphalt=mix(asphalt,asphalt.bgr*vec3(.80,.85,.87),.29*repairPatch);
 asphalt*=1.-(.23+.25*repaired.z)*repairPatch-.63*jointMask;
 wet=clamp(wet+.32*jointMask+.074*repairPatch,0.,1.);
 soil*=.83+.41*scoured+.25*ridge-.18*rubber;
 #endif
 float sweep=texture2D(macro,vec2(x*.41+drainage*.23,s*.038)).r;
 float crackle=smoothstep(.027,.119,wornBed.g+.21*grain);
 asphalt*=.65+.69*crackle+.18*closeDetail*grit;
 float binderWear=smoothstep(.052,.166,sweep+.32*grain);
 float pebbles=smoothstep(.064,.198,grain+.42*chips.g+.21*gravel.r);
 float loose=clamp(.13+.67*shoulder+.28*ridge+.39*binderWear-.27*trackBed,0.,1.);
 // Torn edges of compacted lines and a broken lip against the loose bed.
 float trackLip=1.-smoothstep(.012,.088,abs(winding-.21+grain*.081));
 float stamp=abs(fract(s*5.6+winding*2.7+.11*grain+sign(lineOffset)*.19)-.5);
 float printFade=1.-smoothstep(.041,.119,fwidth(s));
 float stampMask=trackBed*(1.-smoothstep(.11,.26,stamp))*printFade;
 soil*=.76+.43*loose+.28*pebbles+.17*trackLip-.31*stampMask-.22*trackBed;
 asphalt*=.81+.29*binderWear+.13*pebbles-.15*trackBed;
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float pool=impound(road,grain,trackBed,dirt,shoulder,vViewPosition.z);
 #if TRACK_ID==2
 wet=clamp(.21+.26*wet+.61*pool-.12*trackBed,0.,1.);
 soil=mix(soil,vec3(.034,.031,.027)*(.36+pebbles+gravel.g),.46);
 #else
 wet=mix(wet,.85,pool);
 #endif
 asphalt*=1.-.39*pool;
 soil*=1.-.39*pool;
 #endif
 stripe*=1.-.35*closeDetail*scoured;
 asphalt=mix(asphalt,vec3(.49,.47,.405),stripe*(.46+grain));
 asphalt=mix(asphalt,vec3(.76,.422,.068),median*(.55+grain));
 vec4 marks=texture2D(traceMap,vec2(.5+lane/24.,s/lapMetres));
 float lug=abs(fract(5.95*s+1.14*abs(marks.a-.5)+.13*grain)-.5);
 float tread=(1.-smoothstep(.09,.25,lug))*closeDetail;
 // Scrub arcs extend downhill into the braking zone. Material banked
 // at the tyre edge catches light on one side and shades the return.
 float treadDepth=marks.r*(.34+.4*tread);
 float tyreSign=marks.a*2.-1.;
 float wear=mix(marks.b*.53,treadDepth-marks.g*.26,dirt);
 float brakeZone=smoothstep(.84,2.93,abs(pavingData.y))*smoothstep(.07,.8,sin(.127*s+.35));
 float scrubPair=abs(abs(lineOffset+.27*sin(s*.117)+.18*grain)-1.01);
 float skid=(1.-smoothstep(.065,.164,scrubPair))*brakeZone*(.32+.54*binderWear);
 asphalt*=1.-.45*skid;
 float apron=smoothstep(6.36,8.93,abs(x)+.51*grain);
 float looseGrit=smoothstep(.14,.32,gravel.g+.48*grain)*apron;
 asphalt=mix(asphalt,gravel*vec3(.57,.49,.42),.42*looseGrit);
 wet*=1.-.45*looseGrit;
 wear*=1.-smoothstep(24.,65.,vViewPosition.z);
 wet*=1.-.43*marks.b;
 diffuseColor.rgb*=mix(asphalt,soil*(.89+grain-.21*rubber),dirt)*(1.-wear);
 diffuseColor.rgb*=1.-.48*smoothstep(8.3,9.47,abs(x));
 `).replace(`#include <normal_fragment_maps>`,`
 #include <normal_fragment_maps>
 // Match the normal to the loose material in dirt sections, rather
 // than reflecting the underlying asphalt through snow and gravel.
 vec3 ground=texture2D(surfaceBump,soilChart).xyz*2.-1.;
 float rutSide=sign(lineOffset)*(abs(lineOffset)-1.01);
 ground.x+=closeDetail*(.23*sign(rutSide)*(trackLip-trackBed)-.51*tyreSign*treadDepth);
 ground.y+=.28*marks.r*(.5-tread)*closeDetail;
 ground.y+=stampMask*(stamp-.11)*2.;
 vec3 nSoil=normalize(tbn*vec3(ground.xy*1.34,max(.24,ground.z)));
 normal=normalize(mix(normal,nSoil,dirt*.88));
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 normal=normalize(mix(normal,normalize(vNormal),pool*.92));
 #endif
 `).replace(`#include <specularmap_fragment>`,`
 float specularStrength=(.22+wet*1.08+grain*.65+.43*polish+jointMask*.41*(1.-dirt)+skid*.12-.14*looseGrit)*(1.-(.86-.39*wet)*dirt);
 `).replace(`#include <opaque_fragment>`,`
 vec3 eye=normalize(vViewPosition);
 float fresnel=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
 outgoingLight+=vec3(.28,.41,.58)*(.128+.28*wet)*fresnel*(1.-.83*dirt);
 float aggregate=clamp(.77+2.13*grain,.71,1.37);
 outgoingLight*=mix(aggregate,1.,smoothstep(17.,56.,vViewPosition.z));
 ${r?`outgoingLight*=sunTransmission(road);`:``}
 if(vViewPosition.z<60.){
   for(int j=0;j<4;j++){
     vec4 lamp=tailLamps[j];
     float gap=lamp.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     if(lamp.w==0. || gap<1.7 || gap>9.)continue;
     float dx=abs(abs(lane-lamp.x+lamp.z*2.2)-.73);
     float along=abs(gap-2.32);
     float tail=exp(-along*2.-4.1*dx);
     float glint=wet*exp(-.46*along-7.4*dx)*(.45+grain*3.);
     outgoingLight+=vec3(1.,.035,.012)*lamp.w*(.27*tail+glint);
     if(exhaustPower[j]>.06){
       float jet=abs(gap-2.85);
       float lightPool=exp(-1.87*jet-5.1*dx*dx);
       outgoingLight+=vec3(.015,.29,1.04)*exhaustPower[j]*(.54*lightPool+1.52*glint);
     }
   }
 }
 #include <opaque_fragment>
 gl_FragColor.a=1.-wet*(1.-.53*dirt)*(.94-.26*rubber);
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 gl_FragColor.a=min(gl_FragColor.a,1.-pool*(.97-.17*trackBed-.14*pebbles-.18*marks.b));
 #endif
 `)},i}function t8(e,t,n,r,i,a){let o=f2(e,r);if(H)return Eb(e8(e,t,o,i),i,a);let s=yu(`race`,0xffffff,.82,1);U.paving&&Object.assign(s,U.paving),s.aoMap=null,s.roughnessMap=null,s.side=0;let c=Array.from({length:8},()=>new ae(0,0,0,0)),l=Array.from({length:4},()=>new ae),u=new Float32Array(c.length);return s.addEventListener(`dispose`,()=>o.map.dispose()),s.userData.lightRoad=t=>{o.update(t);let n=0;for(let e of t.traffic)if(!(e.dead||e.ghost||Math.abs(t.gap(t.player,e))>83)&&(l[n++].set(e.x,e.s,e.dir*e.halfLength,e.braking?1:.31),n===l.length))break;s.userData.civilCount.value=n;let r=0;for(let n of t.cars){if(n.id&&(n.dead||Math.abs(t.gap(t.player,n))>124))continue;let i=(n.s%e.length+e.length)%e.length,a=!n.dead&&(!n.finish||n.runout<8);u[r]=a?n.thrust:0,c[r++].set(n.x,i,Math.sin(n.yaw),a?n.braking?1:.24:0)}s.userData.lampCount.value=r},s.userData.civilCount={value:0},s.userData.lampCount={value:0},s.defines={...s.defines,TRACK_ID:e.id,HAS_PAVING:+!!U.paving,SHELL_SAND:+(U.local?.map.userData.surface===`beach`),MATCHED_PAVING:+!!U.paving?.aoMap},s.onBeforeCompile=r=>{i&&(r.uniforms.sunMask={value:i});let a={traceMap:o.map,macro:t,binder:U.paving?.aoMap??U.race.aoMap,worn:U.wear||U.race.map,mud:U.muddy_tracks.map,mudN:U.muddy_tracks.normalMap,earth:(U.local??U.rally).map,earthN:(U.local??U.rally).normalMap},d=Object.keys(a).map(e=>(r.uniforms[e]={value:a[e]},`uniform sampler2D `+e+`;`)).join(`
`);r.uniforms.climate={value:[0,.24,.76,.28,.37,.08][e.id]},r.uniforms.tailLamps={value:c},r.uniforms.jetPower={value:u},r.uniforms.civilLights={value:l},r.uniforms.civilCount=s.userData.civilCount,r.uniforms.lampCount=s.userData.lampCount,r.uniforms.lapMetres={value:e.length},r.uniforms.sunTime=n,r.vertexShader=`attribute vec4 surface; varying vec4 vSurface;attribute vec2 roadWidth;varying vec2 vWidth;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurface=surface;vWidth=roadWidth;`),r.fragmentShader=d+`
 const float zone=float(TRACK_ID),freshPaving=float(HAS_PAVING);
 uniform float climate,sunTime,lapMetres;
 ${i?Tb:``}
 ${Cb}
 uniform vec4 tailLamps[8];
 uniform float jetPower[8];
 uniform vec4 civilLights[4];
 uniform int civilCount,lampCount;
 varying vec2 vWidth;
 varying vec4 vSurface;
 float pairTrack(float x){return abs(abs(x)-1.01);}
 float stripWear(float x,float w){return 1.-smoothstep(.054,w,pairTrack(x));}
 `+r.fragmentShader.replace(`#include <map_fragment>`,`
 vec2 road=vMapUv;
 float s=road.y,x=road.x;
 float closeUp=1.-smoothstep(19.,64.,length(vViewPosition));
 float cloud=texture2D(macro,road*vec2(.067,.029)).r;
 float stones=texture2D(macro,road*.297).r;
 float grit=texture2D(macro,road*.813).r;
 float field=clamp(cloud*3.8+stones*1.6,.0,1.);
 float shoulder=smoothstep(6.77,9.7,abs(x)+field*.99);
 float dirt=smoothstep(.26,.83,vSurface.x+.58*(field-.48));
 // Rolling wheel paths diverge at different rates and cut toward the apex.
 float path=x-vSurface.y;
 float lane1=path+.67*sin(.038*s)+.19*sin(.109*s);
 float lane2=x-3.73+.69*sin(.074*s-.8)+.19*sin(.156*s);
 float lane3=x+3.82+.48*sin(.116*s+1.7)+.29*cos(.063*s);
 float trackWeight=max(stripWear(lane1,.63),max(stripWear(lane2,.52)*.76,stripWear(lane3,.51)*.81));
 // Signed lateral distance to the nearest tyre, in track metres.
 float contact=pairTrack(lane1)<pairTrack(lane2)?lane1:lane2;
 contact=pairTrack(contact)<pairTrack(lane3)?contact:lane3;
 float offsetTyre=contact-(contact<0.?-1.01:1.01);
 float groove=abs(offsetTyre);
 // Individual wheel passes fade at different rates. Keep the channels
 // aligned with the normal, including where sand has filled a section.
 float trackAge=smoothstep(.055,.238,cloud+.48*stones+.27*grit);
 float rut=(1.-smoothstep(.068,.295,groove+stones*.29))*(.42+.58*trackAge);
 float drainage=texture2D(macro,road*.052+vec2(.415,.17)).r;
 float water=smoothstep(.46,.69,drainage*2.14+field*.25+vSurface.z*.15+rut*.095);
 float wet=water*climate;
 // A continuous, eroded road marking, broken where the asphalt ends.
 float laneX=x*vWidth.x;
 float centerX=(laneX+.5*vWidth.y)/(vWidth.x-abs(vWidth.y)/18.6);
 float dashed=(1.-smoothstep(1.86,2.08,abs(mod(s+4.5,9.)-4.5)))*step(3.,s);
 float brush=abs(centerX+.016*(grit-.14)+.006*sin(s*3.5));
 float bandWidth=max(fwidth(centerX)*.61,.004);
 float stripe=max(dashed*(1.-smoothstep(.073-bandWidth,.073+bandWidth,abs(brush-4.38))),
                   1.-smoothstep(.088-bandWidth,.088+bandWidth,abs(brush-8.21)));
 float flaked=smoothstep(.055,.29,grit*.85+stones+.55*cloud);
 float paintWear=mix(.29,.9,flaked)*(1.-smoothstep(.09,.53,dirt))*(1.-.78*rut);
 stripe*=paintWear;
 float median=paintWear*(1.-smoothstep(.058-bandWidth,.058+bandWidth,abs(brush-.132)));
 vec2 stud=vec2(centerX,mod(s+3.,6.)-3.);
 float reflector=(1.-smoothstep(.043,.081+bandWidth,length(stud)))*(1.-dirt)*closeUp;
 if(zone==2.)wet=clamp(.23+.63*water+.12*field-.09*trackWeight,0.,.84);
 if(zone==4.)wet+=.048+.15*vSurface.w;
 // Compress fine grit beneath the racing line. The shaded shoulder retains loose aggregate.
 vec2 pebbleUV=road*vec2(.61,.42);
 // Sample the local bank at the same scale as its gravel normal. This
 // also keeps a sampler free for the circuit's indirect lighting.
 vec3 pebble=texture2D(earth,pebbleUV).rgb;
 vec2 patchUV=road*vec2(.154,.107)+freshPaving*vec2(.034*sin(s*.049)+.007*cloud,.022*sin(x*.61));
 #if MATCHED_PAVING
 // Ground distance is in metres. Keep the measured 2.5 m grain size,
 // using a second, wider footprint to break up the repeated paving.
 vec2 aggregateUV=road*.4;
 patchUV=road*.19+vec2(.143*sin(s*.074),.023*sin(x*.55));
 vec3 scan=texture2D(binder,aggregateUV).rgb;
 vec2 pavement=vec2(clamp(.82+(scan.r-.79)*1.42,.1,1.),clamp(.56+2.08*(scan.g-.744),.14,.95));
 float recess=clamp((.56-scan.b)*5.,-.46,.62);
 vec3 grain=texture2D(map,aggregateUV).rgb;
 vec3 paving=texture2D(map,patchUV).rgb;
 vec3 neutralize=vec3(.94,1.045,1.22);
 grain*=neutralize*(.332-.138*recess);
 paving*=neutralize*.323;
 #else
 vec3 paving=texture2D(map,patchUV).rgb;
 vec2 pavement=texture2D(binder,patchUV).rg;
 vec3 grain=texture2D(map,road*.614).rgb;
 paving*=mix(1.,.245,freshPaving);
 grain*=mix(1.,.219,freshPaving);
 #endif
 float polish=trackWeight*(.36+.53*vSurface.z);
 vec3 tar=paving*1.38+grain*1.02;
 tar*=.63+clamp(stones*3.+grit*1.68,.06,.83);
 // Rubber builds up where riders brake, with pairs of long, fading skid arcs.
 float braking=smoothstep(.29,.87,vSurface.z)*smoothstep(-.6,.41,sin(s*.139+.7));
 float twinLines=1.-smoothstep(.068,.156,pairTrack(lane1+.33*sin(s*.117)+.16*stones));
 float rubber=braking*twinLines*(.42+.37*field);
 tar*=1.-.48*polish-.46*rubber;
 float edge=abs(abs(x+.034*field)-4.19);
 tar*=.99-.33*(1.-smoothstep(.007,.027,edge));
 // Repaired cuts, sealed cracks and fragmented edges.
 vec3 seed=fract(sin(floor(s/18.)*vec3(2.73,8.62,1.34))*3271.1);
 vec2 q=vec2(x-12.*(seed.x-.5),mod(s,18.)-5.-8.*seed.y);
 q.x+=q.y*(seed.y-.5)*.22;
 vec2 box=abs(q)-vec2(.53+seed.z*1.23,.95+2.64*seed.x);
 float sd=max(box.x,box.y)+.31*(stones+grit-.21);
 float repair=step(.28,seed.z)*(1.-smoothstep(-.034,.034,sd));
 float seal=(1.-smoothstep(.025,.069,abs(sd)))*step(.28,seed.z);
 float branch=abs(mod(x+.22*sin(s*2.)+.29*sin(s*.83)+.28*field+stones,7.1)-3.55);
 seal+=.76*(1.-smoothstep(.004,.035,branch))*smoothstep(.36,.63,field)*closeUp;
 tar=mix(tar,grain*1.16,repair*.74);
 tar*=1.-.53*seal;
 // Stretched, worn strips of asphalt and dusty singed shoulders. Split
 // the broad bands from the small aggregates so both survive at speed.
 float sweep=texture2D(macro,vec2(x*.36+.025*field,s*.031)).r;
 float dust=clamp(.32*field+.74*shoulder+.56*sweep-.26*polish,.0,1.);
 float tarWear=clamp(.26+.73*polish+.32*rubber+.24*repair-.55*sweep,0.,1.);
 tar*=mix(.71,1.31,smoothstep(.05,.24,sweep))*(.42+.58*pavement.r);
 tar=mix(tar,tar*vec3(1.52,1.19,.9)+vec3(.039,.022,.008),dust*dust);
 tar*=1.-.36*smoothstep(7.45,9.36,abs(x));
 tar=mix(tar,pebble*vec3(2.3,1.67,1.17),shoulder*smoothstep(.12,.85,field));
 // The photographed aggregate follows the road. Change the lateral offset
 // slowly and let tyre paths and patched areas interrupt the repeat.
 vec2 wearUV=road*vec2(.151,.136)+vec2(.185*sin(s*.072),.021*x);
 vec3 wearSample=texture2D(worn,wearUV).rgb;
 float looseEdge=smoothstep(5.65,9.45,abs(x)+.86*field+.53*stones);
 float scuff=clamp(.24+.46*looseEdge+.37*drainage-.27*polish-.29*repair,0.,.84);
 if(zone!=3.){
   vec3 aggregate=wearSample*vec3(.67,.94,1.23);
   #if MATCHED_PAVING
     // Expose the older base layer on eroded patches, not on every tile.
     float exposedBase=smoothstep(.048,.112,wearSample.g)*smoothstep(.025,.146,sweep+.055*shoulder);
     scuff=clamp(scuff+.48*exposedBase,0.,.89);
     aggregate=wearSample*vec3(.97,1.02,1.055);
     tar*=1.-.31*recess*closeUp;
     wet=clamp(wet+.41*recess*wet*closeUp,0.,1.);
   #endif
   tar=mix(tar,aggregate*(.71+.86*pavement.r),scuff);
   tar*=1.-.18*trackWeight*(1.-repair);
 }
 // Packed clay, eroded gravel, tyre cuts and standing water have independent specular response.
 vec2 rutUV=vec2((x+.39*sin(.066*s))*.37,s*.227);
 vec3 bed=texture2D(earth,road*.18).rgb;
 vec3 clay=texture2D(mud,rutUV).rgb;
 float erosion=clamp(field*.83+trackWeight*.62+rut*.26,.0,1.);
 vec3 soil=mix(bed*vec3(1.29,.86,.63),clay*vec3(1.86,2.41,2.8),erosion);
 float debris=clamp(.75-erosion+.67*shoulder,.07,1.);
 soil=mix(soil,pebble*vec3(2.93,1.91,1.59),debris);
 float tread=1.-smoothstep(.19,.28,abs(fract(road.y*6.55+groove*2.35)-.5));
 soil*=.64+field*.64+.14*trackWeight-rut*(.375+.23*tread*closeUp)+grit*.76;
 float ridge=smoothstep(.15,.32,groove)*(1.-smoothstep(.33,.55,groove));
 soil*=1.+ridge*(.17+.22*field)-.24*trackWeight;
 float puddle=clamp(wet*(1.26+.85*dirt),0.,1.);
 vec2 regionUV=road*vec2(.217,.195)+vec2(.035*cloud,.013*stones);
 vec3 localSoil=texture2D(earth,regionUV).rgb;
 float ridgeMask=smoothstep(.16,.49,groove+.11*stones);
 float shoulderMix=clamp(shoulder*.65+debris*.38+.39*ridgeMask+.34*field,0.,1.);
 float frost=0.;
 if(zone==3.){
    frost=clamp(.31+.7*field+.5*shoulder-.38*trackWeight,0.,1.);
    float chips=texture2D(earth,road*.076+vec2(.27,.11)).r;
    float pack=smoothstep(.22,.68,frost*.47+.53*chips+.26*localSoil.r-.49*trackWeight-.16*rut);
    vec3 glaze=mix(vec3(.018,.065,.122),vec3(.128,.29,.41),clamp(.36*field+.53*chips+.36*grain.g,0.,1.));
    vec3 snow=localSoil*vec3(.84,.93,1.06)*(.46+.44*grit+.39*chips);
    soil=mix(glaze,snow,pack)*(.78+.27*field-.31*rut)+.027*ridge;
    frost=pack;
    soil=mix(soil,vec3(.43,.61,.76)*(.42+localSoil.b),.19);
    tar=mix(tar*vec3(.89,1.16,1.46),glaze,.18+.52*shoulder);
    float slush=smoothstep(.32,.85,.25+.77*looseEdge+.44*drainage+.62*wearSample.g-.41*trackWeight);
    tar=mix(tar,vec3(.78,.9,1.)*(.043+wearSample.g*1.22),.18+.73*slush);
    // Clear, compressed ice follows wheel paths. Broken snow gathers in
    // the rough margins. Keep the same samples for colour and smoothness.
    float polishedIce=smoothstep(.26,.86,trackWeight*.58+rut*.37+drainage*.93+.17*field);
    float rimIce=smoothstep(.08,.43,looseEdge+.33*ridge+.2*chips)*(1.-polishedIce);
    tar*=mix(vec3(1.),vec3(.66,.78,.87),polishedIce*(1.-slush));
    tar+=vec3(.068,.083,.097)*rimIce*(.55+chips);
    puddle=mix(.09+.38*polishedIce*(1.-.77*slush),.89-.72*pack,dirt);
 }else if(zone==4.){
    soil=mix(clay*vec3(1.54,1.46,1.22),localSoil*.76,clamp(.085+.73*shoulderMix-.33*trackWeight,.04,.9))*(.62+field*.58-rut*.41);
    soil*=1.-.18*tread*closeUp*rut;
    puddle*=.53;
 }else if(zone==5.){
    vec3 sand=localSoil*mix(vec3(1.62,1.52,1.21),vec3(1.28,1.04,.71),float(SHELL_SAND));
    float wetLine=smoothstep(.39,.69,field+.22*drainage+.18*rut);
    soil=sand*(.76+grit*.72-.22*rut+.16*ridge-.13*rut*tread*closeUp);
    soil*=vec3(1.)-vec3(.31,.33,.29)*wetLine;
    puddle=wetLine*.26;
    tar=mix(tar,soil,.59*shoulder);
 }
 #if TRACK_ID==2 || TRACK_ID==4 || TRACK_ID==1
 float standing=impound(road,grit,rut,dirt,shoulder,vViewPosition.z);
 puddle=mix(puddle*(zone==2.?.68:.8),.98,standing);
 #endif
 // Filled longitudinal saw-cuts follow the paving lanes. Small pools collect at the seam.
 float joint=abs(abs(x+.013*sin(s*2.4)+.04*(field-.5))-3.29);
 float sealLine=(1.-smoothstep(.012,.053,joint))*(1.-smoothstep(14.,42.,length(vViewPosition)));
 tar*=1.-.51*sealLine;
 puddle=max(puddle,climate*.65*sealLine*(1.-dirt));
 if(zone==4.) puddle=max(puddle,.84*smoothstep(.54,.71,.53*field+drainage*1.15+.15*rut+.16*vSurface.w));
 tar=mix(tar,vec3(.49,.47,.405)*(.77+.4*pavement.r),stripe);
 tar=mix(tar,vec3(.76,.422,.068)*(.81+.35*pavement.r),median);
 // Per-wheel fine tracks and wind-blown ripples fade before the pixel footprint exceeds a ridge.
 float detailMask=1.-smoothstep(.05,.21,fwidth(s));
 // The existing height scan drives pits, rolled aggregate and the
 // specular width together. Keep paint and standing water independent.
 float exposed=detailMask*(1.-dirt)*(1.-puddle)*(1.-max(stripe,median));
 float aggregateHeight=clamp((pavement.r-.77)*2.3+(grit-.13)*.9,-.68,.63);
 #if MATCHED_PAVING
   aggregateHeight=clamp(aggregateHeight-recess*.72,-.77,.68);
 #endif
 float rolled=exposed*(.32+.68*tarWear);
 tar*=1.+aggregateHeight*exposed*.47-.22*rolled;
 float sandRipple=sin(road.y*17.+x*4.21+2.9*field+sin(x*1.14+.47*s));
 // Paired herringbone blocks, longitudinal land and displaced lips.
 // Fade the pattern before its pitch falls below a pixel on the horizon.
 float printAA=1.-smoothstep(.038,.115,fwidth(s)+bandWidth*.54);
 float bedEdge=groove+grit*.047;
 float contactBed=(1.-smoothstep(.084,.17,bedEdge))*closeUp*(.42+.58*trackAge);
 float lip=1.-smoothstep(.0,.078,abs(bedEdge-.184));
 float tooth=abs(fract(5.38*s+groove*3.14+.36*offsetTyre+.12*grit)-.5);
 float imprint=printAA*contactBed*smoothstep(.013,.034,groove)*(1.-smoothstep(.11,.245,tooth));
 float gritLip=lip*closeUp*(.37+.63*field)*trackAge;
 soil*=1.+.18*gritLip-.31*imprint-.125*contactBed+.096*detailMask*sandRipple*(zone==5.?1.:.32)*shoulderMix;
 // Debris collects outside the swept line and along the painted shoulder.
 float marbles=closeUp*smoothstep(5.58,8.4,abs(x)+field*.88)*smoothstep(.12,.32,grit+.27*stones);
 tar*=1.-.46*marbles-.17*contactBed*(.35+.65*braking);
 tar*=1.-.12*imprint*braking;
 tar*=.96+.13*detailMask*(pavement.g-.41);
 diffuseColor.rgb=mix(tar,soil,dirt)*(1.-.57*puddle);
 // Rubber laid on tarmac, compression and displaced grit in loose ground.
 // Read the same tyre history in the main camera and vehicle reflections.
 vec4 prints=texture2D(traceMap,vec2(.5+laneX/24.,s/lapMetres));
 float trackFade=(1.-smoothstep(23.,72.,length(vViewPosition)))*(1.-smoothstep(.12,.54,bandWidth));
 float softRoad=zone==3.?max(dirt,.76):dirt;
 float printDepth=prints.r*trackFade*softRoad;
 float printRim=prints.g*trackFade*softRoad;
 float printSlip=prints.b*trackFade;
 float crossGroove=prints.a*2.-1.;
 float lug=abs(fract(5.95*s+.57*abs(crossGroove)+.13*grit)-.5);
 float treadShadow=(1.-smoothstep(.095,.245,lug))*printAA;
 float wheelWear=printDepth*(.34+.45*treadShadow);
 diffuseColor.rgb*=1.-.53*printSlip*(1.-softRoad)-wheelWear*(.87+.26*grit)+.26*printRim;
 if(zone==3.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.053,.13,.21),.35*printDepth);
 // Fractured tar around sealed transverse cuts. A fine band of exposed
 // stone catches sunlight on either side of the recessed expansion gap.
 float crossAA=clamp(.63*fwidth(s),.005,.28);
 float ageBand=mod(s+2.1,37.);
 float cut=ageBand-8.4+.019*x+.074*(field-.49)+.049*(grit-.18)+.009*sin(13.6*x);
 float jointFade=closeUp*(1.-dirt)*(1.-smoothstep(.035,.185,crossAA));
 float opening=(1.-smoothstep(.013,.023+crossAA,abs(cut)))*jointFade;
 float brokenEdge=(1.-smoothstep(.009,.031+crossAA,abs(abs(cut)-.041)))*jointFade;
 float saw=smoothstep(.02,.19,grit+.15*stones);
 diffuseColor.rgb*=1.-opening*.84+brokenEdge*(saw*.53-.21);
 // Rolled aggregate with a thin film of swept rubber beside the centreline.
 float milling=smoothstep(.082,.19,stones+.17*grit)*closeUp*(1.-puddle)*(1.-dirt);
 float glintMask=detailMask*smoothstep(.13,.36,pavement.g*grit*3.2+.18*stones);
 diffuseColor.rgb*=1.+milling*(.39*glintMask-.116*trackWeight);
 // The wheel grooves break up reflected sky and cut through surface water.
 if(zone==2.)puddle*=1.-.46*printSlip-.17*contactBed;
 if(zone==3.)puddle=clamp(puddle+.15*printDepth-.11*printRim,0.,1.);
 float section=mod(s,610.);
 float roof=step(.52,climate)*smoothstep(604.,615.,s)*(1.-smoothstep(2410.,2440.,s));
 float shade=roof*smoothstep(0.,9.,section)*(1.-smoothstep(63.,72.,section));
 diffuseColor.rgb*=1.-.74*shade;
 `).replace(`#include <roughnessmap_fragment>`,`
 float asphaltRough=clamp(.49+.31*pavement.g+.11*dust-.29*tarWear-.18*seal+scuff*(.06+wearSample.g),.32,.92);
 float roughnessFactor=mix(asphaltRough,.94-.28*erosion,dirt);
 roughnessFactor-=rolled*(.092+.134*aggregateHeight);
 roughnessFactor=mix(roughnessFactor,.38+.16*grit,max(stripe,median));
 if(zone==3.)roughnessFactor=mix(.55,.23+.65*frost,dirt);
 roughnessFactor=clamp(roughnessFactor+.08*marbles*(1.-dirt)-.082*contactBed+.054*gritLip*dirt,.19,.98);
 roughnessFactor=mix(roughnessFactor,.125,puddle);
 roughnessFactor+=.16*brokenEdge-.12*opening+milling*(.063-.19*glintMask);
 roughnessFactor=clamp(roughnessFactor-.17*printDepth+.096*printRim+.117*printSlip,.095,.97);
 `).replace(`#include <normal_fragment_maps>`,`
 #if MATCHED_PAVING
 vec3 asphaltN=texture2D(normalMap,aggregateUV).xyz*2.-1.;
 asphaltN.xy*=.67+.34*closeUp;
 asphaltN.xy+=closeUp*(texture2D(normalMap,patchUV).xy-.5)*.49;
 asphaltN.z=max(.61,asphaltN.z);
 #else
 vec3 asphaltN=texture2D(normalMap,patchUV).xyz*2.-1.;
 asphaltN.xy+=closeUp*(texture2D(normalMap,road*.614).xy-.5)*1.17;
 #endif
 // Reuse the regional rock normal at gravel scale. This keeps the
 // weathered road inside the 16-sampler budget with shadows enabled.
 vec3 rockN=texture2D(earthN,pebbleUV).xyz*2.-1.;
 vec3 mixedN=asphaltN*vec3(vec2(mix(2.28,1.21,freshPaving)),1.);
 // Fully paved pixels don't use the mud or subsoil normals. Evaluate
 // gradients before diverging so the transition keeps its mip level.
 vec2 roadDx=dFdx(road),roadDy=dFdy(road);
 vec2 rutDx=dFdx(rutUV),rutDy=dFdy(rutUV);
 vec2 regionDx=dFdx(regionUV),regionDy=dFdy(regionUV);
 if(dirt>0.){
   vec3 soilN=textureGrad(earthN,road*.18,roadDx*.18,roadDy*.18).xyz;
   vec3 rutN=textureGrad(mudN,rutUV,rutDx,rutDy).xyz;
   mixedN=mix(mixedN,mix(soilN,rutN,erosion)*2.-1.,dirt);
 }
 mixedN=mix(mixedN,rockN,mix(.14+.61*shoulder,debris,dirt));
 if(zone>=3.&&dirt>0.){
   vec3 detailN=textureGrad(earthN,regionUV,regionDx,regionDy).xyz*2.-1.;
   detailN.xy*=zone==3.?.86:zone==4.?.91:.73;
   detailN.x+=.17*sign(x)*ridge;
   mixedN=mix(mixedN,detailN,dirt*(zone==4.?.34+.53*shoulderMix:.91));
 }
 // Face the inward slope into the rut and turn it back at its raised lip.
 mixedN.x+=dirt*closeUp*trackAge*sign(offsetTyre)*(.24*lip*sign(bedEdge-.184)-.26*smoothstep(.055,.127,groove)*(1.-smoothstep(.126,.18,groove)));
 mixedN.xy*=1.+exposed*.31-rolled*.42;
 #if TRACK_ID == 5
   mixedN.y+=.13*sandRipple*detailMask*shoulderMix*dirt*(1.-rut);
 #endif
 mixedN.y+=dirt*.16*imprint*(tooth*8.-.8);
 mixedN.xy*=mix(.82,1.55,closeUp)*(1.-.965*puddle);
 float waveHeight=0.;
 #if TRACK_ID == 2
 // A shallow impact has a steep lip and a softer, trailing trough.
 // Filter both lobes before they become subpixel in the distance.
 float rainPixel=length(fwidth(road)) * 2.35;
 if(puddle>.22 && closeUp>.02 && shade<.1 && rainPixel<.31){
   vec2 drops=road*2.35;
   vec3 seeds=fract(vec3(floor(drops),floor(drops.x))*.1031);
   seeds+=dot(seeds,seeds.yzx+33.33);
   vec3 jitter=fract((seeds.xxy+seeds.yzz)*seeds.zyx);
   float cycle=sunTime*(1.86+.93*jitter.x)+jitter.z;
   float age=fract(cycle);
   vec2 centre=.33+.34*fract(jitter.xy+floor(cycle)*vec2(.371,.618));
   vec2 delta=fract(drops)-centre;
   float r=length(delta);
   float reach=age*(.44-.14*age);
   float ring=r-reach;
   float width=.029+.031*age+.47*rainPixel;
   float crest=1.-smoothstep(.003,width,abs(ring));
   float trough=1.-smoothstep(.006,width*1.23,abs(ring+.049));
   float attenuation=(1.-age)*smoothstep(.23,.71,puddle)*closeUp*(1.-smoothstep(.043,.31,rainPixel));
   float amplitude=attenuation*(.041/(.041+.55*rainPixel))*(.64+.53*jitter.y);
   mixedN.xy+=delta*(.18*amplitude*(crest-.78*trough)/max(.041,r));
   waveHeight=amplitude*crest;
 }
 #endif
 mixedN.y+=sign(cut)*(.67*opening-.31*brokenEdge);
 mixedN.x+=.053*x/8.-.037*shoulder*sign(x);
 mixedN.x-=crossGroove*printDepth*.69;
 mixedN.y+=treadShadow*printDepth*(lug-.11)*1.47;
 normal=normalize(tbn*mixedN);
 `).replace(`#include <opaque_fragment>`,`
 float reflection=exp(-abs(abs(x)-5.65)*1.92)*(.52+.39*cos(s*1.047));
 if(zone==3.){
   // Cool the warm pit environment reflected in the ice, retaining the
   // high frequency relief and the highlights seen at grazing angles.
   float skyLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
   vec3 cold=vec3(.63,.92,1.19)*skyLight+vec3(.048,.091,.134)*frost;
   outgoingLight=mix(outgoingLight,cold,dirt*.72);
 }
 outgoingLight=mix(outgoingLight,outgoingLight*.51+vec3(.17,.124,.071)*reflection*(.32+field*1.41),shade);
 // Cloud fronts and dappled light in metres, anchored to the circuit.
 vec2 castUV=vec2(x+.31*s,s);
 float mist=texture2D(macro,castUV*.009+sunTime*vec2(.002,.003)).r;
 float sunlight=smoothstep(.048,.185,mist);
 float cover=0.;
 if(zone==4.||zone==2.){
    vec2 sway=vec2(.006*sin(sunTime*1.26+.61*x),.004*cos(sunTime*.87+s*.35));
    float crown=texture2D(macro,castUV*vec2(.098,.074)+sway).r;
    float lace=texture2D(macro,castUV*.47+sway*2.).r;
    cover=smoothstep(.16,.36,crown*1.41+lace*.69+.063*shoulder)*(zone==4.?1.:.47);
 }
 vec3 day=mix(vec3(.81,.86,.94),vec3(1.22,1.14,1.04),sunlight);
 outgoingLight*=mix(day,vec3(.43,.55,.64),cover*(1.-vSurface.w));
 float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 outgoingLight+=mix(vec3(.39,.58,.78),vec3(.077,.141,.109),cover)*grazing*puddle*.21*(1.-vSurface.w);
 ${i?`outgoingLight*=sunTransmission(road);`:``}
 if(zone==4.){
   float lamp=exp(-abs(abs(x)-8.87)*.71-abs(mod(s+4.5,9.)-4.5)*.98);
   outgoingLight+=vSurface.w*vec3(1.,.41,.105)*lamp*(.41+2.3*puddle);
 }
 if(length(vViewPosition)<76.){
   outgoingLight+=reflector*vec3(1.,.58,.1)*(.67+2.8*grazing);
   for(int j=0;j<4;j++){
     if(j>=civilCount)break;
     vec4 car=civilLights[j];
     float ds=s-car.y;
     ds=(ds-round(ds/lapMetres)*lapMetres)*sign(car.z);
     float along=abs(ds)-abs(car.z);
     if(along<-.18||along>15.)continue;
     float dx=abs(laneX-car.x)-.74;
     float tail=exp(-1.05*abs(along)-3.6*abs(dx));
     float beam=exp(-.21*abs(along)-dx*dx/(.14+.095*along));
     float streak=exp(-.37*abs(along)-7.*abs(dx+.07*(field-.5)))*puddle;
     outgoingLight+=ds<0.?vec3(1.,.035,.006)*car.w*(tail*.49+streak):
       vec3(.7,.83,1.)*(beam*(.059+.17*climate+.34*vSurface.w)+streak*.83);
   }
   for(int j=0;j<8;j++){
     if(j>=lampCount)break;
     vec4 light=tailLamps[j];
     float gap=light.y-s;
     gap-=round(gap/lapMetres)*lapMetres;
     if(light.w<.01||gap<1.7||gap>10.)continue;
     float along=gap-2.32;
     float crossRoad=abs(laneX-light.x+light.z*2.25)-.73;
     float halo=exp(-2.22*abs(along)-3.45*abs(crossRoad));
     // A rough wet patch breaks the lamp into a long, uneven streak.
     // Stretch along the travel direction, not across the tyre tracks.
     float streakWidth=abs(crossRoad+.092*(field-.5)+.12*(grit-.11));
     // The reflection narrows on smooth water. Its apparent length
     // increases at grazing angles while aggregate breaks up the edges.
     float sheen=puddle*(.76+.24*grazing);
     float glint=exp(-(.78-.53*sheen)*abs(along)-(4.4+2.1*sheen)*streakWidth)*puddle;
     outgoingLight+=vec3(1.,.043,.012)*light.w*(halo*.26+glint*(.41+field*.83+grit));
     float jet=jetPower[j];
     if(jet>.05){
       float dx=abs(laneX-light.x+light.z*gap)-.69;
       float spread=abs(along-.63*jet);
       float pool=exp(-spread*1.72-dx*dx*4.35);
       float trail=exp(-.49*spread-6.6*abs(dx+.21*(field-.5)))*puddle;
       outgoingLight+=vec3(.019,.37,1.18)*jet*(pool*.54+trail*1.7);
     }
   }
 }
 #include <opaque_fragment>
 // The opaque road owns alpha in the offscreen HDR buffer.
 gl_FragColor.a=1.-.89*clamp(puddle*(.87+.16*grit)+.24*waveHeight,0.,1.);
 `)},Eb(s,i,a)}function n8(e,t,n,r){let i=new tt,a=[],o=[],s=[],c=[],l=[],u=[],d=0,f=0,p=t=>{let n=0;for(let r=-6;r<=6;r++)e.at(t+r).dirt&&(n+=1/13);return n};for(let t=n;t<=r;t++){let r=e.at(t),i=p(t),m=e.at(t+9).k,h=z.clamp(m*156,-3.4,3.4),g=Math.min(1,Math.abs(m)*65),_=a.length/3,v=i?H?14:34:H?6:10,y=(e,n,u)=>{let d=e+z.clamp(e/9.3,-1,1)*r.widthDelta;a.push(r.p.x+r.r.x*d+r.u.x*n,r.p.y+r.r.y*d+r.u.y*n,r.p.z+r.r.z*d+r.u.z*n),o.push(r.u.x-r.r.x*u,r.u.y-r.r.y*u,r.u.z-r.r.z*u),s.push(i,h,g,+!!r.cave),c.push(1+r.widthDelta/9.3,r.works),l.push(e,t)};for(let e=0;e<=v;e++){let n=(e/v-.5)*18.94;if(!i){y(n,0,0);continue}let r=n-h+.67*Math.sin(t*.038)+.19*Math.sin(t*.109),a=Math.abs(r)-1.01,o=z.smoothstep(Math.abs(n),6.5,9.47);y(n,i*(.012*Math.sin(n*9+t*.83)+.008*Math.sin(n*2-t*.5)-.04*Math.exp(-a*a*6)+o*(.126+.083*Math.sin(t*.42+n))),i*(.108*Math.cos(n*9+t*.83)+.016*Math.cos(n*2-t*.5)+.48*a*Math.exp(-a*a*6)*Math.sign(r)+o*.083*Math.cos(t*.42+n)))}if(t>n&&!e.at(t-1).gap){let e=0,t=0;for(;e<d||t<v;){let n=(e+1)*v-(t+1)*d;n<=0&&u.push(f+e,f+e+1,_+t+ +(n===0)),n>=0&&(u.push(f+e,_+t+1,_+t),t++),n<=0&&e++}}d=v,f=_}i.setAttribute(`position`,new b(a,3)),i.setAttribute(`uv`,new b(l,2)),i.setAttribute(`normal`,new b(o,3)),i.setAttribute(`surface`,new b(s,4)),i.setAttribute(`roadWidth`,new b(c,2)),i.setIndex(u);let m=new B(i,t);return m.receiveShadow=!0,m.userData.trackStrip=!0,m}function r8(e,t,n,r,i){let{bar:a,tube:o,finish:s}=vp(),c=2369584,l=5592666,u=(e,n,r)=>t.roadside(e,n,0).add(new L(0,r,0)),d=[n+19,r-19];for(let e of d){let n=(t,n)=>u(e,t,n);for(let r of[-1,1]){let o=r*10.94,s=n(o,-23),u=n(o,26),d=t.at(e).f;a(s,u,2.19,2.19,i,`column`,d);for(let e=0;e<4;e++){let t=3.65-e*.38;a(n(o,-3.2+e*.68),n(o,-2.52+e*.68),t,t,c,`column`,d)}a(n(o,24.88),n(o,25.8),2.72,2.58,l,`column`,d);for(let e of[7.86,17.84]){let t=(t,r)=>n(o+1.55*Math.cos(t),e+r).addScaledVector(d,1.55*Math.sin(t));a(n(o,e-.22),n(o,e),3.18,3.18,l,`column`,d);for(let e=0;e<8;e++){let n=e*Math.PI/4,r=n+Math.PI/4;a(t(n,0),t(n,1.02),.056,.056,c);for(let e of[.51,1.01])a(t(n,e),t(r,e),.054,.054,0xe6a944)}}for(let n of[-1,1])for(let r of[-1,1]){let i=d.clone().multiplyScalar(n*1.09).addScaledVector(t.at(e).r,r*.85);a(s.clone().add(i),u.clone().add(i),.29,.29,0xaa3619)}for(let e=-6;e<=12;e++){let t=2*e;a(n(o,t),n(o,t+.19),2.37,2.37,c,`column`,d)}a(n(o,25.9),n(o,26.43),2.51,2.51,c),a(n(o,26.43),n(o,26.86),.58,.58,0xff470c),a(n(o,8.55),n(0,14.4),.64,.85,i,`girder`,d),a(n(o,23.4),n(0,17),.64,.85,i,`girder`,d);for(let e=0;e<5;e++){let t=e*2.17*r,o=t+2.17*r;a(n(t,14.77),n(o,16.97),.24,.24,i),a(n(t,16.97),n(o,14.77),.24,.24,i)}}for(let e of[14.64,17.04,24.1])a(n(-11,e),n(11,e),1.19,.78,i,`girder`);for(let e of[14.18,17.5])a(n(-11,e),n(11,e),1.03,.134,l)}for(let e of[-1,1]){let s=e*10.39,f=e=>e<d[0]?1+24*(e-n)/19:e>d[1]?1+24*(r-e)/19:4.22+20.78*((e-(n+r)*.5)/((r-n)*.5-19))**2,p=e=>u(e,s,f(e)),m=[];for(let e=n;e<=r;e++)(e===r||e%2==0||d.includes(e))&&m.push(p(e));o(m,.177,i,10);for(let e=n;e<r;e+=2)if(!t.at(e).gap){if(e%4==0){o([u(e,s,.42),p(e)],.049,l,6),a(u(e,s,.46),u(e,s,1.74),.183,.18,i);for(let n of[-1,1]){let r=p(e).addScaledVector(t.at(e).f,.16*n);a(r.clone().add(new L(0,-.32,0)),r.clone().add(new L(0,.21,0)),.44,.079,c,`bar`,t.at(e).f)}a(p(e),p(e).add(new L(0,.236,0)),.41,.41,l)}for(let t of[1.13,1.55,-2.82])a(u(e,s,t),u(e+2,s,t),.145,.148,c);a(u(e,s,0),u(e+2,s,-2.81),.214,.207,i),a(u(e,s,-2.82),u(e+2,s,0),.217,.203,i),a(u(e,s,-.11),u(e,s,1.58),.098,.097,l)}}let f=s(),{index:p,attributes:m}=f.geometry,h=t.at(n).p,g=t.at(r).p.clone().sub(h);g.multiplyScalar(1/Math.max(1,g.lengthSq()));let _=Array.from({length:32},()=>[]),v=new L,y=p.array;for(let e=0;e<y.length;e+=3){let t=v.fromBufferAttribute(m.position,y[e]).sub(h).dot(g);_[z.clamp(Math.floor(t*_.length),0,_.length-1)].push(y[e],y[e+1],y[e+2])}let b=0;for(let e of _)y.set(e,b),b+=e.length;f.userData.trackStrip=!0,f.name=`suspension-span`,e.add(f)}var{sin:i8,cos:a8,abs:o8,floor:s8,PI:c8}=Math,l8=e=>o8(i8(e*123.49+54)*4724.11)%1,u8={};async function d8(e){let t=new D,n={raceFans:t4,horizons:tg,flora:T6,storm:cg,weathering:w6};await Promise.all(e.map(async e=>{if(u8[e])return;let r=await(n[e]?t.loadAsync(n[e]):ou(t,e+`.webp`));e===`raceFans`&&(r.anisotropy=2),e!==`weathering`&&(r.colorSpace=ut),(e===`tar`||e===`weathering`)&&(r.wrapS=r.wrapT=se,r.anisotropy=H?2:8),u8[e]=r}))}function f8(){return d8([`flora`,`weathering`,`raceFans`])}async function p8(){await d8(H?[`tar`,`wearplate`]:[`raceFans`,`tar`,`wearplate`,`flora`,`weathering`]),u8.wearplate.wrapS=u8.wearplate.wrapT=se,u8.soft=E1(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`white`),t.addColorStop(.26,`#ffffff96`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,128,128)}),u8.shadow=E1(256,256,e=>{e.shadowBlur=17,e.shadowColor=`#000`,e.fillStyle=`#000`;for(let t=0;t<3;t++)e.fillRect(45,37,166,182)})}function m8(e,t,n,r,i,a,o){let c=new s({side:1,depthWrite:!1,uniforms:{sky:{value:e},...o?{skyVolume:o,cloudTime:i,turbulence:{value:a}}:{},haze:{value:t},band:{value:n},axis:{value:r},photo:{value:+(e===ah)}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 v;uniform sampler2D sky;uniform vec3 haze,axis;uniform float band,photo;
 ${o?``:`#define STILL`}
 ${o?xm:``}
 vec3 solar(vec3 d){
    float f=max(0.,dot(d,axis));
    float disc=smoothstep(.999934,.999972,f);
    float cloud=band==2.?.07:band==1.?.41:1.;
    vec3 light=band<1.5?vec3(1.,.59,.24):vec3(1.,.93,.78);
    return light*cloud*(.25*pow(f,36.)+.91*pow(f,640.)+7.5*disc);
 }
 #ifdef COURSE_LIGHT
 uniform vec3 earthTint;
 uniform float skyGain;
 #endif
 void main(){
 vec3 d=normalize(v);
 vec3 skyLight=haze;
 if(photo>.5 && band<3.){
   float sunAz=atan(axis.x,-axis.z);
   float az=(atan(d.x,-d.z)-sunAz)*.15915494+(band==2.?.554:band==1.?.641:.606);
   float el=asin(clamp(d.y,-1.,1.));
   float skyY=1.-(.488-.31831*el+(band==1.?-.024:0.))*(.5*float(textureSize(sky,0).x))/float(textureSize(sky,0).y);
   vec3 radiance=textureLod(sky,vec2(az,skyY),0.).rgb;
   float directional=pow(max(0.,dot(d,axis)),7.);
   vec3 skyTint=band==2.?vec3(.46,.59,.74):band==1.?vec3(.86,.68,.69):vec3(1.12,.92,.85);
   radiance*=skyTint*(1.09+directional*.38);
   radiance=mix(haze*.85,radiance,smoothstep(-.11,.12,d.y));
   skyLight=radiance+solar(d);
 }else if(band==4. && photo<.5){
   vec3 sun=normalize(vec3(.46,.41,-.813));
   float glare=clamp(dot(d,sun),0.,1.);
   vec3 zenith=mix(vec3(.93,.84,.58),vec3(.10,.36,.62),smoothstep(-.06,.66,d.y));
   vec3 air=mix(haze,zenith,smoothstep(-.13,.19,d.y));
   vec2 cloudUV=d.xz/(.36+max(0.,d.y));
   float vapor=texture2D(sky,cloudUV*.21).r+.56*texture2D(sky,cloudUV*.51).r;
   air=mix(air,vec3(1.26,1.11,.84),.48*smoothstep(.145,.38,vapor));
   skyLight=air+vec3(1.,.76,.39)*(.78*pow(glare,21.)+6.*pow(glare,1640.));
 }else if(photo>.5){
   float az=(atan(d.x,-d.z)-atan(axis.x,-axis.z))*.15915494+(band==3.?.639:.596);
   float el=asin(clamp(d.y,-1.,1.));
   vec2 viewUV=vec2(az,clamp(.2+el*.63662+(band==5.?.028:band==3.?.063:0.),.002,.998));
   vec3 skyCol=textureLod(sky,viewUV,0.).rgb;
   if(band==3.){
     skyCol=pow(skyCol,vec3(1.17,1.08,.96))*vec3(.72,.89,1.06);
   }
   if(band==5.)skyCol=pow(skyCol,vec3(1.08,.91,.92))*vec3(.84,1.13,1.27);
   if(band==4.)skyCol*=vec3(1.09,1.04,.92);
   float forward=pow(max(dot(d,axis),0.),8.);
   skyCol+=vec3(1.,.83,.58)*forward*.19;
   float mist=.51*(1.-smoothstep(-.06,.078,d.y));
   skyLight=mix(skyCol,haze,mist)+solar(d);
 }else{
 float u=atan(d.x,-d.z)*.15915494+.538;
 float t=.195+asin(d.y)*.78;
 if(band==1.) t=.31+asin(d.y)*1.83;
 float x=.04+fract(u)*.96;
 float y=clamp(t,.005,.995);
 if(band==2.)y=clamp(.213+asin(d.y)*1.21,.009,.989);
 if(band>2.5)y=(5.-band+clamp(.161+asin(d.y)*1.16,.019,.98))/3.;
 vec3 c=texture2D(sky,vec2(x,y)).rgb;
 if(x>.96)c=mix(c,texture2D(sky,vec2(x-.96,y)).rgb,smoothstep(.96,1.,x));
 if(band<2.5){
 c=mix(haze*.77,c,smoothstep(-.09,.13,d.y));
 if(band==1.)c=mix(haze*.75,c,.31+.59*smoothstep(.016,.32,d.y));
 if(band==2.)c+=haze*vec3(.22,.28,.37)*(1.-smoothstep(.025,.33,d.y));
 c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.17);
 }else c=mix(haze,c,.58+.42*smoothstep(-.05,.2,d.y));
 skyLight=c+solar(d);
 }
 #ifndef STILL
 skyLight=atmosphere(skyLight,d);
 #endif
 #ifdef COURSE_LIGHT
   vec3 bounce=earthTint*(.22+.30*smoothstep(-1.,-.1,d.y));
   skyLight=mix(bounce,min(vec3(9.),skyLight*skyGain),smoothstep(-.065,.15,d.y));
 #endif
 gl_FragColor=vec4(skyLight,1.);
 #include <colorspace_fragment>
 }`}),l=new B(new xe(690,48,24),c);return l.renderOrder=10,l}async function h8(e,t,n,r,i,a=null,o=null){let c=t.id,l=[`panorama`,`refinery`,`storm`,`horizons`,`tar`,`horizons`][c];!ah&&!u8[l]&&await d8([l]);let u=ah||u8[l];u.wrapS=se,u.needsUpdate=!0,e.fog=new E([0xc09276,0xa47973,8625324,0xaccfea,8689548,8899044][c],H?[.0045,.0049,.0056,.0047,.0055,.004][c]:[.00276,.00315,.00392,.0031,.0041,.00252][c]);let d=sp(e,t,n,ah,!!a),f=m8(u,e.fog.color,c,n,d,i,a);e.add(f);let p=[];U.range?wm(e,c,n,d,i,a):E6(e,c,n);let m=fb(t,u8.flora);e.add(m),ib(e,t,d,p,u8.tar,H);let h=wt(t,d),g=u6(t,d,H,U.understory?.map),_=xu(t),v=tm(t),y=b6(t,oh,d,v?.addition)??C6(t,d,v?.addition),x=T3(c,u8.weathering),S=await o;S&&(S.format=ve,S.flipY=!1);let C=t8(t,u8.tar,d,r,S,u8.weathering),w=bu(c,!1,S,t.length),T=c===5?dp(d):null,D=c===4?function(){let e=new Ee({...U.vault||U.rocks_ground_05,color:0xcbc7bd,roughness:.72,side:2,normalScale:new re(1.16,1.16)});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
     vec2 st=vMapUv;
     float station=st.x*5.;
     float section=st.y*5.;
     vec3 layers=texture2D(map,st*vec2(.43,.67)).rgb;
     vec3 bedrock=texture2D(map,st+layers.rg*.11).rgb;
     float seep=smoothstep(.075,.32,texture2D(map,st*vec2(1.92,.27)).g);
     diffuseColor.rgb*=bedrock*(.82+layers*1.38)*mix(vec3(.59,.69,.75),vec3(1.),seep);
     float beam=length(vec2(mod(station+4.5,9.)-4.5,min(section,36.-section)-1.72));
     float light=1./(1.+.39*beam*beam);
     float skylight=pow(max(0.,sin(section*.087266)),2.);
   `).replace(`#include <roughnessmap_fragment>`,`
     float roughnessFactor=.34+.49*seep;
   `).replace(`#include <opaque_fragment>`,`
     float relief=clamp(.53+dot(normal,normalize(vec3(.35,-.68,.23)))*.44,.08,1.);
     outgoingLight+=diffuseColor.rgb*relief*(vec3(3.4,1.64,.47)*light+vec3(.16,.29,.52)*skylight);
     #include <opaque_fragment>
   `)},e}():null,O=U.concrete||v?.cast||U.rocks_ground_05,k=H?new pe({vertexColors:!0,side:2}):new Ee({vertexColors:!0,side:2,roughness:.8});k.onBeforeCompile=H?e=>{e.uniforms.grunge={value:u8.tar},e.uniforms.castMap={value:O.map},e.uniforms.castBump={value:O.normalMap},e.vertexShader=`varying vec3 wall;varying vec2 railUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 wall=position;railUV=uv;`),e.fragmentShader=`varying vec3 wall;varying vec2 railUV;uniform sampler2D grunge,castMap,castBump;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec3 across=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
        vec2 form=across.y>.72?wall.xz:vec2(across.x>across.z?wall.z:wall.x,wall.y)*2.31;
        vec2 formwork=across.y>.72?form*.37:form*.16;
        vec3 cement=texture2D(castMap,formwork).rgb;
        float grit=texture2D(grunge,form*.46).r;
        float pits=smoothstep(.029,.26,cement.g);
        bool rolled=railUV.x < -9.5||railUV.y<0.;
        bool timber=railUV.x < -10.5;
        if(timber){
          float fibre=texture2D(grunge,formwork*vec2(6.,.29)).r;
          diffuseColor.rgb*=.36+clamp(fibre*4.,.1,1.06);
        }else if(!rolled) diffuseColor.rgb*=mix(.47,1.31,pits);
        float runoff=texture2D(grunge,wall.xz*.142+wall.y*.008).r;
        float chip=smoothstep(.24,.39,grit+runoff*.26);
        diffuseColor.rgb*=clamp(.45+runoff*1.75+grit*1.81,.46,1.19);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.101,.076),chip*.48);
        float wash=smoothstep(.124,.39,runoff+.22*grit);
        diffuseColor.rgb*=1.-wash*vec3(.18,.229,.27)*(1.-across.y);
        `).replace(`#include <normal_fragment_maps>`,`
        vec2 relief=texture2D(castBump,formwork).rg*2.-1.;
        vec3 reliefNormal=across.y>.72?vec3(relief.x,0.,relief.y):across.x>across.z?vec3(0.,relief.yx):vec3(relief,0.);
        normal=normalize(normal+mat3(viewMatrix)*reliefNormal*(rolled?.08:.72));
        `).replace(`#include <opaque_fragment>`,`
          // A folded zinc rail reflects the sky along the upper lips
          // and picks up warm road bounce on downward facing folds.
          if(rolled&&!timber){
            vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            vec3 stripLight=mix(vec3(.056,.042,.035),vec3(.19,.25,.33),smoothstep(-.08,.51,r.y));
            // Road grime settles under the returns. The zinc remains
            // exposed on the crowns, with oxidised seams at the lap.
            float overlap=abs(mod(railUV.x+3.,6.)-3.);
            float fine=1.-smoothstep(.016,.11,fwidth(railUV.x));
            float lap=1.-smoothstep(.012,.037,overlap);
            float nut=length(vec2(overlap-.065,abs(railUV.y+.51)-.105));
            float bolts=(1.-smoothstep(.013,.027,nut))*fine;
            float salt=smoothstep(.14,.29,grit+runoff*.35+.06*lap);
            float weather=clamp(.72+grit-.29*salt-.42*lap*fine,.19,1.);
            float glint=pow(max(dot(reflect(-normalize(vViewPosition),normal),directionalLights[0].direction),0.),32.);
            float edge=1.-smoothstep(.0,.024,abs(railUV.y+.51));
            float shine=railUV.y<0.?1.:.18;
            outgoingLight=outgoingLight*(1.-.19*shine)+(stripLight+glint*.68)*clamp(.56+grit-wash*.32,.22,.83)*shine;
            outgoingLight*=mix(1.,weather*(1.-edge*.35),shine);
            outgoingLight=mix(outgoingLight,vec3(.081,.044,.021),salt*shine*(.16+.4*lap));
            outgoingLight=mix(outgoingLight,vec3(.035+.39*smoothstep(.004,.017,nut)),bolts*shine);
          }
          #include <opaque_fragment>
        `)}:e=>{e.uniforms.grunge={value:u8.tar},e.uniforms.castMap={value:O.map},e.uniforms.castNormal={value:O.normalMap},e.vertexShader=`varying vec3 surfacePos;varying float fixture;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surfacePos=position;fixture=uv.x;`),e.fragmentShader=`varying vec3 surfacePos;varying float fixture;uniform sampler2D grunge,castMap,castNormal;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
 #include <color_fragment>
 vec3 faceNormal=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 vec2 formUV=faceNormal.y>.72?surfacePos.xz:vec2(faceNormal.x>faceNormal.z?surfacePos.z:surfacePos.x,surfacePos.y);
 formUV*=.385;
 vec3 form=texture2D(castMap,formUV).rgb;
 if(fixture< -10.5){
   float fibre=texture2D(grunge,formUV*vec2(6.,.29)).r;
   diffuseColor.rgb*=.41+clamp(fibre*3.93,.09,1.04);
 }else if(fixture> -9.5)diffuseColor.rgb*=clamp(.39+form*4.6,.48,1.32);
 float grit=texture2D(grunge,(surfacePos.xz+surfacePos.y*vec2(.86,.32))*.21).r;
 float grime=texture2D(grunge,(surfacePos.xz*.294+surfacePos.y*.016)).r;
 diffuseColor.rgb*=.64+clamp(grime*3.8,.015,.52);
 diffuseColor.rgb*=clamp(.41+grit*4.5,.41,1.01);
 float vertical=texture2D(grunge,vec2(surfacePos.x+surfacePos.z*.65,surfacePos.y*.13)*.58).r;
 float weather=smoothstep(.16,.48,vertical+.42*grit);
 vec2 wp=surfacePos.xz+vec2(.15,.72)*surfacePos.y;
 float pits=texture2D(grunge,wp*.85).r;
 float abrasion=smoothstep(.23,.47,pits+weather*.16+grit*.47);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.092,.079),abrasion*.77);
 diffuseColor.rgb*=clamp(.64+.31*grime+.83*pits,.64,1.08);
 diffuseColor.rgb*=1.-weather*vec3(.18,.27,.31);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.245,.205),.25*smoothstep(.33,.52,grit)*weather);
 `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 d=texture2D(castNormal,formUV).rg*2.-1.;
      vec3 relief=faceNormal.y>.72?vec3(d.x,0.,d.y):faceNormal.x>faceNormal.z?vec3(0.,d.y,d.x):vec3(d,0.);
      normal=normalize(normal+mat3(viewMatrix)*relief*(fixture< -9.5?.11:.83));
 if(fixture< -9.5&&fixture> -10.5){roughnessFactor=clamp(.29+grit+weather*.36,.27,.89);metalnessFactor=.48-.37*weather;}
    `)};let j=k.onBeforeCompile;k.onBeforeCompile=(e,t)=>{j(e,t),e.uniforms.flaws={value:u8.weathering},e.vertexShader=`varying vec2 concreteFace;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
concreteFace=uv;`),e.fragmentShader=`varying vec2 concreteFace;uniform sampler2D flaws;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
       #include <normal_fragment_begin>
       if(concreteFace.x>=9999.){
         vec2 metric=vec2(concreteFace.x-10000.,concreteFace.y);
         bool kerb=metric.y<1.5;
         metric.y-=kerb?0.:3.;
         vec3 wearField=texture2D(flaws,metric*vec2(.257,.353)).rgb;
         float seam=abs(fract(metric.x*.25+.5)-.5)*4.;
         float h=metric.y;
         float muck=1.-smoothstep(.14,.72,h+.25*wearField.b);
         float hole=length(vec2(abs(seam-1.03),abs(fract(h*1.62)-.61)*.62));
         float aa=clamp(fwidth(metric.x),.002,.13);
         float socket=(1.-smoothstep(.018,.032+aa,hole))*(1.-smoothstep(.017,.079,aa));
         float streak=texture2D(grunge,metric*vec2(.75,.053)).r;
         float contactBand=1.-smoothstep(.025,.103,abs(h-.44+.075*sin(metric.x*.43)+.063*wearField.b));
         float scrape=smoothstep(.086,.27,streak+.21*wearField.g)*contactBand;
         float chip=clamp(.93*wearField.g+.48*wearField.b+.26*muck+.19*streak,0.,1.);
         vec3 raw=vec3(.225,.207,.185)*(.76+.47*wearField.b);
         diffuseColor.rgb=mix(diffuseColor.rgb,raw,chip*(kerb?1.:.76));
         diffuseColor.rgb*=1.-wearField.r*.59;
         if(!kerb){
           diffuseColor.rgb*=1.-.42*muck;
           diffuseColor.rgb*=1.-.61*scrape;
           diffuseColor.rgb*=1.-.84*socket;
           diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.52,.38),smoothstep(.129,.36,streak)*muck);
         }else{
           float lip=abs(fract(metric.x+.5)-.5);
           diffuseColor.rgb*=.69+.32*h-.38*(1.-smoothstep(.008,.033+aa,lip));
         }
       }
    `)};let M=function(e,t){let n=new pe({map:e,alphaTest:.41,side:2,vertexColors:!0,alphaToCoverage:!0});return n.onBeforeCompile=e=>{e.uniforms.breeze=t,e.vertexShader=`uniform float breeze;varying float leafHeight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
   #include <begin_vertex>
   leafHeight=uv.y>.661 ? smoothstep(.666,1.,uv.y) : uv.y>.366 ? smoothstep(.371,.657,uv.y) : smoothstep(0.,.362,uv.y);
   transformed.x+=.072*leafHeight*sin(position.x*.17+position.z*.264+breeze*1.83);
  `),e.fragmentShader=`varying float leafHeight;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
   #include <normal_fragment_begin>
   // Give both sides of thin foliage some light from above.
   normal=normalize(normal*.43+mat3(viewMatrix)*vec3(0.,.9,0.));
  `).replace(`#include <opaque_fragment>`,`
   outgoingLight*=.72+.36*leafHeight;
   outgoingLight+=.116*diffuseColor.rgb;
   #include <opaque_fragment>
  `)},n}(u8.flora,d),N=U.steel?new Ee({...U.steel,vertexColors:!0,roughness:.53,metalness:.42,side:2,normalScale:new re(2.2,2.2)}):k;N!==k&&(N.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 sheet=texture2D(map,vMapUv).rgb;
        float oxidation=smoothstep(.041,.21,sheet.r-sheet.b);
      float runoff=texture2D(map,vMapUv*vec2(3.,.29)).g;
      vec3 enamel=diffuseColor.rgb*(.27+sheet*2.15+runoff*.74);
        diffuseColor.rgb=mix(enamel,sheet*vec3(.89,.49,.25),oxidation*.83);
      float course=vMapUv.y*(8./2.1);
      float gap=abs(fract(course-.476+.5)-.5);
      float aa=clamp(fwidth(course),.001,.16);
      float line=1.-smoothstep(.003,.022+aa,gap);
      // Stagger the rolled plates. Rust bleeds from each welded lap
      // into the enamel and broad, clean panels catch the sunset.
      float seamDist=abs(fract(vMapUv.x*2.+.5*mod(floor(course+.024),2.))-.5);
      float streak=smoothstep(.08,.27,runoff+.17*sheet.g)*exp(-gap*7.);
      float panel=smoothstep(.018,.115,seamDist);
      float oxideMask=clamp(oxidation+.71*streak+.42*(1.-panel),0.,1.);
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.19,1.17,1.14),vec3(.173,.054,.022)*(.61+2.*sheet.r),.72*oxideMask);
      diffuseColor.rgb*=1.-.61*line;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.44,.29),smoothstep(.09,.28,runoff)*exp(-6.*gap));
      float joint=abs(fract(vMapUv.x*4.)-.5);
      float weld=1.-smoothstep(.001,.009+fwidth(joint),joint);
      diffuseColor.rgb*=1.-.37*weld*(1.-smoothstep(.01,.09,fwidth(vMapUv.x)));
    `).replace(`#include <roughnessmap_fragment>`,`
      float roughnessFactor=.26+.58*oxideMask+.17*runoff;
    `).replace(`#include <metalnessmap_fragment>`,`
      float metalnessFactor=mix(.68,.08,oxideMask);
    `)});let P=new Ee({vertexColors:!0,side:2,metalness:.69,roughness:.36});P.onBeforeCompile=e=>{e.uniforms.zinc={value:u8.tar},e.vertexShader=`varying vec2 steelUV;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
steelUV=uv;`),e.fragmentShader=`varying vec2 steelUV;uniform sampler2D zinc;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        vec2 coord=steelUV;
        float roll=texture2D(zinc,coord*vec2(.39,3.2)).g;
        float dirt=texture2D(zinc,coord*vec2(.16,.84)).r;
        float joint=abs(mod(coord.x+3.,6.)-3.);
        float edgeMask=1.-smoothstep(.08,.17,joint);
        float rust=smoothstep(.223,.39,dirt+.064*edgeMask+.49*roll);
        float detail=1.-smoothstep(.014,.08,fwidth(coord.x));
        float lap=1.-smoothstep(.004,.019,joint);
        diffuseColor.rgb*=.73+clamp(roll*2.2,.06,.51)-lap*.55*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.057,.018),rust*.86);
        vec2 bolt=vec2(abs(joint-.053),abs(abs(coord.y-.505)-.105));
        float screw=(1.-smoothstep(.016,.024,length(bolt)))*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.049+.54*smoothstep(-.019,.02,bolt.y)),screw);
      `).replace(`#include <roughnessmap_fragment>`,`
        float roughnessFactor=clamp(.25+roll*.32+rust*.42,.24,.91);
      `).replace(`#include <metalnessmap_fragment>`,`
        float metalnessFactor=metalness*(1.-.9*rust);
      `)};let F=E1(512,512,e=>{for(let t of[-1,1])for(let n=-512;n<=1024;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+t*512,512),e.strokeStyle=`#242932`,e.lineWidth=3.1,e.stroke(),e.strokeStyle=t===1?`#929994`:`#686c68`,e.lineWidth=1.16,e.stroke();for(let t=0;t<=512;t+=256)e.fillStyle=`#242931`,e.fillRect(0,t-3,512,6),e.fillStyle=`#b3af9f`,e.fillRect(0,t-2,512,1.5)});F.wrapS=F.wrapT=se;let I=new Ee({map:F,transparent:!0,depthWrite:!1,side:2,metalness:.45,roughness:.49,forceSinglePass:!0}),ee=new fe({vertexColors:!0,side:2});ee.color.setScalar(2.74);let[te,ne]=S2[c],ie=`#`+te.toString(16).padStart(6,`0`),ae=`#`+ne.toString(16).padStart(6,`0`),ce=[`FINISH`,`START`].map(e=>new Ee({map:cn(e,E1,ie),side:2})),le=function(e){let t={value:0};return e.customProgramCacheKey=()=>`timing-lenses`,e.onBeforeCompile=e=>{e.uniforms.startPhase=t,e.fragmentShader=`uniform float startPhase;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    vec2 board=vMapUv*vec2(1024.,128.);
    float x=board.x-step(512.,board.x)*534.-181.;
    float lamp=clamp(floor(x/64.+.5),0.,2.);
    vec2 local=vec2(x-lamp*64.,board.y-64.);
    float radius=length(local);
    float green=step(3.5,startPhase);
    float on=step(lamp+.5,startPhase);
    vec3 signal=mix(vec3(1.,.018,.003),vec3(.004,1.,.24),green);
    float lens=1.-smoothstep(21.,24.,radius);
    float aa=1.-smoothstep(.76,3.5,length(fwidth(board)));
    vec2 dotUV=fract(board/5.)-.5;
    float led=1.-smoothstep(.22,.41,length(dotUV));
    float pulse=lens*(2.87+aa*(led-.28)*1.96)+.67*exp(-.0021*radius*radius);
    float type=step(369.,board.x)*step(board.x,654.);
    outgoingLight+=on*signal*pulse+type*diffuseColor.rgb*.43;
    #include <opaque_fragment>`)},t}(ce[1]),ue=g2(t),de=x2(E1,mf[c][1],ie,ae),me=new Ee({map:de,side:2,roughness:.52});me.onBeforeCompile=e=>{e.uniforms.wearMap={value:u8.tar},e.uniforms.signWear={value:u8.weathering},e.fragmentShader=`uniform sampler2D wearMap,signWear;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      bool title=vMapUv.y>.5;
      bool metres=!title && vMapUv.x>.625;
      vec2 face=title?vec2(vMapUv.x,fract(vMapUv.y*6.)):
          metres?vec2((vMapUv.x-.625)/.375,fract(vMapUv.y*4.)):
          vec2(vMapUv.x*1.6,(vMapUv.y-.083333)*2.4);
      float dust=texture2D(wearMap,face*vec2(1.7,.44)).r;
      vec2 rim=min(face,1.-face)*vec2(2.,1.);
      float rolled=1.-smoothstep(.01,.021,min(rim.x,rim.y));
      float rain=smoothstep(.11,.39,texture2D(wearMap,face*vec2(4.7,.24)).g);
      float bolt=length(rim-vec2(.055,.046));
      outgoingLight*=1.-.41*rain*(1.-face.y);
      outgoingLight=mix(outgoingLight,vec3(.32,.30,.26),.79*rolled);
      outgoingLight=mix(outgoingLight,vec3(.097+.58*smoothstep(.039,.051,rim.y)),1.-smoothstep(.011,.024,bolt));
      float backscatter=pow(abs(dot(normalize(vViewPosition),normal)),6.);
      float grit=texture2D(wearMap,face*vec2(.96,2.34)).g;
      float film=(1.-smoothstep(.0,.35,face.y+grit*.47))*.45;
      vec2 wear=texture2D(signWear,face*vec2(1.86,.83)).rg;
      float stain=exp(-125.*abs(rim.x-.055))*rain*(1.-face.y);
      float edgeChip=wear.g*(1.-smoothstep(.02,.15,min(rim.x,rim.y)));
      float signLight=(.22+.52*backscatter)*(1.-film);
      outgoingLight=mix(outgoingLight,vec3(.24,.21,.17),edgeChip);
      outgoingLight*=mix(vec3(1.),vec3(.58,.49,.42),film);
      outgoingLight=(outgoingLight*.62+diffuseColor.rgb*signLight)*clamp(.66+dust*2.7,.63,1.05);
      outgoingLight*=1.-.38*stain-.31*wear.r-.34*edgeChip;
      #include <opaque_fragment>
    `)};let he=new Ee({color:4678009,metalness:.78,roughness:.126,side:2});he.onBeforeCompile=e=>{e.uniforms.paneDirt={value:u8.tar},e.vertexShader=`varying vec2 pane;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
pane=uv;`),e.fragmentShader=`varying vec2 pane;uniform sampler2D paneDirt;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`

      // Follow a view ray to the rear, side or ceiling of a recessed
      // room. The five panes of a pit suite share one room and light rig.
      vec2 windowUV=fract(pane);
      vec2 inset=min(windowUV,1.-windowUV);
      float cavity=smoothstep(.0,.046,min(inset.x,inset.y));
      vec3 eye=normalize(vViewPosition);
      vec3 ax=dFdx(-vViewPosition),ay=dFdy(-vViewPosition);
      vec3 tangent=ax*dFdy(pane.y)-ay*dFdx(pane.y);
      tangent*=sign(dFdx(pane.x)*dFdy(pane.y)-dFdy(pane.x)*dFdx(pane.y));
      tangent=normalize(tangent);
      vec3 vertical=normalize(ax*dFdx(pane.y)+ay*dFdy(pane.y)-tangent*dot(tangent,ax*dFdx(pane.y)+ay*dFdy(pane.y)));
      float headOn=abs(dot(normal,eye));
      vec3 ray=vec3(-dot(eye,tangent),-dot(eye,vertical),max(.025,headOn));
      float suite=step(1.5,pane.y);
      float seed=floor(pane.y)*.613;
      vec3 box=vec3(mix(2.5,11.9,suite),3.05,3.89);
      vec3 origin=vec3(windowUV.x*2.18+.16+floor(pane.x)*2.4,1.06+windowUV.y*1.58,0.);
      vec3 times=abs(step(0.,ray)*box-origin)/max(abs(ray),vec3(.001));
      vec3 hit=origin+ray*min(times.x,min(times.y,times.z));
      vec3 room=vec3(.045,.058,.063)*(.24+.76*smoothstep(.1,2.94,hit.y));
      float lit=step(.37,fract(seed+.44));
      float ceiling=smoothstep(3.01,3.05,hit.y);
      float tube=abs(fract(hit.x/2.4)-.5);
      float fixture=(1.-smoothstep(.215,.26,tube))*(1.-smoothstep(.075,.17,abs(hit.z-1.76)));
      room+=ceiling*(vec3(.043,.055,.063)+vec3(2.1,1.81,1.42)*fixture)*(.13+.87*lit);
      float screenGlow=smoothstep(3.84,3.89,hit.z)*(1.-smoothstep(.15,.23,tube))*(1.-smoothstep(.27,.32,abs(hit.y-1.52)));
      room+=screenGlow*vec3(.064,.149,.202);
      float runoff=texture2D(paneDirt,pane*vec2(3.13,.49)).r;
      float fogging=smoothstep(.18,.41,runoff+.17*(1.-windowUV.y));
      float fresnel=pow(1.-headOn,4.);
      outgoingLight=outgoingLight*(.54+.69*fresnel)+room*cavity*(1.-fresnel)*(.63+lit*.94);
      outgoingLight=mix(outgoingLight,vec3(.186,.194,.203),fogging*.16);
      outgoingLight*=.54+.46*cavity;
      #include <opaque_fragment>
    `)};let ge=new fe({color:3883073,side:2,alphaTest:.34,alphaToCoverage:!0,map:E1(128,128,e=>{e.strokeStyle=`#fff`,e.lineWidth=3;for(let t=-128;t<=128;t+=32)e.beginPath(),e.moveTo(t,0),e.lineTo(t+128,128),e.moveTo(t,128),e.lineTo(t+128,0),e.stroke()})});ge.map.wrapS=ge.map.wrapT=se;let _e=function(e,t,n){return new s({uniforms:{fanAtlas:{value:e},seconds:t,gain:{value:[.85,.76,.7,.9,.71,.92][n]}},side:2,vertexShader:`
   attribute vec4 place,chart,variation;
   uniform float seconds,gain;
   varying vec2 coord;
   varying vec3 tint;
   void main(){
     vec3 v=cameraPosition-place.xyz;
     vec2 right=vec2(v.z,-v.x)/max(.1,length(v.xz));
     float h=position.y;
     float wave=sin(seconds*variation.z+variation.x*5.);
     vec3 pos=place.xyz;
     pos.xz+=right*(position.x*variation.w+wave*.029*h*h);
     pos.y+=h*(place.w+.023*sin(seconds*3.91+variation.x*48.));
     vec2 st=vec2(.5+position.x*sign(variation.x),h);
     coord=mix(chart.xy,chart.zw,st);
     float shade=mix(.29,1.,smoothstep(.07,.93,h));
     float bounce=variation.y*shade*gain;
     tint=mix(vec3(.86,.94,1.07),vec3(1.15,1.,.86),abs(variation.x))*bounce;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   uniform sampler2D fanAtlas;
   varying vec3 tint;
   varying vec2 coord;
   void main(){
      vec4 fan=texture2D(fanAtlas,coord);
      if(fan.a<.48)discard;
      vec3 jacket=fan.rgb;
      // Mix wardrobe hues between neighbours. Preserve exposed skin.
      float skin=smoothstep(.006,.09,jacket.r-jacket.b)*smoothstep(.09,.23,jacket.g);
      float rotate=smoothstep(.07,.32,tint.b-tint.r)*(1.-skin);
      jacket=mix(jacket,jacket.bgr,.82*rotate);
      float haze=smoothstep(32.,175.,gl_FragCoord.z/gl_FragCoord.w);
      gl_FragColor=vec4(mix(jacket*tint+vec3(.008,.009,.013),vec3(.18,.201,.228),haze*.51),1.);
      #include <colorspace_fragment>
   }`})}(u8.raceFans,d,c),ye=new Ee({side:2,map:E1(2048,2048,e=>{for(let t=0;t<32;t++)if(e.save(),e.translate(t%4*512,Math.floor(t/4)*256),e.scale(.5,.5),t<16){e.fillStyle=t%3==1?ae:`#19212a`,e.fillRect(0,0,1024,512),e.save(),e.scale(1,5),e.fillStyle=ie;for(let t=0;t<3;t++){e.beginPath();let n=32+t*31;e.moveTo(n,89),e.lineTo(n+41,13),e.lineTo(n+61,13),e.lineTo(n+20,89),e.fill()}e.fillStyle=`#f7f5e9`,e.font=`italic 72px Anton,Impact,sans-serif`,e.fillText([mf[c][1],`WRECKFANG`,`MOTORSPORT`][t%3],174,84,629),e.fillStyle=ie,e.fillRect(832,15,3,71),e.font=`bold 51px Arial,sans-serif`,e.fillText(`A`+String(t+1).padStart(2,`0`),866,70,130),e.restore(),e.restore()}else{e.fillStyle=`#111619`,e.fillRect(0,0,1024,512);for(let t=0;t<56;t++)e.fillStyle=t%2?`#262f38`:`#171e23`,e.fillRect(0,t*9,1024,8);e.fillStyle=t%4<2?ie:ae,e.fillRect(0,66,1024,72),e.font=`italic 185px Anton`,e.fillStyle=`#c7b697`,e.fillText(String(t+1).padStart(2,`0`),51,352),e.font=`italic 72px Anton`,e.fillText(`WRECKFANG`,368,275),e.fillStyle=ie,e.fillRect(384,312,571,12),e.fillStyle=`#151921`,e.fillRect(0,0,1024,31),e.fillStyle=`#fff3df`;for(let t=0;t<2;t++)e.fillRect(69+498*t,9,364,13);e.restore()}})});ye.metalness=.46,ye.roughness=.52,ye.onBeforeCompile=e=>{e.uniforms.seams={value:u8.tar},e.fragmentShader=`uniform sampler2D seams;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 bay=fract(vMapUv*vec2(4.,8.));
      float door=1.-step(.5,vMapUv.y);
      float shutter=fract(bay.y*56.);
      float resolved=1.-smoothstep(.17,.74,fwidth(vMapUv.y)*448.);
      resolved*=door;
      float rain=texture2D(seams,vMapUv*vec2(93.,1.3)).g;
      float grooves=(1.-smoothstep(.035,.136,abs(shutter-.08)))*resolved;
      diffuseColor.rgb*=1.-.49*grooves-.37*smoothstep(.16,.44,rain)*(1.-bay.y);
      roughnessFactor=clamp(.37+.86*rain+.27*grooves,.35,.93);
      vec3 axis=mat3(viewMatrix)*vec3(0.,1.,0.);
      normal=normalize(normal+axis*resolved*(smoothstep(.62,.92,shutter)-smoothstep(.05,.36,shutter)*.36));
      float runoff=texture2D(seams,bay*vec2(3.6,.27)).r;
      diffuseColor.rgb*=clamp(.59+runoff*2.7,.49,1.17)*(.54+.46*smoothstep(.0,.18,bay.y));
    `)};let be=bu(c,!0),Se=[],Ce=x4(e,t,Se),we=[],Te=new Ee({color:0xccc9ba,metalness:.36,roughness:.45}),et=new oe(.51,1.18,55,10),nt=new tt,rt=[];for(let e=0;e<3;e++){let t=e*2.094395;for(let[e,n]of[[-.19,0],[1,3],[-.43,16],[-.19,0],[-.43,16],[-.94,4]])rt.push(e*a8(t)-n*i8(t),n*a8(t)+e*i8(t),.024*n)}nt.setAttribute(`position`,new b(rt,3)),nt.computeVertexNormals();let it=new Ee({color:0xf8ebcf,side:2});for(let n=0;n<(c>=3?0:7);n++){let r=t.at(125+c*230+n*81),i=r.p.clone().addScaledVector(r.r,(c===1?-1:1)*(72+17*i8(n*4)));if(t.frames.some((e,t)=>t%7==0&&Math.hypot(e.p.x-i.x,e.p.z-i.z)<45))continue;let a=new B(et,Te);a.position.copy(i),a.position.y+=6.8+c*3.7;let o=new B(nt,it);o.position.copy(a.position),o.position.y+=27.5,o.rotation.y=Math.atan2(-r.r.x,-r.r.z)+.32,o.translateZ(.58);let s=new B(new xe(1.14,10,8),Te);s.position.copy(o.position),we.push(o),e.add(a,o,s)}let at=new fe({side:2,transparent:!0,opacity:.77,depthWrite:!1});at.forceSinglePass=!0;let ot=new L;at.onBeforeCompile=e=>{e.uniforms.approach={value:ot},e.vertexShader=`attribute float toApex; varying float metres;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
metres=toApex;`),e.fragmentShader=`uniform vec3 approach; varying float metres;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        float ahead=approach.x-metres;
        float warning=smoothstep(approach.y+14.,approach.y+23.,metres);
        float brake=1.-smoothstep(approach.y-3.,approach.y+3.,metres);
        vec3 green=vec3(.063,.89,.61);
        vec3 heat=mix(vec3(1.,.47,.024),vec3(1.,.042,.008),brake);
        float zone=smoothstep(-5.,1.,metres)*approach.z;
        diffuseColor.rgb=mix(green,heat,zone*(1.-warning));
        diffuseColor.a*=smoothstep(-2.,6.,ahead)*(1.-smoothstep(78.,132.,ahead));
      `)};let st=[];for(let n of t.turns){let r=[],i=[];for(let e=-90;e<=26;e+=5){let a=n.s+e,o=n.dir*(5.85*Math.exp(-((e/27)**2))-2.45);for(let n of[-1,1])for(let[s,c]of[[1,0],[0,.92],[-.56,.92],[1,0],[-.56,.92],[.44,0]])i.push(-e),r.push(...t.point(a+s,o+n*c,.086).toArray())}let a=new tt;a.setAttribute(`position`,new b(r,3)),a.setAttribute(`toApex`,new b(i,1));let o=new B(a,at);e.add(o),st.push({turn:n,mesh:o})}let ct=a3(t,op[c]),lt=ct.profiles.map((e,n)=>y3(t,n?1:-1,e,l8)),ut=new Map,dt=performance.now();for(let n=0;n<t.length;n+=84){H&&performance.now()-dt>50&&(await new Promise(requestAnimationFrame),dt=performance.now());let r=Math.min(n+84,t.length),i=new Map,a=new A;Se.push({first:n,group:a}),e.add(a),a.add(n8(t,C,n,r));let o=_(a,n),s=E2(a,_e),l=op[c][0]||[-200,-100];for(let[i,[a,o]]of op[c].entries())if(n<=a&&r>a){let n=new A;e.add(n),Se.push({first:a,span:o-a,group:n}),r8(n,t,a,o,c===5?[0xe7d8bb,1083052,0xe25228,0xe0e8e9][i]:[0xc03c1a,0x996227,5137773,4752560][c])}function u(e,t,n,r,a,o=[0,0,1,1],s=0xffffff){i.has(e)||i.set(e,{pos:[],uv:[],colors:[],index:[]});let c=i.get(e);if((e===D||e===w||e===be)&&o.length===4){let e=c.lookup??=new Map,i=(t,n,r)=>{let i=Math.round(t.x*4096),a=Math.round(t.y*4096),o=Math.round(t.z*4096),s=Math.round(n*4096),l=Math.round(r*4096),u=Math.imul(i,73856093)^Math.imul(a,19349663)^Math.imul(o,83492791)^Math.imul(s,48611)^l,d=e.get(u);for(;d!==void 0;){if(Math.round(c.pos[d*3]*4096)===i&&Math.round(c.pos[d*3+1]*4096)===a&&Math.round(c.pos[d*3+2]*4096)===o&&Math.round(c.uv[d*2]*4096)===s&&Math.round(c.uv[d*2+1]*4096)===l)return d;d=c.next?.get(d)}return d=c.pos.length/3,c.pos.push(t.x,t.y,t.z),c.uv.push(n,r),e.has(u)&&(c.next??=new Map).set(d,e.get(u)),e.set(u,d),d},[s,l,u,d]=o,f=i(t,s,l),p=i(n,u,l),m=i(r,u,d),h=i(a,s,d);c.index.push(f,p,m,f,m,h);return}let l=c.pos.length/3,u;e.vertexColors&&((u=ut.get(s))||(u=new R(s),typeof s==`number`&&ut.set(s,u)));for(let i of[t,n,r,a]){if(e===x&&o.length===8){let e=c.joints??=new Map;e.has(i)||e.set(i,[]),e.get(i).push(c.pos.length/3)}c.pos.push(i.x,i.y,i.z),e.vertexColors&&c.colors.push(u.r,u.g,u.b)}let[d,f,p,m]=o;o.length===8?c.uv.push(...o):c.uv.push(d,f,p,f,p,m,d,m),c.index.push(l,l+1,l+2,l,l+2,l+3)}let d=(e,n,r)=>t.roadside(e,n,r),f=[-10,0,-10,1],m=[-11,0,-11,1];function S(e,t,n,r,i,a,o,s=f,c=d){let l=e-a/2,p=e+a/2,m=t-r/2,h=t+r/2,g=[c(l,m,n),c(l,h,n),c(p,h,n),c(p,m,n)],_=[c(l,m,n+i),c(l,h,n+i),c(p,h,n+i),c(p,m,n+i)];for(let e=0;e<4;e++){let t=(e+1)%4;u(k,g[e],g[t],_[t],_[e],s,o)}u(k,..._,s,o)}function E(e,t,n,r,i,a,o=y2){let s=t-n*i/2,c=t+n*i/2;u(me,d(e,s,r),d(e,c,r),d(e,c,r+a),d(e,s,r+a),o),S(e+.083,t,r-.042,i+.084,a+.084,.1,6908002);for(let n of[r-.038,r+a+.004])S(e+.031,t,n,i+.091,.034,.104,0xb7b4a6);for(let n of[.21,.79])S(e+.29,t,r+a*n,i*.76,.086,.062,6578005);for(let n of[-1,1]){let o=t+n*i*.315;S(e+.195,o,-.28,.092,r+a+.12,.124,8947584),S(e+.195,o,-.12,.19,.31,.25,5262921)}}function O(e,n,r,i,a){let o=d(e,n,0),s=a?12:28,c=(e,t,n=r)=>{let i=e*2*Math.PI/s;return new L(o.x+a8(i)*n,o.y+t,o.z+i8(i)*n)};function l(t,n,i,a=r,o=-1){let l=Math.max(1,Math.round(2*Math.PI*a/8));for(let r=0;r<s;r++){if(o===r)continue;let d=r*l/s+e*.051,f=d+l/s;u(N,c(r,t,a),c(r,n,a),c(r+1,n,a),c(r+1,t,a),[d,t/8,d,n/8,f,n/8,f,t/8],i)}}let m=-1;if(l(-5,1,4402215),a){p.push(c(0,i+.12,0));for(let e=1;e<i;e+=3)l(e,e+3,e%2?0xa44934:0xdfdbca),l(e,e+.14,4336674,r+.09);l(i,i+.32,3022880,r+.1)}else{l(1,i-3,0xc5c3b5),l(i-3,i-1.5,0xb64326),l(i-1.5,i,0xc5c3b5);let a=t.at(e).p.clone().sub(o),d=Math.atan2(a.z,a.x),p=Math.ceil(i/.235),h=e=>(d+Math.sign(n)*(e-p*.5)*.346/(r+.55))*s/(2*Math.PI);m=Math.floor((h(p)+s)%s);let g=(e,t,n)=>c(h(e),t,r+n),_=(e,t,n,r,i)=>u(k,e,t,n,r,f,i);for(let e=0;e<p;e++){let t=i*(e+1)/p;if(_(g(e,t,.08),g(e+1,t,.08),g(e+1,t,1),g(e,t,1),7303536),e%4!=0)continue;let n=Math.min(e+4,p),r=i*e/p,a=i*n/p;for(let[t,i,o]of[[-.07,.24,4732723],[1,.078,0xf3b343]])_(g(e,r+t,1),g(n,a+t,1),g(n,a+t+i,1),g(e,r+t+i,1),o);_(g(e,r,1),g(e+.19,r,1),g(e+.19,r+1,1),g(e,r+1,1),5721409)}_(g(p,i,1),g(p+.2,i,1),g(p+.2,i+1,1),g(p,i+1,1),5721409);for(let e=0;e<s;e++)u(k,c(e,i),c(e+1,i),c(e,i,0),c(e,i,0),void 0,4404784)}let h=a?i-5:i;l(h-.22,h,3351844,r+.45),l(h+.9,h+1,0xe29936,r+.42,m);for(let e=0;e<s;e++)u(k,c(e,h,r+.42),c(e+.09,h,r+.42),c(e+.09,h+1,r+.42),c(e,h+1,r+.42),void 0,3548954);if(!a)return;let g=t.at(e).p.clone().sub(o).setY(0).normalize(),_=(e,t)=>o.clone().addScaledVector(g,r+.19).add(new L(-g.z*e,t,g.x*e));function v(e,t,n,r){u(k,_(e,n),_(t,n),_(t,r),_(e,r),void 0,3811620)}for(let e of[-.37,.37])v(e-.055,e+.055,0,h+1);for(let e=.2;e<h;e+=.49)v(-.37,.37,e,e+.06)}let j=u3(t,ct,{p:d,quad:u,slab:S,plain:k,light:ee,meshWire:I});for(let e=n;e<r;e++){let n=t.at(e);if(n.gap)continue;j(e,n);let r=op[c].some(([t,n])=>e>=t&&e<n),{dirt:i,k:a,works:p}=t.at(e),g=(t,n,r,i=0,a=0xffffff,o=8)=>u(t,d(e,n,i),d(e,r,i),d(e+1,r,i),d(e+1,n,i),[n/o,e/o,r/o,(e+1)/o],a);if(n.deck||n.ramp||n.landing){let r=n.landing?5177283:n.deck?4296362:0xff7021;for(let i of[-1,1]){let a=(e,t)=>d(e,i*8.98,t);if(g(ee,i*8.35,i*8.45,.045,r),n.ramp&&e%9==0||n.loop&&(e-t.stunt.start)%24==0)for(let t of n.ramp?[-5,0,5]:[-6,6])u(ee,d(e,t+i*1.18,.085),d(e+1,t+i*1.18,.085),d(e+2.13,t,.085),d(e+1.13,t,.085),void 0,r);n.deck&&(u(k,a(e,-1.32),a(e,.94),a(e+1,.94),a(e+1,-1.32),void 0,e%12<2?0xbc5421:4936791),u(ee,a(e,.94),a(e,1.05),a(e+1,1.05),a(e+1,.94),void 0,r),e%4==0&&S(e,i*9,-1.6,.48,2.86,.31,2896697))}if(n.deck){g(k,-9.1,9.1,-.91,2633786),(e-t.stunt.start)%12==0&&u(k,d(e,-8.25,.03),d(e,8.25,.03),d(e+.16,8.25,.03),d(e+.16,-8.25,.03),f,5328711),(e-t.stunt.start)%6==0&&S(e,0,-1.6,18.32,.56,.37,0xd04c18);continue}}if(p){let n=Math.sign(p),r=9.3*n-p,i=9.3*n-t.at(e+1).works,a=(t,a,o=0)=>d(e+t,(t?i:r)+n*o,a);for(let[t,n,r]of[[0,.24,3749175],[.24,.82,e%4<2?0xf2660f:0xede2bf],[.82,.91,4405560]])u(k,a(0,t),a(1,t),a(1,n),a(0,n),void 0,r);u(k,a(0,.91),a(1,.91),a(1,.91,.51),a(0,.91,.51),void 0,6973285),u(k,a(0,.045,-.31),a(1,.045,-.31),a(1,.045,-.47),a(0,.045,-.47),void 0,0xffb623),e%7==0&&(S(e,r+n*.22,.9,.15,.64,.15,2564389),S(e,r+n*.22,1.45,.23,.24,.24,0xff8812)),e%21==0&&Math.abs(p)>.5&&E(e,r+n*.98,-n,1.18,1.76,1.19)}if(e===p4[c]){let n=m4(t,e).point,r=(e,t,r,i,a,o,s,c)=>S(e,t,r,i,a,o,s,c,n),i=[7419684,8607007,4149849][c],a=10.1,o=(t,r,i,a)=>u(k,n(e+t-i,-41,r),n(e+t+i,-41,r),n(e+t+i,41,r),n(e+t-i,41,r),f,a);o(0,a,2.55,3158071),r(e,0,a,82,.56,5.1,3748661);for(let t of[-1,1]){let s=e+t*2.38,c=[0,0,1,1],l=t*38.5;r(e,l,16.14,19,1.45,8.8,8943976,c),r(e,l,17.58,19.4,.38,9.48,0xb9aa97,c),r(e,t*47,-21,2,37.2,8.8,7761761,c);for(let n of[-1,1]){r(e+n*3.55,l,-21,19,37.25,1.44,9010287,c);for(let i=0;i<4;i++)r(e+n*4.24,t*(29.85+i*5.62),-21,1.45,38.4,1.2,0xaea393,c);r(e+n*2.58,t*29.32,15.08,.9,.51,.44,0xe89b43)}r(s,0,9.34,82,.74,.19,i),r(s,0,9.26,82,.12,.62,7495244),o(s-e,9.26,.31,3880503);for(let t=-13;t<=13;t++)r(s,t*3,9.35,.093,.71,.47,6443339),t%2==0&&r(e,t*3,9.549999999999999,.24,.55,4.62,4735042);r(s+t*.28,0,9.79,82,.126,.14,9667186);for(let e=-6;e<=6;e++)r(s+t*.28,e*6,9.719999999999999,.16,.28,.25,3749945);for(let e of[0,3.5])r(s,0,a+e,82,.34,.42,i);r(e+t*.83,0,10.809999999999999,82,.16,.153,6444881);for(let e=-10;e<=10;e++){let t=e*4;if(r(s,t,a,.29,3.59,.29,i),e===10)continue;let o=a+(e%2?0:3.5),c=a+(e%2?3.5:0),l=(e,r)=>n(s+e,t+4*r,o+(c-o)*r),d=[l(-.134,0),l(-.134,1),l(.134,1),l(.134,0)],p=d.map(e=>e.clone().add(new L(0,.36,0)));for(let e=0;e<4;e++){let t=(e+1)%4;e%2==0&&u(k,d[e],d[t],p[t],p[e],f,i)}u(k,...d,f,3813424),u(k,...p,f,8409929),r(s,t,13.43,.67,.59,.37,5588541)}for(let n of[13,29,39]){let i=t*n,a=[0,0,1,1];r(e,i,-18,1.89,26.12,4.18,9799800,a),r(e,i,8.12,2.76,.78,5.88,0xb0a08b,a),r(e,i,8.82,2.91,.11,5.96,6642769,a);for(let t of[-1,1])r(e+t*2.38,i,8.93,1.24,.34,.96,3356730),r(e+t*2.38,i,9.14,1.41,.098,1.1,9600857);for(let t=.93;t<8;t+=1.62)r(e,i,t,1.91,.052,4.22,6182479,a)}}for(let t=-39;t<40;t++)r(e,t,10.62,.23,.19,2.93,4404010)}if(e>=t.length-40&&e%4==0)for(let t of[-1,1]){let n=2.35*t;g(k,n-1.43,n-1.33,.027,0xe9e3cc),g(k,n+1.33,n+1.43,.027,0xe9e3cc),u(k,d(e,n-1.43,.029),d(e,n+1.43,.029),d(e+.135,n+1.43,.029),d(e+.135,n-1.43,.029),void 0,0xe9e3cc)}if(c===2&&e>110&&e%610<72&&t.length-e>90&&mb(e,d,S,u,k,ee,w),c===4&&lp(e,d,u,D,ee,S,o,k),e<2)for(let t=-9;t<9;t++)g(k,t,t+1,.019,(t+e)%2?0xe8e0c9:1382686);for(let f of[-1,1]){let _=f*9.3;if(x&&(e+(f>0?11:0))%[31,1,26,28,24,29][c]===0&&t6(t,e,f,(...e)=>u(x,...e)),!i){let t=e%6<3?0xb42619:0xd2c8b7;if(Math.abs(a)>.004&&!p){let n=f*8.32,r=f*9.28;u(k,d(e,n,.018),d(e,r,.046),d(e+1,r,.154),d(e+1,n,.018),[1e4+e,0,1e4+e,1,10001+e,1,10001+e,0],t),u(k,d(e+1,n,.018),d(e+1,r,.154),d(e+1,r,.046),d(e+1,n,.018),void 0,5523783)}else if(g(k,f*8.37,_,.023,e%6==0?5592148:7630437),g(k,f*8.83,f*9.07,.028,3617591),g(k,f*9.03,f*9.064,.032,0x999891),e%8==0)for(let t=0;t<7;t++){let n=e+t*.12;u(k,d(n,f*8.83,.032),d(n,f*9.03,.032),d(n+.052,f*9.03,.032),d(n+.052,f*8.83,.032),void 0,1316891)}}let{bank:y,h:b,ground:C}=lt[+(f>0)];if(x&&!r&&(e+(f>0?8:0))%17==0&&r6(t,e,f,y,(...e)=>u(x,...e)),!r&&(c===5||c===3)){let r=c===3&&ct.profiles[+(f>0)][e]>0;x&&!r&&e<t.length-96&&e%3==0&&n6(c,e,f,y,n,(...e)=>u(x,...e)),h.place(e,f,y,n),e<t.length-98&&Sb(c,e,f,y,n,M,u,H);for(let t=0;t<6;t++)u(w,y(e,t),y(e,t+1),y(e+1,t+1),y(e+1,t),g3(e,f,t,6));if(e>80&&e<t.length-85){if(c===3)up(e,f,o,C);else if(fp(e,f,d,u,k,T,C),e%16==0&&l8(e+f*112)>.52){let t=C(e,17)-1.62;o.add(`granite`,e,f*17,t,l8(e)*6,2.5,2.3,2.1)}}}else if(r)g(k,_,f*10.83,-.06,2369322),e%14==0&&f<0&&u(k,d(e,-9.4,.011),d(e,9.4,.011),d(e+.156,9.4,.011),d(e+.156,-9.4,.011),void 0,2369322);else{x&&e<t.length-96&&e%3==0&&n6(c,e,f,y,n,(...e)=>u(x,...e)),h.place(e,f,y,n),e<t.length-98&&Sb(c,e,f,y,n,M,u,H);for(let t=0;t<8;t++)u(w,y(e,t),y(e,t+1),y(e+1,t+1),y(e+1,t),g3(e,f,t,8));let r=(e,t)=>d(e,f*(24+t*29),b(e)-t*(36+i8(e*.11)*5)+i8(t*3.14)*i8(e*.18)*4);for(let t=0;t<4;t++)u(be,r(e,t/4),r(e,(t+1)/4),r(e+1,(t+1)/4),r(e+1,t/4),[t*.6,e/13,(t+1)*.6,(e+1)/13])}let D=e%16<8?i?0xe79321:9775899:0xbab5ab,A=i6(t,e);if(A&&e%6==0){let t=(t,n,r)=>d(e+t,_+f*n,r);for(let[n,r]of[[[.34,-.038],[.44,.052]],[[.44,.052],[.51,-.018]],[[.51,-.018],[.58,.06]],[[.58,.06],[.686,-.043]]])u(k,t(-.122,n[1],n[0]),t(.122,n[1],n[0]),t(.122,r[1],r[0]),t(-.122,r[1],r[0]),[e-.122,-n[0],e+.122,-r[0]],0x9e9d93);S(e,_+f*.115,.432,.169,.147,.15,4210233)}if(H){let t=A?[[.29,.085],[.34,0,4538430],[.44,.083,9737613],[.51,.012,5723219],[.58,.092,0xc4bca9],[.686,-.01,6644836],[.72,.115,0xd2ccc2]]:[[-.12,0],[.103,0,3617841],[.303,.128,8485747],[.854,.186,D],[.903,.226,0xd2cbbf],[.903,.433,8880760]],n=(n,r)=>d(e+n,_+f*t[r][1],t[r][0]),r=!A&&e%4==0?.038:0;for(let i=1;i<t.length;i++)u(k,n(r,i-1),n(1,i-1),n(1,i),n(r,i),A?[e,-t[i-1][0],e+1,-t[i][0]]:[1e4+e+r,3+t[i-1][0],10001+e,3+t[i][0]],t[i][2]),r&&u(k,n(0,i-1),n(r,i-1),n(r,i),n(0,i),void 0,3354156);if(A&&e%3==0&&S(e,_+f*.163,-.18,.139,.998,.124,4672075),e%(A?6:4)==0){let t=A?-.022:.118;S(e+.23,_+f*t,.503,.079,.192,.152,2368294),u(k,d(e+.174,_+f*(t-.041),.545),d(e+.286,_+f*(t-.041),.545),d(e+.286,_+f*(t-.041),.664),d(e+.174,_+f*(t-.041),.664),void 0,f<0?0xff6036:0xffebac)}}else if(A){if(e%4==0&&!r){let t=f*9.32;u(ee,d(e,t,.51),d(e,t-f*.095,.51),d(e,t-f*.095,.71),d(e,t,.71),void 0,i?0xff9941:f<0?0xff5424:0xe1e5cb)}let t=(t,n,r)=>d(e+t,_+f*r,n),n=[[.3,.09],[.34,-.015],[.43,.086],[.5,.011],[.575,.095],[.686,-.02],[.716,.095]];for(let r=1;r<n.length;r++){let[i,a]=n[r-1],[o,s]=n[r];u(P,t(0,i,a),t(1,i,a),t(1,o,s),t(0,o,s),[e,i,e+1,o],[0,4802378,8420980,4866880,0xb6ac96,6579559,0xd4cfc0][r])}e%3==0&&(S(e,_+f*.19,-.13,.134,.93,.128,5655875),S(e,_,.39,.047,.106,.058,0xbcae9b)),e%9==0&&(S(e,_+f*.17,.73,.121,.59,.139,0xdad6c6),S(e,_+f*.17,1.01,.132,.245,.151,2236958),S(e,_+f*.17,1.06,.14,.131,.156,0xffad26))}else{let n=e<116||e>=t.length-100,o=Math.floor(e/48);if(!r&&!p&&!i&&(n||c<3&&(o+f+c)%4==0&&o8(a)<.009)){let t=(e,t,n)=>d(e,_+f*(.357+n),t),n=[[.9,0],[2.52,0],[2.93,-.276]];for(let r=0;r<2;r++){let[i,a]=n[r],[o,s]=n[r+1];if(u(I,t(e,i,a),t(e+1,i,a),t(e+1,o,s),t(e,o,s),[e,(i-.9)/.81,e+1,(o-.9)/.81]),e%4==0)for(let n of[-1,1]){let r=n*.04;u(k,t(e-.047,i,a+r),t(e+.047,i,a+r),t(e+.047,o,s+r),t(e-.047,o,s+r),void 0,5067609),u(k,t(e+r,i,a-.044),t(e+r,i,a+.044),t(e+r,o,s+.044),t(e+r,o,s-.044),void 0,6842727)}}e%4==0&&(S(e,_+f*.357,.9,.154,.175,.159,3422010),S(e,_+f*.357,2.46,.108,.105,.141,9859155))}let s=[[-.2,0],[.095,0,3618102],[.304,.133,7828330],[.862,.187,D],[.903,.225,0xccc3b6],[.903,.438,9011573],[.852,.48,7564644],[-.19,.48,4670271]],l=(t,n,r=0)=>{let[i,a]=s[n];return d(e+t,_+f*(a+r),i)},m=e%4==0?.029:0;for(let t=1;t<s.length;t++)u(k,l(m,t-1),l(1,t-1),l(1,t),l(m,t),[1e4+e+m,3+s[t-1][0],10001+e,3+s[t][0]],s[t][2]),m&&(u(k,l(0,t-1),l(.014,t-1,.017),l(.014,t,.017),l(0,t),void 0,3617582),u(k,l(.014,t-1,.017),l(m,t-1),l(m,t),l(.014,t,.017),void 0,4801601));e%4==0&&(S(e+.28,_+f*.139,.536,.066,.189,.144,2434338),u(ee,d(e+.22,_+f*.104,.56),d(e+.34,_+f*.104,.56),d(e+.34,_+f*.104,.698),d(e+.22,_+f*.104,.698),void 0,f<0?0xde532f:0xeae6c6)),e%5==0&&(S(e,_+f*.31,.78,.17,.44,.17,2369322),S(e,_+f*.31,1.09,.19,.12,.19,0xffba34))}let j=ue.get(e);j?.side===f&&E(e,_+f*1.16,1,1.29,2.03,1.04,b2[j.distance]);let N=o8(a)>.012;if(e%(N?12:18)==0&&![e-1,e,e+1].some(e=>ue.get(e)?.side===f)&&Math.abs(a)>.006&&a*f<0){let t=N?2.54:2.19;E(e,_+f*(t*.5+.12),Math.sign(a),1.23+.16*l8(e),t,t*.5)}if(!A&&e%48==0){let t=e+1,n=_-.05*f;u(me,d(t+(f<0?0:7),n,.09),d(t+(f<0?7:0),n,.09),d(t+(f<0?7:0),n,.83),d(t+(f<0?0:7),n,.83),v2[e/48%3])}let F=e+(f<0?371:0),ne=c===1?em(e,f):0;if(!i&&e%6==0)for(let t of[4.23,7.96])S(e,t*f*(1-o8(p)/18.6)-p*.5,.023,.104,.02,.215,0xffdf99);if(!i&&e%3==0&&Math.abs(t.at(e+38).k)>.013&&Math.abs(a)<.008){let t=f*8.07,n=f*7.44;for(let r of[0,.26]){let i=e+r;u(k,d(i,t,.016),d(i+.35,n,.016),d(i+.46,n,.016),d(i+.11,t,.016),void 0,0xc6b27c)}}if(!A&&e%24==0){let t=f*9.72;S(e,t,.14,.19,3.4,.195,3618874),S(e,t,2.73,.224,.48,.25,c===2?8444671:0xff450e),S(e,t,3.22,.232,.18,.27,0xffe6a1)}if(c===4&&t.at(e).cave&&e%8==0&&o.add(`crag`,e,f*20,-4,-f*1.55,2.4,3+l8(F)*1.86,2.5),!(c===5&&e>=88&&t.length-e>=86)&&!(c===3&&e>=88&&t.length-e>=86)){if((o8(e-l[0])<11||o8(e-l[1])<11)&&e%6==0&&o.add(`crag`,e,f*23,-18,-f*1.6,2.65,4.21,2.7),r)e%16==0&&o.add(`bluff`,e,f*(50+l8(F)*18),-34,-f*1.49,4,5.8+l8(F)*4,4);else{if(e<88||t.length-e<86){let n=C2(e,t.length);if(n>=0){if(f<0){e4(e,n,c,{p:d,quad:u,slab:S,plain:k,pitWall:ye,light:ee,crowd:s,compact:H});continue}let t=(t,n)=>d(e+t,f*13.76,n),r=n+16,i=r%4/4,a=1-Math.floor(r/4)/8,o=r%3==1,l=o?2.97:0;if(!o)S(e,f*16.3,-2.3,4.83,10.68,12.01,2697523);else{let t=(t,n,r,i,a,o,s)=>S(e+t,f*n,r,i,a,o,s);t(0,18.61,-.48,.27,8.91,11.99,2436145),t(0,16.18,-.33,4.75,.47,11.99,6580075),t(0,16.18,4.86,4.75,3.53,11.99,2566452);for(let n of[-1,1]){t(n*5.86,16.1,-.11,4.81,5.23,.24,3488059);let i=(t,n,r)=>d(e+t,f*n,r);for(let e of[1.82,2.08])t(n*2.84,18.41,e,.17,.11,5.49,te);u(ee,i(n*2.9-.064,14.36,4.82),i(n*2.9+.064,14.36,4.82),i(n*2.9+.064,17.97,4.82),i(n*2.9-.064,17.97,4.82),void 0,0xffe4be);let a=n*3.63;t(a,15.24,.22,.74,1.32,1.59,r%2?9646362:2574700),t(a,15.24,1.54,.8,.086,1.66,8159870);for(let e=0;e<5;e++)t(a,14.85,.45+.226*e,.07,.05,1.39,3356220);t(a,16.72,.15,.91,2.66,1.81,3093563)}let n=(t,n,r)=>d(e-1.53+n*a8(t*Math.PI/6),f*(14.62+n*i8(t*Math.PI/6)),r),i=[[.392,0],[.446,.049],[.446,.234],[.391,.284],[.23,.284],[.23,0]];for(let e=0;e<4;e++)for(let t=0;t<12;t++){let r=(r,a)=>n(t+a,i[r][0],.141+.284*e+i[r][1]);for(let e=1;e<i.length;e++)u(k,r(e-1,0),r(e-1,1),r(e,1),r(e,0),void 0,[0,1052948,2303271,3224119,1645601,592396][e])}}for(let t of[-5.63,5.63])S(e+t,f*13.56,0,.47,5.09,.2,5133146);S(e,f*13.6,.12+l,.39,.128,11.21,1777956),S(e,f*13.26,4.86,1.23,.25,11.54,2698806);for(let t of[-3.06,3.06]){let n=(n,r)=>d(e+t+n,f*r,4.827);u(ee,n(-1.84,12.83),n(1.84,12.83),n(1.84,13.1),n(-1.84,13.1),void 0,0xffe8cb)}u(ye,t(-5.83*f,.16+l),t(5.83*f,.16+l),t(5.83*f,5.02),t(-5.83*f,5.02),[i+.249,a-.124+l*.0253,i+.001,a-.001]),v?.concrete&&u(v.concrete,t(-6,5.1),t(6,5.1),t(6,8.82),t(-6,8.82),[0,0,3,1]),S(e,f*13.6,5.14,.64,.41,12,te);for(let t=0;t<5;t++){let n=e-4.8+2.4*t,i=(e,t)=>d(n+e,f*13.63,t);u(he,i(-1.09,5.78),i(1.09,5.78),i(1.09,7.36),i(-1.09,7.36),[t,r+2,t+1,r+3]),S(n,f*13.53,5.71,.34,.085,2.35,7631213),S(n,f*13.56,5.78,.065,1.58,.052,2369841),S(n,f*13.56,6.97,.065,.04,2.24,2304047),S(e-4.8+2.4*t,f*13.84,5.73,.23,1.77,2.25,t%2?2636366:3427675),S(e-4.8+2.4*t,f*13.64,7.41,.17,.082,2.2,0xffd082)}S(e,f*13.2,8.18,1.66,.32,12,1318440),S(e+5.77,f*13.01,0,.77,9.45,.37,3487807),S(e,f*11.5,2.51,.086,.068,12,7236196),S(e,f*11.5,3.08,.086,.068,12,4275512);for(let t=-6;t<6;t+=3){S(e+t,f*11.52,0,.094,3.24,.095,3159098);let n=(n,r)=>d(e+t+n,f*11.51,r);u(ge,n(0,.22),n(3,.22),n(3,3.08),n(0,3.08),[0,0,7,6])}S(e,f*18.8,1,.32,9,.33,3946810),S(e,f*15,9.3,9,.29,11.98,2896442),S(e,f*10.5,8.95,.19,.38,11.98,te);for(let t of[-5.66,-2.82,0,2.82,5.66]){let n=(n,r)=>d(e+t,f*n,r);u(k,n(13.52,7.68),n(10.68,9.04),n(10.68,9.25),n(13.52,8.14),void 0,4870229),S(e+t,f*12.04,9.13,3.04,.15,.14,6580590)}S(e,f*10.44,9.33,.19,.085,11.99,9739167);for(let t=-3;t<=3;t++)S(e+t*1.41,f*10.71,8.69,.44,.28,.92,0xffedb3)}}else if(c===0&&e%37==0&&e>144&&o8(a)<.009){let n=f*14;S(e,n,-2,.231,12,.23,5122837,m);for(let r of[6.8,8.88]){S(e,n,r,3.46,.18,.24,4731173,m);for(let i of[-1,1]){let a=n+1.44*i;S(e,a,r+.1,.245,.36,.245,2370611);let o=t=>d(e+37*t,a,r+.4-Math.sin(t*Math.PI)*1.62);if(o8(t.at(e+37).k)<.009&&!(e+37>=l[0]&&e+37<l[1]))for(let e=0;e<8;e++){let t=o(e/8),n=o((e+1)/8);u(k,t,n,n.clone().add(new L(0,.052,0)),t.clone().add(new L(0,.052,0)),void 0,2367001)}}}}if(e>92&&e<t.length-92&&!t.at(e).cave){if(e%9==0&&c!==1){let t=(e,t)=>d(e,f*t,-14+i8(e*.069)*4+a8(e*.039)*3);u(be,d(e,f*28,-24),d(e+9,f*28,-24),t(e+9,74),t(e,74),[0,0,1,3])}if(c===4&&F%19==0&&f*a<.006){let t=1.9+l8(F+5)*1.48;o.add(l8(F)>.5?`bluff`:`crag`,e,f*(21+t*1.32),-3.2,-f*1.53+l8(F+3)*.4,t,t*(.97+l8(F+8)*.66),t)}if(F%8==0&&(c!==1||ne>13&&ne<54)){let t=.52+l8(F-2)*1.24;o.add(`granite`,e,f*(12.6+l8(F)*8),C(e,12.6+l8(F)*8)-t*.79,l8(F+1)*6.28,t,t*1.27,t)}if(c<3&&c!==1&&F%24==0&&a*f<.009&&(f<0||Math.sin(e*.036)>-.29)){let t=1.16+l8(F+4)*1.05,n=l8(F+85)>.55?`crag`:`bluff`,r=f*(11.52+t*4+l8(F-2)*4.1);o.add(n,e,r,-2.22,-f*1.57+(l8(F)-.5)*.37,t,t*((c===0&&n===`crag`?.56:.88)+l8(F)*.96),t),l8(F)>(U.range?.77:.57)&&o.add(`crag`,e+7,f*25,-4.8,-f*1.48,3.83,3.7+l8(F)*3.21,3.16)}c<3&&c!==1&&F%91==0&&a*f<.003&&l8(F+7)>.45&&o.add(`bluff`,e,f*63,-10,-f*1.58,5,6.6+l8(F+11)*3,6)}if(c===1&&ne===29&&O(e,f*21,6+l8(F),11+l8(F+1)*7,!1),c===1&&ne===46&&l8(F+7)>.21&&O(e,f*17,1.33,25,!0),!i&&e%8==0&&(e<144||t.length-e<170||c===1)){S(e,f*9.68,.82,.101,2.55,.101,1908772);for(let e=0;e<5;e++)t(e);function t(t){let n=1.12+t*.55;u(k,d(e,f*9.65,n),d(e+8,f*9.65,n),d(e+8,f*9.65,n+.036),d(e,f*9.65,n+.036),void 0,3421751)}}if(!A&&F%32==0||e%9==0&&(e<65||t.length-e<76)){let t=f*10.4;S(e,t,-.3,.081,5.1,.081,2698028);for(let n=0;n<4;n++){let r=n/4,i=r+.25,a=n=>t+f*(.75+.19*i8(n*4+e));u(k,d(e,t,2+2.8*r),d(e-.44,a(r),2+2.8*r),d(e-.44,a(i),2+2.8*i),d(e,t,2+2.8*i),void 0,n%2?1053208:0xee4521)}}}}}if(c===1&&e%180==0&&e>0&&!n.deck){let t=4668726;for(let n of[-1,1]){let r=n*10.44;for(let n of[-1.32,1.32])S(e+n,r,-1.24,.36,10.94,.38,t),S(e+n,r,-.3,.75,1.56,.81,8945522),S(e+n,r,1.23,.41,.59,.45,0xe7a338);for(let n of[3.8,7.25,8.43,9.38])S(e,r,n,.27,.21,3.01,t)}for(let n of[-1.32,1.32]){for(let r of[7.24,8.43])S(e+n,0,r,21.14,.21,.26,t);for(let t=-10;t<=10&&(S(e+n,t,7.44,.12,1.01,.15,7758934),t!==10);t+=2){let r=t%4==0?7.44:8.43,i=(t,r)=>d(e+n-.05,t,r);u(k,i(t,r),i(t+.18,r),i(t+2,15.87-r),i(t+1.82,15.87-r),void 0,8745831)}}for(let[t,n,r]of[[-.66,.34,0xbe502a],[.09,.25,9733490],[.73,.3,7430224]]){let i=(r,i,a,o)=>{let s=(r,i)=>d(e+t+a8(i*c8/5)*a,r,7.56+n+i8(i*c8/5)*a);for(let e=0;e<10;e++)u(k,s(r,e),s(i,e),s(i,e+1),s(r,e+1),void 0,o)};i(-11.47,11.47,n,r);for(let i of[-1,1]){let a=(r,a)=>{let o=Math.min(r,4)*c8/8,s=.81+n*i8(a*c8/5);return d(e+t+n*a8(a*c8/5),i*(11.47+s*i8(o)),r===5?-1.3:6.75+n+s*a8(o))};for(let e=0;e<5;e++)for(let t=0;t<10;t++)u(k,a(e,t),a(e+1,t),a(e+1,t+1),a(e,t+1),void 0,r)}for(let e of[-10,-5,0,5,10])i(e-.086,e+.086,n+.065,3815995)}S(e,0,8.56,21.22,.12,2.88,5786689);for(let t of[9,9.5])S(e-1.31,0,t,21,.057,.058,0xd89634);for(let t=-10;t<=10;t+=2)S(e-1.31,t,8.65,.061,.91,.062,0xca8333);for(let t of[-7,-3,3,7])S(e,t,7.11,1.26,.09,.42,0xffe7b2)}if(!r&&e>92&&e<t.length-115&&e%184==88&&c<3&&(c!==2||e%610>124)){let t=(t,n,r,i,a,o)=>S(e,t,n,r,i,a,o);if(c===1){for(let e of[-1,1])t(e*10.1,-1,.46,10.2,.58,3618359),t(e*10.1,3.4,.49,1.6,.61,0xc8a249);for(let e of[6.4,8.1])t(0,e,21,.32,.64,4472122),t(0,e+.32,21,.12,.67,9930102);for(let e=-10;e<=10;e+=2)t(e,6.8,.15,1.38,.17,6575944);for(let t=-10;t<10;t+=2)u(k,d(e-.28,t,6.8),d(e-.28,t+.19,6.8),d(e-.28,t+2.1,8.1),d(e-.28,t+1.91,8.1),void 0,5458505);t(0,7,21,.64,.44,9913126)}else if(c)for(let t=0;t<32;t+=4){S(e+t,-10.7,-.7,.16,4.2,.17,6836548);for(let n=0;n<6;n++)S(e+t+2,-10.7,1+n*.4,.085,.27,4.05,n===5?0xa02d19:9008489)}else{for(let e of[-1,1])t(12*e,-3,.27,15,.33,4864301),t(12*e,11.6,1,.25,3,3223344);for(let t of[-1,0,1]){let n=(n,r)=>d(e+t,(n-.5)*24,11.9-2.6*i8(n*Math.PI)+r);for(let e=0;e<12;e++)u(k,n(e/12,0),n(e/12,.06),n((e+1)/12,.06),n((e+1)/12,0),void 0,1250329)}}}let _=c===0&&e<840?e===480:e%560==0;if(e===0||_&&t.length-e>160){for(let t of[-1,1]){S(e,t*9.47,-.34,1.04,1.72,1.52,7960949),S(e,t*9.47,1.38,.88,.16,1.37,3619129);for(let n of[-.37,.37]){S(e+n,t*9.47,1.54,.59,6.25,.23,3487804);for(let r of[-.29,.29])S(e+n,t*9.47+r,1.54,.081,6.24,.34,6449001)}for(let n=0;n<6;n++)S(e-.54,t*8.56,5.78+n*.296,.87,.068,.22,7633788);S(e,t*9.47,2.1,.63,2.35,.98,0xe7470e)}if(e===0){for(let t of[7.74,8.38])S(e+.52,0,t,19.58,.053,.071,5331044);for(let t=-6;t<=6;t++)S(e+.52,1.58*t,7.62,.069,.79,.064,4804183);for(let t of[-1,1])S(e-.42,t*9.45,7.61,.23,.37,.26,2764854),S(e-.42,t*9.45,7.98,.19,.21,.22,te)}S(e,0,5.62,19.8,2,1,1382686);for(let t of[5.55,7.6])S(e,0,t,20.1,.11,1.37,7435379);for(let t of[-1,1])S(e-.55,t*8.02,5.62,.086,2,.15,5330004);u(e===0?ce[1]:me,d(e-.54,-8,5.69),d(e-.54,8,5.69),d(e-.54,8,7.55),d(e-.54,-8,7.55),e===0?void 0:v2[e%3]);for(let t=-3;t<=3;t++){let n=t*2.5;S(e-.38,n,5.29,1.92,.26,.56,3290167),S(e-.68,n,5.51,1.95,.052,.34,5527131);for(let t=-2;t<=2;t++){let r=n+t*.35;u(ee,d(e-.67,r-.148,5.342),d(e-.67,r+.148,5.342),d(e-.67,r+.148,5.483),d(e-.67,r-.148,5.483),void 0,0xffe2b1)}}}}h.finish(a),c!==3&&!H&&xb(t,a,n,r,M,u,S,!!oh,k);for(let e=n;e<r;e+=42){let t=a.children.length,i=Math.min(e+42,r);y?.(a,e,i,lt),g?.(a,e,i,lt);for(let r=t;r<a.children.length;r++)a.children[r].userData.center=(e+i)*.5-n}v?.chunk(a,n,r,u,he,lt),s.finish(),o.finish((e,t,n,r)=>u(be,e,t,n,r,[0,0,0,0]));for(let[e,t]of i){let n=t.index;!H&&c===3&&t.joints&&(U.firn&&i4(t),e6(t),e6(t,!0));let r=new tt;r.setAttribute(`position`,new b(t.pos,3)),r.setAttribute(`uv`,new b(t.uv,2)),t.colors.length&&r.setAttribute(`color`,new b(t.colors,3)),r.setIndex(t.index),r.computeVertexNormals(),t.joints&&E3(r.attributes.normal,t.joints,c===3);let i=new B(r,e);if(n!==t.index){let e=new tt;for(let[t,n]of Object.entries(r.attributes))e.setAttribute(t,n);e.setIndex(n),r.computeBoundingBox(),i.userData.lod={near:r,far:e}}e===x&&(i.renderOrder=1),e===w&&(i.renderOrder=2),e===be&&(i.renderOrder=3),(e===I||e===M&&H)&&(i.userData.skipProbe=!0),e===M&&H&&(i.name=`bank-cover`),e===w&&(i.name=`cut-bank`),i.userData.trackStrip=e===k||e===x||e===w||e===be||e===P||e===N||e===M,e===x&&(i.name=`strata`,i.userData.skipProbe=H),i.receiveShadow=e!==I,i.castShadow=e===x||e===k||e===N||e===M||e===T||e===D,a.add(i)}a.updateMatrixWorld(!0),a.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1})}return pb(e,p,d,u8.tar),{road:C,sky:f,hills:m,chunks:Se,panels:ce,line:function(e){d.value=e.t,le.value=sn(e.t),Ce(e.t),d.updateWeather?.(e.player),C.userData.lightRoad(e),we.forEach((t,n)=>{t.rotation.z=n+e.t*(.66+.039*n)});let t=!e.player.finish&&e.corner(e.player);for(let{turn:e,mesh:n}of st)n.visible=!!t&&e.s===t.s&&t.distance<139&&t.distance>-18;t&&ot.set(t.distance,t.brakeDist,z.smoothstep(e.player.v-t.speed,2,5))},coastline:d.coastline}}function g8(e,t){let n=new A;n.rotation.y=-.65,e.add(n),e.background=new R(527633),e.fog=new E(792609,.045),t.position.set(4,9,-5),t.intensity=1.38,t.color.set(0xd7efff),e.environmentIntensity=1.07;let r=[[],[]],i=(e,t,n,i,a,o,s,c=!1)=>{let l=new ht;l.position.set(e,t,n),l.scale.set(i,a,o);let u=new R(s);return c&&t>4.3&&u.multiplyScalar(11),r[+c].push([l,u]),l},a=[[.285,-.141],[.425,-.141],[.466,-.127],[.481,-.09],...[-.065,0,.065].flatMap(e=>[[.482,e-.008],[.465,e],[.482,e+.008]]),[.48,.092],[.462,.131],[.411,.143],[.285,.14],[.285,-.141]],o=new te(new ne(a.map(e=>new re(...e)),36),new Ee({color:1513499,roughness:.71}),12);n.add(o);for(let e of[-1,0,1]){let t=e*8,r=E1(1024,640,(t,n,r)=>{t.fillStyle=`#212932`,t.fillRect(0,0,n,r),t.fillStyle=`#c23a0c`,t.fillRect(0,312,n,164),t.fillStyle=`#e15913`,t.fillRect(0,292,n,8),t.fillStyle=`#928e7f`,t.font=`italic 480px Anton`,t.fillText(27+e,142,501),t.fillStyle=`#11181c`,t.font=`bold 56px "Barlow Condensed"`,t.fillText(`PIT`,64,395),t.font=`italic 115px Anton`,t.fillText(`»»»`,632,434);for(let e=0;e<r;e+=16)t.fillStyle=`#0007`,t.fillRect(0,e,n,4),t.fillStyle=`#fffcdb26`,t.fillRect(0,e+4,n,2);for(let e=0;e<38e3;e++)t.fillStyle=`#060d1280`,t.fillRect(Math.random()*n,Math.random()*r,Math.random()*5,Math.random()*2)}),a=new B(new dt(8,5),new Ee({map:r,roughness:.58,metalness:.24}));a.position.set(t,2.51,5.8),a.rotation.y=Math.PI,n.add(a),i(t,5.1,5.65,8,.65,.4,1186078);for(let e of[-1,1]){i(t+e*3.83,2.65,5.47,.38,5.3,.64,1448998),i(t+e*3.83,1.03,5.43,.4,1.93,.72,0xbd330b),i(t+e*3.83,3.46,5.12,.09,2.41,.05,0xff561b,!0),i(t+e*2.52,2.42,5.72,.038,4.91,.06,1447964);for(let n=.22;n<5;n+=.42)i(t+e*2.52,n,5.672,.14,.064,.058,6711402),i(t+e*3.82,n,5.052,.136,.051,.05,2500910);for(let n of[-.29,.29])i(t-2.8+e*.58,.08,4.6+n,.113,.16,.15,790548);for(let n=0;n<3;n++)i(t+e*(2.81+.09*n),5.08,-1.6,.062,.062,14.1,n===0?0xa42c0e:7432536);i(t+e*1.94,.012,0,.066,.007,9.25,0xe17b23);for(let n=0;n<16;n++)i(t+e*2.32,.014,-4+n*.56,.56,.009,.124,0xa45a20).rotation.y=-e*.56}for(let e=0;e<3;e++){i(t,4.55,4.56-e*3,7.4,.25,.55,1384232);for(let n of[-1,1])i(t,4.42,4.56-e*3+n*.19,6.9,.08,.084,0xd9f6ff,!0)}i(t,.09,5.7,7.5,.17,.07,0xff8f27,!0);for(let e of[.123,.19])i(t-2.8,e,4.6,1.45,.05,.76,1579809);for(let n=0;n<4;n++)o.setMatrixAt(4*(e+1)+n,new nt().makeTranslation(t+3,.144+n*.288,4.31)),i(t-2.8,.33+n*.23,4.6,1.52,.21,.81,9772300),i(t-2.8,.386+n*.23,4.18,1.3,.018,.026,9737092),i(t-3.27,.31+n*.23,4.18,.23,.046,.024,0xb8b2a5);i(t-2.8,1.18,4.6,1.62,.13,.84,1580064)}i(0,3,-9.3,24,6,.25,1252132),i(0,5.8,-1.62,24,.22,15.5,1251358);for(let e of[-1,1]){i(e*12,3,-1.5,.33,6,16,1514534);for(let t=0;t<9;t++){i(e*11.77,3.3,4.7-t*1.52,.19,2.1,1.22,3621198);for(let n=0;n<8;n++)i(e*11.657,2.41+n*.257,4.7-t*1.52,.12,.092,1.22,1383202).rotation.z=e*.49;t%3==1&&i(e*11.57,3.32,4.07-t*1.52,.06,2.77,.064,0xc3e9ff,!0),i(e*11.65,1.81,4.7-t*1.52,.09,.032,1.53,0xeda248,!0)}}for(let e=-3;e<=3;e++){let t=e*3.42;i(t,3.69,-9.1,3.19,1.91,.13,4280931,!0),i(t,3.69,-8.99,3.22,.09,.11,1250587),i(t,3.69,-8.9,.061,1.91,.17,1250587),i(t,5,-8.84,3.35,.61,.18,594464),i(t,2.39,-8.92,3.31,.23,.46,1776929),i(t,2.24,-8.73,3.16,.049,.09,0xff8042,!0),i(t,.57,-8.32,3.33,1.18,1.05,1645603),i(t,1.19,-8.31,3.35,.11,1.15,5068122);for(let e=0;e<8;e++)i(t,.24+e*.12,-7.78,2.89,.03,.08,5393738);i(t,4.54,-5.21,3.17,.14,.35,1448218);for(let e of[-.1,.1])i(t,4.45,-5.21+e,3,.075,.08,0xb6e2ff,!0)}for(let[e,t]of r.entries()){let r=e?new fe:new Ee({roughness:.48,metalness:.46}),i=new te(new ye,r,t.length);t.forEach(([e,t],n)=>{e.updateMatrix(),i.setMatrixAt(n,e.matrix),i.setColorAt(n,t)}),n.add(i)}let s=new l(0xff5618,3.95);s.position.set(-5,1.8,1),e.add(s);let c=new l(8635903,2.6);c.position.set(1,2,4),e.add(c);let u=new P(0xff4714,26,7);return u.position.set(0,1,3.7),n.add(u),_8(e,0)}function _8(e,t){let n=h2.ReflectorShader,r=new h2(new dt(60,60),{textureWidth:H?320:640,textureHeight:H?192:384,multisample:0,shader:{...n,uniforms:{...n.uniforms,tar:{value:null},bay:{value:t}},vertexShader:`varying vec2 floorUV;
`+n.vertexShader.replace(`vUv =`,`floorUV = position.xy*.145;vUv =`),fragmentShader:`varying vec2 floorUV;
 uniform sampler2D tar;
 uniform float bay;
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
 float grit=texture2D(tar,floorUV).r;
 vec2 p=vUv.xy/vUv.w+vec2(grit*.012,grit*.08);
 vec3 gloss=texture2D(tDiffuse,p).rgb*.5;
 for(int i=1;i<5;i++){
 vec2 d=vec2(.0004,.003)*float(i);
 gloss+=(texture2D(tDiffuse,p+d).rgb+texture2D(tDiffuse,p-d).rgb)*.0625;
 }
 gl_FragColor=vec4(gloss*clamp(.09+grit*.9,.09,.36)+grit*vec3(.25,.31,.4),1.);
 if (bay > .5) {
   float wet=smoothstep(.06,.36,texture2D(tar,floorUV*.36).r);
   vec3 asphalt=vec3(.36,.239,.185);
   vec2 q=vUv.xy/vUv.w+vec2(grit-.16)*vec2(.017,.085);
   vec3 shine=mix(gloss,texture2D(tDiffuse,q).rgb,.32);
   if(bay>1.5){
     // The binder darkens where water fills recesses between the stones.
     float chips=texture2D(tar,floorUV.yx*3.1).r;
     float film=smoothstep(.04,.63,wet+.21-.94*grit-.42*chips);
     float grazing=1.-smoothstep(2.,10.,vUv.w);
     float glint=smoothstep(.28,.61,chips)*smoothstep(.17,.4,grit);
     asphalt=vec3(.104,.132,.165)*(.025+.74*grit+.62*chips)*(1.-.61*film);
     gl_FragColor.rgb=asphalt+shine*(.14+.42*film+.39*glint)*(1.-.51*grazing);
   }else gl_FragColor.rgb=asphalt*(grit+.07)+shine*.19*(.47+wet);
 }
 #include <colorspace_fragment>
 }`}});return r.material.uniforms.tar.value=u8.tar,r.rotation.x=-Math.PI/2,e.add(r),r}function v8(){let e=new Uint8Array(32**3),t=337;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+0x3c6ef35f>>>0,e[n]=t>>>24;let n=new lt(e,32,32,32);return n.format=ve,n.minFilter=n.magFilter=O,n.wrapS=n.wrapT=n.wrapR=se,n.needsUpdate=!0,n}function y8(e){let t=v8(),n=new s({transparent:!0,depthWrite:!1,uniforms:{volume:{value:t}},vertexShader:`
    varying vec3 coord, norm, state;
    void main(){
      coord=position;
      state=instanceColor;
      mat3 m=mat3(instanceMatrix);
      norm=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      vec3 p=position*vec3(8.,6.,9.)+vec3(state.y,-state.x*7.,0.);
      float r=1.+.138*sin(p.x)*cos(p.y+p.z)+.097*sin(p.z*1.69-p.y)*cos(p.x*2.4);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*r,1.);
    }`,fragmentShader:`
    uniform highp sampler3D volume;
    varying vec3 coord, norm, state;
    void main(){
      float life=state.x;
      vec3 p=coord*.096+vec3(state.y,-life*.18,0.);
      float swirl=texture(volume,p).r;
      p+=.061*vec3(swirl-.5,abs(swirl-.5),-swirl);
      float cloud=.42*swirl+.31*texture(volume,p*2.03).r+
        .178*texture(volume,p*4.17).r+.092*texture(volume,p*9.5).r;
      float face=abs(normalize(norm).z);
      float edge=smoothstep(.15,.86,face+1.45*(cloud-.48));
      float heat=clamp(3.15*(cloud-.5)+1.32-life*1.58-.21*coord.y+.12*face,0.,1.);
      vec3 soot=mix(vec3(.018,.013,.012),vec3(.13,.107,.087),cloud*max(0.,coord.y+.43));
      vec3 fire=mix(soot,vec3(.84,.052,.003),smoothstep(.26,.52,heat));
      fire=mix(fire,vec3(3.85,.88,.038),smoothstep(.46,.81,heat));
      fire=mix(fire,vec3(5.1,2.41,.57),smoothstep(.8,1.,heat));
      vec3 arc=mix(soot,vec3(.07,.52,2.63),smoothstep(.26,.72,heat));
      arc=mix(arc,vec3(2.6,3.97,5.8),smoothstep(.65,.99,heat));
      gl_FragColor=vec4(mix(fire,arc,state.z),edge*smoothstep(.13,.36,cloud)*(1.-smoothstep(.56,1.,life)));
      #include <colorspace_fragment>
    }`});n.addEventListener(`dispose`,()=>t.dispose());let r=e(new xe(1,24,16),n,52);r.renderOrder=1,r.setColorAt(0,new R);let i=Array.from({length:52},(e,t)=>({seed:t*.618034%1,center:new L})),a=[],o=new nt,c=new R,l=0;return{emit(e){i[l++%i.length].fx=e},draw(e,t){a.length=0;for(let n of i){let r=n.fx;if(!r)continue;let i=(r.age+=e)/r.duration;if(i>=1){n.fx=null;continue}if(i<=0)continue;let o=n.center.copy(r.p).addScaledVector(r.dir,r.size*Math.sqrt(i)*1.37);r.drift&&o.addScaledVector(r.drift,i*(1-i*.43)),r.flow&&o.addScaledVector(r.flow,r.age),o.y+=i*i*(r.flow?.04:1.63),n.depth=t.distanceToSquared(o),a.push(n)}a.sort((e,t)=>t.depth-e.depth),r.count=a.length,r.visible=r.count>0,r.visible&&(a.forEach(({fx:e,seed:t,center:n},i)=>{let a=e.age/e.duration,s=e.size*(.23+Math.sqrt(a)),l=e.rise??1;o.makeScale(s*(1.24-.31*a),s*(.64+.79*a)*l,s*(1.1-.15*a)),r.setMatrixAt(i,o.setPosition(n)),r.setColorAt(i,c.setRGB(a,t,e.arc||0))}),r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0)}}}function b8(e,t){let n=E1(256,256,e=>{let t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,`#100e0bed`),t.addColorStop(.47,`#201b16bf`),t.addColorStop(.76,`#33201458`),t.addColorStop(1,`#30281600`),e.fillStyle=t,e.fillRect(0,0,256,256);for(let t=0;t<3750;t++){let t=Math.random()*Math.PI*2,n=Math.random()*119;e.fillStyle=`rgba(12,9,6,`+(1-n/120)*Math.random()*.69+`)`,e.fillRect(128+n*Math.cos(t),128+n*Math.sin(t),1+Math.random()*9,1+Math.random()*4)}}),r=new tt,i=new ce(new Float32Array(3456),3).setUsage(o),a=new ce(new Float32Array(2304),2);r.setAttribute(`position`,i),r.setAttribute(`uv`,a),r.setDrawRange(0,0);let s=new fe({map:n,transparent:!0,opacity:.89,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});s.forceSinglePass=!0;let c=new B(r,s);c.frustumCulled=!1,e.add(c);let l=0;return(e,n,o)=>{let s=t.point(n),c=t.at(n),u=e.clone().sub(s);if(u.dot(c.u)>3.1)return;let d=u.dot(c.r),f=o*.86,p=Math.max(-9.19,d-f),m=Math.min(9.19,d+f);if(p>=m)return;let h=l++%24*48;for(let e=0;e<8;e++)for(let[r,s]of[[p,0],[m,0],[m,1],[p,0],[m,1],[p,1]]){let c=(e+s)/8,l=n+o*(c*2-1),u=t.point(l,r,t.at(l).dirt?.041:.017);i.setXYZ(h,u.x,u.y,u.z),a.setXY(h++,.5+.5*(r-d)/f,c)}i.needsUpdate=a.needsUpdate=!0,r.setDrawRange(0,Math.min(24,l)*48)}}var x8=L;function S8(e,t){let n=new Float32Array(e.cars.length),r=new R,i=new R(2235932);return(a,o,s,c)=>{let l=a.burn||a.ignite,u=a.id!==0,d=function(e,t,n){return(z.smoothstep(e,.36,1)*16+(t?7:0))*(n?.42:1)}(s,l,u);if(!d){n[a.id]=0;return}let f=u&&Math.abs(e.gap(e.player,a))>55;if(n[a.id]+=Math.min(c,.1)*d*(f?.36:1),n[a.id]<1)return;let p=l?.26+.74*s:s,m=Math.min(1,Math.abs(a.v)/55),h=r.set(0xb7bdc0).lerp(i,1-(1-p)**2).getHex();for(;n[a.id]>=1;){n[a.id]--;let r=e.pos(a,a.height*.76+(l?.47+.29*p:.19)).addScaledVector(o.f,(a.ignite?-1.52:1.32)-a.v*n[a.id]/d).addScaledVector(o.r,(Math.random()-.5)*.84),i=o.f.clone().multiplyScalar(a.v*(.62+.11*Math.random())).addScaledVector(o.r,Math.random()*1.65-.825+a.side*.17).addScaledVector(o.u,1.82+p*3.64+Math.random()*1.2-m*1.07);t.puff(r,i,(.63+p*1.08)*(.87+Math.random()*.26),(.17+p*.61)*(u?1:1-m*.37),h,(.54+p*.93)*(f?.58:1))}}}function C8(e,t,n){let r=S8(t,n),i=new xe(1,16,11),a=new h(new Float32Array(680),4).setUsage(o);i.setAttribute(`fx`,a);let c=new s({uniforms:{clock:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
 uniform float clock;
 attribute vec4 fx;
 varying vec3 local;
 varying vec4 props;
 void main(){
 local=position; props=fx;
 vec3 p=position;
 float tip=.5+.5*p.z;
 float wave=sin(fx.x*16.+p.z*4.-clock*27.);
 p.xy*=1.+.13*wave+.14*sin(13.*p.y+clock*31.+fx.x);
 p.xy+=vec2(wave,cos(clock*23.+p.z*5.))*.23*tip;
 if(fx.z>.5){
   p.xy*=1.14-.63*tip;
   p.xy+=.047*tip*vec2(sin(clock*38.+p.z*8.),cos(clock*29.+fx.x));
 }
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:`
 uniform float clock;
 varying vec3 local;
 varying vec4 props;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 a=vec2(1.,0.);
 return mix(mix(mix(hash(i),hash(i+a.xyy),f.x),mix(hash(i+a.yxy),hash(i+a.xxy),f.x),f.y),
 mix(mix(hash(i+a.yyx),hash(i+a.xyx),f.x),mix(hash(i+a.yxx),hash(i+a.xxx),f.x),f.y),f.z);}
 void main(){
 vec3 p=local*vec3(2.9,2.9,2.2)+vec3(props.x*4.,0.,-clock*9.);
 float n=.59*noise(p)+.28*noise(p*2.19)+.13*noise(p*4.72);
 float t=clamp(.51+props.y+n*1.59-.72-local.z*.41-length(local.xy)*.41,0.,1.);
 vec3 c=mix(vec3(.59,.022,.001),vec3(2.84,.25,.005),smoothstep(.12,.45,t));
 c=mix(c,vec3(2.51,.68,.038),smoothstep(.43,.77,t));
 c=mix(c,vec3(3.,1.88,.63),smoothstep(.91,1.,t));
 if(props.z>.5){
   float axial=local.z*.5+.5;
   float cells=pow(.5+.5*cos(axial*24.-clock*7.+n*2.),3.);
   float core=smoothstep(.42,1.04,t+.23*cells-.32*axial);
   c=mix(vec3(.072,.043,.87),vec3(.026,.86,2.82),t);
   c+=vec3(1.18,1.5,1.72)*core*(.62+.68*cells);
 }
 gl_FragColor=vec4(c,props.w*smoothstep(.035,.49,t));
 #include <colorspace_fragment>
 }`}),l=new te(i,c,170);l.frustumCulled=!1,l.count=0,l.renderOrder=3,l.instanceMatrix.setUsage(o),e.add(l);let u=new P(1477631,0,5,1.6),d=new P(0xff690d,0,8,1.7);e.add(u,d);let f=new ht,p=new x8(0,0,1),m=new x8,g=new x8,_=new x8,v=new x8;function y(e,t,n,r,i,o,s){let c=l.count;c>=170||(m.subVectors(t,e),f.position.lerpVectors(e,t,.5),f.scale.set(n,n,m.length()*.61),f.quaternion.setFromUnitVectors(p,m.normalize()),f.updateMatrix(),l.setMatrixAt(c,f.matrix),a.setXYZW(c,s,i,r,o),l.count++)}let b=new Map;return{event:function(e,n){if(e===`shot`&&n.kind===`flame`){let e=b.get(n.owner),t=e&&e.t<.15;b.set(n.owner,{e:n,t:0,range:t?Math.min(15,e.range+1.6):15,age:t?e.age:0})}let r=n.owner||n.source,i=b.get(r);if((e===`hit`||e===`impact`||e===`block`)&&n.kind===`flame`&&i){let e=n.impact||n.p;e&&(i.range=Math.min(i.range,t.pos(r,1).distanceTo(e)-1.92))}},render:function(e,i){l.count=0;let o=c.uniforms.clock.value+=e;u.intensity=d.intensity=0;for(let[n,r]of b){if(n.dead||!i[n.id].visible){b.delete(n);continue}let{e:a}=r;r.t+=e,r.age+=e;let s=Math.max(.5,Math.min(r.range,r.age*74)),c=t.track.at(a.owner.s),l=z.clamp(1-(r.t-.09)*6,0,1),u=t.muzzle(a.owner,a.side);for(let e of[-1,1]){let n=t.muzzle(a.owner,e),r=t=>n.clone().lerp(u,Math.min(1,t*1.35)).addScaledVector(a.d,s*t).addScaledVector(c.u,t*(.76+.32*Math.sin(10*t-o*13+e))).addScaledVector(c.r,.29*t*Math.sin(t*14-o*11+e));for(let t=0;t<14;t++){let n=t/14;y(r(n),r(n+.123),(.194+n*.97)*l,0,.395-n*.385,l*(1-n*.42),t+e*.71)}}d.position.copy(u).addScaledVector(a.d,s*.46),d.intensity=31*l,l<=0&&b.delete(n)}for(let n of t.cars){let a=i[n.id];if(!a.visible||n.dead)continue;let s=t.track.at(n.s),c=_f[n.kit];if(n.thrust>.06){let e=n.thrust,r=n.id&&Math.abs(t.gap(t.player,n))>36,i=a.userData.nozzle;i&&a.userData.shell.updateWorldMatrix(!0,!1);let l=(.95+.53*e+.11*Math.sin(o*41+n.id))*e,d=Math.min(.36,Math.max(-.36,n.side*.016));for(let t of[-1,1]){let[f,p]=c.exhaust,m=i?f:f*c.breadth,h=i||2.405,b=g.set(m*t,p,h),x=_.set(m*t-d*l,p+.073*l,h+l*(1+t*.058*Math.sin(o*27)));i?(b.applyMatrix4(a.userData.shell.matrixWorld),x.applyMatrix4(a.userData.shell.matrixWorld)):(b.applyQuaternion(a.quaternion).add(a.position),x.applyQuaternion(a.quaternion).add(a.position)),y(b,x,.164,1,r?.67:.449,.94*e,o+t),r||y(b,v.lerpVectors(b,x,.64),.105,1,.91,Math.min(1,1.65*e),t),n.id||(t<0?u.position.copy(b):u.position.lerp(b,.5).addScaledVector(s.f,-.47),u.intensity=(9+1.6*Math.sin(o*33))*e)}}let l=1-n.hp/n.maxHP;if(r(n,s,l,e),n.burn||n.ignite||l>.63){let e=n.ignite?1:n.burn?.61+.44*l:.29;for(let r=0;r<5;r++){let i=r%2?1:-1,a=t.pos(n,n.height*.713).addScaledVector(s.f,n.ignite?-1.52:1.38).addScaledVector(s.r,i*(.27+r%3*.14));y(a,a.clone().addScaledVector(s.u,(.97+.41*Math.sin(18*o+r))*e).addScaledVector(s.f,-e*(.47+n.v*.019)),(.24+r%3*.058)*e,0,.18,.89,r),r!==0||n.id&&d.intensity!==0||(d.position.copy(a).addScaledVector(s.u,.46),d.intensity=e*(15+Math.random()*17))}}}for(let r of t.bullets)if(r.rocket||r.kind===`shell`){let t=r.p.clone().addScaledVector(r.d,-.55);y(t,t.clone().addScaledVector(r.d,-2.31),.213,0,.66,1,o);for(let i=0;i<3;i++)n.puff(t.clone().addScaledVector(r.d,-r.speed*e*i/3),new x8(0,.81,0),.68,.61,0xc8bca9,.64)}if(l.count)for(let e of[l.instanceMatrix,a])e.clearUpdateRanges(),e.addUpdateRange(0,l.count*e.itemSize),e.needsUpdate=!0}}}var w8=L,T8=Math.random,E8=new w8(0,0,1),ex=new w8,tx=new R,nx=new ht,rx=class{constructor(e,t,n){this.mark=b8(e,t.track),this.jet=C8(e,t,n),this.wake=n,this.pulses=[],this.blasts=[],this.track=t.track,this.race=t,this.chips=[],this.pool=(t,n,r)=>{let i=new te(t,n,r);return i.instanceMatrix.setUsage(o),i.setColorAt(0,tx),i.instanceColor.setUsage(o),i.frustumCulled=!1,i.userData.launchDraw=!0,i.count=0,e.add(i),i},this.aura=this.pool(new xe(1,12,8),new s({blending:2,transparent:!0,depthWrite:!1,vertexShader:`
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          vec4 center=modelViewMatrix*instanceMatrix[3];
          mat3 basis=mat3(modelViewMatrix*instanceMatrix);
          vec3 axes=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          eye=(-center.xyz*basis)/max(vec3(.00001),axes);
          surface=position;
          rgb=instanceColor;
          gl_Position=projectionMatrix*(center+vec4(basis*position,0.));
        }`,fragmentShader:`
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          float a=max(0.,dot(normalize(surface),normalize(eye-surface)));
          gl_FragColor=vec4(rgb,.46*pow(a,4.)+.39*pow(a,18.));
        }`}),156),this.bright=this.pool(new ue(1),new fe({blending:2,transparent:!0,depthWrite:!1}),1200),this.beams=this.pool(new oe(1,1,1,10).rotateX(Math.PI/2),this.bright.material,64),this.ring=this.pool(new p(1,.025,5,48),new fe({transparent:!0,depthWrite:!1,blending:2}),12),this.missiles=this.pool(new oe(.095,.158,1,14).rotateX(Math.PI/2),new Ee({metalness:.8,roughness:.31}),32),this.shard=this.pool(new ye(1,1,1),new Ee({metalness:.72,roughness:.39}),400),this.fires=y8(this.pool),this.flare=new P(0xff8b29,0,9,1.75),e.add(this.flare)}chip(e,t,n,r,i,a){this.chips.length<680&&this.chips.push({p:e.clone(),v:t,s:n,type:r,life:i,t:0,k:T8(),tint:a})}flame(e,t,n,r){this.fires.emit({p:e,dir:new w8(0,1.23,0),size:t,age:0,duration:.21,flow:n.clone().multiplyScalar(r*.84)})}event(e,t){if(this.jet.event(e,t),(e!==`hit`||t.kind!==`rocket`&&t.kind!==`shell`&&t.kind!==`blast`)&&(e!==`hit`||t.kind!==`burn`&&t.kind!==`flame`)&&(e!==`shot`||t.kind!==`flame`)){if(e===`shot`){this.pulses.push({e:t,t:0});let{p:e,d:n,owner:r,s:i}=t,a=this.track.at(i);if(this.flare.intensity=r.id?12:31,this.flare.position.copy(e).addScaledVector(n,.3),[`gun`,`scatter`,`twin`].includes(t.kind)){let n=e.clone().addScaledVector(a.f,-.51);this.chip(n,a.f.clone().multiplyScalar(r.v*.86).addScaledVector(a.r,3.4*t.side).addScaledVector(a.u,2.6),i,`brass`,.92)}for(let a=0;a<(t.kind===`gun`?5:0);a++){let t=n.clone().multiplyScalar(r.v+12+T8()*10).add(new w8(T8()*6-3,T8()*6-3,T8()*6-3));this.chip(e,t,i,`flash`,.054+T8()*.048)}}else if(e===`wreck`||e===`impact`||e===`hit`){let n=e===`wreck`,r=n||t.rocket||t.kind===`shell`,i=t.c?.s??t.s,a=this.track.at(i),o=t.impact||t.p||this.race.pos(t.c,n?.88:.57),s=W((t.amount||0)/31,.17,1);if(!n&&!t.impact&&t.c){let e=(t.part===`left`?-1:+(t.part===`right`))*t.c.halfWidth,n=(t.part===`rear`?-1:+(t.part===`front`))*(t.c.halfLength??2.325),r=Math.cos(t.c.yaw),i=Math.sin(t.c.yaw);o.addScaledVector(a.r,e*r+n*i).addScaledVector(a.f,n*r-e*i)}if(e===`hit`&&t.kind===`contact`){if(t.source&&t.source.id<t.c.id&&!t.c.dead)return;let e=t.part===`left`||t.part===`right`,n=e?a.f:a.r,r=(t.c.v+(t.source?.v||0))*.36;for(let t=0;t<7+s*28;t++){let c=a.f.clone().multiplyScalar(r).addScaledVector(n,(e?-T8():T8()-.5)*(14+21*s)).addScaledVector(a.u,T8()*(2+7*s)).addScaledVector(a.r,T8()*4-2);this.chip(o,c,i,t%7==0?`steel`:`spark`,.12+T8()*(.19+.32*s))}this.wake.puff(o.clone(),a.f.clone().multiplyScalar(r*.55),.58+s,.32,this.track.id===2?0xb1c0c7:0x9f9185,.31),this.chip(o,a.f.clone().multiplyScalar(r),i,`hit`,.053+.07*s,0xffad50);return}if(r){let e=t.c?.spec?.style===`tank`,r=[`pulse`,`rail`,`laser`].includes(t.kind),s=t.kind===`shell`,c=(e?3.64:n?2.84:t.secondary?1.43:s?1.76:2.08)*(.92+.16*T8()),l=T8()*Math.PI*2,u=e?1.48:n?1.02:s?.49:t.secondary?.56:.78,d=r?new R(.37,1.45,4):new R(4,1.52,.32);this.blasts.push({p:o.clone(),t:0,size:c,u:a.u,color:d}),this.mark(o,i,c*1.16);for(let e=0;e<(n?23:13);e++){let t=l+e*2.4,n=a.r.clone().multiplyScalar(Math.cos(t)).addScaledVector(a.f,Math.sin(t)),r=this.track.point(i,o.clone().sub(a.p).dot(a.r),.092);this.wake.puff(r.addScaledVector(n,.62),n.multiplyScalar(8+T8()*9).addScaledVector(a.u,.39+T8()),1.16+T8()*1.29,.37,this.track.id===3?0xc0d4e3:this.track.id===2?9940415:a.dirt?0xae7952:6971993,.49+T8()*.35)}for(let e=0;e<(n?12:6);e++){let e=a.u.clone().multiplyScalar(5+11*T8()).addScaledVector(a.r,T8()*21-10.5).addScaledVector(a.f,T8()*22-11+(t.c?.v||0)*.64);this.chip(o,e,i,`ember`,.75+T8()*.73)}for(let e=0;e<13;e++){let t=a.r.clone().multiplyScalar(T8()*21-10).addScaledVector(a.f,T8()*19-9).addScaledVector(a.u,1+T8()*6);this.wake.puff(o.clone(),t,1.32+T8()*2.33,.48,e%3?3681319:0x9d6948,.74+T8()*1.32)}let f=e?12:n?9:t.secondary?4:6;for(let n=0;n<f;n++){let i=l+n*2.4,d=n===0?.04:.39+T8()*.64,f=a.r.clone().multiplyScalar(Math.cos(i)*d).addScaledVector(a.f,Math.sin(i)*d).addScaledVector(a.u,e?.6+T8()*1.27:s?.09+T8()*.31:T8()*.97);t.d&&f.addScaledVector(t.d,.32),this.fires.emit({p:o.clone(),dir:f,drift:a.f.clone().multiplyScalar((t.c?.v||0)*.47),size:c*(n===0?.93:.42+T8()*.49),age:-n*(e?.036:.017),duration:u*(.82+.39*T8()),rise:e?1.4:s?.68:1,arc:r&&n<4?1:0})}}if(!r&&t.impact){let e=t.impact.clone().sub(a.p).dot(a.u)>t.c.height*.62;if(e||t.amount>=19)for(let n=0;n<14;n++){let n=a.f.clone().multiplyScalar(t.c.v*.65-T8()*8).addScaledVector(a.r,T8()*13-6.5).addScaledVector(a.u,T8()*6);this.chip(o,n,i,e?`glass`:`steel`,.41+.53*T8())}let n=o.clone().sub(this.race.pos(t.c,t.c.height*.46)).normalize(),r=a.f.clone().multiplyScalar((t.c.v||0)*.72).addScaledVector(n,4.6*s).addScaledVector(a.u,2);this.wake.puff(o.clone(),r,.89,.63,8550508,.42),this.chip(o,r.clone(),i,`hit`,t.amount>15?.178:.111,{laser:6208255,rail:0xbc4cff,pulse:2228189}[t.kind]||0xff8624);for(let e=0;e<6;e++)this.chip(o,r.clone().addScaledVector(a.r,T8()*31-15).addScaledVector(a.u,T8()*13).addScaledVector(a.f,-T8()*17).addScaledVector(n,7+12*s),i,`spark`,.18+T8()*.18,{laser:7332863,rail:0xc690ff,pulse:4915151}[t.kind])}for(let e=0;e<(n?140:r?59:t.amount>12?44:14);e++){let r=a.f.clone().multiplyScalar((t.c?.v||0)*.57-T8()*22).add(new w8(T8()*20-10,T8()*(n?15:8),T8()*20-10));this.chip(o,r,i,e%4?`spark`:`steel`,T8()*.55+(n?.72:.25))}}}}render(e,t,n){this.jet.render(e,t),this.flare.intensity*=Math.exp(-e*33);let r=this.bright,i=this.shard;this.beams.count=this.aura.count=this.ring.count=this.missiles.count=r.count=i.count=0;function a(e,t,n,r,i,a,o){e.count>=e.instanceMatrix.count||(nx.position.copy(t),n.isEuler?nx.rotation.copy(n):nx.quaternion.setFromUnitVectors(E8,ex.copy(n).normalize()),nx.scale.set(r,i,a),nx.updateMatrix(),e.setMatrixAt(e.count,nx.matrix),e.setColorAt(e.count++,tx.set(o)))}this.blasts=this.blasts.filter(t=>{let n=(t.t+=e)/.42;if(n>=1)return!1;let r=t.size*(.4+Math.sqrt(n)*2.23);return a(this.ring,t.p,t.u,r,r,1,new R(.36,.17,.051).multiplyScalar((1-n)**4)),n<.32&&a(this.aura,t.p,t.u,r*1.35,r*1.35,r*1.13,t.color.clone().multiplyScalar(1-n/.32)),!0}),this.pulses=this.pulses.filter(t=>{let n=t.e,i=n.rocket||n.kind===`shell`||n.kind===`scatter`,o=(t.t+=e)/(i?.161:n.kind===`gun`?.088:.121);if(o>=1)return!1;let s=n.special?this.race.socket(n.owner,n.socket):this.race.muzzle(n.owner,n.side),c=this.track.at(n.owner.s),l=[`laser`,`rail`,`pulse`].includes(n.kind),u=n.kind===`rail`?new R(1.1,.18,3.2):n.kind===`pulse`?new R(.07,2,1.37):l?new R(.21,1.51,4):new R(4,1.36,.149),d=(i?.56:l?.44:.33)*Math.sqrt(1-o)*(n.owner.id?.74:1);a(this.aura,s.clone().addScaledVector(n.d,d*2.1),n.d,d*2.48,d*2.48,d*4.6,u.clone().multiplyScalar(.72)),(i||l)&&a(this.ring,s.clone().addScaledVector(n.d,o*3.45),n.d,.25+o*.93,.25+o*.93,1,u.clone().multiplyScalar(1-o));for(let e=0;e<6;e++){let t=n.d.clone().multiplyScalar(.72).addScaledVector(c.r,.74*Math.cos(e*1.047)).addScaledVector(c.u,.74*Math.sin(e*1.047));a(r,s.clone().addScaledVector(t,d*1.54),t,d*.37,d*.37,d*2.36,u)}return a(r,s.clone().addScaledVector(n.d,d*2),n.d,d,d,d*3.94,u),this.flare.color.copy(u),this.flare.position.copy(s).addScaledVector(c.u,.22),this.flare.intensity=(i?38:16)*(1-o),!0});for(let e of this.race.trails){let t=e.kind===`laser`||e.kind===`rail`,n=t?e.socket===void 0?this.race.muzzle(e.owner,e.side):this.race.socket(e.owner,e.socket):e.from,i=e.to.clone().sub(n),o=i.length();if(o<.001||t&&i.dot(e.to.clone().sub(e.from))<=0)continue;let s=t||e.kind===`pulse`,c=(t?.168:e.kind===`scatter`?.048:e.kind===`twin`?.108:.081)*Math.sqrt(1-e.age/e.life)*(e.player?1:.72);if(t){let t=e.kind===`rail`?new R(1.07,.034,2.08):e.socket===void 0?new R(.009,.376,1.37):new R(.02,1.6,1.38),r=n.clone().lerp(e.to,.5);a(this.aura,r,i,c*4.9,c*4.9,o*.5,t.clone().multiplyScalar(.95)),a(this.beams,r,i,c,c,o,t),a(this.beams,r,i,c*.41,c*.41,o,0xeeffff);for(let r=1;r<=4;r++)a(this.ring,n.clone().lerp(e.to,e.age/e.life*.61+r*.073),i,c*(2+r*.51),c*(2+r*.51),1.21,t)}else a(r,e.from.clone().lerp(e.to,.5),i,c,c,o*.57,s?e.kind===`rail`?0xa648ff:3735505:e.age<.02?0xffdb68:0xff7926)}for(let e of this.race.bullets){if(e.kind===`flame`)continue;let t=e.kind===`scatter`?.175:e.kind===`pulse`?.89:e.rocket||e.kind===`shell`?.54:.345;if(a(this.aura,e.p,e.d,t,t,t*3.6,e.kind===`pulse`?4325335:0xff7b1a),e.rocket||e.kind===`shell`){a(this.missiles,e.p,e.d,1,1,.99,4740449),a(this.missiles,e.p.clone().addScaledVector(e.d,.509),e.d,.61,.61,.21,0xff641c);let t=e.p.clone().addScaledVector(e.d,-.368);a(i,t,e.d,.059,.613,.338,3487290),a(i,t,e.d,.607,.059,.338,3487290)}else if(e.kind===`pulse`){let t=e.pulseIndex===2,n=t?.64:.51;a(this.ring,e.p,e.d,n,n,1.4,7798748),a(r,e.p,e.d,.29,.29,t?.85:.61,t?0xddfff9:7667693)}else a(r,e.p,e.d,.054,.054,1.9,0xffd65c),a(r,e.p,e.d,.025,.025,2.1,0xfffeeb)}for(let t of this.chips){t.t+=e,t.v.y-=e*19,t.p.addScaledVector(t.v,e);let n=this.track.at(t.s);t.s+=e*t.v.dot(n.f);let o=t.p.clone().sub(n.p).dot(n.u);o<.04&&t.v.dot(n.u)<0&&(t.v.addScaledVector(n.u,-t.v.dot(n.u)*1.42).multiplyScalar(.73),t.p.addScaledVector(n.u,.04-o));let s=W(t.t/t.life);if(t.type===`ember`){s<.68&&T8()<e*28&&this.wake.puff(t.p.clone(),new w8(0,1.5,0),.27+.54*s,.55,2564899,.84);let n=.073*(1-s*.73);a(i,t.p,new w(t.t*14,t.k*7,t.t*5),.096,.058,.196,2564900),s<.68&&a(r,t.p,t.v,n,n,.29*(1-s),new R(4,1.13,.098).multiplyScalar(1-s))}else if(t.type===`glass`)a(i,t.p,new w(t.t*29,t.t*18,t.k*8),.024+t.k*.056,.004,.08,t.k>.5?0xa7bdc2:4681849);else if(t.type===`pickup`)a(r,t.p,t.v,.054*(1-s),.054*(1-s),.45*(1-s),t.tint);else if(t.type===`hit`){let e=(t.life>.12?.73:.42)*(1-s);a(this.aura,t.p,t.v,e*2.61,e*2.61,e*2.61,t.tint),a(r,t.p,t.v,e,e,e*1.7,new R(3,1.4,.39))}else if(t.type===`flash`){let e=(1-s)*.137;a(r,t.p,t.v,e,e,.5*(1-s),s<.55?0xfff6bf:0xff8c20)}else if(t.type===`spark`)a(r,t.p,t.v,.028*(1-s),.028*(1-s),Math.min(.72,t.v.length()*.025),t.tint||(s<.23?new R(4.1,2.15,.71):s<.61?0xff8016:0xd73705));else{let e=t.type===`brass`?.035:.085;a(i,t.p,new w(t.t*18,t.t*24,t.k*6),e,.017,e*1.65,t.type===`brass`?0xc68c36:3815476)}}this.chips=this.chips.filter(e=>e.t<e.life);for(let e of[r,i,this.aura,this.beams,this.ring,this.missiles])if(e.count)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0;this.fires.draw(e,n)}};function ix(e){let n=Array.from({length:2},()=>new t(1,1,{type:gt,depthBuffer:!1,minFilter:ge,magFilter:ge})),r={light:{value:e},prior:{value:null},elapsed:{value:0}},i=new s({uniforms:r,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    uniform sampler2D light,prior;
    uniform float elapsed;
    void main(){
      float lod=max(0.,log2(float(textureSize(light,0).y))-3.3);
      // Average the approach to the next bend. Clamp each zone relative
      // to the surrounding frame before weighting the centre of the road.
      float wide=textureLod(light,vec2(.5),16.).a;
      float lane=0.;
      for(int j=-1;j<=1;j++)for(int i=-2;i<=2;i++){
        vec2 p=vec2(.5,.51)+vec2(float(i)*.119,float(j)*.113);
        float w=(3.-abs(float(i)))*(2.-abs(float(j)));
        float l=textureLod(light,p,lod).a;
        lane+=w*clamp(l,wide-.24,wide+.18);
      }
      float target=clamp((.394-mix(wide,lane/36.,.54))*2.76,-.51,.92);
      vec2 ev=vec2(target);
      if(elapsed>0.){
        vec2 old=texelFetch(prior,ivec2(0),0).rg;
        float slow=mix(old.g,target,1.-exp(-elapsed*.45));
        // Entering full sun is faster than adjusting to darkness.
        float fast=mix(old.r,target,1.-exp(-elapsed*(target<old.r?6.8:2.45)));
        ev=vec2(clamp(fast,slow-.48,slow+.39),slow);
      }
      gl_FragColor=vec4(ev,wide,1.);
    }`}),a=new u;a.add(new B(new dt(2,2),i));let o=0;return(e,t,i)=>{r.prior.value=n[1-o].texture,r.elapsed.value=i>0&&i<.2?i:0;let s=n[o];return e.setRenderTarget(s),e.render(a,t),o=1-o,s.texture}}var ax=`
 float rangeWeight(float x){return 1./(1.+x*x*78.);}
 float sceneGain(vec2 uv,vec3 color,float level){
   float l=dot(max(color,vec3(0.)),vec3(.2126,.7152,.0722));
   float stop=log2(1.+64.*min(l,1.5))/7.;
   float fine=textureLod(brightMap,uv,max(0.,level-2.45)).a;
   vec2 r=vec2(.016,.029);
   vec4 taps=vec4(textureLod(brightMap,uv+r,level).a,
                  textureLod(brightMap,uv-r,level).a,
                  textureLod(brightMap,uv+vec2(-r.x,r.y),level).a,
                  textureLod(brightMap,uv+vec2(r.x,-r.y),level).a);
   vec4 delta=taps-fine;
   vec4 weight=1./(1.+delta*delta*78.);
   float base=(dot(weight,taps)+fine*.58)/(.58+dot(weight,vec4(1.)));
   float region=mix(base,dot(taps,vec4(.25)),.34);
   float balance=clamp((.405-region)*.92,-.32,.32);
   // Keep the silhouettes of cables, cars and branches free of halos.
   float textureContrast=clamp((fine-region)*2.04+(stop-fine)*1.23,-.34,.33);
   float matchLight=rangeWeight(stop-fine);
   return exp2((balance+textureContrast*matchLight)*smoothstep(.009,.062,l)
             *(1.-smoothstep(1.25,3.,l)));
 }
`,ox=`
  uniform vec2 sliceAxis;
  vec3 depthVector(vec2 pixels,vec3 p){
    vec2 offset=pixels*texel;
    float d=textureLod(depthMap,v+offset,0.).r;
    float z=1./(invProjection[2].w*(2.*d-1.)+invProjection[3].w);
    vec2 xy=(p.xy/(-p.z)+2.*offset*vec2(invProjection[0].x,invProjection[1].y))*z;
    return vec3(xy,-z)-p;
  }
  // Use the more continuous side of a depth edge for the receiver plane.
  vec3 surfaceAxis(vec2 dir,vec3 p){
    vec3 a=depthVector(dir,p),b=-depthVector(-dir,p);
    return abs(a.z)<abs(b.z)?a:b;
  }
  float horizon(vec3 p,vec3 eye,vec2 axis,float ground,float limit,float px){
    float h=ground;
    for(int i=0;i<3;i++){
      float f=float(i)*.38+.16;
      vec3 d=depthVector(round(axis*(1.26+px*f*f)),p);
      float d2=max(.0000001,dot(d,d));
      float along=dot(d,eye);
      float front=max(0.,along);
      float attenuation=1.-smoothstep(.09,1.,(d2+.73*front*front)*limit);
      float angle=along*inversesqrt(d2);
      h=max(h,mix(ground,angle,attenuation));
    }
    return clamp(h,-1.,1.);
  }
  // Integral of sin(theta)*cos(theta-normalAngle) from the visible
  // horizon up to the receiver plane. s and c describe the projected normal.
  // acos(-s)-acos(h) = asin(s)+asin(h). Opposing horizons share
  // the receiver's tilt with opposite signs.
  float blockedArc(float h,float s,float c,float tilt){
    float arc=tilt+asin(h);
    return max(0.,.5*(c*h*h+s*(arc+h*sqrt(max(0.,1.-h*h)))));
  }
  vec3 occlusion(vec3 p,vec3 color){
    float z=-p.z;
    float emission=max(color.r,max(color.g,color.b));
    if(z>=155.||emission>=1.75)return vec3(1.);
    vec3 eye=normalize(-p);
    vec3 n=cross(surfaceAxis(vec2(1.,0.),p),surfaceAxis(vec2(0.,1.),p));
    n*=inversesqrt(max(1e-20,dot(n,n)));
    float radius=min(4.8,.53+z*.054);
    float px=clamp(radius/(2.*z*invProjection[1].y*texel.y),4.,58.);
    vec2 axis=sliceAxis;
    float limit=1./(radius*radius);
    float blocked=0.;
    for(int i=0;i<2;i++){
      vec3 line=vec3(axis,0.);
      vec3 tangent=normalize(line-eye*dot(eye,line));
      vec2 projected=vec2(dot(n,tangent),max(.001,dot(n,eye)));
      float weight=length(projected);
      float s=clamp(projected.x/weight,-1.,1.);
      float c=projected.y/weight;
      float tilt=asin(s);
      float a=horizon(p,eye,axis,-s,limit,px);
      float b=horizon(p,eye,-axis,s,limit,px);
      blocked+=weight*(blockedArc(a,s,c,tilt)+blockedArc(b,-s,c,-tilt));
      axis=vec2(-axis.y,axis.x);
    }
    float obscured=clamp((blocked-.038)*.44,0.,.66)*(1.-smoothstep(91.,155.,z));
    // Bright sources are self-lit. Preserve some colour bounce on saturated trim.
    obscured*=1.-smoothstep(.52,1.75,emission);
    return vec3(1.)-obscured*(vec3(1.,.97,.91)-.34*min(color,vec3(.85)));
  }
`,sx=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]];function cx(e){let n=Array.from({length:2},()=>new t(1,1,{type:gt,depthBuffer:!1,minFilter:O,magFilter:O})),r=new nt,i=new nt,a=new nt,o=new nt,c=new nt,l=new L,d=new L,f=new u,p={currentFrame:{value:e.texture},previousFrame:{value:null},depthMap:{value:e.depthTexture},sliceAxis:{value:new re},texel:{value:new re},invProjection:{value:new nt},previousClip:{value:new nt},carSpace:{value:new nt},previousCar:{value:new nt},validHistory:{value:!1}},m=new s({uniforms:p,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
     varying vec2 v;
     uniform vec2 texel;
     uniform mat4 invProjection,previousClip,carSpace,previousCar;
     uniform bool validHistory;
     uniform sampler2D currentFrame,previousFrame,depthMap;
     ${ox}
     vec3 compress(vec3 c){return c/(1.+dot(c,vec3(.25,.5,.25)));}
     void main(){
       float d=texture2D(depthMap,v).r;
       vec4 view=invProjection*vec4(2.*v-1.,2.*d-1.,1.);
       vec3 p=view.xyz/view.w;
       vec3 raw=max(vec3(0.),texture2D(currentFrame,v).rgb);
       vec3 shade=occlusion(p,raw);
       raw*=shade;
       gl_FragColor=vec4(raw,-p.z);
       if(!validHistory)return;
       vec4 prior=previousClip*vec4(p,1.);
       // Reproject the player's sprung shell, including roll and pitch.
       // Reject the exposed road below the car and the surrounding air.
       vec3 body=(carSpace*vec4(p,1.)).xyz;
       bool car=all(lessThan(abs(body-vec3(0.,1.19,0.)),vec3(1.33,1.14,3.19)));
       if(car) prior=previousCar*vec4(body,1.);
       vec2 old=.5+.5*prior.xy/max(prior.w,.001);
       if(prior.w<.15||any(greaterThan(abs(old-.5),vec2(.4999))))return;
       vec4 history=textureLod(previousFrame,old,0.);
       float gap=abs(history.a-prior.w);
       float motion=length((old-v)/texel);
       float trust=1.-smoothstep(.03+prior.w*.009,.09+prior.w*.039,gap);
       // At stationary silhouettes, changing depth is also the subpixel
       // coverage signal. Do not discard the entire AA history there.
       trust=max(trust,.82*(1.-smoothstep(.09,.69,motion)));
       if(trust<.001)return;
       vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
       vec3 a=compress(shade*textureLod(currentFrame,v+x,0.).rgb);
       vec3 b=compress(shade*textureLod(currentFrame,v-x,0.).rgb);
       vec3 c=compress(shade*textureLod(currentFrame,v+y,0.).rgb);
       vec3 e=compress(shade*textureLod(currentFrame,v-y,0.).rgb);
       vec3 now=compress(raw), past=compress(history.rgb);
       vec3 lo=min(now,min(min(a,b),min(c,e))),hi=max(now,max(max(a,b),max(c,e)));
       // Clip in compressed linear light. Newly exposed surfaces and
       // moving lamps must replace history rather than dragging trails.
       // Allow a sliver of fractional coverage on thin rails, lamp
       // strips and leaf tips. Keep the original tight clip in motion.
       float stable=trust*(1.-smoothstep(.5,3.5,motion));
       vec3 extent=(.5+.046*stable)*(hi-lo)+.0015;
       vec3 mid=.5*(lo+hi);
       vec3 ratio=abs((past-mid)/extent);
       float clip=max(1.,max(max(ratio.r,ratio.g),ratio.b));
       past=mid+(past-mid)/clip;
       float keep=mix(.79+.051*stable,.36,smoothstep(1.,21.,motion));
       keep*=trust*mix(1.,.28,smoothstep(1.5,4.,clip));
       vec3 mixed=mix(now,past,keep);
       gl_FragColor.rgb=max(vec3(0.),mixed/max(.001,1.-dot(mixed,vec3(.25,.5,.25))));
     }`});f.add(new B(new dt(2,2),m));let h=0,g=null;function _(t,s,u,m,_,v){let{width:y,height:b}=e;if(y!==n[0].width||b!==n[0].height){for(let e of n)e.setSize(y,b);p.texel.value.set(1/y,1/b),g=null}l.setFromMatrixPosition(u.matrixWorld);let x=g===s.id&&v>0&&v<.1&&u.matrixWorld.elements[8]*a.elements[8]+u.matrixWorld.elements[9]*a.elements[9]+u.matrixWorld.elements[10]*a.elements[10]>.91&&l.distanceToSquared(d)<81,S=v>0?h%8:0,[C,w]=sx[S],T=Math.PI/16*(S*3%8+.5);p.sliceAxis.value.set(Math.cos(T),Math.sin(T)),o.copy(u.projectionMatrix),c.copy(u.projectionMatrixInverse);try{v>0&&(u.projectionMatrix.elements[8]+=C/(y*8),u.projectionMatrix.elements[9]+=w/(b*8),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()),t.setRenderTarget(e),t.render(s,u),p.validHistory.value=x,p.previousFrame.value=n[1-(h&1)].texture,p.invProjection.value.copy(c),p.previousClip.value.multiplyMatrices(r,u.matrixWorld),p.previousCar.value.multiplyMatrices(r,i);let S=_.userData.shell||_;p.carSpace.value.copy(S.matrixWorld).invert().multiply(u.matrixWorld);let T=n[h&1];return t.setRenderTarget(T),t.render(f,m),r.multiplyMatrices(o,u.matrixWorldInverse),a.copy(u.matrixWorld),d.copy(l),i.copy(S.matrixWorld),g=s.id,h++,T.texture}finally{u.projectionMatrix.copy(o),u.projectionMatrixInverse.copy(c)}}return _.reset=()=>{g=null},_}function lx(){let e=new Float32Array(65536),t=e=>e*e*(3-2*e);for(let n=4;n<=64;n*=2){let r=Float32Array.from({length:n*n},(e,t)=>Math.abs(Math.sin(t*37.137+n*7.1)*47622.39)%1);for(let i=0;i<256;i++)for(let a=0;a<256;a++){let o=a*n/256,s=i*n/256,c=o|0,l=s|0,u=t(o-c),d=t(s-l),f=e=>r[e*n+c]*(1-u)+r[e*n+(c+1)%n]*u;e[i*256+a]+=(f(l)*(1-d)+f((l+1)%n)*d)*(2/n)}}let n=new le(Uint8Array.from(e,e=>e*255),256,256,ve);return n.wrapS=n.wrapT=se,n.magFilter=n.minFilter=O,n.needsUpdate=!0,n}function ux(e,n){let r=new t(1,1,{depthBuffer:!1,type:n?gt:ee,minFilter:me,generateMipmaps:!0}),i=new s({uniforms:{frame:{value:e},texel:{value:new re}},vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;uniform vec2 texel;varying vec2 coord;
    vec4 bright(vec2 offset){
      vec3 c=max(texture2D(frame,coord+offset*texel).rgb,vec3(0.));
      float peak=max(c.r,max(c.g,c.b));
      // Meter the scene in stops. A few hot pixels from a muzzle flash
      // should contribute to glare without closing the entire iris.
      float meter=log2(1.+64.*min(1.5,dot(c,vec3(.2126,.7152,.0722))))/7.;
      return vec4(min(c,vec3(7.))*smoothstep(.66,1.63,peak),meter);
    }
    void main(){
      gl_FragColor=.25*(bright(vec2(-1.,-1.))+bright(vec2(1.,1.))+bright(vec2(1.,-1.))+bright(vec2(-1.,1.)));
    }`}),a=new u;return a.add(new B(new dt(2,2),i)),{texture:r.texture,draw(t,n,o,s,c=e){i.uniforms.frame.value=c,r.setSize(Math.max(1,o>>2),Math.max(1,s>>2)),i.uniforms.texel.value.set(1/o,1/s),t.setRenderTarget(r),t.render(a,n)}}}var dx=`
 uniform bool lean;
 #ifdef ADAPT_EYE
 uniform sampler2D eyeState;
 #endif
 uniform sampler2D brightMap;
 varying vec2 v;
 varying float exposure;
 // Meter a centre-weighted area around the road ahead. Match the footprint
 // at different resolutions without another render pass or CPU readback.
 float exposureScale(){
    float level=log2(float(textureSize(brightMap,0).y)) - 1.8;
    float lane=textureLod(brightMap,vec2(.5,.49),level).a;
    float frame=textureLod(brightMap,vec2(.5),16.).a;
    float meter=mix(lane,frame,.63);
    return exp2(clamp((.388-meter)*2.34,-.29,.76));
 }
 void main(){
    #ifdef ADAPT_EYE
    exposure=lean?1.:exp2(texelFetch(eyeState,ivec2(0),0).r);
    #else
    exposure=lean?1.:exposureScale();
    #endif
    v=uv;
    gl_Position=vec4(position.xy,0.,1.);
 }
`,fx=`
 uniform sampler2D brightMap;
 varying float exposure;
 uniform mat4 lens,invLens,motion;
 uniform float shutter;
 vec3 viewAt(vec2 uv,float depth){
    vec4 p=invLens*vec4(uv*2.-1.,1.,1.);
    return p.xyz*(-depth/p.z);
 }
 vec2 projectView(vec3 view){
    vec4 clip=lens*vec4(view,1.);
    return .5+.5*clip.xy/max(.001,clip.w);
 }
 uniform samplerCube localScene;
 uniform float probeWeight;
 vec3 reflectionAt(vec3 color,vec3 pos,vec3 surface,float film,mat3 toWorld){
   bool ocean=film<0.;
   film=abs(film);
   vec3 eye=normalize(pos);
   float cosine=abs(dot(surface,eye));
   vec3 ray=reflect(eye,surface);
   if(ray.z>-.09||cosine<.041||cosine>.84)return color;
   // Fade reflections leaving the screen into the same environment as the paint.
   vec3 worldRay=toWorld*ray;
   float fresnel=.075+.925*pow(1.-cosine,4.);
   float specular=probeWeight*film*(.105+.58*fresnel)*smoothstep(.015,.12,worldRay.y);
   vec3 fallback=color;
   if(!ocean && probeWeight>0.){
     vec3 local=textureLod(localScene,worldRay,1.35+2.6*(1.-film)).rgb;
     fallback=mix(color,min(local,vec3(2.)),specular);
   }
   #ifdef TABLET
   // Only resolved pools trace the scene. Between them the existing
   // filtered local reflection supplies the rough wet sheen.
   float low=.06;
   float stride=clamp(-pos.z*.071,.4,1.35);
   float travel=stride;
   const int STEPS=7, REFINE=2;
   #else
   // A thin, rough film scatters the reflection beyond a legible image.
   // Fade to the filtered track probe before abandoning the depth trace.
   if(film<.205 && probeWeight>.99)return fallback;
   float low=.08;
   float stride=ocean?clamp(-pos.z*.027,.68,2.9):clamp(-pos.z*.027,.17,1.1);
   float travel=stride;
   const int STEPS=16, REFINE=4;
   #endif
   for(int i=0;i<STEPS;i++){
     vec3 nextPoint=pos+ray*travel;
     vec2 uv=projectView(nextPoint);
     if(any(greaterThan(abs(uv-.5),vec2(.499))))break;
     float diff=-nextPoint.z-distanceAt(uv);
     if(diff>0.){
       float hi=travel;
       for(int j=0;j<REFINE;j++){
         float mid=.5*(low+hi);
         vec3 pt=pos+mid*ray;
         if(-pt.z>distanceAt(projectView(pt)))hi=mid;
         else low=mid;
       }
       vec3 hit=pos+ray*hi;
       uv=projectView(hit);
       float err=abs(hit.z+distanceAt(uv));
       float fade=(1.-smoothstep(.32,1.35,err))*(1.-smoothstep(22.,46.,hi));
       if(ocean){
         float height=(toWorld*(hit-pos)).y;
         fade=(1.-smoothstep(.58,3.8,err))*(1.-smoothstep(71.,135.,hi))*
           smoothstep(.31,1.3,height)*(1.-smoothstep(124.,184.,-pos.z));
       }
       fade*=1.-smoothstep(.425,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
       if(fade<.015)break;
       vec2 blur=stepUV*vec2(.76,2.28)*clamp(hi*.21,.54,2.8)*(1.6-film);
       #ifdef TABLET
       vec3 bounce=.5*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb);
       #else
       fade*=mix(1.,smoothstep(.205,.39,film),probeWeight);
       vec3 bounce=textureLod(screen,uv,0.).rgb*.4+
         .15*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb+
            textureLod(screen,uv+vec2(blur.x,-blur.y),0.).rgb+
            textureLod(screen,uv+vec2(-blur.x,blur.y),0.).rgb);
       #endif
       if(ocean) return mix(fallback,min(bounce,vec3(1.6))*vec3(.73,.91,.96),fade*(.21+.49*fresnel));
       return mix(fallback,min(bounce,vec3(3.)),fade*film*(.27+.69*fresnel));
     }
     low=travel;
     stride*=STEPS==7?1.51:1.23;
     travel+=stride;
   }
   return fallback;
 }
 // Reproject the static world to the last camera pose. The central car
 // travels with the camera and is excluded from the scenery smear.
 vec3 exposeMotion(vec3 col,vec3 pos,float power,float rush){
    if(power<.04 || shutter<=0.)return col;
    vec4 old=motion*vec4(pos,1.);
    vec2 delta=(.5+.5*old.xy/max(.01,old.w)-v)*shutter;
    // Keep details at the vanishing point crisp. Limit exposure in pixels
    // so high-resolution views do not turn kerbs into long streaks.
    float span=length(delta/stepUV);
    float amount=smoothstep(.036,.41,power)*clamp(.27+rush*1.44,0.,.95);
    if(span<1.1||amount<.02||old.w<0.)return col;
    delta*=min(1.,(13.+10.*rush)/span);
    vec3 sum=col;
    float weights=1.;
    // Centre the shutter on the current pose. A tapered interval keeps
    // repeated rail posts from splitting into equally bright copies.
    int taps=span<5.?2:span<10.?4:6;
    for(int i=1;i<=taps;i++){
       float t=(float(i)-.5)/float(taps)-.5;
       vec2 uv=v+delta*t;
       float ratio=distanceAt(uv)/(-pos.z);
       float weight=(1.-2.8*t*t)*smoothstep(.74,.98,ratio);
       // Prevent distant sky or road colours from bleeding into a
       // near silhouette. Occluders still replace their own background.
       weight*=1.-smoothstep(1.09,1.53,ratio);
       sum+=textureLod(screen,uv,0.).rgb*weight;
       weights+=weight;
    }
    return mix(col,sum/weights,amount);
 }
 vec3 grade(vec3 rgb){
    #ifndef TABLET
    
 vec3 raw=max(rgb,vec3(0.));
 float lum=dot(raw,vec3(.2126,.7152,.0722));
 float peak=max(max(raw.r,raw.g),raw.b);
 float saturated=smoothstep(.33,.75,(peak-lum)/max(.001,peak));
 float x=1.63*mix(lum,peak,.21+.43*saturated);
 float toe=.198;
 float slope=1.31;
 float middle=toe+(x-toe)*slope;
 float t=max(0.,middle-.46);
 // Retain separation between black rubber and painted trim. Fade to
 // the midtone slope with a continuous tangent at the toe.
 float foot=clamp(x/toe,0.,1.);
 float mapped=x<toe?x*(1.-(slope-1.)*(1.-foot)):
                      min(middle,.46)+.54*t/(.54+t);
 vec3 film=raw*(mapped*1.63/max(.00001,x));
 float grey=dot(film,vec3(.2126,.7152,.0722));
 vec3 chroma=(film-grey)*(.98-.28*smoothstep(.83,3.65,peak));
 float span=max(max(chroma.r,chroma.g),chroma.b);
 float room=max(.00001,1.-grey);
 float over=max(0.,span-.77*room);
 float safe=.77*room+.23*room*over/(.23*room+over);
 return vec3(grey+.00036)+chroma*min(1.,safe/max(span,.00001));

    #else
    // Luminance-preserving shoulder with gradual highlight desaturation.
    vec3 c=max(vec3(0.),rgb*1.29-.0014);
    float peak=max(max(c.r,c.g),c.b);
    float shoulder=max(0.,peak-.39);
    c*=min(1.,(.39+.61*shoulder/(shoulder+.61))/max(peak,.00001));
    float y=dot(c,vec3(.2126,.7152,.0722));
    // Cross-channel compression keeps blue snow and orange rock neutral
    // in strong sunlight without washing out brake lamps and race paint.
    float sat=1.-min(c.r,min(c.g,c.b))/max(.005,max(c.r,max(c.g,c.b)));
    c=mix(vec3(y),c,1.-.045*smoothstep(.18,.69,sat)-.46*smoothstep(1.2,6.,peak));
    c*=mix(vec3(.965,.998,1.035),vec3(1.022,1.006,.988),smoothstep(.005,.38,y));
    // S-curve with a shallow toe to keep rubber and shaded metal distinct.
    // Restore local contrast in the middle of the shoulder. Separate
    // deep reflected blues from the warmer directly illuminated surfaces.
    float key=smoothstep(.026,.33,y);
    c*=mix(vec3(.81,.83,.86),vec3(1.17,1.15,1.14),key);
    c*=1.-.125*smoothstep(.56,.94,y);
    return pow(max(c,vec3(0.)),vec3(1.067,1.064,1.058))+.0007;
    #endif
 }
`,px=`
 #ifndef TABLET
 ${bm}
 uniform bool hasDeck;
 #endif
 uniform mat4 cameraWorld;
 uniform vec3 towardSun,airTint;
 uniform float hazeStrength,time;
 uniform sampler2D clouds;
 uniform float coverStrength;
 uniform sampler2D terrainHeight;
 uniform highp sampler2DShadow terrainShadow;
 uniform mat4 terrainLight;
 uniform float terrainStrength;
 uniform bool volumeLight;
 vec3 terrainVisibility(vec3 surface,float dist){
    vec2 uv=(surface.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
    float envelope=1.-smoothstep(.45,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
    float nearHill=textureLod(terrainHeight,uv,2.).r*191.25-48.;
    float ridge=textureLod(terrainHeight,uv,4.4).r*191.25-48.;
    float canopy=smoothstep(.35,8.,nearHill-surface.y);
    float valley=smoothstep(.6,13.,ridge-surface.y);
    float occlusion=(.29*canopy+.26*valley)*envelope;
    // A lateral sample separates the skyline-facing slopes from sheltered
    // cuts. Warm rock light bounces into the base of the cut.
    vec2 toward=vec2(towardSun.x,-towardSun.z);
    float shoulder=textureLod(terrainHeight,uv+toward*.012,3.5).r*191.25-48.;
    float pocket=smoothstep(.8,12.,shoulder-surface.y-10.*towardSun.y)*envelope;
    // Crossfade outside the moving 64m shadow frustum. Use hardware
    // depth comparisons on the static map, with a metre-scale bias.
    vec3 light=(terrainLight*vec4(surface,1.)).xyz*.5+.5;
    float reach=smoothstep(23.,50.,dist);
    float shade=0.;
    if(reach>0. && max(abs(light.x-.5),abs(light.y-.5))<.498){
      light.z-=.00061;
      vec2 delta=vec2(.00022,.00044);
      float sun=.25*(texture(terrainShadow,light+vec3(delta,0.))+
                     texture(terrainShadow,light-vec3(delta,0.))+
                     texture(terrainShadow,light+vec3(delta.x,-delta.y,0.))+
                     texture(terrainShadow,light+vec3(-delta.x,delta.y,0.)));
      shade=reach*(1.-sun);
    }
    vec3 direct=mix(vec3(1.09,1.056,1.018),vec3(.39,.51,.665),shade);
    vec3 sky=mix(vec3(1.04,1.015,.995),vec3(.72,.82,.94),pocket);
    vec3 bounce=vec3(.167,.103,.061)*pocket*valley;
    return (sky*direct+bounce)*(1.-occlusion*vec3(1.,.93,.83));
 }
 vec3 aerial(vec3 col,vec3 pos){
    float distanceToCamera=length(pos);
    if(distanceToCamera>840.)return col;
    vec3 dir=mat3(cameraWorld)*normalize(pos);
    vec3 surface=cameraWorld[3].xyz+dir*distanceToCamera;
    if(!volumeLight && terrainStrength>0. && distanceToCamera<355.){
      float factor=terrainStrength*(1.-smoothstep(140.,355.,distanceToCamera));
      factor*=1.-smoothstep(.76,1.64,max(col.r,max(col.g,col.b)));
      col*=mix(vec3(1.),terrainVisibility(surface,distanceToCamera),factor);
    }
    // Intersect the sunlight ray with a moving cloud deck. Adjacent hills,
    // bodywork and road share one shadow even as the camera turns.
    float opening;
    #ifndef TABLET
    if(hasDeck)opening=.19+.81*sunOpening(surface,towardSun,time);
    else
    #endif
    {
    vec2 q=surface.xz+(94.-surface.y)*towardSun.xz/max(.14,towardSun.y);
    q=(q+time*vec2(1.36,.56))*.0037;
    float density=.75*textureLod(clouds,q,0.).r+.25*textureLod(clouds,q*3.65,0.).r;

    opening=1.-smoothstep(.408,.61,density);
    }
    float strength=(1.-smoothstep(125.,430.,distanceToCamera))*coverStrength;
    strength*=1.-smoothstep(.65,1.4,max(col.r,max(col.g,col.b)));
    vec3 direct=mix(vec3(.396,.516,.686),vec3(1.38,1.29,1.175),opening);
    col*=mix(vec3(1.),direct,strength);
    if(distanceToCamera<18.)return col;
    vec3 posWorld=cameraWorld[3].xyz+dir*min(distanceToCamera,205.)*.72;
    float low=exp(-max(.0,dir.y*min(distanceToCamera,164.)+1.)*.059);
    vec2 drift=posWorld.xz*vec2(.047,.073)+vec2(time*.047,time*.036);
    float mist=.41+1.11*textureLod(clouds,drift*.074,0.).r;
    float facing=max(.0,dot(towardSun,dir));
    float shafts=pow(facing,11.);
    // Thin, shaded air stays clear. The forward lobe scatters sunlight
    // through openings over the valley, leaving ridges in distinct layers.
    float path=1.-exp(-(distanceToCamera-18.)*.009);
    float weight=low*mist*hazeStrength*path*(.46+.51*opening);
    // Cool distant ridges recede even where a valley opens below them.
    float skyline=smoothstep(56.,295.,distanceToCamera)*(1.-smoothstep(430.,765.,distanceToCamera));
    float veil=skyline*hazeStrength*(.21+.46*mist);
    vec3 skyAir=airTint*vec3(.59,.83,1.17);
    col=mix(col,skyAir,veil*(1.-shafts));
    vec3 light=mix(skyAir,vec3(.98,.73,.47),shafts*.89);
    col=mix(col,light,weight*(1.-smoothstep(390.,720.,distanceToCamera)));
    // Less air above the road on exposed ridges. In a low cutting
    // only illuminated pockets of mist scatter the warm key light.
    float forward=shafts*weight*(.32+2.21*opening);
    float rim=pow(facing,37.)*min(.34,weight*2.35);
    return col+light*forward+vec3(1.,.786,.57)*rim;
 }
`;function mx(e,n=!1){let r=new t(1,1,{depthBuffer:!1}),i=new s({uniforms:{depth:{value:e},atlas:{value:null},heightField:{value:null},clouds:{value:null},valleyLayer:{value:null},time:{value:0},hasField:{value:!1},worldToLight:{value:null},inverseLens:{value:null},cameraWorld:{value:null}},vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
   varying vec2 coord;
   uniform sampler2D depth;
   uniform highp sampler2DShadow atlas;
   uniform sampler2D clouds,heightField;
   uniform vec3 valleyLayer;
   uniform float time;
   uniform bool hasField;
   const int steps=${n?10:18};
   uniform mat4 worldToLight,inverseLens,cameraWorld;
   void main(){
     float d=texture2D(depth,coord).r;
     vec4 point=inverseLens*vec4(coord*2.-1.,d*2.-1.,1.);
     vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);
     float distanceToEye=length(ray);
     float dist=min(43.,distanceToEye);
     vec3 start=(worldToLight*cameraWorld[3]).xyz;
     vec3 stepLight=mat3(worldToLight)*normalize(ray)*(dist/float(steps));
     float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     float flux=0.;
     for(int i=0;i<steps;i++){
       vec3 p=start+stepLight*(phase+float(i));
       float margin=max(abs(p.x-.5),abs(p.y-.5));
       flux+=textureLod(atlas,p,0.)*(1.-smoothstep(.416,.498,margin));
     }
     // Store the valley layer in the spare channel. The march, wind
     // and height lookup share a single downsampled depth reconstruction.
     float density=0.;
     if(hasField && distanceToEye>18. && distanceToEye<520.){
       vec3 p=cameraWorld[3].xyz+normalize(ray)*min(87.,distanceToEye*.62);
       vec2 q=(p.xz+vec2(time*valleyLayer.x,.32*time))*.0062;
       float bank=textureLod(clouds,q,0.).r;
       vec2 uv=(p.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
       float h=textureLod(heightField,uv,2.6).r*191.25-48.;
       float dy=p.y-h;
       density=smoothstep(.36,.71,bank+.13*textureLod(clouds,q*3.71+p.y*.024,0.).r);
       density*=smoothstep(-6.,.9,dy)*(1.-smoothstep(1.,valleyLayer.y+8.*bank,dy));
     }
     gl_FragColor=vec4(flux*dist/(43.*float(steps)),dist/43.,density,1.);
   }`}),a=new u;return a.add(new B(new dt(2,2),i)),{texture:r.texture,draw(e,t,o,s,c,l,u,d){let f=i.uniforms;n?(f.worldToLight.value||(f.worldToLight.value=new nt),f.worldToLight.value.makeScale(.5,.5,.5).setPosition(.5,.5,.5).multiply(u.matrix)):f.worldToLight.value=s.shadow.matrix,f.valleyLayer.value=d.valleyLayer.value,f.time.value=d.time.value,f.clouds.value=d.clouds.value,f.hasField.value=!!u,f.heightField.value=u?.height??null,f.inverseLens.value=o.projectionMatrixInverse,f.cameraWorld.value=o.matrixWorld,f.atlas.value=n?u.shadow:s.shadow.map.depthTexture;let p=n?5:3;r.setSize(Math.max(1,c/p|0),Math.max(1,l/p|0)),e.setRenderTarget(r),e.render(a,t)}}}var hx=[[1.42,8,.136],[.91,16,.17],[.64,12,.203],[2.41,6,.185],[.53,8,.143],[1.65,7,.116]];function gx(e,t,n,r,i=!1){let a=e.getRenderTarget(),o=r.viewport.clone(),s=e.shadowMap.autoUpdate,c=new Set,l=[];try{t.traverseVisible(e=>{if(!e.isMesh||Array.isArray(e.material))return;let t=e.material.id*4+ +!!e.isInstancedMesh+(e.instanceColor?2:0);l.push([e,e.frustumCulled,e.count,e.boundingSphere]);let n=e.name===`grass`||e.name===`loose-gravel`||e.userData.launchDraw;i&&!n||c.has(t)?e.visible=!1:(c.add(t),e.frustumCulled=!1,e.isInstancedMesh&&e.count===0&&(e.count=1))}),e.shadowMap.autoUpdate=!1,r.viewport.set(0,0,8,8),e.setRenderTarget(r),e.render(t,n)}finally{for(let[e,t,n,r]of l)e.visible=!0,e.frustumCulled=t,e.isInstancedMesh&&(e.count=n,e.boundingSphere=r);e.shadowMap.autoUpdate=s,r.viewport.copy(o),e.setRenderTarget(a)}}function _x(e){let n=e.extensions.has(`EXT_color_buffer_float`),r=new t(1,1,{type:n?gt:ee,colorSpace:n?et:ut,samples:H||n?0:2,depthTexture:new N(1,1)}),i=new u,a=new pt(-1,1,1,-1,0,1),o=ux(r.texture,n),c=!H&&n?cx(r):null,l=c?ix(o.texture):null,d=mx(r.depthTexture,H),f=new nt,p,m=new s({defines:H?{TABLET:1}:l?{ADAPT_EYE:1}:{},uniforms:{cameraWorld:{value:null},localScene:{value:null},probeWeight:{value:0},towardSun:{value:null},airTint:{value:null},hazeStrength:{value:0},valleyLayer:{value:new L},clouds:{value:lx()},skyVolume:{value:null},hasDeck:{value:!1},coverStrength:{value:0},terrainHeight:{value:null},terrainShadow:{value:null},terrainLight:{value:new nt},terrainStrength:{value:0},volumeLight:{value:!1},time:{value:0},lean:{value:!1},focus:{value:new re},shaftMap:{value:d.texture},rayDensity:{value:0},eyeState:{value:null},brightMap:{value:o.texture},lens:{value:null},invLens:{value:null},motion:{value:new nt},shutter:{value:0},screen:{value:r.texture},rawScene:{value:r.texture},accumulated:{value:!1},depthTex:{value:r.depthTexture},concussion:{value:new ae(0,0,0,1)},sunUv:{value:new L},rush:{value:0},damage:{value:0},stepUV:{value:new re}},vertexShader:dx,fragmentShader:`varying vec2 v;
 uniform sampler2D screen,depthTex;
 uniform sampler2D rawScene;
 uniform bool accumulated;
 float distanceAt(vec2 uv){
 float z=textureLod(depthTex,uv,0.).r;
 return 135./(900.-z*899.85);
 }
 uniform vec4 concussion; uniform vec3 sunUv; uniform float rush,damage;uniform vec2 stepUV;
 ${fx}
 ${px}
 uniform sampler2D shaftMap;
 uniform float rayDensity;
 uniform vec3 valleyLayer;
 uniform bool lean;
 uniform vec2 focus;
 #ifndef TABLET
 ${ax}
 // Project the depth samples onto the visible hemisphere. A flat,
 // tilted surface contributes zero even near the side of a bend.
 float contactAt(vec3 p,vec3 n,vec2 duv,float reach){
   float z=distanceAt(v+duv);
   vec3 delta=vec3((p.xy+duv*vec2(invLens[0][0],invLens[1][1])*(-2.*p.z))*(z/-p.z)-p.xy,-z-p.z);
   float r2=dot(delta,delta);
   float cosine=dot(delta,n)*inversesqrt(max(r2,.000001));
   return max(0.,cosine-.105)*max(0.,1.-r2/(reach*reach));
 }
 float shelter(vec3 p,vec3 n){
   float z=-p.z;
   float reach=min(3.6,.39+.037*z);
   float scale=clamp(reach/(2.*z*invLens[1][1]*stepUV.y),4.,46.);
   // Two interleaved rings, stable under camera motion. Short radii
   // resolve panel seams. The wider ring grounds stone, trees and cars.
   vec2 dir=vec2(.961,.276);
   float sum=0.;
   for(int i=0;i<5;i++){
     float f=float(i);
     vec2 tap=dir*stepUV*(1.35+scale*(.041+.041*f*f));
     float r=reach*(.33+.192*f);
     sum+=contactAt(p,n,tap,r)+contactAt(p,n,-tap,r);
     dir=mat2(-.309017,.951057,-.951057,-.309017)*dir;
   }
   return min(.61,sum*.206)*(1.-smoothstep(69.,122.,z));
 }
 #endif
 // Aperture in pixels scales with render height. Only blur behind the
 // subject. Depth rejection prevents dark bodywork bleeding into the sky.
 vec3 rackFocus(vec3 crisp,float z){
   float radius=focus.y*clamp(1.-(focus.x+2.7)/z,0.,1.);
   if(radius<.7)return crisp;
   vec3 total=crisp;
   float weight=1.;
   vec2 offset=vec2(.91,.413);
   for(int i=0;i<8;i++){
     vec2 uv=v+stepUV*offset*radius*(1.-.083*float(i));
     float w=smoothstep(focus.x+1.35,focus.x+3.8,distanceAt(uv));
     vec3 sampleColor=textureLod(screen,uv,0.).rgb;
     w*=1.+1.2*smoothstep(.56,1.5,sampleColor.g);
     total+=sampleColor*w;
     weight+=w;
     offset=mat2(-.7374,.6755,-.6755,-.7374)*offset;
   }
   return mix(crisp,total/weight,smoothstep(.7,2.1,radius));
 }
 // Resolve stair steps along the local edge tangent. Work in relative
 // luminance so thin dark cables and bright lane paint get equal treatment.
 vec3 resolveEdge(vec3 center){
   const vec3 luma=vec3(.2126,.7152,.0722);
   vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
   vec3 a=texture2D(screen,v+dx).rgb,b=texture2D(screen,v-dx).rgb;
   vec3 c=texture2D(screen,v+dy).rgb,e=texture2D(screen,v-dy).rgb;
   vec3 hi=max(max(a,b),max(c,e)),lo=min(min(a,b),min(c,e));
   vec3 avg=.25*(a+b+c+e);
   float edge=dot(hi-lo,luma)/(.045+dot(hi,luma));
   float blend=smoothstep(.34,.88,edge);
   vec2 slope=vec2(dot(c-e,luma),dot(b-a,luma));
   // Bound sharpening by the neighbourhood to avoid light rims on dark trim.
   vec3 detail=clamp((center-avg)*(accumulated?.39:.36),min(lo-center,vec3(0.)),max(hi-center,vec3(0.)));
   if(blend<.01) return center+detail;
   vec2 along=slope*stepUV/max(.001,max(abs(slope.x),abs(slope.y)));
   vec3 aa=.5*(textureLod(screen,v+.72*along,0.).rgb+textureLod(screen,v-.72*along,0.).rgb);
   return mix(center+detail,mix(center,aa,accumulated?.53:.72),blend);
 }
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float sides=smoothstep(.145,.48,abs(d.x));
 float power=sides*(1.-smoothstep(.61,.94,v.y))+.23*smoothstep(.38,.72,radius);
 power=clamp(power,0.,1.);
 vec4 pixel=texture2D(screen,v);
 vec3 col=resolveEdge(pixel.rgb);
 float z=distanceAt(v);
 vec3 point=viewAt(v,z);
 if(focus.y>0.)col=rackFocus(col,z);
 #ifdef TABLET
 // The road writes water coverage to alpha. Resolve only the deep
 // pools in screen space, and reuse the paint probe for damp patches.
 vec3 slopeN=cross(dFdx(point),dFdy(point));
 float film=clamp(1.-pixel.a,0.,1.);
 if(!lean && film>.66 && z<42.){
   col=reflectionAt(col,point,normalize(slopeN),film,mat3(cameraWorld));
 }else if(probeWeight>0. && film>.09 && z<74.){
   vec3 ray=mat3(cameraWorld)*reflect(normalize(point),normalize(slopeN));
   float gloss=film*probeWeight*(1.-smoothstep(40.,74.,z));
   vec3 env=textureLod(localScene,ray,1.8+2.1*(1.-film)).rgb;
   col=mix(col,min(env,vec3(1.6)),gloss*(.31+.18*film)*smoothstep(-.02,.14,ray.y));
 }
 // Reuse the once-per-course sun atlas even when live shadows are off.
 // One hardware-filtered comparison replaces a second geometry pass.
 if(z<320. && terrainStrength>0.){
   vec3 worldPos=(cameraWorld*vec4(point,1.)).xyz;
   vec3 light=(terrainLight*vec4(worldPos,1.)).xyz*.5+.5;
   if(max(abs(light.x-.5),abs(light.y-.5))<.498){
     // A smaller receiver offset anchors posts and rock toes. Keep
     // the full offset at grazing angles to avoid striping on slopes.
     vec3 wn=mat3(cameraWorld)*(slopeN*inversesqrt(max(dot(slopeN,slopeN),1e-16)));
     float bias=mix(.00112,.00047,smoothstep(.27,.94,abs(dot(wn,towardSun))));
     float shade=1.-texture(terrainShadow,light-vec3(0.,0.,bias));
     float intensity=terrainStrength*(1.-smoothstep(170.,320.,z));
     col*=1.-shade*intensity*vec3(.56,.432,.281);
   }
   if(!lean){
     float height=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,3.).r*191.25-48.;
     // Compare two existing filtered footprints. This darkens crevices
     // under overhangs without placing flat shadows over the entire valley.
     float ledge=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,1.2).r*191.25-48.;
     float broad=smoothstep(.8,12.,height-worldPos.y);
     float nearby=smoothstep(.51,4.3,ledge-worldPos.y);
     col*=1.-vec3(.205,.164,.118)*broad-vec3(.146,.117,.098)*nearby*(1.-.49*broad);
     // A single world-space density read ties sun patches on the pavement
     // to the same cloud crossing the cars and valley sides.
     vec2 sky=worldPos.xz+(94.-worldPos.y)*towardSun.xz/max(.14,towardSun.y);
     float cover=textureLod(clouds,(sky+time*vec2(1.36,.56))*.0037,0.).r;
     float falloff=1.-smoothstep(155.,320.,z);
     float lit=1.-smoothstep(.397,.621,cover);
     vec3 radiance=mix(vec3(.57,.689,.843),vec3(1.33,1.23,1.11),lit);
     col*=mix(vec3(1.),radiance,coverStrength*falloff*(1.-smoothstep(.54,1.35,col.g)));
     vec3 dir=mat3(cameraWorld)*normalize(point);
     float forward=pow(max(dot(dir,towardSun),0.),10.);
     float elevation=dir.y*min(128.,z);
     float lowAir=1.-smoothstep(2.,39.,elevation);
     float mist=hazeStrength*smoothstep(13.,135.,z)*falloff*(.37+.87*lowAir)*(.79+.61*cover);
     col=mix(col,airTint*vec3(.69,.84,1.06),mist*(.55-.5*forward));
     col+=mist*forward*vec3(1.,.68,.38)*(.51+.89*lit);
   }
 }
 // Reconstruct short contact shadows from opposing depth pairs.
 // Signed differences cancel first-order slopes on banked roads.
 if(!lean && z<38.){
   vec2 reach=stepUV*clamp(.092/(z*stepUV.y),2.,13.);
   vec2 u=reach*vec2(.92,.39), w=reach*vec2(-.39,.92);
   vec4 gap=z-vec4(distanceAt(v+u),distanceAt(v-u),distanceAt(v+w),distanceAt(v-w));
   vec2 seam=smoothstep(vec2(.009),vec2(.132),gap.xz+gap.yw);
   vec2 reject=1.-smoothstep(vec2(.21),vec2(.59),max(abs(gap.xz),abs(gap.yw)));
   float contact=dot(seam,reject)*(1.-smoothstep(17.,38.,z));
   // The second footprint is confined to the near field. It picks
   // up thin hardware and recesses the wide radius would miss.
   if(z<10.){
     vec2 r=reach*.39;
     vec4 fine=z-vec4(distanceAt(v+vec2(r.x,0.)),distanceAt(v-vec2(r.x,0.)),
                      distanceAt(v+vec2(0.,r.y)),distanceAt(v-vec2(0.,r.y)));
     vec2 close=smoothstep(vec2(.004),vec2(.066),fine.xz+fine.yw);
     vec2 edge=1.-smoothstep(vec2(.09),vec2(.28),max(abs(fine.xz),abs(fine.yw)));
     contact+=dot(close,edge)*.59*(1.-smoothstep(7.,10.,z));
   }
   col*=1.-vec3(.205,.186,.161)*min(contact,2.74);
 }
 // Lift the shaded side of the car without clipping the sky.
 col*=1.+.18*(1.-smoothstep(.05,.58,max(col.r,max(col.g,col.b))));
 if(!lean){
   col+=textureLod(brightMap,v,1.1).rgb*.112+textureLod(brightMap,v,3.1).rgb*.066;
 }
 #else
 // The automatic desktop fallback keeps the same linear scene target.
 // Only AA, the film curve and damage feedback are needed on this path.
 if(!lean){
 vec3 surface=cross(dFdx(point),dFdy(point));
 vec3 n=surface*inversesqrt(max(dot(surface,surface),1e-18));
 if(!accumulated && z<122.){
    float contact=shelter(point,n);
    col*=1.-contact*vec3(1.,.937,.833);
 }
 float filmAlpha=accumulated?texture2D(rawScene,v).a:pixel.a;
 float wetness=clamp((1.-filmAlpha)*1.12,0.,1.);
 // The road supplies a continuous coverage field including ripple rings
 // and tyre cuts. Tilt the reflection at the pool rim, never at silhouettes.
 vec2 slope=clamp(vec2(dFdx(wetness),dFdy(wetness)),vec2(-.17),vec2(.17));
 if(filmAlpha<0. && z<184.){
   float code=round(-filmAlpha*1024.)-1.;
   vec2 tilt=(vec2(mod(code,32.),floor(code/32.))-15.5)/78.;
   vec3 coastNormal=transpose(mat3(cameraWorld))*normalize(vec3(tilt.x*.49,1.,tilt.y*.49));
   col=reflectionAt(col,point,coastNormal,-1.,mat3(cameraWorld));
 }else if(filmAlpha>=0. && wetness>.07&&z<83.){
   n.xy-=slope*vec2(.083,.042)*(1.-smoothstep(10.,32.,z));
   col=reflectionAt(col,point,normalize(n),wetness,mat3(cameraWorld));
 }
 if(accumulated)col*=sceneGain(v,pixel.rgb,clamp(log2(1./stepUV.y)-6.5,2.45,5.));
 col=exposeMotion(col,point,power,rush);
 col=aerial(col,point);
 vec3 bloom=textureLod(brightMap,v,.62).rgb*.096+textureLod(brightMap,v,1.95).rgb*.062+textureLod(brightMap,v,3.37).rgb*.047;
 col+=bloom;
 // A short horizontal lens streak on bright lamps and sunlit metal.
 vec2 streak=vec2(stepUV.x*14.,0.);
 vec3 hot=textureLod(brightMap,v+streak,1.7).rgb+textureLod(brightMap,v-streak,1.7).rgb;
 col+=max(hot-vec3(.52),vec3(0.))*.036*vec3(.86,.96,1.08);
 }
 #endif
 // Clip the low-resolution shaft integral against full-resolution
 // geometry. Body panels cannot inherit the sky behind a silhouette.
 if(rayDensity>0. && z>6. && z<430.){
   #ifdef TABLET
     vec3 flux=texture2D(shaftMap,v).rgb;
   #else
     vec2 step2=stepUV*1.6;
     vec3 flux=.25*(texture2D(shaftMap,v+step2).rgb+texture2D(shaftMap,v-step2).rgb+
              texture2D(shaftMap,v+vec2(step2.x,-step2.y)).rgb+texture2D(shaftMap,v+vec2(-step2.x,step2.y)).rgb);
   #endif
   float path=clamp(length(point)/43.,0.,1.);
   float exposure=flux.x*min(1.,path/max(.001,flux.y));
   float phase=max(0.,dot(towardSun,mat3(cameraWorld)*normalize(point)));
   float glow=pow(phase,5.);
   float weight=smoothstep(6.,31.,z)*(1.-smoothstep(204.,430.,z));
   float veil=weight*flux.z*smoothstep(21.,108.,z)*valleyLayer.z*terrainStrength;
   vec3 tint=mix(vec3(1.,.651,.329),airTint,.33);
   col=mix(col,airTint*vec3(.74,.88,1.04)+tint*glow*.61,veil);
   col+=tint*exposure*weight*rayDensity*(.13+glow);
 }
 // March toward the projected light, with the resolved depth as sky visibility.
 // Ridges, overhead steel and the player's own roof cut off the amber shafts.
 if(sunUv.z>0. && !lean){
 vec2 delta=sunUv.xy-v;
 float r=length(vec2(delta.x*stepUV.y/stepUV.x,delta.y));
 float halo=0.;
 #ifdef TABLET
 // Four filtered depth taps near the solar disk. Only run inside the
 // shaft cone so the rest of the frame pays no scattering pass.
 if(r<.53){
    vec2 tap=delta*.187;
    vec4 shaft=vec4(texture2D(depthTex,v+tap).r,texture2D(depthTex,v+tap*2.).r,
      texture2D(depthTex,v+tap*3.).r,texture2D(depthTex,v+tap*4.).r);
    halo=dot(smoothstep(vec4(.99966),vec4(.99996),shaft),vec4(1.7,1.6,1.4,1.2))*
      (1.-smoothstep(.21,.53,r))*smoothstep(6.,48.,z);
 }
 #else
 if(r<.89 && z>4.){
    float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    for(int i=0;i<8;i++){
      vec2 sampleUV=v+delta*(float(i)+phase)*.118;
      halo+=smoothstep(.99972,.99996,textureLod(depthTex,sampleUV,0.).r);
    }
    halo*=1.25*(1.-smoothstep(.53,.89,r))*smoothstep(4.,18.,z);
 }
 #endif
 float visibility=smoothstep(.99972,.99996,texture2D(depthTex,sunUv.xy).r);
 float glow=halo*.015*exp(-r*3.5)+visibility*(.22*exp(-r*7.)+1.73*exp(-r*44.));
 col+=vec3(1.,.565,.19)*sunUv.z*glow;
 }
 col*=exposure;
 col*=1.-.138*power;
 float lightness=dot(col,vec3(.2126,.7152,.0722));
 col*=mix(vec3(.958,1.005,1.056),vec3(1.026,1.003,.982),smoothstep(.04,.72,lightness));
 col+=vec3(.53,.023,.006)*damage*power;
 if(concussion.z>0.){
 vec2 delta=v-concussion.xy;
 float distance=length(delta*vec2(stepUV.y/stepUV.x,1.));
 float t=concussion.w;
 float wave=1.-smoothstep(.005,.078,abs(distance-(.029+.54*t)));
 float intensity=concussion.z*(1.-t)*(1.-t);
 vec2 offset=delta*wave*intensity*.069;
 vec3 sampled=texture2D(screen,v-offset).rgb;
 sampled.r=texture2D(screen,v-offset*1.31).r;
 sampled.b=texture2D(screen,v-offset*.6).b;
 col=mix(col,sampled,clamp(wave*intensity,0.,1.));
 col+=intensity*vec3(.97,.44,.095)*(.16*wave+exp(-7.*distance-12.*t));
 }

 gl_FragColor=vec4(grade(col),1.);
 #include <colorspace_fragment>
 #ifdef TABLET
 // Keep the centre clear and darken only behind the instruments and pad.
 // Protect control contrast at the edges without dimming the horizon
 // or the tyres in the open strip between the touch buttons.
 float corners=smoothstep(.12,.43,abs(v.x-.5));
 float hudShade=(.16+.63*corners)*(1.-smoothstep(-.03,.22,v.y))+
                (.23+.41*corners)*smoothstep(.85,1.03,v.y);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.015,.024,.046),hudShade);
 #endif
 }`});i.add(new B(new dt(2,2),m));function h(e,t){r.setSize(e,t),m.uniforms.stepUV.value.set(1/e,1/t)}let g=(t,n,s,u,g,_,v,y,b,x,S,C,w,T=!1,E=null,D=null)=>{if(!H&&!g){c?.reset(),p=null,e.render(t,n);return}let{width:O,height:k}=e.domElement;(O!==r.width||k!==r.height)&&h(O,k);let A=m.uniforms.concussion.value;if(A.z=0,y&&y.age<y.life){let e=y.pos.clone().project(n);e.z<1&&e.z>0&&A.set(.5+e.x*.5,.5+e.y*.5,y.strength,y.age/y.life)}let j=m.uniforms.sunUv.value;j.copy(_).transformDirection(n.matrixWorldInverse);let M=H?z.smoothstep(-j.z,-.24,.43):1,N=j.z<-.02;j.applyMatrix4(n.projectionMatrix).multiplyScalar(.5).addScalar(.5),j.z=N?Math.max(0,Math.min(1,14*j.x,14*j.y,14*(1-j.x),14*(1-j.y)))*[1,.68,.3,.46,.78,.54][v]:0,m.uniforms.lean.value=T,m.uniforms.focus.value.set(E?.focus??0,T||!E?0:Math.min(6,k*.0044)*E.weight),m.uniforms.rush.value=s,m.uniforms.damage.value=u,c&&D&&!T?(m.uniforms.screen.value=c(e,t,n,a,D,b),m.uniforms.accumulated.value=!0):(c?.reset(),m.uniforms.screen.value=r.texture,m.uniforms.accumulated.value=!1,e.setRenderTarget(r),e.render(t,n)),m.uniforms.cameraWorld.value=n.matrixWorld,m.uniforms.localScene.value=w?.texture??null,m.uniforms.probeWeight.value=w?.weight.value??0,m.uniforms.towardSun.value=_,m.uniforms.airTint.value=t.fog.color,m.uniforms.terrainHeight.value=C?.height??null,m.uniforms.terrainShadow.value=C?.shadow??null,C&&m.uniforms.terrainLight.value.copy(C.matrix),m.uniforms.volumeLight.value=!!C?.volume,m.uniforms.terrainStrength.value=C?[1,.89,.55,.78,1,.92][v]*Math.min(1,x.intensity/1.5):0,H&&g&&(m.uniforms.terrainStrength.value*=.56),m.uniforms.hazeStrength.value=[.147,.123,.122,.12,.131,.08][v],m.uniforms.valleyLayer.value.fromArray(hx[v]),m.uniforms.valleyLayer.value.z*=M,m.uniforms.hasDeck.value=!!m.uniforms.skyVolume.value,m.uniforms.time.value=S,m.uniforms.coverStrength.value=[.79,.68,.53,.69,.81,.92][v]*Math.min(1,x.intensity/1.5),v===4&&(m.uniforms.hazeStrength.value*=Math.min(1,x.intensity/2.9));let P=[.134,.151,.062,.048,.211,.055][v],F=!T&&M>0&&(H?!!C:x.shadow.map?.depthTexture?.compareFunction!=null);m.uniforms.rayDensity.value=F?P*M*Math.min(1,x.intensity/2.5):0,F&&d.draw(e,a,n,x,O,k,C,m.uniforms),m.uniforms.lens.value=n.projectionMatrix,m.uniforms.invLens.value=n.projectionMatrixInverse,m.uniforms.motion.value.multiplyMatrices(f,n.matrixWorld),m.uniforms.shutter.value=p===t.id&&b>0&&b<.1?Math.min(.93,.0068/b):0,f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),T||(o.draw(e,a,O,k,m.uniforms.screen.value),l&&(m.uniforms.eyeState.value=l(e,a,p===t.id?b:0))),p=T?null:t.id,e.setRenderTarget(null),e.render(i,a)};return g.prepare=(t,n)=>{let i=e.getRenderTarget();try{let i=H||e.shadowMap.enabled,a=t.getObjectByName(`site-block0`)?.material,o=!i&&t.getObjectByName(`track-landmark`)?.children[0]?.material;for(let t of[a,o])t?.map&&e.initTexture(t.map),t?.normalMap&&e.initTexture(t.normalMap);i&&(h(e.domElement.width,e.domElement.height),e.setRenderTarget(r));let s=e.compileAsync(t,n);return i?s.then(()=>gx(e,t,n,r,!H)):s}finally{e.setRenderTarget(i)}},g.weather=m.uniforms.skyVolume,g.vapour=m.uniforms.clouds.value,g}function vx(e,n,r,i=!1){let a=i?512:1024,o=new L(298,20,-123),c=new t(a,a,{format:i?ve:C,generateMipmaps:!0,minFilter:me}),l=new N(a*3,a*1.5,v);l.compareFunction=515,l.minFilter=l.magFilter=O;let u=new t(a*3,a*1.5,{format:ve,depthTexture:l}),d=new pt(-512,512,512,-512,1,320);d.up.set(0,0,-1),d.position.copy(o).add(new L(0,200,0)),d.lookAt(o);let f=new pt(-576,576,312,-312,1,1600);f.position.copy(o).addScaledVector(r,800),f.lookAt(o);let p=[],m=new Map;function h(e){let t=e.map,n=e.alphaTest&&t,r=i?n||null:e;return m.has(r)||m.set(r,new s({side:2,uniforms:{leaves:{value:t},tint:{value:e.color??new R(.24,.24,.24)}},vertexColors:!i&&!!e.vertexColors,defines:{...n?{CUTOUT:1}:{},...!i&&t?{PIGMENT:1}:{}},vertexShader:`
          varying float altitude;
          varying vec2 chart;
          varying vec3 pigment;
          uniform vec3 tint;
          void main(){
            vec4 p=vec4(position,1.);
            pigment=tint;
            #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
              pigment*=color.rgb;
            #endif
            #ifdef USE_INSTANCING_COLOR
              pigment*=instanceColor;
            #endif
            #ifdef USE_INSTANCING
              p=instanceMatrix*p;
            #endif
            p=modelMatrix*p;
            altitude=(p.y+48.)/191.25;
            chart=uv;
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,fragmentShader:`
          uniform sampler2D leaves;
          varying float altitude;
          varying vec2 chart;
          varying vec3 pigment;
          void main(){
            vec3 albedo=pigment;
            #if defined(PIGMENT) || defined(CUTOUT)
              vec4 sampleColor=texture2D(leaves,chart);
              albedo*=sampleColor.rgb;
            #endif
            #ifdef CUTOUT
              if(sampleColor.a<.28)discard;
            #endif
            gl_FragColor=vec4(altitude,sqrt(clamp(albedo,.012,.69)));
          }`})),m.get(r)}let g=e.getRenderTarget(),_=e.shadowMap.autoUpdate,y=e.getClearColor(new R),b=e.getClearAlpha(),x=()=>{u.dispose(),c.dispose()};try{return n.traverseVisible(e=>{if(!e.material)return;let t=e.material;p.push([e,t,e.geometry]),!e.isMesh||e.userData.movingScenery||t.isShaderMaterial||t.transparent||e.name===`grass`||e.name===`fern`||e.name===`loose-gravel`?e.visible=!1:(e.material=h(t),e.userData.lod&&(e.geometry=e.userData.lod.far))}),e.shadowMap.autoUpdate=!1,e.setClearColor(0,1),e.setRenderTarget(c),e.render(n,d),e.setRenderTarget(u),e.render(n,f),{height:c.texture,shadow:l,matrix:new nt().multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),dispose:x}}catch(e){throw x(),e}finally{e.setRenderTarget(g),e.setClearColor(y,b),e.shadowMap.autoUpdate=_;for(let[e,t,n]of p)e.visible=!0,e.material=t,e.geometry=n;for(let e of m.values())e.dispose()}}var yx=L,bx=Math.random,{sin:xx,cos:Sx,abs:Cx,min:wx,max:Tx}=Math,Ex=new c;function e5(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.geometry&&t.add(e.geometry),e.userData.lod)for(let n of Object.values(e.userData.lod))t.add(n);e.material&&n.add(e.material)});for(let e of t)e.dispose();for(let e of n)e.map&&!vu(e.map)&&!Object.values(u8).includes(e.map)&&e.map.dispose(),e.dispose()}function t5(e,t){let n=document.createElement(`canvas`);n.width=384,n.height=64;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.font=`italic bold 32px "Barlow Condensed", Arial`,r.textAlign=`center`,r.fillStyle=t,r.shadowColor=`#000`,r.shadowBlur=5,r.shadowOffsetY=2,r.fillText(e,192,44,370),n}function n5(e){let t=document.createElement(`canvas`);t.width=t.height=96;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=n.createRadialGradient(48,48,0,48,48,48);return r.addColorStop(0,e),r.addColorStop(1,e+`00`),n.fillStyle=r,n.fillRect(0,0,96,96),t}var r5=class{async init(){this.gl=new nn({canvas:document.querySelector(`#ground`),antialias:!H,alpha:!1,powerPreference:`high-performance`}),this.transparentCanvas=H&&this.gl.getContext().getContextAttributes()?.alpha,this.transparentCanvas&&(this.gl.domElement.dataset.composited=``),await Promise.all([p8(),H?null:_u(gu(this.gl))]),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.post=_x(this.gl),this.cam=new M(56,1,.15,900),this.sightRay=new Te,this.sightOffset=new yx,this.overlay=document.querySelector(`#actors`),this.ctx=this.overlay.getContext(`2d`),this.glows=new Map([`#ff7425`,`#ff9627`,`#6ec4ff`].map(e=>[e,n5(e)])),this.env=du.hdr??null,this.orbit=2.57,this.lift=.28,this.free=0,this.fx=[],this.bits=[],this.shake=0,this.resize(2073600)}warmCircuit(){if(H)return this.terrainLoad??=_u(!1).then(()=>(this.env=du.hdr,!0)).catch(()=>(this.terrainLoad=null,!1)),this.terrainLoad}async loadCircuit(){if(!H)return;let[e]=await Promise.all([this.warmCircuit(),f8()]);if(!e)throw Error(`Course textures unavailable`)}resize(e,t=3,n=0){this.auto=n===0,H&&(this.profile=Cs(t,n,innerWidth*innerHeight),e=this.profile.pixels,this.leanGraphics=!this.profile.probe);let r=wx(Math.max(devicePixelRatio,e>=8294400?1.35:1),Math.sqrt(e/(innerWidth*innerHeight))),i=Math.max(1,Math.floor(innerWidth*r)),a=Math.max(1,Math.floor(innerHeight*r));H||(this.leanGraphics=this.auto&&e<=92e4),this.gl.shadowMap.enabled=H?this.profile.shadows:this.auto||e>92e4,(i!==this.w||a!==this.h)&&(this.w=i,this.h=a,this.gl.setSize(i,a,!1),this.cam.aspect=i/a,this.cam.updateProjectionMatrix());let o=H&&!this.transparentCanvas?Math.min(1.14,devicePixelRatio):r,s=Math.max(1,Math.floor(innerWidth*o)),c=Math.max(1,Math.floor(innerHeight*o));(this.overlay.width!==s||this.overlay.height!==c)&&(this.overlay.width=s,this.overlay.height=c)}clear(){this.carShadow?.dispose(),this.carShadow=null,this.releaseLight?.(),this.releaseLight=null,this.skylight?.dispose(),this.skylight=null,this.post?.weather.value?.dispose(),this.post&&(this.post.weather.value=null),this.volume?.dispose(),this.volume=null,this.traffic=null,this.labels=null,this.dents=null,this.courseLight?.dispose(),this.courseLight=null,this.reflection?.dispose(),this.reflection=null,this.probe?.dispose(),this.probe=null,this.floor?.getRenderTarget().dispose(),this.floor=null,this.scene&&e5(this.scene),this.sun?.shadow.dispose(),this.fx=[],this.bits=[],this.shake=0,this.scene=new u,this.scene.environment=this.env,this.scene.environmentIntensity=.82;let e=this.sun=new l(0xffdcc1,3.55);e.castShadow=!0,e.shadow.camera.layers.enable(3),e.shadow.mapSize.setScalar(H?1024:2048),Object.assign(e.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:160}),e.shadow.bias=-32e-5,e.shadow.normalBias=.025,e.shadow.radius=2,this.scene.add(e,e.target,new r(0xd3e7ff,0xbe765b,.74)),this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}garage(e,t,n={}){this.inGarage||(this.clear(),this.inGarage=!0,this.bay=St(),this.openBay(this.bay),this.intro=0,this.orbit=2.23,this.lift=.23,this.cam.up.set(0,1,0)),this.model&&(this.scene.remove(this.model),e5(this.model)),this.showKit=e,this.model=a0(e,0,t,u8.wearplate,n),this.model.userData.finish.tick({v:0},0,!1,this.bay===2),this.scene.add(this.model),this.shadow(this.model)}openBay(e){let t=this.scene;this.floor=e?_8(t,e):g8(t,this.sun),this.probe=new an(H?128:256,{type:this.gl.extensions.has(`EXT_color_buffer_float`)?gt:ee});let n=new we(.1,40,this.probe);if(n.position.set(0,1,0),n.layers.enable(4),e){let e=this.sun.shadow;Object.assign(e.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.25,far:28}),e.camera.updateProjectionMatrix(),e.normalBias=.008}let r=()=>{let r=this.model;this.floor.visible=!1,r&&(r.visible=!1),t.environment=this.env,n.update(this.gl,t),this.floor.visible=!0,r&&(r.visible=!0),t.environment=this.probe.texture,t.environmentIntensity=e===1?1.2:e===2?1.78:1.54};e?Et(t,this.sun,e,{active:()=>t===this.scene,capture:r,fallback:()=>{let e=this.model;t.remove(e),this.clear(),this.bay=0,this.openBay(0),this.scene.add(e)}}):r()}shadow(e,t){let n=new B(new dt(3.34,6.2),new fe({map:u8.shadow,transparent:!0,opacity:.82,depthWrite:!1})),r=e.userData.wheels,i=Array.from({length:3},(e,t)=>{let n=r[t%(r.length/2)];return new re(Cx(n.position.x),n.position.z)}),a=new L,o=H&&!!t?.id;o&&(e.userData.sunCast=a,n.geometry.computeBoundingSphere(),n.geometry.boundingSphere.radius+=4),n.material.customProgramCacheKey=()=>o?`sun-contact`:`contact`,n.material.onBeforeCompile=e=>{let t=`#include <map_fragment>
 vec2 local=(vMapUv-.5)*vec2(3.34,-6.2);`;if(o){e.uniforms.sunCast={value:a};let n=`uniform vec3 sunCast; varying vec2 patchPos;
`;e.vertexShader=n+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
           vec2 extent=vec2(sunCast.x,-sunCast.y);
           transformed.xy+=extent*step(vec2(0.),extent*position.xy);
           patchPos=transformed.xy*vec2(1.,-1.);`),e.fragmentShader=n+e.fragmentShader,t=`vec2 footprint=patchPos/vec2(3.34,-6.2)+.5;
           diffuseColor*=texture2D(map,clamp(footprint,0.,1.));
           diffuseColor.a*=1.-smoothstep(.46,.50,max(abs(footprint.x-.5),abs(footprint.y-.5)));
           vec2 local=patchPos;
           // Soft-edged roof and bonnet project shorter than the underbody.
           vec2 q=abs(local-sunCast.xy*.64)-vec2(.66,1.39);
           float roof=1.-smoothstep(.08,.69,length(max(q,vec2(0.))));
           vec2 mid=abs(local-sunCast.xy*.31)-vec2(.79,1.81);
           float body=1.-smoothstep(.07,.46,length(max(mid,vec2(0.))));
           diffuseColor.a=max(diffuseColor.a,sunCast.z*max(roof*.87,body));`}e.uniforms.axles={value:i},e.fragmentShader=`uniform vec2 axles[3];
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        ${t}
        local.x=abs(local.x);
        float contactShade=0.;
        for(int j=0;j<3;j++){
          vec2 gap=(local-axles[j])*vec2(4.6,2.59);
          contactShade=max(contactShade,exp(-dot(gap,gap)));
        }
        diffuseColor.rgb=vec3(.002,.0026,.004);
        // The belly pan shades the space between the axles, including the
        // gap under the diffuser where the track used to show through.
        vec2 shellGap=max(abs(local)-vec2(.78,1.86),vec2(0.));
        float underbody=exp(-dot(shellGap*vec2(3.9,2.55),shellGap*vec2(3.9,2.55)));
        diffuseColor.a=max(max(.91*diffuseColor.a,underbody*.83),contactShade*.985);
      `)},n.rotation.x=-Math.PI/2,n.position.y=.057,e.userData.contactShadow=n,e.add(n)}showroom(e,t=!1,n=!1){this.intro+=e;let r=this.cam.aspect<1,i=this.intro,a=Math.exp(-i*2.25);this.inspectTime=Math.max(0,(this.inspectTime||0)-e),t||this.drag||this.inspectTime||(this.orbit+=e*.22);let o=t?2.36+.238*xx(i*.32)-.49*a:this.orbit,s=t||r?0:this.shopEdge||.42,c=t?(r?5.85:Math.max(7.05,10.29/this.cam.aspect))-.42*a:r?Math.max(5.5,8.8*this.cam.aspect):Math.max(7.22,7.45/((1-s)*this.cam.aspect));this.cam.position.set(c*xx(o),t?1.37+.46*Sx(i*.45)+.6*a:.73+this.lift*c,c*Sx(o)),this.cam.lookAt(0,this.showKit===6?1.18:.73,0),this.cam.fov=r?Math.min(111,2*Math.atan(.574/this.cam.aspect)*180/Math.PI):t?39:42,this.cam.setViewOffset(this.w,this.h,r?t?.045*this.w:0:-this.w*(t?.144:s*.5),r?this.h*(n?.247:t?.15:innerHeight<=650?.28:.254):0,this.w,this.h),this.model.userData.shell.position.y=.002*xx(i*31),this.model.userData.updateSprings?.(!1),this.cam.updateProjectionMatrix(),this.gl.render(this.scene,this.cam),this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height)}async start(e,t,n,r){this.clear(),this.inGarage=!1,this.model=null,this.race=e,this.dents=g0();let i=e.track;this.sunVector=new yx(...en[i.id]).normalize();let a=!H&&gu(this.gl)?this.post.weather:null;a&&(a.value=ym(this.post.vapour,this.sunVector,i.id)),this.land=await h8(this.scene,i,this.sunVector,this.gl.capabilities.maxTextureSize,this.post.vapour,a,n),r&&await r,this.land.cull=sy(this.scene,this.sun),this.courseLight=dy(this.gl,this.land.sky,i.id,H?128:256),this.courseLight&&(this.scene.environment=this.courseLight.texture),(H||this.gl.shadowMap.enabled&&gu(this.gl))&&(this.skylight=vx(this.gl,this.scene,this.sunVector,H)),this.land.coastline&&this.skylight&&(this.land.coastline.value=this.skylight.height),this.sun.shadow.radius=[1.28,1.52,2.45,1.86,1.74,1.29][i.id],this.sun.shadow.normalBias=.019;let o=new yx().crossVectors(this.sun.up,this.sunVector).normalize();if(this.shadowAxes=[o,new yx().crossVectors(this.sunVector,o)],this.scene.environmentIntensity=.59,this.sun.intensity=3.98,this.sun.color.set(0xffc893),i.id>0&&(this.scene.environmentIntensity=i.id===2?.51:.46,this.sun.color.set(i.id===2?0xdce8ff:0xffb36b),this.sun.intensity=i.id===2?1.48:2.72),i.id>=3&&(this.sun.color.set([0xd3eaff,0xffdfa1,0xfff4da][i.id-3]),this.sun.intensity=[2.18,3.22,3.31][i.id-3],this.scene.environmentIntensity=[.68,.67,.72][i.id-3],this.scene.children.find(e=>e.isHemisphereLight).groundColor.set([0xa6d7f9,6848604,0xfbdd99][i.id-3]),this.darkness=0),i.id===2){let e=this.scene.children.find(e=>e.isHemisphereLight);e.color.set(0xd1e3ff),e.groundColor.set(4807020),e.intensity=.93}this.wake=m2(this.scene,i,this.post.vapour,gu(this.gl)),this.ordnance=new rx(this.scene,e,this.wake),this.shock=null,this.kickback=0,this.kickRate=0,this.recoilYaw=0,this.muzzleLight=null,this.lean=0,this.corner=0,this.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.cam.clearViewOffset(),this.cam.fov=52+Tx(0,1-this.cam.aspect)*18,this.labels=e.cars.map(e=>e.id?[t5(e.name,`#fff`),t5(e.name,`#77efff`)]:null),this.bodies=e.cars.map(rd),this.models=[];let s=performance.now();for(let n of e.cars){H&&performance.now()-s>50&&(await new Promise(requestAnimationFrame),s=performance.now());let r=a0(n.kit,n.id,n.id?t===n.id?0:n.id:t,u8.wearplate,n.id?n.equipped:e.equipped);if(n.id){let e=new Set;r.traverse(t=>{t.isMesh&&e.add(t.material)});for(let t of e){let e=t.onBeforeCompile.bind(t),n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+`-occlusion`,t.onBeforeCompile=(t,n)=>{e(t,n),t.fragmentShader=t.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
              #include <clipping_planes_fragment>
              if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
            `)}}r.userData.occluders=e,r.userData.detail=hy(r,gu(this.gl))}p0(r.userData.shell),r.userData.syncPanels=_y(r,H),this.shadow(r,n),n.id||r.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.renderOrder=-1)}),this.scene.add(r),this.models.push(r)}this.cam.up.set(0,1,0),this.light=new P(0xff6a10,0,18,1.65),this.scene.add(this.light),H&&(this.carShadow=_v(this.models[0],this.land.road,this.gl)),this.faceBudget=ws(),this.reflection=fy(this.gl,this.scene,this.land,this.models,gu(this.gl)),this.traffic=u2(this.scene,e,u8,this.reflection),this.items=u0(this.scene,e,this.models),!H&&this.skylight&&(this.volume=Sv(this.gl,this.skylight,this.sunVector,i.id),this.releaseLight=wv(this.scene,this.volume,this.skylight),this.skylight.volume=!0),this.lastLook=null,this.camX=e.player.x,this.pull=this.pullRate=0,this.lastV=0,this.rush=0,this.ignition=0,this.effectsTime=0,await this.post.prepare(this.scene,this.cam),this.draw(0,!1)}spark(e,t,n,r,i){this.fx.length>420||this.fx.push({pos:e.clone(),v:t,kind:n,duration:r,size:i,age:0,seed:bx()})}event(e,t){this.ordnance.event(e,t);let n=this.race,r=t.c;if(e===`boost`&&r===n.player&&(this.ignition=1),e===`impact`&&(t.rocket||t.kind===`shell`)){let e=t.p.distanceTo(n.pos(n.player));e<53&&(this.shock={pos:t.p.clone(),age:0,life:.329,strength:1.43*Math.max(.23,1-e/55)}),this.shake=Math.max(this.shake,.35*Math.max(0,1-e/41)),this.light.intensity=154,this.light.color.set(0xff9621),this.light.position.copy(t.p).addScaledVector(n.track.at(t.s).u,1.13)}if(!r&&e!==`shot`)return;if(r?.spec){e===`hit`&&this.traffic.hit(t),e===`wreck`&&Cx(n.gap(n.player,r))<52&&(this.light.color.set(0xff6015),this.light.position.copy(n.pos(r,1.8)),this.light.intensity=140,this.shock={pos:n.pos(r),age:0,life:.4,strength:1.33});return}let i=this.models[r?.id??t.owner.id];if(e===`respawn`&&(this.bodies[r.id]=rd(r)),e===`hit`&&t.kind!==`burn`&&id(this.bodies[r.id],r,t.part,t.amount),e===`activate`&&this.items.activate(r,t.type),e===`pickup`){let e=n.track.at(r.s),i=n.pos(r,1.1),a={weapon:0xffad2f,repair:6617488,shield:4505343,emp:0xb886ff}[t.type];this.light.color.set(a),this.light.position.copy(i).addScaledVector(e.u,1.6),this.light.intensity=29;for(let t=0;t<16;t++){let n=e.f.clone().multiplyScalar(r.v*.56).addScaledVector(e.u,bx()*6).addScaledVector(e.r,(t%2?-1:1)*(4+bx()*5));this.ordnance.chip(i,n,r.s,`pickup`,.32+bx()*.22,a)}}if(e===`block`&&(this.light.color.set(5487871),this.light.position.copy(t.impact||n.pos(r,1.9)),this.light.intensity=21),e===`shed`){let e=t.wheel??i.userData.parts[t.part];if(!e||!e.visible)return;if(!t.wheel){let n=i.userData;if(e.userData.buckled&&r.hp>0&&(r.wounds[t.part]||0)<70)return;if(!cy(e,n.lastHit??new yx(.22,.9,-1.35),n.lastKind,r.wounds[t.part]||0,!r.hp)){e.userData.buckled=!!r.hp;return}}let a=ly(e);e.visible=!1,i.updateMatrixWorld(!0),e.getWorldPosition(a.position),e.getWorldScale(a.scale),e.getWorldQuaternion(a.quaternion),this.scene.add(a);let o=n.track.at(r.s),s=t.part===`left`?-1:t.part===`right`||bx()>.5?1:-1,c=o.f.clone().multiplyScalar(r.v*.74).addScaledVector(o.r,s*(2+bx()*4)).addScaledVector(o.u,(t.wheel?8:3)+bx()*5);this.bits.push({owner:r,part:a,v:c,s:r.s,age:0,spin:new yx(bx()*8-4,s*5,bx()*7-3)});return}if(e===`respawn`){this.bits=this.bits.filter(e=>e.owner!==r||(this.scene.remove(e.part),!1)),i.userData.lost=0,i.userData.finish.reset(),i.userData.wreckOrigin=i.userData.lastHit=i.userData.lastKind=null,this.dents.reset(i),v0(i),i.userData.syncPanels?.(!0);return}if(e===`shot`){if(t.special){if(t.owner.id)return;this.kickRate=t.rocket?13:t.kind===`gun`?2.3:4,this.shake=Math.max(this.shake,t.rocket?.16:.035);return}if(!t.rocket){let e=i.userData.guns[t.side];e.position.z=e.userData.home+(t.kind===`flame`?.014:{gun:.176,twin:.23,scatter:.29,shell:.32,rail:.28}[t.kind]||.19),e.quaternion.copy(i.quaternion).invert().multiply(new c().setFromUnitVectors(new yx(0,0,-1),t.d))}if(!t.owner.id){this.kickRate=t.rocket?15:{flame:1.05,gun:7.5,scatter:16,rail:16,shell:18,laser:10,pulse:t.pulseIndex===2?11:7,twin:11}[t.kind]||5.2,this.shake=Tx(this.shake,t.rocket?.104:.032);let e=this.kickRate/18;this.recoilYaw=W(this.recoilYaw+e*t.side*.008,-.012,.012),this.muzzleLight={age:0,side:t.side,power:e,kind:t.kind}}return}let a=n.pos(r);if(e===`hit`||e===`wreck`){r.id?t.source===n.player&&(this.shake=Tx(this.shake,.113*r.hitForce)):this.shake=e===`wreck`?.49:r.hitForce*.235;let o=n.track.at(r.s);if(e===`hit`){if(t.source===n.player&&r.id&&t.kind!==`flame`){let e=W(t.amount/34,.23,1);this.shock={pos:t.impact||a,age:0,life:.157+e*.096,strength:.24+e*.74},this.kickRate=Tx(-5,this.kickRate-Math.min(4,.91+e*3.6))}if(a.addScaledVector(o.r,t.part===`left`?-1:+(t.part===`right`)),a.addScaledVector(o.f,t.part===`front`?2:t.part===`rear`?-2:0),i.position.copy(n.pos(r,0)),i.quaternion.copy(o.q),i.rotateY(-r.yaw),i.updateMatrixWorld(!0),i.userData.lost=Math.min(r.maxHP-r.hp,(i.userData.lost||0)+t.amount),t.kind!==`burn`){let e=t.part===`left`||t.part===`right`;!t.impact&&t.source&&Number.isFinite(t.source.s)&&(e?a.addScaledVector(o.f,W(n.gap(r,t.source)*.5,-1.6,1.6)):a.addScaledVector(o.r,W((t.source.x-r.x)*.5,-.87,.87)));let s=t.impact||a,c=n.pos(r,r.height*.49),l=m0(i.userData.shell,s,c),u=i.userData.shell.worldToLocal(l.clone());i.userData.lastHit=u,i.userData.lastKind=t.kind;let d=e?(r.v-(t.source?.v??0))/26:(r.side-(t.source?.side??0))/8;i.userData.finish.hit(u,t.kind,t.amount,d),t.kind!==`flame`&&t.kind!==`pulse`&&h0(i,l,t.amount,t.part,t.kind,this.dents)}r.hp&&r.parts.includes(t.part)&&r.wounds[t.part]>=70&&this.event(`shed`,{c:r,part:t.part}),(t.amount>15||t.impact)&&(this.light.position.copy(t.impact||a),this.light.color.set({laser:3792895,rail:0xc494ff,pulse:4784086}[t.kind]||0xff9947),this.light.intensity=t.kind===`contact`?3:t.amount>14?18:4)}else{a.distanceTo(n.pos(n.player))<51&&(this.shock={pos:a.clone(),age:0,life:.423,strength:1.54});let e=i.userData;e.wreckOrigin=e.finish.wreck(t.kind);for(let[t,n]of Object.entries(e.parts))n.visible&&n.userData.buckled&&(n.userData.buckled=!1,this.event(`shed`,{c:r,part:t}));r.id&&e.detail(0,!1,!0);let s=uy(e.wheels,e.wreckOrigin,t.kind);if(s){this.event(`shed`,{c:r,wheel:s});let t=e.knuckle,n=Math.sign(s.position.x);t.position.copy(s.position),t.position.y-=.078,t.rotation.set(.1,n>0?.12:Math.PI-.12,n*-.29),t.scale.setScalar((s.userData.radius||s.position.y)/.442),t.visible=!0}for(let t of Object.values(e.guns))this.event(`shed`,{c:r,wheel:t});this.light.color.set(0xff6015),this.light.position.copy(a).addScaledVector(o.u,2),this.light.intensity=160}}}runoutCamera(e,t,n){let r=this.race.player,i=this.cam,a=z.smoothstep(r.runout,.26,3.98),o=W((1.22-i.aspect)/.76),s=r.finishLane<0?1:-1,c=this.race.pos(r,r.height*.53),l=1+o*.74+Tx(0,r.height-1.6)*.185,u=c.clone().addScaledVector(n.f,-(5.96-2.25*a)*l).addScaledVector(n.r,s*(4.96-o*.82)*a).addScaledVector(n.u,.66+.82*o+.57*(1-a));return e.lerp(u,a),t.lerp(c.addScaledVector(n.f,.45),1-(1-a)**4),a}aimPoint(e,t){let n=this.race.player,r=this.sightRay;r.setFromCamera({x:e*2-1,y:1-t*2},this.cam);let i=r.ray,a=this.race.track,o=new yx,s=n.s;for(let e=this.follow+3;e<=this.follow+105;e+=1){i.at(e,o);let t=a.at(s),n=this.sightOffset.subVectors(o,t.p);if(s+=n.dot(t.f),n.dot(t.u)<.91)return o}return i.at(this.follow+85,o)}direction(e,t,n=!1,r=this.aimPoint(e,t)){let i=this.race.player,a=!n&&i.special?.selected?this.race.socket(i,0):this.race.muzzle(i,n?0:i.barrel);return new yx().subVectors(r,a).normalize()}touchdown({c:e,impact:t,dirt:n}){let r=this.bodies[e.id];r.liftRate=-1.1-3.27*t,r.pitchRate=-.26-.68*t;let i=this.race.track.at(e.s);for(let r of[-1,1])for(let a of[-1,1]){let o=this.race.track.point(e.s+a*1.39,e.x+r*.89,.13),s=i.r.clone().multiplyScalar(r*(2+t*3)).addScaledVector(i.u,.92+t*1.44).addScaledVector(i.f,e.v*.18);this.wake.puff(o,s,n?2.78:1.64,(n?.43:.21)*t,n?0xdba67a:0xbec8d2,n?.61:.33)}}draw(e,t,n=!1){let r=this.gl.shadowMap.enabled&&!this.leanGraphics,i=this.auto&&(H?this.profile.probe>0:r);if(!H){let e=this.sun.shadow;e.autoUpdate=!this.leanGraphics||!e.map,e.intensity=+!this.leanGraphics,e.autoUpdate||(e.matrix.elements.fill(0),e.matrix.elements[12]=2,e.matrix.elements[15]=1)}let a=i?performance.now():0;this.dents.draw(1.45);let o=this.race,s=o.track,c=o.player,l=s.at(c.s),u=o.pos(c,0),d=this.cam;this.shake*=Math.exp(-9*e),this.light.intensity*=Math.exp(-5*e),this.light.intensity<.37&&(this.light.intensity=0);for(let t of o.cars){let i=this.models[t.id],{wheels:a,shell:l,mats:f}=i.userData,p=t.wreck||t,m=s.at(p.s);i.position.copy(s.point(p.s,p.x)),i.position.y+=t.air,i.quaternion.copy(m.q).slerp(s.at(p.s+1).q,p.s-Math.floor(p.s)),t.flight&&i.rotateX(t.flight.angle-Math.asin(m.f.y)),i.userData.contactShadow.visible=!t.flight,i.rotateY(-p.yaw);let h=i.userData.sunCast;if(h){let e=this.sunVector.dot(m.u),n=-Math.min(4,t.height/Math.max(.18,e)),i=n*this.sunVector.dot(m.r),a=n*this.sunVector.dot(m.f),o=Sx(p.yaw),s=xx(p.yaw);h.set(i*o-a*s,-a*o-i*s,r||t.dead||m.cave?0:.62*W(e*6)*W(this.sun.intensity/3)),h.z||h.setScalar(0)}let g=o.gap(c,p);if(i.visible=(!t.finish||t.runout<9)&&(!t.id||Cx(g)<200),t.id){let e=Tu(n?g:-g,p.x-c.x,t.halfWidth);i.userData.fade=Math.max(e,t.finish?W((t.runout-8)*1.15):0);for(let e of i.userData.occluders)e.opacity=1-.88*i.userData.fade}i.userData.equip(t.weapon);for(let n of Object.values(i.userData.guns))n.position.z+=(n.userData.home-n.position.z)*W(e*16),n.quaternion.slerp(Ex,W(e*6)),n.visible=!t.dead;let _=m.dirt,v=this.bodies[t.id];if(ad(v,t,m,_f[t.kit].travel*(i.userData.damping??1),e,s.id===3),t.dead){let e=2.25-t.dead;i.position.addScaledVector(m.u,p.lift),i.rotateZ(t.hitSide*p.roll*Math.PI),e>.42&&!i.userData.secondary&&(i.userData.secondary=!0,this.ordnance.event(`impact`,{rocket:!0,secondary:!0,s:t.s,p:l.localToWorld(i.userData.wreckOrigin.clone())}))}else i.userData.secondary=!1;if(t.burn&&!t.dead&&i.visible&&bx()<e*29){let e=i.userData.lastHit?l.localToWorld(i.userData.lastHit.clone()):o.track.point(t.s+1.16,t.x+.54,1.08);this.ordnance.flame(e,.241+bx()*.17,m.f,t.v)}if(!t.dead&&t.parts.length>1&&i.visible&&bx()<e*19&&t.v>19){let e=o.track.point(t.s-2.07,t.x+.72*t.hitSide,.132);for(let n=0;n<4;n++)this.ordnance.chip(e,m.f.clone().multiplyScalar(t.v*.28).addScaledVector(m.u,bx()*2.6).addScaledVector(m.r,bx()*4-2),t.s-2,`spark`,.13+bx()*.26)}if(l.rotation.z=v.roll,l.rotation.x=v.pitch,l.position.y=v.lift,i.userData.accessories?.(t,e),t.id){let e=(this.follow&&this.lastLook===n?i.position.distanceTo(d.position):i.position.distanceTo(u))*(H?this.leanGraphics?3.8:2.82:this.leanGraphics?2.6:1.32);i.userData.rackDetail?.(e,!!t.dead),i.userData.detail(e,!t.dead&&t.parts.length===0,!!t.dead)}i.visible&&l.visible&&i.userData.syncPanels?.(),i.userData.finish.tick(t,e,_&&s.id!==3,s.id===2),i.userData.wear.value=1-t.hp/t.maxHP,t.damage||(i.userData.lost=Tx(0,(i.userData.lost||0)-e*97));let y=i.userData.wear.value;f.paint.color.setScalar(t.dead?.48:1-.12*y),f.trim.color.setScalar(t.dead?.54:1-.16*y),f.glass.color.setScalar(t.dead?.58:1-.09*y),i.userData.setLamps(t,i.userData.fade||0),f.paint.emissive.set(t.ghost?1144729:0);for(let n of a){if(n.rotation.order=`YXZ`,n.rotation.y=n.position.z<0?-nd(t,_f[t.kit],n.position.x):0,t.dead){let e=n.userData.bend||0;n.rotation.y+=e*.61,n.rotation.z=e}let r=n.userData.radius??=n.position.y,i=_f[t.kit].travel,a=t.s-n.position.z,o=t.flight?0:_&&s.id!==3?.021:.0035,c=t.flight?Math.min(1,Math.max(0,t.air)*1.38)*.108*i:0;n.position.y=r-c+o*wx(1,t.v/17)*xx(.72*a+.48*(t.x+n.position.x))*wx(1.2,i);let l=t.v*(1-m.k*n.position.x),u=n.position.z>0?t.scrub*.13+t.thrust*.024:0;n.rotation.x=(n.rotation.x-e*l*(1+u)/r)%(Math.PI*2);let d=n.getObjectByName(`caliper`);d&&(d.rotation.x=-n.rotation.x,d.position.set(d.position.x,.196*Math.sin(n.rotation.x),.196*Math.cos(n.rotation.x)))}i.visible&&i.userData.updateRims?.(),i.userData.updateSprings?.(t.dead),t.dead&&Math.random()<e*30&&this.spark(l.localToWorld(i.userData.wreckOrigin.clone()),new yx(0,3,0),`smoke`,1.5,3.4),!t.flight&&i.position.distanceToSquared(u)<6400&&this.wake.tyres(t,e)}this.lastLook=n,this.traffic.draw(e,n),this.items.update(e),this.land.line(o),s.id===4&&(this.darkness+=(Number(l.cave)-this.darkness)*W(e*5),this.sun.intensity=3.22-3.13*this.darkness,this.scene.environmentIntensity=.67-.47*this.darkness,this.scene.fog.color.set(8887955).multiplyScalar(1-.92*this.darkness));let f=!n&&!c.finish&&!c.dead&&!this.reducedMotion&&t,p=o.t<-.5&&!n&&!this.reducedMotion,m=W(c.v/84),h=t?this.shake+m*(l.dirt?.032:.006):0,g=W((c.v-this.lastV)/Tx(.008,e)/20,-1,1);this.lastV=c.v;let _=14/Math.sqrt(c.mass),v=Math.exp(-e*_),y=this.pull-g,b=this.pullRate+_*y;this.pull=g+(y+e*b)*v,this.pullRate=(this.pullRate-_*e*b)*v,this.rush+=(m*m-this.rush)*W(e*4.5),this.ignition*=Math.exp(-e*5.3);let x=t&&!n&&c.turbo?this.ignition*c.thrust:0,S=Math.exp(-e*34),C=this.kickRate+34*this.kickback;this.kickback=(this.kickback+e*C)*S,this.kickRate=(this.kickRate-34*e*C)*S,this.lean+=(c.tail-this.lean)*wx(1,e*5),this.camX+=(c.x-this.camX)*-Math.expm1(-e*9);let w=c.dead||c.finish||n?0:W(c.yaw*2.45+c.steer*.37*W(c.v/15),-1,1);this.corner+=(w-this.corner)*-Math.expm1(-e*10);let T=n?0:this.corner*wx(1,d.aspect*1.2),E=n?-1:1;this.follow=8.04+.29*Cx(T)+Cx(this.lean)*.91+(t?this.kickback:0)+(c.dead?2.5:0)+Tx(0,c.height-1.6)*.93-1.18*this.rush+.56*this.pull+c.thrust*.25+x*.94+W(1.32-d.aspect)*4;let D=3.53+.37*Cx(T)+Tx(0,c.height-1.48)*1.37-.55*this.rush-.21*this.pull+.26*m+(c.dead?1.35:0),O=s.point(c.s-this.follow*E,W(c.x+W((this.camX-c.x)*.22,-.32,.32)+T*.42+this.lean*1.05,-7.68,7.68),D),k=!n&&!c.flight&&!c.inLoop?W(c.steer*l.k*84)*m:0,A=s.point(c.s+E*(11+5*m+3.7*k),c.x*.965+c.side*.044-T*.33,.39-.21*m),j=s.stunt?.span?W(Math.min((sf(c.s,s.length)-s.stunt.start+21)/23,(s.stunt.start+s.stunt.span+21-sf(c.s,s.length))/23)):0;if(j){let e=u.clone().addScaledVector(l.f,E*9).addScaledVector(l.u,.84);A.lerp(e,j)}if(c.flight){let e=W((c.s-c.flight.lip)/8),t=W(c.air/2.6);O.y+=(u.y+D+.7-O.y)*e*t,A.y+=(u.y-1.53-A.y)*e*t,c.flight.miss&&(O.y=Math.max(O.y,u.y+4),A.y=u.y)}let M=f?ey(s,c,l,u,O,A,d.aspect):null,N=p?ty(s,c,o.t,d.aspect,O,A):null,P=c.finish?this.runoutCamera(O,A,l):0;d.position.copy(O).addScaledVector(l.r,h*(.4*xx(o.t*68)+.24*xx(o.t*95))*c.hitSide).addScaledVector(l.u,h*(.34*xx(o.t*79)+.21*xx(o.t*121))+(t?this.bodies[c.id].lift*.27:0)),d.up.lerp(l.u,Math.max(j,W(e*7+.01))).normalize(),d.lookAt(A),this.recoilYaw*=Math.exp(-e*18),t&&(d.rotateX(.051*this.kickback+this.bodies[c.id].pitch*.136),d.rotateY(this.recoilYaw)),d.rotateZ((M?.roll??0)-c.side*.0015-T*.018-this.lean*.064+(t?this.bodies[c.id].roll*.19+c.hitSide*c.damage*c.hitForce*.052:0));let F=51+(M?.zoom??0)+19.5*this.rush+3.4*this.pull+c.thrust*10+x*8+Tx(0,1-d.aspect)*18;d.fov+=(z.lerp(F,40+Tx(0,1-d.aspect)*40,P)-d.fov)*W(e*6),N&&(d.fov=z.lerp(F,N.fov,N.weight)),d.updateProjectionMatrix(),d.updateMatrixWorld(),this.land.sky.position.copy(d.position),c.lap===o.laps&&!this.land.final&&(this.land.final=!0,this.land.panels[1].map.dispose(),this.land.panels[1].map=this.land.panels[0].map),this.sun.target.position.copy(u).addScaledVector(l.f,12);let I=64/this.sun.shadow.mapSize.x;for(let e of this.shadowAxes){let t=this.sun.target.position.dot(e);this.sun.target.position.addScaledVector(e,Math.round(t/I)*I-t)}this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunVector,85);for(let e of this.land.hills.children){let t=e.userData.lod;if(!t)continue;let n=(H?142:235)+(e.geometry===t.near?35:0);e.geometry=t.near.boundingBox.distanceToPoint(d.position)<n?t.near:t.far}for(let{group:e,first:t,span:i=0}of this.land.chunks){let a=sf(t-c.s+s.length/2,s.length)-s.length/2,o=this.profile?.reach??324;if(e.visible=H||this.leanGraphics?n?a>-o-53-i&&a<75:a>-111-i&&a<o:n?a>-520-i&&a<90:a>-156-i&&a<490,s.stunt?.span&&(s.at(t).deck||s.at(t+83).deck)&&Cx(a)<510&&(e.visible=!0),e.visible){for(let t of e.children)if(t.name===`loose-gravel`||t.name===`fern`||t.name===`grass`){let e=(n?-1:1)*(a+(t.userData.center??42));t.visible=e>-52&&e<(this.leanGraphics?35:t.name===`fern`?69:92)}else if(t.name===`outcrop`||t.name.startsWith(`site-`)){let e=t.userData.lod,n=Math.abs(a+(t.userData.center??42));if(e){let i=t.name===`outcrop`||t.name===`site-headland0`,a=H?!this.leanGraphics&&!!e.near.attributes.rockReturn&&n<(t.name===`outcrop`?38:58)+(t.geometry===e.near?9:0):n<(r?i?120:99:82);if(a&&t.userData.rockBounds){let n=H?t.geometry===e.near?25:19:t.geometry===e.near?84:72;a=!1;for(let e of t.userData.rockBounds)if(e.distanceToPoint(this.cam.position)<n){a=!0;break}}pu(t,a,r),t.visible=this.leanGraphics?n<o-22:i||n<(H?172:313)}else t.castShadow=n<137}else if(t.name===`strata`&&t.userData.lod){let{near:e,far:n}=t.userData.lod,r=t.geometry===e?102:86;t.geometry=e.boundingBox.distanceToPoint(d.position)<r?e:n}else if(t.name===`bank-cover`)t.visible=Math.abs(a+42)<(this.leanGraphics?108:198);else if(t.name===`evergreen`||t.name===`timber`){let e=a+t.userData.center,i=n?-e:e;t.visible=i>-84&&i<(H?this.leanGraphics?95:158:302);let o=t.userData.lod;if(o){let n=H?t.name===`evergreen`&&!this.leanGraphics&&Math.abs(e)<50:Math.abs(e)<(r?78:64);t.name===`timber`||o.shadow?pu(t,n,r):(t.geometry=n?o.near:o.far,t.castShadow=n)}}}}for(let t of this.bits){t.age+=e,t.v.y-=e*17,t.v.multiplyScalar(Math.exp(-.47*e)),t.part.position.addScaledVector(t.v,e);let n=s.at(t.s);t.s+=t.v.dot(n.f)*e;let r=t.part.position.clone().sub(s.point(t.s)).dot(n.u);r<.24&&t.v.dot(n.u)<0&&(t.v.addScaledVector(n.u,-t.v.dot(n.u)*1.38),t.part.position.addScaledVector(n.u,.24-r),t.spin.multiplyScalar(.73)),t.part.rotateX(t.spin.x*e),t.part.rotateY(t.spin.y*e),t.part.rotateZ(t.spin.z*e),t.age>3.1&&this.scene.remove(t.part)}if(this.bits=this.bits.filter(e=>e.age<=3.1),this.ordnance.render(e,this.models,d.position),this.wake.draw(e),this.carShadow){let e=!r&&!c.dead&&!c.ghost&&!l.cave;this.carShadow.update(this.gl,this.sunVector,e?W(this.sun.intensity/2.9)*W(l.u.dot(this.sunVector)*6):0,c)}let ee=H?this.profile.probe:r?36:0,te=i?this.faceBudget(ee,e,performance.now()-a):ee,L=e>0&&this.reflection.capture(o.pos(c,1.37),te<0?ee:te,e,d,te<0);L||this.land.cull(d,r,!1);let ne=this.scene.matrixWorldAutoUpdate;L&&(this.scene.matrixWorldAutoUpdate=!1);try{this.post(this.scene,d,(this.rush*1.48+c.thrust*.52+x*.91)*(1-P*.84),c.damage*3.1*c.hitForce,this.gl.shadowMap.enabled,this.sunVector,s.id,t?this.shock:null,e,this.sun,o.t,this.skylight,this.reflection,this.leanGraphics,N,this.models[0])}finally{this.scene.matrixWorldAutoUpdate=ne}this.shock&&(this.shock.age+=e),this.effects(e,n)}project(e){let t=e.clone().project(this.cam);return[(t.x+1)*.5*this.overlay.width,(1-t.y)*.5*this.overlay.height,t.z]}effects(e,t){this.effectsTime+=e;let n=this.ctx,r=this.overlay.width,i=this.overlay.height,a=this.race,o=a.player,s=i*.5/Math.tan(this.cam.fov*Math.PI/360);this.transparentCanvas?(n.globalCompositeOperation=`copy`,n.drawImage(this.gl.domElement,0,0),n.globalCompositeOperation=`source-over`):n.clearRect(0,0,r,i);let c=(e,t,r,i,a)=>{if(r<.5||a<.002)return;let o=this.glows.get(i);o||(o=n5(i),this.glows.set(i,o)),n.globalAlpha=a,n.drawImage(o,e-r,t-r,2*r,2*r),n.globalAlpha=1};if(this.muzzleLight){let t=this.muzzleLight;t.age+=e;let[r,s,l]=this.project(a.muzzle(o,t.side));if(l>0&&l<1){let e={laser:`#53cbff`,rail:`#bf63ff`,pulse:`#62ffd6`}[t.kind]||`#ff9627`,a=Math.exp(-t.age*26)*t.power;n.save(),n.globalCompositeOperation=`lighter`,c(r,s,i*.22,e,a*.33),n.translate(r,s),n.scale(1,.077),c(0,0,i*.31,e,a*.49),n.restore()}t.age>.18&&(this.muzzleLight=null)}for(let e of a.cars){let t=this.models[e.id];if(!t.visible||e.dead||t.userData.fade>.28)continue;let r=t.position.distanceTo(this.cam.position);if(r>95||e.id&&Cx(a.gap(o,e))>95)continue;let l=s/r,[u,d,f]=this.project(a.pos(e,e.height+.44));if(!(f>1||f<0)){if(!o.finish&&!e.finish&&e.id&&r>10&&r<47&&a.t>-.85&&Cx(e.x-o.x)<9){n.save();let r=W(l*.42,10*i/720,15*i/720);n.drawImage(this.labels[e.id][+!!e.ghost],u-6*r,d-1.375*r,12*r,2*r),n.fillStyle=`#11191ad1`,n.fillRect(u-1.48*r,d+4,2.96*r,3),n.fillStyle=`#ff471b`,n.fillRect(u-1.48*r,d+4,2.96*r*wx(1,(e.hp+(t.userData.lost||0))/e.maxHP),4),n.fillStyle=e.hp>e.maxHP*.28?`#ffad4a`:`#ff391f`,n.fillRect(u-1.48*r,d+4,2.96*r*e.hp/e.maxHP,3),n.restore()}if(e.damage>.085&&e.hitForce>.15&&t.userData.lost>0){let r=(e.damage-.085)/.195,[i,o]=this.project(t.userData.lastHit?t.userData.shell.localToWorld(t.userData.lastHit.clone()):a.pos(e,e.height*.55));n.save(),n.globalCompositeOperation=`lighter`,c(i,o,l*(.14+e.hitForce*.46),e.jam?`#6ec4ff`:`#ff7425`,r*.17),n.restore()}}}for(let t of this.fx){t.age+=e;let r=W(t.age/t.duration);t.pos.addScaledVector(t.v,e);let[i,a,o]=this.project(t.pos);if(o>1||o<0)continue;let l=s/Tx(2,this.cam.position.distanceTo(t.pos));c(i,a,t.size*l*(r+.18),t.kind===`dust`?`#cc8c4e`:t.kind===`tire`||t.kind===`rocket`?`#ddd8cd`:`#2a2526`,(.49-.46*r)*(t.kind===`smoke`?1:t.kind===`tire`?.28:.54)),n.globalAlpha=1}if(this.fx=this.fx.filter(e=>e.age<e.duration),!o.dead&&!o.finish&&(o.thrust>.04||o.v>56)){let e=o.thrust,a=.5+(t?0:this.corner*.046);n.save(),n.globalCompositeOperation=`lighter`,n.lineWidth=Tx(1,i*.00125),n.strokeStyle=e>.1?`#85dfff`:`#fff3ce`;for(let t=0;t<40;t++){let s=t*2.39996,c=Sx(s),l=xx(s),u=(t*.61803+this.effectsTime*(1.42+t%5*.13))%1,d=(.33+u*.22)/Tx(Cx(c),Cx(l)),f=d+(.026+.092*e)*(.66+t%4*.15);n.globalAlpha=xx(u*Math.PI)*(.043*W((o.v-56)/22)+.17*e+.16*e*this.ignition),n.beginPath(),n.moveTo(r*(a+c*d),i*(.45+l*d)),n.lineTo(r*(a+c*f),i*(.45+l*f)),n.stroke()}n.restore()}}};H&&(document.documentElement.dataset.tablet=``);var i5=[null,rg,ig,ag,og,sg],X=e=>document.querySelector(e),a5=X(`main`),o5=X(`#hud`),s5={flag:`M4 22V3m1 1c6-6 9 5 16-1v12c-7 6-10-5-16 1z M10 4v10m6-8v10M5 10c6-6 9 5 16-1`,wrench:`M21 5l-5 5-3-3 5-5a7 7 0 0 0-9 9L2 18l4 4 7-7a7 7 0 0 0 8-10Z`,keys:`M2 5h20v14H2z M6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8`,gear:`M10 2h4l1 3 3-1 3 4-2 2v4l2 2-3 4-3-1-1 3h-4l-1-3-3 1-3-4 2-2v-4L3 8l3-4 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0`,sound:`M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14`,mute:`M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6`,full:`M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6`,cup:`M6 3h12v5q0 8-6 8T6 8z M6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 16v5M8 21h8`,next:`M4 5l6 7-6 7m9-14 6 7-6 7`,pause:`M6 4h3v16H6zM15 4h3v16h-3z`,back:`M10 5l-7 7 7 7M4 12h17`,shield:`M12 2l9 4q0 12-9 16Q3 18 3 6z`,bolt:`M14 2L4 14h7l-1 8 10-12h-7z`,rocket:`M6 13Q11 2 22 2q0 11-11 16zM7 11l-5 1 3-5 7-2M13 17l-1 5 5-3 2-7M7 17l-4 4`,home:`M2 12l10-9 10 9M5 10v11h14V10`,retry:`M4 10a8 8 0 1 1 1 7M4 4v7h7`};function c5(e){return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="`+s5[e]+`"/></svg>`}var l5=function(){try{return yg(JSON.parse(localStorage.getItem(vg)))}catch{return yg()}}(),Z={music:82,sfx:82,mixVersion:1,mute:!1,shake:!0,quality:0,difficulty:0,automatic:!0,buttons:!0,assist:!0,steering:100,aimSpeed:100,kit:0,color:1,course:0,records:{},wins:0,cup:null},u5,d5=``,f5=``,p5=!1,m5;Z.keys=gg();function h5(e){u5=e,Object.assign(Z,e.state),Z.keys=gg(Z.keys),Sh(e.handle,(e,t)=>{u5.guest||(u5.gold=e.gold,document.querySelectorAll(`[data-gold]`).forEach(t=>t.textContent=e.gold.toLocaleString(`ko-KR`)+` G`),t===m5&&X(`#prize`)&&(X(`#prize`).textContent=e.reward?`+`+e.reward+V(` G 지급 완료`):V(`정산 종료 · 잔액 `)+e.gold+` G`))}),p7.apply(),r9(`home`),o9()}var g5=e=>pg(Z.keys[e]),_5=new wg,v5=new Sg,y5=_5.held,b5=null,x5=H||matchMedia(`(pointer:coarse)`).matches,S5=x5,C5=`home`;function w5(e){u5&&Ch(Z,e)}var T5,E5,e7;function t7(){Q===`play`&&($.switchWeapon($.player)?p7.event(`select`):$.player.special?.cool?$.message(V(`특수 무기 충전 중 · `)+Math.ceil($.player.special.cool)+V(`초`),1):$.player.pickupWeapon===null&&$.message(V(`주황색 무기 보급품을 획득하세요`),1.1))}var n7;function r7(e){let t=$.t;(!e7||e7.c!==e.c||t-e7.time>.62)&&(e7={sum:0,count:0,c:e.c}),e7.sum+=e.amount,e7.count++,e7.time=t;let n=X(`#damageReadout`),r=e.breach||!e.c.hp;n.style.color=r?`#ff6232`:`#fff3ca`,n.textContent=(e.breach?V(`관통  `):``)+`−`+e7.sum+(e7.count>1?`  ×`+e7.count:``),n7?(n7.currentTime=0,n7.play()):n7=n.animate([{opacity:1,transform:`translateY(0)`},{opacity:1,transform:`translateY(-.13rem)`,offset:.66},{opacity:0,transform:`translateY(-.8rem)`}],{duration:650});let i=X(`#sight`);i.classList.add(`confirmed`),clearTimeout(E5),E5=setTimeout(()=>i.classList.remove(`confirmed`),110)}function i7(e,t){let n=X(`#feedback`);n.textContent=e,n.style.color=t,n.style.opacity=1,clearTimeout(T5),T5=setTimeout(()=>n.style.opacity=0,710)}var Q=`loading`,a7=`home`,$,o7,s7=0,c7=0,l7=0,u7=!1,d7=function(){let e=3,t=0,n=0,r=0,i=0,a=0,o=0;return{get level(){return e},reset(){t=r=n=0,a=o=0},sample(s,c=0,l=!0){t=s<50||c>=.15?t+1:0;let u=s>=55&&s<58&&c<.02;if((!u||Math.abs(o-s)>1)&&(o=0),o)return!1;if(a&&(!u||Math.abs(s-a)>1)&&(a=0),n=s<58||c>=.1?n+1:0,r=l&&s>=59.5&&c<.02?r+1:0,i&&i--,(t>=2||n>=4)&&e>0)e===2&&a&&u&&l?(o=s,e++):(a=e===3&&u?s:0,e--),i=9;else if(r>=5&&!i&&e<Ss.length-1)e++;else return!1;return t=r=n=0,!0}}}(),f7=function(){let e=0xfd200,t=884736,n=288e4,r=n,i=0,a=0,o=0,s=0,c=0,l=0;return{get pixels(){return r},reset(){i=a=o=s=c=l=0},sample(u,d,f,p){let m=r;if(i=d>=.1?i+1:0,a=u<55&&d>=.06?a+1:0,o=u<43?o+1:0,s=f&&u>58&&d<.03?s+1:0,c=f&&u>=55.5&&d<.015?c+1:0,l&&l--,r<=e&&(u<34||o>=3))r=t;else if(r>e&&(u<49||i>=2||a>=3)){let t=Math.min(r,p)*(u<35?.73:.88);r=t<e*1.05?e:t}else!l&&(s>=(r===t?10:3)||c>=12)&&(r=r===t?e:Math.min(n,r*1.12));return m!==r&&(r<m&&(l=6),s=c=i=a=o=0,!0)}}}(),p7=new mv(Z),m7=(e,t,n,r=!1)=>`<button class="menu ${r?`hot`:``}" data-go="${e}">${c5(t)}<span>${n}</span>${r?c5(`next`):``}</button>`,h7=(e,t,n)=>`<button class="tool" data-go="${e}" aria-label="${n}" title="${n}">${c5(t)}</button>`,g7=()=>`<aside>${h7(`mute`,Z.mute?`mute`:`sound`,Z.mute?V(`소리 켜기`):V(`음소거`))}${h7(`full`,`full`,V(`전체 화면`))}</aside>`,_7=(e,t,n,r=!0)=>`<section><small>${e}</small><h2>${t}</h2>${n}${r?m7(`back`,`back`,V(`돌아가기`)):``}</section>`,v7=[],y7=e=>v7[e]??=new ep(e),b7={x:.5,y:.41},x7=!1,S7=!1,C7=[],w7,T7,E7;function e9(e,t=[]){let n=e.frames.filter((e,t)=>t%6==0).map(e=>e.p),r=Math.min(...n.map(e=>e.x)),i=Math.max(...n.map(e=>e.x)),a=Math.min(...n.map(e=>e.z)),o=Math.max(...n.map(e=>e.z)),s=172/Math.max(i-r,o-a),c=e=>[100+(e.x-(i+r)/2)*s,100+(e.z-(o+a)/2)*s];e.mapCoord=c;let l=n.map(e=>c(e).join(`,`)).join(` `),[u,d]=c(n[0]);return`<svg class="mini" viewBox="0 0 200 200"><polygon points="${l}" stroke="#060a0e" stroke-width="13"/><polygon points="${l}" stroke="#e4ded2" stroke-width="6"/><rect x="${u-5}" y="${d-5}" width="10" height="10" fill="#fa600b" stroke="#111"/>${t.slice().reverse().map(t=>{let[n,r]=c(e.point(t.s));return`<circle id="dot`+t.id+`" cx="`+n+`" cy="`+r+`" r="`+(t.id?4:7)+`" fill="`+(t.id?`#fff`:`#ff5712`)+`" stroke="#121519"/>`}).join(``)}</svg>`}var t9=e=>u5.guest?V(`게스트`):V(`골드 `)+sr[e]+`%`;function n9(){return`<div class="difficulty" role="group" aria-label="${V(`CPU 난이도와 골드 지급률`)}">${or.map((e,t)=>`<button data-go="level${t}" aria-pressed="${Z.difficulty===t}">${e}${u5.guest?``:`<b>${t9(t)}</b>`}</button>`).join(``)}</div>`}function r9(e){eS(Q===`staging`&&e===`play`),b5=null,(Q=e)===`play`&&(g9(x5),i9()),o5.hidden=Q!==`play`;let t=[`login`,`home`,`play`,`garage`,`pause`,`result`,`ending`].includes(Q)||Q===`options`&&a7===`pause`;if(document.body.className=(t?`road `:``)+Q,a5.hidden=Q===`play`||Q===`ending`,a5.hidden)a5.innerHTML=``;else if(Q===`login`){o7.garage(Z.kit,Z.color),a5.innerHTML=`<section class="signin">
    <div class="entryStrip"><i></i> MOTORSPORT　 /　 COMBAT SERIES</div><h1>WRECK<span>FANG</span></h1>
    <form><label for="handle">${V(`드라이버 ID`)} <span>DRIVER　/　01</span></label><div class="idField"><b>27</b>
    <input id="handle" name="handle" autocomplete="username" placeholder="${V(`아이디 입력 · 4자 이상`)}" maxlength="24" spellcheck="false" autocapitalize="off"><i></i></div>
    <div class="idField"><b>✳</b><input type="password" aria-label="${V(`비밀번호`)}" id="password" name="password" placeholder="${V(`비밀번호 · 4자 이상`)}" maxlength="128" autocomplete="current-password"><i></i></div>
    <div class="idField" hidden><b>✓</b><input type="password" aria-label="${V(`비밀번호 확인`)}" id="confirmPassword" placeholder="${V(`비밀번호 확인`)}" maxlength="128" autocomplete="new-password"><i></i></div>
    <p role="status"></p>
    <button type="submit" class="menu hot"></button>
    <button type="button" id="authMode"></button>
    <button class="menu" type="button" id="guest">${c5(`flag`)}${V(`게스트로 시작`)}</button>
    <p>${V(`완주 기록과 ID는 공개됩니다. 골드 획득과 상점 이용은 회원 전용입니다.`)}</p></form><a class="makingLink" href="/making-of/" target="_blank" rel="noopener">${V(`게임 소개 · 제작 노트 ↗`)}</a></section>`,X(`#handle`).value=f5;let e=!1,t=p5;function n(){X(`#confirmPassword`).parentElement.hidden=!(e||t),X(`#password`).autocomplete=e||t?`new-password`:`current-password`,X(`#handle`).readOnly=t,X(`.signin .hot`).innerHTML=V(t?`비밀번호 등록`:e?`회원가입`:`로그인`)+c5(`next`),X(`#authMode`).textContent=V(e||t?`로그인으로 돌아가기`:`새 ID로 회원가입`),X(`.signin [role=status]`).textContent=t?V(`기존 ID입니다. 새 비밀번호를 두 번 입력하세요.`):e?V(`ID는 문자·숫자·_·- 4~24자입니다.`):d5||V(`기존 회원은 첫 로그인에서 비밀번호를 등록하세요.`)}n(),X(`#authMode`).onclick=()=>{e=!t&&!e,t=!1,X(`#confirmPassword`).value=X(`#password`).value=``,e&&(X(`#handle`).value=``),n(),X(`#handle`).focus()};let r=async r=>{let i=X(`.signin form`),a=X(`.signin [role=status]`),o=X(`#handle`).value.trim().normalize(`NFC`);if(!r&&(!/^[\p{L}\p{N}_-]{4,24}$/u.test(o)||/^guest[0-9]+$/i.test(o))){a.textContent=V(`문자·숫자·_·- 4~24자 · Guest 번호는 전용 ID입니다.`);return}let s=X(`#password`).value;if(!r&&[...s.trim()].length<4)a.textContent=V(`비밀번호를 4자 이상 입력하세요.`);else if(!r&&(t||e)&&s!==X(`#confirmPassword`).value)a.textContent=V(`비밀번호가 일치하지 않습니다.`);else if(!i.inert){i.inert=!0,a.textContent=V(`드라이버 확인 중…`),p7.unlock();try{h5(await uh(o,r,r?{}:{password:s,register:e,setup:t}))}catch(e){if(i.inert=!1,e.status===428){t=!0,n(),X(`#confirmPassword`).focus();return}a.textContent={401:V(`ID 또는 비밀번호를 확인하세요.`),403:V(`이전에 로그인했던 기기에서 비밀번호를 설정하세요.`),409:V(`이미 사용 중인 ID입니다.`),429:V(`잠시 후 다시 시도해 주세요.`)}[e.status]||V(`로그인 실패 · 서버 연결을 확인해 주세요.`)}}};X(`form`).onsubmit=e=>{e.preventDefault(),r(!1)},X(`#guest`).onclick=()=>r(!0)}else if(Q===`records`)a5.innerHTML=_7(`TIMING　/　03`,V(`기록`),`
      <div class="recordCourses" role="group" aria-label="${V(`서킷별 기록`)}"><button data-course="-1">${V(`전체`)}</button>${mf.map(([e],t)=>`<button data-course="${t}">${e9(y7(t))}<span>${e}</span></button>`).join(``)}</div>
      <div class="listTools">
        <div class="tabs"><button data-list="all">${V(`전체 기록`)}</button><button data-list="mine">${V(`내 이력`)}</button></div>
        <div class="recordBest"></div>
        <select name="order" aria-label="${V(`정렬`)}"><option value="fast">${V(`빠른 기록순`)}</option><option value="latest">${V(`최신순`)}</option></select>
      </div>
      <div class="rankNote">${V(`코스별 개인 최고 기록에 순위를 표시합니다.`)}</div>
      <div class="timing timingHead"><span>${V(`순위`)}</span><span>${V(`드라이버`)}</span><span>${V(`차종`)}</span><span>${V(`서킷`)}</span><span>${V(`완주 일시`)}</span><span>${V(`완주 기록`)}</span><span>${V(`베스트 랩`)}</span></div>
      <div class="timings" aria-live="polite"></div>
      <div class="pager"><button data-list="prev">${V(`‹ 이전`)}</button><span class="pageNumber">1</span><button data-list="next">${V(`다음 ›`)}</button></div>
    `),eg(X(`.records section`),u5.handle,c5,Z.course,Z.records);else if(Q===`home`)o7.garage(Z.kit,Z.color,u5.equipped),o7.warmCircuit(),a5.innerHTML=`${g7()}${u5.guest?``:`<strong id="gold" data-gold>${u5.gold.toLocaleString(`ko-KR`)} G</strong>`}<button data-go="logout" id="driverName"><strong></strong>　${V(`로그아웃`)}</button>
 <div id="mark"><h1>WRECK<span>FANG<i></i></span></h1></div>
 <nav>${[[`select`,V(`레이스 시작`)],[`cup`,Z.cup?V(`챔피언십 계속`):V(`챔피언십`)],u5.guest?[`swapCar`,V(`차량 변경`)]:[`garage`,V(`상점`)],[`records`,V(`기록`)],[`guide`,V(`조작법`)],[`options`,V(`설정`)]].map(([e,t],n)=>`<button data-go="`+e+`"><i>0`+(1+n)+`</i><span>`+t+`</span>`+c5(`next`)+`</button>`).join(``)}</nav>
 <div class="pitplate"><b>27</b><div>${gf[Z.kit][0]}<small>${V(`통산 우승`)}　${Z.wins}</small></div></div>`,X(`#driverName strong`).textContent=u5.handle;else if(Q===`garage`)b0(a5,o7,u5,Z,w5,p7),o9();else if(Q===`cup`){let e=Z.cup?.round||0;a5.innerHTML=_7(`CHAMPIONSHIP　/　ROUND 0`+(e+1),V(`챔피언십`),n9()+m7(`cupStart`,`flag`,mf[e][0]+V(` 출발`),!0))}else if(Q===`select`)a5.innerHTML=_7(`QUICK RACE　/　8 DRIVERS`,V(`서킷 선택`),n9()+`<div class="routes">`+mf.map(([e,t],n)=>{let r=y7(n),i=Z.records[n],a=n===2?cg:n<3?iu([`vista`,`refinery`,`storm`][n]+`.webp`):n===4?ng:tg,o=[V(`비포장`),V(`비포장`),V(`비포장`),V(`빙판`),V(`숲길`),V(`모래`)][n];return`<button data-go="track${n}" class="circuit" style="--image:url(${a});--strip:${[72,72,72,0,50,100][n]}%;--tint:${[`#ff7434`,`#ffc04b`,`#e9aaba`,`#7ae4ff`,`#a6eb80`,`#5ceade`][n]}"><span><small>0${n+1}　 /　 ${mn===`en`&&r.stunt?V(r.stunt.name):t+(r.stunt?`　·　`+V(r.stunt.name):``)}</small><strong>${e}</strong>${(r.length/1e3).toFixed(2)} km · 3 LAPS · ${o} ${Math.round(r.frames.filter(e=>e.dirt).length/r.length*100)}%<br>${V(`베스트 랩`)}　${Tf(i?.lap)}</span>${e9(r)}</button>`}).join(``)+`</div>`);else if(Q===`guide`){let e=S5?`<div class="rows">
      <label>${V(`좌우 조향`)}<button data-go="buttons">${Z.buttons?V(`좌우 버튼`):V(`슬라이드`)}</button></label>
      <label>${V(`코너 보조`)}<button data-go="assist" aria-pressed="${Z.assist}">${Z.assist?V(`켜짐`):V(`꺼짐`)}</button></label>
      <label>${V(`터치 자동 가속`)}<button data-go="automatic" aria-pressed="${Z.automatic}">${Z.automatic?V(`켜짐`):V(`꺼짐`)}</button></label>
      <label>${V(`조향 패드 위치`)}<button data-go="right">${l5.right?V(`오른쪽`):V(`왼쪽`)}</button></label>
      <label>${V(`조준하며 발사`)}<button data-go="dragFire" aria-pressed="${l5.dragFire}">${l5.dragFire?V(`켜짐`):V(`꺼짐`)}</button></label>
      <label>${V(`버튼 크기`)}<input type="range" data-layout="size" min="85" max="125" step="5" value="${l5.size}"><output>${l5.size}%</output></label>
      <label>${V(`버튼 높이`)}<input type="range" data-layout="lift" min="0" max="100" step="5" value="${l5.lift}"><output>${l5.lift}%</output></label>
      <label>${V(`이 기기에서만 저장`)}<button data-go="resetLayout">${V(`배치 초기화`)}</button></label>
      <label>${V(`조향 감도`)}<input type="range" data-volume="steering" min="65" max="145" step="5" value="${Z.steering}"><output>${Z.steering}</output></label>
      <label>${V(`조준 감도`)}<input type="range" data-volume="aimSpeed" min="40" max="160" step="5" value="${Z.aimSpeed}"><output>${Z.aimSpeed}</output></label>
      </div><p>${Z.buttons?V(`방향 버튼을 짧게 누르면 조금, 길게 누르면 크게 돕니다. 손을 떼지 않고 반대쪽으로 밀어도 됩니다.`):V(`조향 패드 중앙에서 멀어질수록 크게 돕니다.`)} ${V(`조향 중 위로 밀면 드리프트하고 내리면 풀립니다.`)}</p>
      <p>${V(`코너 보조는 손을 뗄 때 쏠림을 줄이고 자동 가속 중 급커브 앞에서 감속합니다. 드리프트 중에는 꺼집니다.`)}</p>
      <p>${V(`조준하며 발사를 켜면 조준 패드를 밀면서 주무기를 쏩니다. 손을 떼면 사격이 멈추고 조준점은 유지됩니다. 두 번 탭하면 중앙으로 돌아옵니다.`)}</p>
      <p>${V(`발사를 누른 채 밀어도 조준할 수 있습니다. 제동과 가속, 니트로 사이를 손을 떼지 않고 이동할 수 있습니다.`)}</p>`:`<div class="bindGrid">${Object.entries(lg).map(([e,[t]])=>`<button data-bind="${e}" class="${b5===e?`listening`:``}">${t}<kbd>${b5===e?V(`입력…`):g5(e)}</kbd></button>`).join(``)}</div>
      <div class="bindingHelp"><span role="status">${V(b5?`원하는 키를 누르세요 · ESC 취소`:`키를 눌러 변경 · 중복 시 서로 교환`)}</span><button data-go="resetKeys">${V(`기본값 복원`)}</button></div>
      <p>${V(`방향키로도 운전할 수 있습니다. 마우스로 조준하고 왼쪽 버튼으로 발사합니다. 우클릭은 로켓, 휠은 무기 전환, 휠 클릭은 조준 초기화입니다. ESC로 일시정지합니다.`)}</p>`;a5.innerHTML=_7(`RACE SCHOOL`,V(`조작법`),`<div class="guideBody"><div class="tabs"><button data-go="pcGuide" aria-pressed="${!S5}">${V(`PC 키 설정`)}</button><button data-go="touchGuide" aria-pressed="${S5}">${V(`터치 설정`)}</button></div>
      ${e}<p>${V(`로켓은 최대 3발까지 장전됩니다. 누를 때마다 한 발씩 발사하고, 5.5초마다 한 발씩 자동 충전됩니다.`)}</p><p>${V(`노면 화살표가 주황색이면 감속을 준비하고 빨간색에서 제동하세요. 8초 안에 클린 코너나 추월을 이어 가면 두 번째부터 니트로가 8씩 추가됩니다. 충돌하거나 코스를 벗어나면 연속 기록이 끊깁니다.`)}</p><p>${V(`앞차 뒤에서 ‘추월 준비’가 뜨면 2.5초 안에 부딪히지 않고 앞질러 보세요. 니트로가 25 충전되고 3초 동안 니트로 가속이 강해집니다.`)}</p><p>${V(`주황색 보급품으로 다른 차의 무기를 얻으세요.`)} ${S5?V(`무기 이름을 눌러`):mn===`en`?`Press `+g5(`weapon`):g5(`weapon`)+` 키로`} ${V(`고유 무기, 상점에서 장착한 특수 무기, 보급 무기 순으로 전환합니다. 특수 무기는 발사 종료 후 30초 동안 충전됩니다. 파괴되면 보급 무기를 잃습니다.`)}</p><p>${V(`레드록 패스와 아주르 코스트에서 경사로를 밟아 점프하세요. 교량은 시속 140km 이상을 권장합니다. 착지하면 니트로 15를 받습니다. 아이언 밸리의 360° 루프에서는 가속을 유지하세요.`)}</p></div>`)}else if(Q===`options`)a5.innerHTML=_7(`SETTINGS`,V(`설정`),`<div class="rows">
 ${[[`music`,V(`음악`)],[`sfx`,V(`효과음`)]].map(([e,t])=>`<label>${t}<input type="range" data-volume="${e}" value="${Z[e]}"><output>${Z[e]}</output></label>`).join(``)}
 <label>${V(`소리`)}<button data-go="mute">${Z.mute?V(`꺼짐`):V(`켜짐`)}</button></label>
 <label>${V(`화면 흔들림`)}<button data-go="shake">${Z.shake?V(`켜짐`):V(`꺼짐`)}</button></label>
 <label>${V(`그래픽 품질`)}<button data-go="quality">‹　${[V(`자동`),mn===`en`?`Low`:V(`성능`),V(`균형`),V(`고화질`)][Z.quality]}　›</button></label>
 <label>${V(`언어`)}<select id="language">${[[`auto`,V(`자동`)+(pn===`auto`?` · `+mn.toUpperCase():``)],[`ko`,V(`한국어`)],[`en`,`English`]].map(([e,t])=>`<option value="${e}" ${pn===e?`selected`:``}>${t}</option>`).join(``)}</select></label></div>`+m7(`guide`,`keys`,V(`조작 설정`))+V(`<a class="makingLink" href="/making-of/" target="_blank" rel="noopener">게임 소개 · 제작 노트 ↗</a>`));else if(Q===`pause`)a5.innerHTML=_7(`PAUSED`,V(`일시정지`),m7(`resume`,`next`,V(`계속하기`),!0)+m7(`start`,`retry`,V(`다시 시작`))+m7(`guide`,`keys`,V(`조작 설정`))+m7(`options`,`gear`,V(`설정`))+m7(`home`,`home`,V(`메인 메뉴`)),!1);else if(Q===`result`){let e=u7?T7===mf.length-1?V(E7?`챔피언 등극`:`최종 순위`):V(`라운드 결과`):V(w7===1?`우승`:`레이스 완주`);a5.innerHTML=_7(u7?`CHAMPIONSHIP　 /　 ROUND 0`+(T7+1):`FINISH　 /　 `+mf[T7][1],e,`<p>${or[$.difficulty]} · ${t9($.difficulty)}　${V(`/　클린 코너`)} ${$.player.clean}　${V(`·　추월`)} ${$.player.passes}　${V(`·　격파`)} ${$.player.destroyed}${$.bestChain>1?`　·　BEST ×`+$.bestChain:``}<br>${hn(w7)}　·　${u5.guest?V(`골드 보상은 회원 전용입니다`):`<b id="prize">+${cr(w7,$.difficulty)} ${V(`G 정산 중`)}</b>`}　·　${Tf($.player.finish)}　·　BEST LAP　${Tf(Math.min(...$.player.splits))} ${x7||S7?` ★`:``}</p>
 <div class="standings">${C7.map((e,t)=>`<div class="`+(e.id?``:`mine`)+`"><strong>`+(t+1)+`</strong><span>`+e.name+`</span>`+Tf(e.finish)+(u7?`　 `+e.points+` PTS`:``)+`</div>`).join(``)}</div>`+(u7&&T7<mf.length-1?m7(`cup`,`flag`,V(`다음 경기`),!0):m7(`start`,`retry`,V(`다시 달리기`),!0))+m7(`home`,`home`,V(`메인 메뉴`)),!1)}}function i9(){s7=c7=l7=0,d7.reset(),f7.reset(),vS=performance.now()+1200}function a9(){o7.resize([f7.pixels,884736,1536e3,8294400][Z.quality],d7.level,Z.quality)}function o9(){Q!==`loading`&&(Q===`garage`&&(o7.shopEdge=X(`.shop`).getBoundingClientRect().right/innerWidth),Q===`play`&&i9(),o7&&a9(),o7?.race&&document.body.classList.contains(`road`)&&!o7.inGarage&&o7.draw(0,!1))}function s9(e,t){if(e===`count`){p7.ping(t?440:990,.4,0,t?.14:.54);return}if(e===`overtake`){p7.event(e,t);return}if(e===`lap`){p7.event(`repair`);return}if([`land`,`loop`,`inverted`,`loopExit`,`recover`,`launch`].includes(e)){e===`land`&&(!t.c.id||Math.abs($.gap($.player,t.c))<55)&&o7.touchdown(t),t.c.id||(e===`recover`?p7.event(`repair`):p7.stunt(e,t));return}if(e===`finish`){t.c.id||p7.event(`pit`);return}if(e===`hit`&&t.kind===`burn`)return;o7.event(e,t);let n=t.c||t.owner;if(!(n&&Math.abs($.gap($.player,n))>75)){if((e===`activate`||e===`pickup`||e===`clean`||e===`jam`||e===`block`||e===`shift`)&&(n.id&&t.source!==$.player||p7.event(e,t),e===`block`&&n.id&&t.source===$.player&&i7(`BLOCK  `+t.amount,`#69dbff`)),e===`hit`&&t.source===$.player&&n.id&&(t.impact?r7(t):i7(`RAM  `+t.amount+`   `+n.name,`#fff4cb`)),e===`shed`&&!t.wheel&&(!n.id||Math.abs($.gap($.player,n))<21)&&p7.event(`shed`,t),e===`shed`&&t.source===$.player&&n.hp&&i7(n.name+V(`  /  외장 파손`),`#ff9a43`),e===`shot`){if(t.special){if(t.owner.id){if(!t.socket&&t.owner.special.shots===1){let e=Math.abs($.gap($.player,t.owner)),n=p7.play(t.special,.33/(1+e*.04),.93,!1,0,p7.fx,W((t.owner.x-$.player.x)*.11,-.8,.8));n&&n.src.stop(p7.ac.currentTime+1.25)}}else t.special===`swarm`&&!t.socket&&p7.preview(`swarm`);return}t.owner.id?p7.play({laser:`laser`,rail:`railLaunch`,pulse:`pulseLaunch`,rocket:`slug`,scatter:`report`,flame:`torchRoar`,twin:`bolt`,shell:`cannon`}[t.kind]||`punch`,(t.kind===`flame`?.021:.19)/(1+Math.abs($.gap($.player,n))*.052),.85+Math.random()*.36,!1,0,p7.fx,W((n.x-$.player.x)*.125,-.84,.84)):p7.event(t.kind,t)}e===`boost`&&!n.id&&p7.event(`boost`),e===`hit`&&(n.id?t.source===$.player&&t.impact&&(!$.nextHitSound||$.t>=$.nextHitSound)&&($.nextHitSound=$.t+.055,p7.event(`strike`,{...t,distance:t.impact.distanceTo($.pos($.player)),lateral:n.x-$.player.x})):p7.event(t.impact?`strike`:t.amount<9?`metal`:`damage`,t)),e===`wreck`&&(p7.event(`blast`,{dist:$.pos($.player).distanceTo($.pos(n)),lateral:n.x-$.player.x,kind:t.kind,tanker:n.spec?.style===`tank`}),t.source===$.player&&i7(n.name+(t.rewarded?`    `+V(`격파 부스트`):`    WRECKED`),t.rewarded?`#a9ff56`:`#ff7929`)),e===`impact`&&(t.rocket||t.kind===`shell`)&&t.p.distanceTo($.pos($.player))<95&&p7.event(`detonate`,{kind:t.kind,dist:t.p.distanceTo($.pos($.player)),lateral:t.p.clone().sub($.pos($.player)).dot($.track.at($.player.s).r)}),e===`respawn`&&!n.id&&p7.event(`repair`)}}function c9(e,t){if(Q=`staging`,eS(),document.body.className=`staging`,o5.hidden=!0,a5.hidden=!1,a5.innerHTML=`<section class="gridLoad"><small>0${e+1}　/　${mf[e][1]}</small><strong>${mf[e][0]}</strong><i></i><span>${or[Z.difficulty]}　·　${t9(Z.difficulty)}　${V(`/　출발 준비 중`)}</span></section>`,i5[e]){let t=new Image;t.className=`courseArtwork`,t.alt=``,t.decoding=`async`,t.fetchPriority=`high`,t.onload=()=>t.classList.add(`readyArt`),t.onerror=()=>t.remove(),a5.prepend(t),t.src=i5[e]}requestAnimationFrame(()=>requestAnimationFrame(()=>l9(e,t).catch(u9)))}async function l9(e,t){let n=function(e){return new D().loadAsync(new URL(Object.assign({"./sun-0.png":ua,"./sun-1.png":da,"./sun-2.png":fa,"./sun-3.png":pa,"./sun-4.png":ma,"./sun-5.png":ha})[`./sun-${e}.png`],import.meta.url).href).catch(()=>null)}(e),[r]=await Promise.all([sh(e,o7.gl),H?o7.loadCircuit():null]);if(Q===`staging`){u7=t,l7=s7=c7=0,T7=e,Z.course=e,w5(),m5=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``);try{if(!await wh())throw Error(`sync`);await fh(u5.handle,m5,e,Z.kit,Z.difficulty)}catch{a5.innerHTML=`<section class="gridLoad"><span>${V(`출발 등록 실패 · 연결을 확인해 주세요.`)}</span><button class="menu hot" data-go="start">${V(`다시 시도`)}</button><button class="menu" data-go="home">${V(`메인 메뉴`)}</button></section>`;return}$=new np(y7(e),Z.kit,s9,Math.random,3,u5.equipped,Z.difficulty),e7=null,n7?.cancel(),X(`#feedback`).textContent=``,b7.x=.5,b7.y=.41,a9(),await o7.start($,Z.color,n,r?.uploads),nS&&(nS.textContent=``),r9(`play`),_S()}}function u9(e){console.warn(`Grid setup failed`,e),document.body.className=Q=`staging`,a5.hidden=!1,o5.hidden=!0,a5.innerHTML=`<section class="gridLoad"><span>`+(mn===`en`?`Unable to load circuit.`:`코스를 불러오지 못했습니다.`)+`</span>`+m7(`select`,`retry`,V(`서킷 선택`),!0)+m7(`home`,`home`,V(`메인 메뉴`))+`</section>`}function d9(){if(!$.settle())return;C7=$.order,(w7=C7.indexOf($.player)+1)===1&&Z.wins++;let e=Z.records[T7]??={lap:1/0,race:1/0},t=Math.min(...$.player.splits);if(x7=$.player.finish<e.race,S7=t<e.lap,e.lap=Math.min(t,e.lap),e.race=Math.min($.player.finish,e.race),u7){let e=Z.cup.points;C7.forEach((t,n)=>t.points=e[t.id]+=[15,12,10,8,6,4,2,1][n]),Z.cup.round++,T7===mf.length-1&&(C7.sort((e,t)=>t.points-e.points),E7=!C7[0].id,Z.cup=null)}w5({id:m5,course:T7,kit:Z.kit,color:Z.color,cup:u7,place:w7,clean:$.player.clean,wrecks:$.player.destroyed,laps:$.player.splits.map(e=>Math.round(e*1e3)),standings:$.order.map(e=>({kit:e.kit,ms:Math.round((e.finish??$.t)*1e3)}))}),r9(`result`)}async function f9(e){if(!(e===`garage`&&u5?.guest)){if(e===`swapCar`&&u5?.guest)Z.kit=+(Z.kit===0),w5(),r9(`home`);else if(p7.unlock(),e!==`mute`&&p7.event(`select`),e===`logout`){if(u5.guest&&!confirm(V(`로그아웃하면 이 게스트로 다시 접속할 수 없습니다. 공개 기록은 남습니다. 로그아웃할까요?`))||!await wh())return;try{await ph(),location.reload()}catch{alert(V(`로그아웃하지 못했습니다. 다시 시도해 주세요.`))}}else if(e===`guide`)C5=Q,S5=x5,r9(`guide`);else if(e===`back`&&Q===`guide`)r9(C5);else if(e===`pcGuide`||e===`touchGuide`)S5=e===`touchGuide`,r9(`guide`);else if([`right`,`dragFire`,`resetLayout`].includes(e)){e===`resetLayout`?Object.assign(l5,yg()):l5[e]=!l5[e],bg(l5);let t=X(`.guideBody`).scrollTop;r9(Q),X(`.guideBody`).scrollTop=t}else if([`automatic`,`buttons`,`assist`].includes(e)){Z[e]=!Z[e],w5();let t=X(`.guideBody`).scrollTop;r9(Q),X(`.guideBody`).scrollTop=t}else if(e===`resetKeys`)Z.keys=dg(),w5(),r9(Q);else if(e===`start`)c9(T7,u7&&!!Z.cup);else if(e.startsWith(`track`))c9(Number(e[5]),!1);else if(e.startsWith(`level`)){Z.difficulty=Number(e[5]);for(let[e,t]of document.querySelectorAll(`.difficulty button`).entries())t.setAttribute(`aria-pressed`,e===Z.difficulty);w5()}else e===`cup`?(a7=`home`,r9(`cup`)):e===`cupStart`?(Z.cup??={round:0,points:Array(8).fill(0)},c9(Z.cup.round,!0)):e===`full`?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}):e===`back`?r9(a7):e===`resume`?r9(`play`):[`mute`,`shake`,`quality`].includes(e)?(e===`quality`?(Z.quality=(Z.quality+1)%4,l7=s7=c7=0,o9()):Z[e]=!Z[e],p7.apply(),w5(),Q!==`play`&&r9(Q)):(a7=Q===`staging`?`home`:Q,r9(e))}}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-bind]`);if(t){b5=b5===t.dataset.bind?null:t.dataset.bind;for(let e of document.querySelectorAll(`[data-bind]`))e.classList.toggle(`listening`,e.dataset.bind===b5),e.querySelector(`kbd`).textContent=e.dataset.bind===b5?V(`입력…`):g5(e.dataset.bind);X(`.bindingHelp span`).textContent=V(b5?`원하는 키를 누르세요 · ESC 취소`:`키를 눌러 변경 · 중복 시 서로 교환`);return}let n=e.target.closest(`[data-go]`)?.dataset.go;n&&f9(n)}),document.addEventListener(`change`,e=>{if(e.target.id!==`language`||Q!==`options`)return;let t=e.target.closest(`section`).scrollTop;yn(e.target.value),a7===`pause`&&(o7.items?.refreshLabels(),$.toast=0,X(`#feedback`).textContent=``,_S()),r9(`options`),X(`#language`).closest(`section`).scrollTop=t,X(`#language`).focus({preventScroll:!0})}),document.addEventListener(`input`,e=>{let t=e.target.dataset.layout;if(t===`size`||t===`lift`){l5[t]=e.target.valueAsNumber,e.target.nextElementSibling.value=l5[t]+`%`,bg(l5);return}let n=e.target.dataset.volume;if(!n)return;if(p7.unlock(),Z[n]=Number(e.target.value),e.target.nextElementSibling.value=Z[n],n===`steering`||n===`aimSpeed`)return w5();Z.mute=!1,p7.apply(),w5();let r=X(`[data-go=mute]`);r&&(r.textContent=V(`켜짐`))});var p9=X(`#pad [data-key=steer]`),m9=new Map,h9=-1/0;function g9(e){x5=e,v5.reset();let t=e&&Z.automatic;o5.classList.toggle(`touch`,e),o5.classList.toggle(`auto`,t),o5.classList.toggle(`arrows`,Z.buttons),o5.classList.toggle(`steerRight`,l5.right),o5.style.setProperty(`--pad-scale`,l5.size/100),o5.style.setProperty(`--pad-lift`,l5.lift/100);let n=X(`#pad [data-key=aim]`);n.querySelector(`span`).textContent=l5.dragFire?V(`밀어서 발사`):V(`밀어서 조준`),n.setAttribute(`aria-label`,l5.dragFire?V(`밀어서 조준하며 발사, 두 번 탭하면 중앙으로`):V(`밀어서 조준, 두 번 탭하면 중앙으로`)),o5.classList.remove(`slowing`),_5.automatic=t,_5.merge()}function _9(){b7.x=.5,b7.y=.41}function v9(){y5.look||$.fire($.player,o7.direction(b7.x,b7.y))}function y9(e){e===`weapon`&&t7(),e===`item`&&$.tryItem($.player),e===`rocket`&&!y5.look&&$.fire($.player,o7.direction(b7.x,b7.y,!0),!0),e===`center`&&_9(),e===`fire`&&v9()}addEventListener(`keydown`,e=>{if(Q!==`loading`&&Q!==`ending`){if(b5){if(e.repeat)return;if(e.preventDefault(),e.code!==`Escape`){if(!_g(Z.keys,b5,e.code)){X(`.bindingHelp span`).textContent=V(`문자 키를 선택하세요 · M은 음소거 전용`);return}w5()}r9(`guide`)}else if(e.code===`Escape`&&!e.repeat){if(X(`.shop`)?.inert)return;Q===`play`?f9(`pause`):Q===`pause`?f9(`resume`):[`select`,`cup`,`garage`,`guide`,`options`,`records`].includes(Q)&&f9(`back`)}else if(!(e.ctrlKey||e.metaKey||e.altKey)){if(Q===`play`||Q===`staging`){let t=mg(Z.keys,e.code);if(t){e.preventDefault(),e.repeat||Q!==`play`&&t!==`gas`||([`gas`,`brake`,`left`,`right`].includes(t)&&x5&&!m9.size&&g9(!1),_5.press(e.code,{[t]:!0}),Q===`play`&&y9(t));return}}if(!(e.target.matches(`input,select`)||e.repeat)&&(Q===`home`&&e.code===`Enter`&&!e.target.matches(`button`)&&f9(`select`),e.code===`KeyM`&&[`home`,`play`,`pause`].includes(Q)&&f9(`mute`),Q!==`play`&&[`ArrowDown`,`ArrowUp`].includes(e.code))){let t=[...document.querySelectorAll(`main button:not(.tool)`)];t.length&&t[(t.indexOf(document.activeElement)+(e.code===`ArrowDown`?1:-1)+t.length)%t.length].focus()}}}}),addEventListener(`keyup`,e=>_5.release(e.code)),addEventListener(`wheel`,e=>{if(Q!==`play`||e.ctrlKey||!e.deltaY)return;e.preventDefault();let t=performance.now();t-h9>170&&t7(),h9=t},{passive:!1});function b9(e,t){b7.x=W(e,.01,.99),b7.y=W(t,.01,.99)}function x9(){let e=y5.steer||0;p9.style.setProperty(`--travel`,e*155+`%`),p9.classList.toggle(`left`,e<0),p9.classList.toggle(`right`,e>0),p9.classList.toggle(`pressed`,y5.steer!==void 0),X(`#slide`).classList.toggle(`pressed`,!!y5.drift)}function S9(e,t){_5.press(e.pointerId,xg(e.clientX,e.clientY,t,Z)),Z.buttons&&e.type===`pointerdown`&&t.key===`steer`&&$.t>=0?v5.tapDirection(y5.steer):(t.drift||y5.steer!==v5.tap)&&v5.tapDirection(0),x9()}var C9=-1/0;function w9(){for(let e of T9){let t=e.dataset.key;e.classList.toggle(`pressed`,!!y5[t]&&(t!==`gas`||!_5.automatic))}}var T9=[...document.querySelectorAll(`#pad [data-key="gas"], #pad [data-key="boost"], #pad [data-key="brake"]`)];function E9(e){let t=m9.get(e.pointerId);t&&(m9.delete(e.pointerId),_5.release(e.pointerId),t.key===`aim`&&(t.button?.classList.remove(`shooting`),t.button?.style.removeProperty(`--dx`),t.button?.style.removeProperty(`--dy`),e.type===`pointerup`&&t.button&&!t.moved&&e.timeStamp-t.start<245?e.timeStamp-C9<305?(_9(),C9=-1/0):C9=e.timeStamp:C9=-1/0),t.button?.classList.toggle(`pressed`,Array.from(m9.values()).some(e=>e.button===t.button)),t.pedals&&w9(),t.box&&((e.type!==`pointerup`||y5.steer!==void 0)&&v5.tapDirection(0),x9()))}function eS(e=!1){C9=-1/0;for(let e of m9.keys())E9({pointerId:e});_5.reset(e),v5.reset(),o7&&(o7.drag=!1)}addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`&&!x5&&g9(!0),e.target.closest(`[data-go],input`)||(Q===`garage`&&!e.target.closest(`button,.shop`)&&(o7.drag=!0),Q!==`play`))return;let t=e.target.closest(`[data-key]`);if(!t&&e.target.closest(`#pad`)&&e.pointerType!==`mouse`){let n=9;for(let r of e.target.closest(`#pad`).querySelectorAll(`[data-key]`)){let i=r.getBoundingClientRect();if(!i.width)continue;let a=Math.hypot(Math.max(0,i.left-e.clientX,e.clientX-i.right),Math.max(0,i.top-e.clientY,e.clientY-i.bottom));a<n&&(n=a,t=r)}}if(!t&&e.pointerType===`mouse`)return;e.preventDefault();let n=t?.dataset.key||`aim`,r={button:t,key:n,x:e.clientX,y:e.clientY},i=t||o5;try{i.setPointerCapture(e.pointerId)}catch{}m9.set(e.pointerId,r),T9.includes(t)&&(r.pedals=T9.map(e=>({key:e.dataset.key,box:e.getBoundingClientRect()})).filter(e=>e.box.width)),n===`steer`||n===`drift`?(r.box=p9.getBoundingClientRect(),S9(e,r)):(t?.classList.add(`pressed`),(n===`aim`||n===`fire`)&&(r.originX=r.x,r.originY=r.y,r.start=r.time=e.timeStamp,n===`aim`)||(_5.press(e.pointerId,{[n]:!0}),r.pedals&&w9(),y9(n)))}),addEventListener(`mousedown`,e=>{if(!(Q!==`play`||e.target.closest(`button`)||e.sourceCapabilities?.firesTouchEvents)){if(e.preventDefault(),e.button===1)return _9();b9(e.clientX/innerWidth,e.clientY/innerHeight),e.button===2&&y9(`rocket`),e.button===0&&(_5.press(`mouse`,{fire:!0}),v9())}}),addEventListener(`mouseup`,e=>{e.button===0&&_5.release(`mouse`)}),addEventListener(`pointermove`,e=>{if(Q===`garage`&&o7.drag&&(o7.orbit-=e.movementX*.009,o7.lift=W(o7.lift+e.movementY*.003,.04,.64)),Q!==`play`)return;let t=m9.get(e.pointerId);if(t?.box)return S9(e,t);if(t?.pedals){let n=function(e,t,n){return n.find(({box:n})=>e>=n.left+4&&e<=n.right-4&&t>=n.top-6&&t<=n.bottom+6)}(e.clientX,e.clientY,t.pedals);n&&n.key!==t.key&&(t.key=n.key,_5.press(e.pointerId,{[t.key]:!0}),w9())}else if(t?.key===`fire`||t?.key===`aim`){let n=e.clientX-t.originX,r=e.clientY-t.originY;if(!t.moved&&Math.hypot(n,r)<3)return;t.moved=!0;let i=Cg(e.clientX-t.x,e.clientY-t.y,e.timeStamp-t.time,innerWidth,innerHeight,Z.aimSpeed,t.key===`fire`);b9(W(b7.x+i.x,.045,.955),W(b7.y+i.y,.13,.76)),t.key===`aim`&&t.button&&(l5.dragFire&&!t.shooting&&Math.hypot(n,r)>=11&&(t.shooting=!0,t.button.classList.add(`shooting`),_5.press(e.pointerId,{fire:!0}),v9()),t.button.style.setProperty(`--dx`,W(n,-32,32)+`px`),t.button.style.setProperty(`--dy`,W(r,-17,17)+`px`)),t.time=e.timeStamp,t.x=e.clientX,t.y=e.clientY}else!t&&e.pointerType===`mouse`&&!e.target.closest(`button`)&&b9(e.clientX/innerWidth,e.clientY/innerHeight)});for(let e of[`lostpointercapture`,`pointercancel`,`pointerup`])addEventListener(e,e=>{E9(e),e.type===`pointercancel`&&e.pointerType===`mouse`&&_5.release(`mouse`),o7&&(o7.drag=!1)});addEventListener(`contextmenu`,e=>{Q===`play`&&e.preventDefault()});function tS(){eS(),Q===`play`&&r9(`pause`),p7.update($,!1)}addEventListener(`blur`,tS),document.addEventListener(`visibilitychange`,()=>{document.hidden?(tS(),p7.ac?.suspend()):p7.ac?.resume()}),addEventListener(`resize`,o9),matchMedia(`(orientation: landscape)`).addEventListener(`change`,()=>{Q===`play`&&x5&&eS()}),X(`#pause`).innerHTML=c5(`pause`);var nS=H?document.createElement(`span`):null;nS&&(nS.id=`frameRate`,o5.append(nS));var rS=X(`#speed`);rS.innerHTML=`<i class="gear"></i> <b>000</b> KM/H<div class="velocity"><i></i></div><div class="revs"><i></i></div><div class="rocket"></div>`;var iS=X(`#speed .gear`),aS=X(`#speed b`),oS=X(`#speed .velocity i`),sS=X(`#speed .revs i`);function cS(e,t){let n=e.v<.2?`N`:String(e.gear),r=String(Math.round(t)).padStart(3,`0`);aS.textContent!==r&&(aS.textContent=r),iS.textContent!==n&&(iS.textContent=n),oS.style.transform=`scaleX(`+W(t/450)+`)`,sS.style.transform=`scaleX(`+W(e.rev)+`)`,rS.classList.toggle(`redline`,e.rev>.925),rS.classList.toggle(`slowing`,e.braking)}var lS={element:X(`#route`)},uS=X(`#status`);uS.innerHTML=`<div>${c5(`shield`)} HP <b></b></div><div class="bar"><div></div></div><div>${c5(`bolt`)}<span></span><kbd></kbd></div><div class="bar"><div></div></div>`;var dS=uS.querySelector(`b`),fS=uS.querySelector(`span`),pS=uS.querySelector(`kbd`),[mS,hS]=uS.querySelectorAll(`.bar div`);function gS(e,t){let n=e.hp+` / `+e.maxHP,r=e.wreckBoost>0?V(`격파 부스트`)+` `+e.wreckBoost.toFixed(1)+`s`:e.surge>0?`SURGE `+e.surge.toFixed(1):t?.ready?V(`추월 `)+t.remaining.toFixed(1):e.turbo&&e.boost<1?V(`지속 분사`):`NITRO`,i=g5(`boost`);dS.textContent!==n&&(dS.textContent=n),fS.textContent!==r&&(fS.textContent=r),pS.textContent!==i&&(pS.textContent=i),mS.style.transform=`scaleX(`+W(e.hp/e.maxHP)+`)`,hS.style.transform=`scaleX(`+W(e.boost/100)+`)`,mS.style.backgroundColor=e.hp>e.maxHP*.28?`#fff1dc`:`#ff4122`,hS.style.backgroundColor=e.wreckBoost>0||e.surge>0?`#a9ff56`:t?.ready?`#ffb343`:`#75e4ff`}function _S(){let e=$,t=e.player,n=e.rank;function r(e,t){let n=X(e);n.val!==t&&(n.innerHTML=t,n.val=t)}let i=(e,t)=>`<div class="bar"><div style="width:${Math.round(W(e)*100)}%;background:${t}"></div></div>`;r(`#score`,`<small>POSITION</small><b>${n}</b><strong> / 8</strong><div class="lap">LAP　${t.lap} / 3</div>`);let a=Tf(Math.min(Z.records[T7]?.lap??1/0,...t.splits));(lS.track!==T7||lS.best!==a)&&(lS.track=T7,lS.best=a,lS.element.innerHTML=`<small>${mf[T7][1]}</small>　<span></span> ${i(1,`#ff6b18`)}<div class="split">BEST　${a}</div>`,lS.clock=lS.element.querySelector(`span`),lS.fill=lS.element.querySelector(`.bar div`),lS.fill.style.transformOrigin=`left`),lS.clock.textContent=Tf(e.t),lS.fill.style.transform=`scaleX(`+W(t.s/e.goal)+`)`,gS(t,e.tow),cS(t,e.speed);let o=t.rockets+`/3`,s=t.rocket?(Math.ceil(t.rocket*10)/10).toFixed(1)+`s`:``;r(`#speed .rocket`,c5(`rocket`)+` ROCKET `+o+(s?` · `+s:``)+` <kbd>`+g5(`rocket`)+`</kbd>`);let c=e.toast?e.notice:t.ghost?V(`복귀 보호　`)+t.ghost.toFixed(1):t.hot?V(`주무기 과열`):t.drift?`DRIFT `+Math.round(t.charge*100)+`%`:t.surge>0?(t.turbo?`SURGE `:V(`니트로 강화 `))+t.surge.toFixed(1)+` s`:e.tow?.ready?V(`추월 준비　`)+e.tow.remaining.toFixed(1):t.turbo?`NITRO`:t.draft?`SLIPSTREAM`:e.track.at(t.s).dirt?[`GRAVEL`,`GRAVEL`,`GRAVEL`,`ICE`,`FOREST`,`SAND`][T7]:``,l=e.corner(t),u=t.item?s0[t.item]:[V(`빈 슬롯`),0xa0aab4],d=X(`#item`);d.style.color=`#`+u[1].toString(16),r(`#item`,c5({shield:`shield`,emp:`bolt`,repair:`wrench`}[t.item]||`shield`)+` `+u[0]+`<kbd>${g5(`item`)}</kbd>`),r(`#turn`,l&&l.distance<Math.max(83,t.v*2.34)&&e.t>0&&!t.dead?`<span class="${l.brake?`braking`:``}">${l.dir<0?`❮❮ `:``}${l.brake?V(`제동`):V(`코너`)}　${Math.round(l.speed*3.6)} <small>km/h</small> ${l.dir>0?` ❯❯`:``}</span> <em>${Math.max(0,Math.round(l.distance))} m</em>`:``),r(`#warning`,t.dead?``:t.off?V(`코스 이탈`):t.jam?`EMP　`+t.jam.toFixed(1):t.slide>.24?V(`접지력 상실`):t.shield?V(`실드 `)+t.shield+`　`+t.guard.toFixed(1)+`s`:t.burn?V(`엔진 화재`):t.charge>.52?V(`드리프트 가속 준비`):``);let f=x5?(Z.automatic?V(`자동 가속`):V(`가속 버튼 누르기`))+(Z.buttons?V(`　·　◀ ▶ 길게 눌러 회전`):V(`　·　좌우로 밀어 조향`)):V(`가속　`)+g5(`gas`)+` / ↑`;x5&&(o5.classList.toggle(`slowing`,v5.braking),r(`[data-key=rocket]`,V(`로켓`)+`<small>`+o+(s?` +`+s:``)+`</small>`)),c=t.v<2&&!t.dead?f:ir(e.track,t)||c;let p=e.chain&&!e.toast&&!t.dead&&!t.ghost&&!c?`CLEAN ×`+e.chain+`　`+Math.max(0,e.chainUntil-e.t).toFixed(1)+` s`:``;r(`#note`,e.t>1?c||p:``);let m=X(`#note`);m.classList.toggle(`streak`,!!e.chain&&!t.dead&&!t.ghost),e.chain&&m.style.setProperty(`--remaining`,W((e.chainUntil-e.t)/8)),r(`#start`,e.t<0?`<div class="lights">${[0,1,2].map(t=>`<i class="`+(sn(e.t)>t?`red`:``)+`"></i>`).join(``)}</div><span>${f}</span>`:e.t<.85?`GO!`:t.dead?`RESPAWN　`+t.dead.toFixed(1):``);let h=t.special,g=h?.recoil?V(` · 반동 −`)+Math.round(10*h.recoil.elapsed/h.recoil.duration)+`%`:``;X(`#weapon`).classList.toggle(`special`,!!h?.selected);let _=vf[t.weapon===t.pickupWeapon?_f[t.kit].weapon:t.pickupWeapon],v=x5?``:`<kbd>${g5(`weapon`)}</kbd>`,y=vf[t.weapon],b=y.name+(y.kind===`rail`?` `+t.railCells+`/`+y.capacity+(t.railTimer?` · `+(Math.ceil(t.railTimer*10)/10).toFixed(1)+`s`:``):y.rounds?` ×`+y.rounds:``);r(`#weapon`,h?.selected?h.spec.name+v+`<span>`+(h.active?h.active.toFixed(1)+V(`초`)+g:V(`발사 준비`))+`</span>`:b+(h||_?v:V(`<small>고유</small>`))+(_?`<small>⇄ `+_.name+`</small>`:``)+(h?`<span class="cool">`+h.spec.name+(h.cool?` · `+Math.ceil(h.cool)+V(`초`)+g:V(` · 준비`))+`</span>`:``));let x=X(`#damageReadout`);x.style.left=Math.min(b7.x*100+3.4,76)+`%`,x.style.top=b7.y*100-2.9+`%`;let S=X(`#sight`);S.hidden=!!(t.dead||t.ghost||t.jam||y5.look||e.t<0),S.style.setProperty(`--spread`,t.heat*1.9+`rem`),S.style.setProperty(`--heat`,t.heat*100+`%`);let C=S.hidden?null:o7.aimPoint(b7.x,b7.y),w=S.hidden?null:e.sight(o7.direction(b7.x,b7.y,!1,C)),T=S.hidden||!t.rockets?null:e.sight(o7.direction(b7.x,b7.y,!0,C),!0);S.dataset.rocket=T?T.shield?`shield`:`hit`:``,S.classList.toggle(`onTarget`,!!w),S.style.color=w?w.shield?`#33dcff`:`#ff232b`:t.hot?`#ffaa32`:`white`,S.dataset.target=w?w.shield?`shield`:`hit`:``,x5&&(o5.dataset.contact=S.dataset.target),S.style.left=b7.x*100+`%`,S.style.top=b7.y*100+`%`,X(`#map`).course!==e.track&&(X(`#map`).course=e.track,X(`#map`).innerHTML=e9(e.track,e.cars));for(let t of e.cars){let[n,r]=e.track.mapCoord(e.track.point(t.s,t.x)),i=X(`#dot`+t.id);i.setAttribute(`cx`,n),i.setAttribute(`cy`,r)}}var vS=0,yS=0,bS=0,xS=0;function SS(e){let t=(e-yS)/1e3;yS=e;let n=W(t,0,.085);if(Q===`play`){let r=$;(y5.aimLeft||y5.aimRight||y5.aimUp||y5.aimDown)&&b9(b7.x+(+!!y5.aimRight-!!y5.aimLeft)*n*.58*innerHeight/innerWidth,b7.y+(+!!y5.aimDown-!!y5.aimUp)*n*.58);let i=r.player.special;i?.active&&i.spec.id===`avenger`&&!y5.look&&i.aim.copy(o7.direction(b7.x,b7.y)),y5.fire&&!y5.look&&!r.player.gun&&!i?.active&&r.fire(r.player,o7.direction(b7.x,b7.y));let a=n;for(;a>0&&!r.player.finish;){let e=Math.min(a,.01);r.step(e,x5?v5.sample(r,y5,Z,e):y5),a-=e}if(o7.draw(n,Z.shake,y5.look),r.player.finish?(r9(`ending`),X(`#shade`).dataset.result=hn($.rank)+`　 /　 `+Tf($.player.finish),X(`#shade`).style.setProperty(`--fade`,0)):e-bS>32&&(_S(),bS=e),(H||!Z.quality)&&!document.hidden&&e>vS&&t>0&&t<.35&&(s7++,t>.025&&c7++,(l7+=t)>(H?1.05:2))){let t=s7/l7,n=r.t>=4,i=c7/s7;H?(nS.textContent=Math.round(t)+` FPS`,!Z.quality&&d7.sample(t,i,n)&&(a9(),vS=e+450)):f7.sample(t,i,n,o7.w*o7.h)&&(a9(),vS=e+450),s7=c7=l7=0}}else if(Q===`ending`){if($.player.runout<4.45){for(let e=n;e>0;e-=.01)$.step(Math.min(e,.01));o7.draw(n,Z.shake),X(`#shade`).style.setProperty(`--fade`,W(($.player.runout-4)/.45))}else d9()}else(Q===`garage`||Q===`home`||Q===`login`)&&(xS+=n,Q===`garage`&&!H||xS>=(H?.047:.032))&&(o7.showroom(xS,Q!==`garage`,Q===`login`),xS=0);p7.update($,Q===`play`||Q===`ending`&&!$.settling),requestAnimationFrame(SS)}function CS(){for(let e=0;e<(H?12:42);e++){let e=document.createElement(`i`);e.style.cssText=`left:`+Math.random()*100+`%;bottom:`+Math.random()*42+`%;animation-delay:-`+Math.random()*8+`s;animation-duration:`+(Math.random()*4+2)+`s;`,X(`#embers`).append(e)}}(function(){let e=[],t=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);for(;t.nextNode();){let n=t.currentNode,r=n.data.trim();Object.hasOwn(ln,r)&&e.push(()=>{n.data=V(r)})}for(let t of document.querySelectorAll(`[aria-label],meta[content]`)){let n=t.hasAttribute(`aria-label`)?`aria-label`:`content`,r=t.getAttribute(n);Object.hasOwn(ln,r)&&e.push(()=>t.setAttribute(n,V(r)))}_n(()=>{document.documentElement.lang=mn,document.querySelector(`meta[property="og:locale"]`).content=mn===`en`?`en_US`:`ko_KR`,e.forEach(e=>e())})})(),(async()=>{try{o7=new r5,Th();let[e]=await Promise.all([lh().catch(()=>(d5=V(`서버 연결을 확인하고 다시 시도해 주세요.`),{})),o7.init(),document.fonts.load(`100px Anton`),document.fonts.load(`700 60px "Barlow Condensed"`)]);CS(),e.guest&&e.handle?h5(e):(f5=e.legacy||e.handle||``,p5=!!e.legacy,r9(`login`)),o9(),requestAnimationFrame(SS)}catch(e){console.error(e),a5.textContent=V(`게임을 불러오지 못했습니다. 인터넷 연결과 브라우저 하드웨어 가속을 확인한 뒤 다시 시도해 주세요.`)}})();