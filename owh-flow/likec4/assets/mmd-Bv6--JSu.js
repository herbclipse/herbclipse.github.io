var e=e=>{switch(e){case`index`:return`---
title: "하네스 전체 구조"
---
graph TB
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  Indep@{ icon: "fa:user", shape: rounded, label: "독립 작성·검수자" }
  SourceVod@{ shape: disk, label: "원본 VOD" }
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  Flows@{ shape: rectangle, label: "작업 흐름" }
  Owh@{ shape: rectangle, label: "하네스 owh" }
  Editor@{ icon: "fa:user", shape: rounded, label: "로컬 검토자·청취자" }
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  Gpt@{ shape: rectangle, label: "GPT (명시 선택 시만)" }
  Agy@{ shape: rectangle, label: "agy (청음 전용)" }
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  RenderOut@{ shape: disk, label: "렌더 출력 폴더" }
  Joined@{ shape: disk, label: "통합 MP4와 잇기 기록" }
  GoogleDrive@{ shape: rectangle, label: "구글 드라이브" }
  Youtube@{ shape: rectangle, label: "유튜브" }
  Operator -. "\`진행·소요·토큰 확인, 사람 단계 완료\`" .-> Board
  Board -. "\`작업 진행·소요·토큰 보기\`" .-> Flows
  Flows -. "\`AUTHOR_MODEL 로 편집안 작성\`" .-> Claude
  Operator -. "\`[...]\`" .-> Owh
  Indep -. "\`RECEIPT.json\`" .-> Owh
  Board -. "\`[...]\`" .-> Owh
  Flows -. "\`[...]\`" .-> Owh
  Owh -. "\`구간 판독 과제\`" .-> Editor
  Owh -. "\`[...]\`" .-> Claude
  Owh -. "\`명시 선택 시\`" .-> Gpt
  Owh -. "\`[...]\`" .-> Agy
  Owh -. "\`[...]\`" .-> Flows
  SourceVod -. "\`원본 주소 또는 로컬 파일\`" .-> Flows
  Flows -. "\`[...]\`" .-> WorkDir
  Owh -. "\`[...]\`" .-> WorkDir
  WorkDir -. "\`편·작업 기록·방송 타임라인\`" .-> Flows
  Owh -. "\`[...]\`" .-> RenderOut
  Owh -. "\`통합 MP4·join.json 기록\`" .-> Joined
  Joined -. "\`MP4·편 시작 시각 제공\`" .-> Owh
  Owh -. "\`백업·복원용 읽기와 쓰기\`" .-> GoogleDrive
  Owh -. "\`선택한 통합본 일부 공개 업로드\`" .-> Youtube
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class SourceVod,WorkDir,RenderOut,Joined slate
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows,Owh green
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Claude,Gpt amber
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Agy indigo
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class GoogleDrive,Youtube blue
  linkStyle 0,1,2,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 3,6 stroke:#8D8D8D
`;case`owhInside`:return`---
title: "하네스 코드와 작업판"
---
graph TB
  Flows@{ shape: rectangle, label: "작업 흐름" }
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  Indep@{ icon: "fa:user", shape: rounded, label: "독립 작성·검수자" }
  Joined@{ shape: disk, label: "통합 MP4와 잇기 기록" }
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  subgraph Owh["\`하네스 owh\`"]
    Owh.Intake@{ shape: rectangle, label: "영상 받기와 시각 보정" }
    Owh.Profiles@{ shape: rectangle, label: "콘텐츠 프로필과 화면 배치" }
    Owh.Render@{ shape: rectangle, label: "렌더 입구" }
    Owh.Queue@{ shape: rectangle, label: "동시 제작 대기열" }
    Owh.ReportExport@{ shape: rectangle, label: "제작 보고서 만들기" }
    Owh.Drive@{ shape: rectangle, label: "드라이브 백업과 복원" }
    Owh.YoutubeShare@{ shape: rectangle, label: "유튜브 일부 공개" }
    Owh.GoogleAuth@{ shape: rectangle, label: "구글 승인과 갱신 토큰" }
    Owh.Finish@{ shape: rectangle, label: "마무리·청음" }
    Owh.Fix@{ shape: rectangle, label: "HOLD 고치기 지시문" }
    Owh.Contact@{ shape: rectangle, label: "장면 시트" }
    Owh.Joiner@{ shape: rectangle, label: "범퍼 넣어 잇기" }
    Owh.Reframe@{ shape: rectangle, label: "오버워치 쇼츠 세로 창" }
    Owh.Govern@{ shape: rectangle, label: "납품 직전 최종 판정" }
    Owh.Resume@{ shape: rectangle, label: "멈춘 실행기 자동 재개" }
    Owh.Eta@{ shape: rectangle, label: "편 제작 예상 시간" }
    Owh.StepCards@{ shape: rectangle, label: "단계 설명 카드" }
    Owh.Scan@{ shape: rectangle, label: "전편 훑기·독립 재탐색" }
    Owh.Author@{ shape: rectangle, label: "후보 → 경계 확정" }
    Owh.LegacyIntake@{ shape: rectangle, label: "옛 풀스캔 원본 입수" }
    Owh.Report@{ shape: rectangle, label: "타임라인·원장·감사" }
    Owh.Gate@{ shape: rectangle, label: "편집안 검사·잠금" }
    Owh.Analysis@{ shape: rectangle, label: "프로필별 분석 지시문" }
    Owh.Templates@{ shape: rectangle, label: "프로필별 제작 지시문" }
    Owh.Focus@{ shape: rectangle, label: "세로 쇼츠 한 칸 초점" }
    Owh.ListenSwitch@{ shape: rectangle, label: "청음 스위치" }
    Owh.Ff@{ shape: rectangle, label: "ffmpeg 통로" }
    Owh.Runner@{ shape: rectangle, label: "작업 실행기" }
    Owh.Policy@{ shape: rectangle, label: "모델 선택·호출" }
    Owh.Pools@{ shape: rectangle, label: "자원 풀" }
    Owh.Failure@{ shape: rectangle, label: "실패 분류와 단계 재시도" }
  end
  GoogleDrive@{ shape: rectangle, label: "구글 드라이브" }
  Youtube@{ shape: rectangle, label: "유튜브" }
  RenderOut@{ shape: disk, label: "렌더 출력 폴더" }
  DeliveryDir@{ shape: disk, label: "지정 납품 폴더" }
  Editor@{ icon: "fa:user", shape: rounded, label: "로컬 검토자·청취자" }
  LegacyFiles@{ shape: disk, label: "옛 수동 인계 자료" }
  JobFiles@{ shape: disk, label: "편집 입력" }
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  Gpt@{ shape: rectangle, label: "GPT (명시 선택 시만)" }
  Agy@{ shape: rectangle, label: "agy (청음 전용)" }
  Flows -. "\`영상 확인과 URL 시작 시각 정리\`" .-> Owh.Intake
  Flows -. "\`[...]\`" .-> Owh.Profiles
  Flows -. "\`검사 통과 후 검토용(draft) 렌더\`" .-> Owh.Render
  Flows -. "\`AUTO_PRODUCE=1이면 새 편을 대기열에 등록\`" .-> Owh.Queue
  Flows -. "\`보고서 본문 작성\`" .-> Owh.ReportExport
  Flows -. "\`[...]\`" .-> Owh.Drive
  Flows -. "\`[...]\`" .-> Owh.YoutubeShare
  Flows -. "\`[...]\`" .-> Owh.GoogleAuth
  Flows -. "\`plan_finish --listen --wait-quota\`" .-> Owh.Finish
  Flows -. "\`고치기 지시문\`" .-> Owh.Fix
  Flows -. "\`장면 시트\`" .-> Owh.Contact
  Flows -. "\`[...]\`" .-> Owh.Joiner
  Flows -. "\`오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때\`" .-> Owh.Reframe
  Operator -. "\`등급 선택·실행\`" .-> Owh.Render
  Operator -. "\`필요한 계정과 채널을 골라 구글 승인\`" .-> Owh.GoogleAuth
  Indep -. "\`RECEIPT.json\`" .-> Owh.Govern
  Joined -. "\`MP4·편 시작 시각 제공\`" .-> Owh.YoutubeShare
  Board -. "\`30초마다 빈자리 확인 · 대기열 조작\`" .-> Owh.Queue
  Board -. "\`작업 실행·재시도·재개 요청\`" .-> Owh.Runner
  Board -. "\`주기적으로 실행기 유실 확인\`" .-> Owh.Resume
  Board -. "\`예상 시간 요청\`" .-> Owh.Eta
  Board -. "\`흐름·단계 설명 표시\`" .-> Owh.StepCards
  Owh.Profiles -. "\`프로필별 분석 지시문\`" .-> Owh.Analysis
  Owh.Profiles -. "\`프로필별 제작 지시문\`" .-> Owh.Templates
  Owh.Render -. "\`mixed·talk 세로 쇼츠의 초점 구간과 화면 구성\`" .-> Owh.Focus
  Owh.Scan -. "\`구간 판독 요청(승인된 폴더만)\`" .-> Owh.Policy
  Owh.Author -. "\`청음 요청(작업본·비공개만)\`" .-> Owh.Policy
  Owh.Render -. "\`ffmpeg 렌더\`" .-> Owh.Ff
  Owh.Runner -. "\`단계 실패 분류와 재시도 판단\`" .-> Owh.Failure
  Owh.Resume -. "\`대상 작업만 다시 실행\`" .-> Owh.Runner
  Owh.Ff -. "\`cpu 풀 칸을 스레드 수만큼 쥠\`" .-> Owh.Pools
  Owh.Finish -. "\`청음 호출 한도\`" .-> Owh.Pools
  Owh.Contact -. "\`프레임 추출\`" .-> Owh.Ff
  Owh.Joiner -. "\`범퍼와 통합본을 처리\`" .-> Owh.Ff
  Owh.Finish -. "\`off 면 청음 건너뜀(미청음)\`" .-> Owh.ListenSwitch
  Owh.Analysis -. "\`AI 단계에 조합한 지시문\`" .-> Flows
  Owh.Templates -. "\`[...]\`" .-> Flows
  Owh.Scan -. "\`구간 판독 과제\`" .-> Editor
  Owh.Scan -. "\`색인·구간 결과·merge.json\`" .-> LegacyFiles
  Owh.Report -. "\`timeline.md/json · status.json\`" .-> LegacyFiles
  Owh.Author -. "\`확정 경계 (계획 입력 JSON)\`" .-> JobFiles
  Owh.Gate -. "\`편집안 검사·admission\`" .-> JobFiles
  Owh.Render -. "\`render.mp4 + 영수증\`" .-> RenderOut
  Owh.Govern -. "\`영수증 SHA 대조\`" .-> RenderOut
  Owh.Govern -. "\`통과 후 이동은 사람 손\`" .-> DeliveryDir
  Owh.Queue -. "\`빈 자리만큼 검토용 작업 시작\`" .-> Flows
  Owh.Runner -. "\`이벤트·상태·산출물 기록\`" .-> WorkDir
  Owh.Eta -. "\`이전 목록·성공·재제작 이력을 읽음\`" .-> WorkDir
  Owh.Drive -. "\`백업·복원 기록과 복원 파일\`" .-> WorkDir
  Owh.Drive -. "\`백업·복원용 읽기와 쓰기\`" .-> GoogleDrive
  Owh.YoutubeShare -. "\`upload/youtube.json\`" .-> WorkDir
  Owh.YoutubeShare -. "\`선택한 통합본 일부 공개 업로드\`" .-> Youtube
  Owh.ListenSwitch -. "\`on 일 때만 청음 요청 (agy 풀 16)\`" .-> Agy
  Owh.Fix -. "\`FIX_MODEL 로 고치기\`" .-> Claude
  Owh.Joiner -. "\`통합 MP4·join.json 기록\`" .-> Joined
  Owh.Policy -. "\`역할별 모델 호출\`" .-> Claude
  Owh.Policy -. "\`명시 선택 시\`" .-> Gpt
  Owh.Policy -. "\`청음(listen)\`" .-> Agy
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows,Owh.Intake,Owh.Profiles,Owh.Render,Owh.Queue,Owh.ReportExport,Owh.Drive,Owh.YoutubeShare,Owh.GoogleAuth,Owh.Finish,Owh.Fix,Owh.Contact,Owh.Joiner,Owh.Reframe,Owh.Govern,Owh.Resume,Owh.Eta,Owh.StepCards,Owh.Scan,Owh.Author,Owh.LegacyIntake,Owh.Report,Owh.Gate,Owh.Analysis,Owh.Templates,Owh.Focus,Owh.ListenSwitch,Owh.Ff,Owh.Runner,Owh.Policy,Owh.Pools,Owh.Failure green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class Joined,RenderOut,DeliveryDir,LegacyFiles,JobFiles,WorkDir slate
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class GoogleDrive,Youtube blue
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Claude,Gpt amber
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Agy indigo
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,45,46,47,48,49,50,51,52,53,54,55,56,57 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 12,14,44 stroke:#8D8D8D
`;case`whoDoes`:return`---
title: "누가 무엇을 맡나: 사람·모델·agy 와 코드의 접점"
---
graph TB
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  Editor@{ icon: "fa:user", shape: rounded, label: "로컬 검토자·청취자" }
  Indep@{ icon: "fa:user", shape: rounded, label: "독립 작성·검수자" }
  subgraph Owh["\`하네스 owh\`"]
    Owh.Intake@{ shape: rectangle, label: "영상 받기와 시각 보정" }
    Owh.Gate@{ shape: rectangle, label: "편집안 검사·잠금" }
    Owh.ReportExport@{ shape: rectangle, label: "제작 보고서 만들기" }
    Owh.Drive@{ shape: rectangle, label: "드라이브 백업과 복원" }
    Owh.YoutubeShare@{ shape: rectangle, label: "유튜브 일부 공개" }
    Owh.Reframe@{ shape: rectangle, label: "오버워치 쇼츠 세로 창" }
    Owh.Render@{ shape: rectangle, label: "렌더 입구" }
    Owh.GoogleAuth@{ shape: rectangle, label: "구글 승인과 갱신 토큰" }
    Owh.Govern@{ shape: rectangle, label: "납품 직전 최종 판정" }
    Owh.Fix@{ shape: rectangle, label: "HOLD 고치기 지시문" }
    Owh.Profiles@{ shape: rectangle, label: "콘텐츠 프로필과 화면 배치" }
    Owh.Author@{ shape: rectangle, label: "후보 → 경계 확정" }
    Owh.Resume@{ shape: rectangle, label: "멈춘 실행기 자동 재개" }
    Owh.Finish@{ shape: rectangle, label: "마무리·청음" }
    Owh.Contact@{ shape: rectangle, label: "장면 시트" }
    Owh.Joiner@{ shape: rectangle, label: "범퍼 넣어 잇기" }
    Owh.Queue@{ shape: rectangle, label: "동시 제작 대기열" }
    Owh.Eta@{ shape: rectangle, label: "편 제작 예상 시간" }
    Owh.StepCards@{ shape: rectangle, label: "단계 설명 카드" }
    Owh.Focus@{ shape: rectangle, label: "세로 쇼츠 한 칸 초점" }
    Owh.Analysis@{ shape: rectangle, label: "프로필별 분석 지시문" }
    Owh.Templates@{ shape: rectangle, label: "프로필별 제작 지시문" }
    Owh.Policy@{ shape: rectangle, label: "모델 선택·호출" }
    Owh.Runner@{ shape: rectangle, label: "작업 실행기" }
    Owh.ListenSwitch@{ shape: rectangle, label: "청음 스위치" }
    Owh.Ff@{ shape: rectangle, label: "ffmpeg 통로" }
    Owh.Failure@{ shape: rectangle, label: "실패 분류와 단계 재시도" }
    Owh.Pools@{ shape: rectangle, label: "자원 풀" }
  end
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  Gpt@{ shape: rectangle, label: "GPT (명시 선택 시만)" }
  Agy@{ shape: rectangle, label: "agy (청음 전용)" }
  Operator -. "\`등급 선택·실행\`" .-> Owh.Render
  Operator -. "\`필요한 계정과 채널을 골라 구글 승인\`" .-> Owh.GoogleAuth
  Indep -. "\`RECEIPT.json\`" .-> Owh.Govern
  Owh.ListenSwitch -. "\`on 일 때만 청음 요청 (agy 풀 16)\`" .-> Agy
  Owh.Fix -. "\`FIX_MODEL 로 고치기\`" .-> Claude
  Owh.Policy -. "\`역할별 모델 호출\`" .-> Claude
  Owh.Policy -. "\`명시 선택 시\`" .-> Gpt
  Owh.Policy -. "\`청음(listen)\`" .-> Agy
  Owh.Profiles -. "\`프로필별 분석 지시문\`" .-> Owh.Analysis
  Owh.Profiles -. "\`프로필별 제작 지시문\`" .-> Owh.Templates
  Owh.Render -. "\`mixed·talk 세로 쇼츠의 초점 구간과 화면 구성\`" .-> Owh.Focus
  Owh.Author -. "\`청음 요청(작업본·비공개만)\`" .-> Owh.Policy
  Owh.Render -. "\`ffmpeg 렌더\`" .-> Owh.Ff
  Owh.Runner -. "\`단계 실패 분류와 재시도 판단\`" .-> Owh.Failure
  Owh.Resume -. "\`대상 작업만 다시 실행\`" .-> Owh.Runner
  Owh.Ff -. "\`cpu 풀 칸을 스레드 수만큼 쥠\`" .-> Owh.Pools
  Owh.Finish -. "\`청음 호출 한도\`" .-> Owh.Pools
  Owh.Contact -. "\`프레임 추출\`" .-> Owh.Ff
  Owh.Joiner -. "\`범퍼와 통합본을 처리\`" .-> Owh.Ff
  Owh.Finish -. "\`off 면 청음 건너뜀(미청음)\`" .-> Owh.ListenSwitch
  Operator -. "\`진행·소요·토큰 확인, 사람 단계 완료\`" .-> Board
  Board -. "\`30초마다 빈자리 확인 · 대기열 조작\`" .-> Owh.Queue
  Board -. "\`작업 실행·재시도·재개 요청\`" .-> Owh.Runner
  Board -. "\`주기적으로 실행기 유실 확인\`" .-> Owh.Resume
  Board -. "\`예상 시간 요청\`" .-> Owh.Eta
  Board -. "\`흐름·단계 설명 표시\`" .-> Owh.StepCards
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Owh.Intake,Owh.Gate,Owh.ReportExport,Owh.Drive,Owh.YoutubeShare,Owh.Reframe,Owh.Render,Owh.GoogleAuth,Owh.Govern,Owh.Fix,Owh.Profiles,Owh.Author,Owh.Resume,Owh.Finish,Owh.Contact,Owh.Joiner,Owh.Queue,Owh.Eta,Owh.StepCards,Owh.Focus,Owh.Analysis,Owh.Templates,Owh.Policy,Owh.Runner,Owh.ListenSwitch,Owh.Ff,Owh.Failure,Owh.Pools green
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Claude,Gpt amber
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Agy indigo
  linkStyle 0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1 stroke:#8D8D8D
`;case`pipelineFlow`:return`---
title: "영상 받기부터 제작·보고서·보관·공유까지"
---
graph LR
  Joined@{ shape: disk, label: "통합 MP4와 잇기 기록" }
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  subgraph Flows["\`작업 흐름\`"]
    Flows.Intake@{ shape: rectangle, label: "영상 받기 (intake)" }
    Flows.DriveBackup@{ shape: rectangle, label: "드라이브 백업 (drive-backup)" }
    Flows.DriveRestore@{ shape: rectangle, label: "드라이브 복원 (drive-restore)" }
    Flows.Report@{ shape: rectangle, label: "제작 보고서 (report)" }
    Flows.Analyze@{ shape: rectangle, label: "풀영상 분석 (analyze)" }
    Flows.Draft@{ shape: rectangle, label: "검토용 편 제작 (draft)" }
    Flows.Join@{ shape: rectangle, label: "롱폼 통합 (join)" }
    Flows.JoinShorts@{ shape: rectangle, label: "쇼츠 통합 (join-shorts)" }
    Flows.YoutubeShare@{ shape: rectangle, label: "유튜브 공유 (youtube-share)" }
  end
  subgraph Owh["\`하네스 owh\`"]
    Owh.Queue@{ shape: rectangle, label: "동시 제작 대기열" }
    Owh.Drive@{ shape: rectangle, label: "드라이브 백업과 복원" }
    Owh.YoutubeShare@{ shape: rectangle, label: "유튜브 일부 공개" }
  end
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  Flows.Intake -. "\`등록 뒤 분석을 요청했을 때 시작\`" .-> Flows.Analyze
  Flows.Draft -. "\`롱폼 편에서 별도 통합 작업 시작\`" .-> Flows.Join
  Flows.Draft -. "\`세로 쇼츠에서 별도 통합 작업 시작\`" .-> Flows.JoinShorts
  Flows.Join -. "\`롱폼 통합본 공유 선택\`" .-> Flows.YoutubeShare
  Flows.JoinShorts -. "\`쇼츠 통합본 공유 선택\`" .-> Flows.YoutubeShare
  Flows.Analyze -. "\`AUTO_PRODUCE=1이면 새 편을 대기열에 등록\`" .-> Owh.Queue
  Owh.Queue -. "\`빈 자리만큼 검토용 작업 시작\`" .-> Flows.Draft
  Flows.DriveBackup -. "\`[...]\`" .-> Owh.Drive
  Flows.DriveRestore -. "\`[...]\`" .-> Owh.Drive
  Flows.YoutubeShare -. "\`[...]\`" .-> Owh.YoutubeShare
  Flows.Intake -. "\`원본 등록·프로필·방송 설명\`" .-> WorkDir
  Flows.Analyze -. "\`편 목록과 우선순위\`" .-> WorkDir
  Flows.Report -. "\`upload/보고서에 결과 보관\`" .-> WorkDir
  Owh.Drive -. "\`백업·복원 기록과 복원 파일\`" .-> WorkDir
  Owh.YoutubeShare -. "\`upload/youtube.json\`" .-> WorkDir
  WorkDir -. "\`편·작업 기록·방송 타임라인\`" .-> Flows.Report
  Joined -. "\`MP4·편 시작 시각 제공\`" .-> Owh.YoutubeShare
  Board -. "\`30초마다 빈자리 확인 · 대기열 조작\`" .-> Owh.Queue
  Board -. "\`작업 진행·소요·토큰 보기\`" .-> Flows
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class Joined,WorkDir slate
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.Intake,Flows.DriveBackup,Flows.DriveRestore,Flows.Report,Flows.Analyze,Owh.Queue,Owh.Drive,Flows.Draft,Flows.Join,Flows.JoinShorts,Flows.YoutubeShare,Owh.YoutubeShare green
  linkStyle 0,5,6,7,8,9,10,11,12,13,14,15,16,17,18 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,2,3,4 stroke:#8D8D8D
`;case`intakeFlow`:return`---
title: "영상 받기 (intake)"
---
graph LR
  subgraph FlowsIntake["\`영상 받기 (intake)\`"]
    FlowsIntake.Resolve@{ shape: rectangle, label: "1. 무엇인지 확인" }
    FlowsIntake.Fetch@{ shape: rectangle, label: "2. 받기" }
    FlowsIntake.Verify@{ shape: rectangle, label: "3. 영상 확인" }
    FlowsIntake.Register@{ shape: rectangle, label: "4. 작업 공간 등록" }
    FlowsIntake.Next@{ shape: rectangle, label: "5. 다음: 분석 시작" }
  end
  Owh@{ shape: rectangle, label: "하네스 owh" }
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  FlowsAnalyze@{ shape: rectangle, label: "풀영상 분석 (analyze)" }
  FlowsIntake.Resolve -.-> FlowsIntake.Fetch
  FlowsIntake.Fetch -.-> FlowsIntake.Verify
  FlowsIntake.Verify -.-> FlowsIntake.Register
  FlowsIntake.Register -.-> FlowsIntake.Next
  FlowsIntake.Verify -. "\`영상 확인과 URL 시작 시각 정리\`" .-> Owh
  FlowsIntake.Register -. "\`등록할 프로필 확인\`" .-> Owh
  FlowsIntake.Register -. "\`원본 등록·프로필·방송 설명\`" .-> WorkDir
  FlowsIntake.Next -. "\`등록 뒤 분석을 요청했을 때 시작\`" .-> FlowsAnalyze
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsIntake.Resolve,FlowsIntake.Fetch,FlowsIntake.Verify,FlowsIntake.Register,FlowsIntake.Next,Owh,FlowsAnalyze green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class WorkDir slate
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`analyzeFlow`:return`---
title: "풀영상 분석과 제작 대기열 (analyze 19단계)"
---
graph TB
  FlowsIntake@{ shape: rectangle, label: "영상 받기 (intake)" }
  subgraph FlowsAnalyze["\`풀영상 분석 (analyze)\`"]
    FlowsAnalyze.Layout@{ shape: rectangle, label: "1. 화면 배치 확인 (없으면 여기서 멈춤)" }
    FlowsAnalyze.Preflight@{ shape: rectangle, label: "2. 사전 점검: 길이·코덱·디스크 (통과/실패)" }
    FlowsAnalyze.Asr@{ shape: rectangle, label: "3. 전사 (owh.asr: 조각·이어 하기)" }
    FlowsAnalyze.Visual@{ shape: rectangle, label: "4. 전편 화면 표본" }
    FlowsAnalyze.Text_index@{ shape: rectangle, label: "5. 화면 글자 색인" }
    FlowsAnalyze.Signals@{ shape: rectangle, label: "6. 신호 표 (전사 다음)" }
    FlowsAnalyze.Timeline@{ shape: rectangle, label: "7. 통합 타임라인 (AI + 검사)" }
    FlowsAnalyze.Layers@{ shape: rectangle, label: "8. 방송 층 (AI)" }
    FlowsAnalyze.Windows@{ shape: rectangle, label: "9. 후보 찾기 구간 나누기 (약 50분, 앞뒤 3분 겹침, 최대 8)" }
    FlowsAnalyze.Discover1@{ shape: rectangle, label: "10-1. 후보 찾기 구간 1 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover2@{ shape: rectangle, label: "10-2. 후보 찾기 구간 2 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover3@{ shape: rectangle, label: "10-3. 후보 찾기 구간 3 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover4@{ shape: rectangle, label: "10-4. 후보 찾기 구간 4 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover5@{ shape: rectangle, label: "10-5. 후보 찾기 구간 5 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover6@{ shape: rectangle, label: "10-6. 후보 찾기 구간 6 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover7@{ shape: rectangle, label: "10-7. 후보 찾기 구간 7 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Discover8@{ shape: rectangle, label: "10-8. 후보 찾기 구간 8 (AI, 구간 밖이면 건너뜀)" }
    FlowsAnalyze.Episodes@{ shape: rectangle, label: "11. 편 목록 (AI)" }
    FlowsAnalyze.Produce@{ shape: rectangle, label: "12. 편 제작 시작 (편 전부를 대기열에)" }
  end
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  Owh@{ shape: rectangle, label: "하네스 owh" }
  FlowsIntake -. "\`등록 뒤 분석을 요청했을 때 시작\`" .-> FlowsAnalyze.Layout
  FlowsAnalyze.Layout -.-> FlowsAnalyze.Preflight
  FlowsAnalyze.Preflight -.-> FlowsAnalyze.Asr
  FlowsAnalyze.Preflight -.-> FlowsAnalyze.Visual
  FlowsAnalyze.Preflight -.-> FlowsAnalyze.Text_index
  FlowsAnalyze.Asr -.-> FlowsAnalyze.Signals
  FlowsAnalyze.Asr -.-> FlowsAnalyze.Timeline
  FlowsAnalyze.Visual -.-> FlowsAnalyze.Timeline
  FlowsAnalyze.Text_index -.-> FlowsAnalyze.Timeline
  FlowsAnalyze.Signals -.-> FlowsAnalyze.Timeline
  FlowsAnalyze.Timeline -.-> FlowsAnalyze.Layers
  FlowsAnalyze.Layers -.-> FlowsAnalyze.Windows
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover1
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover2
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover3
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover4
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover5
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover6
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover7
  FlowsAnalyze.Windows -.-> FlowsAnalyze.Discover8
  FlowsAnalyze.Discover1 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover2 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover3 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover4 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover5 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover6 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover7 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Discover8 -.-> FlowsAnalyze.Episodes
  FlowsAnalyze.Episodes -.-> FlowsAnalyze.Produce
  FlowsAnalyze.Layout -. "\`프로필별 필수 영역 확인\`" .-> Owh
  FlowsAnalyze.Preflight -. "\`프로필과 방송 설명 확인\`" .-> Owh
  FlowsAnalyze.Episodes -. "\`편 목록과 우선순위\`" .-> WorkDir
  FlowsAnalyze.Produce -. "\`AUTO_PRODUCE=1이면 새 편을 대기열에 등록\`" .-> Owh
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsIntake,FlowsAnalyze.Layout,FlowsAnalyze.Preflight,FlowsAnalyze.Asr,FlowsAnalyze.Visual,FlowsAnalyze.Text_index,FlowsAnalyze.Signals,FlowsAnalyze.Windows,FlowsAnalyze.Produce,Owh green
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class FlowsAnalyze.Timeline,FlowsAnalyze.Layers,FlowsAnalyze.Discover1,FlowsAnalyze.Discover2,FlowsAnalyze.Discover3,FlowsAnalyze.Discover4,FlowsAnalyze.Discover5,FlowsAnalyze.Discover6,FlowsAnalyze.Discover7,FlowsAnalyze.Discover8,FlowsAnalyze.Episodes amber
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class WorkDir slate
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`draftFlow`:return`---
title: "검토용 편 제작과 HOLD 재검사 (draft 14단계)"
---
graph LR
  Owh@{ shape: rectangle, label: "하네스 owh" }
  subgraph FlowsDraft["\`검토용 편 제작 (draft)\`"]
    FlowsDraft.Meta@{ shape: rectangle, label: "1. 영상 정보" }
    FlowsDraft.Sweep@{ shape: rectangle, label: "1-1. 컷 훑기 (명령: 컷마다 킬로그·채팅·인물 구간을 미리 뽑음)" }
    FlowsDraft.Author@{ shape: rectangle, label: "2. 편집안 쓰기 (AI)" }
    FlowsDraft.Listen@{ shape: rectangle, label: "3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)" }
    FlowsDraft.Listen_route@{ shape: rectangle, label: "마무리 통과?" }
    FlowsDraft.Fix_skip@{ shape: rectangle, label: "3-1. 고치기 필요 없음 (통과)" }
    FlowsDraft.Plan_fix@{ shape: rectangle, label: "3-1. HOLD 고치기 (AI)" }
    FlowsDraft.Recheck@{ shape: rectangle, label: "3-2. 고친 편집안 재검사 (걸리면 같은 실행에서 다시 고침)" }
    FlowsDraft.Render@{ shape: rectangle, label: "4. 영상 만들기 (검사 통과 후 검토용)" }
    FlowsDraft.Sheet@{ shape: rectangle, label: "5. 장면 시트 (효과·태그·확대마다 1장)" }
    FlowsDraft.Sfx@{ shape: rectangle, label: "5-1. 효과음 제안 (장면 유형·판례로 음원 고르기)" }
    FlowsDraft.Unused@{ shape: rectangle, label: "5-2. 안 쓴 것 목록 (훑기가 찾았지만 편집안에 안 넣은 것)" }
    FlowsDraft.Retro@{ shape: rectangle, label: "5-3. 작성 회고 (검사 몇 번, 왜 막혔나)" }
    FlowsDraft.Watch@{ icon: "fa:user", shape: rounded, label: "6. 검토용 영상 보기 (사람)" }
  end
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  FlowsJoin@{ shape: rectangle, label: "롱폼 통합 (join)" }
  FlowsJoinShorts@{ shape: rectangle, label: "쇼츠 통합 (join-shorts)" }
  Owh -. "\`빈 자리만큼 검토용 작업 시작\`" .-> FlowsDraft.Meta
  Owh -. "\`편집안 작성 지시문\`" .-> FlowsDraft.Author
  Owh -. "\`프로필별 수정 지시문\`" .-> FlowsDraft.Plan_fix
  FlowsDraft.Meta -.-> FlowsDraft.Sweep
  FlowsDraft.Sweep -.-> FlowsDraft.Author
  FlowsDraft.Author -.-> FlowsDraft.Listen
  FlowsDraft.Listen -.-> FlowsDraft.Listen_route
  FlowsDraft.Listen_route -. "\`통과 (ok)\`" .-> FlowsDraft.Fix_skip
  FlowsDraft.Listen_route -. "\`멈춤 → AI 가 고침 (hold)\`" .-> FlowsDraft.Plan_fix
  FlowsDraft.Fix_skip -.-> FlowsDraft.Render
  FlowsDraft.Plan_fix -.-> FlowsDraft.Recheck
  FlowsDraft.Recheck -. "\`같은 재검사 단계 안에서 다시 수정 (FIX_ROUNDS)\`" .-> FlowsDraft.Plan_fix
  FlowsDraft.Recheck -.-> FlowsDraft.Render
  FlowsDraft.Render -.-> FlowsDraft.Sheet
  FlowsDraft.Render -.-> FlowsDraft.Sfx
  FlowsDraft.Render -.-> FlowsDraft.Unused
  FlowsDraft.Render -.-> FlowsDraft.Retro
  FlowsDraft.Sheet -.-> FlowsDraft.Watch
  FlowsDraft.Sfx -.-> FlowsDraft.Watch
  FlowsDraft.Unused -.-> FlowsDraft.Watch
  FlowsDraft.Author -. "\`AUTHOR_MODEL 로 편집안 작성\`" .-> Claude
  FlowsDraft.Author -. "\`오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때\`" .-> Owh
  FlowsDraft.Listen -. "\`plan_finish --listen --wait-quota\`" .-> Owh
  FlowsDraft.Plan_fix -. "\`고치기 지시문\`" .-> Owh
  FlowsDraft.Render -. "\`검사 통과 후 검토용(draft) 렌더\`" .-> Owh
  FlowsDraft.Sheet -. "\`장면 시트\`" .-> Owh
  FlowsDraft.Watch -. "\`롱폼 편에서 별도 통합 작업 시작\`" .-> FlowsJoin
  FlowsDraft.Watch -. "\`세로 쇼츠에서 별도 통합 작업 시작\`" .-> FlowsJoinShorts
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Owh,FlowsDraft.Meta,FlowsDraft.Sweep,FlowsDraft.Listen,FlowsDraft.Fix_skip,FlowsDraft.Recheck,FlowsDraft.Render,FlowsDraft.Sheet,FlowsDraft.Sfx,FlowsDraft.Unused,FlowsDraft.Retro,FlowsJoin,FlowsJoinShorts green
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class FlowsDraft.Author,Claude,FlowsDraft.Plan_fix amber
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class FlowsDraft.Listen_route secondary
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,22,23,24,25 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 11 stroke:#AC4D39,stroke-dasharray:8 4
  linkStyle 21,26,27 stroke:#8D8D8D
`;case`joinFlow`:return`---
title: "잇기 (join, join-shorts): 모으기 → 범퍼 넣어 잇기 → 사람 보기"
---
graph LR
  subgraph Flows["\`작업 흐름\`"]
    subgraph Flows.Join["\`롱폼 통합 (join)\`"]
      Flows.Join.Collect@{ shape: rectangle, label: "1. 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상)" }
      Flows.Join.Join@{ shape: rectangle, label: "2. 범퍼 넣어 한 통으로 잇기 (명령)" }
      Flows.Join.Watch@{ icon: "fa:user", shape: rounded, label: "3. 이어 붙인 롱폼 보기 (사람)" }
    end
    subgraph Flows.JoinShorts["\`쇼츠 통합 (join-shorts)\`"]
      Flows.JoinShorts.Collect@{ shape: rectangle, label: "1. 쇼츠 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상, 세로만)" }
      Flows.JoinShorts.Join@{ shape: rectangle, label: "2. 범퍼 넣어 한 통으로 잇기 (명령)" }
      Flows.JoinShorts.Watch@{ icon: "fa:user", shape: rounded, label: "3. 이어 붙인 영상 보기 (사람)" }
    end
  end
  subgraph Owh["\`하네스 owh\`"]
    Owh.Joiner@{ shape: rectangle, label: "범퍼 넣어 잇기" }
    Owh.Ff@{ shape: rectangle, label: "ffmpeg 통로" }
  end
  Flows.Join.Collect -.-> Flows.Join.Join
  Flows.Join.Join -.-> Flows.Join.Watch
  Flows.JoinShorts.Collect -.-> Flows.JoinShorts.Join
  Flows.JoinShorts.Join -.-> Flows.JoinShorts.Watch
  Flows.Join.Join -. "\`범퍼 넣어 잇기\`" .-> Owh.Joiner
  Flows.JoinShorts.Join -. "\`--format short, 세로만\`" .-> Owh.Joiner
  Owh.Joiner -. "\`범퍼와 통합본을 처리\`" .-> Owh.Ff
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.Join.Collect,Flows.JoinShorts.Collect,Flows.Join.Join,Flows.JoinShorts.Join,Owh.Joiner,Owh.Ff green
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`reportFlow`:return`---
title: "제작 보고서 (report 7단계)"
---
graph LR
  subgraph FlowsReport["\`제작 보고서 (report)\`"]
    FlowsReport.Collect@{ shape: rectangle, label: "1. 자료 모으기 (명령: 편·작업·시간·타임라인 글자 자료 → report.json 초안)" }
    FlowsReport.Pictures@{ shape: rectangle, label: "2. 장면 그림·타임라인 그림 준비 (명령)" }
    FlowsReport.Html@{ shape: rectangle, label: "3. 본문 HTML 쓰기 (명령)" }
    FlowsReport.Pdf@{ shape: rectangle, label: "4. PDF 만들기 (명령: Chrome 으로 report.pdf)" }
    FlowsReport.Timeline@{ shape: rectangle, label: "5. 타임라인 단독 PDF 만들기 (명령: 공유용 timeline.pdf)" }
    FlowsReport.Check@{ shape: rectangle, label: "6. 확인 (명령: 파일 있음 · 쪽수 > 0 · 빠진 자료 목록)" }
    FlowsReport.Deliver@{ shape: rectangle, label: "7. upload/보고서 폴더에 두기 (명령: 같은 파일 복사, 중간 파일 정리)" }
  end
  Owh@{ shape: rectangle, label: "하네스 owh" }
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  FlowsReport.Collect -.-> FlowsReport.Pictures
  FlowsReport.Pictures -.-> FlowsReport.Html
  FlowsReport.Html -.-> FlowsReport.Pdf
  FlowsReport.Pdf -.-> FlowsReport.Timeline
  FlowsReport.Timeline -.-> FlowsReport.Check
  FlowsReport.Check -.-> FlowsReport.Deliver
  FlowsReport.Html -. "\`보고서 본문 작성\`" .-> Owh
  FlowsReport.Deliver -. "\`upload/보고서에 결과 보관\`" .-> WorkDir
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsReport.Collect,FlowsReport.Pictures,FlowsReport.Html,FlowsReport.Pdf,Owh,FlowsReport.Timeline,FlowsReport.Check,FlowsReport.Deliver green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class WorkDir slate
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`driveBackupFlow`:return`---
title: "드라이브 백업 (drive-backup 8단계)"
---
graph LR
  subgraph FlowsDriveBackup["\`드라이브 백업 (drive-backup)\`"]
    FlowsDriveBackup.Access@{ shape: rectangle, label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)" }
    FlowsDriveBackup.Plan@{ shape: rectangle, label: "2. 올릴 목록·해시 (명령: 작업 공간 훑기 → 큰 파일/묶음 나누기 → sha256)" }
    FlowsDriveBackup.Large@{ shape: rectangle, label: "3. 큰 파일 올리기 (명령: rclone copy, 끊기면 이어서)" }
    FlowsDriveBackup.Bundles@{ shape: rectangle, label: "4. 작은 파일 묶어 올리기 (명령: tar 묶음 만들기 → 올리기 → 같은지 확인)" }
    FlowsDriveBackup.Verify@{ shape: rectangle, label: "5. 검증 (명령: 큰 파일 크기·해시 대조 + 묶음 해시 대조)" }
    FlowsDriveBackup.Record@{ shape: rectangle, label: "6. 백업 기록 쓰기 (명령: 작업 공간·드라이브에 목록과 기록)" }
    FlowsDriveBackup.Extras@{ shape: rectangle, label: "7. 드라이브에 남은 옛 파일 점검 (명령: 세기만, PRUNE_REMOTE=1 이면 지움)" }
    FlowsDriveBackup.Clean@{ shape: rectangle, label: "8. 로컬 정리 (명령: THEN_CLEAN 이 있을 때만, 없으면 건너뜀)" }
  end
  Owh@{ shape: rectangle, label: "하네스 owh" }
  FlowsDriveBackup.Access -.-> FlowsDriveBackup.Plan
  FlowsDriveBackup.Plan -.-> FlowsDriveBackup.Large
  FlowsDriveBackup.Large -.-> FlowsDriveBackup.Bundles
  FlowsDriveBackup.Bundles -.-> FlowsDriveBackup.Verify
  FlowsDriveBackup.Verify -.-> FlowsDriveBackup.Record
  FlowsDriveBackup.Record -.-> FlowsDriveBackup.Extras
  FlowsDriveBackup.Extras -.-> FlowsDriveBackup.Clean
  FlowsDriveBackup.Access -. "\`드라이브 접속 인증\`" .-> Owh
  FlowsDriveBackup.Large -. "\`큰 파일 전송\`" .-> Owh
  FlowsDriveBackup.Bundles -. "\`작은 파일을 묶어 전송\`" .-> Owh
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsDriveBackup.Access,FlowsDriveBackup.Plan,FlowsDriveBackup.Large,FlowsDriveBackup.Bundles,FlowsDriveBackup.Verify,Owh,FlowsDriveBackup.Record,FlowsDriveBackup.Extras,FlowsDriveBackup.Clean green
  linkStyle 0,1,2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`driveRestoreFlow`:return`---
title: "드라이브 복원 (drive-restore 5단계)"
---
graph LR
  subgraph FlowsDriveRestore["\`드라이브 복원 (drive-restore)\`"]
    FlowsDriveRestore.Access@{ shape: rectangle, label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)" }
    FlowsDriveRestore.Plan@{ shape: rectangle, label: "2. 받을 목록 받기·고르기 (명령: 드라이브 목록 읽기 → MODE 에 맞는 파일 고르기)" }
    FlowsDriveRestore.Large@{ shape: rectangle, label: "3. 큰 파일 받기 (명령: rclone copy, 끊기면 이어서)" }
    FlowsDriveRestore.Bundles@{ shape: rectangle, label: "4. 묶음 받아 풀기 (명령: 묶음 받기 → 해시 확인 → 원래 자리에 풀기)" }
    FlowsDriveRestore.Verify@{ shape: rectangle, label: "5. 대조 (명령: 큰 파일을 드라이브와 대조, 링크 만들기, 불러오기 기록)" }
  end
  Owh@{ shape: rectangle, label: "하네스 owh" }
  FlowsDriveRestore.Access -.-> FlowsDriveRestore.Plan
  FlowsDriveRestore.Plan -.-> FlowsDriveRestore.Large
  FlowsDriveRestore.Large -.-> FlowsDriveRestore.Bundles
  FlowsDriveRestore.Bundles -.-> FlowsDriveRestore.Verify
  FlowsDriveRestore.Access -. "\`드라이브 접속 인증\`" .-> Owh
  FlowsDriveRestore.Large -. "\`백업 목록의 큰 파일을 가져옴\`" .-> Owh
  FlowsDriveRestore.Bundles -. "\`작은 파일 묶음을 받아 풀기\`" .-> Owh
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsDriveRestore.Access,FlowsDriveRestore.Plan,FlowsDriveRestore.Large,FlowsDriveRestore.Bundles,FlowsDriveRestore.Verify,Owh green
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`youtubeShareFlow`:return`---
title: "유튜브 일부 공개 (youtube-share 5단계)"
---
graph LR
  FlowsJoin@{ shape: rectangle, label: "롱폼 통합 (join)" }
  FlowsJoinShorts@{ shape: rectangle, label: "쇼츠 통합 (join-shorts)" }
  subgraph FlowsYoutubeShare["\`유튜브 공유 (youtube-share)\`"]
    FlowsYoutubeShare.Auth@{ shape: rectangle, label: "1. 인증 확인" }
    FlowsYoutubeShare.Chapters@{ shape: rectangle, label: "2. 챕터 만들기" }
    FlowsYoutubeShare.Upload_longform@{ shape: rectangle, label: "3. 올리기 (롱폼)" }
    FlowsYoutubeShare.Upload_shorts@{ shape: rectangle, label: "4. 올리기 (쇼츠)" }
    FlowsYoutubeShare.Verify@{ shape: rectangle, label: "5. 기록 확인" }
  end
  Owh@{ shape: rectangle, label: "하네스 owh" }
  FlowsJoin -. "\`롱폼 통합본 공유 선택\`" .-> FlowsYoutubeShare.Auth
  FlowsJoinShorts -. "\`쇼츠 통합본 공유 선택\`" .-> FlowsYoutubeShare.Auth
  FlowsYoutubeShare.Auth -.-> FlowsYoutubeShare.Chapters
  FlowsYoutubeShare.Chapters -.-> FlowsYoutubeShare.Upload_longform
  FlowsYoutubeShare.Upload_longform -.-> FlowsYoutubeShare.Upload_shorts
  FlowsYoutubeShare.Upload_shorts -.-> FlowsYoutubeShare.Verify
  FlowsYoutubeShare.Auth -. "\`채널 확인과 토큰 갱신\`" .-> Owh
  FlowsYoutubeShare.Chapters -. "\`통합본으로 챕터 미리보기\`" .-> Owh
  FlowsYoutubeShare.Upload_longform -. "\`롱폼 선택 시 업로드\`" .-> Owh
  FlowsYoutubeShare.Upload_shorts -. "\`쇼츠 선택 시 업로드\`" .-> Owh
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsJoin,FlowsJoinShorts,FlowsYoutubeShare.Auth,FlowsYoutubeShare.Chapters,FlowsYoutubeShare.Upload_longform,FlowsYoutubeShare.Upload_shorts,FlowsYoutubeShare.Verify,Owh green
  linkStyle 0,1 stroke:#8D8D8D
  linkStyle 2,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`workerFlow`:return`---
title: "AI 작업자의 기본 단계 (worker 8단계)"
---
graph LR
  subgraph FlowsWorker["\`AI 작업자 (기본 단계) (worker)\`"]
    FlowsWorker.Meta@{ shape: rectangle, label: "1. 작업 정보" }
    FlowsWorker.Survey@{ shape: rectangle, label: "2. 조사" }
    FlowsWorker.Design@{ shape: rectangle, label: "3. 설계 메모" }
    FlowsWorker.Implement@{ shape: rectangle, label: "4. 구현" }
    FlowsWorker.Selftest@{ shape: rectangle, label: "5. 자기 모듈 테스트" }
    FlowsWorker.Verify@{ shape: rectangle, label: "6. 확인" }
    FlowsWorker.Report@{ shape: rectangle, label: "7. 보고서 작성" }
    FlowsWorker.Report_check@{ shape: rectangle, label: "8. 보고서 확인" }
  end
  FlowsWorker.Meta -.-> FlowsWorker.Survey
  FlowsWorker.Survey -.-> FlowsWorker.Design
  FlowsWorker.Design -.-> FlowsWorker.Implement
  FlowsWorker.Implement -.-> FlowsWorker.Selftest
  FlowsWorker.Selftest -.-> FlowsWorker.Verify
  FlowsWorker.Verify -.-> FlowsWorker.Report
  FlowsWorker.Report -.-> FlowsWorker.Report_check
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsWorker.Meta,FlowsWorker.Report_check green
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class FlowsWorker.Survey,FlowsWorker.Design,FlowsWorker.Implement,FlowsWorker.Selftest,FlowsWorker.Verify,FlowsWorker.Report amber
  linkStyle 0,1,2,3,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`utilityFlows`:return`---
title: "지정 명령과 작업판 시험 (command·smoke)"
---
graph LR
  subgraph FlowsCommand["\`명령 하나 실행 (command)\`"]
    FlowsCommand.Meta@{ shape: rectangle, label: "1. 작업 정보" }
    FlowsCommand.Run@{ shape: rectangle, label: "2. 명령 실행" }
  end
  subgraph FlowsSmoke["\`작업판 시험 (smoke)\`"]
    FlowsSmoke.Meta@{ shape: rectangle, label: "1. 영상 정보" }
    FlowsSmoke.Ping@{ shape: rectangle, label: "2. AI 호출 확인 (Haiku 1번)" }
    FlowsSmoke.Check@{ shape: rectangle, label: "3. 멈춤 확인 (시험이라 항상 멈춤)" }
    FlowsSmoke.Route@{ shape: rectangle, label: "멈췄나?" }
    FlowsSmoke.No_hold@{ shape: rectangle, label: "안 멈춤, 계속" }
    FlowsSmoke.Person@{ icon: "fa:user", shape: rounded, label: "4. 사람 확인 (시험)" }
    FlowsSmoke.Finish@{ shape: rectangle, label: "5. 완료" }
  end
  FlowsCommand.Meta -.-> FlowsCommand.Run
  FlowsSmoke.Meta -.-> FlowsSmoke.Ping
  FlowsSmoke.Ping -.-> FlowsSmoke.Check
  FlowsSmoke.Check -.-> FlowsSmoke.Route
  FlowsSmoke.Route -. "\`통과 (ok)\`" .-> FlowsSmoke.No_hold
  FlowsSmoke.Route -. "\`멈춤 (hold)\`" .-> FlowsSmoke.Person
  FlowsSmoke.No_hold -.-> FlowsSmoke.Finish
  FlowsSmoke.Person -.-> FlowsSmoke.Finish
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class FlowsCommand.Meta,FlowsSmoke.Meta,FlowsCommand.Run,FlowsSmoke.Check,FlowsSmoke.No_hold,FlowsSmoke.Finish green
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class FlowsSmoke.Ping amber
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class FlowsSmoke.Route secondary
  linkStyle 0,1,2,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`crossCutting`:return`---
title: "운영 공통 기능 · 대기열, 실패 처리, 재개, 예상 시간, 단계 카드"
---
graph TB
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  subgraph Flows["\`작업 흐름\`"]
    Flows.AnalyzeProduce@{ shape: rectangle, label: "12. 편 제작 시작 (편 전부를 대기열에)" }
    Flows.DraftMeta@{ shape: rectangle, label: "1. 영상 정보" }
  end
  subgraph Owh["\`하네스 owh\`"]
    Owh.Queue@{ shape: rectangle, label: "동시 제작 대기열" }
    Owh.Resume@{ shape: rectangle, label: "멈춘 실행기 자동 재개" }
    Owh.Eta@{ shape: rectangle, label: "편 제작 예상 시간" }
    Owh.StepCards@{ shape: rectangle, label: "단계 설명 카드" }
    Owh.Runner@{ shape: rectangle, label: "작업 실행기" }
    Owh.Failure@{ shape: rectangle, label: "실패 분류와 단계 재시도" }
  end
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  Board -. "\`작업 실행·재시도·재개 요청\`" .-> Owh.Runner
  Board -. "\`30초마다 빈자리 확인 · 대기열 조작\`" .-> Owh.Queue
  Owh.Runner -. "\`단계 실패 분류와 재시도 판단\`" .-> Owh.Failure
  Board -. "\`주기적으로 실행기 유실 확인\`" .-> Owh.Resume
  Owh.Resume -. "\`대상 작업만 다시 실행\`" .-> Owh.Runner
  Board -. "\`예상 시간 요청\`" .-> Owh.Eta
  Board -. "\`흐름·단계 설명 표시\`" .-> Owh.StepCards
  Owh.Runner -. "\`이벤트·상태·산출물 기록\`" .-> WorkDir
  Owh.Eta -. "\`이전 목록·성공·재제작 이력을 읽음\`" .-> WorkDir
  Flows.AnalyzeProduce -. "\`AUTO_PRODUCE=1이면 새 편을 대기열에 등록\`" .-> Owh.Queue
  Owh.Queue -. "\`빈 자리만큼 검토용 작업 시작\`" .-> Flows.DraftMeta
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.AnalyzeProduce,Owh.Queue,Owh.Resume,Owh.Eta,Owh.StepCards,Flows.DraftMeta,Owh.Runner,Owh.Failure green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class WorkDir slate
  linkStyle 0,1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`profileFlow`:return`---
title: "콘텐츠 프로필과 분석·제작 지시문"
---
graph TB
  subgraph Flows["\`작업 흐름\`"]
    subgraph Flows.Analyze["\`풀영상 분석 (analyze)\`"]
      Flows.Analyze.Layout@{ shape: rectangle, label: "1. 화면 배치 확인 (없으면 여기서 멈춤)" }
      Flows.Analyze.Preflight@{ shape: rectangle, label: "2. 사전 점검: 길이·코덱·디스크 (통과/실패)" }
    end
    Flows.IntakeRegister@{ shape: rectangle, label: "4. 작업 공간 등록" }
    Flows.DraftRender@{ shape: rectangle, label: "4. 영상 만들기 (검사 통과 후 검토용)" }
    Flows.DraftAuthor@{ shape: rectangle, label: "2. 편집안 쓰기 (AI)" }
    Flows.DraftPlan_fix@{ shape: rectangle, label: "3-1. HOLD 고치기 (AI)" }
  end
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  subgraph Owh["\`하네스 owh\`"]
    Owh.Profiles@{ shape: rectangle, label: "콘텐츠 프로필과 화면 배치" }
    Owh.Render@{ shape: rectangle, label: "렌더 입구" }
    Owh.Analysis@{ shape: rectangle, label: "프로필별 분석 지시문" }
    Owh.Templates@{ shape: rectangle, label: "프로필별 제작 지시문" }
    Owh.Focus@{ shape: rectangle, label: "세로 쇼츠 한 칸 초점" }
    Owh.Reframe@{ shape: rectangle, label: "오버워치 쇼츠 세로 창" }
  end
  Owh.Profiles -. "\`프로필별 분석 지시문\`" .-> Owh.Analysis
  Owh.Profiles -. "\`프로필별 제작 지시문\`" .-> Owh.Templates
  Owh.Render -. "\`mixed·talk 세로 쇼츠의 초점 구간과 화면 구성\`" .-> Owh.Focus
  Flows.IntakeRegister -. "\`원본 등록·프로필·방송 설명\`" .-> WorkDir
  Flows.IntakeRegister -. "\`등록할 프로필 확인\`" .-> Owh.Profiles
  Flows.Analyze.Layout -. "\`프로필별 필수 영역 확인\`" .-> Owh.Profiles
  Flows.Analyze.Layout -.-> Flows.Analyze.Preflight
  Flows.Analyze.Preflight -. "\`프로필과 방송 설명 확인\`" .-> Owh.Profiles
  Owh.Templates -. "\`편집안 작성 지시문\`" .-> Flows.DraftAuthor
  Flows.DraftAuthor -. "\`오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때\`" .-> Owh.Reframe
  Owh.Templates -. "\`프로필별 수정 지시문\`" .-> Flows.DraftPlan_fix
  Flows.DraftRender -. "\`검사 통과 후 검토용(draft) 렌더\`" .-> Owh.Render
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.IntakeRegister,Flows.DraftRender,Flows.Analyze.Layout,Flows.Analyze.Preflight,Owh.Profiles,Owh.Render,Owh.Analysis,Owh.Templates,Owh.Focus,Owh.Reframe green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class WorkDir slate
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Flows.DraftAuthor,Flows.DraftPlan_fix amber
  linkStyle 0,1,2,3,4,5,6,7,8,10,11 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 9 stroke:#8D8D8D
`;case`mediaSupport`:return`---
title: "제작 공통 기능 · 자원 풀, 청음, 세로 화면, 장면 시트와 잇기"
---
graph TB
  subgraph Flows["\`작업 흐름\`"]
    subgraph Flows.Draft["\`검토용 편 제작 (draft)\`"]
      Flows.Draft.Author@{ shape: rectangle, label: "2. 편집안 쓰기 (AI)" }
      Flows.Draft.Plan_fix@{ shape: rectangle, label: "3-1. HOLD 고치기 (AI)" }
      Flows.Draft.Render@{ shape: rectangle, label: "4. 영상 만들기 (검사 통과 후 검토용)" }
      Flows.Draft.Listen@{ shape: rectangle, label: "3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)" }
      Flows.Draft.Sheet@{ shape: rectangle, label: "5. 장면 시트 (효과·태그·확대마다 1장)" }
    end
    Flows.JoinJoin@{ shape: rectangle, label: "2. 범퍼 넣어 한 통으로 잇기 (명령)" }
    Flows.JoinShortsJoin@{ shape: rectangle, label: "2. 범퍼 넣어 한 통으로 잇기 (명령)" }
  end
  subgraph Owh["\`하네스 owh\`"]
    Owh.Finish@{ shape: rectangle, label: "마무리·청음" }
    Owh.Contact@{ shape: rectangle, label: "장면 시트" }
    Owh.Joiner@{ shape: rectangle, label: "범퍼 넣어 잇기" }
    Owh.Render@{ shape: rectangle, label: "렌더 입구" }
    Owh.Fix@{ shape: rectangle, label: "HOLD 고치기 지시문" }
    Owh.Reframe@{ shape: rectangle, label: "오버워치 쇼츠 세로 창" }
    Owh.ListenSwitch@{ shape: rectangle, label: "청음 스위치" }
    Owh.Ff@{ shape: rectangle, label: "ffmpeg 통로" }
    Owh.Focus@{ shape: rectangle, label: "세로 쇼츠 한 칸 초점" }
    Owh.Pools@{ shape: rectangle, label: "자원 풀" }
  end
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  Agy@{ shape: rectangle, label: "agy (청음 전용)" }
  Owh.Ff -. "\`cpu 풀 칸을 스레드 수만큼 쥠\`" .-> Owh.Pools
  Owh.Finish -. "\`청음 호출 한도\`" .-> Owh.Pools
  Owh.Finish -. "\`off 면 청음 건너뜀(미청음)\`" .-> Owh.ListenSwitch
  Owh.Contact -. "\`프레임 추출\`" .-> Owh.Ff
  Owh.Joiner -. "\`범퍼와 통합본을 처리\`" .-> Owh.Ff
  Owh.Render -. "\`ffmpeg 렌더\`" .-> Owh.Ff
  Owh.Render -. "\`mixed·talk 세로 쇼츠의 초점 구간과 화면 구성\`" .-> Owh.Focus
  Owh.ListenSwitch -. "\`on 일 때만 청음 요청 (agy 풀 16)\`" .-> Agy
  Owh.Fix -. "\`FIX_MODEL 로 고치기\`" .-> Claude
  Flows.Draft.Author -. "\`오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때\`" .-> Owh.Reframe
  Flows.Draft.Author -. "\`AUTHOR_MODEL 로 편집안 작성\`" .-> Claude
  Flows.Draft.Author -.-> Flows.Draft.Listen
  Flows.Draft.Listen -. "\`plan_finish --listen --wait-quota\`" .-> Owh.Finish
  Flows.Draft.Plan_fix -. "\`고치기 지시문\`" .-> Owh.Fix
  Flows.Draft.Render -. "\`검사 통과 후 검토용(draft) 렌더\`" .-> Owh.Render
  Flows.Draft.Render -.-> Flows.Draft.Sheet
  Flows.Draft.Sheet -. "\`장면 시트\`" .-> Owh.Contact
  Flows.JoinJoin -. "\`범퍼 넣어 잇기\`" .-> Owh.Joiner
  Flows.JoinShortsJoin -. "\`--format short, 세로만\`" .-> Owh.Joiner
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Flows.Draft.Author,Flows.Draft.Plan_fix,Claude amber
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.Draft.Render,Flows.JoinJoin,Flows.JoinShortsJoin,Flows.Draft.Listen,Flows.Draft.Sheet,Owh.Finish,Owh.Contact,Owh.Joiner,Owh.Render,Owh.Fix,Owh.Reframe,Owh.ListenSwitch,Owh.Ff,Owh.Focus,Owh.Pools green
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Agy indigo
  linkStyle 0,1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 9 stroke:#8D8D8D
`;case`googleFlow`:return`---
title: "구글 승인 · 드라이브 보관과 유튜브 일부 공개"
---
graph TB
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  Joined@{ shape: disk, label: "통합 MP4와 잇기 기록" }
  subgraph Flows["\`작업 흐름\`"]
    subgraph Flows.YoutubeShare["\`유튜브 공유 (youtube-share)\`"]
      Flows.YoutubeShare.Auth@{ shape: rectangle, label: "1. 인증 확인" }
      Flows.YoutubeShare.Chapters@{ shape: rectangle, label: "2. 챕터 만들기" }
    end
    Flows.DriveBackupAccess@{ shape: rectangle, label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)" }
    Flows.DriveRestoreAccess@{ shape: rectangle, label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)" }
  end
  subgraph Owh["\`하네스 owh\`"]
    Owh.GoogleAuth@{ shape: rectangle, label: "구글 승인과 갱신 토큰" }
    Owh.Drive@{ shape: rectangle, label: "드라이브 백업과 복원" }
    Owh.YoutubeShare@{ shape: rectangle, label: "유튜브 일부 공개" }
  end
  GoogleDrive@{ shape: rectangle, label: "구글 드라이브" }
  Youtube@{ shape: rectangle, label: "유튜브" }
  WorkDir@{ shape: disk, label: "영상 작업 공간" }
  Operator -. "\`필요한 계정과 채널을 골라 구글 승인\`" .-> Owh.GoogleAuth
  Owh.Drive -. "\`백업·복원용 읽기와 쓰기\`" .-> GoogleDrive
  Owh.YoutubeShare -. "\`선택한 통합본 일부 공개 업로드\`" .-> Youtube
  Owh.Drive -. "\`백업·복원 기록과 복원 파일\`" .-> WorkDir
  Owh.YoutubeShare -. "\`upload/youtube.json\`" .-> WorkDir
  Joined -. "\`MP4·편 시작 시각 제공\`" .-> Owh.YoutubeShare
  Flows.DriveBackupAccess -. "\`드라이브 접속 인증\`" .-> Owh.GoogleAuth
  Flows.DriveRestoreAccess -. "\`드라이브 접속 인증\`" .-> Owh.GoogleAuth
  Flows.YoutubeShare.Auth -. "\`채널 확인과 토큰 갱신\`" .-> Owh.GoogleAuth
  Flows.YoutubeShare.Auth -.-> Flows.YoutubeShare.Chapters
  Flows.YoutubeShare.Chapters -. "\`통합본으로 챕터 미리보기\`" .-> Owh.YoutubeShare
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class Joined,WorkDir slate
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Flows.DriveBackupAccess,Flows.DriveRestoreAccess,Flows.YoutubeShare.Auth,Flows.YoutubeShare.Chapters,Owh.GoogleAuth,Owh.Drive,Owh.YoutubeShare green
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class GoogleDrive,Youtube blue
  linkStyle 0 stroke:#8D8D8D
  linkStyle 1,2,3,4,5,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
`;case`scanFlow`:return`---
title: "옛 그림 ① 풀스캔 · 전편 타임라인과 후보 단서"
---
graph LR
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  OwhLegacyIntake@{ shape: rectangle, label: "옛 풀스캔 원본 입수" }
  OwhReport@{ shape: rectangle, label: "타임라인·원장·감사" }
  LegacyFiles@{ shape: disk, label: "옛 수동 인계 자료" }
  OwhScan@{ shape: rectangle, label: "전편 훑기·독립 재탐색" }
  Editor@{ icon: "fa:user", shape: rounded, label: "로컬 검토자·청취자" }
  OwhPolicy@{ shape: rectangle, label: "모델 선택·호출" }
  Claude@{ shape: rectangle, label: "Claude (기본)" }
  Operator -. "\`공개 VOD 주소 또는 받은 파일을 넘김\`" .-> OwhLegacyIntake
  OwhLegacyIntake -. "\`당시 입수 기록 edition.json\`" .-> LegacyFiles
  Operator -. "\`전편 훑기 실행. 내려받은 파일을 넘기는 연결은 사람 손\`" .-> OwhScan
  OwhScan -. "\`전편 시각 색인 complete.json (120초 창)\`" .-> LegacyFiles
  OwhScan -. "\`구간별 판독 과제 assignment-i.json. 니루·새지 폴더는 사람만 판독\`" .-> Editor
  OwhScan -. "\`승인된 폴더에서만 모델 판독 요청\`" .-> OwhPolicy
  OwhPolicy -. "\`complex 역할로 한 번 호출\`" .-> Claude
  Editor -. "\`구간 반환 local-return-i.json. 규칙을 어기면 그 구간은 봉인 안 됨(HOLD)\`" .-> OwhScan
  OwhScan -. "\`구간 봉인 shard-i.json 과 병합 merge.json. 일부만 끝나면 잠정(preliminary)\`" .-> LegacyFiles
  Editor -. "\`사건 판정 adjudication.json\`" .-> LegacyFiles
  Editor -. "\`경기·승패·저챗 구간 나누기 review-input.json\`" .-> LegacyFiles
  OwhReport -. "\`타임라인 조립 timeline.md/json, status.json. 판독 대기 시 초안\`" .-> LegacyFiles
  OwhReport -. "\`경기 원장·누락 감사 판정\`" .-> LegacyFiles
  Editor -. "\`후보 목록은 산출물 4개를 사람이 대조. 합치는 코드 없음\`" .-> Operator
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class OwhLegacyIntake,OwhReport,OwhScan,OwhPolicy green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class LegacyFiles slate
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Claude amber
  linkStyle 0,1,3,4,5,6,7,8,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2,9,10,13 stroke:#8D8D8D
`;case`selectFlow`:return`---
title: "옛 그림 ② 편집점 선택 · ★에서 편집안 잠금까지"
---
graph LR
  Editor@{ icon: "fa:user", shape: rounded, label: "로컬 검토자·청취자" }
  OwhReport@{ shape: rectangle, label: "타임라인·원장·감사" }
  LegacyFiles@{ shape: disk, label: "옛 수동 인계 자료" }
  OwhGate@{ shape: rectangle, label: "편집안 검사·잠금" }
  Indep@{ icon: "fa:user", shape: rounded, label: "독립 작성·검수자" }
  JobFiles@{ shape: disk, label: "편집 입력" }
  OwhAuthor@{ shape: rectangle, label: "후보 → 경계 확정" }
  OwhPolicy@{ shape: rectangle, label: "모델 선택·호출" }
  Agy@{ shape: rectangle, label: "agy (청음 전용)" }
  OwhRender@{ shape: rectangle, label: "렌더 입구" }
  Editor -. "\`★ 편집점 표시와 선정 사유(기대/변화/단서)\`" .-> LegacyFiles
  OwhReport -. "\`★ 사유 점검. 설명이 비면 HOLD(판독 대기)\`" .-> LegacyFiles
  Editor -. "\`★ 를 후보 JOB.json 으로 손으로 옮김. 변환 코드 없음\`" .-> JobFiles
  Editor -. "\`정상속도 청취 기록(listening). 청취 발췌·인계는 수동 절차\`" .-> JobFiles
  OwhAuthor -. "\`작업본·비공개에서만 agy 청음 요청\`" .-> OwhPolicy
  OwhPolicy -. "\`12초 이내 WAV 를 듣고 끊김·자연스러움 답\`" .-> Agy
  OwhAuthor -. "\`청취가 확인된 경계만 확정. 나머지는 undecided\`" .-> JobFiles
  Editor -. "\`이웃 컷 이음새 청취 결정 audio_joins\`" .-> JobFiles
  OwhGate -. "\`작업 지시서 brief 지문 발급\`" .-> JobFiles
  Indep -. "\`독립 원본 인벤토리 INVENTORY.json\`" .-> JobFiles
  Editor -. "\`PLAN.json 작성(사람 또는 standard 모델). 작성 코드는 없음\`" .-> JobFiles
  OwhGate -. "\`형식·길이·경계·핀 검사. 하나라도 어긋나면 HOLD(렌더로 못 넘어감)\`" .-> JobFiles
  OwhGate -. "\`통과하면 admission_sha256 으로 PLAN 잠금\`" .-> OwhRender
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class OwhReport,OwhGate,OwhAuthor,OwhPolicy,OwhRender green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class LegacyFiles,JobFiles slate
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Agy indigo
  linkStyle 0,1,4,5,6,8,9,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2,3,7,10 stroke:#8D8D8D
`;case`produceFlow`:return`---
title: "옛 그림 ③ 제작·납품 · 렌더, 독립 검수, 납품 판정"
---
graph LR
  Operator@{ icon: "fa:user", shape: rounded, label: "운영자" }
  OwhRender@{ shape: rectangle, label: "렌더 입구" }
  JobFiles@{ shape: disk, label: "편집 입력" }
  Indep@{ icon: "fa:user", shape: rounded, label: "독립 작성·검수자" }
  RenderOut@{ shape: disk, label: "렌더 출력 폴더" }
  Board@{ shape: rounded, label: "작업 화면 (owh.pipeline)" }
  OwhGovern@{ shape: rectangle, label: "납품 직전 최종 판정" }
  DeliveryDir@{ shape: disk, label: "지정 납품 폴더" }
  Operator -. "\`python -m owh.render PLAN.json OUT_DIR. 등급(release·draft·private) 선택\`" .-> OwhRender
  OwhRender -. "\`편집안·인벤토리 재검사, 자막 선노출·이음새·어댑터 점검. 하나라도 실패하면 폴더를 안 만듦\`" .-> JobFiles
  OwhRender -. "\`샌드박스 렌더, 출력 검사, render.mp4 와 render-receipt.json\`" .-> RenderOut
  OwhRender -. "\`작업(produce) 밖에서 돌린 결과를 작업 화면에 보내는 연결은 없음\`" .-> Board
  Indep -. "\`완성 MP4 를 정상속도로 시청. draft·private 등급은 납품 불가(HOLD)\`" .-> RenderOut
  Indep -. "\`독립 검수 영수증 RECEIPT.json 넘김\`" .-> OwhGovern
  OwhGovern -. "\`지시서·검수자·규칙·영수증 SHA 확인. 아니면 HOLD(납품 보류)\`" .-> RenderOut
  Operator -. "\`납품 폴더 이동·완료표. 코드 없음, 사람 또는 외부 스크립트\`" .-> DeliveryDir
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class OwhRender,OwhGovern green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class JobFiles,RenderOut,DeliveryDir slate
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Board muted
  linkStyle 0,1,2,4,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 3,7 stroke:#8D8D8D
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};