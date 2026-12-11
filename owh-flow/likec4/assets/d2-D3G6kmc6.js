var e=e=>{switch(e){case`index`:return`direction: down

"Operator": {
  label: "운영자"
  shape: c4-person
}
"Indep": {
  label: "독립 작성·검수자"
  shape: c4-person
}
"SourceVod": {
  label: "원본 VOD"
  shape: stored_data
}
"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"Flows": {
  label: "작업 흐름"
}
"Owh": {
  label: "하네스 owh"
}
"Editor": {
  label: "로컬 검토자·청취자"
  shape: c4-person
}
"Claude": {
  label: "Claude (기본)"
}
"Gpt": {
  label: "GPT (명시 선택 시만)"
}
"Agy": {
  label: "agy (청음 전용)"
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}
"RenderOut": {
  label: "렌더 출력 폴더"
  shape: stored_data
}
"Joined": {
  label: "통합 MP4와 잇기 기록"
  shape: stored_data
}
"GoogleDrive": {
  label: "구글 드라이브"
}
"Youtube": {
  label: "유튜브"
}

"Operator" -> "Board": "진행·소요·토큰 확인, 사람 단계 완료"
"Board" -> "Flows": "작업 진행·소요·토큰 보기"
"Flows" -> "Claude": "AUTHOR_MODEL 로 편집안 작성"
"Operator" -> "Owh": "[...]"
"Indep" -> "Owh": "RECEIPT.json"
"Board" -> "Owh": "[...]"
"Flows" -> "Owh": "[...]"
"Owh" -> "Editor": "구간 판독 과제"
"Owh" -> "Claude": "[...]"
"Owh" -> "Gpt": "명시 선택 시"
"Owh" -> "Agy": "[...]"
"Owh" -> "Flows": "[...]"
"SourceVod" -> "Flows": "원본 주소 또는 로컬 파일"
"Flows" -> "WorkDir": "[...]"
"Owh" -> "WorkDir": "[...]"
"WorkDir" -> "Flows": "편·작업 기록·방송 타임라인"
"Owh" -> "RenderOut": "[...]"
"Owh" -> "Joined": "통합 MP4·join.json 기록"
"Joined" -> "Owh": "MP4·편 시작 시각 제공"
"Owh" -> "GoogleDrive": "백업·복원용 읽기와 쓰기"
"Owh" -> "Youtube": "선택한 통합본 일부 공개 업로드"
`;case`owhInside`:return`direction: down

"Flows": {
  label: "작업 흐름"
}
"Operator": {
  label: "운영자"
  shape: c4-person
}
"Indep": {
  label: "독립 작성·검수자"
  shape: c4-person
}
"Joined": {
  label: "통합 MP4와 잇기 기록"
  shape: stored_data
}
"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"Owh": {
  label: "하네스 owh"

  "Intake": {
    label: "영상 받기와 시각 보정"
  }
  "Profiles": {
    label: "콘텐츠 프로필과 화면 배치"
  }
  "Render": {
    label: "렌더 입구"
  }
  "Queue": {
    label: "동시 제작 대기열"
  }
  "ReportExport": {
    label: "제작 보고서 만들기"
  }
  "Drive": {
    label: "드라이브 백업과 복원"
  }
  "YoutubeShare": {
    label: "유튜브 일부 공개"
  }
  "GoogleAuth": {
    label: "구글 승인과 갱신 토큰"
  }
  "Finish": {
    label: "마무리·청음"
  }
  "Fix": {
    label: "HOLD 고치기 지시문"
  }
  "Contact": {
    label: "장면 시트"
  }
  "Joiner": {
    label: "범퍼 넣어 잇기"
  }
  "Reframe": {
    label: "오버워치 쇼츠 세로 창"
  }
  "Govern": {
    label: "납품 직전 최종 판정"
  }
  "Resume": {
    label: "멈춘 실행기 자동 재개"
  }
  "Eta": {
    label: "편 제작 예상 시간"
  }
  "StepCards": {
    label: "단계 설명 카드"
  }
  "Scan": {
    label: "전편 훑기·독립 재탐색"
  }
  "Author": {
    label: "후보 → 경계 확정"
  }
  "LegacyIntake": {
    label: "옛 풀스캔 원본 입수"
  }
  "Report": {
    label: "타임라인·원장·감사"
  }
  "Gate": {
    label: "편집안 검사·잠금"
  }
  "Analysis": {
    label: "프로필별 분석 지시문"
  }
  "Templates": {
    label: "프로필별 제작 지시문"
  }
  "Focus": {
    label: "세로 쇼츠 한 칸 초점"
  }
  "ListenSwitch": {
    label: "청음 스위치"
  }
  "Ff": {
    label: "ffmpeg 통로"
  }
  "Runner": {
    label: "작업 실행기"
  }
  "Policy": {
    label: "모델 선택·호출"
  }
  "Pools": {
    label: "자원 풀"
  }
  "Failure": {
    label: "실패 분류와 단계 재시도"
  }
}
"GoogleDrive": {
  label: "구글 드라이브"
}
"Youtube": {
  label: "유튜브"
}
"RenderOut": {
  label: "렌더 출력 폴더"
  shape: stored_data
}
"DeliveryDir": {
  label: "지정 납품 폴더"
  shape: stored_data
}
"Editor": {
  label: "로컬 검토자·청취자"
  shape: c4-person
}
"LegacyFiles": {
  label: "옛 수동 인계 자료"
  shape: stored_data
}
"JobFiles": {
  label: "편집 입력"
  shape: stored_data
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}
"Claude": {
  label: "Claude (기본)"
}
"Gpt": {
  label: "GPT (명시 선택 시만)"
}
"Agy": {
  label: "agy (청음 전용)"
}

"Flows" -> "Owh"."Intake": "영상 확인과 URL 시작 시각 정리"
"Flows" -> "Owh"."Profiles": "[...]"
"Flows" -> "Owh"."Render": "검사 통과 후 검토용(draft) 렌더"
"Flows" -> "Owh"."Queue": "AUTO_PRODUCE=1이면 새 편을 대기열에 등록"
"Flows" -> "Owh"."ReportExport": "보고서 본문 작성"
"Flows" -> "Owh"."Drive": "[...]"
"Flows" -> "Owh"."YoutubeShare": "[...]"
"Flows" -> "Owh"."GoogleAuth": "[...]"
"Flows" -> "Owh"."Finish": "plan_finish --listen --wait-quota"
"Flows" -> "Owh"."Fix": "고치기 지시문"
"Flows" -> "Owh"."Contact": "장면 시트"
"Flows" -> "Owh"."Joiner": "[...]"
"Flows" -> "Owh"."Reframe": "오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때"
"Operator" -> "Owh"."Render": "등급 선택·실행"
"Operator" -> "Owh"."GoogleAuth": "필요한 계정과 채널을 골라 구글 승인"
"Indep" -> "Owh"."Govern": "RECEIPT.json"
"Joined" -> "Owh"."YoutubeShare": "MP4·편 시작 시각 제공"
"Board" -> "Owh"."Queue": "30초마다 빈자리 확인 · 대기열 조작"
"Board" -> "Owh"."Runner": "작업 실행·재시도·재개 요청"
"Board" -> "Owh"."Resume": "주기적으로 실행기 유실 확인"
"Board" -> "Owh"."Eta": "예상 시간 요청"
"Board" -> "Owh"."StepCards": "흐름·단계 설명 표시"
"Owh"."Profiles" -> "Owh"."Analysis": "프로필별 분석 지시문"
"Owh"."Profiles" -> "Owh"."Templates": "프로필별 제작 지시문"
"Owh"."Render" -> "Owh"."Focus": "mixed·talk 세로 쇼츠의 초점 구간과 화면 구성"
"Owh"."Scan" -> "Owh"."Policy": "구간 판독 요청(승인된 폴더만)"
"Owh"."Author" -> "Owh"."Policy": "청음 요청(작업본·비공개만)"
"Owh"."Render" -> "Owh"."Ff": "ffmpeg 렌더"
"Owh"."Runner" -> "Owh"."Failure": "단계 실패 분류와 재시도 판단"
"Owh"."Resume" -> "Owh"."Runner": "대상 작업만 다시 실행"
"Owh"."Ff" -> "Owh"."Pools": "cpu 풀 칸을 스레드 수만큼 쥠"
"Owh"."Finish" -> "Owh"."Pools": "청음 호출 한도"
"Owh"."Contact" -> "Owh"."Ff": "프레임 추출"
"Owh"."Joiner" -> "Owh"."Ff": "범퍼와 통합본을 처리"
"Owh"."Finish" -> "Owh"."ListenSwitch": "off 면 청음 건너뜀(미청음)"
"Owh"."Analysis" -> "Flows": "AI 단계에 조합한 지시문"
"Owh"."Templates" -> "Flows": "[...]"
"Owh"."Scan" -> "Editor": "구간 판독 과제"
"Owh"."Scan" -> "LegacyFiles": "색인·구간 결과·merge.json"
"Owh"."Report" -> "LegacyFiles": "timeline.md/json · status.json"
"Owh"."Author" -> "JobFiles": "확정 경계 (계획 입력 JSON)"
"Owh"."Gate" -> "JobFiles": "편집안 검사·admission"
"Owh"."Render" -> "RenderOut": "render.mp4 + 영수증"
"Owh"."Govern" -> "RenderOut": "영수증 SHA 대조"
"Owh"."Govern" -> "DeliveryDir": "통과 후 이동은 사람 손"
"Owh"."Queue" -> "Flows": "빈 자리만큼 검토용 작업 시작"
"Owh"."Runner" -> "WorkDir": "이벤트·상태·산출물 기록"
"Owh"."Eta" -> "WorkDir": "이전 목록·성공·재제작 이력을 읽음"
"Owh"."Drive" -> "WorkDir": "백업·복원 기록과 복원 파일"
"Owh"."Drive" -> "GoogleDrive": "백업·복원용 읽기와 쓰기"
"Owh"."YoutubeShare" -> "WorkDir": "upload/youtube.json"
"Owh"."YoutubeShare" -> "Youtube": "선택한 통합본 일부 공개 업로드"
"Owh"."ListenSwitch" -> "Agy": "on 일 때만 청음 요청 (agy 풀 16)"
"Owh"."Fix" -> "Claude": "FIX_MODEL 로 고치기"
"Owh"."Joiner" -> "Joined": "통합 MP4·join.json 기록"
"Owh"."Policy" -> "Claude": "역할별 모델 호출"
"Owh"."Policy" -> "Gpt": "명시 선택 시"
"Owh"."Policy" -> "Agy": "청음(listen)"
`;case`whoDoes`:return`direction: down

"Operator": {
  label: "운영자"
  shape: c4-person
}
"Editor": {
  label: "로컬 검토자·청취자"
  shape: c4-person
}
"Indep": {
  label: "독립 작성·검수자"
  shape: c4-person
}
"Owh": {
  label: "하네스 owh"

  "Intake": {
    label: "영상 받기와 시각 보정"
  }
  "Gate": {
    label: "편집안 검사·잠금"
  }
  "ReportExport": {
    label: "제작 보고서 만들기"
  }
  "Drive": {
    label: "드라이브 백업과 복원"
  }
  "YoutubeShare": {
    label: "유튜브 일부 공개"
  }
  "Reframe": {
    label: "오버워치 쇼츠 세로 창"
  }
  "Render": {
    label: "렌더 입구"
  }
  "GoogleAuth": {
    label: "구글 승인과 갱신 토큰"
  }
  "Govern": {
    label: "납품 직전 최종 판정"
  }
  "Fix": {
    label: "HOLD 고치기 지시문"
  }
  "Profiles": {
    label: "콘텐츠 프로필과 화면 배치"
  }
  "Author": {
    label: "후보 → 경계 확정"
  }
  "Resume": {
    label: "멈춘 실행기 자동 재개"
  }
  "Finish": {
    label: "마무리·청음"
  }
  "Contact": {
    label: "장면 시트"
  }
  "Joiner": {
    label: "범퍼 넣어 잇기"
  }
  "Queue": {
    label: "동시 제작 대기열"
  }
  "Eta": {
    label: "편 제작 예상 시간"
  }
  "StepCards": {
    label: "단계 설명 카드"
  }
  "Focus": {
    label: "세로 쇼츠 한 칸 초점"
  }
  "Analysis": {
    label: "프로필별 분석 지시문"
  }
  "Templates": {
    label: "프로필별 제작 지시문"
  }
  "Policy": {
    label: "모델 선택·호출"
  }
  "Runner": {
    label: "작업 실행기"
  }
  "ListenSwitch": {
    label: "청음 스위치"
  }
  "Ff": {
    label: "ffmpeg 통로"
  }
  "Failure": {
    label: "실패 분류와 단계 재시도"
  }
  "Pools": {
    label: "자원 풀"
  }
}
"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"Claude": {
  label: "Claude (기본)"
}
"Gpt": {
  label: "GPT (명시 선택 시만)"
}
"Agy": {
  label: "agy (청음 전용)"
}

"Operator" -> "Owh"."Render": "등급 선택·실행"
"Operator" -> "Owh"."GoogleAuth": "필요한 계정과 채널을 골라 구글 승인"
"Indep" -> "Owh"."Govern": "RECEIPT.json"
"Owh"."ListenSwitch" -> "Agy": "on 일 때만 청음 요청 (agy 풀 16)"
"Owh"."Fix" -> "Claude": "FIX_MODEL 로 고치기"
"Owh"."Policy" -> "Claude": "역할별 모델 호출"
"Owh"."Policy" -> "Gpt": "명시 선택 시"
"Owh"."Policy" -> "Agy": "청음(listen)"
"Owh"."Profiles" -> "Owh"."Analysis": "프로필별 분석 지시문"
"Owh"."Profiles" -> "Owh"."Templates": "프로필별 제작 지시문"
"Owh"."Render" -> "Owh"."Focus": "mixed·talk 세로 쇼츠의 초점 구간과 화면 구성"
"Owh"."Author" -> "Owh"."Policy": "청음 요청(작업본·비공개만)"
"Owh"."Render" -> "Owh"."Ff": "ffmpeg 렌더"
"Owh"."Runner" -> "Owh"."Failure": "단계 실패 분류와 재시도 판단"
"Owh"."Resume" -> "Owh"."Runner": "대상 작업만 다시 실행"
"Owh"."Ff" -> "Owh"."Pools": "cpu 풀 칸을 스레드 수만큼 쥠"
"Owh"."Finish" -> "Owh"."Pools": "청음 호출 한도"
"Owh"."Contact" -> "Owh"."Ff": "프레임 추출"
"Owh"."Joiner" -> "Owh"."Ff": "범퍼와 통합본을 처리"
"Owh"."Finish" -> "Owh"."ListenSwitch": "off 면 청음 건너뜀(미청음)"
"Operator" -> "Board": "진행·소요·토큰 확인, 사람 단계 완료"
"Board" -> "Owh"."Queue": "30초마다 빈자리 확인 · 대기열 조작"
"Board" -> "Owh"."Runner": "작업 실행·재시도·재개 요청"
"Board" -> "Owh"."Resume": "주기적으로 실행기 유실 확인"
"Board" -> "Owh"."Eta": "예상 시간 요청"
"Board" -> "Owh"."StepCards": "흐름·단계 설명 표시"
`;case`pipelineFlow`:return`direction: right

"Joined": {
  label: "통합 MP4와 잇기 기록"
  shape: stored_data
}
"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"Flows": {
  label: "작업 흐름"

  "Intake": {
    label: "영상 받기 (intake)"
  }
  "DriveBackup": {
    label: "드라이브 백업 (drive-backup)"
  }
  "DriveRestore": {
    label: "드라이브 복원 (drive-restore)"
  }
  "Report": {
    label: "제작 보고서 (report)"
  }
  "Analyze": {
    label: "풀영상 분석 (analyze)"
  }
  "Draft": {
    label: "검토용 편 제작 (draft)"
  }
  "Join": {
    label: "롱폼 통합 (join)"
  }
  "JoinShorts": {
    label: "쇼츠 통합 (join-shorts)"
  }
  "YoutubeShare": {
    label: "유튜브 공유 (youtube-share)"
  }
}
"Owh": {
  label: "하네스 owh"

  "Queue": {
    label: "동시 제작 대기열"
  }
  "Drive": {
    label: "드라이브 백업과 복원"
  }
  "YoutubeShare": {
    label: "유튜브 일부 공개"
  }
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}

"Flows"."Intake" -> "Flows"."Analyze": "등록 뒤 분석을 요청했을 때 시작"
"Flows"."Draft" -> "Flows"."Join": "롱폼 편에서 별도 통합 작업 시작"
"Flows"."Draft" -> "Flows"."JoinShorts": "세로 쇼츠에서 별도 통합 작업 시작"
"Flows"."Join" -> "Flows"."YoutubeShare": "롱폼 통합본 공유 선택"
"Flows"."JoinShorts" -> "Flows"."YoutubeShare": "쇼츠 통합본 공유 선택"
"Flows"."Analyze" -> "Owh"."Queue": "AUTO_PRODUCE=1이면 새 편을 대기열에 등록"
"Owh"."Queue" -> "Flows"."Draft": "빈 자리만큼 검토용 작업 시작"
"Flows"."DriveBackup" -> "Owh"."Drive": "[...]"
"Flows"."DriveRestore" -> "Owh"."Drive": "[...]"
"Flows"."YoutubeShare" -> "Owh"."YoutubeShare": "[...]"
"Flows"."Intake" -> "WorkDir": "원본 등록·프로필·방송 설명"
"Flows"."Analyze" -> "WorkDir": "편 목록과 우선순위"
"Flows"."Report" -> "WorkDir": "upload/보고서에 결과 보관"
"Owh"."Drive" -> "WorkDir": "백업·복원 기록과 복원 파일"
"Owh"."YoutubeShare" -> "WorkDir": "upload/youtube.json"
"WorkDir" -> "Flows"."Report": "편·작업 기록·방송 타임라인"
"Joined" -> "Owh"."YoutubeShare": "MP4·편 시작 시각 제공"
"Board" -> "Owh"."Queue": "30초마다 빈자리 확인 · 대기열 조작"
"Board" -> "Flows": "작업 진행·소요·토큰 보기"
`;case`intakeFlow`:return`direction: right

"FlowsIntake": {
  label: "영상 받기 (intake)"

  "Resolve": {
    label: "1. 무엇인지 확인"
  }
  "Fetch": {
    label: "2. 받기"
  }
  "Verify": {
    label: "3. 영상 확인"
  }
  "Register": {
    label: "4. 작업 공간 등록"
  }
  "Next": {
    label: "5. 다음: 분석 시작"
  }
}
"Owh": {
  label: "하네스 owh"
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}
"FlowsAnalyze": {
  label: "풀영상 분석 (analyze)"
}

"FlowsIntake"."Resolve" -> "FlowsIntake"."Fetch"
"FlowsIntake"."Fetch" -> "FlowsIntake"."Verify"
"FlowsIntake"."Verify" -> "FlowsIntake"."Register"
"FlowsIntake"."Register" -> "FlowsIntake"."Next"
"FlowsIntake"."Verify" -> "Owh": "영상 확인과 URL 시작 시각 정리"
"FlowsIntake"."Register" -> "Owh": "등록할 프로필 확인"
"FlowsIntake"."Register" -> "WorkDir": "원본 등록·프로필·방송 설명"
"FlowsIntake"."Next" -> "FlowsAnalyze": "등록 뒤 분석을 요청했을 때 시작"
`;case`analyzeFlow`:return`direction: down

"FlowsIntake": {
  label: "영상 받기 (intake)"
}
"FlowsAnalyze": {
  label: "풀영상 분석 (analyze)"

  "Layout": {
    label: "1. 화면 배치 확인 (없으면 여기서 멈춤)"
  }
  "Preflight": {
    label: "2. 사전 점검: 길이·코덱·디스크 (통과/실패)"
  }
  "Asr": {
    label: "3. 전사 (owh.asr: 조각·이어 하기)"
  }
  "Visual": {
    label: "4. 전편 화면 표본"
  }
  "Text_index": {
    label: "5. 화면 글자 색인"
  }
  "Signals": {
    label: "6. 신호 표 (전사 다음)"
  }
  "Timeline": {
    label: "7. 통합 타임라인 (AI + 검사)"
  }
  "Layers": {
    label: "8. 방송 층 (AI)"
  }
  "Windows": {
    label: "9. 후보 찾기 구간 나누기 (약 50분, 앞뒤 3분 겹침, 최대 8)"
  }
  "Discover1": {
    label: "10-1. 후보 찾기 구간 1 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover2": {
    label: "10-2. 후보 찾기 구간 2 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover3": {
    label: "10-3. 후보 찾기 구간 3 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover4": {
    label: "10-4. 후보 찾기 구간 4 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover5": {
    label: "10-5. 후보 찾기 구간 5 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover6": {
    label: "10-6. 후보 찾기 구간 6 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover7": {
    label: "10-7. 후보 찾기 구간 7 (AI, 구간 밖이면 건너뜀)"
  }
  "Discover8": {
    label: "10-8. 후보 찾기 구간 8 (AI, 구간 밖이면 건너뜀)"
  }
  "Episodes": {
    label: "11. 편 목록 (AI)"
  }
  "Produce": {
    label: "12. 편 제작 시작 (편 전부를 대기열에)"
  }
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}
"Owh": {
  label: "하네스 owh"
}

"FlowsIntake" -> "FlowsAnalyze"."Layout": "등록 뒤 분석을 요청했을 때 시작"
"FlowsAnalyze"."Layout" -> "FlowsAnalyze"."Preflight"
"FlowsAnalyze"."Preflight" -> "FlowsAnalyze"."Asr"
"FlowsAnalyze"."Preflight" -> "FlowsAnalyze"."Visual"
"FlowsAnalyze"."Preflight" -> "FlowsAnalyze"."Text_index"
"FlowsAnalyze"."Asr" -> "FlowsAnalyze"."Signals"
"FlowsAnalyze"."Asr" -> "FlowsAnalyze"."Timeline"
"FlowsAnalyze"."Visual" -> "FlowsAnalyze"."Timeline"
"FlowsAnalyze"."Text_index" -> "FlowsAnalyze"."Timeline"
"FlowsAnalyze"."Signals" -> "FlowsAnalyze"."Timeline"
"FlowsAnalyze"."Timeline" -> "FlowsAnalyze"."Layers"
"FlowsAnalyze"."Layers" -> "FlowsAnalyze"."Windows"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover1"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover2"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover3"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover4"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover5"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover6"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover7"
"FlowsAnalyze"."Windows" -> "FlowsAnalyze"."Discover8"
"FlowsAnalyze"."Discover1" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover2" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover3" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover4" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover5" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover6" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover7" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Discover8" -> "FlowsAnalyze"."Episodes"
"FlowsAnalyze"."Episodes" -> "FlowsAnalyze"."Produce"
"FlowsAnalyze"."Layout" -> "Owh": "프로필별 필수 영역 확인"
"FlowsAnalyze"."Preflight" -> "Owh": "프로필과 방송 설명 확인"
"FlowsAnalyze"."Episodes" -> "WorkDir": "편 목록과 우선순위"
"FlowsAnalyze"."Produce" -> "Owh": "AUTO_PRODUCE=1이면 새 편을 대기열에 등록"
`;case`draftFlow`:return`direction: right

"Owh": {
  label: "하네스 owh"
}
"FlowsDraft": {
  label: "검토용 편 제작 (draft)"

  "Meta": {
    label: "1. 영상 정보"
  }
  "Sweep": {
    label: "1-1. 컷 훑기 (명령: 컷마다 킬로그·채팅·인물 구간을 미리 뽑음)"
  }
  "Author": {
    label: "2. 편집안 쓰기 (AI)"
  }
  "Listen": {
    label: "3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)"
  }
  "Listen_route": {
    label: "마무리 통과?"
  }
  "Fix_skip": {
    label: "3-1. 고치기 필요 없음 (통과)"
  }
  "Plan_fix": {
    label: "3-1. HOLD 고치기 (AI)"
  }
  "Recheck": {
    label: "3-2. 고친 편집안 재검사 (걸리면 같은 실행에서 다시 고침)"
  }
  "Render": {
    label: "4. 영상 만들기 (검사 통과 후 검토용)"
  }
  "Sheet": {
    label: "5. 장면 시트 (효과·태그·확대마다 1장)"
  }
  "Sfx": {
    label: "5-1. 효과음 제안 (장면 유형·판례로 음원 고르기)"
  }
  "Unused": {
    label: "5-2. 안 쓴 것 목록 (훑기가 찾았지만 편집안에 안 넣은 것)"
  }
  "Retro": {
    label: "5-3. 작성 회고 (검사 몇 번, 왜 막혔나)"
  }
  "Watch": {
    label: "6. 검토용 영상 보기 (사람)"
    shape: c4-person
  }
}
"Claude": {
  label: "Claude (기본)"
}
"FlowsJoin": {
  label: "롱폼 통합 (join)"
}
"FlowsJoinShorts": {
  label: "쇼츠 통합 (join-shorts)"
}

"Owh" -> "FlowsDraft"."Meta": "빈 자리만큼 검토용 작업 시작"
"Owh" -> "FlowsDraft"."Author": "편집안 작성 지시문"
"Owh" -> "FlowsDraft"."Plan_fix": "프로필별 수정 지시문"
"FlowsDraft"."Meta" -> "FlowsDraft"."Sweep"
"FlowsDraft"."Sweep" -> "FlowsDraft"."Author"
"FlowsDraft"."Author" -> "FlowsDraft"."Listen"
"FlowsDraft"."Listen" -> "FlowsDraft"."Listen_route"
"FlowsDraft"."Listen_route" -> "FlowsDraft"."Fix_skip": "통과 (ok)"
"FlowsDraft"."Listen_route" -> "FlowsDraft"."Plan_fix": "멈춤 → AI 가 고침 (hold)"
"FlowsDraft"."Fix_skip" -> "FlowsDraft"."Render"
"FlowsDraft"."Plan_fix" -> "FlowsDraft"."Recheck"
"FlowsDraft"."Recheck" -> "FlowsDraft"."Plan_fix": "같은 재검사 단계 안에서 다시 수정 (FIX_ROUNDS)"
"FlowsDraft"."Recheck" -> "FlowsDraft"."Render"
"FlowsDraft"."Render" -> "FlowsDraft"."Sheet"
"FlowsDraft"."Render" -> "FlowsDraft"."Sfx"
"FlowsDraft"."Render" -> "FlowsDraft"."Unused"
"FlowsDraft"."Render" -> "FlowsDraft"."Retro"
"FlowsDraft"."Sheet" -> "FlowsDraft"."Watch"
"FlowsDraft"."Sfx" -> "FlowsDraft"."Watch"
"FlowsDraft"."Unused" -> "FlowsDraft"."Watch"
"FlowsDraft"."Author" -> "Claude": "AUTHOR_MODEL 로 편집안 작성"
"FlowsDraft"."Author" -> "Owh": "오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때"
"FlowsDraft"."Listen" -> "Owh": "plan_finish --listen --wait-quota"
"FlowsDraft"."Plan_fix" -> "Owh": "고치기 지시문"
"FlowsDraft"."Render" -> "Owh": "검사 통과 후 검토용(draft) 렌더"
"FlowsDraft"."Sheet" -> "Owh": "장면 시트"
"FlowsDraft"."Watch" -> "FlowsJoin": "롱폼 편에서 별도 통합 작업 시작"
"FlowsDraft"."Watch" -> "FlowsJoinShorts": "세로 쇼츠에서 별도 통합 작업 시작"
`;case`joinFlow`:return`direction: right

"Flows": {
  label: "작업 흐름"

  "Join": {
    label: "롱폼 통합 (join)"

    "Collect": {
      label: "1. 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상)"
    }
    "Join": {
      label: "2. 범퍼 넣어 한 통으로 잇기 (명령)"
    }
    "Watch": {
      label: "3. 이어 붙인 롱폼 보기 (사람)"
      shape: c4-person
    }
  }
  "JoinShorts": {
    label: "쇼츠 통합 (join-shorts)"

    "Collect": {
      label: "1. 쇼츠 편 모으기 (명령: 편마다 가장 최근 검토 완료 영상, 세로만)"
    }
    "Join": {
      label: "2. 범퍼 넣어 한 통으로 잇기 (명령)"
    }
    "Watch": {
      label: "3. 이어 붙인 영상 보기 (사람)"
      shape: c4-person
    }
  }
}
"Owh": {
  label: "하네스 owh"

  "Joiner": {
    label: "범퍼 넣어 잇기"
  }
  "Ff": {
    label: "ffmpeg 통로"
  }
}

"Flows"."Join"."Collect" -> "Flows"."Join"."Join"
"Flows"."Join"."Join" -> "Flows"."Join"."Watch"
"Flows"."JoinShorts"."Collect" -> "Flows"."JoinShorts"."Join"
"Flows"."JoinShorts"."Join" -> "Flows"."JoinShorts"."Watch"
"Flows"."Join"."Join" -> "Owh"."Joiner": "범퍼 넣어 잇기"
"Flows"."JoinShorts"."Join" -> "Owh"."Joiner": "--format short, 세로만"
"Owh"."Joiner" -> "Owh"."Ff": "범퍼와 통합본을 처리"
`;case`reportFlow`:return`direction: right

"FlowsReport": {
  label: "제작 보고서 (report)"

  "Collect": {
    label: "1. 자료 모으기 (명령: 편·작업·시간·타임라인 글자 자료 → report.json 초안)"
  }
  "Pictures": {
    label: "2. 장면 그림·타임라인 그림 준비 (명령)"
  }
  "Html": {
    label: "3. 본문 HTML 쓰기 (명령)"
  }
  "Pdf": {
    label: "4. PDF 만들기 (명령: Chrome 으로 report.pdf)"
  }
  "Timeline": {
    label: "5. 타임라인 단독 PDF 만들기 (명령: 공유용 timeline.pdf)"
  }
  "Check": {
    label: "6. 확인 (명령: 파일 있음 · 쪽수 > 0 · 빠진 자료 목록)"
  }
  "Deliver": {
    label: "7. upload/보고서 폴더에 두기 (명령: 같은 파일 복사, 중간 파일 정리)"
  }
}
"Owh": {
  label: "하네스 owh"
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}

"FlowsReport"."Collect" -> "FlowsReport"."Pictures"
"FlowsReport"."Pictures" -> "FlowsReport"."Html"
"FlowsReport"."Html" -> "FlowsReport"."Pdf"
"FlowsReport"."Pdf" -> "FlowsReport"."Timeline"
"FlowsReport"."Timeline" -> "FlowsReport"."Check"
"FlowsReport"."Check" -> "FlowsReport"."Deliver"
"FlowsReport"."Html" -> "Owh": "보고서 본문 작성"
"FlowsReport"."Deliver" -> "WorkDir": "upload/보고서에 결과 보관"
`;case`driveBackupFlow`:return`direction: right

"FlowsDriveBackup": {
  label: "드라이브 백업 (drive-backup)"

  "Access": {
    label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)"
  }
  "Plan": {
    label: "2. 올릴 목록·해시 (명령: 작업 공간 훑기 → 큰 파일/묶음 나누기 → sha256)"
  }
  "Large": {
    label: "3. 큰 파일 올리기 (명령: rclone copy, 끊기면 이어서)"
  }
  "Bundles": {
    label: "4. 작은 파일 묶어 올리기 (명령: tar 묶음 만들기 → 올리기 → 같은지 확인)"
  }
  "Verify": {
    label: "5. 검증 (명령: 큰 파일 크기·해시 대조 + 묶음 해시 대조)"
  }
  "Record": {
    label: "6. 백업 기록 쓰기 (명령: 작업 공간·드라이브에 목록과 기록)"
  }
  "Extras": {
    label: "7. 드라이브에 남은 옛 파일 점검 (명령: 세기만, PRUNE_REMOTE=1 이면 지움)"
  }
  "Clean": {
    label: "8. 로컬 정리 (명령: THEN_CLEAN 이 있을 때만, 없으면 건너뜀)"
  }
}
"Owh": {
  label: "하네스 owh"
}

"FlowsDriveBackup"."Access" -> "FlowsDriveBackup"."Plan"
"FlowsDriveBackup"."Plan" -> "FlowsDriveBackup"."Large"
"FlowsDriveBackup"."Large" -> "FlowsDriveBackup"."Bundles"
"FlowsDriveBackup"."Bundles" -> "FlowsDriveBackup"."Verify"
"FlowsDriveBackup"."Verify" -> "FlowsDriveBackup"."Record"
"FlowsDriveBackup"."Record" -> "FlowsDriveBackup"."Extras"
"FlowsDriveBackup"."Extras" -> "FlowsDriveBackup"."Clean"
"FlowsDriveBackup"."Access" -> "Owh": "드라이브 접속 인증"
"FlowsDriveBackup"."Large" -> "Owh": "큰 파일 전송"
"FlowsDriveBackup"."Bundles" -> "Owh": "작은 파일을 묶어 전송"
`;case`driveRestoreFlow`:return`direction: right

"FlowsDriveRestore": {
  label: "드라이브 복원 (drive-restore)"

  "Access": {
    label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)"
  }
  "Plan": {
    label: "2. 받을 목록 받기·고르기 (명령: 드라이브 목록 읽기 → MODE 에 맞는 파일 고르기)"
  }
  "Large": {
    label: "3. 큰 파일 받기 (명령: rclone copy, 끊기면 이어서)"
  }
  "Bundles": {
    label: "4. 묶음 받아 풀기 (명령: 묶음 받기 → 해시 확인 → 원래 자리에 풀기)"
  }
  "Verify": {
    label: "5. 대조 (명령: 큰 파일을 드라이브와 대조, 링크 만들기, 불러오기 기록)"
  }
}
"Owh": {
  label: "하네스 owh"
}

"FlowsDriveRestore"."Access" -> "FlowsDriveRestore"."Plan"
"FlowsDriveRestore"."Plan" -> "FlowsDriveRestore"."Large"
"FlowsDriveRestore"."Large" -> "FlowsDriveRestore"."Bundles"
"FlowsDriveRestore"."Bundles" -> "FlowsDriveRestore"."Verify"
"FlowsDriveRestore"."Access" -> "Owh": "드라이브 접속 인증"
"FlowsDriveRestore"."Large" -> "Owh": "백업 목록의 큰 파일을 가져옴"
"FlowsDriveRestore"."Bundles" -> "Owh": "작은 파일 묶음을 받아 풀기"
`;case`youtubeShareFlow`:return`direction: right

"FlowsJoin": {
  label: "롱폼 통합 (join)"
}
"FlowsJoinShorts": {
  label: "쇼츠 통합 (join-shorts)"
}
"FlowsYoutubeShare": {
  label: "유튜브 공유 (youtube-share)"

  "Auth": {
    label: "1. 인증 확인"
  }
  "Chapters": {
    label: "2. 챕터 만들기"
  }
  "Upload_longform": {
    label: "3. 올리기 (롱폼)"
  }
  "Upload_shorts": {
    label: "4. 올리기 (쇼츠)"
  }
  "Verify": {
    label: "5. 기록 확인"
  }
}
"Owh": {
  label: "하네스 owh"
}

"FlowsJoin" -> "FlowsYoutubeShare"."Auth": "롱폼 통합본 공유 선택"
"FlowsJoinShorts" -> "FlowsYoutubeShare"."Auth": "쇼츠 통합본 공유 선택"
"FlowsYoutubeShare"."Auth" -> "FlowsYoutubeShare"."Chapters"
"FlowsYoutubeShare"."Chapters" -> "FlowsYoutubeShare"."Upload_longform"
"FlowsYoutubeShare"."Upload_longform" -> "FlowsYoutubeShare"."Upload_shorts"
"FlowsYoutubeShare"."Upload_shorts" -> "FlowsYoutubeShare"."Verify"
"FlowsYoutubeShare"."Auth" -> "Owh": "채널 확인과 토큰 갱신"
"FlowsYoutubeShare"."Chapters" -> "Owh": "통합본으로 챕터 미리보기"
"FlowsYoutubeShare"."Upload_longform" -> "Owh": "롱폼 선택 시 업로드"
"FlowsYoutubeShare"."Upload_shorts" -> "Owh": "쇼츠 선택 시 업로드"
`;case`workerFlow`:return`direction: right

"FlowsWorker": {
  label: "AI 작업자 (기본 단계) (worker)"

  "Meta": {
    label: "1. 작업 정보"
  }
  "Survey": {
    label: "2. 조사"
  }
  "Design": {
    label: "3. 설계 메모"
  }
  "Implement": {
    label: "4. 구현"
  }
  "Selftest": {
    label: "5. 자기 모듈 테스트"
  }
  "Verify": {
    label: "6. 확인"
  }
  "Report": {
    label: "7. 보고서 작성"
  }
  "Report_check": {
    label: "8. 보고서 확인"
  }
}

"FlowsWorker"."Meta" -> "FlowsWorker"."Survey"
"FlowsWorker"."Survey" -> "FlowsWorker"."Design"
"FlowsWorker"."Design" -> "FlowsWorker"."Implement"
"FlowsWorker"."Implement" -> "FlowsWorker"."Selftest"
"FlowsWorker"."Selftest" -> "FlowsWorker"."Verify"
"FlowsWorker"."Verify" -> "FlowsWorker"."Report"
"FlowsWorker"."Report" -> "FlowsWorker"."Report_check"
`;case`utilityFlows`:return`direction: right

"FlowsCommand": {
  label: "명령 하나 실행 (command)"

  "Meta": {
    label: "1. 작업 정보"
  }
  "Run": {
    label: "2. 명령 실행"
  }
}
"FlowsSmoke": {
  label: "작업판 시험 (smoke)"

  "Meta": {
    label: "1. 영상 정보"
  }
  "Ping": {
    label: "2. AI 호출 확인 (Haiku 1번)"
  }
  "Check": {
    label: "3. 멈춤 확인 (시험이라 항상 멈춤)"
  }
  "Route": {
    label: "멈췄나?"
  }
  "No_hold": {
    label: "안 멈춤, 계속"
  }
  "Person": {
    label: "4. 사람 확인 (시험)"
    shape: c4-person
  }
  "Finish": {
    label: "5. 완료"
  }
}

"FlowsCommand"."Meta" -> "FlowsCommand"."Run"
"FlowsSmoke"."Meta" -> "FlowsSmoke"."Ping"
"FlowsSmoke"."Ping" -> "FlowsSmoke"."Check"
"FlowsSmoke"."Check" -> "FlowsSmoke"."Route"
"FlowsSmoke"."Route" -> "FlowsSmoke"."No_hold": "통과 (ok)"
"FlowsSmoke"."Route" -> "FlowsSmoke"."Person": "멈춤 (hold)"
"FlowsSmoke"."No_hold" -> "FlowsSmoke"."Finish"
"FlowsSmoke"."Person" -> "FlowsSmoke"."Finish"
`;case`crossCutting`:return`direction: down

"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"Flows": {
  label: "작업 흐름"

  "AnalyzeProduce": {
    label: "12. 편 제작 시작 (편 전부를 대기열에)"
  }
  "DraftMeta": {
    label: "1. 영상 정보"
  }
}
"Owh": {
  label: "하네스 owh"

  "Queue": {
    label: "동시 제작 대기열"
  }
  "Resume": {
    label: "멈춘 실행기 자동 재개"
  }
  "Eta": {
    label: "편 제작 예상 시간"
  }
  "StepCards": {
    label: "단계 설명 카드"
  }
  "Runner": {
    label: "작업 실행기"
  }
  "Failure": {
    label: "실패 분류와 단계 재시도"
  }
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}

"Board" -> "Owh"."Runner": "작업 실행·재시도·재개 요청"
"Board" -> "Owh"."Queue": "30초마다 빈자리 확인 · 대기열 조작"
"Owh"."Runner" -> "Owh"."Failure": "단계 실패 분류와 재시도 판단"
"Board" -> "Owh"."Resume": "주기적으로 실행기 유실 확인"
"Owh"."Resume" -> "Owh"."Runner": "대상 작업만 다시 실행"
"Board" -> "Owh"."Eta": "예상 시간 요청"
"Board" -> "Owh"."StepCards": "흐름·단계 설명 표시"
"Owh"."Runner" -> "WorkDir": "이벤트·상태·산출물 기록"
"Owh"."Eta" -> "WorkDir": "이전 목록·성공·재제작 이력을 읽음"
"Flows"."AnalyzeProduce" -> "Owh"."Queue": "AUTO_PRODUCE=1이면 새 편을 대기열에 등록"
"Owh"."Queue" -> "Flows"."DraftMeta": "빈 자리만큼 검토용 작업 시작"
`;case`profileFlow`:return`direction: down

"Flows": {
  label: "작업 흐름"

  "Analyze": {
    label: "풀영상 분석 (analyze)"

    "Layout": {
      label: "1. 화면 배치 확인 (없으면 여기서 멈춤)"
    }
    "Preflight": {
      label: "2. 사전 점검: 길이·코덱·디스크 (통과/실패)"
    }
  }
  "IntakeRegister": {
    label: "4. 작업 공간 등록"
  }
  "DraftRender": {
    label: "4. 영상 만들기 (검사 통과 후 검토용)"
  }
  "DraftAuthor": {
    label: "2. 편집안 쓰기 (AI)"
  }
  "DraftPlan_fix": {
    label: "3-1. HOLD 고치기 (AI)"
  }
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}
"Owh": {
  label: "하네스 owh"

  "Profiles": {
    label: "콘텐츠 프로필과 화면 배치"
  }
  "Render": {
    label: "렌더 입구"
  }
  "Analysis": {
    label: "프로필별 분석 지시문"
  }
  "Templates": {
    label: "프로필별 제작 지시문"
  }
  "Focus": {
    label: "세로 쇼츠 한 칸 초점"
  }
  "Reframe": {
    label: "오버워치 쇼츠 세로 창"
  }
}

"Owh"."Profiles" -> "Owh"."Analysis": "프로필별 분석 지시문"
"Owh"."Profiles" -> "Owh"."Templates": "프로필별 제작 지시문"
"Owh"."Render" -> "Owh"."Focus": "mixed·talk 세로 쇼츠의 초점 구간과 화면 구성"
"Flows"."IntakeRegister" -> "WorkDir": "원본 등록·프로필·방송 설명"
"Flows"."IntakeRegister" -> "Owh"."Profiles": "등록할 프로필 확인"
"Flows"."Analyze"."Layout" -> "Owh"."Profiles": "프로필별 필수 영역 확인"
"Flows"."Analyze"."Layout" -> "Flows"."Analyze"."Preflight"
"Flows"."Analyze"."Preflight" -> "Owh"."Profiles": "프로필과 방송 설명 확인"
"Owh"."Templates" -> "Flows"."DraftAuthor": "편집안 작성 지시문"
"Flows"."DraftAuthor" -> "Owh"."Reframe": "오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때"
"Owh"."Templates" -> "Flows"."DraftPlan_fix": "프로필별 수정 지시문"
"Flows"."DraftRender" -> "Owh"."Render": "검사 통과 후 검토용(draft) 렌더"
`;case`mediaSupport`:return`direction: down

"Flows": {
  label: "작업 흐름"

  "Draft": {
    label: "검토용 편 제작 (draft)"

    "Author": {
      label: "2. 편집안 쓰기 (AI)"
    }
    "Plan_fix": {
      label: "3-1. HOLD 고치기 (AI)"
    }
    "Render": {
      label: "4. 영상 만들기 (검사 통과 후 검토용)"
    }
    "Listen": {
      label: "3. 마무리·컷 경계 듣기 (명령, 청음 한도면 기다렸다 이어 감)"
    }
    "Sheet": {
      label: "5. 장면 시트 (효과·태그·확대마다 1장)"
    }
  }
  "JoinJoin": {
    label: "2. 범퍼 넣어 한 통으로 잇기 (명령)"
  }
  "JoinShortsJoin": {
    label: "2. 범퍼 넣어 한 통으로 잇기 (명령)"
  }
}
"Owh": {
  label: "하네스 owh"

  "Finish": {
    label: "마무리·청음"
  }
  "Contact": {
    label: "장면 시트"
  }
  "Joiner": {
    label: "범퍼 넣어 잇기"
  }
  "Render": {
    label: "렌더 입구"
  }
  "Fix": {
    label: "HOLD 고치기 지시문"
  }
  "Reframe": {
    label: "오버워치 쇼츠 세로 창"
  }
  "ListenSwitch": {
    label: "청음 스위치"
  }
  "Ff": {
    label: "ffmpeg 통로"
  }
  "Focus": {
    label: "세로 쇼츠 한 칸 초점"
  }
  "Pools": {
    label: "자원 풀"
  }
}
"Claude": {
  label: "Claude (기본)"
}
"Agy": {
  label: "agy (청음 전용)"
}

"Owh"."Ff" -> "Owh"."Pools": "cpu 풀 칸을 스레드 수만큼 쥠"
"Owh"."Finish" -> "Owh"."Pools": "청음 호출 한도"
"Owh"."Finish" -> "Owh"."ListenSwitch": "off 면 청음 건너뜀(미청음)"
"Owh"."Contact" -> "Owh"."Ff": "프레임 추출"
"Owh"."Joiner" -> "Owh"."Ff": "범퍼와 통합본을 처리"
"Owh"."Render" -> "Owh"."Ff": "ffmpeg 렌더"
"Owh"."Render" -> "Owh"."Focus": "mixed·talk 세로 쇼츠의 초점 구간과 화면 구성"
"Owh"."ListenSwitch" -> "Agy": "on 일 때만 청음 요청 (agy 풀 16)"
"Owh"."Fix" -> "Claude": "FIX_MODEL 로 고치기"
"Flows"."Draft"."Author" -> "Owh"."Reframe": "오버워치의 기존 가로 편집안을 세로 창 방식으로 바꿀 때"
"Flows"."Draft"."Author" -> "Claude": "AUTHOR_MODEL 로 편집안 작성"
"Flows"."Draft"."Author" -> "Flows"."Draft"."Listen"
"Flows"."Draft"."Listen" -> "Owh"."Finish": "plan_finish --listen --wait-quota"
"Flows"."Draft"."Plan_fix" -> "Owh"."Fix": "고치기 지시문"
"Flows"."Draft"."Render" -> "Owh"."Render": "검사 통과 후 검토용(draft) 렌더"
"Flows"."Draft"."Render" -> "Flows"."Draft"."Sheet"
"Flows"."Draft"."Sheet" -> "Owh"."Contact": "장면 시트"
"Flows"."JoinJoin" -> "Owh"."Joiner": "범퍼 넣어 잇기"
"Flows"."JoinShortsJoin" -> "Owh"."Joiner": "--format short, 세로만"
`;case`googleFlow`:return`direction: down

"Operator": {
  label: "운영자"
  shape: c4-person
}
"Joined": {
  label: "통합 MP4와 잇기 기록"
  shape: stored_data
}
"Flows": {
  label: "작업 흐름"

  "YoutubeShare": {
    label: "유튜브 공유 (youtube-share)"

    "Auth": {
      label: "1. 인증 확인"
    }
    "Chapters": {
      label: "2. 챕터 만들기"
    }
  }
  "DriveBackupAccess": {
    label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)"
  }
  "DriveRestoreAccess": {
    label: "1. 드라이브 접속 확인 (명령: 인증·남은 용량. 인증이 없으면 \\"잠김\\"으로 멈춤)"
  }
}
"Owh": {
  label: "하네스 owh"

  "GoogleAuth": {
    label: "구글 승인과 갱신 토큰"
  }
  "Drive": {
    label: "드라이브 백업과 복원"
  }
  "YoutubeShare": {
    label: "유튜브 일부 공개"
  }
}
"GoogleDrive": {
  label: "구글 드라이브"
}
"Youtube": {
  label: "유튜브"
}
"WorkDir": {
  label: "영상 작업 공간"
  shape: stored_data
}

"Operator" -> "Owh"."GoogleAuth": "필요한 계정과 채널을 골라 구글 승인"
"Owh"."Drive" -> "GoogleDrive": "백업·복원용 읽기와 쓰기"
"Owh"."YoutubeShare" -> "Youtube": "선택한 통합본 일부 공개 업로드"
"Owh"."Drive" -> "WorkDir": "백업·복원 기록과 복원 파일"
"Owh"."YoutubeShare" -> "WorkDir": "upload/youtube.json"
"Joined" -> "Owh"."YoutubeShare": "MP4·편 시작 시각 제공"
"Flows"."DriveBackupAccess" -> "Owh"."GoogleAuth": "드라이브 접속 인증"
"Flows"."DriveRestoreAccess" -> "Owh"."GoogleAuth": "드라이브 접속 인증"
"Flows"."YoutubeShare"."Auth" -> "Owh"."GoogleAuth": "채널 확인과 토큰 갱신"
"Flows"."YoutubeShare"."Auth" -> "Flows"."YoutubeShare"."Chapters"
"Flows"."YoutubeShare"."Chapters" -> "Owh"."YoutubeShare": "통합본으로 챕터 미리보기"
`;case`scanFlow`:return`direction: right

"Operator": {
  label: "운영자"
  shape: c4-person
}
"OwhLegacyIntake": {
  label: "옛 풀스캔 원본 입수"
}
"OwhReport": {
  label: "타임라인·원장·감사"
}
"LegacyFiles": {
  label: "옛 수동 인계 자료"
  shape: stored_data
}
"OwhScan": {
  label: "전편 훑기·독립 재탐색"
}
"Editor": {
  label: "로컬 검토자·청취자"
  shape: c4-person
}
"OwhPolicy": {
  label: "모델 선택·호출"
}
"Claude": {
  label: "Claude (기본)"
}

"Operator" -> "OwhLegacyIntake": "공개 VOD 주소 또는 받은 파일을 넘김"
"OwhLegacyIntake" -> "LegacyFiles": "당시 입수 기록 edition.json"
"Operator" -> "OwhScan": "전편 훑기 실행. 내려받은 파일을 넘기는 연결은 사람 손"
"OwhScan" -> "LegacyFiles": "전편 시각 색인 complete.json (120초 창)"
"OwhScan" -> "Editor": "구간별 판독 과제 assignment-i.json. 니루·새지 폴더는 사람만 판독"
"OwhScan" -> "OwhPolicy": "승인된 폴더에서만 모델 판독 요청"
"OwhPolicy" -> "Claude": "complex 역할로 한 번 호출"
"Editor" -> "OwhScan": "구간 반환 local-return-i.json. 규칙을 어기면 그 구간은 봉인 안 됨(HOLD)"
"OwhScan" -> "LegacyFiles": "구간 봉인 shard-i.json 과 병합 merge.json. 일부만 끝나면 잠정(preliminary)"
"Editor" -> "LegacyFiles": "사건 판정 adjudication.json"
"Editor" -> "LegacyFiles": "경기·승패·저챗 구간 나누기 review-input.json"
"OwhReport" -> "LegacyFiles": "타임라인 조립 timeline.md/json, status.json. 판독 대기 시 초안"
"OwhReport" -> "LegacyFiles": "경기 원장·누락 감사 판정"
"Editor" -> "Operator": "후보 목록은 산출물 4개를 사람이 대조. 합치는 코드 없음"
`;case`selectFlow`:return`direction: right

"Editor": {
  label: "로컬 검토자·청취자"
  shape: c4-person
}
"OwhReport": {
  label: "타임라인·원장·감사"
}
"LegacyFiles": {
  label: "옛 수동 인계 자료"
  shape: stored_data
}
"OwhGate": {
  label: "편집안 검사·잠금"
}
"Indep": {
  label: "독립 작성·검수자"
  shape: c4-person
}
"JobFiles": {
  label: "편집 입력"
  shape: stored_data
}
"OwhAuthor": {
  label: "후보 → 경계 확정"
}
"OwhPolicy": {
  label: "모델 선택·호출"
}
"Agy": {
  label: "agy (청음 전용)"
}
"OwhRender": {
  label: "렌더 입구"
}

"Editor" -> "LegacyFiles": "★ 편집점 표시와 선정 사유(기대/변화/단서)"
"OwhReport" -> "LegacyFiles": "★ 사유 점검. 설명이 비면 HOLD(판독 대기)"
"Editor" -> "JobFiles": "★ 를 후보 JOB.json 으로 손으로 옮김. 변환 코드 없음"
"Editor" -> "JobFiles": "정상속도 청취 기록(listening). 청취 발췌·인계는 수동 절차"
"OwhAuthor" -> "OwhPolicy": "작업본·비공개에서만 agy 청음 요청"
"OwhPolicy" -> "Agy": "12초 이내 WAV 를 듣고 끊김·자연스러움 답"
"OwhAuthor" -> "JobFiles": "청취가 확인된 경계만 확정. 나머지는 undecided"
"Editor" -> "JobFiles": "이웃 컷 이음새 청취 결정 audio_joins"
"OwhGate" -> "JobFiles": "작업 지시서 brief 지문 발급"
"Indep" -> "JobFiles": "독립 원본 인벤토리 INVENTORY.json"
"Editor" -> "JobFiles": "PLAN.json 작성(사람 또는 standard 모델). 작성 코드는 없음"
"OwhGate" -> "JobFiles": "형식·길이·경계·핀 검사. 하나라도 어긋나면 HOLD(렌더로 못 넘어감)"
"OwhGate" -> "OwhRender": "통과하면 admission_sha256 으로 PLAN 잠금"
`;case`produceFlow`:return`direction: right

"Operator": {
  label: "운영자"
  shape: c4-person
}
"OwhRender": {
  label: "렌더 입구"
}
"JobFiles": {
  label: "편집 입력"
  shape: stored_data
}
"Indep": {
  label: "독립 작성·검수자"
  shape: c4-person
}
"RenderOut": {
  label: "렌더 출력 폴더"
  shape: stored_data
}
"Board": {
  label: "작업 화면 (owh.pipeline)"
}
"OwhGovern": {
  label: "납품 직전 최종 판정"
}
"DeliveryDir": {
  label: "지정 납품 폴더"
  shape: stored_data
}

"Operator" -> "OwhRender": "python -m owh.render PLAN.json OUT_DIR. 등급(release·draft·private) 선택"
"OwhRender" -> "JobFiles": "편집안·인벤토리 재검사, 자막 선노출·이음새·어댑터 점검. 하나라도 실패하면 폴더를 안 만듦"
"OwhRender" -> "RenderOut": "샌드박스 렌더, 출력 검사, render.mp4 와 render-receipt.json"
"OwhRender" -> "Board": "작업(produce) 밖에서 돌린 결과를 작업 화면에 보내는 연결은 없음"
"Indep" -> "RenderOut": "완성 MP4 를 정상속도로 시청. draft·private 등급은 납품 불가(HOLD)"
"Indep" -> "OwhGovern": "독립 검수 영수증 RECEIPT.json 넘김"
"OwhGovern" -> "RenderOut": "지시서·검수자·규칙·영수증 SHA 확인. 아니면 HOLD(납품 보류)"
"Operator" -> "DeliveryDir": "납품 폴더 이동·완료표. 코드 없음, 사람 또는 외부 스크립트"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};