var e=e=>{switch(e){case`index`:return`@startuml
title "하네스 전체 구조"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<Indep>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<SourceVod>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Flows>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<Editor>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Gpt>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Agy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<RenderOut>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<Joined>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<GoogleDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam component<<Youtube>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
person "==독립 작성·검수자\\n\\n제작자와 다른 사람. 원본 인벤토리를 쓰고, 완성 MP4를 정상속도로 보고 영수증을 씀" <<Indep>> as Indep
database "==원본 VOD\\n<size:10>[로컬 영상 파일 또는 방송 주소]</size>\\n\\n방송 원본과 입수 정보" <<SourceVod>> as SourceVod
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
rectangle "==작업 흐름" <<Flows>> as Flows
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh
person "==로컬 검토자·청취자\\n\\n원본을 판독하고 편집점·컷 경계를 정하며, 검토용 영상과 통합본을 봄" <<Editor>> as Editor
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude
component "==GPT (명시 선택 시만)\\n<size:10>[codex exec (openai-codex)]</size>\\n\\n작업 성격에 따라 명시적으로 선택하는 공급자" <<Gpt>> as Gpt
component "==agy (청음 전용)\\n<size:10>[~/.local/bin/agy]</size>\\n\\n소리를 들어야 하는 일만 맡음(listen 역할). 12초 이내 WAV 조각. 작업본·비공개 등급에서만 사람 청음을 임시로 대신함" <<Agy>> as Agy
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir
database "==렌더 출력 폴더\\n<size:10>[render.mp4 · render-receipt.json]</size>\\n\\n검사를 모두 통과해야 폴더가 만들어짐. 영수증이 MP4 SHA 에 묶임" <<RenderOut>> as RenderOut
database "==통합 MP4와 잇기 기록\\n<size:10>[longform.mp4 또는 shorts.mp4 · join.json]</size>\\n\\n영상과 편·범퍼의 시각, 검사 기록. 챕터 계산에 사용." <<Joined>> as Joined
component "==구글 드라이브\\n\\n작업 공간 백업 파일·묶음·목록" <<GoogleDrive>> as GoogleDrive
component "==유튜브\\n\\n일부 공개로 요청한 통합 영상과 링크" <<Youtube>> as Youtube

Operator .[#8D8D8D,thickness=2].> Board : <color:#8D8D8D>진행·소요·토큰 확인, 사람 단계 완료
Board .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>작업 진행·소요·토큰 보기
Flows .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>AUTHOR_MODEL 로 편집안 작성
Operator .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>[...]
Indep .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>RECEIPT.json
Board .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>[...]
Owh .[#8D8D8D,thickness=2].> Editor : <color:#8D8D8D>구간 판독 과제
Owh .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>[...]
Owh .[#8D8D8D,thickness=2].> Gpt : <color:#8D8D8D>명시 선택 시
Owh .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>[...]
Owh .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>[...]
SourceVod .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>원본 주소 또는 로컬 파일
Flows .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>[...]
Owh .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>[...]
WorkDir .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>편·작업 기록·방송 타임라인
Owh .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>[...]
Owh .[#8D8D8D,thickness=2].> Joined : <color:#8D8D8D>통합 MP4·join.json 기록
Joined .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>MP4·편 시작 시각 제공
Owh .[#8D8D8D,thickness=2].> GoogleDrive : <color:#8D8D8D>백업·복원용 읽기와 쓰기
Owh .[#8D8D8D,thickness=2].> Youtube : <color:#8D8D8D>선택한 통합본 일부 공개 업로드
@enduml
`;case`owhInside`:return`@startuml
title "하네스 코드와 작업판"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Flows>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<Indep>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<Joined>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhProfiles>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhQueue>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReportExport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhDrive>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhYoutubeShare>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGoogleAuth>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFinish>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFix>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhContact>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhJoiner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReframe>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGovern>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhResume>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhEta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhStepCards>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhScan>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhAuthor>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhLegacyIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGate>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhAnalysis>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhTemplates>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFocus>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<GoogleDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam component<<Youtube>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam component<<OwhListenSwitch>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFf>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<RenderOut>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<DeliveryDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhRunner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<Editor>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhPolicy>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<LegacyFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<JobFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhPools>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFailure>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Gpt>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Agy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
rectangle "==작업 흐름" <<Flows>> as Flows
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
person "==독립 작성·검수자\\n\\n제작자와 다른 사람. 원본 인벤토리를 쓰고, 완성 MP4를 정상속도로 보고 영수증을 씀" <<Indep>> as Indep
database "==통합 MP4와 잇기 기록\\n<size:10>[longform.mp4 또는 shorts.mp4 · join.json]</size>\\n\\n영상과 편·범퍼의 시각, 검사 기록. 챕터 계산에 사용." <<Joined>> as Joined
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==영상 받기와 시각 보정\\n<size:10>[owh.video_start · owh.intake.zero_start]</size>\\n\\nURL에서 받은 파일의 시작 오프셋이 0.05초를 넘으면 스트림을 그대로 복사해 0에 맞춤. 로컬 파일은 확인 후 작업 공간에 등록." <<OwhIntake>> as OwhIntake
  component "==콘텐츠 프로필과 화면 배치\\n<size:10>[owh.profiles · owh.workspace · owh.signals]</size>\\n\\noverwatch(게임), mixed(섞임), talk(저챗). 분석은 프로필과 방송 설명을 요구하며 프로필마다 화면 배치의 필수 영역을 확인." <<OwhProfiles>> as OwhProfiles
  component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender
  component "==동시 제작 대기열\\n<size:10>[owh.episode_start · owh.pipeline.board]</size>\\n\\n작업 공간의 jobs/queue.json에서 순서를 관리. OWH_MAX_DRAFTS 코드 기본 3개, macOS 설치 스크립트 기본 8개. 작업판은 30초마다 빈자리를 채움." <<OwhQueue>> as OwhQueue
  component "==제작 보고서 만들기\\n<size:10>[owh.video_report · Chrome]</size>\\n\\n작업 기록·편·방송 타임라인을 읽어 HTML과 PDF, 별도 타임라인 PDF를 만듦." <<OwhReportExport>> as OwhReportExport
  component "==드라이브 백업과 복원\\n<size:10>[owh.drive_backup · rclone]</size>\\n\\n큰 파일은 낱개로, 작은 파일은 묶어서 전송. 목록과 파일을 대조하고 백업·복원 기록을 남김." <<OwhDrive>> as OwhDrive
  component "==유튜브 일부 공개\\n<size:10>[owh.youtube_share]</size>\\n\\n통합 MP4와 join.json으로 챕터를 계산하고 일부 공개로 업로드. 동일 SHA는 기존 링크를 씀. upload/youtube.json에 기록." <<OwhYoutubeShare>> as OwhYoutubeShare
  component "==구글 승인과 갱신 토큰\\n<size:10>[owh.google_token · macOS 로그인 키체인]</size>\\n\\n유튜브 전용 토큰 우선, 없으면 드라이브 키체인의 공용 토큰으로 갱신 시도. 공용 도구는 기존 OAuth 클라이언트로 Drive·유튜브 권한을 요청해 rclone 형식 파일을 씀." <<OwhGoogleAuth>> as OwhGoogleAuth
  component "==마무리·청음\\n<size:10>[owh.plan_finish]</size>\\n\\n효과음 채우기 → 궤적 채우기 → 청음 → 해시 핀 → 검사. 종료 코드 0 통과, 2 HOLD(편집안을 고쳐 다시), 3 청음 한도·연결, 4 청음 주간 예약선, 1 그 밖의 실패" <<OwhFinish>> as OwhFinish
  component "==HOLD 고치기 지시문\\n<size:10>[owh.episode_fix]</size>\\n\\n편집안과 finish.json 의 HOLD·clipped 목록으로 고치기 AI 지시문을 만듦. 재검사가 또 걸리면 같은 실행에서 최대 3회까지 다시 고침" <<OwhFix>> as OwhFix
  component "==장면 시트\\n<size:10>[owh.contact_sheet]</size>\\n\\n원본 구간을 한 장의 접촉표로 만듦(타일 최대 60). 효과·태그·확대마다 1장" <<OwhContact>> as OwhContact
  component "==범퍼 넣어 잇기\\n<size:10>[owh.episode_join]</size>\\n\\n각 편의 최신 검토 완료 영상을 모아 제목 범퍼를 붙임. 기본은 스트림 복사, REENCODE=1이면 전체 인코딩. 쇼츠 통합은 세로 편을 모음." <<OwhJoiner>> as OwhJoiner
  component "==오버워치 쇼츠 세로 창\\n<size:10>[owh.reframe]</size>\\n\\n가로 편집안에 canvas [1080, 1920] 과 컷마다 frame(cx 또는 path)을 더해 세로 편집안으로 바꿈. 한 창에 안 들어가는 대상은 unfit 으로 보고함. 원본 편집안은 안 고침" <<OwhReframe>> as OwhReframe
  component "==납품 직전 최종 판정\\n<size:10>[owh.publish_review.governed]</size>\\n\\n지시서 최신, 검수자≠제작자, 규칙 전부 pass, 영수증 SHA 일치 확인. 호출은 AGENTS.md 규약" <<OwhGovern>> as OwhGovern
  component "==멈춘 실행기 자동 재개\\n<size:10>[owh.pipeline.board · OWH_AUTO_RESUME]</size>\\n\\n실행기 유실을 60초마다 확인. 마지막 기록에서 120초 유예 후 같은 단계 최대 3회 재개. 사람 대기·취소 제외." <<OwhResume>> as OwhResume
  component "==편 제작 예상 시간\\n<size:10>[owh.pipeline.eta]</size>\\n\\n과거 성공·재제작 시간과 동시 제작 수로 남은 시간을 추정. 편 목록 전에는 영상 길이와 이전 목록으로 편수를 추정." <<OwhEta>> as OwhEta
  component "==단계 설명 카드\\n<size:10>[GET /api/step-doc · owh/pipeline/step_docs/]</size>\\n\\n목적·입력·산출물·시간을 표시. worker 작업은 STEPS나 KIND로 정한 설명을 우선." <<OwhStepCards>> as OwhStepCards
  component "==전편 훑기·독립 재탐색\\n<size:10>[owh.full_visual_run · independent_recall]</size>\\n\\n120초 창 색인, 1시간 안팎 구간 배정, 봉인, 병합" <<OwhScan>> as OwhScan
  component "==후보 → 경계 확정\\n<size:10>[owh.source_author · story_assembly · tail_governance]</size>\\n\\n청취 기록이 확인된 후보에만 컷 경계를 줌. 이음새 결정 대조" <<OwhAuthor>> as OwhAuthor
  component "==옛 풀스캔 원본 입수\\n<size:10>[owh.intake_url · vod_preflight · source]</size>\\n\\n공개 VOD인지, 길이·SHA가 맞는지 확인하고 edition.json 으로 등록" <<OwhLegacyIntake>> as OwhLegacyIntake
  component "==타임라인·원장·감사\\n<size:10>[owh.full_match_report · game_flow_review · segment_report · match_ledger · omission_audit]</size>\\n\\n원본 00:00부터 끝까지 한국어 타임라인과 ★ 사유 점검, 원장·누락 감사" <<OwhReport>> as OwhReport
  component "==편집안 검사·잠금\\n<size:10>[owh.creator_packet · semantic_cut · production_admission]</size>\\n\\n형식·길이·층·인벤토리 대조, 경계 재확인, admission_sha256 발급(PLAN 잠금)" <<OwhGate>> as OwhGate
  component "==프로필별 분석 지시문\\n<size:10>[owh.analyze · owh/analyze/templates/{skeleton,profiles}]</size>\\n\\n공통 뼈대와 프로필 문단을 조합해 타임라인·방송 층·구간 후보·편 목록에 사용할 지시문을 만듦." <<OwhAnalysis>> as OwhAnalysis
  component "==프로필별 제작 지시문\\n<size:10>[owh.author_templates]</size>\\n\\n프로필에 맞춰 편집안 작성, 수정, 판정 카드와 세로 배치 안내를 조합." <<OwhTemplates>> as OwhTemplates
  component "==세로 쇼츠 한 칸 초점\\n<size:10>[owh.creator_packet · owh.vertical_focus · owh.render_ffmpeg]</size>\\n\\nmixed·talk 쇼츠에서 제목 띠를 유지하고, 지정 구간의 캔버스·채팅·아바타 등 눈여겨볼 대상 하나를 가운데 칸에 표시." <<OwhFocus>> as OwhFocus
  component "==청음 스위치\\n<size:10>[owh.listen_switch (pools.json 의 agy.listen)]</size>\\n\\noff 면 agy 를 부르지 않고 모든 경계를 미청음으로 적은 검토용 영상을 만듦. on 이면 한도가 막힐 때 agy.unheard(allow·wait)를 따름. 공개용 렌더는 어느 쪽이든 사람 청음 필요" <<OwhListenSwitch>> as OwhListenSwitch
  component "==ffmpeg 통로\\n<size:10>[owh.ff]</size>\\n\\nffmpeg·ffprobe 를 부르는 유일한 통로. 스레드 수만큼 cpu 풀 칸을 쥔 뒤 실행. OWH_POOL=off 면 풀 없이 실행" <<OwhFf>> as OwhFf
  component "==작업 실행기\\n<size:10>[owh.pipeline.runner]</size>\\n\\n의존 관계를 따라 명령·모델·사람 단계와 분기를 진행. 상태와 산출물을 작업 기록에 남김." <<OwhRunner>> as OwhRunner
  component "==모델 선택·호출\\n<size:10>[owh.model_policy · provider_run]</size>\\n\\n작업 성격에 맞는 모델을 고르고 한 번 호출해 영수증을 stdout 으로 냄" <<OwhPolicy>> as OwhPolicy
  component "==자원 풀\\n<size:10>[owh.pool · owh/pools.json]</size>\\n\\n머신 전체 동시 수 제한. heavy 6, cpu 12(ffmpeg 스레드 수만큼 칸), agy 16(청음 호출, 주간 예약선 0.1). 칸은 flock 파일이라 프로세스가 죽으면 풀림" <<OwhPools>> as OwhPools
  component "==실패 분류와 단계 재시도\\n<size:10>[owh.pipeline.failure · failure_rules.json]</size>\\n\\n종료 코드와 로그로 실패를 분류. 단계의 재시도 설정과 일시 실패 정책으로 다시 실행할지 결정." <<OwhFailure>> as OwhFailure
}
component "==구글 드라이브\\n\\n작업 공간 백업 파일·묶음·목록" <<GoogleDrive>> as GoogleDrive
component "==유튜브\\n\\n일부 공개로 요청한 통합 영상과 링크" <<Youtube>> as Youtube
database "==렌더 출력 폴더\\n<size:10>[render.mp4 · render-receipt.json]</size>\\n\\n검사를 모두 통과해야 폴더가 만들어짐. 영수증이 MP4 SHA 에 묶임" <<RenderOut>> as RenderOut
database "==지정 납품 폴더\\n\\n이 폴더로 옮기고 완료표를 남기는 코드는 확인되지 않음. 사람 또는 외부 스크립트" <<DeliveryDir>> as DeliveryDir
person "==로컬 검토자·청취자\\n\\n원본을 판독하고 편집점·컷 경계를 정하며, 검토용 영상과 통합본을 봄" <<Editor>> as Editor
database "==옛 수동 인계 자료\\n<size:10>[edition.json · complete.json · merge.json · timeline.md/json · review-input.json]</size>\\n\\n입수 등록, 전편 색인, 구간 결과, 사건 판정, 타임라인" <<LegacyFiles>> as LegacyFiles
database "==편집 입력\\n<size:10>[JOB.json · INVENTORY.json · PLAN.json]</size>\\n\\n후보 작업서, 독립 인벤토리, 사람 또는 작성 모델이 만든 편집안" <<JobFiles>> as JobFiles
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude
component "==GPT (명시 선택 시만)\\n<size:10>[codex exec (openai-codex)]</size>\\n\\n작업 성격에 따라 명시적으로 선택하는 공급자" <<Gpt>> as Gpt
component "==agy (청음 전용)\\n<size:10>[~/.local/bin/agy]</size>\\n\\n소리를 들어야 하는 일만 맡음(listen 역할). 12초 이내 WAV 조각. 작업본·비공개 등급에서만 사람 청음을 임시로 대신함" <<Agy>> as Agy

Flows .[#8D8D8D,thickness=2].> OwhIntake : <color:#8D8D8D>영상 확인과 URL 시작 시각 정리
Flows .[#8D8D8D,thickness=2].> OwhProfiles : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>검사 통과 후 검토용(draft) 렌더
Flows .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>AUTO_PRODUCE=1이면 새 편을 대기열에 등록
Flows .[#8D8D8D,thickness=2].> OwhReportExport : <color:#8D8D8D>보고서 본문 작성
Flows .[#8D8D8D,thickness=2].> OwhDrive : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> OwhFinish : <color:#8D8D8D>plan_finish --listen --wait-quota
Flows .[#8D8D8D,thickness=2].> OwhFix : <color:#8D8D8D>고치기 지시문
Flows .[#8D8D8D,thickness=2].> OwhContact : <color:#8D8D8D>장면 시트
Flows .[#8D8D8D,thickness=2].> OwhJoiner : <color:#8D8D8D>[...]
Flows .[#8D8D8D,thickness=2].> OwhReframe : <color:#8D8D8D>오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때
Operator .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>등급 선택·실행
Operator .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>필요한 계정과 채널을 골라 구글 승인
Indep .[#8D8D8D,thickness=2].> OwhGovern : <color:#8D8D8D>RECEIPT.json
Joined .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>MP4·편 시작 시각 제공
Board .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>30초마다 빈자리 확인 · 대기열 조작
Board .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>작업 실행·재시도·재개 요청
Board .[#8D8D8D,thickness=2].> OwhResume : <color:#8D8D8D>주기적으로 실행기 유실 확인
Board .[#8D8D8D,thickness=2].> OwhEta : <color:#8D8D8D>예상 시간 요청
Board .[#8D8D8D,thickness=2].> OwhStepCards : <color:#8D8D8D>흐름·단계 설명 표시
OwhProfiles .[#8D8D8D,thickness=2].> OwhAnalysis : <color:#8D8D8D>프로필별 분석 지시문
OwhProfiles .[#8D8D8D,thickness=2].> OwhTemplates : <color:#8D8D8D>프로필별 제작 지시문
OwhRender .[#8D8D8D,thickness=2].> OwhFocus : <color:#8D8D8D>mixed·talk 세로 쇼츠의 초점 구간과 화면 구성
OwhScan .[#8D8D8D,thickness=2].> OwhPolicy : <color:#8D8D8D>구간 판독 요청(승인된 폴더만)
OwhAuthor .[#8D8D8D,thickness=2].> OwhPolicy : <color:#8D8D8D>청음 요청(작업본·비공개만)
OwhRender .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>ffmpeg 렌더
OwhRunner .[#8D8D8D,thickness=2].> OwhFailure : <color:#8D8D8D>단계 실패 분류와 재시도 판단
OwhResume .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>대상 작업만 다시 실행
OwhFf .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>cpu 풀 칸을 스레드 수만큼 쥠
OwhFinish .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>청음 호출 한도
OwhContact .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>프레임 추출
OwhJoiner .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>범퍼와 통합본을 처리
OwhFinish .[#8D8D8D,thickness=2].> OwhListenSwitch : <color:#8D8D8D>off 면 청음 건너뜀(미청음)
OwhAnalysis .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>AI 단계에 조합한 지시문
OwhTemplates .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>[...]
OwhScan .[#8D8D8D,thickness=2].> Editor : <color:#8D8D8D>구간 판독 과제
OwhScan .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>색인·구간 결과·merge.json
OwhReport .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>timeline.md/json · status.json
OwhAuthor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>확정 경계 (계획 입력 JSON)
OwhGate .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>편집안 검사·admission
OwhRender .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>render.mp4 + 영수증
OwhGovern .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>영수증 SHA 대조
OwhGovern .[#8D8D8D,thickness=2].> DeliveryDir : <color:#8D8D8D>통과 후 이동은 사람 손
OwhQueue .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>빈 자리만큼 검토용 작업 시작
OwhRunner .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>이벤트·상태·산출물 기록
OwhEta .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>이전 목록·성공·재제작 이력을 읽음
OwhDrive .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>백업·복원 기록과 복원 파일
OwhDrive .[#8D8D8D,thickness=2].> GoogleDrive : <color:#8D8D8D>백업·복원용 읽기와 쓰기
OwhYoutubeShare .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>upload/youtube.json
OwhYoutubeShare .[#8D8D8D,thickness=2].> Youtube : <color:#8D8D8D>선택한 통합본 일부 공개 업로드
OwhListenSwitch .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>on 일 때만 청음 요청 (agy 풀 16)
OwhFix .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>FIX_MODEL 로 고치기
OwhJoiner .[#8D8D8D,thickness=2].> Joined : <color:#8D8D8D>통합 MP4·join.json 기록
OwhPolicy .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>역할별 모델 호출
OwhPolicy .[#8D8D8D,thickness=2].> Gpt : <color:#8D8D8D>명시 선택 시
OwhPolicy .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>청음(listen)
@enduml
`;case`whoDoes`:return`@startuml
title "누가 무엇을 맡나: 사람·모델·agy 와 코드의 접점"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<Editor>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<Indep>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGate>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReportExport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhDrive>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhYoutubeShare>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReframe>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGoogleAuth>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGovern>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFix>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhProfiles>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhAuthor>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhResume>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFinish>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhContact>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhJoiner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhQueue>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhEta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhStepCards>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFocus>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhAnalysis>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhTemplates>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhPolicy>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhRunner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhListenSwitch>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFf>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Gpt>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<OwhFailure>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Agy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam component<<OwhPools>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
person "==로컬 검토자·청취자\\n\\n원본을 판독하고 편집점·컷 경계를 정하며, 검토용 영상과 통합본을 봄" <<Editor>> as Editor
person "==독립 작성·검수자\\n\\n제작자와 다른 사람. 원본 인벤토리를 쓰고, 완성 MP4를 정상속도로 보고 영수증을 씀" <<Indep>> as Indep
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==영상 받기와 시각 보정\\n<size:10>[owh.video_start · owh.intake.zero_start]</size>\\n\\nURL에서 받은 파일의 시작 오프셋이 0.05초를 넘으면 스트림을 그대로 복사해 0에 맞춤. 로컬 파일은 확인 후 작업 공간에 등록." <<OwhIntake>> as OwhIntake
  component "==편집안 검사·잠금\\n<size:10>[owh.creator_packet · semantic_cut · production_admission]</size>\\n\\n형식·길이·층·인벤토리 대조, 경계 재확인, admission_sha256 발급(PLAN 잠금)" <<OwhGate>> as OwhGate
  component "==제작 보고서 만들기\\n<size:10>[owh.video_report · Chrome]</size>\\n\\n작업 기록·편·방송 타임라인을 읽어 HTML과 PDF, 별도 타임라인 PDF를 만듦." <<OwhReportExport>> as OwhReportExport
  component "==드라이브 백업과 복원\\n<size:10>[owh.drive_backup · rclone]</size>\\n\\n큰 파일은 낱개로, 작은 파일은 묶어서 전송. 목록과 파일을 대조하고 백업·복원 기록을 남김." <<OwhDrive>> as OwhDrive
  component "==유튜브 일부 공개\\n<size:10>[owh.youtube_share]</size>\\n\\n통합 MP4와 join.json으로 챕터를 계산하고 일부 공개로 업로드. 동일 SHA는 기존 링크를 씀. upload/youtube.json에 기록." <<OwhYoutubeShare>> as OwhYoutubeShare
  component "==오버워치 쇼츠 세로 창\\n<size:10>[owh.reframe]</size>\\n\\n가로 편집안에 canvas [1080, 1920] 과 컷마다 frame(cx 또는 path)을 더해 세로 편집안으로 바꿈. 한 창에 안 들어가는 대상은 unfit 으로 보고함. 원본 편집안은 안 고침" <<OwhReframe>> as OwhReframe
  component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender
  component "==구글 승인과 갱신 토큰\\n<size:10>[owh.google_token · macOS 로그인 키체인]</size>\\n\\n유튜브 전용 토큰 우선, 없으면 드라이브 키체인의 공용 토큰으로 갱신 시도. 공용 도구는 기존 OAuth 클라이언트로 Drive·유튜브 권한을 요청해 rclone 형식 파일을 씀." <<OwhGoogleAuth>> as OwhGoogleAuth
  component "==납품 직전 최종 판정\\n<size:10>[owh.publish_review.governed]</size>\\n\\n지시서 최신, 검수자≠제작자, 규칙 전부 pass, 영수증 SHA 일치 확인. 호출은 AGENTS.md 규약" <<OwhGovern>> as OwhGovern
  component "==HOLD 고치기 지시문\\n<size:10>[owh.episode_fix]</size>\\n\\n편집안과 finish.json 의 HOLD·clipped 목록으로 고치기 AI 지시문을 만듦. 재검사가 또 걸리면 같은 실행에서 최대 3회까지 다시 고침" <<OwhFix>> as OwhFix
  component "==콘텐츠 프로필과 화면 배치\\n<size:10>[owh.profiles · owh.workspace · owh.signals]</size>\\n\\noverwatch(게임), mixed(섞임), talk(저챗). 분석은 프로필과 방송 설명을 요구하며 프로필마다 화면 배치의 필수 영역을 확인." <<OwhProfiles>> as OwhProfiles
  component "==후보 → 경계 확정\\n<size:10>[owh.source_author · story_assembly · tail_governance]</size>\\n\\n청취 기록이 확인된 후보에만 컷 경계를 줌. 이음새 결정 대조" <<OwhAuthor>> as OwhAuthor
  component "==멈춘 실행기 자동 재개\\n<size:10>[owh.pipeline.board · OWH_AUTO_RESUME]</size>\\n\\n실행기 유실을 60초마다 확인. 마지막 기록에서 120초 유예 후 같은 단계 최대 3회 재개. 사람 대기·취소 제외." <<OwhResume>> as OwhResume
  component "==마무리·청음\\n<size:10>[owh.plan_finish]</size>\\n\\n효과음 채우기 → 궤적 채우기 → 청음 → 해시 핀 → 검사. 종료 코드 0 통과, 2 HOLD(편집안을 고쳐 다시), 3 청음 한도·연결, 4 청음 주간 예약선, 1 그 밖의 실패" <<OwhFinish>> as OwhFinish
  component "==장면 시트\\n<size:10>[owh.contact_sheet]</size>\\n\\n원본 구간을 한 장의 접촉표로 만듦(타일 최대 60). 효과·태그·확대마다 1장" <<OwhContact>> as OwhContact
  component "==범퍼 넣어 잇기\\n<size:10>[owh.episode_join]</size>\\n\\n각 편의 최신 검토 완료 영상을 모아 제목 범퍼를 붙임. 기본은 스트림 복사, REENCODE=1이면 전체 인코딩. 쇼츠 통합은 세로 편을 모음." <<OwhJoiner>> as OwhJoiner
  component "==동시 제작 대기열\\n<size:10>[owh.episode_start · owh.pipeline.board]</size>\\n\\n작업 공간의 jobs/queue.json에서 순서를 관리. OWH_MAX_DRAFTS 코드 기본 3개, macOS 설치 스크립트 기본 8개. 작업판은 30초마다 빈자리를 채움." <<OwhQueue>> as OwhQueue
  component "==편 제작 예상 시간\\n<size:10>[owh.pipeline.eta]</size>\\n\\n과거 성공·재제작 시간과 동시 제작 수로 남은 시간을 추정. 편 목록 전에는 영상 길이와 이전 목록으로 편수를 추정." <<OwhEta>> as OwhEta
  component "==단계 설명 카드\\n<size:10>[GET /api/step-doc · owh/pipeline/step_docs/]</size>\\n\\n목적·입력·산출물·시간을 표시. worker 작업은 STEPS나 KIND로 정한 설명을 우선." <<OwhStepCards>> as OwhStepCards
  component "==세로 쇼츠 한 칸 초점\\n<size:10>[owh.creator_packet · owh.vertical_focus · owh.render_ffmpeg]</size>\\n\\nmixed·talk 쇼츠에서 제목 띠를 유지하고, 지정 구간의 캔버스·채팅·아바타 등 눈여겨볼 대상 하나를 가운데 칸에 표시." <<OwhFocus>> as OwhFocus
  component "==프로필별 분석 지시문\\n<size:10>[owh.analyze · owh/analyze/templates/{skeleton,profiles}]</size>\\n\\n공통 뼈대와 프로필 문단을 조합해 타임라인·방송 층·구간 후보·편 목록에 사용할 지시문을 만듦." <<OwhAnalysis>> as OwhAnalysis
  component "==프로필별 제작 지시문\\n<size:10>[owh.author_templates]</size>\\n\\n프로필에 맞춰 편집안 작성, 수정, 판정 카드와 세로 배치 안내를 조합." <<OwhTemplates>> as OwhTemplates
  component "==모델 선택·호출\\n<size:10>[owh.model_policy · provider_run]</size>\\n\\n작업 성격에 맞는 모델을 고르고 한 번 호출해 영수증을 stdout 으로 냄" <<OwhPolicy>> as OwhPolicy
  component "==작업 실행기\\n<size:10>[owh.pipeline.runner]</size>\\n\\n의존 관계를 따라 명령·모델·사람 단계와 분기를 진행. 상태와 산출물을 작업 기록에 남김." <<OwhRunner>> as OwhRunner
  component "==청음 스위치\\n<size:10>[owh.listen_switch (pools.json 의 agy.listen)]</size>\\n\\noff 면 agy 를 부르지 않고 모든 경계를 미청음으로 적은 검토용 영상을 만듦. on 이면 한도가 막힐 때 agy.unheard(allow·wait)를 따름. 공개용 렌더는 어느 쪽이든 사람 청음 필요" <<OwhListenSwitch>> as OwhListenSwitch
  component "==ffmpeg 통로\\n<size:10>[owh.ff]</size>\\n\\nffmpeg·ffprobe 를 부르는 유일한 통로. 스레드 수만큼 cpu 풀 칸을 쥔 뒤 실행. OWH_POOL=off 면 풀 없이 실행" <<OwhFf>> as OwhFf
  component "==실패 분류와 단계 재시도\\n<size:10>[owh.pipeline.failure · failure_rules.json]</size>\\n\\n종료 코드와 로그로 실패를 분류. 단계의 재시도 설정과 일시 실패 정책으로 다시 실행할지 결정." <<OwhFailure>> as OwhFailure
  component "==자원 풀\\n<size:10>[owh.pool · owh/pools.json]</size>\\n\\n머신 전체 동시 수 제한. heavy 6, cpu 12(ffmpeg 스레드 수만큼 칸), agy 16(청음 호출, 주간 예약선 0.1). 칸은 flock 파일이라 프로세스가 죽으면 풀림" <<OwhPools>> as OwhPools
}
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude
component "==GPT (명시 선택 시만)\\n<size:10>[codex exec (openai-codex)]</size>\\n\\n작업 성격에 따라 명시적으로 선택하는 공급자" <<Gpt>> as Gpt
component "==agy (청음 전용)\\n<size:10>[~/.local/bin/agy]</size>\\n\\n소리를 들어야 하는 일만 맡음(listen 역할). 12초 이내 WAV 조각. 작업본·비공개 등급에서만 사람 청음을 임시로 대신함" <<Agy>> as Agy

Operator .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>등급 선택·실행
Operator .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>필요한 계정과 채널을 골라 구글 승인
Indep .[#8D8D8D,thickness=2].> OwhGovern : <color:#8D8D8D>RECEIPT.json
OwhListenSwitch .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>on 일 때만 청음 요청 (agy 풀 16)
OwhFix .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>FIX_MODEL 로 고치기
OwhPolicy .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>역할별 모델 호출
OwhPolicy .[#8D8D8D,thickness=2].> Gpt : <color:#8D8D8D>명시 선택 시
OwhPolicy .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>청음(listen)
OwhProfiles .[#8D8D8D,thickness=2].> OwhAnalysis : <color:#8D8D8D>프로필별 분석 지시문
OwhProfiles .[#8D8D8D,thickness=2].> OwhTemplates : <color:#8D8D8D>프로필별 제작 지시문
OwhRender .[#8D8D8D,thickness=2].> OwhFocus : <color:#8D8D8D>mixed·talk 세로 쇼츠의 초점 구간과 화면 구성
OwhAuthor .[#8D8D8D,thickness=2].> OwhPolicy : <color:#8D8D8D>청음 요청(작업본·비공개만)
OwhRender .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>ffmpeg 렌더
OwhRunner .[#8D8D8D,thickness=2].> OwhFailure : <color:#8D8D8D>단계 실패 분류와 재시도 판단
OwhResume .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>대상 작업만 다시 실행
OwhFf .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>cpu 풀 칸을 스레드 수만큼 쥠
OwhFinish .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>청음 호출 한도
OwhContact .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>프레임 추출
OwhJoiner .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>범퍼와 통합본을 처리
OwhFinish .[#8D8D8D,thickness=2].> OwhListenSwitch : <color:#8D8D8D>off 면 청음 건너뜀(미청음)
Operator .[#8D8D8D,thickness=2].> Board : <color:#8D8D8D>진행·소요·토큰 확인, 사람 단계 완료
Board .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>30초마다 빈자리 확인 · 대기열 조작
Board .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>작업 실행·재시도·재개 요청
Board .[#8D8D8D,thickness=2].> OwhResume : <color:#8D8D8D>주기적으로 실행기 유실 확인
Board .[#8D8D8D,thickness=2].> OwhEta : <color:#8D8D8D>예상 시간 요청
Board .[#8D8D8D,thickness=2].> OwhStepCards : <color:#8D8D8D>흐름·단계 설명 표시
@enduml
`;case`pipelineFlow`:return`@startuml
title "영상 받기부터 제작·보고서·보관·공유까지"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam database<<Joined>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<FlowsIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsDriveBackup>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsDriveRestore>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsReport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsAnalyze>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhQueue>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhDrive>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsDraft>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsJoinShorts>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsYoutubeShare>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhYoutubeShare>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
database "==통합 MP4와 잇기 기록\\n<size:10>[longform.mp4 또는 shorts.mp4 · join.json]</size>\\n\\n영상과 편·범퍼의 시각, 검사 기록. 챕터 계산에 사용." <<Joined>> as Joined
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  rectangle "==영상 받기 (intake)\\n<size:10>[owh.video_start · owh.intake]</size>" <<FlowsIntake>> as FlowsIntake
  rectangle "==드라이브 백업 (drive-backup)\\n<size:10>[owh.drive_backup backup --stage]</size>" <<FlowsDriveBackup>> as FlowsDriveBackup
  rectangle "==드라이브 복원 (drive-restore)\\n<size:10>[owh.drive_backup restore --stage]</size>" <<FlowsDriveRestore>> as FlowsDriveRestore
  rectangle "==제작 보고서 (report)\\n<size:10>[owh.video_report]</size>" <<FlowsReport>> as FlowsReport
  rectangle "==풀영상 분석 (analyze)\\n<size:10>[owh.analyze]</size>" <<FlowsAnalyze>> as FlowsAnalyze
  rectangle "==검토용 편 제작 (draft)\\n<size:10>[owh.episode_start · owh.render]</size>" <<FlowsDraft>> as FlowsDraft
  rectangle "==롱폼 통합 (join)\\n<size:10>[owh.episode_join]</size>" <<FlowsJoin>> as FlowsJoin
  rectangle "==쇼츠 통합 (join-shorts)\\n<size:10>[owh.episode_join --format short]</size>" <<FlowsJoinShorts>> as FlowsJoinShorts
  rectangle "==유튜브 공유 (youtube-share)\\n<size:10>[owh.youtube_share]</size>" <<FlowsYoutubeShare>> as FlowsYoutubeShare
}
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==동시 제작 대기열\\n<size:10>[owh.episode_start · owh.pipeline.board]</size>\\n\\n작업 공간의 jobs/queue.json에서 순서를 관리. OWH_MAX_DRAFTS 코드 기본 3개, macOS 설치 스크립트 기본 8개. 작업판은 30초마다 빈자리를 채움." <<OwhQueue>> as OwhQueue
  component "==드라이브 백업과 복원\\n<size:10>[owh.drive_backup · rclone]</size>\\n\\n큰 파일은 낱개로, 작은 파일은 묶어서 전송. 목록과 파일을 대조하고 백업·복원 기록을 남김." <<OwhDrive>> as OwhDrive
  component "==유튜브 일부 공개\\n<size:10>[owh.youtube_share]</size>\\n\\n통합 MP4와 join.json으로 챕터를 계산하고 일부 공개로 업로드. 동일 SHA는 기존 링크를 씀. upload/youtube.json에 기록." <<OwhYoutubeShare>> as OwhYoutubeShare
}
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir

FlowsIntake .[#8D8D8D,thickness=2].> FlowsAnalyze : <color:#8D8D8D>등록 뒤 분석을 요청했을 때 시작
FlowsDraft .[#8D8D8D,thickness=2].> FlowsJoin : <color:#8D8D8D>롱폼 편에서 별도 통합 작업 시작
FlowsDraft .[#8D8D8D,thickness=2].> FlowsJoinShorts : <color:#8D8D8D>세로 쇼츠에서 별도 통합 작업 시작
FlowsJoin .[#8D8D8D,thickness=2].> FlowsYoutubeShare : <color:#8D8D8D>롱폼 통합본 공유 선택
FlowsJoinShorts .[#8D8D8D,thickness=2].> FlowsYoutubeShare : <color:#8D8D8D>쇼츠 통합본 공유 선택
FlowsAnalyze .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>AUTO_PRODUCE=1이면 새 편을 대기열에 등록
OwhQueue .[#8D8D8D,thickness=2].> FlowsDraft : <color:#8D8D8D>빈 자리만큼 검토용 작업 시작
FlowsDriveBackup .[#8D8D8D,thickness=2].> OwhDrive : <color:#8D8D8D>[...]
FlowsDriveRestore .[#8D8D8D,thickness=2].> OwhDrive : <color:#8D8D8D>[...]
FlowsYoutubeShare .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>[...]
FlowsIntake .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>원본 등록·프로필·방송 설명
FlowsAnalyze .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>편 목록과 우선순위
FlowsReport .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>upload/보고서에 결과 보관
OwhDrive .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>백업·복원 기록과 복원 파일
OwhYoutubeShare .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>upload/youtube.json
WorkDir .[#8D8D8D,thickness=2].> FlowsReport : <color:#8D8D8D>편·작업 기록·방송 타임라인
Joined .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>MP4·편 시작 시각 제공
Board .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>30초마다 빈자리 확인 · 대기열 조작
Board .[#8D8D8D,thickness=2].> Flows : <color:#8D8D8D>작업 진행·소요·토큰 보기
@enduml
`;case`intakeFlow`:return`@startuml
title "영상 받기 (intake)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsIntakeResolve>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsIntakeFetch>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsIntakeVerify>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsIntakeRegister>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsIntakeNext>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<FlowsAnalyze>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "영상 받기 (intake)" <<FlowsIntake>> as FlowsIntake {
  skinparam RectangleBorderColor<<FlowsIntake>> #428a4f
  skinparam RectangleFontColor<<FlowsIntake>> #428a4f
  skinparam RectangleBorderStyle<<FlowsIntake>> dashed

  component "==1. 무엇인지 확인" <<FlowsIntakeResolve>> as FlowsIntakeResolve
  component "==2. 받기" <<FlowsIntakeFetch>> as FlowsIntakeFetch
  component "==3. 영상 확인\\n\\nURL에서 받은 파일의 시작 시각이 0.05초를 넘으면 재인코딩 없이 0에 맞춤. 영상·음성 스트림, 길이, 처음과 끝을 검사." <<FlowsIntakeVerify>> as FlowsIntakeVerify
  component "==4. 작업 공간 등록\\n\\n작업 공간과 원본을 묶고 프로필과 방송 설명을 workspace.json에 기록." <<FlowsIntakeRegister>> as FlowsIntakeRegister
  component "==5. 다음: 분석 시작\\n\\nowh.video_start에서 프로필과 설명을 갖췄고 분석을 요청하면 새 analyze 작업을 시작." <<FlowsIntakeNext>> as FlowsIntakeNext
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir
rectangle "==풀영상 분석 (analyze)\\n<size:10>[owh.analyze]</size>" <<FlowsAnalyze>> as FlowsAnalyze

FlowsIntakeResolve .[#8D8D8D,thickness=2].> FlowsIntakeFetch
FlowsIntakeFetch .[#8D8D8D,thickness=2].> FlowsIntakeVerify
FlowsIntakeVerify .[#8D8D8D,thickness=2].> FlowsIntakeRegister
FlowsIntakeRegister .[#8D8D8D,thickness=2].> FlowsIntakeNext
FlowsIntakeVerify .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>영상 확인과 URL 시작 시각 정리
FlowsIntakeRegister .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>등록할 프로필 확인
FlowsIntakeRegister .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>원본 등록·프로필·방송 설명
FlowsIntakeNext .[#8D8D8D,thickness=2].> FlowsAnalyze : <color:#8D8D8D>등록 뒤 분석을 요청했을 때 시작
@enduml
`;case`analyzeFlow`:return`@startuml
title "풀영상 분석과 제작 대기열 (analyze 19단계)"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<FlowsIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeLayout>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzePreflight>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeAsr>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeVisual>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeText_index>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeSignals>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeTimeline>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeLayers>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeWindows>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeDiscover1>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover2>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover3>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover4>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover5>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover6>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover7>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeDiscover8>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeEpisodes>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsAnalyzeProduce>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "==영상 받기 (intake)\\n<size:10>[owh.video_start · owh.intake]</size>" <<FlowsIntake>> as FlowsIntake
rectangle "풀영상 분석 (analyze)" <<FlowsAnalyze>> as FlowsAnalyze {
  skinparam RectangleBorderColor<<FlowsAnalyze>> #428a4f
  skinparam RectangleFontColor<<FlowsAnalyze>> #428a4f
  skinparam RectangleBorderStyle<<FlowsAnalyze>> dashed

  component "==1. 화면 배치 확인 (없으면 여기서 멈춤)" <<FlowsAnalyzeLayout>> as FlowsAnalyzeLayout
  component "==2. 사전 점검: 길이·코덱·디스크 (통과/실패)\\n\\n콘텐츠 프로필·방송 설명, 코덱·길이·여유 공간을 확인." <<FlowsAnalyzePreflight>> as FlowsAnalyzePreflight
  component "==3. 전사 (owh.asr: 조각·이어 하기)" <<FlowsAnalyzeAsr>> as FlowsAnalyzeAsr
  component "==4. 전편 화면 표본" <<FlowsAnalyzeVisual>> as FlowsAnalyzeVisual
  component "==5. 화면 글자 색인" <<FlowsAnalyzeText_index>> as FlowsAnalyzeText_index
  component "==6. 신호 표 (전사 다음)" <<FlowsAnalyzeSignals>> as FlowsAnalyzeSignals
  component "==7. 통합 타임라인 (AI + 검사)" <<FlowsAnalyzeTimeline>> as FlowsAnalyzeTimeline
  component "==8. 방송 층 (AI)" <<FlowsAnalyzeLayers>> as FlowsAnalyzeLayers
  component "==9. 후보 찾기 구간 나누기 (약 50분, 앞뒤 3분 겹침, 최대 8)" <<FlowsAnalyzeWindows>> as FlowsAnalyzeWindows
  component "==10-1. 후보 찾기 구간 1 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover1>> as FlowsAnalyzeDiscover1
  component "==10-2. 후보 찾기 구간 2 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover2>> as FlowsAnalyzeDiscover2
  component "==10-3. 후보 찾기 구간 3 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover3>> as FlowsAnalyzeDiscover3
  component "==10-4. 후보 찾기 구간 4 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover4>> as FlowsAnalyzeDiscover4
  component "==10-5. 후보 찾기 구간 5 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover5>> as FlowsAnalyzeDiscover5
  component "==10-6. 후보 찾기 구간 6 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover6>> as FlowsAnalyzeDiscover6
  component "==10-7. 후보 찾기 구간 7 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover7>> as FlowsAnalyzeDiscover7
  component "==10-8. 후보 찾기 구간 8 (AI, 구간 밖이면 건너뜀)" <<FlowsAnalyzeDiscover8>> as FlowsAnalyzeDiscover8
  component "==11. 편 목록 (AI)" <<FlowsAnalyzeEpisodes>> as FlowsAnalyzeEpisodes
  component "==12. 편 제작 시작 (편 전부를 대기열에)\\n\\nAUTO_PRODUCE=1(기본)이면 제작을 한 번도 시작한 기록이 없는 편을 우선순위대로 넣고 빈 자리만큼 시작. 0이면 건너뜀." <<FlowsAnalyzeProduce>> as FlowsAnalyzeProduce
}
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh

FlowsIntake .[#8D8D8D,thickness=2].> FlowsAnalyzeLayout : <color:#8D8D8D>등록 뒤 분석을 요청했을 때 시작
FlowsAnalyzeLayout .[#8D8D8D,thickness=2].> FlowsAnalyzePreflight
FlowsAnalyzePreflight .[#8D8D8D,thickness=2].> FlowsAnalyzeAsr
FlowsAnalyzePreflight .[#8D8D8D,thickness=2].> FlowsAnalyzeVisual
FlowsAnalyzePreflight .[#8D8D8D,thickness=2].> FlowsAnalyzeText_index
FlowsAnalyzeAsr .[#8D8D8D,thickness=2].> FlowsAnalyzeSignals
FlowsAnalyzeAsr .[#8D8D8D,thickness=2].> FlowsAnalyzeTimeline
FlowsAnalyzeVisual .[#8D8D8D,thickness=2].> FlowsAnalyzeTimeline
FlowsAnalyzeText_index .[#8D8D8D,thickness=2].> FlowsAnalyzeTimeline
FlowsAnalyzeSignals .[#8D8D8D,thickness=2].> FlowsAnalyzeTimeline
FlowsAnalyzeTimeline .[#8D8D8D,thickness=2].> FlowsAnalyzeLayers
FlowsAnalyzeLayers .[#8D8D8D,thickness=2].> FlowsAnalyzeWindows
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover1
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover2
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover3
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover4
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover5
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover6
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover7
FlowsAnalyzeWindows .[#8D8D8D,thickness=2].> FlowsAnalyzeDiscover8
FlowsAnalyzeDiscover1 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover2 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover3 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover4 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover5 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover6 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover7 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeDiscover8 .[#8D8D8D,thickness=2].> FlowsAnalyzeEpisodes
FlowsAnalyzeEpisodes .[#8D8D8D,thickness=2].> FlowsAnalyzeProduce
FlowsAnalyzeLayout .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>프로필별 필수 영역 확인
FlowsAnalyzePreflight .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>프로필과 방송 설명 확인
FlowsAnalyzeEpisodes .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>편 목록과 우선순위
FlowsAnalyzeProduce .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>AUTO_PRODUCE=1이면 새 편을 대기열에 등록
@enduml
`;case`draftFlow`:return`@startuml
title "검토용 편 제작과 HOLD 재검사 (draft 14단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftMeta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftSweep>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftAuthor>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftListen>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftListen_route>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<FlowsDraftFix_skip>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftPlan_fix>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftRecheck>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftSheet>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftSfx>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftUnused>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftRetro>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<FlowsDraftWatch>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<FlowsJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsJoinShorts>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh
rectangle "검토용 편 제작 (draft)" <<FlowsDraft>> as FlowsDraft {
  skinparam RectangleBorderColor<<FlowsDraft>> #428a4f
  skinparam RectangleFontColor<<FlowsDraft>> #428a4f
  skinparam RectangleBorderStyle<<FlowsDraft>> dashed

  component "==1. 영상 정보" <<FlowsDraftMeta>> as FlowsDraftMeta
  component "==1-1. 컷 훑기 (명령: 컷마다 킬로그·채팅·인물 구간을 미리 뽑음)" <<FlowsDraftSweep>> as FlowsDraftSweep
  component "==2. 편집안 쓰기 (AI)" <<FlowsDraftAuthor>> as FlowsDraftAuthor
  component "==3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)\\n\\nUNHEARD 설정에 따라 한도를 기다리거나 미청음 경계를 기록. 마무리 종료 2는 편집안 HOLD." <<FlowsDraftListen>> as FlowsDraftListen
  component "==마무리 통과?" <<FlowsDraftListen_route>> as FlowsDraftListen_route
  component "==3-1. 고치기 필요 없음 (통과)" <<FlowsDraftFix_skip>> as FlowsDraftFix_skip
  component "==3-1. HOLD 고치기 (AI)" <<FlowsDraftPlan_fix>> as FlowsDraftPlan_fix
  component "==3-2. 고친 편집안 재검사 (걸리면 같은 실행에서 다시 고침)\\n\\nFIX_ROUNDS(기본 3) 범위에서 같은 단계 안의 수정 호출과 재검사를 되풀이." <<FlowsDraftRecheck>> as FlowsDraftRecheck
  component "==4. 영상 만들기 (검사 통과 후 검토용)" <<FlowsDraftRender>> as FlowsDraftRender
  component "==5. 장면 시트 (효과·태그·확대마다 1장)" <<FlowsDraftSheet>> as FlowsDraftSheet
  component "==5-1. 효과음 제안 (장면 유형·판례로 음원 고르기)" <<FlowsDraftSfx>> as FlowsDraftSfx
  component "==5-2. 안 쓴 것 목록 (훑기가 찾았지만 편집안에 안 넣은 것)" <<FlowsDraftUnused>> as FlowsDraftUnused
  component "==5-3. 작성 회고 (검사 몇 번, 왜 막혔나)" <<FlowsDraftRetro>> as FlowsDraftRetro
  person "==6. 검토용 영상 보기 (사람)\\n\\n사람이 검토용 출력을 봄. 검토 스위치가 켜져 자동 통과하면 별도 기록을 남김." <<FlowsDraftWatch>> as FlowsDraftWatch
}
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude
rectangle "==롱폼 통합 (join)\\n<size:10>[owh.episode_join]</size>" <<FlowsJoin>> as FlowsJoin
rectangle "==쇼츠 통합 (join-shorts)\\n<size:10>[owh.episode_join --format short]</size>" <<FlowsJoinShorts>> as FlowsJoinShorts

Owh .[#8D8D8D,thickness=2].> FlowsDraftMeta : <color:#8D8D8D>빈 자리만큼 검토용 작업 시작
Owh .[#8D8D8D,thickness=2].> FlowsDraftAuthor : <color:#8D8D8D>편집안 작성 지시문
Owh .[#8D8D8D,thickness=2].> FlowsDraftPlan_fix : <color:#8D8D8D>프로필별 수정 지시문
FlowsDraftMeta .[#8D8D8D,thickness=2].> FlowsDraftSweep
FlowsDraftSweep .[#8D8D8D,thickness=2].> FlowsDraftAuthor
FlowsDraftAuthor .[#8D8D8D,thickness=2].> FlowsDraftListen
FlowsDraftListen .[#8D8D8D,thickness=2].> FlowsDraftListen_route
FlowsDraftListen_route .[#8D8D8D,thickness=2].> FlowsDraftFix_skip : <color:#8D8D8D>통과 (ok)
FlowsDraftListen_route .[#8D8D8D,thickness=2].> FlowsDraftPlan_fix : <color:#8D8D8D>멈춤 → AI 가 고침 (hold)
FlowsDraftFix_skip .[#8D8D8D,thickness=2].> FlowsDraftRender
FlowsDraftPlan_fix .[#8D8D8D,thickness=2].> FlowsDraftRecheck
FlowsDraftRecheck .[#AC4D39,thickness=2].> FlowsDraftPlan_fix : <color:#AC4D39>같은 재검사 단계 안에서 다시 수정 (FIX_ROUNDS)
FlowsDraftRecheck .[#8D8D8D,thickness=2].> FlowsDraftRender
FlowsDraftRender .[#8D8D8D,thickness=2].> FlowsDraftSheet
FlowsDraftRender .[#8D8D8D,thickness=2].> FlowsDraftSfx
FlowsDraftRender .[#8D8D8D,thickness=2].> FlowsDraftUnused
FlowsDraftRender .[#8D8D8D,thickness=2].> FlowsDraftRetro
FlowsDraftSheet .[#8D8D8D,thickness=2].> FlowsDraftWatch
FlowsDraftSfx .[#8D8D8D,thickness=2].> FlowsDraftWatch
FlowsDraftUnused .[#8D8D8D,thickness=2].> FlowsDraftWatch
FlowsDraftAuthor .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>AUTHOR_MODEL 로 편집안 작성
FlowsDraftAuthor .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때
FlowsDraftListen .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>plan_finish --listen --wait-quota
FlowsDraftPlan_fix .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>고치기 지시문
FlowsDraftRender .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>검사 통과 후 검토용(draft) 렌더
FlowsDraftSheet .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>장면 시트
FlowsDraftWatch .[#8D8D8D,thickness=2].> FlowsJoin : <color:#8D8D8D>롱폼 편에서 별도 통합 작업 시작
FlowsDraftWatch .[#8D8D8D,thickness=2].> FlowsJoinShorts : <color:#8D8D8D>세로 쇼츠에서 별도 통합 작업 시작
@enduml
`;case`joinFlow`:return`@startuml
title "잇기 (join, join-shorts): 모으기 → 범퍼 넣어 잇기 → 사람 보기"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsJoinCollect>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsJoinShortsCollect>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsJoinJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsJoinShortsJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<FlowsJoinWatch>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<FlowsJoinShortsWatch>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhJoiner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFf>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  rectangle "롱폼 통합 (join)" <<FlowsJoin>> as FlowsJoin {
    skinparam RectangleBorderColor<<FlowsJoin>> #428a4f
    skinparam RectangleFontColor<<FlowsJoin>> #428a4f
    skinparam RectangleBorderStyle<<FlowsJoin>> dashed

    component "==1. 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상)" <<FlowsJoinCollect>> as FlowsJoinCollect
    component "==2. 범퍼 넣어 한 통으로 잇기 (명령)" <<FlowsJoinJoin>> as FlowsJoinJoin
    person "==3. 이어 붙인 롱폼 보기 (사람)" <<FlowsJoinWatch>> as FlowsJoinWatch
  }
  rectangle "쇼츠 통합 (join-shorts)" <<FlowsJoinShorts>> as FlowsJoinShorts {
    skinparam RectangleBorderColor<<FlowsJoinShorts>> #428a4f
    skinparam RectangleFontColor<<FlowsJoinShorts>> #428a4f
    skinparam RectangleBorderStyle<<FlowsJoinShorts>> dashed

    component "==1. 쇼츠 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상, 세로만)" <<FlowsJoinShortsCollect>> as FlowsJoinShortsCollect
    component "==2. 범퍼 넣어 한 통으로 잇기 (명령)" <<FlowsJoinShortsJoin>> as FlowsJoinShortsJoin
    person "==3. 이어 붙인 영상 보기 (사람)" <<FlowsJoinShortsWatch>> as FlowsJoinShortsWatch
  }
}
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==범퍼 넣어 잇기\\n<size:10>[owh.episode_join]</size>\\n\\n각 편의 최신 검토 완료 영상을 모아 제목 범퍼를 붙임. 기본은 스트림 복사, REENCODE=1이면 전체 인코딩. 쇼츠 통합은 세로 편을 모음." <<OwhJoiner>> as OwhJoiner
  component "==ffmpeg 통로\\n<size:10>[owh.ff]</size>\\n\\nffmpeg·ffprobe 를 부르는 유일한 통로. 스레드 수만큼 cpu 풀 칸을 쥔 뒤 실행. OWH_POOL=off 면 풀 없이 실행" <<OwhFf>> as OwhFf
}

FlowsJoinCollect .[#8D8D8D,thickness=2].> FlowsJoinJoin
FlowsJoinJoin .[#8D8D8D,thickness=2].> FlowsJoinWatch
FlowsJoinShortsCollect .[#8D8D8D,thickness=2].> FlowsJoinShortsJoin
FlowsJoinShortsJoin .[#8D8D8D,thickness=2].> FlowsJoinShortsWatch
FlowsJoinJoin .[#8D8D8D,thickness=2].> OwhJoiner : <color:#8D8D8D>범퍼 넣어 잇기
FlowsJoinShortsJoin .[#8D8D8D,thickness=2].> OwhJoiner : <color:#8D8D8D>--format short, 세로만
OwhJoiner .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>범퍼와 통합본을 처리
@enduml
`;case`reportFlow`:return`@startuml
title "제작 보고서 (report 7단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsReportCollect>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportPictures>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportHtml>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportPdf>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportTimeline>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportCheck>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsReportDeliver>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "제작 보고서 (report)" <<FlowsReport>> as FlowsReport {
  skinparam RectangleBorderColor<<FlowsReport>> #428a4f
  skinparam RectangleFontColor<<FlowsReport>> #428a4f
  skinparam RectangleBorderStyle<<FlowsReport>> dashed

  component "==1. 자료 모으기 (명령: 편·작업·시간·타임라인 글자 자료 → report.json 초안)" <<FlowsReportCollect>> as FlowsReportCollect
  component "==2. 장면 그림·타임라인 그림 준비 (명령)" <<FlowsReportPictures>> as FlowsReportPictures
  component "==3. 본문 HTML 쓰기 (명령)" <<FlowsReportHtml>> as FlowsReportHtml
  component "==4. PDF 만들기 (명령: Chrome 으로 report.pdf)" <<FlowsReportPdf>> as FlowsReportPdf
  component "==5. 타임라인 단독 PDF 만들기 (명령: 공유용 timeline.pdf)" <<FlowsReportTimeline>> as FlowsReportTimeline
  component "==6. 확인 (명령: 파일 있음 · 쪽수 > 0 · 빠진 자료 목록)" <<FlowsReportCheck>> as FlowsReportCheck
  component "==7. upload/보고서 폴더에 두기 (명령: 같은 파일 복사, 중간 파일 정리)" <<FlowsReportDeliver>> as FlowsReportDeliver
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir

FlowsReportCollect .[#8D8D8D,thickness=2].> FlowsReportPictures
FlowsReportPictures .[#8D8D8D,thickness=2].> FlowsReportHtml
FlowsReportHtml .[#8D8D8D,thickness=2].> FlowsReportPdf
FlowsReportPdf .[#8D8D8D,thickness=2].> FlowsReportTimeline
FlowsReportTimeline .[#8D8D8D,thickness=2].> FlowsReportCheck
FlowsReportCheck .[#8D8D8D,thickness=2].> FlowsReportDeliver
FlowsReportHtml .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>보고서 본문 작성
FlowsReportDeliver .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>upload/보고서에 결과 보관
@enduml
`;case`driveBackupFlow`:return`@startuml
title "드라이브 백업 (drive-backup 8단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsDriveBackupAccess>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupPlan>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupLarge>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupBundles>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupVerify>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupRecord>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupExtras>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveBackupClean>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "드라이브 백업 (drive-backup)" <<FlowsDriveBackup>> as FlowsDriveBackup {
  skinparam RectangleBorderColor<<FlowsDriveBackup>> #428a4f
  skinparam RectangleFontColor<<FlowsDriveBackup>> #428a4f
  skinparam RectangleBorderStyle<<FlowsDriveBackup>> dashed

  component "==1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 "잠김"으로 멈춤)" <<FlowsDriveBackupAccess>> as FlowsDriveBackupAccess
  component "==2. 올릴 목록·해시 (명령: 작업 공간 훑기 → 큰 파일/묶음 나누기 → sha256)" <<FlowsDriveBackupPlan>> as FlowsDriveBackupPlan
  component "==3. 큰 파일 올리기 (명령: rclone copy, 끊기면 이어서)" <<FlowsDriveBackupLarge>> as FlowsDriveBackupLarge
  component "==4. 작은 파일 묶어 올리기 (명령: tar 묶음 만들기 → 올리기 → 같은지 확인)" <<FlowsDriveBackupBundles>> as FlowsDriveBackupBundles
  component "==5. 검증 (명령: 큰 파일 크기·해시 대조 + 묶음 해시 대조)" <<FlowsDriveBackupVerify>> as FlowsDriveBackupVerify
  component "==6. 백업 기록 쓰기 (명령: 작업 공간·드라이브에 목록과 기록)" <<FlowsDriveBackupRecord>> as FlowsDriveBackupRecord
  component "==7. 드라이브에 남은 옛 파일 점검 (명령: 세기만, PRUNE_REMOTE=1 이면 지움)\\n\\n목록 밖 원격 파일을 세고, PRUNE_REMOTE=1을 명시하면 정리." <<FlowsDriveBackupExtras>> as FlowsDriveBackupExtras
  component "==8. 로컬 정리 (명령: THEN_CLEAN 이 있을 때만, 없으면 건너뜀)\\n\\nTHEN_CLEAN을 명시했을 때 검증된 백업의 로컬 파일을 정리." <<FlowsDriveBackupClean>> as FlowsDriveBackupClean
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh

FlowsDriveBackupAccess .[#8D8D8D,thickness=2].> FlowsDriveBackupPlan
FlowsDriveBackupPlan .[#8D8D8D,thickness=2].> FlowsDriveBackupLarge
FlowsDriveBackupLarge .[#8D8D8D,thickness=2].> FlowsDriveBackupBundles
FlowsDriveBackupBundles .[#8D8D8D,thickness=2].> FlowsDriveBackupVerify
FlowsDriveBackupVerify .[#8D8D8D,thickness=2].> FlowsDriveBackupRecord
FlowsDriveBackupRecord .[#8D8D8D,thickness=2].> FlowsDriveBackupExtras
FlowsDriveBackupExtras .[#8D8D8D,thickness=2].> FlowsDriveBackupClean
FlowsDriveBackupAccess .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>드라이브 접속 인증
FlowsDriveBackupLarge .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>큰 파일 전송
FlowsDriveBackupBundles .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>작은 파일을 묶어 전송
@enduml
`;case`driveRestoreFlow`:return`@startuml
title "드라이브 복원 (drive-restore 5단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsDriveRestoreAccess>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveRestorePlan>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveRestoreLarge>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveRestoreBundles>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveRestoreVerify>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "드라이브 복원 (drive-restore)" <<FlowsDriveRestore>> as FlowsDriveRestore {
  skinparam RectangleBorderColor<<FlowsDriveRestore>> #428a4f
  skinparam RectangleFontColor<<FlowsDriveRestore>> #428a4f
  skinparam RectangleBorderStyle<<FlowsDriveRestore>> dashed

  component "==1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 "잠김"으로 멈춤)" <<FlowsDriveRestoreAccess>> as FlowsDriveRestoreAccess
  component "==2. 받을 목록 받기·고르기 (명령: 드라이브 목록 읽기 → MODE 에 맞는 파일 고르기)\\n\\nMODE=products는 산출물·메타, all은 원본을 포함한 전체." <<FlowsDriveRestorePlan>> as FlowsDriveRestorePlan
  component "==3. 큰 파일 받기 (명령: rclone copy, 끊기면 이어서)" <<FlowsDriveRestoreLarge>> as FlowsDriveRestoreLarge
  component "==4. 묶음 받아 풀기 (명령: 묶음 받기 → 해시 확인 → 원래 자리에 풀기)" <<FlowsDriveRestoreBundles>> as FlowsDriveRestoreBundles
  component "==5. 대조 (명령: 큰 파일을 드라이브와 대조, 링크 만들기, 불러오기 기록)" <<FlowsDriveRestoreVerify>> as FlowsDriveRestoreVerify
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh

FlowsDriveRestoreAccess .[#8D8D8D,thickness=2].> FlowsDriveRestorePlan
FlowsDriveRestorePlan .[#8D8D8D,thickness=2].> FlowsDriveRestoreLarge
FlowsDriveRestoreLarge .[#8D8D8D,thickness=2].> FlowsDriveRestoreBundles
FlowsDriveRestoreBundles .[#8D8D8D,thickness=2].> FlowsDriveRestoreVerify
FlowsDriveRestoreAccess .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>드라이브 접속 인증
FlowsDriveRestoreLarge .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>백업 목록의 큰 파일을 가져옴
FlowsDriveRestoreBundles .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>작은 파일 묶음을 받아 풀기
@enduml
`;case`youtubeShareFlow`:return`@startuml
title "유튜브 일부 공개 (youtube-share 5단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<FlowsJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<FlowsJoinShorts>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareAuth>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareChapters>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareUpload_longform>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareUpload_shorts>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareVerify>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<Owh>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "==롱폼 통합 (join)\\n<size:10>[owh.episode_join]</size>" <<FlowsJoin>> as FlowsJoin
rectangle "==쇼츠 통합 (join-shorts)\\n<size:10>[owh.episode_join --format short]</size>" <<FlowsJoinShorts>> as FlowsJoinShorts
rectangle "유튜브 공유 (youtube-share)" <<FlowsYoutubeShare>> as FlowsYoutubeShare {
  skinparam RectangleBorderColor<<FlowsYoutubeShare>> #428a4f
  skinparam RectangleFontColor<<FlowsYoutubeShare>> #428a4f
  skinparam RectangleBorderStyle<<FlowsYoutubeShare>> dashed

  component "==1. 인증 확인\\n\\n채널 조회와 업로드 권한 확인. 전용 키체인 인증 우선, 없으면 공용 토큰으로 갱신 시도." <<FlowsYoutubeShareAuth>> as FlowsYoutubeShareAuth
  component "==2. 챕터 만들기\\n\\n선택한 통합 MP4와 join.json으로 설명란을 준비. 0:00부터 최소 10초인 구간이 3개 이상일 때 챕터를 사용." <<FlowsYoutubeShareChapters>> as FlowsYoutubeShareChapters
  component "==3. 올리기 (롱폼)\\n\\nKIND=longform일 때 일부 공개로 전송. 같은 SHA 기록이 있으면 기존 링크 사용." <<FlowsYoutubeShareUpload_longform>> as FlowsYoutubeShareUpload_longform
  component "==4. 올리기 (쇼츠)\\n\\nKIND=shorts일 때 일부 공개 일반 영상으로 전송. 3분 이하 세로·정사각형 통합본은 보류." <<FlowsYoutubeShareUpload_shorts>> as FlowsYoutubeShareUpload_shorts
  component "==5. 기록 확인\\n\\n작업 결과의 영상 ID·주소·지문을 upload/youtube.json과 대조." <<FlowsYoutubeShareVerify>> as FlowsYoutubeShareVerify
}
rectangle "==하네스 owh\\n<size:10>[python -m owh ...]</size>\\n\\n오버워치·섞임·저챗 VOD를 분석하고 편집하는 하네스. 렌더는 python -m owh.render에서 시작" <<Owh>> as Owh

FlowsJoin .[#8D8D8D,thickness=2].> FlowsYoutubeShareAuth : <color:#8D8D8D>롱폼 통합본 공유 선택
FlowsJoinShorts .[#8D8D8D,thickness=2].> FlowsYoutubeShareAuth : <color:#8D8D8D>쇼츠 통합본 공유 선택
FlowsYoutubeShareAuth .[#8D8D8D,thickness=2].> FlowsYoutubeShareChapters
FlowsYoutubeShareChapters .[#8D8D8D,thickness=2].> FlowsYoutubeShareUpload_longform
FlowsYoutubeShareUpload_longform .[#8D8D8D,thickness=2].> FlowsYoutubeShareUpload_shorts
FlowsYoutubeShareUpload_shorts .[#8D8D8D,thickness=2].> FlowsYoutubeShareVerify
FlowsYoutubeShareAuth .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>채널 확인과 토큰 갱신
FlowsYoutubeShareChapters .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>통합본으로 챕터 미리보기
FlowsYoutubeShareUpload_longform .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>롱폼 선택 시 업로드
FlowsYoutubeShareUpload_shorts .[#8D8D8D,thickness=2].> Owh : <color:#8D8D8D>쇼츠 선택 시 업로드
@enduml
`;case`workerFlow`:return`@startuml
title "AI 작업자의 기본 단계 (worker 8단계)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsWorkerMeta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsWorkerSurvey>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerDesign>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerImplement>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerSelftest>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerVerify>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerReport>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsWorkerReport_check>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "AI 작업자 (기본 단계) (worker)" <<FlowsWorker>> as FlowsWorker {
  skinparam RectangleBorderColor<<FlowsWorker>> #428a4f
  skinparam RectangleFontColor<<FlowsWorker>> #428a4f
  skinparam RectangleBorderStyle<<FlowsWorker>> dashed

  component "==1. 작업 정보" <<FlowsWorkerMeta>> as FlowsWorkerMeta
  component "==2. 조사" <<FlowsWorkerSurvey>> as FlowsWorkerSurvey
  component "==3. 설계 메모" <<FlowsWorkerDesign>> as FlowsWorkerDesign
  component "==4. 구현" <<FlowsWorkerImplement>> as FlowsWorkerImplement
  component "==5. 자기 모듈 테스트" <<FlowsWorkerSelftest>> as FlowsWorkerSelftest
  component "==6. 확인" <<FlowsWorkerVerify>> as FlowsWorkerVerify
  component "==7. 보고서 작성" <<FlowsWorkerReport>> as FlowsWorkerReport
  component "==8. 보고서 확인" <<FlowsWorkerReport_check>> as FlowsWorkerReport_check
}

FlowsWorkerMeta .[#8D8D8D,thickness=2].> FlowsWorkerSurvey
FlowsWorkerSurvey .[#8D8D8D,thickness=2].> FlowsWorkerDesign
FlowsWorkerDesign .[#8D8D8D,thickness=2].> FlowsWorkerImplement
FlowsWorkerImplement .[#8D8D8D,thickness=2].> FlowsWorkerSelftest
FlowsWorkerSelftest .[#8D8D8D,thickness=2].> FlowsWorkerVerify
FlowsWorkerVerify .[#8D8D8D,thickness=2].> FlowsWorkerReport
FlowsWorkerReport .[#8D8D8D,thickness=2].> FlowsWorkerReport_check
@enduml
`;case`utilityFlows`:return`@startuml
title "지정 명령과 작업판 시험 (command·smoke)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsCommandMeta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsSmokeMeta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsCommandRun>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsSmokePing>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsSmokeCheck>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsSmokeRoute>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<FlowsSmokeNo_hold>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<FlowsSmokePerson>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<FlowsSmokeFinish>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "명령 하나 실행 (command)" <<FlowsCommand>> as FlowsCommand {
  skinparam RectangleBorderColor<<FlowsCommand>> #428a4f
  skinparam RectangleFontColor<<FlowsCommand>> #428a4f
  skinparam RectangleBorderStyle<<FlowsCommand>> dashed

  component "==1. 작업 정보" <<FlowsCommandMeta>> as FlowsCommandMeta
  component "==2. 명령 실행" <<FlowsCommandRun>> as FlowsCommandRun
}
rectangle "작업판 시험 (smoke)" <<FlowsSmoke>> as FlowsSmoke {
  skinparam RectangleBorderColor<<FlowsSmoke>> #428a4f
  skinparam RectangleFontColor<<FlowsSmoke>> #428a4f
  skinparam RectangleBorderStyle<<FlowsSmoke>> dashed

  component "==1. 영상 정보" <<FlowsSmokeMeta>> as FlowsSmokeMeta
  component "==2. AI 호출 확인 (Haiku 1번)" <<FlowsSmokePing>> as FlowsSmokePing
  component "==3. 멈춤 확인 (시험이라 항상 멈춤)" <<FlowsSmokeCheck>> as FlowsSmokeCheck
  component "==멈췄나?" <<FlowsSmokeRoute>> as FlowsSmokeRoute
  component "==안 멈춤, 계속" <<FlowsSmokeNo_hold>> as FlowsSmokeNo_hold
  person "==4. 사람 확인 (시험)" <<FlowsSmokePerson>> as FlowsSmokePerson
  component "==5. 완료" <<FlowsSmokeFinish>> as FlowsSmokeFinish
}

FlowsCommandMeta .[#8D8D8D,thickness=2].> FlowsCommandRun
FlowsSmokeMeta .[#8D8D8D,thickness=2].> FlowsSmokePing
FlowsSmokePing .[#8D8D8D,thickness=2].> FlowsSmokeCheck
FlowsSmokeCheck .[#8D8D8D,thickness=2].> FlowsSmokeRoute
FlowsSmokeRoute .[#8D8D8D,thickness=2].> FlowsSmokeNo_hold : <color:#8D8D8D>통과 (ok)
FlowsSmokeRoute .[#8D8D8D,thickness=2].> FlowsSmokePerson : <color:#8D8D8D>멈춤 (hold)
FlowsSmokeNo_hold .[#8D8D8D,thickness=2].> FlowsSmokeFinish
FlowsSmokePerson .[#8D8D8D,thickness=2].> FlowsSmokeFinish
@enduml
`;case`crossCutting`:return`@startuml
title "운영 공통 기능 · 대기열, 실패 처리, 재개, 예상 시간, 단계 카드"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<FlowsAnalyzeProduce>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhQueue>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhResume>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhEta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhStepCards>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftMeta>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhRunner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFailure>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  component "==12. 편 제작 시작 (편 전부를 대기열에)\\n\\nAUTO_PRODUCE=1(기본)이면 제작을 한 번도 시작한 기록이 없는 편을 우선순위대로 넣고 빈 자리만큼 시작. 0이면 건너뜀." <<FlowsAnalyzeProduce>> as FlowsAnalyzeProduce
  component "==1. 영상 정보" <<FlowsDraftMeta>> as FlowsDraftMeta
}
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==동시 제작 대기열\\n<size:10>[owh.episode_start · owh.pipeline.board]</size>\\n\\n작업 공간의 jobs/queue.json에서 순서를 관리. OWH_MAX_DRAFTS 코드 기본 3개, macOS 설치 스크립트 기본 8개. 작업판은 30초마다 빈자리를 채움." <<OwhQueue>> as OwhQueue
  component "==멈춘 실행기 자동 재개\\n<size:10>[owh.pipeline.board · OWH_AUTO_RESUME]</size>\\n\\n실행기 유실을 60초마다 확인. 마지막 기록에서 120초 유예 후 같은 단계 최대 3회 재개. 사람 대기·취소 제외." <<OwhResume>> as OwhResume
  component "==편 제작 예상 시간\\n<size:10>[owh.pipeline.eta]</size>\\n\\n과거 성공·재제작 시간과 동시 제작 수로 남은 시간을 추정. 편 목록 전에는 영상 길이와 이전 목록으로 편수를 추정." <<OwhEta>> as OwhEta
  component "==단계 설명 카드\\n<size:10>[GET /api/step-doc · owh/pipeline/step_docs/]</size>\\n\\n목적·입력·산출물·시간을 표시. worker 작업은 STEPS나 KIND로 정한 설명을 우선." <<OwhStepCards>> as OwhStepCards
  component "==작업 실행기\\n<size:10>[owh.pipeline.runner]</size>\\n\\n의존 관계를 따라 명령·모델·사람 단계와 분기를 진행. 상태와 산출물을 작업 기록에 남김." <<OwhRunner>> as OwhRunner
  component "==실패 분류와 단계 재시도\\n<size:10>[owh.pipeline.failure · failure_rules.json]</size>\\n\\n종료 코드와 로그로 실패를 분류. 단계의 재시도 설정과 일시 실패 정책으로 다시 실행할지 결정." <<OwhFailure>> as OwhFailure
}
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir

Board .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>작업 실행·재시도·재개 요청
Board .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>30초마다 빈자리 확인 · 대기열 조작
OwhRunner .[#8D8D8D,thickness=2].> OwhFailure : <color:#8D8D8D>단계 실패 분류와 재시도 판단
Board .[#8D8D8D,thickness=2].> OwhResume : <color:#8D8D8D>주기적으로 실행기 유실 확인
OwhResume .[#8D8D8D,thickness=2].> OwhRunner : <color:#8D8D8D>대상 작업만 다시 실행
Board .[#8D8D8D,thickness=2].> OwhEta : <color:#8D8D8D>예상 시간 요청
Board .[#8D8D8D,thickness=2].> OwhStepCards : <color:#8D8D8D>흐름·단계 설명 표시
OwhRunner .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>이벤트·상태·산출물 기록
OwhEta .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>이전 목록·성공·재제작 이력을 읽음
FlowsAnalyzeProduce .[#8D8D8D,thickness=2].> OwhQueue : <color:#8D8D8D>AUTO_PRODUCE=1이면 새 편을 대기열에 등록
OwhQueue .[#8D8D8D,thickness=2].> FlowsDraftMeta : <color:#8D8D8D>빈 자리만큼 검토용 작업 시작
@enduml
`;case`profileFlow`:return`@startuml
title "콘텐츠 프로필과 분석·제작 지시문"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsIntakeRegister>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsAnalyzeLayout>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<FlowsAnalyzePreflight>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhProfiles>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhAnalysis>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhTemplates>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFocus>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftAuthor>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftPlan_fix>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<OwhReframe>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  rectangle "풀영상 분석 (analyze)" <<FlowsAnalyze>> as FlowsAnalyze {
    skinparam RectangleBorderColor<<FlowsAnalyze>> #428a4f
    skinparam RectangleFontColor<<FlowsAnalyze>> #428a4f
    skinparam RectangleBorderStyle<<FlowsAnalyze>> dashed

    component "==1. 화면 배치 확인 (없으면 여기서 멈춤)" <<FlowsAnalyzeLayout>> as FlowsAnalyzeLayout
    component "==2. 사전 점검: 길이·코덱·디스크 (통과/실패)\\n\\n콘텐츠 프로필·방송 설명, 코덱·길이·여유 공간을 확인." <<FlowsAnalyzePreflight>> as FlowsAnalyzePreflight
  }
  component "==4. 작업 공간 등록\\n\\n작업 공간과 원본을 묶고 프로필과 방송 설명을 workspace.json에 기록." <<FlowsIntakeRegister>> as FlowsIntakeRegister
  component "==4. 영상 만들기 (검사 통과 후 검토용)" <<FlowsDraftRender>> as FlowsDraftRender
  component "==2. 편집안 쓰기 (AI)" <<FlowsDraftAuthor>> as FlowsDraftAuthor
  component "==3-1. HOLD 고치기 (AI)" <<FlowsDraftPlan_fix>> as FlowsDraftPlan_fix
}
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==콘텐츠 프로필과 화면 배치\\n<size:10>[owh.profiles · owh.workspace · owh.signals]</size>\\n\\noverwatch(게임), mixed(섞임), talk(저챗). 분석은 프로필과 방송 설명을 요구하며 프로필마다 화면 배치의 필수 영역을 확인." <<OwhProfiles>> as OwhProfiles
  component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender
  component "==프로필별 분석 지시문\\n<size:10>[owh.analyze · owh/analyze/templates/{skeleton,profiles}]</size>\\n\\n공통 뼈대와 프로필 문단을 조합해 타임라인·방송 층·구간 후보·편 목록에 사용할 지시문을 만듦." <<OwhAnalysis>> as OwhAnalysis
  component "==프로필별 제작 지시문\\n<size:10>[owh.author_templates]</size>\\n\\n프로필에 맞춰 편집안 작성, 수정, 판정 카드와 세로 배치 안내를 조합." <<OwhTemplates>> as OwhTemplates
  component "==세로 쇼츠 한 칸 초점\\n<size:10>[owh.creator_packet · owh.vertical_focus · owh.render_ffmpeg]</size>\\n\\nmixed·talk 쇼츠에서 제목 띠를 유지하고, 지정 구간의 캔버스·채팅·아바타 등 눈여겨볼 대상 하나를 가운데 칸에 표시." <<OwhFocus>> as OwhFocus
  component "==오버워치 쇼츠 세로 창\\n<size:10>[owh.reframe]</size>\\n\\n가로 편집안에 canvas [1080, 1920] 과 컷마다 frame(cx 또는 path)을 더해 세로 편집안으로 바꿈. 한 창에 안 들어가는 대상은 unfit 으로 보고함. 원본 편집안은 안 고침" <<OwhReframe>> as OwhReframe
}

OwhProfiles .[#8D8D8D,thickness=2].> OwhAnalysis : <color:#8D8D8D>프로필별 분석 지시문
OwhProfiles .[#8D8D8D,thickness=2].> OwhTemplates : <color:#8D8D8D>프로필별 제작 지시문
OwhRender .[#8D8D8D,thickness=2].> OwhFocus : <color:#8D8D8D>mixed·talk 세로 쇼츠의 초점 구간과 화면 구성
FlowsIntakeRegister .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>원본 등록·프로필·방송 설명
FlowsIntakeRegister .[#8D8D8D,thickness=2].> OwhProfiles : <color:#8D8D8D>등록할 프로필 확인
FlowsAnalyzeLayout .[#8D8D8D,thickness=2].> OwhProfiles : <color:#8D8D8D>프로필별 필수 영역 확인
FlowsAnalyzeLayout .[#8D8D8D,thickness=2].> FlowsAnalyzePreflight
FlowsAnalyzePreflight .[#8D8D8D,thickness=2].> OwhProfiles : <color:#8D8D8D>프로필과 방송 설명 확인
OwhTemplates .[#8D8D8D,thickness=2].> FlowsDraftAuthor : <color:#8D8D8D>편집안 작성 지시문
FlowsDraftAuthor .[#8D8D8D,thickness=2].> OwhReframe : <color:#8D8D8D>오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때
OwhTemplates .[#8D8D8D,thickness=2].> FlowsDraftPlan_fix : <color:#8D8D8D>프로필별 수정 지시문
FlowsDraftRender .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>검사 통과 후 검토용(draft) 렌더
@enduml
`;case`mediaSupport`:return`@startuml
title "제작 공통 기능 · 자원 풀, 청음, 세로 화면, 장면 시트와 잇기"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam component<<FlowsDraftAuthor>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftPlan_fix>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<FlowsDraftRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsJoinJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsJoinShortsJoin>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftListen>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDraftSheet>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFinish>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhContact>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhJoiner>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFix>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReframe>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhListenSwitch>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFf>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhFocus>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam component<<Agy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam component<<OwhPools>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  rectangle "검토용 편 제작 (draft)" <<FlowsDraft>> as FlowsDraft {
    skinparam RectangleBorderColor<<FlowsDraft>> #428a4f
    skinparam RectangleFontColor<<FlowsDraft>> #428a4f
    skinparam RectangleBorderStyle<<FlowsDraft>> dashed

    component "==2. 편집안 쓰기 (AI)" <<FlowsDraftAuthor>> as FlowsDraftAuthor
    component "==3-1. HOLD 고치기 (AI)" <<FlowsDraftPlan_fix>> as FlowsDraftPlan_fix
    component "==4. 영상 만들기 (검사 통과 후 검토용)" <<FlowsDraftRender>> as FlowsDraftRender
    component "==3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)\\n\\nUNHEARD 설정에 따라 한도를 기다리거나 미청음 경계를 기록. 마무리 종료 2는 편집안 HOLD." <<FlowsDraftListen>> as FlowsDraftListen
    component "==5. 장면 시트 (효과·태그·확대마다 1장)" <<FlowsDraftSheet>> as FlowsDraftSheet
  }
  component "==2. 범퍼 넣어 한 통으로 잇기 (명령)" <<FlowsJoinJoin>> as FlowsJoinJoin
  component "==2. 범퍼 넣어 한 통으로 잇기 (명령)" <<FlowsJoinShortsJoin>> as FlowsJoinShortsJoin
}
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==마무리·청음\\n<size:10>[owh.plan_finish]</size>\\n\\n효과음 채우기 → 궤적 채우기 → 청음 → 해시 핀 → 검사. 종료 코드 0 통과, 2 HOLD(편집안을 고쳐 다시), 3 청음 한도·연결, 4 청음 주간 예약선, 1 그 밖의 실패" <<OwhFinish>> as OwhFinish
  component "==장면 시트\\n<size:10>[owh.contact_sheet]</size>\\n\\n원본 구간을 한 장의 접촉표로 만듦(타일 최대 60). 효과·태그·확대마다 1장" <<OwhContact>> as OwhContact
  component "==범퍼 넣어 잇기\\n<size:10>[owh.episode_join]</size>\\n\\n각 편의 최신 검토 완료 영상을 모아 제목 범퍼를 붙임. 기본은 스트림 복사, REENCODE=1이면 전체 인코딩. 쇼츠 통합은 세로 편을 모음." <<OwhJoiner>> as OwhJoiner
  component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender
  component "==HOLD 고치기 지시문\\n<size:10>[owh.episode_fix]</size>\\n\\n편집안과 finish.json 의 HOLD·clipped 목록으로 고치기 AI 지시문을 만듦. 재검사가 또 걸리면 같은 실행에서 최대 3회까지 다시 고침" <<OwhFix>> as OwhFix
  component "==오버워치 쇼츠 세로 창\\n<size:10>[owh.reframe]</size>\\n\\n가로 편집안에 canvas [1080, 1920] 과 컷마다 frame(cx 또는 path)을 더해 세로 편집안으로 바꿈. 한 창에 안 들어가는 대상은 unfit 으로 보고함. 원본 편집안은 안 고침" <<OwhReframe>> as OwhReframe
  component "==청음 스위치\\n<size:10>[owh.listen_switch (pools.json 의 agy.listen)]</size>\\n\\noff 면 agy 를 부르지 않고 모든 경계를 미청음으로 적은 검토용 영상을 만듦. on 이면 한도가 막힐 때 agy.unheard(allow·wait)를 따름. 공개용 렌더는 어느 쪽이든 사람 청음 필요" <<OwhListenSwitch>> as OwhListenSwitch
  component "==ffmpeg 통로\\n<size:10>[owh.ff]</size>\\n\\nffmpeg·ffprobe 를 부르는 유일한 통로. 스레드 수만큼 cpu 풀 칸을 쥔 뒤 실행. OWH_POOL=off 면 풀 없이 실행" <<OwhFf>> as OwhFf
  component "==세로 쇼츠 한 칸 초점\\n<size:10>[owh.creator_packet · owh.vertical_focus · owh.render_ffmpeg]</size>\\n\\nmixed·talk 쇼츠에서 제목 띠를 유지하고, 지정 구간의 캔버스·채팅·아바타 등 눈여겨볼 대상 하나를 가운데 칸에 표시." <<OwhFocus>> as OwhFocus
  component "==자원 풀\\n<size:10>[owh.pool · owh/pools.json]</size>\\n\\n머신 전체 동시 수 제한. heavy 6, cpu 12(ffmpeg 스레드 수만큼 칸), agy 16(청음 호출, 주간 예약선 0.1). 칸은 flock 파일이라 프로세스가 죽으면 풀림" <<OwhPools>> as OwhPools
}
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude
component "==agy (청음 전용)\\n<size:10>[~/.local/bin/agy]</size>\\n\\n소리를 들어야 하는 일만 맡음(listen 역할). 12초 이내 WAV 조각. 작업본·비공개 등급에서만 사람 청음을 임시로 대신함" <<Agy>> as Agy

OwhFf .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>cpu 풀 칸을 스레드 수만큼 쥠
OwhFinish .[#8D8D8D,thickness=2].> OwhPools : <color:#8D8D8D>청음 호출 한도
OwhFinish .[#8D8D8D,thickness=2].> OwhListenSwitch : <color:#8D8D8D>off 면 청음 건너뜀(미청음)
OwhContact .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>프레임 추출
OwhJoiner .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>범퍼와 통합본을 처리
OwhRender .[#8D8D8D,thickness=2].> OwhFf : <color:#8D8D8D>ffmpeg 렌더
OwhRender .[#8D8D8D,thickness=2].> OwhFocus : <color:#8D8D8D>mixed·talk 세로 쇼츠의 초점 구간과 화면 구성
OwhListenSwitch .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>on 일 때만 청음 요청 (agy 풀 16)
OwhFix .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>FIX_MODEL 로 고치기
FlowsDraftAuthor .[#8D8D8D,thickness=2].> OwhReframe : <color:#8D8D8D>오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때
FlowsDraftAuthor .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>AUTHOR_MODEL 로 편집안 작성
FlowsDraftAuthor .[#8D8D8D,thickness=2].> FlowsDraftListen
FlowsDraftListen .[#8D8D8D,thickness=2].> OwhFinish : <color:#8D8D8D>plan_finish --listen --wait-quota
FlowsDraftPlan_fix .[#8D8D8D,thickness=2].> OwhFix : <color:#8D8D8D>고치기 지시문
FlowsDraftRender .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>검사 통과 후 검토용(draft) 렌더
FlowsDraftRender .[#8D8D8D,thickness=2].> FlowsDraftSheet
FlowsDraftSheet .[#8D8D8D,thickness=2].> OwhContact : <color:#8D8D8D>장면 시트
FlowsJoinJoin .[#8D8D8D,thickness=2].> OwhJoiner : <color:#8D8D8D>범퍼 넣어 잇기
FlowsJoinShortsJoin .[#8D8D8D,thickness=2].> OwhJoiner : <color:#8D8D8D>--format short, 세로만
@enduml
`;case`googleFlow`:return`@startuml
title "구글 승인 · 드라이브 보관과 유튜브 일부 공개"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<Joined>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<FlowsDriveBackupAccess>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsDriveRestoreAccess>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareAuth>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<FlowsYoutubeShareChapters>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhGoogleAuth>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhDrive>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhYoutubeShare>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<GoogleDrive>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam component<<Youtube>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<WorkDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
database "==통합 MP4와 잇기 기록\\n<size:10>[longform.mp4 또는 shorts.mp4 · join.json]</size>\\n\\n영상과 편·범퍼의 시각, 검사 기록. 챕터 계산에 사용." <<Joined>> as Joined
rectangle "작업 흐름" <<Flows>> as Flows {
  skinparam RectangleBorderColor<<Flows>> #428a4f
  skinparam RectangleFontColor<<Flows>> #428a4f
  skinparam RectangleBorderStyle<<Flows>> dashed

  rectangle "유튜브 공유 (youtube-share)" <<FlowsYoutubeShare>> as FlowsYoutubeShare {
    skinparam RectangleBorderColor<<FlowsYoutubeShare>> #428a4f
    skinparam RectangleFontColor<<FlowsYoutubeShare>> #428a4f
    skinparam RectangleBorderStyle<<FlowsYoutubeShare>> dashed

    component "==1. 인증 확인\\n\\n채널 조회와 업로드 권한 확인. 전용 키체인 인증 우선, 없으면 공용 토큰으로 갱신 시도." <<FlowsYoutubeShareAuth>> as FlowsYoutubeShareAuth
    component "==2. 챕터 만들기\\n\\n선택한 통합 MP4와 join.json으로 설명란을 준비. 0:00부터 최소 10초인 구간이 3개 이상일 때 챕터를 사용." <<FlowsYoutubeShareChapters>> as FlowsYoutubeShareChapters
  }
  component "==1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 "잠김"으로 멈춤)" <<FlowsDriveBackupAccess>> as FlowsDriveBackupAccess
  component "==1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 "잠김"으로 멈춤)" <<FlowsDriveRestoreAccess>> as FlowsDriveRestoreAccess
}
rectangle "하네스 owh" <<Owh>> as Owh {
  skinparam RectangleBorderColor<<Owh>> #428a4f
  skinparam RectangleFontColor<<Owh>> #428a4f
  skinparam RectangleBorderStyle<<Owh>> dashed

  component "==구글 승인과 갱신 토큰\\n<size:10>[owh.google_token · macOS 로그인 키체인]</size>\\n\\n유튜브 전용 토큰 우선, 없으면 드라이브 키체인의 공용 토큰으로 갱신 시도. 공용 도구는 기존 OAuth 클라이언트로 Drive·유튜브 권한을 요청해 rclone 형식 파일을 씀." <<OwhGoogleAuth>> as OwhGoogleAuth
  component "==드라이브 백업과 복원\\n<size:10>[owh.drive_backup · rclone]</size>\\n\\n큰 파일은 낱개로, 작은 파일은 묶어서 전송. 목록과 파일을 대조하고 백업·복원 기록을 남김." <<OwhDrive>> as OwhDrive
  component "==유튜브 일부 공개\\n<size:10>[owh.youtube_share]</size>\\n\\n통합 MP4와 join.json으로 챕터를 계산하고 일부 공개로 업로드. 동일 SHA는 기존 링크를 씀. upload/youtube.json에 기록." <<OwhYoutubeShare>> as OwhYoutubeShare
}
component "==구글 드라이브\\n\\n작업 공간 백업 파일·묶음·목록" <<GoogleDrive>> as GoogleDrive
component "==유튜브\\n\\n일부 공개로 요청한 통합 영상과 링크" <<Youtube>> as Youtube
database "==영상 작업 공간\\n<size:10>[workspace.json · analysis/ · jobs/ · edits/ · upload/]</size>\\n\\n등록 원본, 프로필·방송 설명, 분석 자료, 작업 기록과 편별 결과" <<WorkDir>> as WorkDir

Operator .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>필요한 계정과 채널을 골라 구글 승인
OwhDrive .[#8D8D8D,thickness=2].> GoogleDrive : <color:#8D8D8D>백업·복원용 읽기와 쓰기
OwhYoutubeShare .[#8D8D8D,thickness=2].> Youtube : <color:#8D8D8D>선택한 통합본 일부 공개 업로드
OwhDrive .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>백업·복원 기록과 복원 파일
OwhYoutubeShare .[#8D8D8D,thickness=2].> WorkDir : <color:#8D8D8D>upload/youtube.json
Joined .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>MP4·편 시작 시각 제공
FlowsDriveBackupAccess .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>드라이브 접속 인증
FlowsDriveRestoreAccess .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>드라이브 접속 인증
FlowsYoutubeShareAuth .[#8D8D8D,thickness=2].> OwhGoogleAuth : <color:#8D8D8D>채널 확인과 토큰 갱신
FlowsYoutubeShareAuth .[#8D8D8D,thickness=2].> FlowsYoutubeShareChapters
FlowsYoutubeShareChapters .[#8D8D8D,thickness=2].> OwhYoutubeShare : <color:#8D8D8D>통합본으로 챕터 미리보기
@enduml
`;case`scanFlow`:return`@startuml
title "옛 그림 ① 풀스캔 · 전편 타임라인과 후보 단서"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhLegacyIntake>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhReport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<LegacyFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhScan>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<Editor>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhPolicy>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Claude>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
component "==옛 풀스캔 원본 입수\\n<size:10>[owh.intake_url · vod_preflight · source]</size>\\n\\n공개 VOD인지, 길이·SHA가 맞는지 확인하고 edition.json 으로 등록" <<OwhLegacyIntake>> as OwhLegacyIntake
component "==타임라인·원장·감사\\n<size:10>[owh.full_match_report · game_flow_review · segment_report · match_ledger · omission_audit]</size>\\n\\n원본 00:00부터 끝까지 한국어 타임라인과 ★ 사유 점검, 원장·누락 감사" <<OwhReport>> as OwhReport
database "==옛 수동 인계 자료\\n<size:10>[edition.json · complete.json · merge.json · timeline.md/json · review-input.json]</size>\\n\\n입수 등록, 전편 색인, 구간 결과, 사건 판정, 타임라인" <<LegacyFiles>> as LegacyFiles
component "==전편 훑기·독립 재탐색\\n<size:10>[owh.full_visual_run · independent_recall]</size>\\n\\n120초 창 색인, 1시간 안팎 구간 배정, 봉인, 병합" <<OwhScan>> as OwhScan
person "==로컬 검토자·청취자\\n\\n원본을 판독하고 편집점·컷 경계를 정하며, 검토용 영상과 통합본을 봄" <<Editor>> as Editor
component "==모델 선택·호출\\n<size:10>[owh.model_policy · provider_run]</size>\\n\\n작업 성격에 맞는 모델을 고르고 한 번 호출해 영수증을 stdout 으로 냄" <<OwhPolicy>> as OwhPolicy
component "==Claude (기본)\\n<size:10>[hermes chat --oneshot -m]</size>\\n\\n역할별로 모델이 정해짐: simple=Haiku, visual·standard=Sonnet, complex=Opus. 오디오 입력은 없음" <<Claude>> as Claude

Operator .[#8D8D8D,thickness=2].> OwhLegacyIntake : <color:#8D8D8D>공개 VOD 주소 또는 받은 파일을 넘김
OwhLegacyIntake .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>당시 입수 기록 edition.json
Operator .[#8D8D8D,thickness=2].> OwhScan : <color:#8D8D8D>전편 훑기 실행. 내려받은 파일을 넘기는 연결은 사람 손
OwhScan .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>전편 시각 색인 complete.json (120초 창)
OwhScan .[#8D8D8D,thickness=2].> Editor : <color:#8D8D8D>구간별 판독 과제 assignment-i.json. 니루·새지 폴더는 사람만 판독
OwhScan .[#8D8D8D,thickness=2].> OwhPolicy : <color:#8D8D8D>승인된 폴더에서만 모델 판독 요청
OwhPolicy .[#8D8D8D,thickness=2].> Claude : <color:#8D8D8D>complex 역할로 한 번 호출
Editor .[#8D8D8D,thickness=2].> OwhScan : <color:#8D8D8D>구간 반환 local-return-i.json. 규칙을 어기면 그 구간은 봉인 안 됨(HOLD)
OwhScan .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>구간 봉인 shard-i.json 과 병합 merge.json. 일부만 끝나면 잠정(preliminary)
Editor .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>사건 판정 adjudication.json
Editor .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>경기·승패·저챗 구간 나누기 review-input.json
OwhReport .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>타임라인 조립 timeline.md/json, status.json. 판독 대기 시 초안
OwhReport .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>경기 원장·누락 감사 판정
Editor .[#8D8D8D,thickness=2].> Operator : <color:#8D8D8D>후보 목록은 산출물 4개를 사람이 대조. 합치는 코드 없음
@enduml
`;case`selectFlow`:return`@startuml
title "옛 그림 ② 편집점 선택 · ★에서 편집안 잠금까지"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Editor>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhReport>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<LegacyFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhGate>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam person<<Indep>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<JobFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhAuthor>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<OwhPolicy>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam component<<Agy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
person "==로컬 검토자·청취자\\n\\n원본을 판독하고 편집점·컷 경계를 정하며, 검토용 영상과 통합본을 봄" <<Editor>> as Editor
component "==타임라인·원장·감사\\n<size:10>[owh.full_match_report · game_flow_review · segment_report · match_ledger · omission_audit]</size>\\n\\n원본 00:00부터 끝까지 한국어 타임라인과 ★ 사유 점검, 원장·누락 감사" <<OwhReport>> as OwhReport
database "==옛 수동 인계 자료\\n<size:10>[edition.json · complete.json · merge.json · timeline.md/json · review-input.json]</size>\\n\\n입수 등록, 전편 색인, 구간 결과, 사건 판정, 타임라인" <<LegacyFiles>> as LegacyFiles
component "==편집안 검사·잠금\\n<size:10>[owh.creator_packet · semantic_cut · production_admission]</size>\\n\\n형식·길이·층·인벤토리 대조, 경계 재확인, admission_sha256 발급(PLAN 잠금)" <<OwhGate>> as OwhGate
person "==독립 작성·검수자\\n\\n제작자와 다른 사람. 원본 인벤토리를 쓰고, 완성 MP4를 정상속도로 보고 영수증을 씀" <<Indep>> as Indep
database "==편집 입력\\n<size:10>[JOB.json · INVENTORY.json · PLAN.json]</size>\\n\\n후보 작업서, 독립 인벤토리, 사람 또는 작성 모델이 만든 편집안" <<JobFiles>> as JobFiles
component "==후보 → 경계 확정\\n<size:10>[owh.source_author · story_assembly · tail_governance]</size>\\n\\n청취 기록이 확인된 후보에만 컷 경계를 줌. 이음새 결정 대조" <<OwhAuthor>> as OwhAuthor
component "==모델 선택·호출\\n<size:10>[owh.model_policy · provider_run]</size>\\n\\n작업 성격에 맞는 모델을 고르고 한 번 호출해 영수증을 stdout 으로 냄" <<OwhPolicy>> as OwhPolicy
component "==agy (청음 전용)\\n<size:10>[~/.local/bin/agy]</size>\\n\\n소리를 들어야 하는 일만 맡음(listen 역할). 12초 이내 WAV 조각. 작업본·비공개 등급에서만 사람 청음을 임시로 대신함" <<Agy>> as Agy
component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender

Editor .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>★ 편집점 표시와 선정 사유(기대/변화/단서)
OwhReport .[#8D8D8D,thickness=2].> LegacyFiles : <color:#8D8D8D>★ 사유 점검. 설명이 비면 HOLD(판독 대기)
Editor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>★ 를 후보 JOB.json 으로 손으로 옮김. 변환 코드 없음
Editor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>정상속도 청취 기록(listening). 청취 발췌·인계는 수동 절차
OwhAuthor .[#8D8D8D,thickness=2].> OwhPolicy : <color:#8D8D8D>작업본·비공개에서만 agy 청음 요청
OwhPolicy .[#8D8D8D,thickness=2].> Agy : <color:#8D8D8D>12초 이내 WAV 를 듣고 끊김·자연스러움 답
OwhAuthor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>청취가 확인된 경계만 확정. 나머지는 undecided
Editor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>이웃 컷 이음새 청취 결정 audio_joins
OwhGate .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>작업 지시서 brief 지문 발급
Indep .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>독립 원본 인벤토리 INVENTORY.json
Editor .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>PLAN.json 작성(사람 또는 standard 모델). 작성 코드는 없음
OwhGate .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>형식·길이·경계·핀 검사. 하나라도 어긋나면 HOLD(렌더로 못 넘어감)
OwhGate .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>통과하면 admission_sha256 으로 PLAN 잠금
@enduml
`;case`produceFlow`:return`@startuml
title "옛 그림 ③ 제작·납품 · 렌더, 독립 검수, 납품 판정"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Operator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam component<<OwhRender>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<JobFiles>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Indep>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<RenderOut>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Board>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam component<<OwhGovern>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<DeliveryDir>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==운영자\\n\\n방송 원본·콘텐츠 프로필·방송 설명을 준비하고 작업판에서 작업과 공유를 선택" <<Operator>> as Operator
component "==렌더 입구\\n<size:10>[python -m owh.render · render_ffmpeg]</size>\\n\\n사전 점검(자막·이음새·어댑터) 통과 후 샌드박스 렌더, 출력 검사, render-receipt.json" <<OwhRender>> as OwhRender
database "==편집 입력\\n<size:10>[JOB.json · INVENTORY.json · PLAN.json]</size>\\n\\n후보 작업서, 독립 인벤토리, 사람 또는 작성 모델이 만든 편집안" <<JobFiles>> as JobFiles
person "==독립 작성·검수자\\n\\n제작자와 다른 사람. 원본 인벤토리를 쓰고, 완성 MP4를 정상속도로 보고 영수증을 씀" <<Indep>> as Indep
database "==렌더 출력 폴더\\n<size:10>[render.mp4 · render-receipt.json]</size>\\n\\n검사를 모두 통과해야 폴더가 만들어짐. 영수증이 MP4 SHA 에 묶임" <<RenderOut>> as RenderOut
rectangle "==작업 화면 (owh.pipeline)\\n<size:10>[http://127.0.0.1:8091 (launchd local.owh.board)]</size>\\n\\n작업의 진행·소요·토큰·사람 단계와 복구 사유, 제작 예상 시간, 단계 설명을 표시" <<Board>> as Board
component "==납품 직전 최종 판정\\n<size:10>[owh.publish_review.governed]</size>\\n\\n지시서 최신, 검수자≠제작자, 규칙 전부 pass, 영수증 SHA 일치 확인. 호출은 AGENTS.md 규약" <<OwhGovern>> as OwhGovern
database "==지정 납품 폴더\\n\\n이 폴더로 옮기고 완료표를 남기는 코드는 확인되지 않음. 사람 또는 외부 스크립트" <<DeliveryDir>> as DeliveryDir

Operator .[#8D8D8D,thickness=2].> OwhRender : <color:#8D8D8D>python -m owh.render PLAN.json OUT_DIR. 등급(release·draft·private) 선택
OwhRender .[#8D8D8D,thickness=2].> JobFiles : <color:#8D8D8D>편집안·인벤토리 재검사, 자막 선노출·이음새·어댑터 점검. 하나라도 실패하면 폴더를 안 만듦
OwhRender .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>샌드박스 렌더, 출력 검사, render.mp4 와 render-receipt.json
OwhRender .[#8D8D8D,thickness=2].> Board : <color:#8D8D8D>작업(produce) 밖에서 돌린 결과를 작업 화면에 보내는 연결은 없음
Indep .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>완성 MP4 를 정상속도로 시청. draft·private 등급은 납품 불가(HOLD)
Indep .[#8D8D8D,thickness=2].> OwhGovern : <color:#8D8D8D>독립 검수 영수증 RECEIPT.json 넘김
OwhGovern .[#8D8D8D,thickness=2].> RenderOut : <color:#8D8D8D>지시서·검수자·규칙·영수증 SHA 확인. 아니면 HOLD(납품 보류)
Operator .[#8D8D8D,thickness=2].> DeliveryDir : <color:#8D8D8D>납품 폴더 이동·완료표. 코드 없음, 사람 또는 외부 스크립트
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};