/* Curated, reversible presentation translations. Never translate data or replace HTML. */
(function (global) {
  "use strict";
  const KO = Object.freeze({
    "About": "소개",
    "Work": "프로젝트",
    "Contact": "연락하기",
    "Home": "홈",
    "Back to work": "프로젝트로 돌아가기",
    "SNU ARCHITECTURE · '26": "서울대학교 건축학과 · 26학번",
    "Designing systems": "시스템을 설계합니다.",
    "across": "시장을 넘어,",
    "markets": "새로운 가능성으로.",
    "and software.": "소프트웨어와 함께.",
    "I'm Jongmin Park, an architecture student at Seoul National University. Outside school, I build personal and collaborative projects across quantitative finance, software, and apps.": "서울대학교에서 건축을 공부하는 박종민입니다. 교실 밖에서는 퀀트 금융과 소프트웨어, 앱을 만들며 새로운 가능성을 탐색합니다. 혼자서, 때로는 함께.",
    "Explore my work": "프로젝트 살펴보기",
    "View GitHub": "GitHub 보기",
    "CURRENT FOCUS": "지금 집중하는 일",
    "Independent Quant Development": "직접 만들고 검증하는 퀀트 시스템",
    "Research · Model · Build · Iterate": "탐구하고. 설계하고. 만들고. 개선하고.",
    "IN PROGRESS": "진행 중",
    "BASED IN SEOUL, KR": "서울에서 만들고 있습니다",
    "Scroll to discover": "아래로 더 살펴보기",
    "A student portfolio,": "배움은 계속됩니다.",
    "still being built.": "이곳의 기록도.",
    "This is not a polished archive of finished work. It is a growing record of the things I choose to explore outside the classroom.": "완성된 결과만 모아두지는 않았습니다. 교실 밖에서 궁금했던 것들, 직접 만들어본 것들. 그 과정을 차곡차곡 기록합니다.",
    "My interests move between quantitative systems, software, and apps—fields where structure, logic, and thoughtful design meet. I work independently and with teams, using ChatGPT as a development collaborator when useful.": "구조와 논리, 세심한 설계가 만나는 곳에 관심이 있습니다. 퀀트 시스템부터 소프트웨어와 앱까지. 혼자 또는 팀으로 작업하며, 필요할 때는 ChatGPT와 함께 개발합니다.",
    "EDUCATION": "학력",
    "Seoul National University": "서울대학교",
    "Architecture · '26 Cohort": "건축학과 · 26학번",
    "INTERESTS": "관심사",
    "Reading": "독서",
    "Mathematics": "수학",
    "Investment": "투자",
    "Classical Music": "클래식 음악",
    "Favorite books": "좋아하는 책",
    "Favorite works": "좋아하는 작품",
    "Favorite classical works": "좋아하는 클래식",
    "Currently reading": "읽는 중",
    "A History of Western Thought - Gunnar Skirbekk & Nils Gilje": "서양철학사 — 군나르 시르베크 · 닐스 길리에",
    "The Structure of Scientific Revolutions - Thomas S. Kuhn": "과학혁명의 구조 — 토마스 쿤",
    "Demian - Hermann Hesse": "데미안 — 헤르만 헤세",
    "Anna Karenina - Leo Tolstoy": "안나 카레니나 — 레프 톨스토이",
    "The Death of Ivan Ilyich - Leo Tolstoy": "이반 일리치의 죽음 — 레프 톨스토이",
    "White Nights - Fyodor Dostoevsky": "백야 — 표도르 도스토옙스키",
    "Crime and Punishment - Fyodor Dostoevsky": "죄와 벌 — 표도르 도스토옙스키",
    "The Brothers Karamazov - Fyodor Dostoevsky": "카라마조프가의 형제들 — 표도르 도스토옙스키",
    "Discourse on the Method - René Descartes": "방법서설 — 르네 데카르트",
    "Silent Spring - Rachel Carson": "침묵의 봄 — 레이첼 카슨",
    "Dune (Volumes 1 & 2) - Frank Herbert": "듄 1·2 — 프랭크 허버트",
    "Aesthetic Odyssey - Jin Jung-kwon": "미학 오디세이 — 진중권",
    "The Count of Monte Cristo - Alexandre Dumas": "몬테크리스토 백작 — 알렉상드르 뒤마",
    "The Great Gatsby - F. Scott Fitzgerald": "위대한 개츠비 — F. 스콧 피츠제럴드",
    "Journey to Mujin - Kim Seung-ok": "무진기행 — 김승옥",
    "Faust - Johann Wolfgang von Goethe": "파우스트 — 요한 볼프강 폰 괴테",
    "Brave New World - Aldous Huxley": "멋진 신세계 — 올더스 헉슬리",
    "A Stray Bullet - Lee Beom-seon": "오발탄 — 이범선",
    "The Three-Body Problem - Liu Cixin": "삼체 — 류츠신",
    "Entropy: A New World View - Jeremy Rifkin & Ted Howard": "엔트로피 — 제러미 리프킨 · 테드 하워드",
    "One Up on Wall Street - Peter Lynch & John Rothchild": "전설로 떠나는 월가의 영웅 — 피터 린치 · 존 로스차일드",
    "The Little Book of Common Sense Investing - John C. Bogle": "모든 주식을 소유하라 — 존 C. 보글",
    "The Prince - Niccolò Machiavelli": "군주론 — 니콜로 마키아벨리",
    "The Moon and Sixpence - W. Somerset Maugham": "달과 6펜스 — 서머싯 몸",
    "Of Human Bondage - W. Somerset Maugham": "인간의 굴레에서 — 서머싯 몸",
    "The Stranger - Albert Camus": "이방인 — 알베르 카뮈",
    "A Portrait of Youthful Days - Yi Mun-yol": "젊은 날의 초상 — 이문열",
    "Snow Country - Yasunari Kawabata": "설국 — 가와바타 야스나리",
    "The Unbearable Lightness of Being - Milan Kundera": "참을 수 없는 존재의 가벼움 — 밀란 쿤데라",
    "Pride and Prejudice - Jane Austen": "오만과 편견 — 제인 오스틴",
    "The Square - Choi In-hun": "광장 — 최인훈",
    "Core Logic: Logical Inference and Proof Techniques - Lee Byeong-deok": "코어 논리학 — 이병덕",
    "Wings - Yi Sang": "날개 — 이상",
    "Piano Concerto No. 2 - Sergei Rachmaninoff": "피아노 협주곡 제2번 — 세르게이 라흐마니노프",
    "Piano Concerto No. 3 - Sergei Rachmaninoff": "피아노 협주곡 제3번 — 세르게이 라흐마니노프",
    "Symphony No. 2 - Sergei Rachmaninoff": "교향곡 제2번 — 세르게이 라흐마니노프",
    "Symphony No. 5 - Pyotr Ilyich Tchaikovsky": "교향곡 제5번 — 표트르 차이코프스키",
    "Symphony No. 6 - Pyotr Ilyich Tchaikovsky": "교향곡 제6번 ‘비창’ — 표트르 차이코프스키",
    "Symphony No. 2 - Jean Sibelius": "교향곡 제2번 — 장 시벨리우스",
    "Serenade for Strings - Antonín Dvořák": "현을 위한 세레나데 — 안토닌 드보르자크",
    "Waltzes - Johann Strauss II": "왈츠 모음 — 요한 슈트라우스 2세",
    "Piano Concerto - Robert Schumann": "피아노 협주곡 — 로베르트 슈만",
    "Sposalizio - Franz Liszt": "혼례 — 프란츠 리스트",
    "Liebesträum No. 3 - Franz Liszt": "사랑의 꿈 제3번 — 프란츠 리스트",
    "Piano Sonata No. 4 - Alexander Scriabin": "피아노 소나타 제4번 — 알렉산드르 스크랴빈",
    "Valse, Op. 38 - Alexander Scriabin": "왈츠 작품 38 — 알렉산드르 스크랴빈",
    "Selected work": "직접 만든 것들",
    "Experiments,": "전시보다 실험.",
    "not exhibits.": "결과보다 가능성.",
    "Projects will be added as they become ready to share. For now, this page shows where the work is heading.": "공유할 준비가 된 프로젝트를 하나씩 더합니다. 지금은, 제가 향하고 있는 방향을 만나보세요.",
    "Active project": "개발 중",
    "Independent": "개인 프로젝트",
    "An independent exploration of quantitative ideas—from forming a hypothesis to modeling, testing, and building usable tools. Developed by me with ChatGPT as a coding and research collaborator.": "하나의 가설에서 시작해, 모델을 만들고 검증하고 실제로 쓸 수 있는 도구로 연결합니다. ChatGPT를 개발·리서치 협업 도구로 활용하며 직접 만들어가는 퀀트 프로젝트입니다.",
    "In development": "개발 중",
    "A public observatory for completed paper trades, portfolio returns, realized edge, drawdown, costs, positions, and risk statistics—while the algorithm and its internal signals remain private.": "모의 체결부터 수익률과 리스크까지. 포트폴리오의 움직임을 공개하고 관찰합니다. 알고리즘과 내부 신호는 비공개로 유지합니다.",
    "Paper trading": "모의매매",
    "Performance": "성과",
    "Risk": "리스크",
    "View project": "자세히 보기",
    "Living record": "계속되는 기록",
    "Three milestones: the data foundation, private model research, and the move to live paper trading.": "데이터의 기반을 다지고, 모델을 연구하고, 실시간 모의매매로 나아가기까지. 세 번의 전환점을 기록합니다.",
    "Build log": "개발 기록",
    "Decisions": "선택",
    "Lessons": "배운 점",
    "Read the record": "기록 살펴보기",
    "Essays": "에세이",
    "Essays — Jongmin Park": "에세이 — 박종민",
    "Introduction": "서론",
    "Questions": "질문들",
    "Essays and questions on artificial intelligence, art, and the future of human society.": "인공지능과 예술, 그리고 미래 사회에서 인간이 어떻게 살아갈지에 관한 글과 질문입니다.",
    "Essay contents": "에세이 목차",
    "New essays will appear here.": "새 글을 준비 중입니다.",
    "Back to contents": "목차로 돌아가기",
    "Future research": "다음 연구",
    "New research tools and experiments will be added as the quant development stack continues to grow.": "퀀트 시스템이 한 걸음 나아갈 때마다 새로운 도구와 실험을 더해갑니다.",
    "Research": "연구",
    "Software": "소프트웨어",
    "AI-assisted": "AI와 함께",
    "Future archive": "앞으로의 기록",
    "Software & Apps": "소프트웨어와 앱",
    "Personal and group projects outside school will live here as they move from experiments into work worth sharing.": "작은 실험이 공유할 만한 결과가 될 때. 교실 밖에서 혼자, 또 함께 만든 프로젝트를 이곳에 담습니다.",
    "Apps": "앱",
    "Team projects": "팀 프로젝트",
    "COMING": "곧",
    "SOON": "만나요",
    "Let's build something": "함께 만들어갈",
    "worth exploring.": "새로운 가능성.",
    "Interested in an idea, an experiment, or a collaboration? Find my work online or get in touch directly.": "떠오른 아이디어, 해보고 싶은 실험, 함께할 프로젝트가 있다면. 편하게 연락해주세요.",
    "White mode": "라이트 모드",
    "Use a light palette across every page": "모든 페이지를 밝은 테마로",
    "DESIGNED FOR THE WEB · SEOUL": "서울에서, 웹을 위해",
    "QUANT DEVELOPMENT · SEOUL": "퀀트 개발 · 서울",
    "Jongmin Park — Portfolio": "박종민 — 포트폴리오",
    "Jongmin Park — SNU Architecture '26 student building independent projects across quant, software, and apps.": "서울대학교 건축학과 26학번 박종민. 퀀트와 소프트웨어, 앱을 만들며 가능성을 탐색합니다.",
    "Architecture student exploring quant, software, and apps.": "건축을 공부하며 퀀트와 소프트웨어, 앱을 탐구합니다.",
    "Jongmin Park — home": "박종민 — 홈",
    "Primary navigation": "주요 메뉴",
    "Main navigation": "주요 메뉴",
    "Current focus: independent quantitative development": "현재 집중 분야: 개인 퀀트 개발",
    "Contact links": "연락처 링크",
    "Visit Jongmin Park on Instagram": "박종민의 Instagram 방문",
    "Email Jongmin Park at jongmin4043@snu.ac.kr": "jongmin4043@snu.ac.kr로 이메일 보내기",
    "Open the Quant Live Lab project page": "Quant Live Lab 자세히 보기",
    "Open the Quant Development Footprint page": "Project Footprint 자세히 보기",
    "Open the Upcoming quant projects page": "앞으로의 퀀트 프로젝트 보기",
    "Background music": "배경 음악",
    "Play background music": "배경 음악 재생",
    "Pause background music": "배경 음악 일시 정지",
    "Cancel loading music": "음악 불러오기 취소",
    "Background music volume": "배경 음악 음량",
    "Recording credits": "연주·녹음 정보",
    "Tchaikovsky": "차이코프스키",
    "Symphony No. 5 · III. Valse": "교향곡 제5번 · 3악장 왈츠",
    "Symphony No. 5 in E minor, Op. 64": "교향곡 제5번 마단조, 작품 64",
    "III. Valse: Allegro moderato": "제3악장. 왈츠: 알레그로 모데라토",
    "Pyotr Ilyich Tchaikovsky": "표트르 일리치 차이코프스키",
    "DuPage Symphony Orchestra": "듀페이지 심포니 오케스트라",
    "Barbara Schubert, conductor": "바버라 슈베르트 지휘",
    "Recorded October 18, 2008.": "2008년 10월 18일 녹음.",
    "Original recording ↗": "원본 녹음 ↗",
    "Recording details ↗": "녹음 정보 ↗",
    "Unmodified recording, streamed from Internet Archive.": "원본을 편집하지 않고 Internet Archive에서 스트리밍합니다.",
    "Play a little music": "음악과 함께, 잠시",
    "Volume": "음량",
    "Paused": "일시 정지",
    "Now playing": "재생 중",
    "Loading music…": "음악을 불러오는 중…",
    "Buffering…": "잠시 기다려주세요…",
    "Connection timed out. Tap play to retry.": "연결이 지연되고 있습니다. 재생을 눌러 다시 시도해주세요.",
    "Playback blocked. Tap play to retry.": "재생을 눌러 음악을 시작해주세요.",
    "Audio unavailable. Tap play to retry.": "음악을 불러오지 못했습니다. 재생을 눌러 다시 시도해주세요.",
    "Project Footprint — Jongmin Park": "Project Footprint — 박종민",
    "Three milestones in Jongmin Park's quant project: reliable data, private model research, and live paper trading.": "데이터 기반부터 비공개 모델 연구, 실시간 모의매매까지. 박종민 퀀트 프로젝트의 세 가지 전환점.",
    "Project record · 2026—ongoing": "프로젝트 기록 · 2026년부터 지금까지",
    "Three milestones in building a private quant research system and a public paper-trading observatory.": "비공개 퀀트 연구 시스템과 공개 모의매매 대시보드. 두 공간을 만들어온 세 가지 전환점입니다.",
    "Selected milestones": "주요 전환점",
    "From data": "데이터에서",
    "to decisions.": "의사결정으로.",
    "Build a reliable data foundation.": "시작은, 믿을 수 있는 데이터.",
    "What began with market charts grew into historical data collection and storage. Missing sessions and inconsistent feeds made data quality the first priority.": "시장 차트에서 시작된 관심은 과거 데이터를 수집하고 보관하는 일로 이어졌습니다. 누락된 거래일과 들쭉날쭉한 데이터. 가장 먼저 다듬어야 할 것은 데이터의 품질이었습니다.",
    "Develop and test models privately.": "가설을 모델로. 모델을 검증으로.",
    "A private backtester supports model search, chronological validation, trading costs and risk limits. Research results guide iteration; they do not establish live profitability.": "비공개 백테스터로 모델을 탐색하고 시간순 검증, 거래 비용, 리스크 한도를 확인합니다. 연구 결과는 다음 개선을 위한 단서입니다. 실전 수익을 입증하는 것은 아닙니다.",
    "Observe the model in live markets.": "이제, 실제 시장에서 관찰할 때.",
    "Live Lab adds IBKR market-data support and a persistent virtual portfolio. Historical replay is labelled separately from observed paper trading, while model internals remain private. Operational and strategy validation continue.": "Live Lab에 IBKR 시장 데이터와 상태가 유지되는 가상 포트폴리오를 연결했습니다. 과거 데이터 재현과 실시간 모의매매는 명확하게 구분하고, 모델 내부는 공개하지 않습니다. 운영과 전략 검증은 계속됩니다.",
    "Explore": "살펴보기",
    "Upcoming Quant Projects — Jongmin Park": "앞으로의 퀀트 프로젝트 — 박종민",
    "Upcoming quantitative development projects by Jongmin Park.": "박종민의 다음 퀀트 프로젝트를 위한 공간입니다.",
    "Upcoming": "다음의",
    "Projects.": "가능성.",
    "A reserved space for the next quantitative research tool or experiment. Its concept, scope, and documentation will be defined through future discussions.": "다음 퀀트 도구와 실험을 위한 자리입니다. 무엇을 만들고, 어디까지 탐구할지. 앞으로 하나씩 정해갑니다.",
    "Category": "분야",
    "Future quant research": "다음 퀀트 연구",
    "Status": "상태",
    "Not yet defined": "구상 중",
    "Documentation": "문서",
    "Reserved": "준비 중",
    "An open space,": "아직 비어 있기에,",
    "for what comes next.": "더 넓은 가능성.",
    "This page intentionally remains open. Once the next project is selected, its explanation and development record can grow here.": "지금은 여백으로 남겨둡니다. 다음 프로젝트가 정해지면, 그 이야기와 개발 과정을 이곳에 채워갑니다.",
    "Project concept": "프로젝트 구상",
    "The idea, motivation, and intended outcome.": "아이디어와 시작한 이유, 이루고 싶은 것.",
    "Research question": "탐구할 질문",
    "The market behavior or system to be explored.": "새롭게 살펴볼 시장의 움직임과 시스템.",
    "Development plan": "개발 계획",
    "The proposed workflow, milestones, and validation.": "만드는 과정과 주요 단계, 검증 방법.",
    "To define": "준비 중",
    "Return": "돌아가기",
    "All projects": "모든 프로젝트",
    "Quant Live Lab — Jongmin Park": "Quant Live Lab — 박종민",
    "Live ETF charts, completed virtual trades and the private Quant Live Lab portfolio.": "실시간 ETF 차트와 모의 체결, Quant Live Lab의 가상 포트폴리오를 확인하세요.",
    "LIVE RESEARCH / VIRTUAL CAPITAL": "실시간 연구 / 가상 자금",
    "A virtual portfolio observed in live markets. Hover over or select a trade marker to inspect a completed paper execution.": "실제 시장에서 관찰하는 가상 포트폴리오. 거래 마커에 커서를 올리거나 눌러 모의 체결 내역을 확인하세요.",
    "Checking connection": "연결 확인 중",
    "No updates recorded yet": "아직 업데이트가 없습니다",
    "Internal paper trading with no broker orders. Live performance is never generated from synthetic data.": "브로커에 주문을 전송하지 않는 내부 모의매매입니다. 실시간 성과를 가상으로 만들어 표시하지 않습니다.",
    "Paper portfolio statistics": "모의 포트폴리오 통계",
    "Waiting for an evaluated model and the private engine connection.": "검증된 모델과 비공개 엔진의 연결을 기다리고 있습니다.",
    "RETROSPECTIVE SIMULATION + OBSERVED PAPER": "과거 데이터 시뮬레이션 + 실시간 모의매매",
    "Historical replay. Observed Live Lab.": "과거를 재현하고. 현재를 관찰하고.",
    "Start replays the available historical dataset.": "시작을 누르면 사용 가능한 과거 데이터를 재현합니다.",
    "Historical replay start": "과거 데이터 재현 시작",
    "Observed Live Lab start": "실시간 관찰 시작",
    "Historical replay · retrospective simulation": "과거 데이터 재현 · 사후 시뮬레이션",
    "Observed live paper trading": "실시간 모의매매 관찰",
    "Dashed line: data gap · returns not estimated": "점선: 데이터 공백 · 수익률을 추정하지 않음",
    "Full linked history": "전체 연결 기록",
    "Zoom to live period": "실시간 구간 보기",
    "Historical replay applies the currently selected model retrospectively. It is neither past live performance nor an independent test. Replay assumes later-open fills; observed paper trading uses live quotes. The chart links the two return series as an index starting at 100. Account statistics and the trade log cover the observed Live Lab period only. Historical cash and positions are not carried into the live paper account.": "과거 데이터 재현은 현재 선택한 모델을 과거에 적용한 사후 시뮬레이션입니다. 과거의 실시간 성과나 독립적인 검증을 의미하지 않습니다. 재현 구간은 이후 봉의 시가 체결을 가정하고, 실시간 모의매매는 실시간 호가를 사용합니다. 차트는 두 수익률 시계열을 100에서 시작하는 지수로 연결합니다. 계좌 통계와 거래 내역에는 실제 관찰한 Live Lab 구간만 포함됩니다. 과거 재현의 현금과 보유 종목은 실시간 모의 계좌로 이어지지 않습니다.",
    "MARKET & EXECUTIONS": "시장과 체결",
    "Four views. One portfolio.": "네 개의 차트. 하나의 포트폴리오.",
    "Drag to pan · Scroll to zoom · Green: buy / Pink: sell · Exchange time: America/New_York": "드래그로 이동 · 스크롤로 확대·축소 · 초록: 매수 / 분홍: 매도 · 거래소 시간: America/New_York",
    "DAILY RESEARCH": "매일의 연구",
    "Evaluation and model updates": "검증과 모델 업데이트",
    "No daily comparison has completed yet.": "아직 일별 비교가 완료되지 않았습니다.",
    "New models must pass comparative validation before becoming eligible on a future trading day. A switch waits until there are no open positions or pending orders.": "새 모델은 비교 검증을 통과한 뒤 이후 거래일부터 적용할 수 있습니다. 보유 포지션과 대기 주문이 모두 정리된 다음 모델을 전환합니다.",
    "CURRENT ALLOCATION": "현재 자산 배분",
    "Holdings": "보유 종목",
    "COMPLETED PAPER FILLS": "완료된 모의 체결",
    "Trade log": "거래 내역",
    "Time (New York)": "시간 (뉴욕)",
    "Symbol": "종목",
    "Side": "구분",
    "Quantity": "수량",
    "Price USD": "가격 (USD)",
    "Fees USD": "비용 (USD)",
    "Buy": "매수",
    "Sell": "매도",
    "Administrator controls": "관리자 설정",
    "Only an authorized administrator can upload models and start or stop the engine. Model structure and coefficients are never sent to visitors.": "권한이 있는 관리자만 모델을 업로드하고 엔진을 시작하거나 중지할 수 있습니다. 모델의 구조와 계수는 방문자에게 전송되지 않습니다.",
    "Administrator email": "관리자 이메일",
    "Password": "비밀번호",
    "Sign in": "로그인",
    "Sign out": "로그아웃",
    "Backtester model export JSON": "백테스터에서 내보낸 모델 JSON",
    "Initial virtual capital (USD)": "초기 가상 자금 (USD)",
    "Trading session": "거래 세션",
    "Regular session": "정규장",
    "Pre-market, regular and after-hours": "프리마켓 · 정규장 · 애프터마켓",
    "I have reviewed this model's backtest results and input interval.": "이 모델의 백테스트 결과와 입력 주기를 확인했습니다.",
    "I confirm the paper cost assumptions: $0.0035 per share, $0.35 minimum per order, a 0.00206% fee on sell value, and 2 bps additional slippage. These are research assumptions, not a current IBKR fee quote.": "모의 비용 가정을 확인합니다. 주당 $0.0035, 주문당 최소 $0.35, 매도 금액의 0.00206%, 추가 슬리피지 2 bps. 이는 연구용 가정이며 현재 IBKR 수수료 안내가 아닙니다.",
    "For extended hours, I have separately evaluated the model and cost assumptions for those sessions.": "시간외 거래에 대해 해당 세션의 모델과 비용 가정을 별도로 검증했습니다.",
    "Start / resume paper trading": "모의매매 시작 / 재개",
    "Start preserves the account and replays available history once per campaign, covering up to two years. Stopping cancels an unfinished replay; resuming retries it.": "시작 시 기존 계좌를 유지하고 캠페인마다 최대 2년의 사용 가능한 과거 데이터를 한 번 재현합니다. 중지하면 진행 중인 재현을 취소하고, 재개하면 다시 시도합니다.",
    "Stop paper trading": "모의매매 중지",
    "Stage a model for a future trading day": "이후 거래일에 적용할 모델 예약",
    "I have the required rights to display and redistribute this market data publicly.": "이 시장 데이터를 공개하고 재배포하는 데 필요한 권한을 보유하고 있습니다.",
    "Apply public market-data settings": "시장 데이터 공개 설정 적용",
    "INTERNAL PAPER · NO BROKER ORDERS": "내부 모의매매 · 브로커 주문 없음",
    "The private engine has not connected yet.": "아직 비공개 엔진이 연결되지 않았습니다.",
    "Engine updates have stopped. These are the last recorded values, not current live performance.": "엔진 업데이트가 중단되었습니다. 마지막으로 기록된 값이며, 현재의 실시간 성과가 아닙니다.",
    "Public market-data display is awaiting authorization. The four charts update automatically once the engine is connected and publication is enabled.": "시장 데이터 공개 승인을 기다리고 있습니다. 엔진이 연결되고 공개가 허용되면 네 개의 차트가 자동으로 업데이트됩니다.",
    "Internal paper trading · IBKR market data · No broker orders · Markers show completed virtual fills only.": "내부 모의매매 · IBKR 시장 데이터 · 브로커 주문 없음 · 마커는 완료된 가상 체결만 표시",
    "Portfolio NAV": "포트폴리오 순자산",
    "Net return": "순수익률",
    "Cash balance": "현금 잔고",
    "Max Drawdown": "최대 낙폭",
    "Fills / orders": "체결 / 주문",
    "Total trading costs": "총 거래 비용",
    "Realized P&L": "실현 손익",
    "Unrealized P&L": "미실현 손익",
    "Waiting for available history": "사용 가능한 과거 데이터를 기다리는 중",
    "Not started": "시작 전",
    "Historical replay pending": "과거 데이터 재현 대기 중",
    "Replaying historical paper trades": "과거 모의매매 재현 중",
    "Historical replay complete": "과거 데이터 재현 완료",
    "Historical replay failed · Live account preserved": "과거 데이터 재현 실패 · 실시간 계좌는 유지됩니다",
    "Historical replay cancelled · Select Start to retry": "과거 데이터 재현 취소 · 시작을 눌러 다시 시도하세요",
    "Select Start to load replay and live history.": "시작을 누르면 과거 재현과 실시간 기록을 불러옵니다.",
    "Live start": "실시간 시작",
    "Waiting for market data": "시장 데이터 대기 중",
    "Waiting for real market data": "실제 시장 데이터를 기다리는 중",
    "Waiting for market-data publication and the engine connection.": "시장 데이터 공개와 엔진 연결을 기다리고 있습니다.",
    "Drag to pan · Scroll to zoom · Hover or select trade markers": "드래그로 이동 · 스크롤로 확대·축소 · 거래 마커를 눌러 자세히 보기",
    "No market bars have been collected yet.": "아직 수집된 시장 데이터가 없습니다.",
    "Waiting for connection / check settings": "연결 대기 중 / 설정을 확인해주세요",
    "Public Supabase connection settings are required.": "공개 Supabase 연결 설정이 필요합니다.",
    "The live database schema must be installed.": "실시간 데이터베이스 스키마를 설치해주세요.",
    "Check your sign-in and administrator permissions.": "로그인 상태와 관리자 권한을 확인해주세요.",
    "Server request failed": "서버 요청을 처리하지 못했습니다",
    "This account is not an authorized administrator.": "관리자 권한이 없는 계정입니다.",
    "Administrator signed in": "관리자로 로그인했습니다",
    "Signed out.": "로그아웃했습니다.",
    "Administrator sign-in is required.": "관리자 로그인이 필요합니다.",
    "Model JSON must be no larger than 8 MB.": "모델 JSON은 8 MB 이하여야 합니다.",
    "Model loaded locally. It is uploaded only when you start or stage it.": "모델을 이 기기에서 불러왔습니다. 시작하거나 예약할 때만 업로드됩니다.",
    "Select an evaluated model JSON first.": "먼저 검증된 모델 JSON을 선택해주세요.",
    "Check the initial capital.": "초기 자금을 확인해주세요.",
    "Select a candidate model JSON.": "후보 모델 JSON을 선택해주세요.",
    "Performance chart setup required · Run Install-Live-History.cmd, then check again.": "성과 차트 설정이 필요합니다. Install-Live-History.cmd를 실행한 뒤 다시 확인해주세요.",
    "Performance chart range": "성과 차트 구간",
    "Candle interval": "분봉 주기",
    "Linked performance index starting at 100, distinguishing retrospective replay from observed paper trading": "100에서 시작하는 연결 성과 지수. 과거 재현과 실시간 모의매매를 구분합니다",
  });

  const normalize = (text) => text.replace(/\s+/g, " ").trim();
  function translate(text, language) {
    if (language !== "ko" || typeof text !== "string" || !text.trim()) return text;
    const key = normalize(text);
    if (Object.prototype.hasOwnProperty.call(KO, key)) {
      return text.replace(/\S[\s\S]*\S|\S/, KO[key]);
    }
    if (/^\d+ fills$/.test(key)) return key.replace(" fills", "건 체결");
    if (key.startsWith("Last updated ")) return "마지막 업데이트 " + key.slice(13);
    if (/^(UPRO|SPXU|TQQQ|SQQQ) live candlestick chart and paper executions$/.test(key)) {
      return key.split(" ")[0] + " 실시간 캔들 차트와 모의 체결";
    }
    // Financial metrics, tickers, timestamps, API status codes and model IDs stay in English.
    // Translate known UI fragments in generated summaries without touching their values.
    const fragments = [
      ["Historical replay · retrospective simulation", "과거 데이터 재현 · 사후 시뮬레이션"],
      ["Observed live paper trading", "실시간 모의매매 관찰"],
      ["Initial virtual capital ", "초기 가상 자금 "],
      ["Model version ", "모델 버전 "],
      ["Simulated executions only.", "가상 체결만 포함됩니다."],
      ["Price private / pending", "가격 비공개 / 대기 중"],
      [" shares", "주"],
      ["Historical replay pending", "과거 데이터 재현 대기 중"],
      ["Historical replay ", "과거 데이터 재현 "],
      ["Observed live return ", "실시간 모의 수익률 "],
      ["Linked performance index ", "연결 성과 지수 "],
      ["Linked index ", "연결 지수 "],
      [" (starting at 100)", " (100에서 시작)"],
      ["Includes a data gap between replay and live start", "과거 재현과 실시간 시작 사이에 데이터 공백이 있습니다"],
      ["Risk limit reached", "리스크 한도 도달"],
      ["Daily paper return ", "일별 모의 수익률 "],
      ["Return ", "수익률 "], ["Fills ", "체결 "],
      ["Candidate ", "후보 모델 "], ["Incumbent ", "기존 모델 "],
      ["Model input interval ", "모델 입력 주기 "],
      ["Check the seed dataset settings", "초기 데이터 설정을 확인해주세요"],
      ["Model switch queued for a future trading day", "이후 거래일에 모델 전환 예약됨"],
      ["No model switch queued", "예약된 모델 전환 없음"],
      ["Latest data fault ", "최근 데이터 오류 "],
      ["Check the historical chart database setup or connection", "과거 차트 데이터베이스 설정과 연결을 확인해주세요"],
      ["Command received: ", "명령 접수: "],
      ["The engine will mark it DONE or REJECTED after processing.", "엔진 처리 후 DONE 또는 REJECTED로 표시됩니다."],
      [" Buy ", " 매수 "], [" Sell ", " 매도 "],
      ["Price ", "가격 "], ["Fees ", "비용 "], ["Paper order #", "모의 주문 #"],
    ];
    return fragments.reduce((value, [en, ko]) => value.split(en).join(ko), text);
  }

  // Pure translation behavior is testable without a browser or network.
  if (typeof module !== "undefined" && module.exports) module.exports = { KO, translate };
  if (!global.document) return;

  const doc = global.document;
  const storageKey = "jm-site-language";
  const originals = new WeakMap();
  const attributes = new WeakMap();
  let language = doc.documentElement.lang === "ko" ? "ko" : "en";
  let stored = null;
  try { stored = global.localStorage.getItem(storageKey); } catch (_) { /* Storage is optional. */ }
  const valid = (value) => value === "en" || value === "ko";
  const excluded = (element) => !element || element.closest("script, style, noscript, code, pre, textarea, svg, [data-language-ui], [translate='no']");

  function translateNode(node) {
    if (excluded(node.parentElement)) return;
    const record = originals.get(node);
    // Reuse the original unless another script has replaced this text since our last render.
    const source = record && node.data === record.rendered ? record.source : node.data;
    const rendered = translate(source, language);
    originals.set(node, { source, rendered });
    if (node.data !== rendered) node.data = rendered;
  }

  function translateAttributes(element) {
    if (excluded(element)) return;
    let records = attributes.get(element);
    if (!records) { records = {}; attributes.set(element, records); }
    for (const name of ["aria-label", "title", "placeholder"]) {
      if (!element.hasAttribute(name)) continue;
      const value = element.getAttribute(name), record = records[name];
      const source = record && value === record.rendered ? record.source : value;
      const rendered = translate(source, language);
      records[name] = { source, rendered };
      if (value !== rendered) element.setAttribute(name, rendered);
    }
  }

  function render(root) {
    if (root.nodeType === 3) { translateNode(root); return; }
    if (root.nodeType !== 1 || excluded(root)) return;
    translateAttributes(root);
    const walker = doc.createTreeWalker(root, 5); // SHOW_ELEMENT | SHOW_TEXT
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === 3) translateNode(node);
      else translateAttributes(node);
    }
  }

  const originalTitle = doc.title;
  const meta = [...doc.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[property="og:title"]')]
    .map((element) => ({ element, content: element.content }));
  const controls = doc.createElement("div");
  controls.className = "language-control section-shell";
  controls.dataset.languageUi = "";
  const change = doc.createElement("button");
  change.type = "button";
  change.className = "language-change";
  change.setAttribute("aria-haspopup", "dialog");
  change.setAttribute("aria-controls", "language-dialog");
  controls.append(change);
  const footer = doc.querySelector(".site-footer");
  if (footer) footer.before(controls); else doc.body.append(controls);

  const dialog = doc.createElement("dialog");
  dialog.id = "language-dialog";
  dialog.className = "language-dialog";
  dialog.dataset.languageUi = "";
  dialog.setAttribute("aria-labelledby", "language-dialog-title");
  dialog.setAttribute("aria-describedby", "language-dialog-description");
  dialog.setAttribute("aria-modal", "true");
  // This is a fixed, trusted template; no source or visitor data is inserted as HTML.
  dialog.innerHTML = '<h2 id="language-dialog-title" lang="en">Choose your language.</h2><p id="language-dialog-description" lang="ko">편한 언어로 만나보세요.</p><div class="language-options"><button type="button" data-language="en" lang="en">English</button><button type="button" data-language="ko" lang="ko">한국어</button></div><p class="language-hint"><span lang="en">You can change this anytime.</span><br><span lang="ko">언제든 다시 바꿀 수 있습니다.</span></p>';
  doc.body.append(dialog);
  const options = [...dialog.querySelectorAll("[data-language]")];
  let previousFocus = null;
  let previousOverflow = "";
  let fallbackBackground = [];

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "characterData") render(mutation.target);
      else if (mutation.type === "attributes") translateAttributes(mutation.target);
      else for (const added of mutation.addedNodes) render(added);
    }
  });
  function observe() {
    observer.observe(doc.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "title", "placeholder"] });
  }

  function apply(value, persist = false) {
    language = value === "ko" ? "ko" : "en";
    doc.documentElement.lang = language;
    observer.disconnect();
    render(doc.body);
    doc.title = translate(originalTitle, language);
    meta.forEach(({ element, content }) => { element.content = translate(content, language); });
    change.textContent = language === "ko" ? "한국어 / English" : "English / 한국어";
    change.setAttribute("aria-label", language === "ko" ? "언어 변경" : "Change language");
    options.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    if (persist) {
      try { global.localStorage.setItem(storageKey, language); } catch (_) { /* Current-page selection still applies. */ }
    }
    observe();
    global.dispatchEvent(new CustomEvent("site-language-change", { detail: { language } }));
  }

  function close() {
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    fallbackBackground.forEach(([element, wasInert]) => { element.inert = wasInert; });
    fallbackBackground = [];
    doc.documentElement.style.overflow = previousOverflow;
    if (previousFocus?.isConnected) previousFocus.focus(); else change.focus();
  }

  function open() {
    if (dialog.open) return;
    previousFocus = doc.activeElement;
    previousOverflow = doc.documentElement.style.overflow;
    doc.documentElement.style.overflow = "hidden";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else {
      dialog.setAttribute("open", "");
      dialog.classList.add("language-dialog-fallback");
      fallbackBackground = [...doc.body.children].filter((element) => element !== dialog).map((element) => [element, element.inert]);
      fallbackBackground.forEach(([element]) => { element.inert = true; });
    }
    options.find((button) => button.dataset.language === language)?.focus();
  }

  change.addEventListener("click", open);
  options.forEach((button) => button.addEventListener("click", () => { apply(button.dataset.language, true); close(); }));
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); apply(language, true); close(); });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { event.preventDefault(); apply(language, true); close(); }
    if (event.key === "Tab") {
      const first = options[0], last = options.at(-1);
      if (event.shiftKey && doc.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && doc.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  global.addEventListener("storage", (event) => {
    if (event.key === storageKey && valid(event.newValue)) { apply(event.newValue); if (dialog.open) close(); }
  });
  global.SiteI18n = { t: (text) => translate(text, language), get language() { return language; }, setLanguage: (value) => { apply(value, true); if (dialog.open) close(); }, open };
  apply(valid(stored) ? stored : language);
  if (!valid(stored)) open();
})(typeof window !== "undefined" ? window : globalThis);
