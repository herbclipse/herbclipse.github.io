var e=e=>{switch(e){case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    operator [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>,
        likec4_id=operator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    board [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>,
        likec4_id=board,
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    operator -> board [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">진행·소요·토큰 확<BR/>인, 사람 단계 완료</FONT></TD></TR></TABLE>>,
        likec4_id="1r8oe6o",
        style=dashed];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    operator -> owh [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1vmr5y2",
        style=dotted];
    indep [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">독립 작성·검수자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">제작자와 다른 사람. 원본 인벤토리를 쓰고,<BR/>완성 MP4를 정상속도로 보고 영수증을 씀</FONT></TD></TR></TABLE>>,
        likec4_id=indep,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    indep -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="97" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">RECEIPT.json</FONT></TD></TR></TABLE>>,
        likec4_id="1kh5bkc",
        minlen=1,
        style=dashed];
    sourcevod [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">원본 VOD</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">로컬 영상 파일 또는 방송 주소</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">방송 원본과 입수 정보</FONT></TD></TR></TABLE>>,
        likec4_id=sourceVod,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    flows [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<FONT POINT-SIZE="20">작업 흐름</FONT>>,
        likec4_id=flows,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    sourcevod -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="166" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">원본 주소 또는 로컬 파일</FONT></TD></TR></TABLE>>,
        likec4_id=wevysr,
        minlen=1,
        style=dashed];
    board -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="168" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작업 진행·소요·토큰 보기</FONT></TD></TR></TABLE>>,
        likec4_id=ugmpu9,
        style=dashed];
    board -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="3hgmkg",
        style=dashed];
    flows -> owh [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1thl6sb",
        style=dotted];
    claude [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>,
        likec4_id=claude,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    flows -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTHOR_MODEL 로 편집안 작성</FONT></TD></TR></TABLE>>,
        likec4_id="1x4enox",
        style=dashed];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    flows -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1mi0qd",
        style=dashed];
    owh -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1cw7hwb",
        style=dashed];
    editor [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">로컬 검토자·청취자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">원본을 판독하고 편집점·컷 경계를 정하며,<BR/>검토용 영상과 통합본을 봄</FONT></TD></TR></TABLE>>,
        likec4_id=editor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    owh -> editor [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">구간 판독 과제</FONT></TD></TR></TABLE>>,
        likec4_id="1i6o1ob",
        minlen=1,
        style=dashed];
    owh -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1gtbpxc",
        style=dashed];
    gpt [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">GPT (명시 선택 시만)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">codex exec (openai-codex)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공<BR/>급자</FONT></TD></TR></TABLE>>,
        likec4_id=gpt,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    owh -> gpt [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="89" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">명시 선택 시</FONT></TD></TR></TABLE>>,
        likec4_id=g5lwqh,
        minlen=1,
        style=dashed];
    agy [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">agy (청음 전용)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">~/.local/bin/agy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역<BR/>할). 12초 이내 WAV 조각. 작업본·비공개<BR/>등급에서만 사람 청음을 임시로 대신함</FONT></TD></TR></TABLE>>,
        likec4_id=agy,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    owh -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=g5ls5h,
        minlen=1,
        style=dashed];
    owh -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1oiy2g4",
        style=dashed];
    renderout [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 출력 폴더</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">render.mp4 · render-receipt.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영<BR/>수증이 MP4 SHA 에 묶임</FONT></TD></TR></TABLE>>,
        likec4_id=renderOut,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    owh -> renderout [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="12d8tem",
        minlen=1,
        style=dashed];
    joined [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">통합 MP4와 잇기 기록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계<BR/>산에 사용.</FONT></TD></TR></TABLE>>,
        likec4_id=joined,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    owh -> joined [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="161" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통합 MP4·join.json 기록</FONT></TD></TR></TABLE>>,
        likec4_id="17h9061",
        style=dashed];
    googledrive [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 드라이브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">작업 공간 백업 파일·묶음·목록</FONT></TD></TR></TABLE>>,
        likec4_id=googleDrive,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    owh -> googledrive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="164" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원용 읽기와 쓰기</FONT></TD></TR></TABLE>>,
        likec4_id="4ou7jz",
        minlen=1,
        style=dashed];
    youtube [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</FONT></TD></TR></TABLE>>,
        likec4_id=youtube,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    owh -> youtube [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">선택한 통합본 일부 공개 업로드</FONT></TD></TR></TABLE>>,
        likec4_id="1p3bmzj",
        minlen=1,
        style=dashed];
    workdir -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편·작업 기록·방송 타임라인</FONT></TD></TR></TABLE>>,
        likec4_id="18ariut",
        style=dashed];
    joined -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MP4·편 시작 시각 제공</FONT></TD></TR></TABLE>>,
        likec4_id="96pra1",
        style=dashed];
}
`;case`owhInside`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=owhInside,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        intake [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 받기와 시각 보정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_start · owh.intake.zero_start</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">URL에서 받은 파일의 시작 오프셋이 0.05<BR/>초를 넘으면 스트림을 그대로 복사해 0에<BR/>맞춤. 로컬 파일은 확인 후 작업 공간에 등<BR/>록.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.intake",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        profiles [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">콘텐츠 프로필과 화면 배치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.profiles · owh.workspace · owh.signals</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">overwatch(게임), mixed(섞임), talk(저<BR/>챗). 분석은 프로필과 방송 설명을 요구하<BR/>며 프로필마다 화면 배치의 필수 영역을<BR/>확인.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.profiles",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        render [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>,
            likec4_id="owh.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        queue [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">동시 제작 대기열</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_start · owh.pipeline.board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를<BR/>관리. OWH_MAX_DRAFTS 코드 기본 3개,<BR/>macOS 설치 스크립트 기본 8개. 작업판은<BR/>30초마다 빈자리를 채움.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.queue",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        reportexport [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">제작 보고서 만들기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_report · Chrome</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 기록·편·방송 타임라인을 읽어 HTML<BR/>과 PDF, 별도 타임라인 PDF를 만듦.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.reportExport",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        drive [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 백업과 복원</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup · rclone</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전<BR/>송. 목록과 파일을 대조하고 백업·복원 기<BR/>록을 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.drive",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        youtubeshare [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브 일부 공개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.youtube_share</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하<BR/>고 일부 공개로 업로드. 동일 SHA는 기존<BR/>링크를 씀. upload/youtube.json에 기록.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.youtubeShare",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        googleauth [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 승인과 갱신 토큰</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.google_token · macOS 로그인 키체인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브<BR/>키체인의 공용 토큰으로 갱신 시도. 공용<BR/>도구는 기존 OAuth 클라이언트로 Drive·<BR/>유튜브 권한을 요청해 rclone 형식 파일을<BR/>씀.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.googleAuth",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        finish [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">마무리·청음</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.plan_finish</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해<BR/>시 핀 → 검사. 종료 코드 0 통과, 2<BR/>HOLD(편집안을 고쳐 다시), 3 청음 한도·<BR/>연결, 4 청음 주간 예약선, 1 그 밖의 실패</FONT></TD></TR></TABLE>>,
            likec4_id="owh.finish",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        fix [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HOLD 고치기 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_fix</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목<BR/>록으로 고치기 AI 지시문을 만듦. 재검사<BR/>가 또 걸리면 같은 실행에서 최대 3회까지<BR/>다시 고침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.fix",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        contact [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">장면 시트</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.contact_sheet</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일<BR/>최대 60). 효과·태그·확대마다 1장</FONT></TD></TR></TABLE>>,
            likec4_id="owh.contact",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        joiner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">범퍼 넣어 잇기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목<BR/>범퍼를 붙임. 기본은 스트림 복사,<BR/>REENCODE=1이면 전체 인코딩. 쇼츠 통<BR/>합은 세로 편을 모음.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.joiner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        reframe [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">오버워치 쇼츠 세로 창</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.reframe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷<BR/>마다 frame(cx 또는 path)을 더해 세로 편<BR/>집안으로 바꿈. 한 창에 안 들어가는 대상<BR/>은 unfit 으로 보고함. 원본 편집안은 안 고<BR/>침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.reframe",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        govern [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">납품 직전 최종 판정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.publish_review.governed</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부<BR/>pass, 영수증 SHA 일치 확인. 호출은<BR/>AGENTS.md 규약</FONT></TD></TR></TABLE>>,
            likec4_id="owh.govern",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        resume [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">멈춘 실행기 자동 재개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기<BR/>록에서 120초 유예 후 같은 단계 최대 3회<BR/>재개. 사람 대기·취소 제외.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.resume",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        eta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편 제작 예상 시간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.eta</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로<BR/>남은 시간을 추정. 편 목록 전에는 영상 길<BR/>이와 이전 목록으로 편수를 추정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.eta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        stepcards [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">단계 설명 카드</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">GET /api/step-doc · owh/pipeline/step_docs/</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작<BR/>업은 STEPS나 KIND로 정한 설명을 우선.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.stepCards",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        scan [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">전편 훑기·독립 재탐색</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.full_visual_run · independent_recall</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">120초 창 색인, 1시간 안팎 구간 배정, 봉<BR/>인, 병합</FONT></TD></TR></TABLE>>,
            likec4_id="owh.scan",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        author [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">후보 → 경계 확정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.source_author · story_assembly ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를<BR/>줌. 이음새 결정 대조</FONT></TD></TR></TABLE>>,
            likec4_id="owh.author",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        legacyintake [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">옛 풀스캔 원본 입수</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.intake_url · vod_preflight · source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">공개 VOD인지, 길이·SHA가 맞는지 확인<BR/>하고 edition.json 으로 등록</FONT></TD></TR></TABLE>>,
            likec4_id="owh.legacyIntake",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        report [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">타임라인·원장·감사</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.full_match_report · game_flow_review ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인<BR/>과 ★ 사유 점검, 원장·누락 감사</FONT></TD></TR></TABLE>>,
            likec4_id="owh.report",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        gate [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집안 검사·잠금</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · semantic_cut ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,<BR/>admission_sha256 발급(PLAN 잠금)</FONT></TD></TR></TABLE>>,
            likec4_id="owh.gate",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        analysis [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 분석 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.analyze ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라<BR/>인·방송 층·구간 후보·편 목록에 사용할 지<BR/>시문을 만듦.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.analysis",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        templates [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 제작 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.author_templates</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카<BR/>드와 세로 배치 안내를 조합.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.templates",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        focus [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">세로 쇼츠 한 칸 초점</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,<BR/>지정 구간의 캔버스·채팅·아바타 등 눈여<BR/>겨볼 대상 하나를 가운데 칸에 표시.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.focus",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        listenswitch [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">청음 스위치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미<BR/>청음으로 적은 검토용 영상을 만듦. on 이<BR/>면 한도가 막힐 때<BR/>agy.unheard(allow·wait)를 따름. 공개용<BR/>렌더는 어느 쪽이든 사람 청음 필요</FONT></TD></TR></TABLE>>,
            likec4_id="owh.listenSwitch",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        ff [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ffmpeg 통로</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.ff</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스<BR/>레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.<BR/>OWH_POOL=off 면 풀 없이 실행</FONT></TD></TR></TABLE>>,
            likec4_id="owh.ff",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        runner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 실행기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.runner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와<BR/>분기를 진행. 상태와 산출물을 작업 기록<BR/>에 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.runner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        policy [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">모델 선택·호출</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.model_policy · provider_run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호<BR/>출해 영수증을 stdout 으로 냄</FONT></TD></TR></TABLE>>,
            likec4_id="owh.policy",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        pools [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">자원 풀</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pool · owh/pools.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu<BR/>12(ffmpeg 스레드 수만큼 칸), agy 16(청<BR/>음 호출, 주간 예약선 0.1). 칸은 flock 파일<BR/>이라 프로세스가 죽으면 풀림</FONT></TD></TR></TABLE>>,
            likec4_id="owh.pools",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        failure [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">실패 분류와 단계 재시도</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.failure · failure_rules.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의<BR/>재시도 설정과 일시 실패 정책으로 다시<BR/>실행할지 결정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.failure",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    flows [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<FONT POINT-SIZE="20">작업 흐름</FONT>>,
        likec4_id=flows,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    flows -> intake [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">영상 확인과 URL 시작 시각 정리</FONT></TD></TR></TABLE>>,
        likec4_id=zp3lqh,
        minlen=1,
        style=dashed];
    flows -> profiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=mouwbx,
        style=dashed];
    flows -> render [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="205" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">검사 통과 후 검토용(draft) 렌더</FONT></TD></TR></TABLE>>,
        likec4_id=ietg3j,
        style=dashed];
    flows -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTO_PRODUCE=1이면<BR/>새 편을 대기열에 등록</FONT></TD></TR></TABLE>>,
        likec4_id=djgres,
        style=dashed];
    flows -> reportexport [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="117" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">보고서 본문 작성</FONT></TD></TR></TABLE>>,
        likec4_id=nv91nj,
        minlen=1,
        style=dashed];
    flows -> drive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=dqnv6h,
        style=dashed];
    flows -> youtubeshare [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="19azpq5",
        style=dashed];
    flows -> googleauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1hrtsic",
        style=dashed];
    flows -> finish [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="213" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">plan_finish --listen --wait-quota</FONT></TD></TR></TABLE>>,
        likec4_id=qek2p2,
        style=dashed];
    flows -> fix [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="100" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">고치기 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="28afj6",
        style=dashed];
    flows -> contact [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="72" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">장면 시트</FONT></TD></TR></TABLE>>,
        likec4_id="1eyaj4l",
        style=dashed];
    flows -> joiner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=xtpzpc,
        style=dashed];
    flows -> reframe [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">오버워치의 기존 가로 편집안<BR/>을 세로 창 방식으로 바꿀 때</FONT></TD></TR></TABLE>>,
        likec4_id="136zspr",
        minlen=1,
        style=dotted];
    operator [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>,
        likec4_id=operator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    operator -> render [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="104" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등급 선택·실행</FONT></TD></TR></TABLE>>,
        likec4_id="16n7dr2",
        style=dashed];
    operator -> googleauth [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">필요한 계정과 채널<BR/>을 골라 구글 승인</FONT></TD></TR></TABLE>>,
        likec4_id="1m2qmyd",
        style=dotted];
    indep [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">독립 작성·검수자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">제작자와 다른 사람. 원본 인벤토리를 쓰고,<BR/>완성 MP4를 정상속도로 보고 영수증을 씀</FONT></TD></TR></TABLE>>,
        likec4_id=indep,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    indep -> govern [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="97" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">RECEIPT.json</FONT></TD></TR></TABLE>>,
        likec4_id=n2luv9,
        minlen=1,
        style=dashed];
    joined [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">통합 MP4와 잇기 기록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계<BR/>산에 사용.</FONT></TD></TR></TABLE>>,
        likec4_id=joined,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    joined -> youtubeshare [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MP4·편 시작 시각 제공</FONT></TD></TR></TABLE>>,
        likec4_id="1npg6bj",
        style=dashed];
    board [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>,
        likec4_id=board,
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    board -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">30초마다 빈자리 확인 · 대기열 조작</FONT></TD></TR></TABLE>>,
        likec4_id="54cfxb",
        style=dashed];
    board -> resume [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">주기적으로 실행기 유실 확인</FONT></TD></TR></TABLE>>,
        likec4_id=nzljqv,
        style=dashed];
    board -> eta [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">예상 시간 요청</FONT></TD></TR></TABLE>>,
        likec4_id="1qmczxa",
        style=dashed];
    board -> stepcards [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="136" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">흐름·단계 설명 표시</FONT></TD></TR></TABLE>>,
        likec4_id="1g9l9jv",
        minlen=1,
        style=dashed];
    board -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작업 실행·재시도·재개 요청</FONT></TD></TR></TABLE>>,
        likec4_id=nop1um,
        style=dashed];
    profiles -> analysis [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 분석 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="1njgm8w",
        style=dashed,
        weight=2];
    profiles -> templates [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 제작 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=d9cshd,
        style=dashed,
        weight=2];
    render -> focus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mixed·talk 세로 쇼츠의<BR/>초점 구간과 화면 구성</FONT></TD></TR></TABLE>>,
        likec4_id=bag1u4,
        minlen=1,
        style=dashed,
        weight=2];
    render -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="88" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ffmpeg 렌더</FONT></TD></TR></TABLE>>,
        likec4_id="111j9ls",
        style=dashed,
        weight=2];
    renderout [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 출력 폴더</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">render.mp4 · render-receipt.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영<BR/>수증이 MP4 SHA 에 묶임</FONT></TD></TR></TABLE>>,
        likec4_id=renderOut,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    render -> renderout [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="143" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">render.mp4 + 영수증</FONT></TD></TR></TABLE>>,
        likec4_id=b6ignu,
        style=dashed];
    queue -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">빈 자리만큼 검토용 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id=zs1qro,
        style=dashed];
    googledrive [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 드라이브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">작업 공간 백업 파일·묶음·목록</FONT></TD></TR></TABLE>>,
        likec4_id=googleDrive,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    drive -> googledrive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="164" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원용 읽기와 쓰기</FONT></TD></TR></TABLE>>,
        likec4_id=rubtbx,
        minlen=1,
        style=dashed];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    drive -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="181" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원 기록과 복원 파일</FONT></TD></TR></TABLE>>,
        likec4_id="1aj5yzq",
        style=dashed];
    youtube [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</FONT></TD></TR></TABLE>>,
        likec4_id=youtube,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    youtubeshare -> youtube [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">선택한 통합본 일부 공개 업로드</FONT></TD></TR></TABLE>>,
        likec4_id=dv8gex,
        minlen=1,
        style=dashed];
    youtubeshare -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="142" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">upload/youtube.json</FONT></TD></TR></TABLE>>,
        likec4_id="1feh6ua",
        style=dashed];
    finish -> listenswitch [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">off 면 청음 건너뜀(미청음)</FONT></TD></TR></TABLE>>,
        likec4_id="1if5oci",
        style=dashed,
        weight=2];
    finish -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음 호출 한도</FONT></TD></TR></TABLE>>,
        likec4_id="1stdqly",
        style=dashed,
        weight=2];
    claude [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>,
        likec4_id=claude,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    fix -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">FIX_MODEL 로 고치기</FONT></TD></TR></TABLE>>,
        likec4_id="16q30nt",
        style=dashed];
    contact -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프레임 추출</FONT></TD></TR></TABLE>>,
        likec4_id=ym4okq,
        style=dashed,
        weight=2];
    joiner -> joined [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="161" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통합 MP4·join.json 기록</FONT></TD></TR></TABLE>>,
        likec4_id="1vehcw2",
        style=dashed];
    joiner -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼와 통합본을 처리</FONT></TD></TR></TABLE>>,
        likec4_id="1yv5gov",
        style=dashed,
        weight=2];
    govern -> renderout [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="116" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">영수증 SHA 대조</FONT></TD></TR></TABLE>>,
        likec4_id=frvjvb,
        style=dashed];
    deliverydir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">지정 납품 폴더</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">이 폴더로 옮기고 완료표를 남기는 코드는<BR/>확인되지 않음. 사람 또는 외부 스크립트</FONT></TD></TR></TABLE>>,
        likec4_id=deliveryDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    govern -> deliverydir [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="152" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통과 후 이동은 사람 손</FONT></TD></TR></TABLE>>,
        likec4_id=pwvvjk,
        minlen=1,
        style=dotted];
    resume -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">대상 작업만 다시 실행</FONT></TD></TR></TABLE>>,
        likec4_id=ryctoj,
        style=dashed,
        weight=2];
    eta -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">이전 목록·성공·재제작 이력을 읽음</FONT></TD></TR></TABLE>>,
        likec4_id="11mvvcq",
        style=dashed];
    editor [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">로컬 검토자·청취자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">원본을 판독하고 편집점·컷 경계를 정하며,<BR/>검토용 영상과 통합본을 봄</FONT></TD></TR></TABLE>>,
        likec4_id=editor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    scan -> editor [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">구간 판독 과제</FONT></TD></TR></TABLE>>,
        likec4_id=lb8jhm,
        minlen=1,
        style=dashed];
    scan -> policy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="200" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">구간 판독 요청(승인된 폴더만)</FONT></TD></TR></TABLE>>,
        likec4_id="6d0rx1",
        style=dashed,
        weight=2];
    legacyfiles [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">옛 수동 인계 자료</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">edition.json · complete.json · merge.json ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,<BR/>타임라인</FONT></TD></TR></TABLE>>,
        likec4_id=legacyFiles,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    scan -> legacyfiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="178" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">색인·구간 결과·merge.json</FONT></TD></TR></TABLE>>,
        likec4_id="1xw63uz",
        style=dashed];
    author -> policy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="184" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음 요청(작업본·비공개만)</FONT></TD></TR></TABLE>>,
        likec4_id="6l9grj",
        style=dashed,
        weight=2];
    jobfiles [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집 입력</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성<BR/>모델이 만든 편집안</FONT></TD></TR></TABLE>>,
        likec4_id=jobFiles,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    author -> jobfiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">확정 경계 (계획 입력 JSON)</FONT></TD></TR></TABLE>>,
        likec4_id="13tq7jn",
        style=dashed];
    report -> legacyfiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="199" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">timeline.md/json · status.json</FONT></TD></TR></TABLE>>,
        likec4_id="1cdxaze",
        minlen=1,
        style=dashed];
    gate -> jobfiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="155" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편집안 검사·admission</FONT></TD></TR></TABLE>>,
        likec4_id="12zoxap",
        minlen=1,
        style=dashed];
    analysis -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AI 단계에 조합한 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="1gevjhj",
        style=dashed];
    templates -> flows [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=ttj9x2,
        style=dashed];
    agy [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">agy (청음 전용)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">~/.local/bin/agy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역<BR/>할). 12초 이내 WAV 조각. 작업본·비공개<BR/>등급에서만 사람 청음을 임시로 대신함</FONT></TD></TR></TABLE>>,
        likec4_id=agy,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    listenswitch -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">on 일 때만 청음 요청 (agy 풀 16)</FONT></TD></TR></TABLE>>,
        likec4_id=p3r2k0,
        style=dashed];
    ff -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="192" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">cpu 풀 칸을 스레드 수만큼 쥠</FONT></TD></TR></TABLE>>,
        likec4_id=qo4sg5,
        style=dashed];
    runner -> failure [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">단계 실패 분류와 재시도 판단</FONT></TD></TR></TABLE>>,
        likec4_id="1tupn96",
        minlen=1,
        style=dashed,
        weight=2];
    runner -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">이벤트·상태·산출물 기록</FONT></TD></TR></TABLE>>,
        likec4_id=cezm62,
        style=dashed];
    policy -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="117" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">역할별 모델 호출</FONT></TD></TR></TABLE>>,
        likec4_id="116voem",
        style=dashed];
    gpt [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">GPT (명시 선택 시만)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">codex exec (openai-codex)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공<BR/>급자</FONT></TD></TR></TABLE>>,
        likec4_id=gpt,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    policy -> gpt [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="89" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">명시 선택 시</FONT></TD></TR></TABLE>>,
        likec4_id="1sti707",
        minlen=1,
        style=dashed];
    policy -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="84" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음(listen)</FONT></TD></TR></TABLE>>,
        likec4_id="1stic7f",
        style=dashed];
}
`;case`whoDoes`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=whoDoes,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        {
            graph [rank=same];
            intake [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 받기와 시각 보정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_start · owh.intake.zero_start</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">URL에서 받은 파일의 시작 오프셋이 0.05<BR/>초를 넘으면 스트림을 그대로 복사해 0에<BR/>맞춤. 로컬 파일은 확인 후 작업 공간에 등<BR/>록.</FONT></TD></TR></TABLE>>,
                likec4_id="owh.intake",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
            gate [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집안 검사·잠금</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · semantic_cut ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,<BR/>admission_sha256 발급(PLAN 잠금)</FONT></TD></TR></TABLE>>,
                likec4_id="owh.gate",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
            reportexport [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">제작 보고서 만들기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_report · Chrome</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 기록·편·방송 타임라인을 읽어 HTML<BR/>과 PDF, 별도 타임라인 PDF를 만듦.</FONT></TD></TR></TABLE>>,
                likec4_id="owh.reportExport",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
        }
        {
            graph [rank=same];
            drive [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 백업과 복원</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup · rclone</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전<BR/>송. 목록과 파일을 대조하고 백업·복원 기<BR/>록을 남김.</FONT></TD></TR></TABLE>>,
                likec4_id="owh.drive",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
            youtubeshare [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브 일부 공개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.youtube_share</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하<BR/>고 일부 공개로 업로드. 동일 SHA는 기존<BR/>링크를 씀. upload/youtube.json에 기록.</FONT></TD></TR></TABLE>>,
                likec4_id="owh.youtubeShare",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
            reframe [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">오버워치 쇼츠 세로 창</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.reframe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷<BR/>마다 frame(cx 또는 path)을 더해 세로 편<BR/>집안으로 바꿈. 한 창에 안 들어가는 대상<BR/>은 unfit 으로 보고함. 원본 편집안은 안 고<BR/>침</FONT></TD></TR></TABLE>>,
                likec4_id="owh.reframe",
                likec4_level=1,
                margin="0.5,0.223",
                width=4.584];
        }
        intake -> drive [style=invis];
        render [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>,
            likec4_id="owh.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        googleauth [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 승인과 갱신 토큰</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.google_token · macOS 로그인 키체인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브<BR/>키체인의 공용 토큰으로 갱신 시도. 공용<BR/>도구는 기존 OAuth 클라이언트로 Drive·<BR/>유튜브 권한을 요청해 rclone 형식 파일을<BR/>씀.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.googleAuth",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        govern [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">납품 직전 최종 판정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.publish_review.governed</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부<BR/>pass, 영수증 SHA 일치 확인. 호출은<BR/>AGENTS.md 규약</FONT></TD></TR></TABLE>>,
            likec4_id="owh.govern",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        fix [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HOLD 고치기 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_fix</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목<BR/>록으로 고치기 AI 지시문을 만듦. 재검사<BR/>가 또 걸리면 같은 실행에서 최대 3회까지<BR/>다시 고침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.fix",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        profiles [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">콘텐츠 프로필과 화면 배치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.profiles · owh.workspace · owh.signals</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">overwatch(게임), mixed(섞임), talk(저<BR/>챗). 분석은 프로필과 방송 설명을 요구하<BR/>며 프로필마다 화면 배치의 필수 영역을<BR/>확인.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.profiles",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        author [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">후보 → 경계 확정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.source_author · story_assembly ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를<BR/>줌. 이음새 결정 대조</FONT></TD></TR></TABLE>>,
            likec4_id="owh.author",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        resume [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">멈춘 실행기 자동 재개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기<BR/>록에서 120초 유예 후 같은 단계 최대 3회<BR/>재개. 사람 대기·취소 제외.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.resume",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        finish [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">마무리·청음</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.plan_finish</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해<BR/>시 핀 → 검사. 종료 코드 0 통과, 2<BR/>HOLD(편집안을 고쳐 다시), 3 청음 한도·<BR/>연결, 4 청음 주간 예약선, 1 그 밖의 실패</FONT></TD></TR></TABLE>>,
            likec4_id="owh.finish",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        contact [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">장면 시트</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.contact_sheet</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일<BR/>최대 60). 효과·태그·확대마다 1장</FONT></TD></TR></TABLE>>,
            likec4_id="owh.contact",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        joiner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">범퍼 넣어 잇기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목<BR/>범퍼를 붙임. 기본은 스트림 복사,<BR/>REENCODE=1이면 전체 인코딩. 쇼츠 통<BR/>합은 세로 편을 모음.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.joiner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        queue [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">동시 제작 대기열</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_start · owh.pipeline.board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를<BR/>관리. OWH_MAX_DRAFTS 코드 기본 3개,<BR/>macOS 설치 스크립트 기본 8개. 작업판은<BR/>30초마다 빈자리를 채움.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.queue",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        eta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편 제작 예상 시간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.eta</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로<BR/>남은 시간을 추정. 편 목록 전에는 영상 길<BR/>이와 이전 목록으로 편수를 추정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.eta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        stepcards [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">단계 설명 카드</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">GET /api/step-doc · owh/pipeline/step_docs/</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작<BR/>업은 STEPS나 KIND로 정한 설명을 우선.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.stepCards",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        focus [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">세로 쇼츠 한 칸 초점</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,<BR/>지정 구간의 캔버스·채팅·아바타 등 눈여<BR/>겨볼 대상 하나를 가운데 칸에 표시.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.focus",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        analysis [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 분석 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.analyze ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라<BR/>인·방송 층·구간 후보·편 목록에 사용할 지<BR/>시문을 만듦.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.analysis",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        templates [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 제작 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.author_templates</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카<BR/>드와 세로 배치 안내를 조합.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.templates",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        policy [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">모델 선택·호출</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.model_policy · provider_run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호<BR/>출해 영수증을 stdout 으로 냄</FONT></TD></TR></TABLE>>,
            likec4_id="owh.policy",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        runner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 실행기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.runner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와<BR/>분기를 진행. 상태와 산출물을 작업 기록<BR/>에 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.runner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        listenswitch [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">청음 스위치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미<BR/>청음으로 적은 검토용 영상을 만듦. on 이<BR/>면 한도가 막힐 때<BR/>agy.unheard(allow·wait)를 따름. 공개용<BR/>렌더는 어느 쪽이든 사람 청음 필요</FONT></TD></TR></TABLE>>,
            likec4_id="owh.listenSwitch",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        ff [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ffmpeg 통로</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.ff</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스<BR/>레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.<BR/>OWH_POOL=off 면 풀 없이 실행</FONT></TD></TR></TABLE>>,
            likec4_id="owh.ff",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        failure [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">실패 분류와 단계 재시도</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.failure · failure_rules.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의<BR/>재시도 설정과 일시 실패 정책으로 다시<BR/>실행할지 결정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.failure",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        pools [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">자원 풀</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pool · owh/pools.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu<BR/>12(ffmpeg 스레드 수만큼 칸), agy 16(청<BR/>음 호출, 주간 예약선 0.1). 칸은 flock 파일<BR/>이라 프로세스가 죽으면 풀림</FONT></TD></TR></TABLE>>,
            likec4_id="owh.pools",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    operator [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>,
        likec4_id=operator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    board [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>,
        likec4_id=board,
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    operator -> board [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="124" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">진행·소요·토큰 확<BR/>인, 사람 단계 완료</FONT></TD></TR></TABLE>>,
        likec4_id="1r8oe6o",
        minlen=0,
        style=dashed,
        weight=2];
    operator -> render [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="104" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등급 선택·실행</FONT></TD></TR></TABLE>>,
        likec4_id="16n7dr2",
        style=dashed];
    operator -> googleauth [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">필요한 계정과 채널<BR/>을 골라 구글 승인</FONT></TD></TR></TABLE>>,
        likec4_id="1m2qmyd",
        minlen=1,
        style=dotted];
    editor [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">로컬 검토자·청취자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">원본을 판독하고 편집점·컷 경계를 정하며,<BR/>검토용 영상과 통합본을 봄</FONT></TD></TR></TABLE>>,
        likec4_id=editor,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    editor -> gate [style=invis];
    indep [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">독립 작성·검수자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">제작자와 다른 사람. 원본 인벤토리를 쓰고,<BR/>완성 MP4를 정상속도로 보고 영수증을 씀</FONT></TD></TR></TABLE>>,
        likec4_id=indep,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    indep -> govern [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="97" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">RECEIPT.json</FONT></TD></TR></TABLE>>,
        likec4_id=n2luv9,
        style=dashed,
        weight=2];
    gate -> reportexport [style=invis];
    reportexport -> youtubeshare [style=invis];
    board -> resume [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">주기적으로 실행기 유실 확인</FONT></TD></TR></TABLE>>,
        likec4_id=nzljqv,
        style=dashed];
    board -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">30초마다 빈자리 확인 · 대기열 조작</FONT></TD></TR></TABLE>>,
        likec4_id="54cfxb",
        minlen=1,
        style=dashed];
    board -> eta [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">예상 시간 요청</FONT></TD></TR></TABLE>>,
        likec4_id="1qmczxa",
        minlen=1,
        style=dashed];
    board -> stepcards [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="136" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">흐름·단계 설명 표시</FONT></TD></TR></TABLE>>,
        likec4_id="1g9l9jv",
        minlen=1,
        style=dashed];
    board -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작업 실행·재시도·재개 요청</FONT></TD></TR></TABLE>>,
        likec4_id=nop1um,
        style=dashed];
    render -> focus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mixed·talk 세로 쇼츠의<BR/>초점 구간과 화면 구성</FONT></TD></TR></TABLE>>,
        likec4_id=bag1u4,
        minlen=1,
        style=dashed,
        weight=2];
    render -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="88" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ffmpeg 렌더</FONT></TD></TR></TABLE>>,
        likec4_id="111j9ls",
        style=dashed,
        weight=2];
    claude [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>,
        likec4_id=claude,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    fix -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">FIX_MODEL 로 고치기</FONT></TD></TR></TABLE>>,
        likec4_id="16q30nt",
        minlen=1,
        style=dashed];
    profiles -> analysis [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 분석 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="1njgm8w",
        minlen=1,
        style=dashed];
    profiles -> templates [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 제작 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=d9cshd,
        minlen=1,
        style=dashed];
    author -> policy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="184" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음 요청(작업본·비공개만)</FONT></TD></TR></TABLE>>,
        likec4_id="6l9grj",
        minlen=1,
        style=dashed,
        weight=2];
    resume -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">대상 작업만 다시 실행</FONT></TD></TR></TABLE>>,
        likec4_id=ryctoj,
        style=dashed,
        weight=2];
    finish -> listenswitch [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">off 면 청음 건너뜀(미청음)</FONT></TD></TR></TABLE>>,
        likec4_id="1if5oci",
        style=dashed,
        weight=2];
    finish -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음 호출 한도</FONT></TD></TR></TABLE>>,
        likec4_id="1stdqly",
        style=dashed];
    contact -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프레임 추출</FONT></TD></TR></TABLE>>,
        likec4_id=ym4okq,
        minlen=1,
        style=dashed];
    joiner -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼와 통합본을 처리</FONT></TD></TR></TABLE>>,
        likec4_id="1yv5gov",
        minlen=1,
        style=dashed];
    policy -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="117" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">역할별 모델 호출</FONT></TD></TR></TABLE>>,
        likec4_id="116voem",
        style=dashed];
    gpt [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">GPT (명시 선택 시만)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">codex exec (openai-codex)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공<BR/>급자</FONT></TD></TR></TABLE>>,
        likec4_id=gpt,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    policy -> gpt [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="89" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">명시 선택 시</FONT></TD></TR></TABLE>>,
        likec4_id="1sti707",
        minlen=1,
        style=dashed];
    agy [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">agy (청음 전용)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">~/.local/bin/agy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역<BR/>할). 12초 이내 WAV 조각. 작업본·비공개<BR/>등급에서만 사람 청음을 임시로 대신함</FONT></TD></TR></TABLE>>,
        likec4_id=agy,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    policy -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="84" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음(listen)</FONT></TD></TR></TABLE>>,
        likec4_id="1stic7f",
        style=dashed];
    runner -> failure [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">단계 실패 분류와 재시도 판단</FONT></TD></TR></TABLE>>,
        likec4_id="1tupn96",
        minlen=1,
        style=dashed,
        weight=2];
    listenswitch -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">on 일 때만 청음 요청 (agy 풀 16)</FONT></TD></TR></TABLE>>,
        likec4_id=p3r2k0,
        style=dashed];
    ff -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="192" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">cpu 풀 칸을 스레드 수만큼 쥠</FONT></TD></TR></TABLE>>,
        likec4_id=qo4sg5,
        style=dashed];
}
`;case`pipelineFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=pipelineFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=1,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        intake [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 받기 (intake)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_start · owh.intake</FONT></TD></TR></TABLE>>,
            likec4_id="flows.intake",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        drivebackup [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 백업 (drive-backup)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup backup --stage</FONT></TD></TR></TABLE>>,
            likec4_id="flows.driveBackup",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        driverestore [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 복원 (drive-restore)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup restore --stage</FONT></TD></TR></TABLE>>,
            likec4_id="flows.driveRestore",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        report [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">제작 보고서 (report)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_report</FONT></TD></TR></TABLE>>,
            likec4_id="flows.report",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        analyze [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">풀영상 분석 (analyze)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.analyze</FONT></TD></TR></TABLE>>,
            likec4_id="flows.analyze",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        draft [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">검토용 편 제작 (draft)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_start · owh.render</FONT></TD></TR></TABLE>>,
            likec4_id="flows.draft",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        join [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">롱폼 통합 (join)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR></TABLE>>,
            likec4_id="flows.join",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        joinshorts [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">쇼츠 통합 (join-shorts)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join --format short</FONT></TD></TR></TABLE>>,
            likec4_id="flows.joinShorts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        youtubeshare [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=flows,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브 공유 (youtube-share)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.youtube_share</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        queue [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">동시 제작 대기열</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_start · owh.pipeline.board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를<BR/>관리. OWH_MAX_DRAFTS 코드 기본 3개,<BR/>macOS 설치 스크립트 기본 8개. 작업판은<BR/>30초마다 빈자리를 채움.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.queue",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        drive [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 백업과 복원</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup · rclone</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전<BR/>송. 목록과 파일을 대조하고 백업·복원 기<BR/>록을 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.drive",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        youtubeshare_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브 일부 공개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.youtube_share</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하<BR/>고 일부 공개로 업로드. 동일 SHA는 기존<BR/>링크를 씀. upload/youtube.json에 기록.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.youtubeShare",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    joined [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">통합 MP4와 잇기 기록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계<BR/>산에 사용.</FONT></TD></TR></TABLE>>,
        likec4_id=joined,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    joined -> youtubeshare_1 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MP4·편 시작 시각 제공</FONT></TD></TR></TABLE>>,
        likec4_id="1npg6bj",
        minlen=1,
        style=dashed,
        weight=2];
    board [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>,
        likec4_id=board,
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    board -> intake [arrowhead=normal,
        lhead=cluster_flows,
        likec4_id=ugmpu9,
        style=dashed,
        weight=2,
        xlabel=<<TABLE FIXEDSIZE="TRUE" WIDTH="168" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작업 진행·소요·토큰 보기</FONT></TD></TR></TABLE>>];
    board -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">30초마다 빈자리 확인 · 대기열 조작</FONT></TD></TR></TABLE>>,
        likec4_id="54cfxb",
        style=dashed,
        weight=2];
    intake -> analyze [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등록 뒤 분석을 요청했을 때 시작</FONT></TD></TR></TABLE>>,
        likec4_id=wulnpu,
        style=dashed,
        weight=3];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    intake -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">원본 등록·프로필·방송 설명</FONT></TD></TR></TABLE>>,
        likec4_id="1v31y07",
        style=dashed];
    drivebackup -> drive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="1tu1gmt",
        minlen=1,
        style=dashed];
    driverestore -> drive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id="9rmpsj",
        minlen=1,
        style=dashed];
    report -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="180" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">upload/보고서에 결과 보관</FONT></TD></TR></TABLE>>,
        likec4_id=r3hbw5,
        style=dashed];
    analyze -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTO_PRODUCE=1이면<BR/>새 편을 대기열에 등록</FONT></TD></TR></TABLE>>,
        likec4_id=dt4r7y,
        style=dashed];
    analyze -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편 목록과 우선순위</FONT></TD></TR></TABLE>>,
        likec4_id="19gdnen",
        style=dashed,
        weight=2];
    queue -> draft [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">빈 자리만큼 검토용 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id="1sj5d1r",
        style=dashed];
    drive -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="181" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원 기록과 복원 파일</FONT></TD></TR></TABLE>>,
        likec4_id="1aj5yzq",
        style=dashed,
        weight=2];
    draft -> join [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">롱폼 편에서 별도 통합 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id=wepkvh,
        style=dotted,
        weight=3];
    draft -> joinshorts [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">세로 쇼츠에서 별도 통합 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id=cwum8c,
        style=dotted,
        weight=3];
    join -> youtubeshare [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">롱폼 통합본 공유 선택</FONT></TD></TR></TABLE>>,
        likec4_id="1c54ty8",
        style=dotted,
        weight=3];
    joinshorts -> youtubeshare [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">쇼츠 통합본 공유 선택</FONT></TD></TR></TABLE>>,
        likec4_id="40ilsx",
        style=dotted,
        weight=3];
    youtubeshare -> youtubeshare_1 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="33" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">[...]</FONT></TD></TR></TABLE>>,
        likec4_id=w6q7dn,
        style=dashed];
    youtubeshare_1 -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="142" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">upload/youtube.json</FONT></TD></TR></TABLE>>,
        likec4_id="1feh6ua",
        style=dashed,
        weight=2];
    workdir -> report [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편·작업 기록·방송 타임라인</FONT></TD></TR></TABLE>>,
        likec4_id="1vneqnp",
        style=dashed];
}
`;case`intakeFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=intakeFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_intake {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>영상 받기 (INTAKE)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.intake",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        resolve [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.intake",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 무엇인지 확인</FONT>>,
            likec4_id="flows.intake.resolve",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        fetch [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.intake",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 받기</FONT>>,
            likec4_id="flows.intake.fetch",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        verify [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.intake",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">3. 영상 확인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">URL에서 받은 파일의 시작 시각이 0.05초<BR/>를 넘으면 재인코딩 없이 0에 맞춤. 영상·<BR/>음성 스트림, 길이, 처음과 끝을 검사.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.intake.verify",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        register [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.intake",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">4. 작업 공간 등록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간과 원본을 묶고 프로필과 방송<BR/>설명을 workspace.json에 기록.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.intake.register",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        next [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.intake",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">5. 다음: 분석 시작</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">owh.video_start에서 프로필과 설명을 갖<BR/>췄고 분석을 요청하면 새 analyze 작업을<BR/>시작.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.intake.next",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    resolve -> fetch [arrowhead=normal,
        likec4_id="17o0ppe",
        minlen=1,
        style=dashed];
    fetch -> verify [arrowhead=normal,
        likec4_id="13nught",
        style=dashed,
        weight=3];
    verify -> register [arrowhead=normal,
        likec4_id="51jrjo",
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    verify -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">영상 확인과 URL 시작 시각 정리</FONT></TD></TR></TABLE>>,
        likec4_id=zkq5zk,
        style=dashed];
    register -> next [arrowhead=normal,
        likec4_id=f4uz6s,
        style=dashed,
        weight=3];
    register -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등록할 프로필 확인</FONT></TD></TR></TABLE>>,
        likec4_id="1se8iem",
        style=dashed];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    register -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">원본 등록·프로필·방송 설명</FONT></TD></TR></TABLE>>,
        likec4_id=fmuneo,
        minlen=1,
        style=dashed];
    analyze [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">풀영상 분석 (analyze)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.analyze</FONT></TD></TR></TABLE>>,
        likec4_id="flows.analyze",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    next -> analyze [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등록 뒤 분석을 요청했을 때 시작</FONT></TD></TR></TABLE>>,
        likec4_id="1nou72z",
        minlen=1,
        style=dashed];
}
`;case`analyzeFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=analyzeFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_analyze {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>풀영상 분석 (ANALYZE)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.analyze",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        layout [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 화면 배치 확인 (없<BR/>으면 여기서 멈춤)</FONT>>,
            likec4_id="flows.analyze.layout",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        preflight [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">2. 사전 점검: 길이·코<BR/>덱·디스크 (통과/실패)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">콘텐츠 프로필·방송 설명, 코덱·길이·여유<BR/>공간을 확인.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.analyze.preflight",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        asr [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 전사 (owh.asr:<BR/>조각·이어 하기)</FONT>>,
            likec4_id="flows.analyze.asr",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        visual [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 전편 화면 표본</FONT>>,
            likec4_id="flows.analyze.visual",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        text_index [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 화면 글자 색인</FONT>>,
            likec4_id="flows.analyze.text_index",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        signals [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">6. 신호 표 (전사 다음)</FONT>>,
            likec4_id="flows.analyze.signals",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        timeline [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">7. 통합 타임라인 (AI + 검사)</FONT>>,
            likec4_id="flows.analyze.timeline",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        layers [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">8. 방송 층 (AI)</FONT>>,
            likec4_id="flows.analyze.layers",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        windows [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">9. 후보 찾기 구간 나누기 (약<BR/>50분, 앞뒤 3분 겹침, 최대 8)</FONT>>,
            likec4_id="flows.analyze.windows",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover1 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-1. 후보 찾기 구간 1<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover1",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover2 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-2. 후보 찾기 구간 2<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover2",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover3 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-3. 후보 찾기 구간 3<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover3",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover4 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-4. 후보 찾기 구간 4<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover4",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover5 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-5. 후보 찾기 구간 5<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover5",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover6 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-6. 후보 찾기 구간 6<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover6",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover7 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-7. 후보 찾기 구간 7<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover7",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        discover8 [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">10-8. 후보 찾기 구간 8<BR/>(AI, 구간 밖이면 건너뜀)</FONT>>,
            likec4_id="flows.analyze.discover8",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        episodes [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">11. 편 목록 (AI)</FONT>>,
            likec4_id="flows.analyze.episodes",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        produce [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">12. 편 제작 시작 (편<BR/>전부를 대기열에)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">AUTO_PRODUCE=1(기본)이면 제작을 한<BR/>번도 시작한 기록이 없는 편을 우선순위대<BR/>로 넣고 빈 자리만큼 시작. 0이면 건너뜀.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.analyze.produce",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    intake [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 받기 (intake)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.video_start · owh.intake</FONT></TD></TR></TABLE>>,
        likec4_id="flows.intake",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    intake -> layout [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등록 뒤 분석을 요청했을 때 시작</FONT></TD></TR></TABLE>>,
        likec4_id="2dex2e",
        minlen=1,
        style=dashed,
        weight=2];
    layout -> preflight [arrowhead=normal,
        likec4_id="1ngr6cv",
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    layout -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 필수 영역 확인</FONT></TD></TR></TABLE>>,
        likec4_id=xcqix1,
        style=dashed];
    preflight -> asr [arrowhead=normal,
        likec4_id="1arwxqt",
        style=dashed,
        weight=3];
    preflight -> visual [arrowhead=normal,
        likec4_id=cbcrtt,
        style=dashed,
        weight=3];
    preflight -> text_index [arrowhead=normal,
        likec4_id=p0unux,
        style=dashed,
        weight=3];
    preflight -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필과 방송 설명 확인</FONT></TD></TR></TABLE>>,
        likec4_id=cwps0w,
        style=dashed];
    asr -> signals [arrowhead=normal,
        likec4_id="1wig32f",
        style=dashed];
    asr -> timeline [arrowhead=normal,
        likec4_id="15fd20h",
        style=dashed];
    visual -> timeline [arrowhead=normal,
        likec4_id=ackat,
        style=dashed];
    text_index -> timeline [arrowhead=normal,
        likec4_id="138r371",
        style=dashed];
    signals -> timeline [arrowhead=normal,
        likec4_id="1wkea1o",
        style=dashed];
    timeline -> layers [arrowhead=normal,
        likec4_id=no0j29,
        style=dashed];
    layers -> windows [arrowhead=normal,
        likec4_id="1c0pmsl",
        style=dashed];
    windows -> discover1 [arrowhead=normal,
        likec4_id=uek2on,
        style=dashed];
    windows -> discover2 [arrowhead=normal,
        likec4_id=uek2ok,
        style=dashed];
    windows -> discover3 [arrowhead=normal,
        likec4_id=uek2ol,
        style=dashed];
    windows -> discover4 [arrowhead=normal,
        likec4_id=uek2oi,
        style=dashed];
    windows -> discover5 [arrowhead=normal,
        likec4_id=uek2oj,
        style=dashed];
    windows -> discover6 [arrowhead=normal,
        likec4_id=uek2og,
        style=dashed];
    windows -> discover7 [arrowhead=normal,
        likec4_id=uek2oh,
        style=dashed];
    windows -> discover8 [arrowhead=normal,
        likec4_id=uek2ou,
        style=dashed];
    discover1 -> episodes [arrowhead=normal,
        likec4_id="2wmy9m",
        style=dashed,
        weight=3];
    discover2 -> episodes [arrowhead=normal,
        likec4_id="16l1s61",
        style=dashed,
        weight=3];
    discover3 -> episodes [arrowhead=normal,
        likec4_id=x2eny0,
        style=dashed,
        weight=3];
    discover4 -> episodes [arrowhead=normal,
        likec4_id="5dho67",
        style=dashed,
        weight=3];
    discover5 -> episodes [arrowhead=normal,
        likec4_id="1lid4e6",
        style=dashed,
        weight=3];
    discover6 -> episodes [arrowhead=normal,
        likec4_id=q5nwbh,
        style=dashed,
        weight=3];
    discover7 -> episodes [arrowhead=normal,
        likec4_id=gn0s3g,
        style=dashed,
        weight=3];
    discover8 -> episodes [arrowhead=normal,
        likec4_id="19iuvpv",
        style=dashed,
        weight=3];
    episodes -> produce [arrowhead=normal,
        likec4_id="1nl2k9u",
        style=dashed,
        weight=3];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    episodes -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편 목록과 우선순위</FONT></TD></TR></TABLE>>,
        likec4_id="1p5ao2r",
        minlen=1,
        style=dashed];
    produce -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTO_PRODUCE=1이면<BR/>새 편을 대기열에 등록</FONT></TD></TR></TABLE>>,
        likec4_id="60ygx1",
        style=dashed];
}
`;case`draftFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=draftFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_draft {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>검토용 편 제작 (DRAFT)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.draft",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        meta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 영상 정보</FONT>>,
            likec4_id="flows.draft.meta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        sweep [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1-1. 컷 훑기 (명령: 컷<BR/>마다 킬로그·채팅·인<BR/>물 구간을 미리 뽑음)</FONT>>,
            likec4_id="flows.draft.sweep",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        author [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 편집안 쓰기 (AI)</FONT>>,
            likec4_id="flows.draft.author",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        listen [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">3. 마무리·컷 경계 듣기 (명령,<BR/>청음 한도면 기다렸다 이어 감)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">UNHEARD 설정에 따라 한도를 기다리거<BR/>나 미청음 경계를 기록. 마무리 종료 2는<BR/>편집안 HOLD.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.draft.listen",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        listen_route [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<FONT POINT-SIZE="20">마무리 통과?</FONT>>,
            likec4_id="flows.draft.listen_route",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        fix_skip [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3-1. 고치기 필요 없음 (통과)</FONT>>,
            likec4_id="flows.draft.fix_skip",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        plan_fix [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3-1. HOLD 고치기 (AI)</FONT>>,
            likec4_id="flows.draft.plan_fix",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        recheck [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">3-2. 고친 편집안 재검사 (걸리<BR/>면 같은 실행에서 다시 고침)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">FIX_ROUNDS(기본 3) 범위에서 같은 단<BR/>계 안의 수정 호출과 재검사를 되풀이.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.draft.recheck",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        render [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 영상 만들기 (검<BR/>사 통과 후 검토용)</FONT>>,
            likec4_id="flows.draft.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        sheet [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 장면 시트 (효과·<BR/>태그·확대마다 1장)</FONT>>,
            likec4_id="flows.draft.sheet",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        sfx [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5-1. 효과음 제안 (장면<BR/>유형·판례로 음원 고르기)</FONT>>,
            likec4_id="flows.draft.sfx",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        unused [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5-2. 안 쓴 것 목록 (훑기가 찾<BR/>았지만 편집안에 안 넣은 것)</FONT>>,
            likec4_id="flows.draft.unused",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        retro [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5-3. 작성 회고 (검<BR/>사 몇 번, 왜 막혔나)</FONT>>,
            likec4_id="flows.draft.retro",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        watch [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">6. 검토용 영상 보기 (사람)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">사람이 검토용 출력을 봄. 검토 스위치가 켜<BR/>져 자동 통과하면 별도 기록을 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.draft.watch",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    owh -> meta [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">빈 자리만큼 검토용 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id=mh8gjn,
        style=dashed];
    owh -> author [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편집안 작성 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="1g1ny0b",
        style=dashed];
    owh -> plan_fix [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 수정 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=vuy9d1,
        style=dashed];
    meta -> sweep [arrowhead=normal,
        likec4_id="1t7194z",
        style=dashed,
        weight=3];
    sweep -> author [arrowhead=normal,
        likec4_id=y21hez,
        style=dashed,
        weight=3];
    author -> owh [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">오버워치의 기존 가로 편집안<BR/>을 세로 창 방식으로 바꿀 때</FONT></TD></TR></TABLE>>,
        likec4_id="1knp6p7",
        style=dotted];
    author -> listen [arrowhead=normal,
        likec4_id=hpjc1i,
        style=dashed,
        weight=3];
    claude [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>,
        likec4_id=claude,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    author -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTHOR_MODEL 로 편집안 작성</FONT></TD></TR></TABLE>>,
        likec4_id=w07hz5,
        minlen=1,
        style=dashed];
    listen -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="213" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">plan_finish --listen --wait-quota</FONT></TD></TR></TABLE>>,
        likec4_id="133xfqv",
        style=dashed];
    listen -> listen_route [arrowhead=normal,
        likec4_id="1ee0x8s",
        style=dashed,
        weight=3];
    listen_route -> fix_skip [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="68" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통과 (ok)</FONT></TD></TR></TABLE>>,
        likec4_id=qw9g8c,
        style=dashed];
    listen_route -> plan_fix [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="159" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">멈춤 → AI 가 고침 (hold)</FONT></TD></TR></TABLE>>,
        likec4_id="1sfu9y6",
        style=dashed,
        weight=3];
    fix_skip -> render [arrowhead=normal,
        likec4_id=q1lqll,
        style=dashed,
        weight=3];
    plan_fix -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="100" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">고치기 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=qlj5np,
        style=dashed];
    plan_fix -> recheck [arrowhead=normal,
        likec4_id="1uv2cgw",
        style=dashed];
    recheck -> plan_fix [arrowhead=normal,
        color="#AC4D39",
        fontcolor="#fcd9d2",
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="170" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">같은 재검사 단계 안에서<BR/>다시 수정 (FIX_ROUNDS)</FONT></TD></TR></TABLE>>,
        likec4_id="19aid1c",
        style=dashed];
    recheck -> render [arrowhead=normal,
        likec4_id="1tobcj5",
        style=dashed,
        weight=3];
    render -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="205" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">검사 통과 후 검토용(draft) 렌더</FONT></TD></TR></TABLE>>,
        likec4_id=yvhj84,
        style=dashed];
    render -> sheet [arrowhead=normal,
        likec4_id="1sxqfzj",
        style=dashed,
        weight=3];
    render -> sfx [arrowhead=normal,
        likec4_id=vw17m5,
        style=dashed,
        weight=3];
    render -> unused [arrowhead=normal,
        likec4_id=ftx0rg,
        style=dashed,
        weight=3];
    render -> retro [arrowhead=normal,
        likec4_id="1syfyri",
        minlen=1,
        style=dashed,
        weight=3];
    sheet -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="72" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">장면 시트</FONT></TD></TR></TABLE>>,
        likec4_id="1sb552p",
        style=dashed];
    sheet -> watch [arrowhead=normal,
        likec4_id=p5gg18,
        style=dashed,
        weight=3];
    sfx -> watch [arrowhead=normal,
        likec4_id="17fpcsu",
        style=dashed,
        weight=2];
    unused -> watch [arrowhead=normal,
        likec4_id="1hgrpwf",
        style=dashed,
        weight=2];
    join [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">롱폼 통합 (join)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR></TABLE>>,
        likec4_id="flows.join",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    watch -> join [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="211" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">롱폼 편에서 별도 통합 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id="31vjt6",
        minlen=1,
        style=dotted];
    joinshorts [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">쇼츠 통합 (join-shorts)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join --format short</FONT></TD></TR></TABLE>>,
        likec4_id="flows.joinShorts",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    watch -> joinshorts [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="225" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">세로 쇼츠에서 별도 통합 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id="1k8ql2j",
        minlen=1,
        style=dotted];
}
`;case`joinFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=joinFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1c3021",
            fillcolor="#29472f",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=2,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        subgraph cluster_join {
            graph [color="#1e3524",
                fillcolor="#2c4e32",
                label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>롱폼 통합 (JOIN)</B></FONT>>,
                likec4_depth=1,
                likec4_id="flows.join",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            collect [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.join",
                height=2.5,
                label=<<FONT POINT-SIZE="20">1. 편 모으기 (명령: 편마다<BR/>가장 최근 검토 완료 영상)</FONT>>,
                likec4_id="flows.join.collect",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            join [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.join",
                height=2.5,
                label=<<FONT POINT-SIZE="20">2. 범퍼 넣어 한 통<BR/>으로 잇기 (명령)</FONT>>,
                likec4_id="flows.join.join",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            watch [color="#0369a1",
                fillcolor="#0284c7",
                fixedsize=true,
                fontcolor="#f0f9ff",
                group="flows.join",
                height=2.5,
                label=<<FONT POINT-SIZE="20">3. 이어 붙인 롱폼 보기 (사람)</FONT>>,
                likec4_id="flows.join.watch",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
        }
        subgraph cluster_joinshorts {
            graph [color="#1e3524",
                fillcolor="#2c4e32",
                label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>쇼츠 통합 (JOIN-SHORTS)</B></FONT>>,
                likec4_depth=1,
                likec4_id="flows.joinShorts",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            collect_1 [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.joinShorts",
                height=2.5,
                label=<<FONT POINT-SIZE="20">1. 쇼츠 편 모으기 (명<BR/>령: 편마다 가장 최근 검<BR/>토 완료 영상, 세로만)</FONT>>,
                likec4_id="flows.joinShorts.collect",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            join_1 [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.joinShorts",
                height=2.5,
                label=<<FONT POINT-SIZE="20">2. 범퍼 넣어 한 통<BR/>으로 잇기 (명령)</FONT>>,
                likec4_id="flows.joinShorts.join",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            watch_1 [color="#0369a1",
                fillcolor="#0284c7",
                fixedsize=true,
                fontcolor="#f0f9ff",
                group="flows.joinShorts",
                height=2.5,
                label=<<FONT POINT-SIZE="20">3. 이어 붙인 영상 보기 (사람)</FONT>>,
                likec4_id="flows.joinShorts.watch",
                likec4_level=2,
                margin="0.223,0.223",
                width=4.445];
        }
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        joiner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">범퍼 넣어 잇기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목<BR/>범퍼를 붙임. 기본은 스트림 복사,<BR/>REENCODE=1이면 전체 인코딩. 쇼츠 통<BR/>합은 세로 편을 모음.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.joiner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        ff [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ffmpeg 통로</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.ff</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스<BR/>레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.<BR/>OWH_POOL=off 면 풀 없이 실행</FONT></TD></TR></TABLE>>,
            likec4_id="owh.ff",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    collect -> join [arrowhead=normal,
        likec4_id="483r5i",
        minlen=1,
        style=dashed,
        weight=4];
    collect_1 -> join_1 [arrowhead=normal,
        likec4_id=xzcqhi,
        minlen=1,
        style=dashed,
        weight=4];
    join -> watch [arrowhead=normal,
        likec4_id="1j6k35t",
        minlen=1,
        style=dashed,
        weight=4];
    join -> joiner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼 넣어 잇기</FONT></TD></TR></TABLE>>,
        likec4_id="1sbmb5s",
        style=dashed];
    join_1 -> watch_1 [arrowhead=normal,
        likec4_id="2qkfpd",
        minlen=1,
        style=dashed,
        weight=4];
    join_1 -> joiner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">--format short, 세로만</FONT></TD></TR></TABLE>>,
        likec4_id=zlebj5,
        style=dashed];
    joiner -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼와 통합본을 처리</FONT></TD></TR></TABLE>>,
        likec4_id="1yv5gov",
        minlen=0,
        style=dashed,
        weight=4];
}
`;case`reportFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=reportFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_report {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>제작 보고서 (REPORT)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.report",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        collect [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 자료 모으기 (명령: 편·<BR/>작업·시간·타임라인 글자<BR/>자료 → report.json 초안)</FONT>>,
            likec4_id="flows.report.collect",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        pictures [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 장면 그림·타임라<BR/>인 그림 준비 (명령)</FONT>>,
            likec4_id="flows.report.pictures",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        html [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 본문 HTML 쓰기 (명령)</FONT>>,
            likec4_id="flows.report.html",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        pdf [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. PDF 만들기 (명령:<BR/>Chrome 으로 report.pdf)</FONT>>,
            likec4_id="flows.report.pdf",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        timeline [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 타임라인 단독 PDF 만들기<BR/>(명령: 공유용 timeline.pdf)</FONT>>,
            likec4_id="flows.report.timeline",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        check [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">6. 확인 (명령: 파일 있음 ·<BR/>쪽수 &gt; 0 · 빠진 자료 목록)</FONT>>,
            likec4_id="flows.report.check",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        deliver [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.report",
            height=2.5,
            label=<<FONT POINT-SIZE="20">7. upload/보고서 폴더<BR/>에 두기 (명령: 같은 파<BR/>일 복사, 중간 파일 정리)</FONT>>,
            likec4_id="flows.report.deliver",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    collect -> pictures [arrowhead=normal,
        likec4_id="1lr1x4b",
        minlen=1,
        style=dashed];
    pictures -> html [arrowhead=normal,
        likec4_id="12zi5u0",
        style=dashed,
        weight=3];
    html -> pdf [arrowhead=normal,
        likec4_id=bklcmd,
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    html -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="117" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">보고서 본문 작성</FONT></TD></TR></TABLE>>,
        likec4_id=gcp4vc,
        minlen=1,
        style=dashed];
    pdf -> timeline [arrowhead=normal,
        likec4_id="1j3bdwj",
        style=dashed];
    timeline -> check [arrowhead=normal,
        likec4_id=zcd93r,
        style=dashed];
    check -> deliver [arrowhead=normal,
        likec4_id="1jhc1pl",
        style=dashed,
        weight=3];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    deliver -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="180" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">upload/보고서에 결과 보관</FONT></TD></TR></TABLE>>,
        likec4_id="121x34u",
        minlen=1,
        style=dashed];
}
`;case`driveBackupFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=driveBackupFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_drivebackup {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>드라이브 백업 (DRIVE-BACKUP)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.driveBackup",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        access [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 드라이브 접속 확인 (명<BR/>령: 인증·남은 용량. 인증이<BR/>없으면 "잠김"으로 멈춤)</FONT>>,
            likec4_id="flows.driveBackup.access",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        plan [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 올릴 목록·해시 (명령:<BR/>작업 공간 훑기 → 큰 파일/<BR/>묶음 나누기 → sha256)</FONT>>,
            likec4_id="flows.driveBackup.plan",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        large [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 큰 파일 올리기 (명령:<BR/>rclone copy, 끊기면 이어서)</FONT>>,
            likec4_id="flows.driveBackup.large",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        bundles [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 작은 파일 묶어 올리기<BR/>(명령: tar 묶음 만들기 →<BR/>올리기 → 같은지 확인)</FONT>>,
            likec4_id="flows.driveBackup.bundles",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        verify [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 검증 (명령: 큰 파일 크기·<BR/>해시 대조 + 묶음 해시 대조)</FONT>>,
            likec4_id="flows.driveBackup.verify",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        record [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<FONT POINT-SIZE="20">6. 백업 기록 쓰기 (명령: 작업<BR/>공간·드라이브에 목록과 기록)</FONT>>,
            likec4_id="flows.driveBackup.record",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        extras [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">7. 드라이브에 남은 옛<BR/>파일 점검 (명령: 세기<BR/>만, PRUNE_REMOTE=1</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">목록 밖 원격 파일을 세고,<BR/>PRUNE_REMOTE=1을 명시하면 정리.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.driveBackup.extras",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        clean [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveBackup",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">8. 로컬 정리 (명령:<BR/>THEN_CLEAN 이 있을<BR/>때만, 없으면 건너뜀)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">THEN_CLEAN을 명시했을 때 검증된 백업<BR/>의 로컬 파일을 정리.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.driveBackup.clean",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    access -> plan [arrowhead=normal,
        likec4_id=sd3fgd,
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    access -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">드라이브 접속 인증</FONT></TD></TR></TABLE>>,
        likec4_id="10rm6zh",
        style=dashed];
    plan -> large [arrowhead=normal,
        likec4_id=jcd350,
        style=dashed,
        weight=3];
    large -> bundles [arrowhead=normal,
        likec4_id=fm2g9c,
        style=dashed,
        weight=3];
    large -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="89" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">큰 파일 전송</FONT></TD></TR></TABLE>>,
        likec4_id="1jktm1w",
        style=dashed];
    bundles -> verify [arrowhead=normal,
        likec4_id=wofqqi,
        style=dashed,
        weight=3];
    bundles -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작은 파일을 묶어 전송</FONT></TD></TR></TABLE>>,
        likec4_id=zt96wu,
        style=dashed];
    verify -> record [arrowhead=normal,
        likec4_id="1sl3h68",
        style=dashed];
    record -> extras [arrowhead=normal,
        likec4_id="1baijam",
        style=dashed];
    extras -> clean [arrowhead=normal,
        likec4_id=wv6vmu,
        minlen=1,
        style=dashed];
}
`;case`driveRestoreFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=driveRestoreFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_driverestore {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>드라이브 복원 (DRIVE-RESTORE)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.driveRestore",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        access [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveRestore",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 드라이브 접속 확인 (명<BR/>령: 인증·남은 용량. 인증이<BR/>없으면 "잠김"으로 멈춤)</FONT>>,
            likec4_id="flows.driveRestore.access",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        plan [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveRestore",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">2. 받을 목록 받기·고르기<BR/>(명령: 드라이브 목록 읽기 →<BR/>MODE 에 맞는 파일 고르기)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">MODE=products는 산출물·메타, all은 원<BR/>본을 포함한 전체.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.driveRestore.plan",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        large [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveRestore",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 큰 파일 받기 (명령:<BR/>rclone copy, 끊기면 이어서)</FONT>>,
            likec4_id="flows.driveRestore.large",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        bundles [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveRestore",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 묶음 받아 풀기 (명<BR/>령: 묶음 받기 → 해시 확<BR/>인 → 원래 자리에 풀기)</FONT>>,
            likec4_id="flows.driveRestore.bundles",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        verify [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.driveRestore",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 대조 (명령: 큰 파일을<BR/>드라이브와 대조, 링크<BR/>만들기, 불러오기 기록)</FONT>>,
            likec4_id="flows.driveRestore.verify",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    access -> plan [arrowhead=normal,
        likec4_id=rgrn19,
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    access -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">드라이브 접속 인증</FONT></TD></TR></TABLE>>,
        likec4_id="125f6yj",
        style=dashed];
    plan -> large [arrowhead=normal,
        likec4_id=aun63o,
        style=dashed,
        weight=3];
    large -> bundles [arrowhead=normal,
        likec4_id=pxf32o,
        style=dashed,
        weight=3];
    large -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업 목록의 큰 파일을 가져옴</FONT></TD></TR></TABLE>>,
        likec4_id=ws5kw2,
        style=dashed];
    bundles -> verify [arrowhead=normal,
        likec4_id="1qbwfdm",
        minlen=1,
        style=dashed,
        weight=3];
    bundles -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="180" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작은 파일 묶음을 받아 풀기</FONT></TD></TR></TABLE>>,
        likec4_id="1v6i5eg",
        style=dashed];
}
`;case`youtubeShareFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=youtubeShareFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_youtubeshare {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>유튜브 공유 (YOUTUBE-SHARE)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.youtubeShare",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        auth [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.youtubeShare",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">1. 인증 확인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">채널 조회와 업로드 권한 확인. 전용 키체<BR/>인 인증 우선, 없으면 공용 토큰으로 갱신<BR/>시도.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare.auth",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        chapters [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.youtubeShare",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">2. 챕터 만들기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">선택한 통합 MP4와 join.json으로 설명란<BR/>을 준비. 0:00부터 최소 10초인 구간이 3<BR/>개 이상일 때 챕터를 사용.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare.chapters",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        upload_longform [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.youtubeShare",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">3. 올리기 (롱폼)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">KIND=longform일 때 일부 공개로 전송.<BR/>같은 SHA 기록이 있으면 기존 링크 사용.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare.upload_longform",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        upload_shorts [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.youtubeShare",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">4. 올리기 (쇼츠)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">KIND=shorts일 때 일부 공개 일반 영상으<BR/>로 전송. 3분 이하 세로·정사각형 통합본<BR/>은 보류.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare.upload_shorts",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        verify [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.youtubeShare",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">5. 기록 확인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 결과의 영상 ID·주소·지문을<BR/>upload/youtube.json과 대조.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.youtubeShare.verify",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    join [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">롱폼 통합 (join)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR></TABLE>>,
        likec4_id="flows.join",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    join -> auth [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">롱폼 통합본 공유 선택</FONT></TD></TR></TABLE>>,
        likec4_id=bexsyu,
        minlen=1,
        style=dotted,
        weight=2];
    joinshorts [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">쇼츠 통합 (join-shorts)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join --format short</FONT></TD></TR></TABLE>>,
        likec4_id="flows.joinShorts",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    joinshorts -> auth [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">쇼츠 통합본 공유 선택</FONT></TD></TR></TABLE>>,
        likec4_id=jxkhxj,
        minlen=1,
        style=dotted,
        weight=2];
    auth -> chapters [arrowhead=normal,
        likec4_id="1js1eg8",
        style=dashed,
        weight=3];
    owh [color="#2d5d39",
        fillcolor="#428a4f",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">하네스 owh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh ...</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집<BR/>하는 하네스. 렌더는 python -m owh.render<BR/>에서 시작</FONT></TD></TR></TABLE>>,
        likec4_id=owh,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    auth -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">채널 확인과 토큰 갱신</FONT></TD></TR></TABLE>>,
        likec4_id="1toegm3",
        style=dashed];
    chapters -> upload_longform [arrowhead=normal,
        likec4_id=blajs0,
        style=dashed,
        weight=3];
    chapters -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통합본으로 챕터 미리보기</FONT></TD></TR></TABLE>>,
        likec4_id="1rj2fsp",
        style=dashed];
    upload_longform -> upload_shorts [arrowhead=normal,
        likec4_id="16es4vr",
        style=dashed,
        weight=3];
    upload_longform -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="134" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">롱폼 선택 시 업로드</FONT></TD></TR></TABLE>>,
        likec4_id="17njk6r",
        style=dashed];
    upload_shorts -> verify [arrowhead=normal,
        likec4_id="1bwlegw",
        minlen=1,
        style=dashed,
        weight=3];
    upload_shorts -> owh [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="134" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">쇼츠 선택 시 업로드</FONT></TD></TR></TABLE>>,
        likec4_id=ur84tq,
        style=dashed];
}
`;case`workerFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=workerFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_worker {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>AI 작업자 (기본 단계) (WORKER)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.worker",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        meta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 작업 정보</FONT>>,
            likec4_id="flows.worker.meta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        survey [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 조사</FONT>>,
            likec4_id="flows.worker.survey",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        design [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 설계 메모</FONT>>,
            likec4_id="flows.worker.design",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        implement [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 구현</FONT>>,
            likec4_id="flows.worker.implement",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        selftest [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 자기 모듈 테스트</FONT>>,
            likec4_id="flows.worker.selftest",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        verify [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">6. 확인</FONT>>,
            likec4_id="flows.worker.verify",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        report [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">7. 보고서 작성</FONT>>,
            likec4_id="flows.worker.report",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        report_check [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.worker",
            height=2.5,
            label=<<FONT POINT-SIZE="20">8. 보고서 확인</FONT>>,
            likec4_id="flows.worker.report_check",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    meta -> survey [arrowhead=normal,
        likec4_id="124tyy1",
        minlen=1,
        style=dashed];
    survey -> design [arrowhead=normal,
        likec4_id=ysyb5y,
        style=dashed];
    design -> implement [arrowhead=normal,
        likec4_id=cddwon,
        style=dashed];
    implement -> selftest [arrowhead=normal,
        likec4_id="19o6o7j",
        style=dashed];
    selftest -> verify [arrowhead=normal,
        likec4_id="4uqx1z",
        style=dashed];
    verify -> report [arrowhead=normal,
        likec4_id=c8bw5v,
        style=dashed];
    report -> report_check [arrowhead=normal,
        likec4_id="1809oz7",
        minlen=1,
        style=dashed];
}
`;case`utilityFlows`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=utilityFlows,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=LR,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_command {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>명령 하나 실행 (COMMAND)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.command",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        meta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 작업 정보</FONT>>,
            likec4_id="flows.command.meta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        run [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 명령 실행</FONT>>,
            likec4_id="flows.command.run",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    subgraph cluster_smoke {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업판 시험 (SMOKE)</B></FONT>>,
            likec4_depth=1,
            likec4_id="flows.smoke",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        meta_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 영상 정보</FONT>>,
            likec4_id="flows.smoke.meta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        ping [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. AI 호출 확인 (Haiku 1번)</FONT>>,
            likec4_id="flows.smoke.ping",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        check [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3. 멈춤 확인 (시<BR/>험이라 항상 멈춤)</FONT>>,
            likec4_id="flows.smoke.check",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        route [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">멈췄나?</FONT>>,
            likec4_id="flows.smoke.route",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        no_hold [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">안 멈춤, 계속</FONT>>,
            likec4_id="flows.smoke.no_hold",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        person [color="#0369a1",
            fillcolor="#0284c7",
            fixedsize=true,
            fontcolor="#f0f9ff",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 사람 확인 (시험)</FONT>>,
            likec4_id="flows.smoke.person",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        finish [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="flows.smoke",
            height=2.5,
            label=<<FONT POINT-SIZE="20">5. 완료</FONT>>,
            likec4_id="flows.smoke.finish",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    meta -> run [arrowhead=normal,
        likec4_id=honx4u,
        minlen=0,
        style=dashed];
    meta_1 -> ping [arrowhead=normal,
        likec4_id="1vi08p3",
        minlen=1,
        style=dashed];
    ping -> check [arrowhead=normal,
        likec4_id="1hn1zto",
        style=dashed];
    check -> route [arrowhead=normal,
        likec4_id="1ij2v4l",
        style=dashed];
    route -> no_hold [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="68" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통과 (ok)</FONT></TD></TR></TABLE>>,
        likec4_id="1at57oi",
        style=dashed];
    route -> person [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="81" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">멈춤 (hold)</FONT></TD></TR></TABLE>>,
        likec4_id="19k5wjq",
        style=dashed];
    no_hold -> finish [arrowhead=normal,
        likec4_id=dnpq20,
        style=dashed];
    person -> finish [arrowhead=normal,
        likec4_id="74vw6k",
        style=dashed];
}
`;case`crossCutting`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=crossCutting,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=1,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        produce [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">12. 편 제작 시작 (편<BR/>전부를 대기열에)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">AUTO_PRODUCE=1(기본)이면 제작을 한<BR/>번도 시작한 기록이 없는 편을 우선순위대<BR/>로 넣고 빈 자리만큼 시작. 0이면 건너뜀.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.analyze.produce",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        meta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 영상 정보</FONT>>,
            likec4_id="flows.draft.meta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        queue [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">동시 제작 대기열</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_start · owh.pipeline.board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를<BR/>관리. OWH_MAX_DRAFTS 코드 기본 3개,<BR/>macOS 설치 스크립트 기본 8개. 작업판은<BR/>30초마다 빈자리를 채움.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.queue",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        resume [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">멈춘 실행기 자동 재개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기<BR/>록에서 120초 유예 후 같은 단계 최대 3회<BR/>재개. 사람 대기·취소 제외.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.resume",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        eta [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편 제작 예상 시간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.eta</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로<BR/>남은 시간을 추정. 편 목록 전에는 영상 길<BR/>이와 이전 목록으로 편수를 추정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.eta",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        stepcards [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">단계 설명 카드</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">GET /api/step-doc · owh/pipeline/step_docs/</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작<BR/>업은 STEPS나 KIND로 정한 설명을 우선.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.stepCards",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        runner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 실행기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.runner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와<BR/>분기를 진행. 상태와 산출물을 작업 기록<BR/>에 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.runner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        failure [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">실패 분류와 단계 재시도</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pipeline.failure · failure_rules.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의<BR/>재시도 설정과 일시 실패 정책으로 다시<BR/>실행할지 결정.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.failure",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    board [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>,
        likec4_id=board,
        likec4_level=0,
        margin="0.278,0.306",
        width=4.445];
    board -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="232" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">30초마다 빈자리 확인 · 대기열 조작</FONT></TD></TR></TABLE>>,
        likec4_id="54cfxb",
        style=dashed,
        weight=3];
    board -> resume [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">주기적으로 실행기 유실 확인</FONT></TD></TR></TABLE>>,
        likec4_id=nzljqv,
        style=dashed];
    board -> eta [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">예상 시간 요청</FONT></TD></TR></TABLE>>,
        likec4_id="1qmczxa",
        style=dashed];
    board -> stepcards [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="136" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">흐름·단계 설명 표시</FONT></TD></TR></TABLE>>,
        likec4_id="1g9l9jv",
        minlen=1,
        style=dashed];
    board -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">작업 실행·재시도·재개 요청</FONT></TD></TR></TABLE>>,
        likec4_id=nop1um,
        style=dashed];
    produce -> queue [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="163" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTO_PRODUCE=1이면<BR/>새 편을 대기열에 등록</FONT></TD></TR></TABLE>>,
        likec4_id="1hx9u62",
        minlen=1,
        style=dashed];
    queue -> meta [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">빈 자리만큼 검토용 작업 시작</FONT></TD></TR></TABLE>>,
        likec4_id=a6bj98,
        minlen=1,
        style=dashed];
    resume -> runner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">대상 작업만 다시 실행</FONT></TD></TR></TABLE>>,
        likec4_id=ryctoj,
        style=dashed,
        weight=2];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    eta -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="228" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">이전 목록·성공·재제작 이력을 읽음</FONT></TD></TR></TABLE>>,
        likec4_id="11mvvcq",
        style=dashed];
    runner -> failure [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="194" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">단계 실패 분류와 재시도 판단</FONT></TD></TR></TABLE>>,
        likec4_id="1tupn96",
        minlen=1,
        style=dashed,
        weight=2];
    runner -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="165" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">이벤트·상태·산출물 기록</FONT></TD></TR></TABLE>>,
        likec4_id=cezm62,
        style=dashed];
}
`;case`profileFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=profileFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1c3021",
            fillcolor="#29472f",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=2,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        subgraph cluster_analyze {
            graph [color="#1e3524",
                fillcolor="#2c4e32",
                label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>풀영상 분석 (ANALYZE)</B></FONT>>,
                likec4_depth=1,
                likec4_id="flows.analyze",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            layout [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<FONT POINT-SIZE="20">1. 화면 배치 확인 (없<BR/>으면 여기서 멈춤)</FONT>>,
                likec4_id="flows.analyze.layout",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            preflight [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">2. 사전 점검: 길이·코<BR/>덱·디스크 (통과/실패)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">콘텐츠 프로필·방송 설명, 코덱·길이·여유<BR/>공간을 확인.</FONT></TD></TR></TABLE>>,
                likec4_id="flows.analyze.preflight",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
        }
        register [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">4. 작업 공간 등록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 공간과 원본을 묶고 프로필과 방송<BR/>설명을 workspace.json에 기록.</FONT></TD></TR></TABLE>>,
            likec4_id="flows.intake.register",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        render [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">4. 영상 만들기 (검<BR/>사 통과 후 검토용)</FONT>>,
            likec4_id="flows.draft.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        author [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 편집안 쓰기 (AI)</FONT>>,
            likec4_id="flows.draft.author",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        plan_fix [color="#7E451D",
            fillcolor="#A35829",
            fixedsize=true,
            fontcolor="#FFE0C2",
            height=2.5,
            label=<<FONT POINT-SIZE="20">3-1. HOLD 고치기 (AI)</FONT>>,
            likec4_id="flows.draft.plan_fix",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        profiles [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">콘텐츠 프로필과 화면 배치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.profiles · owh.workspace · owh.signals</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">overwatch(게임), mixed(섞임), talk(저<BR/>챗). 분석은 프로필과 방송 설명을 요구하<BR/>며 프로필마다 화면 배치의 필수 영역을<BR/>확인.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.profiles",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        render_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>,
            likec4_id="owh.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        analysis [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 분석 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.analyze ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라<BR/>인·방송 층·구간 후보·편 목록에 사용할 지<BR/>시문을 만듦.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.analysis",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        templates [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">프로필별 제작 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.author_templates</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카<BR/>드와 세로 배치 안내를 조합.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.templates",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        focus [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">세로 쇼츠 한 칸 초점</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,<BR/>지정 구간의 캔버스·채팅·아바타 등 눈여<BR/>겨볼 대상 하나를 가운데 칸에 표시.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.focus",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        reframe [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">오버워치 쇼츠 세로 창</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.reframe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷<BR/>마다 frame(cx 또는 path)을 더해 세로 편<BR/>집안으로 바꿈. 한 창에 안 들어가는 대상<BR/>은 unfit 으로 보고함. 원본 편집안은 안 고<BR/>침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.reframe",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    register -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="182" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">원본 등록·프로필·방송 설명</FONT></TD></TR></TABLE>>,
        likec4_id=fmuneo,
        minlen=1,
        style=dashed,
        weight=2];
    register -> profiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">등록할 프로필 확인</FONT></TD></TR></TABLE>>,
        likec4_id=qohn94,
        style=dashed];
    render -> render_1 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="205" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">검사 통과 후 검토용(draft) 렌더</FONT></TD></TR></TABLE>>,
        likec4_id="7ntg0g",
        minlen=1,
        style=dashed];
    layout -> preflight [arrowhead=normal,
        likec4_id="1ngr6cv",
        minlen=0,
        style=dashed,
        weight=4];
    layout -> profiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 필수 영역 확인</FONT></TD></TR></TABLE>>,
        likec4_id=s3velv,
        style=dashed];
    preflight -> profiles [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="162" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필과 방송 설명 확인</FONT></TD></TR></TABLE>>,
        likec4_id="1cirph2",
        style=dashed];
    profiles -> analysis [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 분석 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="1njgm8w",
        minlen=1,
        style=dashed,
        weight=4];
    profiles -> templates [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 제작 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=d9cshd,
        style=dashed,
        weight=4];
    render_1 -> focus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mixed·talk 세로 쇼츠의<BR/>초점 구간과 화면 구성</FONT></TD></TR></TABLE>>,
        likec4_id=bag1u4,
        minlen=1,
        style=dashed,
        weight=4];
    templates -> author [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">편집안 작성 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=pgarom,
        style=dashed];
    templates -> plan_fix [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프로필별 수정 지시문</FONT></TD></TR></TABLE>>,
        likec4_id="10chhns",
        minlen=1,
        style=dashed];
    author -> reframe [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">오버워치의 기존 가로 편집안<BR/>을 세로 창 방식으로 바꿀 때</FONT></TD></TR></TABLE>>,
        likec4_id="2t6ujz",
        minlen=1,
        style=dotted];
}
`;case`mediaSupport`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=mediaSupport,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1c3021",
            fillcolor="#29472f",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=2,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        subgraph cluster_draft {
            graph [color="#1e3524",
                fillcolor="#2c4e32",
                label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>검토용 편 제작 (DRAFT)</B></FONT>>,
                likec4_depth=1,
                likec4_id="flows.draft",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            author [color="#7E451D",
                fillcolor="#A35829",
                fixedsize=true,
                fontcolor="#FFE0C2",
                group="flows.draft",
                height=2.5,
                label=<<FONT POINT-SIZE="20">2. 편집안 쓰기 (AI)</FONT>>,
                likec4_id="flows.draft.author",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            plan_fix [color="#7E451D",
                fillcolor="#A35829",
                fixedsize=true,
                fontcolor="#FFE0C2",
                height=2.5,
                label=<<FONT POINT-SIZE="20">3-1. HOLD 고치기 (AI)</FONT>>,
                likec4_id="flows.draft.plan_fix",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            render [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.draft",
                height=2.5,
                label=<<FONT POINT-SIZE="20">4. 영상 만들기 (검<BR/>사 통과 후 검토용)</FONT>>,
                likec4_id="flows.draft.render",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            listen [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.draft",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">3. 마무리·컷 경계 듣기 (명령,<BR/>청음 한도면 기다렸다 이어 감)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">UNHEARD 설정에 따라 한도를 기다리거<BR/>나 미청음 경계를 기록. 마무리 종료 2는<BR/>편집안 HOLD.</FONT></TD></TR></TABLE>>,
                likec4_id="flows.draft.listen",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            sheet [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                group="flows.draft",
                height=2.5,
                label=<<FONT POINT-SIZE="20">5. 장면 시트 (효과·<BR/>태그·확대마다 1장)</FONT>>,
                likec4_id="flows.draft.sheet",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
        }
        join [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 범퍼 넣어 한 통<BR/>으로 잇기 (명령)</FONT>>,
            likec4_id="flows.join.join",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        join_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">2. 범퍼 넣어 한 통<BR/>으로 잇기 (명령)</FONT>>,
            likec4_id="flows.joinShorts.join",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        finish [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">마무리·청음</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.plan_finish</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해<BR/>시 핀 → 검사. 종료 코드 0 통과, 2<BR/>HOLD(편집안을 고쳐 다시), 3 청음 한도·<BR/>연결, 4 청음 주간 예약선, 1 그 밖의 실패</FONT></TD></TR></TABLE>>,
            likec4_id="owh.finish",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        contact [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">장면 시트</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.contact_sheet</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일<BR/>최대 60). 효과·태그·확대마다 1장</FONT></TD></TR></TABLE>>,
            likec4_id="owh.contact",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        joiner [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">범퍼 넣어 잇기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_join</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목<BR/>범퍼를 붙임. 기본은 스트림 복사,<BR/>REENCODE=1이면 전체 인코딩. 쇼츠 통<BR/>합은 세로 편을 모음.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.joiner",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        render_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>,
            likec4_id="owh.render",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        fix [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">HOLD 고치기 지시문</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.episode_fix</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목<BR/>록으로 고치기 AI 지시문을 만듦. 재검사<BR/>가 또 걸리면 같은 실행에서 최대 3회까지<BR/>다시 고침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.fix",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        reframe [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">오버워치 쇼츠 세로 창</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.reframe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷<BR/>마다 frame(cx 또는 path)을 더해 세로 편<BR/>집안으로 바꿈. 한 창에 안 들어가는 대상<BR/>은 unfit 으로 보고함. 원본 편집안은 안 고<BR/>침</FONT></TD></TR></TABLE>>,
            likec4_id="owh.reframe",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        listenswitch [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">청음 스위치</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미<BR/>청음으로 적은 검토용 영상을 만듦. on 이<BR/>면 한도가 막힐 때<BR/>agy.unheard(allow·wait)를 따름. 공개용<BR/>렌더는 어느 쪽이든 사람 청음 필요</FONT></TD></TR></TABLE>>,
            likec4_id="owh.listenSwitch",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        ff [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ffmpeg 통로</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.ff</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스<BR/>레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.<BR/>OWH_POOL=off 면 풀 없이 실행</FONT></TD></TR></TABLE>>,
            likec4_id="owh.ff",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        focus [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">세로 쇼츠 한 칸 초점</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,<BR/>지정 구간의 캔버스·채팅·아바타 등 눈여<BR/>겨볼 대상 하나를 가운데 칸에 표시.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.focus",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        pools [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            group=owh,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">자원 풀</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.pool · owh/pools.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu<BR/>12(ffmpeg 스레드 수만큼 칸), agy 16(청<BR/>음 호출, 주간 예약선 0.1). 칸은 flock 파일<BR/>이라 프로세스가 죽으면 풀림</FONT></TD></TR></TABLE>>,
            likec4_id="owh.pools",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    author -> listen [arrowhead=normal,
        likec4_id=hpjc1i,
        style=dashed,
        weight=4];
    author -> reframe [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="190" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">오버워치의 기존 가로 편집안<BR/>을 세로 창 방식으로 바꿀 때</FONT></TD></TR></TABLE>>,
        likec4_id="2t6ujz",
        minlen=1,
        style=dotted];
    claude [color="#7E451D",
        fillcolor="#A35829",
        fixedsize=true,
        fontcolor="#FFE0C2",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>,
        likec4_id=claude,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    author -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="215" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">AUTHOR_MODEL 로 편집안 작성</FONT></TD></TR></TABLE>>,
        likec4_id=w07hz5,
        style=dashed,
        weight=2];
    plan_fix -> fix [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="100" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">고치기 지시문</FONT></TD></TR></TABLE>>,
        likec4_id=ddcf0,
        minlen=1,
        style=dashed];
    render -> sheet [arrowhead=normal,
        likec4_id="1sxqfzj",
        style=dashed,
        weight=4];
    render -> render_1 [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="205" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">검사 통과 후 검토용(draft) 렌더</FONT></TD></TR></TABLE>>,
        likec4_id="7ntg0g",
        style=dashed];
    join -> joiner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼 넣어 잇기</FONT></TD></TR></TABLE>>,
        likec4_id="1sbmb5s",
        minlen=1,
        style=dashed];
    join_1 -> joiner [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">--format short, 세로만</FONT></TD></TR></TABLE>>,
        likec4_id=zlebj5,
        minlen=1,
        style=dashed];
    listen -> finish [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="213" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">plan_finish --listen --wait-quota</FONT></TD></TR></TABLE>>,
        likec4_id=v4n6bu,
        style=dashed];
    sheet -> contact [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="72" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">장면 시트</FONT></TD></TR></TABLE>>,
        likec4_id="1ox4ibj",
        style=dashed];
    finish -> listenswitch [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="175" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">off 면 청음 건너뜀(미청음)</FONT></TD></TR></TABLE>>,
        likec4_id="1if5oci",
        style=dashed,
        weight=4];
    finish -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="103" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">청음 호출 한도</FONT></TD></TR></TABLE>>,
        likec4_id="1stdqly",
        style=dashed,
        weight=4];
    contact -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="86" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">프레임 추출</FONT></TD></TR></TABLE>>,
        likec4_id=ym4okq,
        style=dashed,
        weight=4];
    joiner -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="145" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">범퍼와 통합본을 처리</FONT></TD></TR></TABLE>>,
        likec4_id="1yv5gov",
        style=dashed,
        weight=4];
    render_1 -> ff [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="88" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">ffmpeg 렌더</FONT></TD></TR></TABLE>>,
        likec4_id="111j9ls",
        style=dashed,
        weight=4];
    render_1 -> focus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="156" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">mixed·talk 세로 쇼츠의<BR/>초점 구간과 화면 구성</FONT></TD></TR></TABLE>>,
        likec4_id=bag1u4,
        minlen=1,
        style=dashed,
        weight=4];
    fix -> claude [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="151" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">FIX_MODEL 로 고치기</FONT></TD></TR></TABLE>>,
        likec4_id="16q30nt",
        style=dashed,
        weight=3];
    agy [color="#4f46e5",
        fillcolor="#6366f1",
        fixedsize=true,
        fontcolor="#eef2ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">agy (청음 전용)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">~/.local/bin/agy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역<BR/>할). 12초 이내 WAV 조각. 작업본·비공개<BR/>등급에서만 사람 청음을 임시로 대신함</FONT></TD></TR></TABLE>>,
        likec4_id=agy,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    listenswitch -> agy [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="212" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">on 일 때만 청음 요청 (agy 풀 16)</FONT></TD></TR></TABLE>>,
        likec4_id=p3r2k0,
        minlen=1,
        style=dashed];
    ff -> pools [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="192" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">cpu 풀 칸을 스레드 수만큼 쥠</FONT></TD></TR></TABLE>>,
        likec4_id=qo4sg5,
        style=dashed];
}
`;case`googleFlow`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=googleFlow,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_flows {
        graph [color="#1c3021",
            fillcolor="#29472f",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>작업 흐름</B></FONT>>,
            likec4_depth=2,
            likec4_id=flows,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        subgraph cluster_youtubeshare {
            graph [color="#1e3524",
                fillcolor="#2c4e32",
                label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>유튜브 공유 (YOUTUBE-SHARE)</B></FONT>>,
                likec4_depth=1,
                likec4_id="flows.youtubeShare",
                likec4_level=1,
                margin=40,
                style=filled
            ];
            auth [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">1. 인증 확인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">채널 조회와 업로드 권한 확인. 전용 키체<BR/>인 인증 우선, 없으면 공용 토큰으로 갱신<BR/>시도.</FONT></TD></TR></TABLE>>,
                likec4_id="flows.youtubeShare.auth",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
            chapters [color="#2d5d39",
                fillcolor="#428a4f",
                fixedsize=true,
                fontcolor="#f8fafc",
                height=2.5,
                label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">2. 챕터 만들기</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">선택한 통합 MP4와 join.json으로 설명란<BR/>을 준비. 0:00부터 최소 10초인 구간이 3<BR/>개 이상일 때 챕터를 사용.</FONT></TD></TR></TABLE>>,
                likec4_id="flows.youtubeShare.chapters",
                likec4_level=2,
                margin="0.5,0.223",
                width=4.584];
        }
        access [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 드라이브 접속 확인 (명<BR/>령: 인증·남은 용량. 인증이<BR/>없으면 "잠김"으로 멈춤)</FONT>>,
            likec4_id="flows.driveBackup.access",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        access_1 [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<FONT POINT-SIZE="20">1. 드라이브 접속 확인 (명<BR/>령: 인증·남은 용량. 인증이<BR/>없으면 "잠김"으로 멈춤)</FONT>>,
            likec4_id="flows.driveRestore.access",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    subgraph cluster_owh {
        graph [color="#1e3524",
            fillcolor="#2c4e32",
            label=<<FONT POINT-SIZE="11" COLOR="#c2f0c2b3"><B>하네스 OWH</B></FONT>>,
            likec4_depth=1,
            likec4_id=owh,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        googleauth [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 승인과 갱신 토큰</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.google_token · macOS 로그인 키체인</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브<BR/>키체인의 공용 토큰으로 갱신 시도. 공용<BR/>도구는 기존 OAuth 클라이언트로 Drive·<BR/>유튜브 권한을 요청해 rclone 형식 파일을<BR/>씀.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.googleAuth",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        drive [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">드라이브 백업과 복원</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.drive_backup · rclone</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전<BR/>송. 목록과 파일을 대조하고 백업·복원 기<BR/>록을 남김.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.drive",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
        youtubeshare [color="#2d5d39",
            fillcolor="#428a4f",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브 일부 공개</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.youtube_share</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하<BR/>고 일부 공개로 업로드. 동일 SHA는 기존<BR/>링크를 씀. upload/youtube.json에 기록.</FONT></TD></TR></TABLE>>,
            likec4_id="owh.youtubeShare",
            likec4_level=1,
            margin="0.5,0.223",
            width=4.584];
    }
    operator [color="#0369a1",
        fillcolor="#0284c7",
        fixedsize=true,
        fontcolor="#f0f9ff",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>,
        likec4_id=operator,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    operator -> googleauth [arrowhead=vee,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="42" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">필요한 계정과 채널<BR/>을 골라 구글 승인</FONT></TD></TR></TABLE>>,
        likec4_id="1m2qmyd",
        minlen=1,
        style=dotted,
        weight=3];
    joined [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">통합 MP4와 잇기 기록</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계<BR/>산에 사용.</FONT></TD></TR></TABLE>>,
        likec4_id=joined,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    joined -> youtubeshare [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="153" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">MP4·편 시작 시각 제공</FONT></TD></TR></TABLE>>,
        likec4_id="1npg6bj",
        minlen=1,
        style=dashed,
        weight=3];
    access -> googleauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">드라이브 접속 인증</FONT></TD></TR></TABLE>>,
        likec4_id="112otn6",
        minlen=1,
        style=dashed];
    access_1 -> googleauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="131" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">드라이브 접속 인증</FONT></TD></TR></TABLE>>,
        likec4_id=jo4ph0,
        minlen=1,
        style=dashed];
    auth -> chapters [arrowhead=normal,
        likec4_id="1js1eg8",
        minlen=0,
        style=dashed,
        weight=4];
    auth -> googleauth [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="148" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">채널 확인과 토큰 갱신</FONT></TD></TR></TABLE>>,
        likec4_id=xuly1g,
        style=dashed];
    chapters -> youtubeshare [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="173" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">통합본으로 챕터 미리보기</FONT></TD></TR></TABLE>>,
        likec4_id=g0m90f,
        style=dashed];
    googledrive [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">구글 드라이브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">작업 공간 백업 파일·묶음·목록</FONT></TD></TR></TABLE>>,
        likec4_id=googleDrive,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    drive -> googledrive [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="164" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원용 읽기와 쓰기</FONT></TD></TR></TABLE>>,
        likec4_id=rubtbx,
        minlen=1,
        style=dashed];
    workdir [color="#475569",
        fillcolor="#64748b",
        fixedsize=true,
        fontcolor="#f8fafc",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">영상 작업 공간</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작<BR/>업 기록과 편별 결과</FONT></TD></TR></TABLE>>,
        likec4_id=workDir,
        likec4_level=0,
        margin="0.223,0",
        penwidth=2,
        shape=cylinder,
        width=4.445];
    drive -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="181" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">백업·복원 기록과 복원 파일</FONT></TD></TR></TABLE>>,
        likec4_id="1aj5yzq",
        style=dashed];
    youtube [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">유튜브</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</FONT></TD></TR></TABLE>>,
        likec4_id=youtube,
        likec4_level=0,
        margin="0.5,0.223",
        width=4.584];
    youtubeshare -> youtube [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="208" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">선택한 통합본 일부 공개 업로드</FONT></TD></TR></TABLE>>,
        likec4_id=dv8gex,
        minlen=1,
        style=dashed,
        weight=3];
    youtubeshare -> workdir [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="142" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">upload/youtube.json</FONT></TD></TR></TABLE>>,
        likec4_id="1feh6ua",
        style=dashed,
        weight=3];
}
`;case`scanFlow`:return`digraph {
  likec4_viewId = "scanFlow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "operator" [
    likec4_id = "operator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "legacyintake" [
    likec4_id = "owh.legacyIntake";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">옛 풀스캔 원본 입수</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.intake_url · vod_preflight · source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">공개 VOD인지, 길이·SHA가 맞는지 확인<BR/>하고 edition.json 으로 등록</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "report" [
    likec4_id = "owh.report";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">타임라인·원장·감사</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.full_match_report · game_flow_review ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인<BR/>과 ★ 사유 점검, 원장·누락 감사</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "legacyfiles" [
    likec4_id = "legacyFiles";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">옛 수동 인계 자료</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">edition.json · complete.json · merge.json ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,<BR/>타임라인</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "scan" [
    likec4_id = "owh.scan";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">전편 훑기·독립 재탐색</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.full_visual_run · independent_recall</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">120초 창 색인, 1시간 안팎 구간 배정, 봉<BR/>인, 병합</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "editor" [
    likec4_id = "editor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">로컬 검토자·청취자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">원본을 판독하고 편집점·컷 경계를 정하며,<BR/>검토용 영상과 통합본을 봄</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "policy" [
    likec4_id = "owh.policy";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">모델 선택·호출</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.model_policy · provider_run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호<BR/>출해 영수증을 stdout 으로 냄</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "claude" [
    likec4_id = "claude";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Claude (기본)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#f9b27c">hermes chat --oneshot -m</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,<BR/>visual·standard=Sonnet, complex=Opus.<BR/>오디오 입력은 없음</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#A35829";
    fontcolor = "#FFE0C2";
    color = "#7E451D";
  ];
  "operator" -> "legacyintake" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">공개 VOD 주소 또는 받은 파일을 넘김</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "legacyintake" -> "legacyfiles" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">당시 입수 기록 edition.json</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "operator" -> "scan" [
    likec4_id = "step-03";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">전편 훑기 실행. 내려받은 파일을 넘기는 연결은 사람 손</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "legacyfiles" -> "scan" [
    likec4_id = "step-04";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">전편 시각 색인 complete.json (120초 창)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "scan" -> "editor" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">구간별 판독 과제 assignment-i.json. 니루·새지 폴더는<BR/>사람만 판독</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scan" -> "policy" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">승인된 폴더에서만 모델 판독 요청</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "policy" -> "claude" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">complex 역할로 한 번 호출</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "scan" -> "editor" [
    likec4_id = "step-08";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">구간 반환 local-return-i.json. 규칙을 어기면 그 구간은<BR/>봉인 안 됨(HOLD)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "legacyfiles" -> "scan" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">구간 봉인 shard-i.json 과 병합 merge.json. 일부만<BR/>끝나면 잠정(preliminary)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "legacyfiles" -> "editor" [
    likec4_id = "step-10";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">사건 판정 adjudication.json</FONT></TD></TR></TABLE>>;
    arrowtail = "vee";
    dir = "back";
  ];
  "legacyfiles" -> "editor" [
    likec4_id = "step-11";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">경기·승패·저챗 구간 나누기 review-input.json</FONT></TD></TR></TABLE>>;
    arrowtail = "vee";
    dir = "back";
  ];
  "report" -> "legacyfiles" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">타임라인 조립 timeline.md/json, status.json.<BR/>판독 대기 시 초안</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "report" -> "legacyfiles" [
    likec4_id = "step-13";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">경기 원장·누락 감사 판정</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "operator" -> "editor" [
    likec4_id = "step-14";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>13</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">후보 목록은 산출물 4개를 사람이 대조. 합치는 코드 없음</FONT></TD></TR></TABLE>>;
    arrowtail = "vee";
    dir = "back";
  ];
}`;case`selectFlow`:return`digraph {
  likec4_viewId = "selectFlow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "editor" [
    likec4_id = "editor";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">로컬 검토자·청취자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">원본을 판독하고 편집점·컷 경계를 정하며,<BR/>검토용 영상과 통합본을 봄</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "report" [
    likec4_id = "owh.report";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">타임라인·원장·감사</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.full_match_report · game_flow_review ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인<BR/>과 ★ 사유 점검, 원장·누락 감사</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "legacyfiles" [
    likec4_id = "legacyFiles";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">옛 수동 인계 자료</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">edition.json · complete.json · merge.json ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,<BR/>타임라인</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "gate" [
    likec4_id = "owh.gate";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집안 검사·잠금</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.creator_packet · semantic_cut ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,<BR/>admission_sha256 발급(PLAN 잠금)</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "indep" [
    likec4_id = "indep";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">독립 작성·검수자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">제작자와 다른 사람. 원본 인벤토리를 쓰고,<BR/>완성 MP4를 정상속도로 보고 영수증을 씀</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "jobfiles" [
    likec4_id = "jobFiles";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집 입력</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성<BR/>모델이 만든 편집안</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "author" [
    likec4_id = "owh.author";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">후보 → 경계 확정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.source_author · story_assembly ·</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를<BR/>줌. 이음새 결정 대조</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "policy" [
    likec4_id = "owh.policy";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">모델 선택·호출</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.model_policy · provider_run</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호<BR/>출해 영수증을 stdout 으로 냄</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "agy" [
    likec4_id = "agy";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">agy (청음 전용)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c7d2fe">~/.local/bin/agy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역<BR/>할). 12초 이내 WAV 조각. 작업본·비공개<BR/>등급에서만 사람 청음을 임시로 대신함</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#6366f1";
    fontcolor = "#eef2ff";
    color = "#4f46e5";
  ];
  "render" [
    likec4_id = "owh.render";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "editor" -> "legacyfiles" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">★ 편집점 표시와 선정 사유(기대/변화/단서)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "report" -> "legacyfiles" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">★ 사유 점검. 설명이 비면 HOLD(판독 대기)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editor" -> "jobfiles" [
    likec4_id = "step-03";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">★ 를 후보 JOB.json 으로 손으로 옮김. 변환 코드 없음</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "editor" -> "jobfiles" [
    likec4_id = "step-04";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">정상속도 청취 기록(listening). 청취 발췌·인계는 수동 절차</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "author" -> "policy" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">작업본·비공개에서만 agy 청음 요청</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "policy" -> "agy" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">12초 이내 WAV 를 듣고 끊김·자연스러움 답</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "jobfiles" -> "author" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">청취가 확인된 경계만 확정. 나머지는 undecided</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "editor" -> "jobfiles" [
    likec4_id = "step-08";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">이웃 컷 이음새 청취 결정 audio_joins</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "gate" -> "jobfiles" [
    likec4_id = "step-09";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>8</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">작업 지시서 brief 지문 발급</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "indep" -> "jobfiles" [
    likec4_id = "step-10";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>9</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">독립 원본 인벤토리 INVENTORY.json</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "editor" -> "jobfiles" [
    likec4_id = "step-11";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>10</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">PLAN.json 작성(사람 또는 standard 모델). 작성 코드는<BR/>없음</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "gate" -> "jobfiles" [
    likec4_id = "step-12";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>11</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">형식·길이·경계·핀 검사. 하나라도 어긋나면 HOLD(렌더로 못 넘어감)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "gate" -> "render" [
    likec4_id = "step-13";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>12</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">통과하면 admission_sha256 으로 PLAN 잠금</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
}`;case`produceFlow`:return`digraph {
  likec4_viewId = "produceFlow";
  bgcolor = "transparent";
  layout = "dot";
  compound = true;
  rankdir = "LR";
  splines = "spline";
  outputorder = "nodesfirst";
  nodesep = 1.528;
  ranksep = 1.667;
  pad = 0.209;
  fontname = "Arial";
  ordering = "in";
  graph [
    fontsize = 20;
    labeljust = "l";
    labelloc = "t";
  ];
  edge [
    arrowsize = 0.75;
    fontname = "Arial";
    fontsize = 14;
    penwidth = 2;
    color = "#8D8D8D";
    fontcolor = "#C9C9C9";
    style = "dashed";
  ];
  node [
    fontname = "Arial";
    shape = "rect";
    fillcolor = "#3b82f6";
    fontcolor = "#eff6ff";
    color = "#2563eb";
    style = "filled";
    penwidth = 0;
  ];
  "operator" [
    likec4_id = "operator";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">운영자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">방송 원본·콘텐츠 프로필·방송 설명을 준비<BR/>하고 작업판에서 작업과 공유를 선택</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "render" [
    likec4_id = "owh.render";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 입구</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">python -m owh.render · render_ffmpeg</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌<BR/>드박스 렌더, 출력 검사, render-<BR/>receipt.json</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "jobfiles" [
    likec4_id = "jobFiles";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">편집 입력</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성<BR/>모델이 만든 편집안</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "indep" [
    likec4_id = "indep";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">독립 작성·검수자</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#B6ECF7">제작자와 다른 사람. 원본 인벤토리를 쓰고,<BR/>완성 MP4를 정상속도로 보고 영수증을 씀</FONT></TD></TR></TABLE>>;
    margin = "0.223,0.223";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#0284c7";
    fontcolor = "#f0f9ff";
    color = "#0369a1";
  ];
  "renderout" [
    likec4_id = "renderOut";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">렌더 출력 폴더</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">render.mp4 · render-receipt.json</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영<BR/>수증이 MP4 SHA 에 묶임</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "board" [
    likec4_id = "board";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">작업 화면 (owh.pipeline)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사<BR/>유, 제작 예상 시간, 단계 설명을 표시</FONT></TD></TR></TABLE>>;
    margin = "0.278,0.306";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
  ];
  "govern" [
    likec4_id = "owh.govern";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">납품 직전 최종 판정</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#c2f0c2">owh.publish_review.governed</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부<BR/>pass, 영수증 SHA 일치 확인. 호출은<BR/>AGENTS.md 규약</FONT></TD></TR></TABLE>>;
    margin = "0.5,0.223";
    width = 4.584;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#428a4f";
    fontcolor = "#f8fafc";
    color = "#2d5d39";
  ];
  "deliverydir" [
    likec4_id = "deliveryDir";
    likec4_level = 0;
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">지정 납품 폴더</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">이 폴더로 옮기고 완료표를 남기는 코드는<BR/>확인되지 않음. 사람 또는 외부 스크립트</FONT></TD></TR></TABLE>>;
    margin = "0.223,0";
    width = 4.445;
    height = 2.5;
    fixedsize = true;
    fillcolor = "#64748b";
    fontcolor = "#f8fafc";
    color = "#475569";
    penwidth = 2;
    shape = "cylinder";
  ];
  "operator" -> "render" [
    likec4_id = "step-01";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>0</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">python -m owh.render PLAN.json OUT_DIR.<BR/>등급(release·draft·private) 선택</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "render" -> "jobfiles" [
    likec4_id = "step-02";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>1</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">편집안·인벤토리 재검사, 자막 선노출·이음새·어댑터 점검. 하나라도<BR/>실패하면 폴더를 안 만듦</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "render" -> "renderout" [
    likec4_id = "step-03";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>2</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">샌드박스 렌더, 출력 검사, render.mp4 와<BR/>render-receipt.json</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "render" -> "board" [
    likec4_id = "step-04";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>3</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">작업(produce) 밖에서 돌린 결과를 작업 화면에 보내는 연결은 없음</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
  "indep" -> "renderout" [
    likec4_id = "step-05";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>4</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">완성 MP4 를 정상속도로 시청. draft·private 등급은 납품<BR/>불가(HOLD)</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "indep" -> "govern" [
    likec4_id = "step-06";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>5</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">독립 검수 영수증 RECEIPT.json 넘김</FONT></TD></TR></TABLE>>;
    arrowhead = "normal";
  ];
  "renderout" -> "govern" [
    likec4_id = "step-07";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>6</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">지시서·검수자·규칙·영수증 SHA 확인. 아니면 HOLD(납품 보류)</FONT></TD></TR></TABLE>>;
    arrowtail = "normal";
    dir = "back";
  ];
  "operator" -> "deliverydir" [
    likec4_id = "step-08";
    style = "dotted";
    label = <<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="3"><TR><TD><TABLE BORDER="0" CELLPADDING="6" BGCOLOR="#18191BA0"><TR><TD WIDTH="20" HEIGHT="20"><FONT POINT-SIZE="14"><B>7</B></FONT></TD></TR></TABLE></TD><TD BGCOLOR="#18191BA0" CELLPADDING="3"><FONT POINT-SIZE="14">납품 폴더 이동·완료표. 코드 없음, 사람 또는 외부 스크립트</FONT></TD></TR></TABLE>>;
    arrowhead = "vee";
  ];
}`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4274pt" height="1527pt"
 viewBox="0.00 0.00 4274.00 1527.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1512.05)">
<!-- operator -->
<g id="node1" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1892.04,-1497 1572,-1497 1572,-1317 1892.04,-1317 1892.04,-1497"/>
<text xml:space="preserve" text-anchor="start" x="1707.02" y="-1419" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="1609.08" y="-1396" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="1629.92" y="-1378" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- board -->
<g id="node2" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1653.04,-1155 1333,-1155 1333,-975 1653.04,-975 1653.04,-1155"/>
<text xml:space="preserve" text-anchor="start" x="1391.87" y="-1086.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="1357.15" y="-1065.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="1365.91" y="-1044.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="1388.83" y="-1026.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- owh -->
<g id="node3" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2033.04,-830 1713,-830 1713,-650 2033.04,-650 2033.04,-830"/>
<text xml:space="preserve" text-anchor="start" x="1826.89" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="1823.17" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="1748.41" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="1741.72" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="1845.93" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- indep -->
<g id="node4" class="node">
<title>indep</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="750.04,-1497 430,-1497 430,-1317 750.04,-1317 750.04,-1497"/>
<text xml:space="preserve" text-anchor="start" x="523.34" y="-1419" font-family="Arial" font-size="20.00" fill="#f0f9ff">독립 작성·검수자</text>
<text xml:space="preserve" text-anchor="start" x="469.16" y="-1396" font-family="Arial" font-size="15.00" fill="#b6ecf7">제작자와 다른 사람. 원본 인벤토리를 쓰고,</text>
<text xml:space="preserve" text-anchor="start" x="470.41" y="-1378" font-family="Arial" font-size="15.00" fill="#b6ecf7">완성 MP4를 정상속도로 보고 영수증을 씀</text>
</g>
<!-- sourcevod -->
<g id="node5" class="node">
<title>sourcevod</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M320.04,-1480.64C320.04,-1489.67 248.32,-1497 160.02,-1497 71.72,-1497 0,-1489.67 0,-1480.64 0,-1480.64 0,-1333.36 0,-1333.36 0,-1324.33 71.72,-1317 160.02,-1317 248.32,-1317 320.04,-1324.33 320.04,-1333.36 320.04,-1333.36 320.04,-1480.64 320.04,-1480.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M320.04,-1480.64C320.04,-1471.61 248.32,-1464.27 160.02,-1464.27 71.72,-1464.27 0,-1471.61 0,-1480.64"/>
<text xml:space="preserve" text-anchor="start" x="118.9" y="-1419.8" font-family="Arial" font-size="20.00" fill="#f8fafc">원본 VOD</text>
<text xml:space="preserve" text-anchor="start" x="85.98" y="-1398.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">로컬 영상 파일 또는 방송 주소</text>
<text xml:space="preserve" text-anchor="start" x="97.51" y="-1377.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">방송 원본과 입수 정보</text>
</g>
<!-- flows -->
<g id="node6" class="node">
<title>flows</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="941.04,-505 621,-505 621,-325 941.04,-325 941.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="744.9" y="-407" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 흐름</text>
</g>
<!-- claude -->
<g id="node7" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3274.04,-180 2944,-180 2944,0 3274.04,0 3274.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="3051.22" y="-120.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="3034.6" y="-99.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="2990.86" y="-78.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="2971.86" y="-60.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="3054.84" y="-42.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- workdir -->
<g id="node8" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M809.04,-163.64C809.04,-172.67 737.32,-180 649.02,-180 560.72,-180 489,-172.67 489,-163.64 489,-163.64 489,-16.36 489,-16.36 489,-7.33 560.72,0 649.02,0 737.32,0 809.04,-7.33 809.04,-16.36 809.04,-16.36 809.04,-163.64 809.04,-163.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M809.04,-163.64C809.04,-154.61 737.32,-147.27 649.02,-147.27 560.72,-147.27 489,-154.61 489,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="593.45" y="-111.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="522.58" y="-90.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="526.08" y="-69.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="592.76" y="-51.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- editor -->
<g id="node9" class="node">
<title>editor</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="4244.04,-505 3924,-505 3924,-325 4244.04,-325 4244.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="4009.01" y="-427" font-family="Arial" font-size="20.00" fill="#f0f9ff">로컬 검토자·청취자</text>
<text xml:space="preserve" text-anchor="start" x="3963.16" y="-404" font-family="Arial" font-size="15.00" fill="#b6ecf7">원본을 판독하고 편집점·컷 경계를 정하며,</text>
<text xml:space="preserve" text-anchor="start" x="4009.01" y="-386" font-family="Arial" font-size="15.00" fill="#b6ecf7">검토용 영상과 통합본을 봄</text>
</g>
<!-- gpt -->
<g id="node10" class="node">
<title>gpt</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1381.04,-505 1051,-505 1051,-325 1381.04,-325 1381.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="1130.46" y="-436.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">GPT (명시 선택 시만)</text>
<text xml:space="preserve" text-anchor="start" x="1137.98" y="-415.8" font-family="Arial" font-size="13.00" fill="#f9b27c">codex exec (openai&#45;codex)</text>
<text xml:space="preserve" text-anchor="start" x="1099.33" y="-394.2" font-family="Arial" font-size="15.00" fill="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공</text>
<text xml:space="preserve" text-anchor="start" x="1203.52" y="-376.2" font-family="Arial" font-size="15.00" fill="#f9b27c">급자</text>
</g>
<!-- agy -->
<g id="node11" class="node">
<title>agy</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="1821.04,-505 1491,-505 1491,-325 1821.04,-325 1821.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="1594.34" y="-445.8" font-family="Arial" font-size="20.00" fill="#eef2ff">agy (청음 전용)</text>
<text xml:space="preserve" text-anchor="start" x="1612.48" y="-424.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">~/.local/bin/agy</text>
<text xml:space="preserve" text-anchor="start" x="1544.33" y="-403.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역</text>
<text xml:space="preserve" text-anchor="start" x="1534.33" y="-385.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">할). 12초 이내 WAV 조각. 작업본·비공개</text>
<text xml:space="preserve" text-anchor="start" x="1547.67" y="-367.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">등급에서만 사람 청음을 임시로 대신함</text>
</g>
<!-- renderout -->
<g id="node12" class="node">
<title>renderout</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2251.04,-488.64C2251.04,-497.67 2179.32,-505 2091.02,-505 2002.72,-505 1931,-497.67 1931,-488.64 1931,-488.64 1931,-341.36 1931,-341.36 1931,-332.33 2002.72,-325 2091.02,-325 2179.32,-325 2251.04,-332.33 2251.04,-341.36 2251.04,-341.36 2251.04,-488.64 2251.04,-488.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2251.04,-488.64C2251.04,-479.61 2179.32,-472.27 2091.02,-472.27 2002.72,-472.27 1931,-479.61 1931,-488.64"/>
<text xml:space="preserve" text-anchor="start" x="2035.45" y="-436.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 출력 폴더</text>
<text xml:space="preserve" text-anchor="start" x="1996.36" y="-415.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">render.mp4 · render&#45;receipt.json</text>
<text xml:space="preserve" text-anchor="start" x="1972.25" y="-394.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영</text>
<text xml:space="preserve" text-anchor="start" x="2014.34" y="-376.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">수증이 MP4 SHA 에 묶임</text>
</g>
<!-- joined -->
<g id="node13" class="node">
<title>joined</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2681.04,-488.64C2681.04,-497.67 2609.32,-505 2521.02,-505 2432.72,-505 2361,-497.67 2361,-488.64 2361,-488.64 2361,-341.36 2361,-341.36 2361,-332.33 2432.72,-325 2521.02,-325 2609.32,-325 2681.04,-332.33 2681.04,-341.36 2681.04,-341.36 2681.04,-488.64 2681.04,-488.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2681.04,-488.64C2681.04,-479.61 2609.32,-472.27 2521.02,-472.27 2432.72,-472.27 2361,-479.61 2361,-488.64"/>
<text xml:space="preserve" text-anchor="start" x="2433.78" y="-436.8" font-family="Arial" font-size="20.00" fill="#f8fafc">통합 MP4와 잇기 기록</text>
<text xml:space="preserve" text-anchor="start" x="2403.61" y="-415.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</text>
<text xml:space="preserve" text-anchor="start" x="2400.16" y="-394.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계</text>
<text xml:space="preserve" text-anchor="start" x="2491.85" y="-376.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">산에 사용.</text>
</g>
<!-- googledrive -->
<g id="node14" class="node">
<title>googledrive</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3121.04,-505 2791,-505 2791,-325 3121.04,-325 3121.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="2903.23" y="-418" font-family="Arial" font-size="20.00" fill="#eff6ff">구글 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="2866.42" y="-395" font-family="Arial" font-size="15.00" fill="#bfdbfe">작업 공간 백업 파일·묶음·목록</text>
</g>
<!-- youtube -->
<g id="node15" class="node">
<title>youtube</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3561.04,-505 3231,-505 3231,-325 3561.04,-325 3561.04,-505"/>
<text xml:space="preserve" text-anchor="start" x="3371.02" y="-418" font-family="Arial" font-size="20.00" fill="#eff6ff">유튜브</text>
<text xml:space="preserve" text-anchor="start" x="3291.83" y="-395" font-family="Arial" font-size="15.00" fill="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</text>
</g>
<!-- operator&#45;&gt;board -->
<g id="edge1" class="edge">
<title>operator&#45;&gt;board</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1669.54,-1317.11C1636.4,-1269.97 1595.62,-1211.95 1561.6,-1163.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1563.75,-1162.06 1557.29,-1157.43 1559.46,-1165.08 1563.75,-1162.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1626.83,-1215 1626.83,-1257 1750.83,-1257 1750.83,-1215 1626.83,-1215"/>
<text xml:space="preserve" text-anchor="start" x="1626.83" y="-1243" font-family="Arial" font-size="14.00" fill="#c9c9c9">진행·소요·토큰 확</text>
<text xml:space="preserve" text-anchor="start" x="1626.83" y="-1226.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">인, 사람 단계 완료</text>
</g>
<!-- operator&#45;&gt;owh -->
<g id="edge2" class="edge">
<title>operator&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1761.35,-1317.05C1767.31,-1297.39 1773.21,-1276.59 1778.02,-1257 1813.35,-1113.1 1842.14,-943.73 1858.43,-839.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1859.55,-832.19 1861.73,-840.12 1859.84,-833.56 1858.89,-839.67 1858.4,-839.6 1857.9,-839.52 1858.85,-833.41 1855.06,-839.08 1859.55,-832.19"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1835.48,-1052.5 1835.48,-1077.5 1868.48,-1077.5 1868.48,-1052.5 1835.48,-1052.5"/>
<text xml:space="preserve" text-anchor="start" x="1835.48" y="-1063.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- board&#45;&gt;owh -->
<g id="edge6" class="edge">
<title>board&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1597.61,-975.1C1648.18,-932.11 1708.95,-880.46 1760.52,-836.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1762.07,-838.76 1766.08,-831.9 1758.67,-834.76 1762.07,-838.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1694.41,-890 1694.41,-915 1727.41,-915 1727.41,-890 1694.41,-890"/>
<text xml:space="preserve" text-anchor="start" x="1694.41" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- board&#45;&gt;flows -->
<g id="edge5" class="edge">
<title>board&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1395.51,-975.26C1262.16,-853.89 1023.83,-636.98 886.46,-511.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="888.33,-510.11 881.01,-507.01 884.79,-514 888.33,-510.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1230.95,-727.5 1230.95,-752.5 1398.95,-752.5 1398.95,-727.5 1230.95,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="1230.95" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 진행·소요·토큰 보기</text>
</g>
<!-- owh&#45;&gt;flows -->
<g id="edge10" class="edge">
<title>owh&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1713.28,-717.24C1564.85,-694.42 1338.92,-653 1150.02,-590 1082.76,-567.57 1011.67,-536.07 950.04,-506.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="951.23,-503.69 943.34,-502.75 948.92,-508.4 951.23,-503.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1150.02,-565 1150.02,-590 1183.02,-590 1183.02,-565 1150.02,-565"/>
<text xml:space="preserve" text-anchor="start" x="1150.02" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- owh&#45;&gt;claude -->
<g id="edge12" class="edge">
<title>owh&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.9,-729.8C2444.7,-704.42 3516.52,-627.12 3616.02,-505 3666.55,-442.98 3659.14,-392.39 3616.02,-325 3543.29,-211.34 3399.77,-152.1 3283.93,-121.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3284.73,-119.2 3276.81,-119.87 3283.42,-124.28 3284.73,-119.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3651.19,-402.5 3651.19,-427.5 3684.19,-427.5 3684.19,-402.5 3651.19,-402.5"/>
<text xml:space="preserve" text-anchor="start" x="3651.19" y="-413.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- owh&#45;&gt;workdir -->
<g id="edge15" class="edge">
<title>owh&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1713.2,-705.75C1628.08,-688.4 1521.5,-667.25 1426.02,-650 1228.18,-614.25 663.29,-658.13 533.02,-505 457.23,-415.91 517.68,-280.78 575.98,-189.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="578.1,-190.9 579.97,-183.18 573.7,-188.05 578.1,-190.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="533.02,-402.5 533.02,-427.5 566.02,-427.5 566.02,-402.5 533.02,-402.5"/>
<text xml:space="preserve" text-anchor="start" x="533.02" y="-413.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- owh&#45;&gt;editor -->
<g id="edge11" class="edge">
<title>owh&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.76,-739.02C2444.22,-737.17 3531.31,-719.79 3864.02,-590 3909.34,-572.32 3952.79,-541.95 3988.93,-511.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3990.23,-513.81 3994.23,-506.94 3986.82,-509.82 3990.23,-513.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3911.83,-565 3911.83,-590 4014.83,-590 4014.83,-565 3911.83,-565"/>
<text xml:space="preserve" text-anchor="start" x="3911.83" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간 판독 과제</text>
</g>
<!-- owh&#45;&gt;gpt -->
<g id="edge13" class="edge">
<title>owh&#45;&gt;gpt</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1713.14,-660.4C1615.44,-612.37 1490.44,-550.91 1390.22,-501.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1391.52,-499.36 1383.63,-498.4 1389.2,-504.07 1391.52,-499.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1564.22,-565 1564.22,-590 1653.22,-590 1653.22,-565 1564.22,-565"/>
<text xml:space="preserve" text-anchor="start" x="1564.22" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">명시 선택 시</text>
</g>
<!-- owh&#45;&gt;agy -->
<g id="edge14" class="edge">
<title>owh&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1813.44,-650.31C1784.91,-607.85 1750.68,-556.9 1721.44,-513.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1723.71,-512.04 1717.35,-507.28 1719.35,-514.97 1723.71,-512.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1771.03,-565 1771.03,-590 1804.03,-590 1804.03,-565 1771.03,-565"/>
<text xml:space="preserve" text-anchor="start" x="1771.03" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- owh&#45;&gt;renderout -->
<g id="edge16" class="edge">
<title>owh&#45;&gt;renderout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1932.88,-650.31C1961.3,-608.2 1995.35,-557.74 2024.57,-514.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2026.64,-516.09 2028.66,-508.4 2022.28,-513.15 2026.64,-516.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1988.56,-565 1988.56,-590 2021.56,-590 2021.56,-565 1988.56,-565"/>
<text xml:space="preserve" text-anchor="start" x="1988.56" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- owh&#45;&gt;joined -->
<g id="edge17" class="edge">
<title>owh&#45;&gt;joined</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.73,-658.7C2091.57,-629.17 2158.79,-595.5 2220.02,-565 2262.32,-543.92 2308.01,-521.26 2350.7,-500.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2351.78,-502.52 2357.33,-496.84 2349.45,-497.81 2351.78,-502.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2220.02,-565 2220.02,-590 2381.02,-590 2381.02,-565 2220.02,-565"/>
<text xml:space="preserve" text-anchor="start" x="2220.02" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">통합 MP4·join.json 기록</text>
</g>
<!-- owh&#45;&gt;googledrive -->
<g id="edge18" class="edge">
<title>owh&#45;&gt;googledrive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.97,-719.21C2184.49,-697.55 2416.93,-656.73 2610.02,-590 2671.42,-568.78 2735.76,-538.79 2792.08,-509.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2793.28,-512.01 2798.72,-506.22 2790.86,-507.35 2793.28,-512.01"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2669.13,-565 2669.13,-590 2833.13,-590 2833.13,-565 2669.13,-565"/>
<text xml:space="preserve" text-anchor="start" x="2669.13" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원용 읽기와 쓰기</text>
</g>
<!-- owh&#45;&gt;youtube -->
<g id="edge19" class="edge">
<title>owh&#45;&gt;youtube</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2032.92,-725.42C2282.43,-700.89 2777.12,-638.78 3176.02,-505 3190.9,-500.01 3206.22,-494.53 3221.53,-488.83"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3222.12,-491.41 3228.22,-486.31 3220.27,-486.49 3222.12,-491.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2968.72,-565 2968.72,-590 3176.72,-590 3176.72,-565 2968.72,-565"/>
<text xml:space="preserve" text-anchor="start" x="2968.72" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">선택한 통합본 일부 공개 업로드</text>
</g>
<!-- indep&#45;&gt;owh -->
<g id="edge3" class="edge">
<title>indep&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M691.47,-1317.01C804.41,-1221.67 995.54,-1071.11 1181.02,-975 1350.39,-887.23 1559.64,-821.82 1703.42,-782.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1703.75,-785.42 1710.31,-780.93 1702.38,-780.35 1703.75,-785.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1181.02,-1052.5 1181.02,-1077.5 1278.02,-1077.5 1278.02,-1052.5 1181.02,-1052.5"/>
<text xml:space="preserve" text-anchor="start" x="1181.02" y="-1063.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">RECEIPT.json</text>
</g>
<!-- sourcevod&#45;&gt;flows -->
<g id="edge4" class="edge">
<title>sourcevod&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M216.22,-1316.4C332.67,-1130.77 599.43,-705.5 719.94,-513.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="722.02,-515 723.78,-507.25 717.57,-512.21 722.02,-515"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="477.68,-890 477.68,-915 643.68,-915 643.68,-890 477.68,-890"/>
<text xml:space="preserve" text-anchor="start" x="477.68" y="-901" font-family="Arial" font-size="14.00" fill="#c9c9c9">원본 주소 또는 로컬 파일</text>
</g>
<!-- flows&#45;&gt;owh -->
<g id="edge7" class="edge">
<title>flows&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M940.98,-484.92C959.41,-492.05 978.04,-498.91 996.02,-505 1238.14,-587.02 1525.57,-659.05 1703.66,-700.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1710.74,-702.48 1702.67,-704.06 1709.35,-702.67 1703.32,-701.26 1703.44,-700.77 1703.55,-700.28 1709.57,-701.69 1704.21,-697.48 1710.74,-702.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1258.11,-565 1258.11,-590 1291.11,-590 1291.11,-565 1258.11,-565"/>
<text xml:space="preserve" text-anchor="start" x="1258.11" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;claude -->
<g id="edge8" class="edge">
<title>flows&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M940.76,-342.13C959.15,-335.58 977.83,-329.67 996.02,-325 1698.64,-144.55 2567.91,-103.25 2933.75,-93.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2933.71,-96.43 2941.14,-93.62 2933.58,-91.18 2933.71,-96.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1335.13,-240 1335.13,-265 1550.13,-265 1550.13,-240 1335.13,-240"/>
<text xml:space="preserve" text-anchor="start" x="1335.13" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTHOR_MODEL 로 편집안 작성</text>
</g>
<!-- flows&#45;&gt;workdir -->
<g id="edge9" class="edge">
<title>flows&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M831.7,-325.26C841.22,-297.28 844.72,-266.72 832.02,-240 822.02,-218.95 807.43,-199.91 790.78,-183.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="792.88,-181.39 785.69,-178.01 789.2,-185.14 792.88,-181.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="839,-240 839,-265 872,-265 872,-240 839,-240"/>
<text xml:space="preserve" text-anchor="start" x="839" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- workdir&#45;&gt;flows -->
<g id="edge20" class="edge">
<title>workdir&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M617.21,-180.63C612.12,-208.5 611.71,-238.78 623.02,-265 631.17,-283.89 643.03,-301.5 656.64,-317.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="654.52,-319.08 661.45,-322.97 658.46,-315.61 654.52,-319.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="623.02,-240 623.02,-265 805.02,-265 805.02,-240 623.02,-240"/>
<text xml:space="preserve" text-anchor="start" x="623.02" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">편·작업 기록·방송 타임라인</text>
</g>
<!-- joined&#45;&gt;owh -->
<g id="edge21" class="edge">
<title>joined&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2477.33,-505.97C2458.55,-536.51 2433.96,-568.35 2404.02,-590 2298.22,-666.52 2154.47,-703.8 2043.21,-721.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2042.87,-719.32 2035.88,-723.1 2043.7,-724.51 2042.87,-719.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2429.72,-565 2429.72,-590 2582.72,-590 2582.72,-565 2429.72,-565"/>
<text xml:space="preserve" text-anchor="start" x="2429.72" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">MP4·편 시작 시각 제공</text>
</g>
</g>
</svg>
`;case`owhInside`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="14708pt" height="1553pt"
 viewBox="0.00 0.00 14708.00 1553.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1538.25)">
<g id="clust1" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="370.02,-285 370.02,-1233.2 10020.02,-1233.2 10020.02,-285 370.02,-285"/>
<text xml:space="preserve" text-anchor="start" x="378.02" y="-1220.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- intake -->
<g id="node1" class="node">
<title>intake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3380.05,-1172 3050,-1172 3050,-992 3380.05,-992 3380.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="3131.67" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 받기와 시각 보정</text>
<text xml:space="preserve" text-anchor="start" x="3100.49" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_start · owh.intake.zero_start</text>
<text xml:space="preserve" text-anchor="start" x="3093.74" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">URL에서 받은 파일의 시작 오프셋이 0.05</text>
<text xml:space="preserve" text-anchor="start" x="3100.41" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">초를 넘으면 스트림을 그대로 복사해 0에</text>
<text xml:space="preserve" text-anchor="start" x="3098.33" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">맞춤. 로컬 파일은 확인 후 작업 공간에 등</text>
<text xml:space="preserve" text-anchor="start" x="3206.69" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록.</text>
</g>
<!-- profiles -->
<g id="node2" class="node">
<title>profiles</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="740.05,-1172 410,-1172 410,-992 740.05,-992 740.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="475" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">콘텐츠 프로필과 화면 배치</text>
<text xml:space="preserve" text-anchor="start" x="447.13" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.profiles · owh.workspace · owh.signals</text>
<text xml:space="preserve" text-anchor="start" x="457.09" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">overwatch(게임), mixed(섞임), talk(저</text>
<text xml:space="preserve" text-anchor="start" x="460" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">챗). 분석은 프로필과 방송 설명을 요구하</text>
<text xml:space="preserve" text-anchor="start" x="464.59" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">며 프로필마다 화면 배치의 필수 영역을</text>
<text xml:space="preserve" text-anchor="start" x="560.44" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">확인.</text>
</g>
<!-- render -->
<g id="node3" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3820.05,-1172 3490,-1172 3490,-992 3820.05,-992 3820.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="3618.91" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="3542.3" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="3533.34" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="3562.08" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3616.67" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- queue -->
<g id="node4" class="node">
<title>queue</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6900.05,-1172 6570,-1172 6570,-992 6900.05,-992 6900.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="6671.12" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">동시 제작 대기열</text>
<text xml:space="preserve" text-anchor="start" x="6620.48" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_start · owh.pipeline.board</text>
<text xml:space="preserve" text-anchor="start" x="6613.72" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를</text>
<text xml:space="preserve" text-anchor="start" x="6601.67" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">관리. OWH_MAX_DRAFTS 코드 기본 3개,</text>
<text xml:space="preserve" text-anchor="start" x="6612.08" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">macOS 설치 스크립트 기본 8개. 작업판은</text>
<text xml:space="preserve" text-anchor="start" x="6664.17" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">30초마다 빈자리를 채움.</text>
</g>
<!-- reportexport -->
<g id="node5" class="node">
<title>reportexport</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1180.05,-1172 850,-1172 850,-992 1180.05,-992 1180.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="942.79" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">제작 보고서 만들기</text>
<text xml:space="preserve" text-anchor="start" x="934.82" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_report · Chrome</text>
<text xml:space="preserve" text-anchor="start" x="890.42" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 기록·편·방송 타임라인을 읽어 HTML</text>
<text xml:space="preserve" text-anchor="start" x="907.93" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과 PDF, 별도 타임라인 PDF를 만듦.</text>
</g>
<!-- drive -->
<g id="node6" class="node">
<title>drive</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5140.05,-1172 4810,-1172 4810,-992 5140.05,-992 5140.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4894.45" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 백업과 복원</text>
<text xml:space="preserve" text-anchor="start" x="4897.7" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup · rclone</text>
<text xml:space="preserve" text-anchor="start" x="4860.42" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전</text>
<text xml:space="preserve" text-anchor="start" x="4858.33" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">송. 목록과 파일을 대조하고 백업·복원 기</text>
<text xml:space="preserve" text-anchor="start" x="4945.85" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록을 남김.</text>
</g>
<!-- youtubeshare -->
<g id="node7" class="node">
<title>youtubeshare</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6020.05,-1172 5690,-1172 5690,-992 6020.05,-992 6020.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="5791.12" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">유튜브 일부 공개</text>
<text xml:space="preserve" text-anchor="start" x="5798.29" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.youtube_share</text>
<text xml:space="preserve" text-anchor="start" x="5734.99" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하</text>
<text xml:space="preserve" text-anchor="start" x="5737.5" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">고 일부 공개로 업로드. 동일 SHA는 기존</text>
<text xml:space="preserve" text-anchor="start" x="5733.71" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">링크를 씀. upload/youtube.json에 기록.</text>
</g>
<!-- googleauth -->
<g id="node8" class="node">
<title>googleauth</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="7340.05,-1172 7010,-1172 7010,-992 7340.05,-992 7340.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="7091.67" y="-1130.8" font-family="Arial" font-size="20.00" fill="#f8fafc">구글 승인과 갱신 토큰</text>
<text xml:space="preserve" text-anchor="start" x="7057.25" y="-1109.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.google_token · macOS 로그인 키체인</text>
<text xml:space="preserve" text-anchor="start" x="7062.5" y="-1088.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="7062.5" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">키체인의 공용 토큰으로 갱신 시도. 공용</text>
<text xml:space="preserve" text-anchor="start" x="7054.99" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">도구는 기존 OAuth 클라이언트로 Drive·</text>
<text xml:space="preserve" text-anchor="start" x="7056.66" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 권한을 요청해 rclone 형식 파일을</text>
<text xml:space="preserve" text-anchor="start" x="7166.69" y="-1016.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">씀.</text>
</g>
<!-- finish -->
<g id="node9" class="node">
<title>finish</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1620.05,-1172 1290,-1172 1290,-992 1620.05,-992 1620.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1407.79" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">마무리·청음</text>
<text xml:space="preserve" text-anchor="start" x="1410.22" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.plan_finish</text>
<text xml:space="preserve" text-anchor="start" x="1332.08" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해</text>
<text xml:space="preserve" text-anchor="start" x="1357.08" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시 핀 → 검사. 종료 코드 0 통과, 2</text>
<text xml:space="preserve" text-anchor="start" x="1333.34" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">HOLD(편집안을 고쳐 다시), 3 청음 한도·</text>
<text xml:space="preserve" text-anchor="start" x="1338.33" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">연결, 4 청음 주간 예약선, 1 그 밖의 실패</text>
</g>
<!-- fix -->
<g id="node10" class="node">
<title>fix</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2940.05,-1172 2610,-1172 2610,-992 2940.05,-992 2940.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2691.67" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HOLD 고치기 지시문</text>
<text xml:space="preserve" text-anchor="start" x="2728.41" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_fix</text>
<text xml:space="preserve" text-anchor="start" x="2647.06" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목</text>
<text xml:space="preserve" text-anchor="start" x="2661.67" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록으로 고치기 AI 지시문을 만듦. 재검사</text>
<text xml:space="preserve" text-anchor="start" x="2658.33" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가 또 걸리면 같은 실행에서 최대 3회까지</text>
<text xml:space="preserve" text-anchor="start" x="2747.94" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">다시 고침</text>
</g>
<!-- contact -->
<g id="node11" class="node">
<title>contact</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2060.05,-1172 1730,-1172 1730,-992 2060.05,-992 2060.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1858.91" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">장면 시트</text>
<text xml:space="preserve" text-anchor="start" x="1840.82" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.contact_sheet</text>
<text xml:space="preserve" text-anchor="start" x="1782.09" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일</text>
<text xml:space="preserve" text-anchor="start" x="1794.58" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">최대 60). 효과·태그·확대마다 1장</text>
</g>
<!-- joiner -->
<g id="node12" class="node">
<title>joiner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2500.05,-1172 2170,-1172 2170,-992 2500.05,-992 2500.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2279.46" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">범퍼 넣어 잇기</text>
<text xml:space="preserve" text-anchor="start" x="2284.79" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
<text xml:space="preserve" text-anchor="start" x="2220.42" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목</text>
<text xml:space="preserve" text-anchor="start" x="2241.26" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">범퍼를 붙임. 기본은 스트림 복사,</text>
<text xml:space="preserve" text-anchor="start" x="2211.04" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">REENCODE=1이면 전체 인코딩. 쇼츠 통</text>
<text xml:space="preserve" text-anchor="start" x="2276.68" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">합은 세로 편을 모음.</text>
</g>
<!-- reframe -->
<g id="node13" class="node">
<title>reframe</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6460.05,-1172 6130,-1172 6130,-992 6460.05,-992 6460.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="6211.67" y="-1130.8" font-family="Arial" font-size="20.00" fill="#f8fafc">오버워치 쇼츠 세로 창</text>
<text xml:space="preserve" text-anchor="start" x="6258.9" y="-1109.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.reframe</text>
<text xml:space="preserve" text-anchor="start" x="6169.13" y="-1088.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷</text>
<text xml:space="preserve" text-anchor="start" x="6173.75" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">마다 frame(cx 또는 path)을 더해 세로 편</text>
<text xml:space="preserve" text-anchor="start" x="6180.42" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">집안으로 바꿈. 한 창에 안 들어가는 대상</text>
<text xml:space="preserve" text-anchor="start" x="6176.66" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">은 unfit 으로 보고함. 원본 편집안은 안 고</text>
<text xml:space="preserve" text-anchor="start" x="6288.77" y="-1016.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">침</text>
</g>
<!-- govern -->
<g id="node14" class="node">
<title>govern</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="9980.05,-1172 9650,-1172 9650,-992 9980.05,-992 9980.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="9740.01" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">납품 직전 최종 판정</text>
<text xml:space="preserve" text-anchor="start" x="9729.39" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.publish_review.governed</text>
<text xml:space="preserve" text-anchor="start" x="9702.5" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부</text>
<text xml:space="preserve" text-anchor="start" x="9706.66" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">pass, 영수증 SHA 일치 확인. 호출은</text>
<text xml:space="preserve" text-anchor="start" x="9757.1" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">AGENTS.md 규약</text>
</g>
<!-- resume -->
<g id="node15" class="node">
<title>resume</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="7780.05,-1172 7450,-1172 7450,-992 7780.05,-992 7780.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="7531.67" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">멈춘 실행기 자동 재개</text>
<text xml:space="preserve" text-anchor="start" x="7484.25" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</text>
<text xml:space="preserve" text-anchor="start" x="7500.41" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기</text>
<text xml:space="preserve" text-anchor="start" x="7496.24" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록에서 120초 유예 후 같은 단계 최대 3회</text>
<text xml:space="preserve" text-anchor="start" x="7537.93" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재개. 사람 대기·취소 제외.</text>
</g>
<!-- eta -->
<g id="node16" class="node">
<title>eta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="8660.05,-1172 8330,-1172 8330,-992 8660.05,-992 8660.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="8428.34" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편 제작 예상 시간</text>
<text xml:space="preserve" text-anchor="start" x="8448.04" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.eta</text>
<text xml:space="preserve" text-anchor="start" x="8380.42" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로</text>
<text xml:space="preserve" text-anchor="start" x="8378.33" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">남은 시간을 추정. 편 목록 전에는 영상 길</text>
<text xml:space="preserve" text-anchor="start" x="8403.34" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이와 이전 목록으로 편수를 추정.</text>
</g>
<!-- stepcards -->
<g id="node17" class="node">
<title>stepcards</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="9540.05,-1172 9210,-1172 9210,-992 9540.05,-992 9540.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="9319.46" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">단계 설명 카드</text>
<text xml:space="preserve" text-anchor="start" x="9246.04" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">GET /api/step&#45;doc · owh/pipeline/step_docs/</text>
<text xml:space="preserve" text-anchor="start" x="9250.42" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작</text>
<text xml:space="preserve" text-anchor="start" x="9251.25" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">업은 STEPS나 KIND로 정한 설명을 우선.</text>
</g>
<!-- scan -->
<g id="node18" class="node">
<title>scan</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4260.05,-1172 3930,-1172 3930,-992 4260.05,-992 4260.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4008.9" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">전편 훑기·독립 재탐색</text>
<text xml:space="preserve" text-anchor="start" x="3977.59" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.full_visual_run · independent_recall</text>
<text xml:space="preserve" text-anchor="start" x="3978.32" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">120초 창 색인, 1시간 안팎 구간 배정, 봉</text>
<text xml:space="preserve" text-anchor="start" x="4072.1" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인, 병합</text>
</g>
<!-- author -->
<g id="node19" class="node">
<title>author</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5580.05,-1172 5250,-1172 5250,-992 5580.05,-992 5580.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="5348.34" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">후보 → 경계 확정</text>
<text xml:space="preserve" text-anchor="start" x="5301.94" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.source_author · story_assembly ·</text>
<text xml:space="preserve" text-anchor="start" x="5304.59" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를</text>
<text xml:space="preserve" text-anchor="start" x="5356.68" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">줌. 이음새 결정 대조</text>
</g>
<!-- legacyintake -->
<g id="node20" class="node">
<title>legacyintake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="9100.05,-1172 8770,-1172 8770,-992 9100.05,-992 9100.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="8860.01" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">옛 풀스캔 원본 입수</text>
<text xml:space="preserve" text-anchor="start" x="8821.93" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.intake_url · vod_preflight · source</text>
<text xml:space="preserve" text-anchor="start" x="8813.75" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공개 VOD인지, 길이·SHA가 맞는지 확인</text>
<text xml:space="preserve" text-anchor="start" x="8853.32" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하고 edition.json 으로 등록</text>
</g>
<!-- report -->
<g id="node21" class="node">
<title>report</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4700.05,-1172 4370,-1172 4370,-992 4700.05,-992 4700.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4457.23" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">타임라인·원장·감사</text>
<text xml:space="preserve" text-anchor="start" x="4404.6" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.full_match_report · game_flow_review ·</text>
<text xml:space="preserve" text-anchor="start" x="4420.4" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인</text>
<text xml:space="preserve" text-anchor="start" x="4443.34" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과 ★ 사유 점검, 원장·누락 감사</text>
</g>
<!-- gate -->
<g id="node22" class="node">
<title>gate</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="8220.05,-1172 7890,-1172 7890,-992 8220.05,-992 8220.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="7988.34" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집안 검사·잠금</text>
<text xml:space="preserve" text-anchor="start" x="7947.36" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · semantic_cut ·</text>
<text xml:space="preserve" text-anchor="start" x="7932.08" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,</text>
<text xml:space="preserve" text-anchor="start" x="7938.72" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">admission_sha256 발급(PLAN 잠금)</text>
</g>
<!-- analysis -->
<g id="node23" class="node">
<title>analysis</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="740.05,-830 410,-830 410,-650 740.05,-650 740.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="494.45" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 분석 지시문</text>
<text xml:space="preserve" text-anchor="start" x="533.47" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.analyze ·</text>
<text xml:space="preserve" text-anchor="start" x="458.33" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라</text>
<text xml:space="preserve" text-anchor="start" x="452.08" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인·방송 층·구간 후보·편 목록에 사용할 지</text>
<text xml:space="preserve" text-anchor="start" x="539.6" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시문을 만듦.</text>
</g>
<!-- templates -->
<g id="node24" class="node">
<title>templates</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1180.05,-830 850,-830 850,-650 1180.05,-650 1180.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="934.45" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 제작 지시문</text>
<text xml:space="preserve" text-anchor="start" x="951.07" y="-740.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.author_templates</text>
<text xml:space="preserve" text-anchor="start" x="898.33" y="-719.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카</text>
<text xml:space="preserve" text-anchor="start" x="935.84" y="-701.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드와 세로 배치 안내를 조합.</text>
</g>
<!-- focus -->
<g id="node25" class="node">
<title>focus</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3820.05,-830 3490,-830 3490,-650 3820.05,-650 3820.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="3577.23" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">세로 쇼츠 한 칸 초점</text>
<text xml:space="preserve" text-anchor="start" x="3532.19" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</text>
<text xml:space="preserve" text-anchor="start" x="3533.75" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,</text>
<text xml:space="preserve" text-anchor="start" x="3538.33" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지정 구간의 캔버스·채팅·아바타 등 눈여</text>
<text xml:space="preserve" text-anchor="start" x="3555" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">겨볼 대상 하나를 가운데 칸에 표시.</text>
</g>
<!-- listenswitch -->
<g id="node26" class="node">
<title>listenswitch</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1620.05,-505 1290,-505 1290,-325 1620.05,-325 1620.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="1410.57" y="-463.8" font-family="Arial" font-size="20.00" fill="#f8fafc">청음 스위치</text>
<text xml:space="preserve" text-anchor="start" x="1332.55" y="-442.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</text>
<text xml:space="preserve" text-anchor="start" x="1336.66" y="-421.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미</text>
<text xml:space="preserve" text-anchor="start" x="1338.33" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청음으로 적은 검토용 영상을 만듦. on 이</text>
<text xml:space="preserve" text-anchor="start" x="1405.01" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">면 한도가 막힐 때</text>
<text xml:space="preserve" text-anchor="start" x="1329.97" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">agy.unheard(allow·wait)를 따름. 공개용</text>
<text xml:space="preserve" text-anchor="start" x="1357.09" y="-349.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">렌더는 어느 쪽이든 사람 청음 필요</text>
</g>
<!-- ff -->
<g id="node27" class="node">
<title>ff</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2500.05,-830 2170,-830 2170,-650 2500.05,-650 2500.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="2285" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ffmpeg 통로</text>
<text xml:space="preserve" text-anchor="start" x="2317.68" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.ff</text>
<text xml:space="preserve" text-anchor="start" x="2209.56" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스</text>
<text xml:space="preserve" text-anchor="start" x="2231.25" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.</text>
<text xml:space="preserve" text-anchor="start" x="2233.12" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">OWH_POOL=off 면 풀 없이 실행</text>
</g>
<!-- runner -->
<g id="node28" class="node">
<title>runner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="7780.05,-830 7450,-830 7450,-650 7780.05,-650 7780.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="7570.57" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 실행기</text>
<text xml:space="preserve" text-anchor="start" x="7558.29" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.runner</text>
<text xml:space="preserve" text-anchor="start" x="7498.33" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와</text>
<text xml:space="preserve" text-anchor="start" x="7502.5" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">분기를 진행. 상태와 산출물을 작업 기록</text>
<text xml:space="preserve" text-anchor="start" x="7592.1" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에 남김.</text>
</g>
<!-- policy -->
<g id="node29" class="node">
<title>policy</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5580.05,-830 5250,-830 5250,-650 5580.05,-650 5580.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="5356.68" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">모델 선택·호출</text>
<text xml:space="preserve" text-anchor="start" x="5319.64" y="-740.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.model_policy · provider_run</text>
<text xml:space="preserve" text-anchor="start" x="5300.42" y="-719.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호</text>
<text xml:space="preserve" text-anchor="start" x="5330" y="-701.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">출해 영수증을 stdout 으로 냄</text>
</g>
<!-- pools -->
<g id="node30" class="node">
<title>pools</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2060.05,-505 1730,-505 1730,-325 2060.05,-325 2060.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="1867.24" y="-454.8" font-family="Arial" font-size="20.00" fill="#f8fafc">자원 풀</text>
<text xml:space="preserve" text-anchor="start" x="1818.78" y="-433.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pool · owh/pools.json</text>
<text xml:space="preserve" text-anchor="start" x="1783.73" y="-412.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu</text>
<text xml:space="preserve" text-anchor="start" x="1773.31" y="-394.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">12(ffmpeg 스레드 수만큼 칸), agy 16(청</text>
<text xml:space="preserve" text-anchor="start" x="1772.91" y="-376.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">음 호출, 주간 예약선 0.1). 칸은 flock 파일</text>
<text xml:space="preserve" text-anchor="start" x="1813.76" y="-358.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이라 프로세스가 죽으면 풀림</text>
</g>
<!-- failure -->
<g id="node31" class="node">
<title>failure</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5644.05,-505 5314,-505 5314,-325 5644.05,-325 5644.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="5387.34" y="-445.8" font-family="Arial" font-size="20.00" fill="#f8fafc">실패 분류와 단계 재시도</text>
<text xml:space="preserve" text-anchor="start" x="5367.02" y="-424.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.failure · failure_rules.json</text>
<text xml:space="preserve" text-anchor="start" x="5366.5" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의</text>
<text xml:space="preserve" text-anchor="start" x="5368.59" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재시도 설정과 일시 실패 정책으로 다시</text>
<text xml:space="preserve" text-anchor="start" x="5437.35" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행할지 결정.</text>
</g>
<!-- flows -->
<g id="node32" class="node">
<title>flows</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3257.04,-1523.2 2937,-1523.2 2937,-1343.2 3257.04,-1343.2 3257.04,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="3060.91" y="-1425.2" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 흐름</text>
</g>
<!-- operator -->
<g id="node33" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="6867.04,-1523.2 6547,-1523.2 6547,-1343.2 6867.04,-1343.2 6867.04,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="6682.02" y="-1445.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="6584.08" y="-1422.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="6604.92" y="-1404.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- indep -->
<g id="node34" class="node">
<title>indep</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="14678.04,-1523.2 14358,-1523.2 14358,-1343.2 14678.04,-1343.2 14678.04,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="14451.34" y="-1445.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">독립 작성·검수자</text>
<text xml:space="preserve" text-anchor="start" x="14397.17" y="-1422.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">제작자와 다른 사람. 원본 인벤토리를 쓰고,</text>
<text xml:space="preserve" text-anchor="start" x="14398.42" y="-1404.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">완성 MP4를 정상속도로 보고 영수증을 씀</text>
</g>
<!-- joined -->
<g id="node35" class="node">
<title>joined</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M10810.04,-813.64C10810.04,-822.67 10738.32,-830 10650.02,-830 10561.73,-830 10490,-822.67 10490,-813.64 10490,-813.64 10490,-666.36 10490,-666.36 10490,-657.33 10561.73,-650 10650.02,-650 10738.32,-650 10810.04,-657.33 10810.04,-666.36 10810.04,-666.36 10810.04,-813.64 10810.04,-813.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M10810.04,-813.64C10810.04,-804.61 10738.32,-797.27 10650.02,-797.27 10561.73,-797.27 10490,-804.61 10490,-813.64"/>
<text xml:space="preserve" text-anchor="start" x="10562.78" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">통합 MP4와 잇기 기록</text>
<text xml:space="preserve" text-anchor="start" x="10532.61" y="-740.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</text>
<text xml:space="preserve" text-anchor="start" x="10529.17" y="-719.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계</text>
<text xml:space="preserve" text-anchor="start" x="10620.85" y="-701.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">산에 사용.</text>
</g>
<!-- board -->
<g id="node36" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="8655.04,-1523.2 8335,-1523.2 8335,-1343.2 8655.04,-1343.2 8655.04,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="8393.87" y="-1455" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="8359.15" y="-1434" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="8367.92" y="-1412.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="8390.84" y="-1394.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- renderout -->
<g id="node37" class="node">
<title>renderout</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M12071.04,-813.64C12071.04,-822.67 11999.32,-830 11911.02,-830 11822.73,-830 11751,-822.67 11751,-813.64 11751,-813.64 11751,-666.36 11751,-666.36 11751,-657.33 11822.73,-650 11911.02,-650 11999.32,-650 12071.04,-657.33 12071.04,-666.36 12071.04,-666.36 12071.04,-813.64 12071.04,-813.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M12071.04,-813.64C12071.04,-804.61 11999.32,-797.27 11911.02,-797.27 11822.73,-797.27 11751,-804.61 11751,-813.64"/>
<text xml:space="preserve" text-anchor="start" x="11855.46" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 출력 폴더</text>
<text xml:space="preserve" text-anchor="start" x="11816.37" y="-740.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">render.mp4 · render&#45;receipt.json</text>
<text xml:space="preserve" text-anchor="start" x="11792.25" y="-719.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영</text>
<text xml:space="preserve" text-anchor="start" x="11834.34" y="-701.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">수증이 MP4 SHA 에 묶임</text>
</g>
<!-- googledrive -->
<g id="node38" class="node">
<title>googledrive</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="12511.05,-830 12181,-830 12181,-650 12511.05,-650 12511.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="12293.24" y="-743" font-family="Arial" font-size="20.00" fill="#eff6ff">구글 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="12256.42" y="-720" font-family="Arial" font-size="15.00" fill="#bfdbfe">작업 공간 백업 파일·묶음·목록</text>
</g>
<!-- workdir -->
<g id="node39" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M12471.04,-488.64C12471.04,-497.67 12399.32,-505 12311.02,-505 12222.73,-505 12151,-497.67 12151,-488.64 12151,-488.64 12151,-341.36 12151,-341.36 12151,-332.33 12222.73,-325 12311.02,-325 12399.32,-325 12471.04,-332.33 12471.04,-341.36 12471.04,-341.36 12471.04,-488.64 12471.04,-488.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M12471.04,-488.64C12471.04,-479.61 12399.32,-472.27 12311.02,-472.27 12222.73,-472.27 12151,-479.61 12151,-488.64"/>
<text xml:space="preserve" text-anchor="start" x="12255.46" y="-436.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="12184.58" y="-415.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="12188.08" y="-394.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="12254.76" y="-376.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- youtube -->
<g id="node40" class="node">
<title>youtube</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="13743.05,-830 13413,-830 13413,-650 13743.05,-650 13743.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="13553.02" y="-743" font-family="Arial" font-size="20.00" fill="#eff6ff">유튜브</text>
<text xml:space="preserve" text-anchor="start" x="13473.84" y="-720" font-family="Arial" font-size="15.00" fill="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</text>
</g>
<!-- claude -->
<g id="node41" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="10390.05,-505 10060,-505 10060,-325 10390.05,-325 10390.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="10167.23" y="-445.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="10150.61" y="-424.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="10106.87" y="-403.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="10087.86" y="-385.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="10170.85" y="-367.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- deliverydir -->
<g id="node42" class="node">
<title>deliverydir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M14621.04,-813.64C14621.04,-822.67 14549.32,-830 14461.02,-830 14372.73,-830 14301,-822.67 14301,-813.64 14301,-813.64 14301,-666.36 14301,-666.36 14301,-657.33 14372.73,-650 14461.02,-650 14549.32,-650 14621.04,-657.33 14621.04,-666.36 14621.04,-666.36 14621.04,-813.64 14621.04,-813.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M14621.04,-813.64C14621.04,-804.61 14549.32,-797.27 14461.02,-797.27 14372.73,-797.27 14301,-804.61 14301,-813.64"/>
<text xml:space="preserve" text-anchor="start" x="14405.46" y="-752" font-family="Arial" font-size="20.00" fill="#f8fafc">지정 납품 폴더</text>
<text xml:space="preserve" text-anchor="start" x="14344.33" y="-729" font-family="Arial" font-size="15.00" fill="#cbd5e1">이 폴더로 옮기고 완료표를 남기는 코드는</text>
<text xml:space="preserve" text-anchor="start" x="14348.5" y="-711" font-family="Arial" font-size="15.00" fill="#cbd5e1">확인되지 않음. 사람 또는 외부 스크립트</text>
</g>
<!-- editor -->
<g id="node43" class="node">
<title>editor</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="10380.04,-830 10060,-830 10060,-650 10380.04,-650 10380.04,-830"/>
<text xml:space="preserve" text-anchor="start" x="10145.01" y="-752" font-family="Arial" font-size="20.00" fill="#f0f9ff">로컬 검토자·청취자</text>
<text xml:space="preserve" text-anchor="start" x="10099.17" y="-729" font-family="Arial" font-size="15.00" fill="#b6ecf7">원본을 판독하고 편집점·컷 경계를 정하며,</text>
<text xml:space="preserve" text-anchor="start" x="10145.01" y="-711" font-family="Arial" font-size="15.00" fill="#b6ecf7">검토용 영상과 통합본을 봄</text>
</g>
<!-- legacyfiles -->
<g id="node44" class="node">
<title>legacyfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M11240.04,-813.64C11240.04,-822.67 11168.32,-830 11080.02,-830 10991.73,-830 10920,-822.67 10920,-813.64 10920,-813.64 10920,-666.36 10920,-666.36 10920,-657.33 10991.73,-650 11080.02,-650 11168.32,-650 11240.04,-657.33 11240.04,-666.36 11240.04,-666.36 11240.04,-813.64 11240.04,-813.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M11240.04,-813.64C11240.04,-804.61 11168.32,-797.27 11080.02,-797.27 10991.73,-797.27 10920,-804.61 10920,-813.64"/>
<text xml:space="preserve" text-anchor="start" x="11013.34" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">옛 수동 인계 자료</text>
<text xml:space="preserve" text-anchor="start" x="10955.02" y="-740.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">edition.json · complete.json · merge.json ·</text>
<text xml:space="preserve" text-anchor="start" x="10957.08" y="-719.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,</text>
<text xml:space="preserve" text-anchor="start" x="11055.02" y="-701.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">타임라인</text>
</g>
<!-- jobfiles -->
<g id="node45" class="node">
<title>jobfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M12941.04,-813.64C12941.04,-822.67 12869.32,-830 12781.02,-830 12692.73,-830 12621,-822.67 12621,-813.64 12621,-813.64 12621,-666.36 12621,-666.36 12621,-657.33 12692.73,-650 12781.02,-650 12869.32,-650 12941.04,-657.33 12941.04,-666.36 12941.04,-666.36 12941.04,-813.64 12941.04,-813.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M12941.04,-813.64C12941.04,-804.61 12869.32,-797.27 12781.02,-797.27 12692.73,-797.27 12621,-804.61 12621,-813.64"/>
<text xml:space="preserve" text-anchor="start" x="12744.91" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집 입력</text>
<text xml:space="preserve" text-anchor="start" x="12657.84" y="-740.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</text>
<text xml:space="preserve" text-anchor="start" x="12658.08" y="-719.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성</text>
<text xml:space="preserve" text-anchor="start" x="12726.85" y="-701.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">모델이 만든 편집안</text>
</g>
<!-- agy -->
<g id="node46" class="node">
<title>agy</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="4049.05,-180 3719,-180 3719,0 4049.05,0 4049.05,-180"/>
<text xml:space="preserve" text-anchor="start" x="3822.34" y="-120.8" font-family="Arial" font-size="20.00" fill="#eef2ff">agy (청음 전용)</text>
<text xml:space="preserve" text-anchor="start" x="3840.48" y="-99.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">~/.local/bin/agy</text>
<text xml:space="preserve" text-anchor="start" x="3772.33" y="-78.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역</text>
<text xml:space="preserve" text-anchor="start" x="3762.33" y="-60.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">할). 12초 이내 WAV 조각. 작업본·비공개</text>
<text xml:space="preserve" text-anchor="start" x="3775.67" y="-42.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">등급에서만 사람 청음을 임시로 대신함</text>
</g>
<!-- gpt -->
<g id="node47" class="node">
<title>gpt</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="330.05,-505 0,-505 0,-325 330.05,-325 330.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="79.46" y="-436.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">GPT (명시 선택 시만)</text>
<text xml:space="preserve" text-anchor="start" x="86.98" y="-415.8" font-family="Arial" font-size="13.00" fill="#f9b27c">codex exec (openai&#45;codex)</text>
<text xml:space="preserve" text-anchor="start" x="48.33" y="-394.2" font-family="Arial" font-size="15.00" fill="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공</text>
<text xml:space="preserve" text-anchor="start" x="152.52" y="-376.2" font-family="Arial" font-size="15.00" fill="#f9b27c">급자</text>
</g>
<!-- profiles&#45;&gt;analysis -->
<g id="edge23" class="edge">
<title>profiles&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M575.02,-992.11C575.02,-945.55 575.02,-888.39 575.02,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="577.65,-840.49 575.02,-832.99 572.4,-840.49 577.65,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="575.02,-898.5 575.02,-923.5 720.02,-923.5 720.02,-898.5 575.02,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="575.02" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 분석 지시문</text>
</g>
<!-- profiles&#45;&gt;templates -->
<g id="edge24" class="edge">
<title>profiles&#45;&gt;templates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M690.05,-992.11C752.08,-944.19 828.64,-885.03 891.86,-836.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="893.18,-838.47 897.51,-831.81 889.97,-834.32 893.18,-838.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="821.37,-898.5 821.37,-923.5 966.37,-923.5 966.37,-898.5 821.37,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="821.37" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 제작 지시문</text>
</g>
<!-- render&#45;&gt;focus -->
<g id="edge25" class="edge">
<title>render&#45;&gt;focus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3655.02,-992.11C3655.02,-945.55 3655.02,-888.39 3655.02,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3657.65,-840.49 3655.02,-832.99 3652.4,-840.49 3657.65,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3655.02,-890 3655.02,-932 3811.02,-932 3811.02,-890 3655.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="3655.02" y="-918" font-family="Arial" font-size="14.00" fill="#c9c9c9">mixed·talk 세로 쇼츠의</text>
<text xml:space="preserve" text-anchor="start" x="3655.02" y="-901.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">초점 구간과 화면 구성</text>
</g>
<!-- render&#45;&gt;ff -->
<g id="edge26" class="edge">
<title>render&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3490.28,-1011.05C3471.79,-1004.19 3453.11,-997.68 3435.02,-992 3114.25,-891.23 2729.1,-812.75 2510.12,-771.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2510.64,-769.4 2502.79,-770.61 2509.69,-774.56 2510.64,-769.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3227.77,-898.5 3227.77,-923.5 3315.77,-923.5 3315.77,-898.5 3227.77,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="3227.77" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">ffmpeg 렌더</text>
</g>
<!-- render&#45;&gt;renderout -->
<g id="edge27" class="edge">
<title>render&#45;&gt;renderout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3819.96,-1006.65C3838.25,-1000.71 3856.84,-995.62 3875.02,-992 4276.18,-912.23 10830.96,-981.07 11237.02,-932 11432.45,-908.38 11479.49,-886.62 11668.02,-830 11691.57,-822.93 11716.15,-814.82 11740.24,-806.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="11741.1,-808.91 11747.31,-803.95 11739.37,-803.95 11741.1,-808.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11462.28,-898.5 11462.28,-923.5 11605.28,-923.5 11605.28,-898.5 11462.28,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="11462.28" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">render.mp4 + 영수증</text>
</g>
<!-- queue&#45;&gt;flows -->
<g id="edge28" class="edge">
<title>queue&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6631.11,-1171.94C6596.42,-1196.5 6556.08,-1220.01 6515.02,-1233.2 6477.35,-1245.3 6197.89,-1233.82 6159.02,-1241.2 6105.98,-1251.28 6097.92,-1272.38 6045.02,-1283.2 5508.26,-1392.98 3811.55,-1423.32 3267.02,-1430.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3267.22,-1427.71 3259.75,-1430.43 3267.28,-1432.96 3267.22,-1427.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6159.02,-1249.7 6159.02,-1274.7 6353.02,-1274.7 6353.02,-1249.7 6159.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="6159.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">빈 자리만큼 검토용 작업 시작</text>
</g>
<!-- drive&#45;&gt;googledrive -->
<g id="edge29" class="edge">
<title>drive&#45;&gt;googledrive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5139.96,-1006.67C5158.25,-1000.72 5176.84,-995.62 5195.02,-992 5564.5,-918.4 11610.33,-1022.54 11976.02,-932 12055.27,-912.38 12136.6,-872.9 12202.76,-834.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12203.78,-837.35 12208.95,-831.32 12201.15,-832.8 12203.78,-837.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="12094,-898.5 12094,-923.5 12258,-923.5 12258,-898.5 12094,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="12094" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원용 읽기와 쓰기</text>
</g>
<!-- drive&#45;&gt;workdir -->
<g id="edge30" class="edge">
<title>drive&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5139.97,-1006.69C5158.26,-1000.74 5176.84,-995.63 5195.02,-992 5524.2,-926.24 10928,-1063.1 11237.02,-932 11399.04,-863.26 11364,-740.37 11515.02,-650 11711.71,-532.31 11971.42,-470.52 12139.82,-440.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12140.12,-443.22 12147.05,-439.34 12139.21,-438.05 12140.12,-443.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11515.02,-727.5 11515.02,-752.5 11696.02,-752.5 11696.02,-727.5 11515.02,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="11515.02" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원 기록과 복원 파일</text>
</g>
<!-- youtubeshare&#45;&gt;workdir -->
<g id="edge32" class="edge">
<title>youtubeshare&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6019.96,-1006.66C6038.25,-1000.72 6056.84,-995.62 6075.02,-992 6260.8,-955 12719.34,-1005.26 12894.02,-932 13016.93,-880.45 13073.55,-758.41 12996.02,-650 12879.94,-487.67 12644.29,-436.69 12482.08,-421.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12482.71,-418.8 12475.01,-420.74 12482.24,-424.03 12482.71,-418.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="13031.47,-727.5 13031.47,-752.5 13173.47,-752.5 13173.47,-727.5 13031.47,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="13031.47" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/youtube.json</text>
</g>
<!-- youtubeshare&#45;&gt;youtube -->
<g id="edge31" class="edge">
<title>youtubeshare&#45;&gt;youtube</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6019.96,-1006.66C6038.25,-1000.71 6056.84,-995.62 6075.02,-992 6465.66,-914.28 12859.52,-1035.9 13244.02,-932 13316.4,-912.44 13389.51,-873.32 13448.8,-835.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="13450.01,-837.9 13454.9,-831.63 13447.17,-833.48 13450.01,-837.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="13351.7,-898.5 13351.7,-923.5 13559.7,-923.5 13559.7,-898.5 13351.7,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="13351.7" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">선택한 통합본 일부 공개 업로드</text>
</g>
<!-- finish&#45;&gt;listenswitch -->
<g id="edge33" class="edge">
<title>finish&#45;&gt;listenswitch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1455.02,-992.01C1455.02,-868.13 1455.02,-644.42 1455.02,-515.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1457.65,-515.53 1455.02,-508.03 1452.4,-515.53 1457.65,-515.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1455.02,-727.5 1455.02,-752.5 1630.02,-752.5 1630.02,-727.5 1455.02,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="1455.02" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">off 면 청음 건너뜀(미청음)</text>
</g>
<!-- finish&#45;&gt;pools -->
<g id="edge34" class="edge">
<title>finish&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1532.19,-992.12C1571.41,-945.25 1618.75,-885.99 1657.02,-830 1728.13,-726 1798.68,-599.59 1844.28,-514.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1846.54,-515.36 1847.74,-507.51 1841.91,-512.9 1846.54,-515.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1768.42,-727.5 1768.42,-752.5 1871.42,-752.5 1871.42,-727.5 1768.42,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="1768.42" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음 호출 한도</text>
</g>
<!-- fix&#45;&gt;claude -->
<g id="edge35" class="edge">
<title>fix&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2939.98,-1006.73C2958.26,-1000.78 2976.85,-995.66 2995.02,-992 3517.38,-886.95 7259.85,-985.06 7790.02,-932 8805.85,-830.34 9079.66,-831.29 10047.02,-505 10048.27,-504.58 10049.51,-504.15 10050.76,-503.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10051.34,-506.3 10057.51,-501.3 10049.56,-501.36 10051.34,-506.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9588.79,-727.5 9588.79,-752.5 9739.79,-752.5 9739.79,-727.5 9588.79,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="9588.79" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">FIX_MODEL 로 고치기</text>
</g>
<!-- contact&#45;&gt;ff -->
<g id="edge36" class="edge">
<title>contact&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2010.05,-992.11C2072.08,-944.19 2148.64,-885.03 2211.86,-836.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2213.18,-838.47 2217.51,-831.81 2209.97,-834.32 2213.18,-838.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2141.37,-898.5 2141.37,-923.5 2227.37,-923.5 2227.37,-898.5 2141.37,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2141.37" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프레임 추출</text>
</g>
<!-- joiner&#45;&gt;ff -->
<g id="edge38" class="edge">
<title>joiner&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2335.02,-992.11C2335.02,-945.55 2335.02,-888.39 2335.02,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2337.65,-840.49 2335.02,-832.99 2332.4,-840.49 2337.65,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2335.02,-898.5 2335.02,-923.5 2480.02,-923.5 2480.02,-898.5 2335.02,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2335.02" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼와 통합본을 처리</text>
</g>
<!-- joiner&#45;&gt;joined -->
<g id="edge37" class="edge">
<title>joiner&#45;&gt;joined</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2499.96,-1006.65C2518.25,-1000.71 2536.84,-995.62 2555.02,-992 2956.13,-912.24 9509.15,-973.28 9916.02,-932 10149.9,-908.27 10209.98,-897.96 10435.02,-830 10449.62,-825.59 10464.58,-820.55 10479.49,-815.16"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10480.29,-817.66 10486.43,-812.61 10478.48,-812.73 10480.29,-817.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10213.67,-898.5 10213.67,-923.5 10374.67,-923.5 10374.67,-898.5 10213.67,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="10213.67" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">통합 MP4·join.json 기록</text>
</g>
<!-- govern&#45;&gt;renderout -->
<g id="edge39" class="edge">
<title>govern&#45;&gt;renderout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M9979.91,-1076.84C10425.79,-1064.44 11632.27,-1022.78 11786.02,-932 11821.89,-910.82 11849.37,-874.85 11869.31,-839.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="11871.43,-841.39 11872.76,-833.55 11866.83,-838.85 11871.43,-841.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11832.57,-898.5 11832.57,-923.5 11948.57,-923.5 11948.57,-898.5 11832.57,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="11832.57" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">영수증 SHA 대조</text>
</g>
<!-- govern&#45;&gt;deliverydir -->
<g id="edge40" class="edge">
<title>govern&#45;&gt;deliverydir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M9980.05,-1078.78C10708.96,-1068.47 13621.55,-1021.97 14020.02,-932 14116.22,-910.28 14217.59,-867.9 14298.86,-828.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="14305.47,-825.35 14300.2,-831.67 14304.51,-826.38 14298.94,-829.09 14298.72,-828.64 14298.51,-828.19 14304.07,-825.48 14297.25,-825.6 14305.47,-825.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="14145.89,-898.5 14145.89,-923.5 14297.89,-923.5 14297.89,-898.5 14145.89,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="14145.89" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">통과 후 이동은 사람 손</text>
</g>
<!-- resume&#45;&gt;runner -->
<g id="edge41" class="edge">
<title>resume&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7615.02,-992.11C7615.02,-945.55 7615.02,-888.39 7615.02,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7617.65,-840.49 7615.02,-832.99 7612.4,-840.49 7617.65,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7615.02,-898.5 7615.02,-923.5 7763.02,-923.5 7763.02,-898.5 7615.02,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="7615.02" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">대상 작업만 다시 실행</text>
</g>
<!-- eta&#45;&gt;workdir -->
<g id="edge42" class="edge">
<title>eta&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8659.98,-1006.73C8678.26,-1000.77 8696.85,-995.65 8715.02,-992 9245.78,-885.31 13060.07,-1056.11 13587.02,-932 13688.41,-908.12 13742.67,-918.24 13798.02,-830 13840.54,-762.23 13850.01,-710.81 13798.02,-650 13630.33,-453.86 12836.42,-421.08 12482.27,-416.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12482.48,-413.72 12474.95,-416.25 12482.41,-418.97 12482.48,-413.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="13833.55,-727.5 13833.55,-752.5 14061.55,-752.5 14061.55,-727.5 13833.55,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="13833.55" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">이전 목록·성공·재제작 이력을 읽음</text>
</g>
<!-- scan&#45;&gt;policy -->
<g id="edge44" class="edge">
<title>scan&#45;&gt;policy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4259.77,-1011.05C4278.26,-1004.19 4296.94,-997.68 4315.02,-992 4635.8,-891.23 5020.95,-812.75 5239.93,-771.97"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5240.36,-774.56 5247.26,-770.61 5239.4,-769.4 5240.36,-774.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4673.65,-898.5 4673.65,-923.5 4873.65,-923.5 4873.65,-898.5 4673.65,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="4673.65" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간 판독 요청(승인된 폴더만)</text>
</g>
<!-- scan&#45;&gt;editor -->
<g id="edge43" class="edge">
<title>scan&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4259.98,-1006.74C4278.26,-1000.78 4296.85,-995.66 4315.02,-992 4823.42,-889.66 8464.19,-960.08 8982.02,-932 9456.83,-906.26 9590.75,-963.83 10047.02,-830 10048.12,-829.68 10049.21,-829.35 10050.31,-829.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10050.98,-831.56 10057.31,-826.76 10049.37,-826.56 10050.98,-831.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9785.63,-898.5 9785.63,-923.5 9888.63,-923.5 9888.63,-898.5 9785.63,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="9785.63" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간 판독 과제</text>
</g>
<!-- scan&#45;&gt;legacyfiles -->
<g id="edge45" class="edge">
<title>scan&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4259.96,-1006.68C4278.25,-1000.73 4296.84,-995.63 4315.02,-992 5006.43,-854.05 9971.7,-1084.57 10660.02,-932 10673.79,-928.95 10799.45,-871.48 10909.76,-820.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10910.58,-822.89 10916.28,-817.36 10908.37,-818.13 10910.58,-822.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10751.27,-898.5 10751.27,-923.5 10929.27,-923.5 10929.27,-898.5 10751.27,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="10751.27" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">색인·구간 결과·merge.json</text>
</g>
<!-- author&#45;&gt;policy -->
<g id="edge46" class="edge">
<title>author&#45;&gt;policy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5415.02,-992.11C5415.02,-945.55 5415.02,-888.39 5415.02,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5417.65,-840.49 5415.02,-832.99 5412.4,-840.49 5417.65,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5415.02,-898.5 5415.02,-923.5 5599.02,-923.5 5599.02,-898.5 5415.02,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="5415.02" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음 요청(작업본·비공개만)</text>
</g>
<!-- author&#45;&gt;jobfiles -->
<g id="edge47" class="edge">
<title>author&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5579.96,-1006.67C5598.25,-1000.72 5616.84,-995.62 5635.02,-992 6001.99,-918.89 12005.45,-1016.25 12370.02,-932 12412.25,-922.24 12418.79,-908.41 12458.02,-890 12507.53,-866.77 12561.42,-841.79 12610.76,-819.04"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12611.77,-821.46 12617.49,-815.94 12609.58,-816.69 12611.77,-821.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="12458.02,-898.5 12458.02,-923.5 12640.02,-923.5 12640.02,-898.5 12458.02,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="12458.02" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">확정 경계 (계획 입력 JSON)</text>
</g>
<!-- report&#45;&gt;legacyfiles -->
<g id="edge48" class="edge">
<title>report&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4699.97,-1006.68C4718.25,-1000.73 4736.84,-995.63 4755.02,-992 4924.22,-958.22 10816.39,-1017.91 10966.02,-932 11001.38,-911.7 11026.96,-875.67 11044.82,-840.32"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="11047.17,-841.49 11048.09,-833.6 11042.45,-839.19 11047.17,-841.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="11010.8,-898.5 11010.8,-923.5 11209.8,-923.5 11209.8,-898.5 11010.8,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="11010.8" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">timeline.md/json · status.json</text>
</g>
<!-- gate&#45;&gt;jobfiles -->
<g id="edge49" class="edge">
<title>gate&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8219.98,-1006.75C8238.27,-1000.79 8256.85,-995.67 8275.02,-992 8514.23,-943.75 12455.64,-1053.92 12667.02,-932 12702.34,-911.63 12727.91,-875.58 12745.77,-840.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12748.13,-841.42 12749.05,-833.53 12743.41,-839.12 12748.13,-841.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="12711.76,-898.5 12711.76,-923.5 12866.76,-923.5 12866.76,-898.5 12711.76,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="12711.76" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">편집안 검사·admission</text>
</g>
<!-- analysis&#45;&gt;flows -->
<g id="edge50" class="edge">
<title>analysis&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M410.03,-777.37C296.48,-811.93 153.83,-876.39 83.02,-992 27.04,-1083.42 15.72,-1149.76 83.02,-1233.2 172.91,-1344.62 2302.92,-1410.76 2926.81,-1427.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2926.64,-1430.41 2934.21,-1427.99 2926.79,-1425.16 2926.64,-1430.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="83.02,-1069.5 83.02,-1094.5 246.02,-1094.5 246.02,-1069.5 83.02,-1069.5"/>
<text xml:space="preserve" text-anchor="start" x="83.02" y="-1080.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">AI 단계에 조합한 지시문</text>
</g>
<!-- templates&#45;&gt;flows -->
<g id="edge51" class="edge">
<title>templates&#45;&gt;flows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M850.2,-810.69C831.73,-817.6 813.07,-824.19 795.02,-830 583.5,-898.07 442.57,-805.33 322.02,-992 263.87,-1082.05 250.3,-1153.53 322.02,-1233.2 409.55,-1330.42 2336.59,-1405.62 2926.77,-1426.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2926.46,-1429.05 2934.04,-1426.69 2926.64,-1423.8 2926.46,-1429.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="322.02,-1069.5 322.02,-1094.5 355.02,-1094.5 355.02,-1069.5 322.02,-1069.5"/>
<text xml:space="preserve" text-anchor="start" x="322.02" y="-1080.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- listenswitch&#45;&gt;agy -->
<g id="edge52" class="edge">
<title>listenswitch&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1585.24,-325.06C1613.75,-309.24 1644.55,-294.73 1675.02,-285 2053.22,-164.28 3255.76,-112.16 3708.95,-96.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3708.76,-99.09 3716.17,-96.21 3708.58,-93.84 3708.76,-99.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1850.95,-240 1850.95,-265 2062.95,-265 2062.95,-240 1850.95,-240"/>
<text xml:space="preserve" text-anchor="start" x="1850.95" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">on 일 때만 청음 요청 (agy 풀 16)</text>
</g>
<!-- ff&#45;&gt;pools -->
<g id="edge53" class="edge">
<title>ff&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2213.92,-650.1C2155.12,-606.94 2084.42,-555.04 2024.55,-511.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2026.22,-509.05 2018.62,-506.73 2023.11,-513.28 2026.22,-509.05"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2128.22,-565 2128.22,-590 2320.22,-590 2320.22,-565 2128.22,-565"/>
<text xml:space="preserve" text-anchor="start" x="2128.22" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">cpu 풀 칸을 스레드 수만큼 쥠</text>
</g>
<!-- runner&#45;&gt;failure -->
<g id="edge54" class="edge">
<title>runner&#45;&gt;failure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7450.28,-730.85C7119.57,-711.81 6352.94,-654.15 5727.02,-505 5702.96,-499.27 5678,-491.98 5653.59,-484.06"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5654.73,-481.67 5646.78,-481.82 5653.09,-486.66 5654.73,-481.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6135.13,-565 6135.13,-590 6329.13,-590 6329.13,-565 6135.13,-565"/>
<text xml:space="preserve" text-anchor="start" x="6135.13" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">단계 실패 분류와 재시도 판단</text>
</g>
<!-- runner&#45;&gt;workdir -->
<g id="edge55" class="edge">
<title>runner&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7779.75,-725.61C8002.5,-707.65 8412.15,-675.11 8762.02,-650 10060.34,-556.83 11626.88,-458.44 12139.6,-426.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="12139.69,-429.22 12147.01,-426.13 12139.36,-423.98 12139.69,-429.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9932.88,-565 9932.88,-590 10097.88,-590 10097.88,-565 9932.88,-565"/>
<text xml:space="preserve" text-anchor="start" x="9932.88" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">이벤트·상태·산출물 기록</text>
</g>
<!-- policy&#45;&gt;claude -->
<g id="edge56" class="edge">
<title>policy&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5579.97,-731.59C6392.71,-694.99 9936.74,-533.99 10047.02,-505 10048.11,-504.71 10049.2,-504.42 10050.29,-504.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="10050.73,-506.73 10057.19,-502.1 10049.26,-501.69 10050.73,-506.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8991.56,-565 8991.56,-590 9108.56,-590 9108.56,-565 8991.56,-565"/>
<text xml:space="preserve" text-anchor="start" x="8991.56" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">역할별 모델 호출</text>
</g>
<!-- policy&#45;&gt;agy -->
<g id="edge58" class="edge">
<title>policy&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5579.6,-719.6C5661.47,-700.7 5753.51,-663.44 5804.02,-590 5868.4,-496.4 6325.17,-770.21 5699.02,-285 5570.94,-185.75 4489.02,-121.26 4059.12,-99.34"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4059.42,-96.72 4051.79,-98.97 4059.15,-101.97 4059.42,-96.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5964.67,-402.5 5964.67,-427.5 6048.67,-427.5 6048.67,-402.5 5964.67,-402.5"/>
<text xml:space="preserve" text-anchor="start" x="5964.67" y="-413.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음(listen)</text>
</g>
<!-- policy&#45;&gt;gpt -->
<g id="edge57" class="edge">
<title>policy&#45;&gt;gpt</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5250.15,-728.06C4968.41,-709.69 4376.16,-672.44 3875.02,-650 3090.26,-614.87 1102.64,-705.18 343.02,-505 341.94,-504.71 340.85,-504.42 339.76,-504.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="340.79,-501.69 332.86,-502.09 339.32,-506.72 340.79,-501.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="858.4,-565 858.4,-590 947.4,-590 947.4,-565 858.4,-565"/>
<text xml:space="preserve" text-anchor="start" x="858.4" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">명시 선택 시</text>
</g>
<!-- flows&#45;&gt;intake -->
<g id="edge1" class="edge">
<title>flows&#45;&gt;intake</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3126.95,-1343.63C3143.66,-1294.18 3164.52,-1232.46 3181.74,-1181.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3184.14,-1182.59 3184.06,-1174.65 3179.17,-1180.91 3184.14,-1182.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3159.56,-1249.7 3159.56,-1274.7 3367.56,-1274.7 3367.56,-1249.7 3159.56,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="3159.56" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">영상 확인과 URL 시작 시각 정리</text>
</g>
<!-- flows&#45;&gt;profiles -->
<g id="edge2" class="edge">
<title>flows&#45;&gt;profiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2937.15,-1422.08C2610.29,-1400.85 1842.14,-1348.21 1199.02,-1283.2 1019.02,-1265 964.28,-1297.12 795.02,-1233.2 759.18,-1219.66 723.5,-1199.16 691.62,-1177.61"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="693.34,-1175.61 685.67,-1173.53 690.37,-1179.93 693.34,-1175.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1199.02,-1249.7 1199.02,-1274.7 1232.02,-1274.7 1232.02,-1249.7 1199.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="1199.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;render -->
<g id="edge3" class="edge">
<title>flows&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3256.71,-1359.42C3302.37,-1336.73 3351.53,-1310.46 3395.02,-1283.2 3444.9,-1251.94 3496.86,-1213.3 3541.11,-1178.33"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3542.67,-1180.45 3546.91,-1173.73 3539.4,-1176.34 3542.67,-1180.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3454.71,-1249.7 3454.71,-1274.7 3659.71,-1274.7 3659.71,-1249.7 3454.71,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="3454.71" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">검사 통과 후 검토용(draft) 렌더</text>
</g>
<!-- flows&#45;&gt;queue -->
<g id="edge4" class="edge">
<title>flows&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3256.77,-1433C3664.13,-1432.89 4773.97,-1419.02 5686.02,-1283.2 5764.28,-1271.55 5780.52,-1251.08 5859.02,-1241.2 5895.19,-1236.65 6480.27,-1244.17 6515.02,-1233.2 6553.14,-1221.17 6590.6,-1200.15 6623.49,-1177.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6624.63,-1179.98 6629.27,-1173.54 6621.62,-1175.68 6624.63,-1179.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5859.02,-1241.2 5859.02,-1283.2 6022.02,-1283.2 6022.02,-1241.2 5859.02,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="5859.02" y="-1269.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTO_PRODUCE=1이면</text>
<text xml:space="preserve" text-anchor="start" x="5859.02" y="-1252.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">새 편을 대기열에 등록</text>
</g>
<!-- flows&#45;&gt;reportexport -->
<g id="edge5" class="edge">
<title>flows&#45;&gt;reportexport</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2937.07,-1419.29C2658.75,-1396.22 2067.52,-1344.56 1570.02,-1283.2 1420.62,-1264.77 1375.18,-1288.14 1235.02,-1233.2 1199.75,-1219.37 1164.52,-1199.01 1132.92,-1177.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1134.71,-1175.76 1127.04,-1173.69 1131.75,-1180.09 1134.71,-1175.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1570.02,-1249.7 1570.02,-1274.7 1687.02,-1274.7 1687.02,-1249.7 1570.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="1570.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">보고서 본문 작성</text>
</g>
<!-- flows&#45;&gt;drive -->
<g id="edge6" class="edge">
<title>flows&#45;&gt;drive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3257.02,-1413.12C3671.91,-1363.63 4750.64,-1234.85 4755.02,-1233.2 4790.89,-1219.73 4826.59,-1199.25 4858.46,-1177.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4859.72,-1180.03 4864.42,-1173.62 4856.75,-1175.7 4859.72,-1180.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4687.62,-1249.7 4687.62,-1274.7 4720.62,-1274.7 4720.62,-1249.7 4687.62,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="4687.62" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;youtubeshare -->
<g id="edge7" class="edge">
<title>flows&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3257.03,-1418.33C3551.96,-1392.63 4201.19,-1335.48 4748.02,-1283.2 4933.01,-1265.51 4978.52,-1252.12 5164.02,-1241.2 5190.15,-1239.66 5610.09,-1241.13 5635.02,-1233.2 5673.01,-1221.12 5710.36,-1200.14 5743.19,-1177.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5744.3,-1180.06 5748.95,-1173.61 5741.3,-1175.75 5744.3,-1180.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5164.02,-1249.7 5164.02,-1274.7 5197.02,-1274.7 5197.02,-1249.7 5164.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="5164.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;googleauth -->
<g id="edge8" class="edge">
<title>flows&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3256.79,-1433.03C3755.33,-1434 5326.13,-1424.75 6617.02,-1283.2 6722.93,-1271.59 6747.35,-1254.71 6853.02,-1241.2 6898.13,-1235.43 6912.13,-1248.31 6955.02,-1233.2 6991.66,-1220.3 7027.94,-1199.69 7060.15,-1177.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7061.51,-1180.08 7066.2,-1173.66 7058.53,-1175.75 7061.51,-1180.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6853.02,-1249.7 6853.02,-1274.7 6886.02,-1274.7 6886.02,-1249.7 6853.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="6853.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;finish -->
<g id="edge9" class="edge">
<title>flows&#45;&gt;finish</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2937.06,-1419.32C2615.57,-1391.88 1902.38,-1322.79 1675.02,-1233.2 1639.77,-1219.31 1604.55,-1198.92 1572.95,-1177.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1574.74,-1175.67 1567.07,-1173.61 1571.78,-1180.01 1574.74,-1175.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1843.05,-1249.7 1843.05,-1274.7 2056.05,-1274.7 2056.05,-1249.7 1843.05,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="1843.05" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">plan_finish &#45;&#45;listen &#45;&#45;wait&#45;quota</text>
</g>
<!-- flows&#45;&gt;fix -->
<g id="edge10" class="edge">
<title>flows&#45;&gt;fix</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3015.35,-1343.63C2969.09,-1293.46 2911.18,-1230.66 2863.8,-1179.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2865.95,-1177.74 2858.94,-1174 2862.09,-1181.3 2865.95,-1177.74"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2955.3,-1249.7 2955.3,-1274.7 3055.3,-1274.7 3055.3,-1249.7 2955.3,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="2955.3" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">고치기 지시문</text>
</g>
<!-- flows&#45;&gt;contact -->
<g id="edge11" class="edge">
<title>flows&#45;&gt;contact</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2937.28,-1388.62C2766.55,-1343.9 2487.28,-1276.1 2242.02,-1241.2 2214.03,-1237.22 2141.77,-1242.39 2115.02,-1233.2 2078.09,-1220.51 2041.58,-1199.84 2009.23,-1177.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2010.82,-1175.75 2003.16,-1173.65 2007.83,-1180.07 2010.82,-1175.75"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2478.97,-1249.7 2478.97,-1274.7 2550.97,-1274.7 2550.97,-1249.7 2478.97,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="2478.97" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">장면 시트</text>
</g>
<!-- flows&#45;&gt;joiner -->
<g id="edge12" class="edge">
<title>flows&#45;&gt;joiner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2937.01,-1361.09C2841.39,-1320.97 2716.59,-1272.71 2602.02,-1241.2 2581.59,-1235.58 2574.67,-1241.13 2555.02,-1233.2 2520.09,-1219.09 2485.11,-1198.75 2453.65,-1177.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2455.48,-1175.64 2447.8,-1173.59 2452.52,-1179.98 2455.48,-1175.64"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2726.92,-1249.7 2726.92,-1274.7 2759.92,-1274.7 2759.92,-1249.7 2726.92,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="2726.92" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- flows&#45;&gt;reframe -->
<g id="edge13" class="edge">
<title>flows&#45;&gt;reframe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M3256.97,-1426.14C3611.45,-1411.58 4489.58,-1369.27 5220.02,-1283.2 5333.22,-1269.86 5359.49,-1251.32 5473.02,-1241.2 5506.34,-1238.23 6043.13,-1243.28 6075.02,-1233.2 6113.19,-1221.13 6150.7,-1200.06 6183.64,-1177.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6189.47,-1173.37 6185.25,-1180.43 6188.68,-1174.53 6183.6,-1178.07 6183.32,-1177.66 6183.03,-1177.25 6188.11,-1173.71 6181.39,-1174.89 6189.47,-1173.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5473.02,-1241.2 5473.02,-1283.2 5663.02,-1283.2 5663.02,-1241.2 5473.02,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="5473.02" y="-1269.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">오버워치의 기존 가로 편집안</text>
<text xml:space="preserve" text-anchor="start" x="5473.02" y="-1252.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 세로 창 방식으로 바꿀 때</text>
</g>
<!-- operator&#45;&gt;render -->
<g id="edge14" class="edge">
<title>operator&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6589.66,-1343.3C6530.2,-1303.76 6454.88,-1261.59 6380.02,-1241.2 6312.89,-1222.91 3941.48,-1253.84 3875.02,-1233.2 3836.75,-1221.31 3799.18,-1200.26 3766.22,-1177.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3768.08,-1175.71 3760.43,-1173.56 3765.07,-1180.01 3768.08,-1175.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6485.75,-1249.7 6485.75,-1274.7 6589.75,-1274.7 6589.75,-1249.7 6485.75,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="6485.75" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">등급 선택·실행</text>
</g>
<!-- operator&#45;&gt;googleauth -->
<g id="edge15" class="edge">
<title>operator&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M6826.03,-1343.4C6893.83,-1292.82 6978.76,-1229.44 7047.87,-1177.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7053.83,-1173.43 7049.84,-1180.62 7053.08,-1174.61 7048.12,-1178.31 7047.82,-1177.91 7047.52,-1177.51 7052.48,-1173.81 7045.8,-1175.21 7053.83,-1173.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6955.06,-1241.2 6955.06,-1283.2 7086.06,-1283.2 7086.06,-1241.2 6955.06,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="6955.06" y="-1269.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">필요한 계정과 채널</text>
<text xml:space="preserve" text-anchor="start" x="6955.06" y="-1252.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 골라 구글 승인</text>
</g>
<!-- indep&#45;&gt;govern -->
<g id="edge16" class="edge">
<title>indep&#45;&gt;govern</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M14358.17,-1420.33C13642.59,-1367.2 10735.97,-1151.38 9990.12,-1096"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9990.52,-1093.4 9982.85,-1095.46 9990.14,-1098.63 9990.52,-1093.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="12448.1,-1249.7 12448.1,-1274.7 12545.1,-1274.7 12545.1,-1249.7 12448.1,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="12448.1" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">RECEIPT.json</text>
</g>
<!-- joined&#45;&gt;youtubeshare -->
<g id="edge17" class="edge">
<title>joined&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M10563.86,-830.77C10520.36,-869.74 10464.3,-911.16 10405.02,-932 10178.06,-1011.78 6310.85,-944.41 6075.02,-992 6060.12,-995.01 6044.93,-999 6029.86,-1003.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6029.22,-1001.08 6022.87,-1005.84 6030.81,-1006.08 6029.22,-1001.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="10480.52,-898.5 10480.52,-923.5 10633.52,-923.5 10633.52,-898.5 10480.52,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="10480.52" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">MP4·편 시작 시각 제공</text>
</g>
<!-- board&#45;&gt;queue -->
<g id="edge18" class="edge">
<title>board&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8335.16,-1405.51C8078.32,-1363.66 7557.48,-1283.09 7113.02,-1241.2 7078.02,-1237.9 6988.34,-1244.42 6955.02,-1233.2 6917.81,-1220.67 6881.08,-1199.92 6848.6,-1177.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6850.15,-1175.67 6842.49,-1173.56 6847.16,-1179.99 6850.15,-1175.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7455.38,-1249.7 7455.38,-1274.7 7687.38,-1274.7 7687.38,-1249.7 7455.38,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="7455.38" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">30초마다 빈자리 확인 · 대기열 조작</text>
</g>
<!-- board&#45;&gt;resume -->
<g id="edge19" class="edge">
<title>board&#45;&gt;resume</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8335.3,-1398.57C8198.39,-1366.37 7998.07,-1311.14 7835.02,-1233.2 7802.61,-1217.7 7769.6,-1197.78 7739.35,-1177.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7741.09,-1175.54 7733.4,-1173.52 7738.15,-1179.89 7741.09,-1175.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7938.32,-1249.7 7938.32,-1274.7 8128.32,-1274.7 8128.32,-1249.7 7938.32,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="7938.32" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">주기적으로 실행기 유실 확인</text>
</g>
<!-- board&#45;&gt;eta -->
<g id="edge20" class="edge">
<title>board&#45;&gt;eta</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8495.02,-1343.63C8495.02,-1294.39 8495.02,-1232.97 8495.02,-1182.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="8497.65,-1182.31 8495.02,-1174.81 8492.4,-1182.31 8497.65,-1182.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="8495.02,-1249.7 8495.02,-1274.7 8598.02,-1274.7 8598.02,-1249.7 8495.02,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="8495.02" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">예상 시간 요청</text>
</g>
<!-- board&#45;&gt;stepcards -->
<g id="edge21" class="edge">
<title>board&#45;&gt;stepcards</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8654.75,-1398.57C8791.65,-1366.37 8991.98,-1311.14 9155.02,-1233.2 9187.44,-1217.7 9220.45,-1197.78 9250.7,-1177.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="9251.9,-1179.89 9256.64,-1173.52 9248.96,-1175.54 9251.9,-1179.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="9121.37,-1249.7 9121.37,-1274.7 9257.37,-1274.7 9257.37,-1249.7 9121.37,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="9121.37" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">흐름·단계 설명 표시</text>
</g>
<!-- board&#45;&gt;runner -->
<g id="edge22" class="edge">
<title>board&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M8654.92,-1429.68C9627.91,-1412.95 14698.14,-1305.6 14287.02,-890 14233.06,-835.44 8838.69,-833.39 8762.02,-830 8416.89,-814.75 8014.53,-779.48 7789.82,-758.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7790.32,-755.61 7782.6,-757.52 7789.82,-760.84 7790.32,-755.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="14258.49,-1069.5 14258.49,-1094.5 14440.49,-1094.5 14440.49,-1069.5 14258.49,-1069.5"/>
<text xml:space="preserve" text-anchor="start" x="14258.49" y="-1080.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 실행·재시도·재개 요청</text>
</g>
</g>
</svg>
`;case`whoDoes`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="8212pt" height="1553pt"
 viewBox="0.00 0.00 8212.00 1553.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1538.25)">
<g id="clust1" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="252.3,-285 252.3,-1233.2 7372.3,-1233.2 7372.3,-285 252.3,-285"/>
<text xml:space="preserve" text-anchor="start" x="260.3" y="-1220.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- intake -->
<g id="node1" class="node">
<title>intake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="622.32,-1172 292.27,-1172 292.27,-992 622.32,-992 622.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="373.95" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 받기와 시각 보정</text>
<text xml:space="preserve" text-anchor="start" x="342.77" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_start · owh.intake.zero_start</text>
<text xml:space="preserve" text-anchor="start" x="336.01" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">URL에서 받은 파일의 시작 오프셋이 0.05</text>
<text xml:space="preserve" text-anchor="start" x="342.69" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">초를 넘으면 스트림을 그대로 복사해 0에</text>
<text xml:space="preserve" text-anchor="start" x="340.61" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">맞춤. 로컬 파일은 확인 후 작업 공간에 등</text>
<text xml:space="preserve" text-anchor="start" x="448.96" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록.</text>
</g>
<!-- gate -->
<g id="node2" class="node">
<title>gate</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1062.32,-1172 732.27,-1172 732.27,-992 1062.32,-992 1062.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="830.62" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집안 검사·잠금</text>
<text xml:space="preserve" text-anchor="start" x="789.63" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · semantic_cut ·</text>
<text xml:space="preserve" text-anchor="start" x="774.36" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,</text>
<text xml:space="preserve" text-anchor="start" x="781" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">admission_sha256 발급(PLAN 잠금)</text>
</g>
<!-- reportexport -->
<g id="node3" class="node">
<title>reportexport</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1612.32,-1172 1282.27,-1172 1282.27,-992 1612.32,-992 1612.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1375.06" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">제작 보고서 만들기</text>
<text xml:space="preserve" text-anchor="start" x="1367.09" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_report · Chrome</text>
<text xml:space="preserve" text-anchor="start" x="1322.69" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 기록·편·방송 타임라인을 읽어 HTML</text>
<text xml:space="preserve" text-anchor="start" x="1340.2" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과 PDF, 별도 타임라인 PDF를 만듦.</text>
</g>
<!-- drive -->
<g id="node4" class="node">
<title>drive</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="622.32,-830 292.27,-830 292.27,-650 622.32,-650 622.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="376.73" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 백업과 복원</text>
<text xml:space="preserve" text-anchor="start" x="379.98" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup · rclone</text>
<text xml:space="preserve" text-anchor="start" x="342.69" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전</text>
<text xml:space="preserve" text-anchor="start" x="340.61" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">송. 목록과 파일을 대조하고 백업·복원 기</text>
<text xml:space="preserve" text-anchor="start" x="428.13" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록을 남김.</text>
</g>
<!-- youtubeshare -->
<g id="node5" class="node">
<title>youtubeshare</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1200.32,-830 870.27,-830 870.27,-650 1200.32,-650 1200.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="971.4" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">유튜브 일부 공개</text>
<text xml:space="preserve" text-anchor="start" x="978.56" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.youtube_share</text>
<text xml:space="preserve" text-anchor="start" x="915.26" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하</text>
<text xml:space="preserve" text-anchor="start" x="917.77" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">고 일부 공개로 업로드. 동일 SHA는 기존</text>
<text xml:space="preserve" text-anchor="start" x="913.98" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">링크를 씀. upload/youtube.json에 기록.</text>
</g>
<!-- reframe -->
<g id="node6" class="node">
<title>reframe</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1640.32,-830 1310.27,-830 1310.27,-650 1640.32,-650 1640.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="1391.95" y="-788.8" font-family="Arial" font-size="20.00" fill="#f8fafc">오버워치 쇼츠 세로 창</text>
<text xml:space="preserve" text-anchor="start" x="1439.17" y="-767.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.reframe</text>
<text xml:space="preserve" text-anchor="start" x="1349.4" y="-746.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷</text>
<text xml:space="preserve" text-anchor="start" x="1354.02" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">마다 frame(cx 또는 path)을 더해 세로 편</text>
<text xml:space="preserve" text-anchor="start" x="1360.69" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">집안으로 바꿈. 한 창에 안 들어가는 대상</text>
<text xml:space="preserve" text-anchor="start" x="1356.93" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">은 unfit 으로 보고함. 원본 편집안은 안 고</text>
<text xml:space="preserve" text-anchor="start" x="1469.05" y="-674.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">침</text>
</g>
<!-- render -->
<g id="node7" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3812.32,-1172 3482.27,-1172 3482.27,-992 3812.32,-992 3812.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="3611.18" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="3534.57" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="3525.61" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="3554.36" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="3608.94" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- googleauth -->
<g id="node8" class="node">
<title>googleauth</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2052.32,-1172 1722.27,-1172 1722.27,-992 2052.32,-992 2052.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1803.95" y="-1130.8" font-family="Arial" font-size="20.00" fill="#f8fafc">구글 승인과 갱신 토큰</text>
<text xml:space="preserve" text-anchor="start" x="1769.52" y="-1109.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.google_token · macOS 로그인 키체인</text>
<text xml:space="preserve" text-anchor="start" x="1774.78" y="-1088.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="1774.78" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">키체인의 공용 토큰으로 갱신 시도. 공용</text>
<text xml:space="preserve" text-anchor="start" x="1767.27" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">도구는 기존 OAuth 클라이언트로 Drive·</text>
<text xml:space="preserve" text-anchor="start" x="1768.93" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 권한을 요청해 rclone 형식 파일을</text>
<text xml:space="preserve" text-anchor="start" x="1878.96" y="-1016.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">씀.</text>
</g>
<!-- govern -->
<g id="node9" class="node">
<title>govern</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="7332.32,-1172 7002.27,-1172 7002.27,-992 7332.32,-992 7332.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="7092.28" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">납품 직전 최종 판정</text>
<text xml:space="preserve" text-anchor="start" x="7081.66" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.publish_review.governed</text>
<text xml:space="preserve" text-anchor="start" x="7054.78" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부</text>
<text xml:space="preserve" text-anchor="start" x="7058.94" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">pass, 영수증 SHA 일치 확인. 호출은</text>
<text xml:space="preserve" text-anchor="start" x="7109.37" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">AGENTS.md 규약</text>
</g>
<!-- fix -->
<g id="node10" class="node">
<title>fix</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6012.32,-1172 5682.27,-1172 5682.27,-992 6012.32,-992 6012.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="5763.95" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HOLD 고치기 지시문</text>
<text xml:space="preserve" text-anchor="start" x="5800.68" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_fix</text>
<text xml:space="preserve" text-anchor="start" x="5719.33" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목</text>
<text xml:space="preserve" text-anchor="start" x="5733.94" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록으로 고치기 AI 지시문을 만듦. 재검사</text>
<text xml:space="preserve" text-anchor="start" x="5730.6" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가 또 걸리면 같은 실행에서 최대 3회까지</text>
<text xml:space="preserve" text-anchor="start" x="5820.21" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">다시 고침</text>
</g>
<!-- profiles -->
<g id="node11" class="node">
<title>profiles</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2932.32,-1172 2602.27,-1172 2602.27,-992 2932.32,-992 2932.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2667.28" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">콘텐츠 프로필과 화면 배치</text>
<text xml:space="preserve" text-anchor="start" x="2639.4" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.profiles · owh.workspace · owh.signals</text>
<text xml:space="preserve" text-anchor="start" x="2649.36" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">overwatch(게임), mixed(섞임), talk(저</text>
<text xml:space="preserve" text-anchor="start" x="2652.28" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">챗). 분석은 프로필과 방송 설명을 요구하</text>
<text xml:space="preserve" text-anchor="start" x="2656.86" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">며 프로필마다 화면 배치의 필수 영역을</text>
<text xml:space="preserve" text-anchor="start" x="2752.71" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">확인.</text>
</g>
<!-- author -->
<g id="node12" class="node">
<title>author</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5572.32,-1172 5242.27,-1172 5242.27,-992 5572.32,-992 5572.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="5340.62" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">후보 → 경계 확정</text>
<text xml:space="preserve" text-anchor="start" x="5294.22" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.source_author · story_assembly ·</text>
<text xml:space="preserve" text-anchor="start" x="5296.86" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를</text>
<text xml:space="preserve" text-anchor="start" x="5348.95" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">줌. 이음새 결정 대조</text>
</g>
<!-- resume -->
<g id="node13" class="node">
<title>resume</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2492.32,-1172 2162.27,-1172 2162.27,-992 2492.32,-992 2492.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2243.95" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">멈춘 실행기 자동 재개</text>
<text xml:space="preserve" text-anchor="start" x="2196.53" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</text>
<text xml:space="preserve" text-anchor="start" x="2212.68" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기</text>
<text xml:space="preserve" text-anchor="start" x="2208.51" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록에서 120초 유예 후 같은 단계 최대 3회</text>
<text xml:space="preserve" text-anchor="start" x="2250.2" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재개. 사람 대기·취소 제외.</text>
</g>
<!-- finish -->
<g id="node14" class="node">
<title>finish</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3372.32,-1172 3042.27,-1172 3042.27,-992 3372.32,-992 3372.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="3160.07" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">마무리·청음</text>
<text xml:space="preserve" text-anchor="start" x="3162.49" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.plan_finish</text>
<text xml:space="preserve" text-anchor="start" x="3084.36" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해</text>
<text xml:space="preserve" text-anchor="start" x="3109.35" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시 핀 → 검사. 종료 코드 0 통과, 2</text>
<text xml:space="preserve" text-anchor="start" x="3085.61" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">HOLD(편집안을 고쳐 다시), 3 청음 한도·</text>
<text xml:space="preserve" text-anchor="start" x="3090.6" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">연결, 4 청음 주간 예약선, 1 그 밖의 실패</text>
</g>
<!-- contact -->
<g id="node15" class="node">
<title>contact</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5132.32,-1172 4802.27,-1172 4802.27,-992 5132.32,-992 5132.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4931.18" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">장면 시트</text>
<text xml:space="preserve" text-anchor="start" x="4913.09" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.contact_sheet</text>
<text xml:space="preserve" text-anchor="start" x="4854.36" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일</text>
<text xml:space="preserve" text-anchor="start" x="4866.85" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">최대 60). 효과·태그·확대마다 1장</text>
</g>
<!-- joiner -->
<g id="node16" class="node">
<title>joiner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4252.32,-1172 3922.27,-1172 3922.27,-992 4252.32,-992 4252.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4031.73" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">범퍼 넣어 잇기</text>
<text xml:space="preserve" text-anchor="start" x="4037.07" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
<text xml:space="preserve" text-anchor="start" x="3972.69" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목</text>
<text xml:space="preserve" text-anchor="start" x="3993.53" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">범퍼를 붙임. 기본은 스트림 복사,</text>
<text xml:space="preserve" text-anchor="start" x="3963.31" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">REENCODE=1이면 전체 인코딩. 쇼츠 통</text>
<text xml:space="preserve" text-anchor="start" x="4028.95" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">합은 세로 편을 모음.</text>
</g>
<!-- queue -->
<g id="node17" class="node">
<title>queue</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4692.32,-1172 4362.27,-1172 4362.27,-992 4692.32,-992 4692.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="4463.4" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">동시 제작 대기열</text>
<text xml:space="preserve" text-anchor="start" x="4412.75" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_start · owh.pipeline.board</text>
<text xml:space="preserve" text-anchor="start" x="4405.99" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를</text>
<text xml:space="preserve" text-anchor="start" x="4393.94" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">관리. OWH_MAX_DRAFTS 코드 기본 3개,</text>
<text xml:space="preserve" text-anchor="start" x="4404.35" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">macOS 설치 스크립트 기본 8개. 작업판은</text>
<text xml:space="preserve" text-anchor="start" x="4456.44" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">30초마다 빈자리를 채움.</text>
</g>
<!-- eta -->
<g id="node18" class="node">
<title>eta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6452.32,-1172 6122.27,-1172 6122.27,-992 6452.32,-992 6452.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="6220.62" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편 제작 예상 시간</text>
<text xml:space="preserve" text-anchor="start" x="6240.32" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.eta</text>
<text xml:space="preserve" text-anchor="start" x="6172.69" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로</text>
<text xml:space="preserve" text-anchor="start" x="6170.61" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">남은 시간을 추정. 편 목록 전에는 영상 길</text>
<text xml:space="preserve" text-anchor="start" x="6195.61" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이와 이전 목록으로 편수를 추정.</text>
</g>
<!-- stepcards -->
<g id="node19" class="node">
<title>stepcards</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="6892.32,-1172 6562.27,-1172 6562.27,-992 6892.32,-992 6892.32,-1172"/>
<text xml:space="preserve" text-anchor="start" x="6671.73" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">단계 설명 카드</text>
<text xml:space="preserve" text-anchor="start" x="6598.31" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">GET /api/step&#45;doc · owh/pipeline/step_docs/</text>
<text xml:space="preserve" text-anchor="start" x="6602.69" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작</text>
<text xml:space="preserve" text-anchor="start" x="6603.52" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">업은 STEPS나 KIND로 정한 설명을 우선.</text>
</g>
<!-- focus -->
<g id="node20" class="node">
<title>focus</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4118.32,-830 3788.27,-830 3788.27,-650 4118.32,-650 4118.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="3875.5" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">세로 쇼츠 한 칸 초점</text>
<text xml:space="preserve" text-anchor="start" x="3830.46" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</text>
<text xml:space="preserve" text-anchor="start" x="3832.02" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,</text>
<text xml:space="preserve" text-anchor="start" x="3836.61" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지정 구간의 캔버스·채팅·아바타 등 눈여</text>
<text xml:space="preserve" text-anchor="start" x="3853.28" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">겨볼 대상 하나를 가운데 칸에 표시.</text>
</g>
<!-- analysis -->
<g id="node21" class="node">
<title>analysis</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2520.32,-830 2190.27,-830 2190.27,-650 2520.32,-650 2520.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="2274.73" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 분석 지시문</text>
<text xml:space="preserve" text-anchor="start" x="2313.75" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.analyze ·</text>
<text xml:space="preserve" text-anchor="start" x="2238.61" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라</text>
<text xml:space="preserve" text-anchor="start" x="2232.36" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인·방송 층·구간 후보·편 목록에 사용할 지</text>
<text xml:space="preserve" text-anchor="start" x="2319.87" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시문을 만듦.</text>
</g>
<!-- templates -->
<g id="node22" class="node">
<title>templates</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2960.32,-830 2630.27,-830 2630.27,-650 2960.32,-650 2960.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="2714.73" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 제작 지시문</text>
<text xml:space="preserve" text-anchor="start" x="2731.34" y="-740.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.author_templates</text>
<text xml:space="preserve" text-anchor="start" x="2678.61" y="-719.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카</text>
<text xml:space="preserve" text-anchor="start" x="2716.12" y="-701.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드와 세로 배치 안내를 조합.</text>
</g>
<!-- policy -->
<g id="node23" class="node">
<title>policy</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5572.32,-830 5242.27,-830 5242.27,-650 5572.32,-650 5572.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="5348.95" y="-761.8" font-family="Arial" font-size="20.00" fill="#f8fafc">모델 선택·호출</text>
<text xml:space="preserve" text-anchor="start" x="5311.91" y="-740.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.model_policy · provider_run</text>
<text xml:space="preserve" text-anchor="start" x="5292.69" y="-719.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호</text>
<text xml:space="preserve" text-anchor="start" x="5322.27" y="-701.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">출해 영수증을 stdout 으로 냄</text>
</g>
<!-- runner -->
<g id="node24" class="node">
<title>runner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2080.32,-830 1750.27,-830 1750.27,-650 2080.32,-650 2080.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="1870.84" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 실행기</text>
<text xml:space="preserve" text-anchor="start" x="1858.57" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.runner</text>
<text xml:space="preserve" text-anchor="start" x="1798.61" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와</text>
<text xml:space="preserve" text-anchor="start" x="1802.78" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">분기를 진행. 상태와 산출물을 작업 기록</text>
<text xml:space="preserve" text-anchor="start" x="1892.38" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에 남김.</text>
</g>
<!-- listenswitch -->
<g id="node25" class="node">
<title>listenswitch</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3345.32,-505 3015.27,-505 3015.27,-325 3345.32,-325 3345.32,-505"/>
<text xml:space="preserve" text-anchor="start" x="3135.84" y="-463.8" font-family="Arial" font-size="20.00" fill="#f8fafc">청음 스위치</text>
<text xml:space="preserve" text-anchor="start" x="3057.83" y="-442.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</text>
<text xml:space="preserve" text-anchor="start" x="3061.93" y="-421.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미</text>
<text xml:space="preserve" text-anchor="start" x="3063.6" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청음으로 적은 검토용 영상을 만듦. on 이</text>
<text xml:space="preserve" text-anchor="start" x="3130.29" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">면 한도가 막힐 때</text>
<text xml:space="preserve" text-anchor="start" x="3055.25" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">agy.unheard(allow·wait)를 따름. 공개용</text>
<text xml:space="preserve" text-anchor="start" x="3082.36" y="-349.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">렌더는 어느 쪽이든 사람 청음 필요</text>
</g>
<!-- ff -->
<g id="node26" class="node">
<title>ff</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4558.32,-830 4228.27,-830 4228.27,-650 4558.32,-650 4558.32,-830"/>
<text xml:space="preserve" text-anchor="start" x="4343.28" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ffmpeg 통로</text>
<text xml:space="preserve" text-anchor="start" x="4375.96" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.ff</text>
<text xml:space="preserve" text-anchor="start" x="4267.84" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스</text>
<text xml:space="preserve" text-anchor="start" x="4289.52" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.</text>
<text xml:space="preserve" text-anchor="start" x="4291.4" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">OWH_POOL=off 면 풀 없이 실행</text>
</g>
<!-- failure -->
<g id="node27" class="node">
<title>failure</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2080.32,-505 1750.27,-505 1750.27,-325 2080.32,-325 2080.32,-505"/>
<text xml:space="preserve" text-anchor="start" x="1823.61" y="-445.8" font-family="Arial" font-size="20.00" fill="#f8fafc">실패 분류와 단계 재시도</text>
<text xml:space="preserve" text-anchor="start" x="1803.29" y="-424.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.failure · failure_rules.json</text>
<text xml:space="preserve" text-anchor="start" x="1802.78" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의</text>
<text xml:space="preserve" text-anchor="start" x="1804.86" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재시도 설정과 일시 실패 정책으로 다시</text>
<text xml:space="preserve" text-anchor="start" x="1873.62" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행할지 결정.</text>
</g>
<!-- pools -->
<g id="node28" class="node">
<title>pools</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4120.32,-505 3790.27,-505 3790.27,-325 4120.32,-325 4120.32,-505"/>
<text xml:space="preserve" text-anchor="start" x="3927.51" y="-454.8" font-family="Arial" font-size="20.00" fill="#f8fafc">자원 풀</text>
<text xml:space="preserve" text-anchor="start" x="3879.06" y="-433.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pool · owh/pools.json</text>
<text xml:space="preserve" text-anchor="start" x="3844.01" y="-412.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu</text>
<text xml:space="preserve" text-anchor="start" x="3833.59" y="-394.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">12(ffmpeg 스레드 수만큼 칸), agy 16(청</text>
<text xml:space="preserve" text-anchor="start" x="3833.18" y="-376.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">음 호출, 주간 예약선 0.1). 칸은 flock 파일</text>
<text xml:space="preserve" text-anchor="start" x="3874.03" y="-358.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이라 프로세스가 죽으면 풀림</text>
</g>
<!-- operator -->
<g id="node29" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3807.32,-1523.2 3487.28,-1523.2 3487.28,-1343.2 3807.32,-1343.2 3807.32,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="3622.29" y="-1445.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="3524.36" y="-1422.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="3545.19" y="-1404.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- board -->
<g id="node30" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4361.32,-1523.2 4041.28,-1523.2 4041.28,-1343.2 4361.32,-1343.2 4361.32,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="4100.15" y="-1455" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="4065.43" y="-1434" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="4074.19" y="-1412.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="4097.11" y="-1394.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- editor -->
<g id="node31" class="node">
<title>editor</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="427.32,-1523.2 107.28,-1523.2 107.28,-1343.2 427.32,-1343.2 427.32,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="192.28" y="-1445.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">로컬 검토자·청취자</text>
<text xml:space="preserve" text-anchor="start" x="146.44" y="-1422.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">원본을 판독하고 편집점·컷 경계를 정하며,</text>
<text xml:space="preserve" text-anchor="start" x="192.28" y="-1404.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">검토용 영상과 통합본을 봄</text>
</g>
<!-- indep -->
<g id="node32" class="node">
<title>indep</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="7327.32,-1523.2 7007.28,-1523.2 7007.28,-1343.2 7327.32,-1343.2 7327.32,-1523.2"/>
<text xml:space="preserve" text-anchor="start" x="7100.62" y="-1445.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">독립 작성·검수자</text>
<text xml:space="preserve" text-anchor="start" x="7046.44" y="-1422.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">제작자와 다른 사람. 원본 인벤토리를 쓰고,</text>
<text xml:space="preserve" text-anchor="start" x="7047.69" y="-1404.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">완성 MP4를 정상속도로 보고 영수증을 씀</text>
</g>
<!-- claude -->
<g id="node33" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="8182.32,-505 7852.27,-505 7852.27,-325 8182.32,-325 8182.32,-505"/>
<text xml:space="preserve" text-anchor="start" x="7959.5" y="-445.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="7942.88" y="-424.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="7899.14" y="-403.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="7880.13" y="-385.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="7963.12" y="-367.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- gpt -->
<g id="node34" class="node">
<title>gpt</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="7742.32,-505 7412.27,-505 7412.27,-325 7742.32,-325 7742.32,-505"/>
<text xml:space="preserve" text-anchor="start" x="7491.74" y="-436.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">GPT (명시 선택 시만)</text>
<text xml:space="preserve" text-anchor="start" x="7499.25" y="-415.8" font-family="Arial" font-size="13.00" fill="#f9b27c">codex exec (openai&#45;codex)</text>
<text xml:space="preserve" text-anchor="start" x="7460.61" y="-394.2" font-family="Arial" font-size="15.00" fill="#f9b27c">작업 성격에 따라 명시적으로 선택하는 공</text>
<text xml:space="preserve" text-anchor="start" x="7564.8" y="-376.2" font-family="Arial" font-size="15.00" fill="#f9b27c">급자</text>
</g>
<!-- agy -->
<g id="node35" class="node">
<title>agy</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="4009.32,-180 3679.27,-180 3679.27,0 4009.32,0 4009.32,-180"/>
<text xml:space="preserve" text-anchor="start" x="3782.62" y="-120.8" font-family="Arial" font-size="20.00" fill="#eef2ff">agy (청음 전용)</text>
<text xml:space="preserve" text-anchor="start" x="3800.76" y="-99.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">~/.local/bin/agy</text>
<text xml:space="preserve" text-anchor="start" x="3732.61" y="-78.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역</text>
<text xml:space="preserve" text-anchor="start" x="3722.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">할). 12초 이내 WAV 조각. 작업본·비공개</text>
<text xml:space="preserve" text-anchor="start" x="3735.94" y="-42.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">등급에서만 사람 청음을 임시로 대신함</text>
</g>
<!-- intake&#45;&gt;drive -->
<!-- gate&#45;&gt;reportexport -->
<!-- reportexport&#45;&gt;youtubeshare -->
<!-- render&#45;&gt;focus -->
<g id="edge14" class="edge">
<title>render&#45;&gt;focus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3687.65,-992.38C3705.57,-958.32 3728.67,-920.35 3755.3,-890 3771.89,-871.09 3791.24,-853.04 3811.21,-836.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3812.71,-838.61 3816.85,-831.83 3809.38,-834.55 3812.71,-838.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3755.3,-890 3755.3,-932 3911.3,-932 3911.3,-890 3755.3,-890"/>
<text xml:space="preserve" text-anchor="start" x="3755.3" y="-918" font-family="Arial" font-size="14.00" fill="#c9c9c9">mixed·talk 세로 쇼츠의</text>
<text xml:space="preserve" text-anchor="start" x="3755.3" y="-901.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">초점 구간과 화면 구성</text>
</g>
<!-- render&#45;&gt;ff -->
<g id="edge15" class="edge">
<title>render&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3811.93,-1005.96C3932.58,-950.98 4096.05,-876.48 4218.92,-820.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4219.95,-822.89 4225.68,-817.39 4217.77,-818.11 4219.95,-822.89"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4064.96,-898.5 4064.96,-923.5 4152.96,-923.5 4152.96,-898.5 4064.96,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="4064.96" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">ffmpeg 렌더</text>
</g>
<!-- fix&#45;&gt;claude -->
<g id="edge16" class="edge">
<title>fix&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M6012.2,-1011.54C6030.66,-1004.59 6049.29,-997.92 6067.3,-992 6750.3,-767.35 6956.17,-828.95 7634.3,-590 7704.05,-565.42 7778.56,-533.06 7843.13,-502.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7844.17,-505.33 7849.85,-499.77 7841.94,-500.58 7844.17,-505.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7444.08,-727.5 7444.08,-752.5 7595.08,-752.5 7595.08,-727.5 7444.08,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="7444.08" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">FIX_MODEL 로 고치기</text>
</g>
<!-- profiles&#45;&gt;analysis -->
<g id="edge17" class="edge">
<title>profiles&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2659.59,-992.11C2601.63,-944.28 2530.12,-885.27 2470.98,-836.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2472.88,-834.63 2465.43,-831.88 2469.54,-838.68 2472.88,-834.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2585.96,-898.5 2585.96,-923.5 2730.96,-923.5 2730.96,-898.5 2585.96,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2585.96" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 분석 지시문</text>
</g>
<!-- profiles&#45;&gt;templates -->
<g id="edge18" class="edge">
<title>profiles&#45;&gt;templates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2774.62,-992.11C2778.45,-945.55 2783.16,-888.39 2787.11,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2789.72,-840.67 2787.72,-832.97 2784.49,-840.23 2789.72,-840.67"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2782.97,-898.5 2782.97,-923.5 2927.97,-923.5 2927.97,-898.5 2782.97,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2782.97" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 제작 지시문</text>
</g>
<!-- author&#45;&gt;policy -->
<g id="edge19" class="edge">
<title>author&#45;&gt;policy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5407.3,-992.11C5407.3,-945.55 5407.3,-888.39 5407.3,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5409.92,-840.49 5407.3,-832.99 5404.67,-840.49 5409.92,-840.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5407.3,-898.5 5407.3,-923.5 5591.3,-923.5 5591.3,-898.5 5407.3,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="5407.3" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음 요청(작업본·비공개만)</text>
</g>
<!-- resume&#45;&gt;runner -->
<g id="edge20" class="edge">
<title>resume&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2219.59,-992.11C2161.63,-944.28 2090.12,-885.27 2030.98,-836.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2032.88,-834.63 2025.43,-831.88 2029.54,-838.68 2032.88,-834.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2145.96,-898.5 2145.96,-923.5 2293.96,-923.5 2293.96,-898.5 2145.96,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2145.96" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">대상 작업만 다시 실행</text>
</g>
<!-- finish&#45;&gt;listenswitch -->
<g id="edge21" class="edge">
<title>finish&#45;&gt;listenswitch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3203.68,-992.01C3198.65,-868.13 3189.57,-644.42 3184.33,-515.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3186.96,-515.41 3184.03,-508.02 3181.72,-515.62 3186.96,-515.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3196.92,-727.5 3196.92,-752.5 3371.92,-752.5 3371.92,-727.5 3196.92,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="3196.92" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">off 면 청음 건너뜀(미청음)</text>
</g>
<!-- finish&#45;&gt;pools -->
<g id="edge22" class="edge">
<title>finish&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3285.91,-992.42C3367.93,-902.07 3502.22,-759.95 3630.3,-650 3687.49,-600.9 3754.53,-551.42 3812.82,-510.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3814.22,-512.91 3818.87,-506.47 3811.22,-508.6 3814.22,-512.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3630.3,-727.5 3630.3,-752.5 3733.3,-752.5 3733.3,-727.5 3630.3,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="3630.3" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음 호출 한도</text>
</g>
<!-- contact&#45;&gt;ff -->
<g id="edge23" class="edge">
<title>contact&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4817.24,-992.11C4735.83,-943.89 4635.23,-884.3 4552.45,-835.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4553.87,-833.06 4546.08,-831.5 4551.2,-837.58 4553.87,-833.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4714.66,-898.5 4714.66,-923.5 4800.66,-923.5 4800.66,-898.5 4714.66,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="4714.66" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프레임 추출</text>
</g>
<!-- joiner&#45;&gt;ff -->
<g id="edge24" class="edge">
<title>joiner&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4167.3,-992.11C4209.99,-944.67 4262.59,-886.23 4306.3,-837.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4308.14,-839.54 4311.21,-832.21 4304.24,-836.03 4308.14,-839.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4258.62,-898.5 4258.62,-923.5 4403.62,-923.5 4403.62,-898.5 4258.62,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="4258.62" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼와 통합본을 처리</text>
</g>
<!-- policy&#45;&gt;claude -->
<g id="edge25" class="edge">
<title>policy&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5572.15,-729.8C5895.25,-710.86 6634.18,-663.06 7252.3,-590 7495.75,-561.22 7561,-570.29 7797.3,-505 7812.12,-500.9 7827.3,-496.11 7842.41,-490.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7843.26,-493.4 7849.47,-488.44 7841.52,-488.44 7843.26,-493.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7490.62,-565 7490.62,-590 7607.62,-590 7607.62,-565 7490.62,-565"/>
<text xml:space="preserve" text-anchor="start" x="7490.62" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">역할별 모델 호출</text>
</g>
<!-- policy&#45;&gt;gpt -->
<g id="edge26" class="edge">
<title>policy&#45;&gt;gpt</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5572.2,-738.72C5918.29,-734.01 6742.65,-701.16 7399.3,-505 7400.39,-504.67 7401.49,-504.34 7402.59,-504"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7403.31,-506.52 7409.63,-501.71 7401.69,-501.53 7403.31,-506.52"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7135.97,-565 7135.97,-590 7224.97,-590 7224.97,-565 7135.97,-565"/>
<text xml:space="preserve" text-anchor="start" x="7135.97" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">명시 선택 시</text>
</g>
<!-- policy&#45;&gt;agy -->
<g id="edge27" class="edge">
<title>policy&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M5242.62,-670.72C4945.52,-547.55 4322.57,-289.28 4018.59,-163.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4019.98,-160.99 4012.05,-160.55 4017.97,-165.84 4019.98,-160.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4832,-402.5 4832,-427.5 4916,-427.5 4916,-402.5 4832,-402.5"/>
<text xml:space="preserve" text-anchor="start" x="4832" y="-413.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음(listen)</text>
</g>
<!-- runner&#45;&gt;failure -->
<g id="edge28" class="edge">
<title>runner&#45;&gt;failure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1915.3,-650.31C1915.3,-608.47 1915.3,-558.39 1915.3,-515.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1917.92,-515.3 1915.3,-507.8 1912.67,-515.3 1917.92,-515.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1915.3,-565 1915.3,-590 2109.3,-590 2109.3,-565 1915.3,-565"/>
<text xml:space="preserve" text-anchor="start" x="1915.3" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">단계 실패 분류와 재시도 판단</text>
</g>
<!-- listenswitch&#45;&gt;agy -->
<g id="edge29" class="edge">
<title>listenswitch&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3345.29,-333.74C3444.08,-285.68 3569.55,-224.65 3669.97,-175.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3670.98,-178.23 3676.57,-172.59 3668.68,-173.51 3670.98,-178.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3532.21,-240 3532.21,-265 3744.21,-265 3744.21,-240 3532.21,-240"/>
<text xml:space="preserve" text-anchor="start" x="3532.21" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">on 일 때만 청음 요청 (agy 풀 16)</text>
</g>
<!-- ff&#45;&gt;pools -->
<g id="edge30" class="edge">
<title>ff&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4272.74,-650.1C4214.21,-606.94 4143.84,-555.04 4084.24,-511.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4085.93,-509.07 4078.34,-506.73 4082.82,-513.3 4085.93,-509.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4187.43,-565 4187.43,-590 4379.43,-590 4379.43,-565 4187.43,-565"/>
<text xml:space="preserve" text-anchor="start" x="4187.43" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">cpu 풀 칸을 스레드 수만큼 쥠</text>
</g>
<!-- operator&#45;&gt;render -->
<g id="edge3" class="edge">
<title>operator&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3647.3,-1343.63C3647.3,-1294.39 3647.3,-1232.97 3647.3,-1182.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3649.92,-1182.31 3647.3,-1174.81 3644.67,-1182.31 3649.92,-1182.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3647.3,-1249.7 3647.3,-1274.7 3751.3,-1274.7 3751.3,-1249.7 3647.3,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="3647.3" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">등급 선택·실행</text>
</g>
<!-- operator&#45;&gt;googleauth -->
<g id="edge4" class="edge">
<title>operator&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M3487.29,-1421.02C3146.02,-1395.65 2357.43,-1328.43 2107.3,-1233.2 2071.44,-1219.55 2035.71,-1198.97 2003.8,-1177.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1997.79,-1173.26 2005.88,-1174.72 1999.15,-1173.59 2004.25,-1177.09 2003.97,-1177.5 2003.69,-1177.91 1998.59,-1174.41 2002.06,-1180.28 1997.79,-1173.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2289.57,-1241.2 2289.57,-1283.2 2420.57,-1283.2 2420.57,-1241.2 2289.57,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="2289.57" y="-1269.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">필요한 계정과 채널</text>
<text xml:space="preserve" text-anchor="start" x="2289.57" y="-1252.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 골라 구글 승인</text>
</g>
<!-- operator&#45;&gt;board -->
<g id="edge2" class="edge">
<title>operator&#45;&gt;board</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3807.17,-1433.2C3877.38,-1433.2 3959.91,-1433.2 4031.25,-1433.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4031.17,-1435.83 4038.67,-1433.2 4031.17,-1430.58 4031.17,-1435.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3862.3,-1436.2 3862.3,-1478.2 3986.3,-1478.2 3986.3,-1436.2 3862.3,-1436.2"/>
<text xml:space="preserve" text-anchor="start" x="3862.3" y="-1464.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">진행·소요·토큰 확</text>
<text xml:space="preserve" text-anchor="start" x="3862.3" y="-1447.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">인, 사람 단계 완료</text>
</g>
<!-- board&#45;&gt;resume -->
<g id="edge9" class="edge">
<title>board&#45;&gt;resume</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4046.04,-1343.24C3968.31,-1303.68 3871.18,-1261.51 3778.3,-1241.2 3711.49,-1226.59 2612.58,-1253.59 2547.3,-1233.2 2509.15,-1221.28 2471.68,-1200.29 2438.79,-1177.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2440.66,-1175.82 2433,-1173.68 2437.65,-1180.12 2440.66,-1175.82"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3911.63,-1249.7 3911.63,-1274.7 4101.63,-1274.7 4101.63,-1249.7 3911.63,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="3911.63" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">주기적으로 실행기 유실 확인</text>
</g>
<!-- board&#45;&gt;queue -->
<g id="edge10" class="edge">
<title>board&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4283.98,-1343.63C4330.82,-1293.46 4389.45,-1230.66 4437.42,-1179.27"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4439.15,-1181.26 4442.35,-1173.99 4435.31,-1177.68 4439.15,-1181.26"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4374.07,-1249.7 4374.07,-1274.7 4606.07,-1274.7 4606.07,-1249.7 4374.07,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="4374.07" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">30초마다 빈자리 확인 · 대기열 조작</text>
</g>
<!-- board&#45;&gt;eta -->
<g id="edge11" class="edge">
<title>board&#45;&gt;eta</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4361.18,-1414.35C4672.89,-1379.7 5383.78,-1301.46 5982.3,-1241.2 6020.05,-1237.4 6031.61,-1246.08 6067.3,-1233.2 6103.63,-1220.08 6139.68,-1199.53 6171.76,-1177.8"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6173.08,-1180.08 6177.77,-1173.66 6170.1,-1175.75 6173.08,-1180.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5982.3,-1249.7 5982.3,-1274.7 6085.3,-1274.7 6085.3,-1249.7 5982.3,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="5982.3" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">예상 시간 요청</text>
</g>
<!-- board&#45;&gt;stepcards -->
<g id="edge12" class="edge">
<title>board&#45;&gt;stepcards</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4361.31,-1422.23C4689.38,-1401.23 5461.78,-1348.93 6108.3,-1283.2 6286.1,-1265.12 6340.15,-1296.47 6507.3,-1233.2 6543.03,-1219.67 6578.61,-1199.24 6610.42,-1177.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="6611.66,-1180.09 6616.36,-1173.69 6608.69,-1175.76 6611.66,-1180.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="6478.38,-1249.7 6478.38,-1274.7 6614.38,-1274.7 6614.38,-1249.7 6478.38,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="6478.38" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">흐름·단계 설명 표시</text>
</g>
<!-- board&#45;&gt;runner -->
<g id="edge13" class="edge">
<title>board&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4041.59,-1382.35C3985.47,-1366.95 3921.61,-1351.79 3862.3,-1343.2 3137.95,-1238.27 1302.01,-1258.22 570.3,-1241.2 563.15,-1241.03 60.32,-1238.3 55.3,-1233.2 -19.91,-1156.81 -16.68,-1071.44 55.3,-992 301.2,-720.62 1339.7,-917.56 1695.3,-830 1710.15,-826.34 1725.32,-821.88 1740.4,-816.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1741.16,-819.42 1747.43,-814.54 1739.48,-814.45 1741.16,-819.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="55.3,-1069.5 55.3,-1094.5 237.3,-1094.5 237.3,-1069.5 55.3,-1069.5"/>
<text xml:space="preserve" text-anchor="start" x="55.3" y="-1080.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 실행·재시도·재개 요청</text>
</g>
<!-- editor&#45;&gt;gate -->
<!-- indep&#45;&gt;govern -->
<g id="edge6" class="edge">
<title>indep&#45;&gt;govern</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M7167.3,-1343.63C7167.3,-1294.39 7167.3,-1232.97 7167.3,-1182.13"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="7169.92,-1182.31 7167.3,-1174.81 7164.67,-1182.31 7169.92,-1182.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="7167.3,-1249.7 7167.3,-1274.7 7264.3,-1274.7 7264.3,-1249.7 7167.3,-1249.7"/>
<text xml:space="preserve" text-anchor="start" x="7167.3" y="-1260.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">RECEIPT.json</text>
</g>
</g>
</svg>
`;case`pipelineFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2135pt" height="2646pt"
 viewBox="0.00 0.00 2135.00 2646.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2631.05)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="401.04,-8 401.04,-1739 2097.17,-1739 2097.17,-8 401.04,-8"/>
<text xml:space="preserve" text-anchor="start" x="409.04" y="-1726.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="1066.08,-1747 1066.08,-2608 1476.13,-2608 1476.13,-1747 1066.08,-1747"/>
<text xml:space="preserve" text-anchor="start" x="1074.08" y="-2595.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- intake -->
<g id="node1" class="node">
<title>intake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="761.08,-808 441.04,-808 441.04,-628 761.08,-628 761.08,-808"/>
<text xml:space="preserve" text-anchor="start" x="528.82" y="-719.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 받기 (intake)</text>
<text xml:space="preserve" text-anchor="start" x="517.24" y="-698.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_start · owh.intake</text>
</g>
<!-- drivebackup -->
<g id="node2" class="node">
<title>drivebackup</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="761.08,-1678 441.04,-1678 441.04,-1498 761.08,-1498 761.08,-1678"/>
<text xml:space="preserve" text-anchor="start" x="481.58" y="-1589.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 백업 (drive&#45;backup)</text>
<text xml:space="preserve" text-anchor="start" x="503.86" y="-1568.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup backup &#45;&#45;stage</text>
</g>
<!-- driverestore -->
<g id="node3" class="node">
<title>driverestore</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="761.08,-1388 441.04,-1388 441.04,-1208 761.08,-1208 761.08,-1388"/>
<text xml:space="preserve" text-anchor="start" x="482.71" y="-1299.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 복원 (drive&#45;restore)</text>
<text xml:space="preserve" text-anchor="start" x="504.59" y="-1278.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup restore &#45;&#45;stage</text>
</g>
<!-- report -->
<g id="node4" class="node">
<title>report</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="761.08,-1098 441.04,-1098 441.04,-918 761.08,-918 761.08,-1098"/>
<text xml:space="preserve" text-anchor="start" x="521.05" y="-1009.8" font-family="Arial" font-size="20.00" fill="#f8fafc">제작 보고서 (report)</text>
<text xml:space="preserve" text-anchor="start" x="551.2" y="-988.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_report</text>
</g>
<!-- analyze -->
<g id="node5" class="node">
<title>analyze</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1431.12,-808 1111.08,-808 1111.08,-628 1431.12,-628 1431.12,-808"/>
<text xml:space="preserve" text-anchor="start" x="1182.74" y="-719.8" font-family="Arial" font-size="20.00" fill="#f8fafc">풀영상 분석 (analyze)</text>
<text xml:space="preserve" text-anchor="start" x="1234.97" y="-698.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.analyze</text>
</g>
<!-- draft -->
<g id="node6" class="node">
<title>draft</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="761.08,-518 441.04,-518 441.04,-338 761.08,-338 761.08,-518"/>
<text xml:space="preserve" text-anchor="start" x="516.05" y="-429.8" font-family="Arial" font-size="20.00" fill="#f8fafc">검토용 편 제작 (draft)</text>
<text xml:space="preserve" text-anchor="start" x="508.56" y="-408.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_start · owh.render</text>
</g>
<!-- join -->
<g id="node7" class="node">
<title>join</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1431.12,-518 1111.08,-518 1111.08,-338 1431.12,-338 1431.12,-518"/>
<text xml:space="preserve" text-anchor="start" x="1209.98" y="-429.8" font-family="Arial" font-size="20.00" fill="#f8fafc">롱폼 통합 (join)</text>
<text xml:space="preserve" text-anchor="start" x="1220.87" y="-408.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
</g>
<!-- joinshorts -->
<g id="node8" class="node">
<title>joinshorts</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1431.12,-228 1111.08,-228 1111.08,-48 1431.12,-48 1431.12,-228"/>
<text xml:space="preserve" text-anchor="start" x="1179.42" y="-139.8" font-family="Arial" font-size="20.00" fill="#f8fafc">쇼츠 통합 (join&#45;shorts)</text>
<text xml:space="preserve" text-anchor="start" x="1180.06" y="-118.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join &#45;&#45;format short</text>
</g>
<!-- youtubeshare -->
<g id="node9" class="node">
<title>youtubeshare</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2057.17,-518 1737.13,-518 1737.13,-338 2057.17,-338 2057.17,-518"/>
<text xml:space="preserve" text-anchor="start" x="1779.33" y="-429.8" font-family="Arial" font-size="20.00" fill="#f8fafc">유튜브 공유 (youtube&#45;share)</text>
<text xml:space="preserve" text-anchor="start" x="1840.41" y="-408.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.youtube_share</text>
</g>
<!-- queue -->
<g id="node10" class="node">
<title>queue</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1436.13,-2257 1106.08,-2257 1106.08,-2077 1436.13,-2077 1436.13,-2257"/>
<text xml:space="preserve" text-anchor="start" x="1207.2" y="-2206.8" font-family="Arial" font-size="20.00" fill="#f8fafc">동시 제작 대기열</text>
<text xml:space="preserve" text-anchor="start" x="1156.56" y="-2185.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_start · owh.pipeline.board</text>
<text xml:space="preserve" text-anchor="start" x="1149.8" y="-2164.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를</text>
<text xml:space="preserve" text-anchor="start" x="1137.75" y="-2146.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">관리. OWH_MAX_DRAFTS 코드 기본 3개,</text>
<text xml:space="preserve" text-anchor="start" x="1148.16" y="-2128.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">macOS 설치 스크립트 기본 8개. 작업판은</text>
<text xml:space="preserve" text-anchor="start" x="1200.25" y="-2110.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">30초마다 빈자리를 채움.</text>
</g>
<!-- drive -->
<g id="node11" class="node">
<title>drive</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1436.13,-1967 1106.08,-1967 1106.08,-1787 1436.13,-1787 1436.13,-1967"/>
<text xml:space="preserve" text-anchor="start" x="1190.53" y="-1907.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 백업과 복원</text>
<text xml:space="preserve" text-anchor="start" x="1193.78" y="-1886.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup · rclone</text>
<text xml:space="preserve" text-anchor="start" x="1156.5" y="-1865.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전</text>
<text xml:space="preserve" text-anchor="start" x="1154.41" y="-1847.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">송. 목록과 파일을 대조하고 백업·복원 기</text>
<text xml:space="preserve" text-anchor="start" x="1241.93" y="-1829.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록을 남김.</text>
</g>
<!-- youtubeshare_1 -->
<g id="node12" class="node">
<title>youtubeshare_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1436.13,-2547 1106.08,-2547 1106.08,-2367 1436.13,-2367 1436.13,-2547"/>
<text xml:space="preserve" text-anchor="start" x="1207.2" y="-2487.8" font-family="Arial" font-size="20.00" fill="#f8fafc">유튜브 일부 공개</text>
<text xml:space="preserve" text-anchor="start" x="1214.37" y="-2466.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.youtube_share</text>
<text xml:space="preserve" text-anchor="start" x="1151.07" y="-2445.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하</text>
<text xml:space="preserve" text-anchor="start" x="1153.58" y="-2427.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">고 일부 공개로 업로드. 동일 SHA는 기존</text>
<text xml:space="preserve" text-anchor="start" x="1149.79" y="-2409.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">링크를 씀. upload/youtube.json에 기록.</text>
</g>
<!-- joined -->
<g id="node13" class="node">
<title>joined</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M761.08,-2530.64C761.08,-2539.67 689.36,-2547 601.06,-2547 512.76,-2547 441.04,-2539.67 441.04,-2530.64 441.04,-2530.64 441.04,-2383.36 441.04,-2383.36 441.04,-2374.33 512.76,-2367 601.06,-2367 689.36,-2367 761.08,-2374.33 761.08,-2383.36 761.08,-2383.36 761.08,-2530.64 761.08,-2530.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M761.08,-2530.64C761.08,-2521.61 689.36,-2514.27 601.06,-2514.27 512.76,-2514.27 441.04,-2521.61 441.04,-2530.64"/>
<text xml:space="preserve" text-anchor="start" x="513.82" y="-2478.8" font-family="Arial" font-size="20.00" fill="#f8fafc">통합 MP4와 잇기 기록</text>
<text xml:space="preserve" text-anchor="start" x="483.65" y="-2457.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</text>
<text xml:space="preserve" text-anchor="start" x="480.2" y="-2436.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계</text>
<text xml:space="preserve" text-anchor="start" x="571.89" y="-2418.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">산에 사용.</text>
</g>
<!-- board -->
<g id="node14" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="320.04,-1477 0,-1477 0,-1297 320.04,-1297 320.04,-1477"/>
<text xml:space="preserve" text-anchor="start" x="58.87" y="-1408.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="24.15" y="-1387.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="32.91" y="-1366.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="55.83" y="-1348.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- workdir -->
<g id="node15" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2057.17,-1942.64C2057.17,-1951.67 1985.44,-1959 1897.15,-1959 1808.85,-1959 1737.13,-1951.67 1737.13,-1942.64 1737.13,-1942.64 1737.13,-1795.36 1737.13,-1795.36 1737.13,-1786.33 1808.85,-1779 1897.15,-1779 1985.44,-1779 2057.17,-1786.33 2057.17,-1795.36 2057.17,-1795.36 2057.17,-1942.64 2057.17,-1942.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2057.17,-1942.64C2057.17,-1933.61 1985.44,-1926.27 1897.15,-1926.27 1808.85,-1926.27 1737.13,-1933.61 1737.13,-1942.64"/>
<text xml:space="preserve" text-anchor="start" x="1841.58" y="-1890.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="1770.71" y="-1869.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="1774.21" y="-1848.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="1840.89" y="-1830.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- intake&#45;&gt;analyze -->
<g id="edge4" class="edge">
<title>intake&#45;&gt;analyze</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M760.8,-718C863.22,-718 996.31,-718 1100.76,-718"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1100.57,-720.63 1108.07,-718 1100.57,-715.38 1100.57,-720.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="828.08,-718 828.08,-743 1039.08,-743 1039.08,-718 828.08,-718"/>
<text xml:space="preserve" text-anchor="start" x="828.08" y="-729" font-family="Arial" font-size="14.00" fill="#c9c9c9">등록 뒤 분석을 요청했을 때 시작</text>
</g>
<!-- intake&#45;&gt;workdir -->
<g id="edge5" class="edge">
<title>intake&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M710.73,-807.61C728.67,-824.98 746.23,-843.78 761.08,-863 796.09,-908.3 778.83,-938.36 821.08,-977 973.19,-1116.09 1551.27,-1170.78 1677.13,-1334 1795.49,-1487.51 1633.01,-1602.49 1737.13,-1766 1739.35,-1769.49 1741.74,-1772.89 1744.27,-1776.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1742.14,-1777.73 1748.93,-1781.86 1746.2,-1774.4 1742.14,-1777.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1180.1,-1215.06 1180.1,-1240.06 1362.1,-1240.06 1362.1,-1215.06 1180.1,-1215.06"/>
<text xml:space="preserve" text-anchor="start" x="1180.1" y="-1226.06" font-family="Arial" font-size="14.00" fill="#c9c9c9">원본 등록·프로필·방송 설명</text>
</g>
<!-- drivebackup&#45;&gt;drive -->
<g id="edge6" class="edge">
<title>drivebackup&#45;&gt;drive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M712.3,-1677.96C745.78,-1702.2 783.66,-1726.74 821.08,-1745 907.83,-1787.33 1010.76,-1818.8 1096.18,-1840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1095.39,-1842.88 1103.3,-1842.15 1096.66,-1837.78 1095.39,-1842.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="917.08,-1824.35 917.08,-1849.35 950.08,-1849.35 950.08,-1824.35 917.08,-1824.35"/>
<text xml:space="preserve" text-anchor="start" x="917.08" y="-1835.35" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- driverestore&#45;&gt;drive -->
<g id="edge7" class="edge">
<title>driverestore&#45;&gt;drive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M714.46,-1387.72C731.58,-1404.81 747.9,-1423.5 761.08,-1443 803.83,-1506.28 768.67,-1548.47 821.08,-1604 896.07,-1683.45 973.07,-1621.72 1046.08,-1703 1065.71,-1724.85 1047.38,-1743.34 1066.08,-1766 1075.46,-1777.37 1086.33,-1787.76 1098.06,-1797.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1096.39,-1799.23 1103.92,-1801.75 1099.6,-1795.08 1096.39,-1799.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="917.08,-1703 917.08,-1728 950.08,-1728 950.08,-1703 917.08,-1703"/>
<text xml:space="preserve" text-anchor="start" x="917.08" y="-1714" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- report&#45;&gt;workdir -->
<g id="edge8" class="edge">
<title>report&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M717.39,-1097.86C733.85,-1114.74 749.2,-1133.33 761.08,-1153 815.7,-1243.43 746.37,-1308.31 821.08,-1383 1099.14,-1660.96 1385.05,-1342.81 1677.13,-1606 1733.55,-1656.84 1689.53,-1706.82 1737.13,-1766 1739.99,-1769.56 1743.01,-1773.03 1746.16,-1776.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1744.02,-1777.99 1751.14,-1781.53 1747.78,-1774.33 1744.02,-1777.99"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1181.1,-1506.37 1181.1,-1531.37 1361.1,-1531.37 1361.1,-1506.37 1181.1,-1506.37"/>
<text xml:space="preserve" text-anchor="start" x="1181.1" y="-1517.37" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/보고서에 결과 보관</text>
</g>
<!-- analyze&#45;&gt;queue -->
<g id="edge9" class="edge">
<title>analyze&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1111.12,-767.31C1035.48,-799.57 952.28,-850.15 908.33,-926 898.98,-942.15 906.95,-949.38 908.33,-968 943.49,-1440.36 817.74,-1618.66 1066.08,-2022 1076.93,-2039.63 1090.81,-2055.7 1106.22,-2070.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1104.35,-2072.04 1111.67,-2075.15 1107.88,-2068.16 1104.35,-2072.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="852.08,-926 852.08,-968 1015.08,-968 1015.08,-926 852.08,-926"/>
<text xml:space="preserve" text-anchor="start" x="852.08" y="-954" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTO_PRODUCE=1이면</text>
<text xml:space="preserve" text-anchor="start" x="852.08" y="-937.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">새 편을 대기열에 등록</text>
</g>
<!-- analyze&#45;&gt;workdir -->
<g id="edge10" class="edge">
<title>analyze&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1431.05,-759.23C1518.78,-790.7 1621.04,-843.59 1677.13,-929 1779.48,-1084.87 1642.25,-1605.46 1737.13,-1766 1739.13,-1769.38 1741.29,-1772.68 1743.59,-1775.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1741.47,-1777.43 1748.14,-1781.76 1745.62,-1774.22 1741.47,-1777.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1521.13,-929 1521.13,-954 1652.13,-954 1652.13,-929 1521.13,-929"/>
<text xml:space="preserve" text-anchor="start" x="1521.13" y="-940" font-family="Arial" font-size="14.00" fill="#c9c9c9">편 목록과 우선순위</text>
</g>
<!-- draft&#45;&gt;join -->
<g id="edge13" class="edge">
<title>draft&#45;&gt;join</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M760.8,-428C863.43,-428 996.85,-428 1101.39,-428"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1108.66,-428 1101.16,-431.38 1107.35,-428.5 1101.16,-428.5 1101.16,-428 1101.16,-427.5 1107.35,-427.5 1101.16,-424.63 1108.66,-428"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="828.08,-428 828.08,-453 1039.08,-453 1039.08,-428 828.08,-428"/>
<text xml:space="preserve" text-anchor="start" x="828.08" y="-439" font-family="Arial" font-size="14.00" fill="#c9c9c9">롱폼 편에서 별도 통합 작업 시작</text>
</g>
<!-- draft&#45;&gt;joinshorts -->
<g id="edge14" class="edge">
<title>draft&#45;&gt;joinshorts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M760.8,-359.09C863.63,-314.45 997.39,-256.39 1102.02,-210.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1108.86,-208 1103.32,-214.08 1107.85,-208.98 1102.18,-211.44 1101.98,-210.98 1101.78,-210.52 1107.46,-208.06 1100.64,-207.89 1108.86,-208"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="821.08,-325.92 821.08,-350.92 1046.08,-350.92 1046.08,-325.92 821.08,-325.92"/>
<text xml:space="preserve" text-anchor="start" x="821.08" y="-336.92" font-family="Arial" font-size="14.00" fill="#c9c9c9">세로 쇼츠에서 별도 통합 작업 시작</text>
</g>
<!-- join&#45;&gt;youtubeshare -->
<g id="edge15" class="edge">
<title>join&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1430.79,-428C1521.46,-428 1635.14,-428 1727.44,-428"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1734.72,-428 1727.22,-431.38 1733.4,-428.5 1727.22,-428.5 1727.22,-428 1727.22,-427.5 1733.4,-427.5 1727.22,-424.63 1734.72,-428"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1512.63,-428 1512.63,-453 1660.63,-453 1660.63,-428 1512.63,-428"/>
<text xml:space="preserve" text-anchor="start" x="1512.63" y="-439" font-family="Arial" font-size="14.00" fill="#c9c9c9">롱폼 통합본 공유 선택</text>
</g>
<!-- joinshorts&#45;&gt;youtubeshare -->
<g id="edge16" class="edge">
<title>joinshorts&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1430.79,-211.74C1521.74,-254.01 1635.83,-307.03 1728.27,-349.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1734.94,-353.09 1726.72,-352.99 1733.54,-352.99 1727.93,-350.38 1728.14,-349.93 1728.35,-349.47 1733.96,-352.08 1729.56,-346.86 1734.94,-353.09"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1512.63,-325.92 1512.63,-350.92 1660.63,-350.92 1660.63,-325.92 1512.63,-325.92"/>
<text xml:space="preserve" text-anchor="start" x="1512.63" y="-336.92" font-family="Arial" font-size="14.00" fill="#c9c9c9">쇼츠 통합본 공유 선택</text>
</g>
<!-- youtubeshare&#45;&gt;youtubeshare_1 -->
<g id="edge17" class="edge">
<title>youtubeshare&#45;&gt;youtubeshare_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1862.13,-517.9C1781.13,-736.78 1577.52,-1316.41 1496.13,-1820 1487.4,-1874.01 1502.2,-2263.9 1476.13,-2312 1466.52,-2329.73 1453.69,-2345.79 1439.12,-2360.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1437.64,-2358 1434.02,-2365.08 1441.26,-2361.8 1437.64,-2358"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1570.13,-1820 1570.13,-1845 1603.13,-1845 1603.13,-1820 1570.13,-1820"/>
<text xml:space="preserve" text-anchor="start" x="1570.13" y="-1831" font-family="Arial" font-size="14.00" fill="#c9c9c9">[...]</text>
</g>
<!-- queue&#45;&gt;draft -->
<g id="edge11" class="edge">
<title>queue&#45;&gt;draft</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1110.41,-2077.15C1092.84,-2060.99 1077.28,-2042.62 1066.08,-2022 1041.13,-1976.07 1057.14,-1603.09 1046.08,-1552 989.58,-1291.06 890.38,-1252.84 821.08,-995 771.91,-812.05 849.63,-740.47 761.08,-573 752.16,-556.12 740.46,-540.21 727.46,-525.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="729.59,-523.98 722.59,-520.22 725.71,-527.53 729.59,-523.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="836.58,-1552 836.58,-1577 1030.58,-1577 1030.58,-1552 836.58,-1552"/>
<text xml:space="preserve" text-anchor="start" x="836.58" y="-1563" font-family="Arial" font-size="14.00" fill="#c9c9c9">빈 자리만큼 검토용 작업 시작</text>
</g>
<!-- drive&#45;&gt;workdir -->
<g id="edge12" class="edge">
<title>drive&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1436.06,-1874.9C1525.34,-1873.75 1635.67,-1872.34 1725.91,-1871.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1725.76,-1873.81 1733.22,-1871.09 1725.69,-1868.56 1725.76,-1873.81"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1496.13,-1873.95 1496.13,-1898.95 1677.13,-1898.95 1677.13,-1873.95 1496.13,-1873.95"/>
<text xml:space="preserve" text-anchor="start" x="1496.13" y="-1884.95" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원 기록과 복원 파일</text>
</g>
<!-- youtubeshare_1&#45;&gt;workdir -->
<g id="edge18" class="edge">
<title>youtubeshare_1&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1406.65,-2367.01C1430.42,-2349.55 1454.47,-2330.8 1476.13,-2312 1601.84,-2202.86 1731.42,-2060.86 1812.79,-1967.42"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1814.61,-1969.33 1817.55,-1961.94 1810.65,-1965.88 1814.61,-1969.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1515.63,-2290.26 1515.63,-2315.26 1657.63,-2315.26 1657.63,-2290.26 1515.63,-2290.26"/>
<text xml:space="preserve" text-anchor="start" x="1515.63" y="-2301.26" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/youtube.json</text>
</g>
<!-- joined&#45;&gt;youtubeshare_1 -->
<g id="edge1" class="edge">
<title>joined&#45;&gt;youtubeshare_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M762.07,-2457C862.75,-2457 992.69,-2457 1095.95,-2457"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1095.65,-2459.63 1103.15,-2457 1095.65,-2454.38 1095.65,-2459.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="857.08,-2457 857.08,-2482 1010.08,-2482 1010.08,-2457 857.08,-2457"/>
<text xml:space="preserve" text-anchor="start" x="857.08" y="-2468" font-family="Arial" font-size="14.00" fill="#c9c9c9">MP4·편 시작 시각 제공</text>
</g>
<!-- board&#45;&gt;intake -->
<g id="edge2" class="edge">
<title>board&#45;&gt;intake</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M186.55,-1297.33C220.73,-1188.6 289.51,-1003.46 394.71,-870.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="396.48,-872.85 399.14,-865.36 392.39,-869.55 396.48,-872.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="106.18,-1046.03 106.18,-1071.03 274.18,-1071.03 274.18,-1046.03 106.18,-1046.03"/>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-1057.03" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 진행·소요·토큰 보기</text>
</g>
<!-- board&#45;&gt;queue -->
<g id="edge3" class="edge">
<title>board&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M199.48,-1476.66C239.4,-1560.75 308.91,-1685.31 401.04,-1766 607.05,-1946.42 907.98,-2060.73 1096.24,-2119.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1095.4,-2121.77 1103.34,-2121.47 1096.95,-2116.75 1095.4,-2121.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="485.06,-1990.04 485.06,-2015.04 717.06,-2015.04 717.06,-1990.04 485.06,-1990.04"/>
<text xml:space="preserve" text-anchor="start" x="485.06" y="-2001.04" font-family="Arial" font-size="14.00" fill="#c9c9c9">30초마다 빈자리 확인 · 대기열 조작</text>
</g>
<!-- workdir&#45;&gt;report -->
<g id="edge19" class="edge">
<title>workdir&#45;&gt;report</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1751.73,-1784.21C1746.42,-1778.44 1741.5,-1772.37 1737.13,-1766 1663.85,-1659.29 1765.54,-1575.54 1677.13,-1481 1407.15,-1192.32 1142.6,-1469.89 821.08,-1240 782.87,-1212.68 791.97,-1188.39 761.08,-1153 746.91,-1136.77 731.06,-1120.49 715,-1105.01"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="717.03,-1103.33 709.8,-1100.05 713.41,-1107.13 717.03,-1103.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1180.1,-1352.7 1180.1,-1377.7 1362.1,-1377.7 1362.1,-1352.7 1180.1,-1352.7"/>
<text xml:space="preserve" text-anchor="start" x="1180.1" y="-1363.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">편·작업 기록·방송 타임라인</text>
</g>
</g>
</svg>
`;case`intakeFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3044pt" height="790pt"
 viewBox="0.00 0.00 3044.00 790.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 775.05)">
<g id="clust1" class="cluster">
<title>cluster_intake</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-250 8,-531 2403.24,-531 2403.24,-250 8,-250"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-518.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">영상 받기 (INTAKE)</text>
</g>
<!-- resolve -->
<g id="node1" class="node">
<title>resolve</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-470 48,-470 48,-290 378.05,-290 378.05,-470"/>
<text xml:space="preserve" text-anchor="start" x="149.12" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 무엇인지 확인</text>
</g>
<!-- fetch -->
<g id="node2" class="node">
<title>fetch</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="829.1,-470 499.05,-470 499.05,-290 829.1,-290 829.1,-470"/>
<text xml:space="preserve" text-anchor="start" x="636.28" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 받기</text>
</g>
<!-- verify -->
<g id="node3" class="node">
<title>verify</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1280.14,-470 950.1,-470 950.1,-290 1280.14,-290 1280.14,-470"/>
<text xml:space="preserve" text-anchor="start" x="1067.88" y="-401" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 영상 확인</text>
<text xml:space="preserve" text-anchor="start" x="993.83" y="-378" font-family="Arial" font-size="15.00" fill="#c2f0c2">URL에서 받은 파일의 시작 시각이 0.05초</text>
<text xml:space="preserve" text-anchor="start" x="998.43" y="-360" font-family="Arial" font-size="15.00" fill="#c2f0c2">를 넘으면 재인코딩 없이 0에 맞춤. 영상·</text>
<text xml:space="preserve" text-anchor="start" x="1010.93" y="-342" font-family="Arial" font-size="15.00" fill="#c2f0c2">음성 스트림, 길이, 처음과 끝을 검사.</text>
</g>
<!-- register -->
<g id="node4" class="node">
<title>register</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1731.19,-470 1401.14,-470 1401.14,-290 1731.19,-290 1731.19,-470"/>
<text xml:space="preserve" text-anchor="start" x="1499.48" y="-392" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 작업 공간 등록</text>
<text xml:space="preserve" text-anchor="start" x="1455.73" y="-369" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간과 원본을 묶고 프로필과 방송</text>
<text xml:space="preserve" text-anchor="start" x="1470.72" y="-351" font-family="Arial" font-size="15.00" fill="#c2f0c2">설명을 workspace.json에 기록.</text>
</g>
<!-- next -->
<g id="node5" class="node">
<title>next</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2363.24,-470 2033.19,-470 2033.19,-290 2363.24,-290 2363.24,-470"/>
<text xml:space="preserve" text-anchor="start" x="2128.75" y="-401" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 다음: 분석 시작</text>
<text xml:space="preserve" text-anchor="start" x="2076.92" y="-378" font-family="Arial" font-size="15.00" fill="#c2f0c2">owh.video_start에서 프로필과 설명을 갖</text>
<text xml:space="preserve" text-anchor="start" x="2080.68" y="-360" font-family="Arial" font-size="15.00" fill="#c2f0c2">췄고 분석을 요청하면 새 analyze 작업을</text>
<text xml:space="preserve" text-anchor="start" x="2183.63" y="-342" font-family="Arial" font-size="15.00" fill="#c2f0c2">시작.</text>
</g>
<!-- owh -->
<g id="node6" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2358.24,-180 2038.2,-180 2038.2,0 2358.24,0 2358.24,-180"/>
<text xml:space="preserve" text-anchor="start" x="2152.09" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="2148.36" y="-99.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="2073.61" y="-78.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="2066.92" y="-60.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="2171.13" y="-42.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- workdir -->
<g id="node7" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2358.24,-743.64C2358.24,-752.67 2286.51,-760 2198.22,-760 2109.92,-760 2038.2,-752.67 2038.2,-743.64 2038.2,-743.64 2038.2,-596.36 2038.2,-596.36 2038.2,-587.33 2109.92,-580 2198.22,-580 2286.51,-580 2358.24,-587.33 2358.24,-596.36 2358.24,-596.36 2358.24,-743.64 2358.24,-743.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2358.24,-743.64C2358.24,-734.61 2286.51,-727.27 2198.22,-727.27 2109.92,-727.27 2038.2,-734.61 2038.2,-743.64"/>
<text xml:space="preserve" text-anchor="start" x="2142.65" y="-691.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="2071.77" y="-670.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="2075.28" y="-649.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="2141.96" y="-631.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- analyze -->
<g id="node8" class="node">
<title>analyze</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3014.28,-470 2694.24,-470 2694.24,-290 3014.28,-290 3014.28,-470"/>
<text xml:space="preserve" text-anchor="start" x="2765.9" y="-381.8" font-family="Arial" font-size="20.00" fill="#f8fafc">풀영상 분석 (analyze)</text>
<text xml:space="preserve" text-anchor="start" x="2818.13" y="-360.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.analyze</text>
</g>
<!-- resolve&#45;&gt;fetch -->
<g id="edge1" class="edge">
<title>resolve&#45;&gt;fetch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-380C414.12,-380 452.44,-380 488.89,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-382.63 496.09,-380 488.59,-377.38 488.59,-382.63"/>
</g>
<!-- fetch&#45;&gt;verify -->
<g id="edge2" class="edge">
<title>fetch&#45;&gt;verify</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-380C865.16,-380 903.48,-380 939.94,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-382.63 947.14,-380 939.64,-377.38 939.64,-382.63"/>
</g>
<!-- verify&#45;&gt;register -->
<g id="edge3" class="edge">
<title>verify&#45;&gt;register</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1280.14,-380C1316.21,-380 1354.53,-380 1390.99,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1390.69,-382.63 1398.19,-380 1390.69,-377.38 1390.69,-382.63"/>
</g>
<!-- verify&#45;&gt;owh -->
<g id="edge4" class="edge">
<title>verify&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1242.8,-290.07C1290.43,-260.21 1346.35,-229.61 1401.14,-210 1609.15,-135.55 1863.78,-107.29 2028.17,-96.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2028.03,-99.2 2035.35,-96.1 2027.7,-93.96 2028.03,-99.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1462.17,-210 1462.17,-235 1670.17,-235 1670.17,-210 1462.17,-210"/>
<text xml:space="preserve" text-anchor="start" x="1462.17" y="-221" font-family="Arial" font-size="14.00" fill="#c9c9c9">영상 확인과 URL 시작 시각 정리</text>
</g>
<!-- register&#45;&gt;next -->
<g id="edge5" class="edge">
<title>register&#45;&gt;next</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1731.06,-380C1820.67,-380 1931.67,-380 2022.87,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2022.8,-382.63 2030.3,-380 2022.8,-377.38 2022.8,-382.63"/>
</g>
<!-- register&#45;&gt;owh -->
<g id="edge6" class="edge">
<title>register&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.88,-313.05C1805.37,-281.76 1894.32,-243.26 1973.19,-206 1991.4,-197.4 2010.29,-188.15 2029.04,-178.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2030,-181.21 2035.52,-175.49 2027.64,-176.52 2030,-181.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1816.69,-285.28 1816.69,-310.28 1947.69,-310.28 1947.69,-285.28 1816.69,-285.28"/>
<text xml:space="preserve" text-anchor="start" x="1816.69" y="-296.28" font-family="Arial" font-size="14.00" fill="#c9c9c9">등록할 프로필 확인</text>
</g>
<!-- register&#45;&gt;workdir -->
<g id="edge7" class="edge">
<title>register&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1731.06,-455.44C1822.36,-497.46 1935.85,-549.7 2027.99,-592.11"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2026.75,-594.43 2034.66,-595.18 2028.95,-589.66 2026.75,-594.43"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1791.19,-559.5 1791.19,-584.5 1973.19,-584.5 1973.19,-559.5 1791.19,-559.5"/>
<text xml:space="preserve" text-anchor="start" x="1791.19" y="-570.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">원본 등록·프로필·방송 설명</text>
</g>
<!-- next&#45;&gt;analyze -->
<g id="edge8" class="edge">
<title>next&#45;&gt;analyze</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2362.99,-380C2460.93,-380 2585.15,-380 2684.04,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2683.91,-382.63 2691.41,-380 2683.91,-377.38 2683.91,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2423.24,-380 2423.24,-405 2634.24,-405 2634.24,-380 2423.24,-380"/>
<text xml:space="preserve" text-anchor="start" x="2423.24" y="-391" font-family="Arial" font-size="14.00" fill="#c9c9c9">등록 뒤 분석을 요청했을 때 시작</text>
</g>
</g>
</svg>
`;case`analyzeFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4492pt" height="3643pt"
 viewBox="0.00 0.00 4492.00 3643.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3628.25)">
<g id="clust1" class="cluster">
<title>cluster_analyze</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-302 8,-3340.2 3498,-3340.2 3498,-302 8,-302"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-3327.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">풀영상 분석 (ANALYZE)</text>
</g>
<!-- layout -->
<g id="node1" class="node">
<title>layout</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3018.02,-3279 2687.98,-3279 2687.98,-3099 3018.02,-3099 3018.02,-3279"/>
<text xml:space="preserve" text-anchor="start" x="2771.87" y="-3193" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 화면 배치 확인 (없</text>
<text xml:space="preserve" text-anchor="start" x="2785.77" y="-3169" font-family="Arial" font-size="20.00" fill="#f8fafc">으면 여기서 멈춤)</text>
</g>
<!-- preflight -->
<g id="node2" class="node">
<title>preflight</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3018.02,-2978 2687.98,-2978 2687.98,-2798 3018.02,-2798 3018.02,-2978"/>
<text xml:space="preserve" text-anchor="start" x="2769.65" y="-2912" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 사전 점검: 길이·코</text>
<text xml:space="preserve" text-anchor="start" x="2768.55" y="-2888" font-family="Arial" font-size="20.00" fill="#f8fafc">덱·디스크 (통과/실패)</text>
<text xml:space="preserve" text-anchor="start" x="2732.14" y="-2865" font-family="Arial" font-size="15.00" fill="#c2f0c2">콘텐츠 프로필·방송 설명, 코덱·길이·여유</text>
<text xml:space="preserve" text-anchor="start" x="2817.58" y="-2847" font-family="Arial" font-size="15.00" fill="#c2f0c2">공간을 확인.</text>
</g>
<!-- asr -->
<g id="node3" class="node">
<title>asr</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2578.02,-2677 2247.98,-2677 2247.98,-2497 2578.02,-2497 2578.02,-2677"/>
<text xml:space="preserve" text-anchor="start" x="2341.31" y="-2591" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 전사 (owh.asr:</text>
<text xml:space="preserve" text-anchor="start" x="2351.33" y="-2567" font-family="Arial" font-size="20.00" fill="#f8fafc">조각·이어 하기)</text>
</g>
<!-- visual -->
<g id="node4" class="node">
<title>visual</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3018.02,-2677 2687.98,-2677 2687.98,-2497 3018.02,-2497 3018.02,-2677"/>
<text xml:space="preserve" text-anchor="start" x="2786.32" y="-2579" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 전편 화면 표본</text>
</g>
<!-- text_index -->
<g id="node5" class="node">
<title>text_index</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3458.02,-2677 3127.98,-2677 3127.98,-2497 3458.02,-2497 3458.02,-2677"/>
<text xml:space="preserve" text-anchor="start" x="3226.32" y="-2579" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 화면 글자 색인</text>
</g>
<!-- signals -->
<g id="node6" class="node">
<title>signals</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2578.02,-2376 2247.98,-2376 2247.98,-2196 2578.02,-2196 2578.02,-2376"/>
<text xml:space="preserve" text-anchor="start" x="2328.54" y="-2278" font-family="Arial" font-size="20.00" fill="#f8fafc">6. 신호 표 (전사 다음)</text>
</g>
<!-- timeline -->
<g id="node7" class="node">
<title>timeline</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2854.02,-2075 2523.98,-2075 2523.98,-1895 2854.02,-1895 2854.02,-2075"/>
<text xml:space="preserve" text-anchor="start" x="2578.14" y="-1977" font-family="Arial" font-size="20.00" fill="#ffe0c2">7. 통합 타임라인 (AI + 검사)</text>
</g>
<!-- layers -->
<g id="node8" class="node">
<title>layers</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2675.02,-1774 2344.98,-1774 2344.98,-1594 2675.02,-1594 2675.02,-1774"/>
<text xml:space="preserve" text-anchor="start" x="2452.21" y="-1676" font-family="Arial" font-size="20.00" fill="#ffe0c2">8. 방송 층 (AI)</text>
</g>
<!-- windows -->
<g id="node9" class="node">
<title>windows</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2138.02,-1449 1807.98,-1449 1807.98,-1269 2138.02,-1269 2138.02,-1449"/>
<text xml:space="preserve" text-anchor="start" x="1864.09" y="-1363" font-family="Arial" font-size="20.00" fill="#f8fafc">9. 후보 찾기 구간 나누기 (약</text>
<text xml:space="preserve" text-anchor="start" x="1861.3" y="-1339" font-family="Arial" font-size="20.00" fill="#f8fafc">50분, 앞뒤 3분 겹침, 최대 8)</text>
</g>
<!-- discover1 -->
<g id="node10" class="node">
<title>discover1</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="378.02,-1148 47.98,-1148 47.98,-968 378.02,-968 378.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="123.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;1. 후보 찾기 구간 1</text>
<text xml:space="preserve" text-anchor="start" x="119.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover2 -->
<g id="node11" class="node">
<title>discover2</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="818.02,-1148 487.98,-1148 487.98,-968 818.02,-968 818.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="563.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;2. 후보 찾기 구간 2</text>
<text xml:space="preserve" text-anchor="start" x="559.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover3 -->
<g id="node12" class="node">
<title>discover3</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1258.02,-1148 927.98,-1148 927.98,-968 1258.02,-968 1258.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="1003.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;3. 후보 찾기 구간 3</text>
<text xml:space="preserve" text-anchor="start" x="999.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover4 -->
<g id="node13" class="node">
<title>discover4</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1698.02,-1148 1367.98,-1148 1367.98,-968 1698.02,-968 1698.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="1443.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;4. 후보 찾기 구간 4</text>
<text xml:space="preserve" text-anchor="start" x="1439.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover5 -->
<g id="node14" class="node">
<title>discover5</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2138.02,-1148 1807.98,-1148 1807.98,-968 2138.02,-968 2138.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="1883.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;5. 후보 찾기 구간 5</text>
<text xml:space="preserve" text-anchor="start" x="1879.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover6 -->
<g id="node15" class="node">
<title>discover6</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2578.02,-1148 2247.98,-1148 2247.98,-968 2578.02,-968 2578.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="2323.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;6. 후보 찾기 구간 6</text>
<text xml:space="preserve" text-anchor="start" x="2319.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover7 -->
<g id="node16" class="node">
<title>discover7</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3018.02,-1148 2687.98,-1148 2687.98,-968 3018.02,-968 3018.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="2763.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;7. 후보 찾기 구간 7</text>
<text xml:space="preserve" text-anchor="start" x="2759.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- discover8 -->
<g id="node17" class="node">
<title>discover8</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3458.02,-1148 3127.98,-1148 3127.98,-968 3458.02,-968 3458.02,-1148"/>
<text xml:space="preserve" text-anchor="start" x="3203.52" y="-1062" font-family="Arial" font-size="20.00" fill="#ffe0c2">10&#45;8. 후보 찾기 구간 8</text>
<text xml:space="preserve" text-anchor="start" x="3199.1" y="-1038" font-family="Arial" font-size="20.00" fill="#ffe0c2">(AI, 구간 밖이면 건너뜀)</text>
</g>
<!-- episodes -->
<g id="node18" class="node">
<title>episodes</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2138.02,-847 1807.98,-847 1807.98,-667 2138.02,-667 2138.02,-847"/>
<text xml:space="preserve" text-anchor="start" x="1909.65" y="-749" font-family="Arial" font-size="20.00" fill="#ffe0c2">11. 편 목록 (AI)</text>
</g>
<!-- produce -->
<g id="node19" class="node">
<title>produce</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2138.02,-522 1807.98,-522 1807.98,-342 2138.02,-342 2138.02,-522"/>
<text xml:space="preserve" text-anchor="start" x="1894.65" y="-465" font-family="Arial" font-size="20.00" fill="#f8fafc">12. 편 제작 시작 (편</text>
<text xml:space="preserve" text-anchor="start" x="1908.55" y="-441" font-family="Arial" font-size="20.00" fill="#f8fafc">전부를 대기열에)</text>
<text xml:space="preserve" text-anchor="start" x="1842.77" y="-418" font-family="Arial" font-size="15.00" fill="#c2f0c2">AUTO_PRODUCE=1(기본)이면 제작을 한</text>
<text xml:space="preserve" text-anchor="start" x="1856.31" y="-400" font-family="Arial" font-size="15.00" fill="#c2f0c2">번도 시작한 기록이 없는 편을 우선순위대</text>
<text xml:space="preserve" text-anchor="start" x="1858.39" y="-382" font-family="Arial" font-size="15.00" fill="#c2f0c2">로 넣고 빈 자리만큼 시작. 0이면 건너뜀.</text>
</g>
<!-- intake -->
<g id="node20" class="node">
<title>intake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3013.02,-3613.2 2692.98,-3613.2 2692.98,-3433.2 3013.02,-3433.2 3013.02,-3613.2"/>
<text xml:space="preserve" text-anchor="start" x="2780.76" y="-3525" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 받기 (intake)</text>
<text xml:space="preserve" text-anchor="start" x="2769.18" y="-3504" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.video_start · owh.intake</text>
</g>
<!-- owh -->
<g id="node21" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4184.02,-180 3863.98,-180 3863.98,0 4184.02,0 4184.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="3977.87" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="3974.15" y="-99.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="3899.39" y="-78.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="3892.7" y="-60.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="3996.91" y="-42.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- workdir -->
<g id="node22" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3858.02,-505.64C3858.02,-514.67 3786.3,-522 3698,-522 3609.7,-522 3537.98,-514.67 3537.98,-505.64 3537.98,-505.64 3537.98,-358.36 3537.98,-358.36 3537.98,-349.33 3609.7,-342 3698,-342 3786.3,-342 3858.02,-349.33 3858.02,-358.36 3858.02,-358.36 3858.02,-505.64 3858.02,-505.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3858.02,-505.64C3858.02,-496.61 3786.3,-489.27 3698,-489.27 3609.7,-489.27 3537.98,-496.61 3537.98,-505.64"/>
<text xml:space="preserve" text-anchor="start" x="3642.43" y="-453.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="3571.56" y="-432.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="3575.06" y="-411.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="3641.74" y="-393.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- layout&#45;&gt;preflight -->
<g id="edge2" class="edge">
<title>layout&#45;&gt;preflight</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2853,-3099.1C2853,-3064.24 2853,-3024.09 2853,-2988.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2855.63,-2988.34 2853,-2980.84 2850.38,-2988.34 2855.63,-2988.34"/>
</g>
<!-- layout&#45;&gt;owh -->
<g id="edge3" class="edge">
<title>layout&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3017.93,-3188.3C3397.4,-3184.53 4300,-3148.33 4300,-2889 4300,-2889 4300,-2889 4300,-431 4300,-332.89 4229.87,-247.29 4160.31,-186.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4162.4,-184.87 4155,-181.96 4158.97,-188.84 4162.4,-184.87"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4300,-1671.5 4300,-1696.5 4462,-1696.5 4462,-1671.5 4300,-1671.5"/>
<text xml:space="preserve" text-anchor="start" x="4300" y="-1682.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 필수 영역 확인</text>
</g>
<!-- preflight&#45;&gt;asr -->
<g id="edge4" class="edge">
<title>preflight&#45;&gt;asr</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2722.18,-2798.1C2668.68,-2761.74 2606.7,-2719.63 2552.35,-2682.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2553.88,-2680.56 2546.2,-2678.52 2550.93,-2684.9 2553.88,-2680.56"/>
</g>
<!-- preflight&#45;&gt;visual -->
<g id="edge5" class="edge">
<title>preflight&#45;&gt;visual</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2853,-2798.1C2853,-2763.24 2853,-2723.09 2853,-2687.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2855.63,-2687.34 2853,-2679.84 2850.38,-2687.34 2855.63,-2687.34"/>
</g>
<!-- preflight&#45;&gt;text_index -->
<g id="edge6" class="edge">
<title>preflight&#45;&gt;text_index</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2983.82,-2798.1C3037.32,-2761.74 3099.3,-2719.63 3153.65,-2682.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3155.07,-2684.9 3159.8,-2678.52 3152.12,-2680.56 3155.07,-2684.9"/>
</g>
<!-- preflight&#45;&gt;owh -->
<g id="edge7" class="edge">
<title>preflight&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3017.98,-2879.18C3340.64,-2859.36 4024,-2793.17 4024,-2588 4024,-2588 4024,-2588 4024,-431 4024,-349.87 4024,-257.85 4024,-190.02"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4026.63,-190.3 4024,-182.8 4021.38,-190.3 4026.63,-190.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="4024,-1509 4024,-1534 4186,-1534 4186,-1509 4024,-1509"/>
<text xml:space="preserve" text-anchor="start" x="4024" y="-1520" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필과 방송 설명 확인</text>
</g>
<!-- asr&#45;&gt;signals -->
<g id="edge8" class="edge">
<title>asr&#45;&gt;signals</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2413,-2497.1C2413,-2462.24 2413,-2422.09 2413,-2386.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2415.63,-2386.34 2413,-2378.84 2410.38,-2386.34 2415.63,-2386.34"/>
</g>
<!-- asr&#45;&gt;timeline -->
<g id="edge9" class="edge">
<title>asr&#45;&gt;timeline</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2534.17,-2497.07C2571.7,-2463.35 2609.37,-2421.88 2633,-2376 2679.86,-2285.03 2691.07,-2167.19 2692.3,-2084.96"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2694.93,-2085.16 2692.38,-2077.64 2689.68,-2085.11 2694.93,-2085.16"/>
</g>
<!-- visual&#45;&gt;timeline -->
<g id="edge10" class="edge">
<title>visual&#45;&gt;timeline</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2828.71,-2497.15C2798.56,-2386.84 2747.3,-2199.28 2715.96,-2084.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2718.58,-2084.25 2714.07,-2077.71 2713.51,-2085.64 2718.58,-2084.25"/>
</g>
<!-- text_index&#45;&gt;timeline -->
<g id="edge11" class="edge">
<title>text_index&#45;&gt;timeline</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3203.55,-2497.15C3091.62,-2385.95 2900.66,-2196.26 2785.52,-2081.88"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2787.7,-2080.35 2780.53,-2076.93 2784,-2084.07 2787.7,-2080.35"/>
</g>
<!-- signals&#45;&gt;timeline -->
<g id="edge12" class="edge">
<title>signals&#45;&gt;timeline</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2495.06,-2196.1C2528.07,-2160.34 2566.22,-2119.02 2599.9,-2082.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2601.8,-2084.33 2604.96,-2077.04 2597.95,-2080.77 2601.8,-2084.33"/>
</g>
<!-- timeline&#45;&gt;layers -->
<g id="edge13" class="edge">
<title>timeline&#45;&gt;layers</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2635.78,-1895.1C2614.55,-1859.64 2590.05,-1818.71 2568.34,-1782.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2570.83,-1781.5 2564.73,-1776.41 2566.33,-1784.2 2570.83,-1781.5"/>
</g>
<!-- layers&#45;&gt;windows -->
<g id="edge14" class="edge">
<title>layers&#45;&gt;windows</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2362.2,-1594.1C2290,-1550.67 2203.1,-1498.4 2129.74,-1454.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2131.24,-1452.11 2123.46,-1450.5 2128.53,-1456.61 2131.24,-1452.11"/>
</g>
<!-- windows&#45;&gt;discover1 -->
<g id="edge15" class="edge">
<title>windows&#45;&gt;discover1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1808.24,-1349C1523.57,-1330.5 923.08,-1278.36 433,-1148 418.14,-1144.05 402.93,-1139.35 387.8,-1134.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="388.68,-1131.75 380.73,-1131.78 386.97,-1136.71 388.68,-1131.75"/>
</g>
<!-- windows&#45;&gt;discover2 -->
<g id="edge16" class="edge">
<title>windows&#45;&gt;discover2</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1808.01,-1336.79C1590.74,-1306.53 1198.2,-1243.82 873,-1148 858.03,-1143.59 842.67,-1138.53 827.36,-1133.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="828.64,-1130.79 820.69,-1130.73 826.87,-1135.73 828.64,-1130.79"/>
</g>
<!-- windows&#45;&gt;discover3 -->
<g id="edge17" class="edge">
<title>windows&#45;&gt;discover3</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1808.07,-1309.35C1673.85,-1268.84 1479.98,-1208.24 1313,-1148 1298.16,-1142.64 1282.83,-1136.9 1267.5,-1131"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1268.72,-1128.66 1260.78,-1128.4 1266.82,-1133.56 1268.72,-1128.66"/>
</g>
<!-- windows&#45;&gt;discover4 -->
<g id="edge18" class="edge">
<title>windows&#45;&gt;discover4</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1842.18,-1269.1C1788.68,-1232.74 1726.7,-1190.63 1672.35,-1153.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1673.88,-1151.56 1666.2,-1149.52 1670.93,-1155.9 1673.88,-1151.56"/>
</g>
<!-- windows&#45;&gt;discover5 -->
<g id="edge19" class="edge">
<title>windows&#45;&gt;discover5</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1973,-1269.1C1973,-1234.24 1973,-1194.09 1973,-1158.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1975.63,-1158.34 1973,-1150.84 1970.38,-1158.34 1975.63,-1158.34"/>
</g>
<!-- windows&#45;&gt;discover6 -->
<g id="edge20" class="edge">
<title>windows&#45;&gt;discover6</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2103.82,-1269.1C2157.32,-1232.74 2219.3,-1190.63 2273.65,-1153.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2275.07,-1155.9 2279.8,-1149.52 2272.12,-1151.56 2275.07,-1155.9"/>
</g>
<!-- windows&#45;&gt;discover7 -->
<g id="edge21" class="edge">
<title>windows&#45;&gt;discover7</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2137.93,-1309.35C2272.15,-1268.84 2466.02,-1208.24 2633,-1148 2647.84,-1142.64 2663.17,-1136.9 2678.5,-1131"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2679.18,-1133.56 2685.22,-1128.4 2677.28,-1128.66 2679.18,-1133.56"/>
</g>
<!-- windows&#45;&gt;discover8 -->
<g id="edge22" class="edge">
<title>windows&#45;&gt;discover8</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2137.99,-1336.79C2355.26,-1306.53 2747.8,-1243.82 3073,-1148 3087.97,-1143.59 3103.33,-1138.53 3118.64,-1133.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3119.13,-1135.73 3125.31,-1130.73 3117.36,-1130.79 3119.13,-1135.73"/>
</g>
<!-- discover1&#45;&gt;episodes -->
<g id="edge23" class="edge">
<title>discover1&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M377.87,-985.21C396.26,-978.74 414.88,-972.82 433,-968 917.34,-839.17 1509.52,-786.74 1798.1,-767.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1797.91,-770.3 1805.22,-767.19 1797.56,-765.07 1797.91,-770.3"/>
</g>
<!-- discover2&#45;&gt;episodes -->
<g id="edge24" class="edge">
<title>discover2&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M817.84,-986.29C836.27,-979.59 854.92,-973.33 873,-968 1193.12,-873.68 1578.49,-811.43 1797.69,-780.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1797.94,-783.27 1805.01,-779.63 1797.22,-778.07 1797.94,-783.27"/>
</g>
<!-- discover3&#45;&gt;episodes -->
<g id="edge25" class="edge">
<title>discover3&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1257.95,-988.69C1276.45,-981.5 1295.08,-974.47 1313,-968 1475.9,-909.23 1664.4,-850.12 1798.14,-809.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1798.76,-812.21 1805.18,-807.53 1797.24,-807.19 1798.76,-812.21"/>
</g>
<!-- discover4&#45;&gt;episodes -->
<g id="edge26" class="edge">
<title>discover4&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1663.82,-968.1C1717.32,-931.74 1779.3,-889.63 1833.65,-852.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1835.07,-854.9 1839.8,-848.52 1832.12,-850.56 1835.07,-854.9"/>
</g>
<!-- discover5&#45;&gt;episodes -->
<g id="edge27" class="edge">
<title>discover5&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1973,-968.1C1973,-933.24 1973,-893.09 1973,-857.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1975.63,-857.34 1973,-849.84 1970.38,-857.34 1975.63,-857.34"/>
</g>
<!-- discover6&#45;&gt;episodes -->
<g id="edge28" class="edge">
<title>discover6&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2282.18,-968.1C2228.68,-931.74 2166.7,-889.63 2112.35,-852.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2113.88,-850.56 2106.2,-848.52 2110.93,-854.9 2113.88,-850.56"/>
</g>
<!-- discover7&#45;&gt;episodes -->
<g id="edge29" class="edge">
<title>discover7&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2688.05,-988.69C2669.55,-981.5 2650.92,-974.47 2633,-968 2470.1,-909.23 2281.6,-850.12 2147.86,-809.66"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2148.76,-807.19 2140.82,-807.53 2147.24,-812.21 2148.76,-807.19"/>
</g>
<!-- discover8&#45;&gt;episodes -->
<g id="edge30" class="edge">
<title>discover8&#45;&gt;episodes</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3128.16,-986.29C3109.73,-979.59 3091.08,-973.33 3073,-968 2752.88,-873.68 2367.51,-811.43 2148.31,-780.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2148.78,-778.07 2140.99,-779.63 2148.06,-783.27 2148.78,-778.07"/>
</g>
<!-- episodes&#45;&gt;produce -->
<g id="edge31" class="edge">
<title>episodes&#45;&gt;produce</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1973,-667.31C1973,-625.47 1973,-575.39 1973,-532.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1975.63,-532.3 1973,-524.8 1970.38,-532.3 1975.63,-532.3"/>
</g>
<!-- episodes&#45;&gt;workdir -->
<g id="edge32" class="edge">
<title>episodes&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2137.85,-748.7C2425.78,-732.12 3036.22,-679.86 3525,-522 3527.53,-521.18 3530.07,-520.33 3532.61,-519.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3533.44,-521.94 3539.6,-516.93 3531.65,-517 3533.44,-521.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3278.26,-582 3278.26,-607 3409.26,-607 3409.26,-582 3278.26,-582"/>
<text xml:space="preserve" text-anchor="start" x="3278.26" y="-593" font-family="Arial" font-size="14.00" fill="#c9c9c9">편 목록과 우선순위</text>
</g>
<!-- produce&#45;&gt;owh -->
<g id="edge33" class="edge">
<title>produce&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2137.81,-403.68C2520.54,-340.23 3466.37,-183.44 3854.07,-119.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3854.3,-121.79 3861.27,-117.98 3853.44,-116.61 3854.3,-121.79"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3121.3,-240 3121.3,-282 3284.3,-282 3284.3,-240 3121.3,-240"/>
<text xml:space="preserve" text-anchor="start" x="3121.3" y="-268" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTO_PRODUCE=1이면</text>
<text xml:space="preserve" text-anchor="start" x="3121.3" y="-251.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">새 편을 대기열에 등록</text>
</g>
<!-- intake&#45;&gt;layout -->
<g id="edge1" class="edge">
<title>intake&#45;&gt;layout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2853,-3433.61C2853,-3389.12 2853,-3335.06 2853,-3289.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2855.63,-3289.44 2853,-3281.94 2850.38,-3289.44 2855.63,-3289.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2853,-3348.2 2853,-3373.2 3064,-3373.2 3064,-3348.2 2853,-3348.2"/>
<text xml:space="preserve" text-anchor="start" x="2853" y="-3359.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">등록 뒤 분석을 요청했을 때 시작</text>
</g>
</g>
</svg>
`;case`draftFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5911pt" height="1845pt"
 viewBox="0.00 0.00 5911.00 1845.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1830.05)">
<g id="clust1" class="cluster">
<title>cluster_draft</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-656 8,-1807 5255.47,-1807 5255.47,-656 8,-656"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1794.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">검토용 편 제작 (DRAFT)</text>
</g>
<!-- meta -->
<g id="node1" class="node">
<title>meta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-901 48,-901 48,-721 378.05,-721 378.05,-901"/>
<text xml:space="preserve" text-anchor="start" x="165.79" y="-803" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 영상 정보</text>
</g>
<!-- sweep -->
<g id="node2" class="node">
<title>sweep</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="829.1,-901 499.05,-901 499.05,-721 829.1,-721 829.1,-901"/>
<text xml:space="preserve" text-anchor="start" x="579.61" y="-827" font-family="Arial" font-size="20.00" fill="#f8fafc">1&#45;1. 컷 훑기 (명령: 컷</text>
<text xml:space="preserve" text-anchor="start" x="583.5" y="-803" font-family="Arial" font-size="20.00" fill="#f8fafc">마다 킬로그·채팅·인</text>
<text xml:space="preserve" text-anchor="start" x="585.73" y="-779" font-family="Arial" font-size="20.00" fill="#f8fafc">물 구간을 미리 뽑음)</text>
</g>
<!-- author -->
<g id="node3" class="node">
<title>author</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1280.14,-901 950.1,-901 950.1,-721 1280.14,-721 1280.14,-901"/>
<text xml:space="preserve" text-anchor="start" x="1040.66" y="-803" font-family="Arial" font-size="20.00" fill="#ffe0c2">2. 편집안 쓰기 (AI)</text>
</g>
<!-- listen -->
<g id="node4" class="node">
<title>listen</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1945.19,-1143 1615.14,-1143 1615.14,-963 1945.19,-963 1945.19,-1143"/>
<text xml:space="preserve" text-anchor="start" x="1665.7" y="-1086" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 마무리·컷 경계 듣기 (명령,</text>
<text xml:space="preserve" text-anchor="start" x="1665.71" y="-1062" font-family="Arial" font-size="20.00" fill="#f8fafc">청음 한도면 기다렸다 이어 감)</text>
<text xml:space="preserve" text-anchor="start" x="1659.73" y="-1039" font-family="Arial" font-size="15.00" fill="#c2f0c2">UNHEARD 설정에 따라 한도를 기다리거</text>
<text xml:space="preserve" text-anchor="start" x="1667.64" y="-1021" font-family="Arial" font-size="15.00" fill="#c2f0c2">나 미청음 경계를 기록. 마무리 종료 2는</text>
<text xml:space="preserve" text-anchor="start" x="1736.41" y="-1003" font-family="Arial" font-size="15.00" fill="#c2f0c2">편집안 HOLD.</text>
</g>
<!-- listen_route -->
<g id="node5" class="node">
<title>listen_route</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2608.24,-1143 2278.19,-1143 2278.19,-963 2608.24,-963 2608.24,-1143"/>
<text xml:space="preserve" text-anchor="start" x="2393.2" y="-1045" font-family="Arial" font-size="20.00" fill="#f0f9ff">마무리 통과?</text>
</g>
<!-- fix_skip -->
<g id="node6" class="node">
<title>fix_skip</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3872.34,-1383 3542.29,-1383 3542.29,-1203 3872.34,-1203 3872.34,-1383"/>
<text xml:space="preserve" text-anchor="start" x="3597.29" y="-1285" font-family="Arial" font-size="20.00" fill="#f8fafc">3&#45;1. 고치기 필요 없음 (통과)</text>
</g>
<!-- plan_fix -->
<g id="node7" class="node">
<title>plan_fix</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3217.29,-1073 2887.24,-1073 2887.24,-893 3217.29,-893 3217.29,-1073"/>
<text xml:space="preserve" text-anchor="start" x="2957.8" y="-975" font-family="Arial" font-size="20.00" fill="#ffe0c2">3&#45;1. HOLD 고치기 (AI)</text>
</g>
<!-- recheck -->
<g id="node8" class="node">
<title>recheck</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3872.34,-1093 3542.29,-1093 3542.29,-913 3872.34,-913 3872.34,-1093"/>
<text xml:space="preserve" text-anchor="start" x="3592.29" y="-1027" font-family="Arial" font-size="20.00" fill="#f8fafc">3&#45;2. 고친 편집안 재검사 (걸리</text>
<text xml:space="preserve" text-anchor="start" x="3601.18" y="-1003" font-family="Arial" font-size="20.00" fill="#f8fafc">면 같은 실행에서 다시 고침)</text>
<text xml:space="preserve" text-anchor="start" x="3585.21" y="-980" font-family="Arial" font-size="15.00" fill="#c2f0c2">FIX_ROUNDS(기본 3) 범위에서 같은 단</text>
<text xml:space="preserve" text-anchor="start" x="3601.04" y="-962" font-family="Arial" font-size="15.00" fill="#c2f0c2">계 안의 수정 호출과 재검사를 되풀이.</text>
</g>
<!-- render -->
<g id="node9" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4323.38,-1166 3993.34,-1166 3993.34,-986 4323.38,-986 4323.38,-1166"/>
<text xml:space="preserve" text-anchor="start" x="4088.35" y="-1080" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 영상 만들기 (검</text>
<text xml:space="preserve" text-anchor="start" x="4088.35" y="-1056" font-family="Arial" font-size="20.00" fill="#f8fafc">사 통과 후 검토용)</text>
</g>
<!-- sheet -->
<g id="node10" class="node">
<title>sheet</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4774.43,-876 4444.38,-876 4444.38,-696 4774.43,-696 4774.43,-876"/>
<text xml:space="preserve" text-anchor="start" x="4533.84" y="-790" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 장면 시트 (효과·</text>
<text xml:space="preserve" text-anchor="start" x="4533.84" y="-766" font-family="Arial" font-size="20.00" fill="#f8fafc">태그·확대마다 1장)</text>
</g>
<!-- sfx -->
<g id="node11" class="node">
<title>sfx</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4774.43,-1166 4444.38,-1166 4444.38,-986 4774.43,-986 4774.43,-1166"/>
<text xml:space="preserve" text-anchor="start" x="4522.17" y="-1080" font-family="Arial" font-size="20.00" fill="#f8fafc">5&#45;1. 효과음 제안 (장면</text>
<text xml:space="preserve" text-anchor="start" x="4511.62" y="-1056" font-family="Arial" font-size="20.00" fill="#f8fafc">유형·판례로 음원 고르기)</text>
</g>
<!-- unused -->
<g id="node12" class="node">
<title>unused</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4774.43,-1456 4444.38,-1456 4444.38,-1276 4774.43,-1276 4774.43,-1456"/>
<text xml:space="preserve" text-anchor="start" x="4497.16" y="-1370" font-family="Arial" font-size="20.00" fill="#f8fafc">5&#45;2. 안 쓴 것 목록 (훑기가 찾</text>
<text xml:space="preserve" text-anchor="start" x="4503.28" y="-1346" font-family="Arial" font-size="20.00" fill="#f8fafc">았지만 편집안에 안 넣은 것)</text>
</g>
<!-- retro -->
<g id="node13" class="node">
<title>retro</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="4774.43,-1746 4444.38,-1746 4444.38,-1566 4774.43,-1566 4774.43,-1746"/>
<text xml:space="preserve" text-anchor="start" x="4538.84" y="-1660" font-family="Arial" font-size="20.00" fill="#f8fafc">5&#45;3. 작성 회고 (검</text>
<text xml:space="preserve" text-anchor="start" x="4533.84" y="-1636" font-family="Arial" font-size="20.00" fill="#f8fafc">사 몇 번, 왜 막혔나)</text>
</g>
<!-- watch -->
<g id="node14" class="node">
<title>watch</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="5215.47,-1166 4895.43,-1166 4895.43,-986 5215.47,-986 5215.47,-1166"/>
<text xml:space="preserve" text-anchor="start" x="4954.32" y="-1088" font-family="Arial" font-size="20.00" fill="#f0f9ff">6. 검토용 영상 보기 (사람)</text>
<text xml:space="preserve" text-anchor="start" x="4934.6" y="-1065" font-family="Arial" font-size="15.00" fill="#b6ecf7">사람이 검토용 출력을 봄. 검토 스위치가 켜</text>
<text xml:space="preserve" text-anchor="start" x="4955.43" y="-1047" font-family="Arial" font-size="15.00" fill="#b6ecf7">져 자동 통과하면 별도 기록을 남김.</text>
</g>
<!-- owh -->
<g id="node15" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2603.24,-616 2283.2,-616 2283.2,-436 2603.24,-436 2603.24,-616"/>
<text xml:space="preserve" text-anchor="start" x="2397.09" y="-556.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="2393.36" y="-535.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="2318.61" y="-514.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="2311.92" y="-496.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="2416.13" y="-478.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- claude -->
<g id="node16" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1945.19,-591 1615.14,-591 1615.14,-411 1945.19,-411 1945.19,-591"/>
<text xml:space="preserve" text-anchor="start" x="1722.37" y="-531.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="1705.75" y="-510.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="1662.01" y="-489.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="1643" y="-471.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="1725.99" y="-453.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- join -->
<g id="node17" class="node">
<title>join</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5880.51,-1311 5560.47,-1311 5560.47,-1131 5880.51,-1131 5880.51,-1311"/>
<text xml:space="preserve" text-anchor="start" x="5659.37" y="-1222.8" font-family="Arial" font-size="20.00" fill="#f8fafc">롱폼 통합 (join)</text>
<text xml:space="preserve" text-anchor="start" x="5670.26" y="-1201.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
</g>
<!-- joinshorts -->
<g id="node18" class="node">
<title>joinshorts</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="5880.51,-1021 5560.47,-1021 5560.47,-841 5880.51,-841 5880.51,-1021"/>
<text xml:space="preserve" text-anchor="start" x="5628.81" y="-932.8" font-family="Arial" font-size="20.00" fill="#f8fafc">쇼츠 통합 (join&#45;shorts)</text>
<text xml:space="preserve" text-anchor="start" x="5629.45" y="-911.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join &#45;&#45;format short</text>
</g>
<!-- meta&#45;&gt;sweep -->
<g id="edge4" class="edge">
<title>meta&#45;&gt;sweep</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-811C414.12,-811 452.44,-811 488.89,-811"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-813.63 496.09,-811 488.59,-808.38 488.59,-813.63"/>
</g>
<!-- sweep&#45;&gt;author -->
<g id="edge5" class="edge">
<title>sweep&#45;&gt;author</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-811C865.16,-811 903.48,-811 939.94,-811"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-813.63 947.14,-811 939.64,-808.38 939.64,-813.63"/>
</g>
<!-- author&#45;&gt;listen -->
<g id="edge7" class="edge">
<title>author&#45;&gt;listen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1280.02,-871.88C1300.26,-879.35 1320.67,-886.87 1340.14,-894 1427.46,-925.99 1524.68,-961.23 1605.39,-990.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1604.35,-992.81 1612.3,-992.89 1606.14,-987.87 1604.35,-992.81"/>
</g>
<!-- author&#45;&gt;owh -->
<g id="edge6" class="edge">
<title>author&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1279.98,-793.05C1362.83,-782.85 1464.72,-768.59 1555.14,-751 1808.14,-701.79 2096.71,-624.6 2274.17,-574.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2281.24,-572.65 2274.94,-577.94 2280.11,-573.49 2274.16,-575.17 2274.02,-574.69 2273.89,-574.21 2279.84,-572.53 2273.11,-571.44 2281.24,-572.65"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1685.17,-737.45 1685.17,-779.45 1875.17,-779.45 1875.17,-737.45 1685.17,-737.45"/>
<text xml:space="preserve" text-anchor="start" x="1685.17" y="-765.45" font-family="Arial" font-size="14.00" fill="#c9c9c9">오버워치의 기존 가로 편집안</text>
<text xml:space="preserve" text-anchor="start" x="1685.17" y="-748.65" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 세로 창 방식으로 바꿀 때</text>
</g>
<!-- author&#45;&gt;claude -->
<g id="edge8" class="edge">
<title>author&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1279.91,-731.62C1300.17,-721.93 1320.61,-712.2 1340.14,-703 1427.48,-661.86 1525,-616.89 1605.91,-579.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1606.7,-582.37 1612.43,-576.86 1604.52,-577.6 1606.7,-582.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1340.14,-703 1340.14,-728 1555.14,-728 1555.14,-703 1340.14,-703"/>
<text xml:space="preserve" text-anchor="start" x="1340.14" y="-714" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTHOR_MODEL 로 편집안 작성</text>
</g>
<!-- listen&#45;&gt;listen_route -->
<g id="edge10" class="edge">
<title>listen&#45;&gt;listen_route</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1945,-1053C2043.14,-1053 2167.83,-1053 2267.8,-1053"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2267.79,-1055.63 2275.29,-1053 2267.79,-1050.38 2267.79,-1055.63"/>
</g>
<!-- listen&#45;&gt;owh -->
<g id="edge9" class="edge">
<title>listen&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1945.15,-1008.65C2052.93,-976.31 2180.71,-930.84 2218.19,-888 2295.99,-799.07 2209.65,-725.25 2278.19,-629 2279.4,-627.31 2280.64,-625.63 2281.92,-623.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2283.91,-625.69 2286.67,-618.24 2279.87,-622.35 2283.91,-625.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2005.19,-988.06 2005.19,-1013.06 2218.19,-1013.06 2218.19,-988.06 2005.19,-988.06"/>
<text xml:space="preserve" text-anchor="start" x="2005.19" y="-999.06" font-family="Arial" font-size="14.00" fill="#c9c9c9">plan_finish &#45;&#45;listen &#45;&#45;wait&#45;quota</text>
</g>
<!-- listen_route&#45;&gt;fix_skip -->
<g id="edge11" class="edge">
<title>listen_route&#45;&gt;fix_skip</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2607.92,-1084.13C2846.56,-1129.51 3288.05,-1213.46 3532.35,-1259.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3531.57,-1262.44 3539.42,-1261.26 3532.55,-1257.28 3531.57,-1262.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3018.26,-1196.86 3018.26,-1221.86 3086.26,-1221.86 3086.26,-1196.86 3018.26,-1196.86"/>
<text xml:space="preserve" text-anchor="start" x="3018.26" y="-1207.86" font-family="Arial" font-size="14.00" fill="#c9c9c9">통과 (ok)</text>
</g>
<!-- listen_route&#45;&gt;plan_fix -->
<g id="edge12" class="edge">
<title>listen_route&#45;&gt;plan_fix</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2608.09,-1034.1C2691.35,-1024.5 2792.54,-1012.83 2877.2,-1003.07"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2877.28,-1005.7 2884.43,-1002.24 2876.68,-1000.49 2877.28,-1005.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2668.24,-1026.33 2668.24,-1051.33 2827.24,-1051.33 2827.24,-1026.33 2668.24,-1026.33"/>
<text xml:space="preserve" text-anchor="start" x="2668.24" y="-1037.33" font-family="Arial" font-size="14.00" fill="#c9c9c9">멈춤 → AI 가 고침 (hold)</text>
</g>
<!-- fix_skip&#45;&gt;render -->
<g id="edge13" class="edge">
<title>fix_skip&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3872.33,-1213.74C3908.71,-1196.16 3947.38,-1177.47 3984.11,-1159.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3985.07,-1162.17 3990.68,-1156.55 3982.79,-1157.45 3985.07,-1162.17"/>
</g>
<!-- plan_fix&#45;&gt;recheck -->
<g id="edge15" class="edge">
<title>plan_fix&#45;&gt;recheck</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3217,-947.87C3237.22,-944.63 3257.67,-941.87 3277.29,-940 3367.99,-931.37 3392.03,-927.55 3482.29,-940 3498.77,-942.27 3515.74,-945.44 3532.62,-949.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3531.69,-951.65 3539.59,-950.75 3532.86,-946.53 3531.69,-951.65"/>
</g>
<!-- plan_fix&#45;&gt;owh -->
<g id="edge14" class="edge">
<title>plan_fix&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2887.54,-936.55C2811.92,-907.77 2726.24,-863.67 2668.24,-799 2614.74,-739.35 2658.29,-691.57 2608.24,-629 2606.63,-626.99 2604.97,-625.01 2603.27,-623.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2605.53,-621.63 2598.52,-617.89 2601.66,-625.19 2605.53,-621.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2697.74,-910.81 2697.74,-935.81 2797.74,-935.81 2797.74,-910.81 2697.74,-910.81"/>
<text xml:space="preserve" text-anchor="start" x="2697.74" y="-921.81" font-family="Arial" font-size="14.00" fill="#c9c9c9">고치기 지시문</text>
</g>
<!-- recheck&#45;&gt;plan_fix -->
<g id="edge16" class="edge">
<title>recheck&#45;&gt;plan_fix</title>
<path fill="none" stroke="#ac4d39" stroke-width="2" stroke-dasharray="5,2" d="M3542.3,-997.98C3446.31,-995.04 3325.18,-991.33 3227.49,-988.34"/>
<polygon fill="#ac4d39" stroke="#ac4d39" stroke-width="2" points="3227.82,-985.72 3220.24,-988.11 3227.65,-990.97 3227.82,-985.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3294.79,-995.96 3294.79,-1037.96 3464.79,-1037.96 3464.79,-995.96 3294.79,-995.96"/>
<text xml:space="preserve" text-anchor="start" x="3294.79" y="-1023.96" font-family="Arial" font-size="14.00" fill="#fcd9d2">같은 재검사 단계 안에서</text>
<text xml:space="preserve" text-anchor="start" x="3294.79" y="-1007.16" font-family="Arial" font-size="14.00" fill="#fcd9d2">다시 수정 (FIX_ROUNDS)</text>
</g>
<!-- recheck&#45;&gt;render -->
<g id="edge17" class="edge">
<title>recheck&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3872.33,-1029.66C3908.4,-1035.53 3946.72,-1041.76 3983.18,-1047.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3982.59,-1050.25 3990.42,-1048.86 3983.44,-1045.07 3982.59,-1050.25"/>
</g>
<!-- render&#45;&gt;sheet -->
<g id="edge19" class="edge">
<title>render&#45;&gt;sheet</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4298.67,-986.03C4350.02,-952.87 4408.35,-915.2 4460.44,-881.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4461.66,-883.9 4466.54,-877.62 4458.81,-879.49 4461.66,-883.9"/>
</g>
<!-- render&#45;&gt;sfx -->
<g id="edge20" class="edge">
<title>render&#45;&gt;sfx</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4323.38,-1076C4359.45,-1076 4397.77,-1076 4434.23,-1076"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4433.93,-1078.63 4441.43,-1076 4433.93,-1073.38 4433.93,-1078.63"/>
</g>
<!-- render&#45;&gt;unused -->
<g id="edge21" class="edge">
<title>render&#45;&gt;unused</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4298.67,-1165.97C4350.02,-1199.13 4408.35,-1236.8 4460.44,-1270.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4458.81,-1272.51 4466.54,-1274.38 4461.66,-1268.1 4458.81,-1272.51"/>
</g>
<!-- render&#45;&gt;retro -->
<g id="edge22" class="edge">
<title>render&#45;&gt;retro</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4208.68,-1165.84C4261.04,-1257.37 4349.25,-1401.09 4444.38,-1511 4458.62,-1527.45 4474.69,-1543.79 4491.06,-1559.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4489.11,-1561.02 4496.39,-1564.22 4492.7,-1557.18 4489.11,-1561.02"/>
</g>
<!-- render&#45;&gt;owh -->
<g id="edge18" class="edge">
<title>render&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4061.66,-986.26C4009.31,-941.66 3941.22,-890.49 3872.34,-858 3445.64,-656.77 2888.26,-572.9 2613.05,-541.93"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2613.74,-539.36 2605.99,-541.14 2613.15,-544.58 2613.74,-539.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3277.29,-710.05 3277.29,-735.05 3482.29,-735.05 3482.29,-710.05 3277.29,-710.05"/>
<text xml:space="preserve" text-anchor="start" x="3277.29" y="-721.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">검사 통과 후 검토용(draft) 렌더</text>
</g>
<!-- sheet&#45;&gt;watch -->
<g id="edge24" class="edge">
<title>sheet&#45;&gt;watch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4748.17,-875.97C4798.95,-909.13 4856.63,-946.8 4908.13,-980.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4906.43,-982.46 4914.14,-984.36 4909.3,-978.07 4906.43,-982.46"/>
</g>
<!-- sheet&#45;&gt;owh -->
<g id="edge23" class="edge">
<title>sheet&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4561,-696.15C4490.66,-576.56 4346.57,-380 4159.36,-380 3051.26,-380 3051.26,-380 3051.26,-380 2899.95,-380 2733.15,-423.41 2612.75,-462.89"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2612.25,-460.29 2605.95,-465.14 2613.9,-465.28 2612.25,-460.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3671.31,-380 3671.31,-405 3743.31,-405 3743.31,-380 3671.31,-380"/>
<text xml:space="preserve" text-anchor="start" x="3671.31" y="-391" font-family="Arial" font-size="14.00" fill="#c9c9c9">장면 시트</text>
</g>
<!-- sfx&#45;&gt;watch -->
<g id="edge25" class="edge">
<title>sfx&#45;&gt;watch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4774.18,-1076C4810.44,-1076 4848.93,-1076 4885.4,-1076"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4885.1,-1078.63 4892.6,-1076 4885.1,-1073.38 4885.1,-1078.63"/>
</g>
<!-- unused&#45;&gt;watch -->
<g id="edge26" class="edge">
<title>unused&#45;&gt;watch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M4748.17,-1276.03C4798.95,-1242.87 4856.63,-1205.2 4908.13,-1171.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="4909.3,-1173.93 4914.14,-1167.64 4906.43,-1169.54 4909.3,-1173.93"/>
</g>
<!-- watch&#45;&gt;join -->
<g id="edge27" class="edge">
<title>watch&#45;&gt;join</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M5215.27,-1110.73C5316.6,-1132.89 5447.79,-1161.58 5550.96,-1184.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5558.16,-1185.72 5550.11,-1187.41 5556.77,-1185.93 5550.72,-1184.6 5550.83,-1184.12 5550.94,-1183.63 5556.98,-1184.95 5551.55,-1180.82 5558.16,-1185.72"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5282.47,-1169.96 5282.47,-1194.96 5493.47,-1194.96 5493.47,-1169.96 5282.47,-1169.96"/>
<text xml:space="preserve" text-anchor="start" x="5282.47" y="-1180.96" font-family="Arial" font-size="14.00" fill="#c9c9c9">롱폼 편에서 별도 통합 작업 시작</text>
</g>
<!-- watch&#45;&gt;joinshorts -->
<g id="edge28" class="edge">
<title>watch&#45;&gt;joinshorts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M5215.27,-1041.27C5316.6,-1019.11 5447.79,-990.42 5550.96,-967.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="5558.16,-966.28 5551.55,-971.18 5556.98,-967.05 5550.94,-968.37 5550.83,-967.88 5550.72,-967.4 5556.77,-966.07 5550.11,-964.59 5558.16,-966.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="5275.47,-1024.96 5275.47,-1049.96 5500.47,-1049.96 5500.47,-1024.96 5275.47,-1024.96"/>
<text xml:space="preserve" text-anchor="start" x="5275.47" y="-1035.96" font-family="Arial" font-size="14.00" fill="#c9c9c9">세로 쇼츠에서 별도 통합 작업 시작</text>
</g>
<!-- owh&#45;&gt;meta -->
<g id="edge1" class="edge">
<title>owh&#45;&gt;meta</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2386.64,-436.18C2285.97,-285.94 2058,0 1781.17,0 663.07,0 663.07,0 663.07,0 341.63,0 248.42,-493.65 222.98,-710.67"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="220.38,-710.35 222.13,-718.1 225.59,-710.95 220.38,-710.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1018.12,0 1018.12,-25 1212.12,-25 1212.12,0 1018.12,0"/>
<text xml:space="preserve" text-anchor="start" x="1018.12" y="-11" font-family="Arial" font-size="14.00" fill="#c9c9c9">빈 자리만큼 검토용 작업 시작</text>
</g>
<!-- owh&#45;&gt;author -->
<g id="edge2" class="edge">
<title>owh&#45;&gt;author</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2288.67,-436.13C2119.72,-349.44 1842.01,-243.29 1615.14,-331 1422.98,-405.29 1264.45,-595.25 1180.65,-712.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1178.69,-710.92 1176.5,-718.56 1182.98,-713.96 1178.69,-710.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1714.67,-331 1714.67,-356 1845.67,-356 1845.67,-331 1714.67,-331"/>
<text xml:space="preserve" text-anchor="start" x="1714.67" y="-342" font-family="Arial" font-size="14.00" fill="#c9c9c9">편집안 작성 지시문</text>
</g>
<!-- owh&#45;&gt;plan_fix -->
<g id="edge3" class="edge">
<title>owh&#45;&gt;plan_fix</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2594.49,-615.88C2697.04,-677.4 2816.27,-749.38 2827.24,-758 2875.79,-796.16 2924.75,-844 2964.46,-885.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2962.37,-887.36 2969.43,-891.01 2966.18,-883.75 2962.37,-887.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2675.24,-758 2675.24,-783 2820.24,-783 2820.24,-758 2675.24,-758"/>
<text xml:space="preserve" text-anchor="start" x="2675.24" y="-769" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 수정 지시문</text>
</g>
</g>
</svg>
`;case`joinFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1583pt" height="1353pt"
 viewBox="0.00 0.00 1583.00 1353.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1338.05)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#29472f" stroke="#1c3021" points="8,-612 8,-1315 1545.14,-1315 1545.14,-612 8,-612"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1302.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_join</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="48,-652 48,-933 1505.14,-933 1505.14,-652 48,-652"/>
<text xml:space="preserve" text-anchor="start" x="56" y="-920.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">롱폼 통합 (JOIN)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_joinshorts</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="48,-973 48,-1254 1505.14,-1254 1505.14,-973 48,-973"/>
<text xml:space="preserve" text-anchor="start" x="56" y="-1241.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">쇼츠 통합 (JOIN&#45;SHORTS)</text>
</g>
<g id="clust4" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="1100.1,-8 1100.1,-604 1510.14,-604 1510.14,-8 1100.1,-8"/>
<text xml:space="preserve" text-anchor="start" x="1108.1" y="-591.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- collect -->
<g id="node1" class="node">
<title>collect</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="418.05,-872 88,-872 88,-692 418.05,-692 418.05,-872"/>
<text xml:space="preserve" text-anchor="start" x="152.45" y="-786" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 편 모으기 (명령: 편마다</text>
<text xml:space="preserve" text-anchor="start" x="155.23" y="-762" font-family="Arial" font-size="20.00" fill="#f8fafc">가장 최근 검토 완료 영상)</text>
</g>
<!-- join -->
<g id="node2" class="node">
<title>join</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="869.1,-872 539.05,-872 539.05,-692 869.1,-692 869.1,-872"/>
<text xml:space="preserve" text-anchor="start" x="634.61" y="-786" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 범퍼 넣어 한 통</text>
<text xml:space="preserve" text-anchor="start" x="641.85" y="-762" font-family="Arial" font-size="20.00" fill="#f8fafc">으로 잇기 (명령)</text>
</g>
<!-- watch -->
<g id="node3" class="node">
<title>watch</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1465.14,-872 1145.1,-872 1145.1,-692 1465.14,-692 1465.14,-872"/>
<text xml:space="preserve" text-anchor="start" x="1192.88" y="-774" font-family="Arial" font-size="20.00" fill="#f0f9ff">3. 이어 붙인 롱폼 보기 (사람)</text>
</g>
<!-- collect_1 -->
<g id="node4" class="node">
<title>collect_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="418.05,-1193 88,-1193 88,-1013 418.05,-1013 418.05,-1193"/>
<text xml:space="preserve" text-anchor="start" x="171.9" y="-1119" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 쇼츠 편 모으기 (명</text>
<text xml:space="preserve" text-anchor="start" x="164.12" y="-1095" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 편마다 가장 최근 검</text>
<text xml:space="preserve" text-anchor="start" x="171.9" y="-1071" font-family="Arial" font-size="20.00" fill="#f8fafc">토 완료 영상, 세로만)</text>
</g>
<!-- join_1 -->
<g id="node5" class="node">
<title>join_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="869.1,-1193 539.05,-1193 539.05,-1013 869.1,-1013 869.1,-1193"/>
<text xml:space="preserve" text-anchor="start" x="634.61" y="-1107" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 범퍼 넣어 한 통</text>
<text xml:space="preserve" text-anchor="start" x="641.85" y="-1083" font-family="Arial" font-size="20.00" fill="#f8fafc">으로 잇기 (명령)</text>
</g>
<!-- watch_1 -->
<g id="node6" class="node">
<title>watch_1</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1465.14,-1193 1145.1,-1193 1145.1,-1013 1465.14,-1013 1465.14,-1193"/>
<text xml:space="preserve" text-anchor="start" x="1192.88" y="-1095" font-family="Arial" font-size="20.00" fill="#f0f9ff">3. 이어 붙인 영상 보기 (사람)</text>
</g>
<!-- joiner -->
<g id="node7" class="node">
<title>joiner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1470.14,-228 1140.1,-228 1140.1,-48 1470.14,-48 1470.14,-228"/>
<text xml:space="preserve" text-anchor="start" x="1249.55" y="-177.8" font-family="Arial" font-size="20.00" fill="#f8fafc">범퍼 넣어 잇기</text>
<text xml:space="preserve" text-anchor="start" x="1254.89" y="-156.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
<text xml:space="preserve" text-anchor="start" x="1190.51" y="-135.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목</text>
<text xml:space="preserve" text-anchor="start" x="1211.35" y="-117.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">범퍼를 붙임. 기본은 스트림 복사,</text>
<text xml:space="preserve" text-anchor="start" x="1181.13" y="-99.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">REENCODE=1이면 전체 인코딩. 쇼츠 통</text>
<text xml:space="preserve" text-anchor="start" x="1246.78" y="-81.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">합은 세로 편을 모음.</text>
</g>
<!-- ff -->
<g id="node8" class="node">
<title>ff</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1470.14,-543 1140.1,-543 1140.1,-363 1470.14,-363 1470.14,-543"/>
<text xml:space="preserve" text-anchor="start" x="1255.1" y="-483.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ffmpeg 통로</text>
<text xml:space="preserve" text-anchor="start" x="1287.78" y="-462.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.ff</text>
<text xml:space="preserve" text-anchor="start" x="1179.66" y="-441.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스</text>
<text xml:space="preserve" text-anchor="start" x="1201.34" y="-423.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.</text>
<text xml:space="preserve" text-anchor="start" x="1203.22" y="-405.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">OWH_POOL=off 면 풀 없이 실행</text>
</g>
<!-- collect&#45;&gt;join -->
<g id="edge1" class="edge">
<title>collect&#45;&gt;join</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M418.05,-782C454.12,-782 492.44,-782 528.89,-782"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="528.59,-784.63 536.09,-782 528.59,-779.38 528.59,-784.63"/>
</g>
<!-- join&#45;&gt;watch -->
<g id="edge3" class="edge">
<title>join&#45;&gt;watch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M868.76,-782C951.4,-782 1051.54,-782 1134.94,-782"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1134.75,-784.63 1142.25,-782 1134.75,-779.38 1134.75,-784.63"/>
</g>
<!-- join&#45;&gt;joiner -->
<g id="edge4" class="edge">
<title>join&#45;&gt;joiner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M733.69,-692.19C767.72,-597.02 832.37,-446.96 929.1,-347 985.65,-288.56 1062.11,-241.97 1131.24,-207.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1132.21,-210.2 1137.79,-204.54 1129.9,-205.48 1132.21,-210.2"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="953.1,-347 953.1,-372 1056.1,-372 1056.1,-347 953.1,-347"/>
<text xml:space="preserve" text-anchor="start" x="953.1" y="-358" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼 넣어 잇기</text>
</g>
<!-- collect_1&#45;&gt;join_1 -->
<g id="edge2" class="edge">
<title>collect_1&#45;&gt;join_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M418.05,-1103C454.12,-1103 492.44,-1103 528.89,-1103"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="528.59,-1105.63 536.09,-1103 528.59,-1100.38 528.59,-1105.63"/>
</g>
<!-- join_1&#45;&gt;watch_1 -->
<g id="edge5" class="edge">
<title>join_1&#45;&gt;watch_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M868.76,-1103C951.4,-1103 1051.54,-1103 1134.94,-1103"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1134.75,-1105.63 1142.25,-1103 1134.75,-1100.38 1134.75,-1105.63"/>
</g>
<!-- join_1&#45;&gt;joiner -->
<g id="edge6" class="edge">
<title>join_1&#45;&gt;joiner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M823.18,-1013.06C840.06,-996.69 856.09,-978.79 869.1,-960 1021.68,-739.62 1003.01,-651.73 1080.1,-395 1091.51,-357 1079.32,-341.8 1100.1,-308 1116.6,-281.15 1138.83,-256.52 1162.56,-234.84"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1164.22,-236.88 1168.05,-229.92 1160.72,-232.96 1164.22,-236.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="929.1,-863.16 929.1,-888.16 1080.1,-888.16 1080.1,-863.16 929.1,-863.16"/>
<text xml:space="preserve" text-anchor="start" x="929.1" y="-874.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">&#45;&#45;format short, 세로만</text>
</g>
<!-- joiner&#45;&gt;ff -->
<g id="edge7" class="edge">
<title>joiner&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1305.12,-227.84C1305.12,-266.82 1305.12,-312.62 1305.12,-352.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1302.5,-352.51 1305.12,-360.01 1307.75,-352.51 1302.5,-352.51"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1217.12,-283 1217.12,-308 1362.12,-308 1362.12,-283 1217.12,-283"/>
<text xml:space="preserve" text-anchor="start" x="1217.12" y="-294" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼와 통합본을 처리</text>
</g>
</g>
</svg>
`;case`reportFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3850pt" height="569pt"
 viewBox="0.00 0.00 3850.00 569.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 554.05)">
<g id="clust1" class="cluster">
<title>cluster_report</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-250 8,-531 3240.34,-531 3240.34,-250 8,-250"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-518.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">제작 보고서 (REPORT)</text>
</g>
<!-- collect -->
<g id="node1" class="node">
<title>collect</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-470 48,-470 48,-290 378.05,-290 378.05,-470"/>
<text xml:space="preserve" text-anchor="start" x="115.23" y="-396" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 자료 모으기 (명령: 편·</text>
<text xml:space="preserve" text-anchor="start" x="115.78" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">작업·시간·타임라인 글자</text>
<text xml:space="preserve" text-anchor="start" x="112.44" y="-348" font-family="Arial" font-size="20.00" fill="#f8fafc">자료 → report.json 초안)</text>
</g>
<!-- pictures -->
<g id="node2" class="node">
<title>pictures</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="829.1,-470 499.05,-470 499.05,-290 829.1,-290 829.1,-470"/>
<text xml:space="preserve" text-anchor="start" x="586.27" y="-384" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 장면 그림·타임라</text>
<text xml:space="preserve" text-anchor="start" x="590.73" y="-360" font-family="Arial" font-size="20.00" fill="#f8fafc">인 그림 준비 (명령)</text>
</g>
<!-- html -->
<g id="node3" class="node">
<title>html</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1280.14,-470 950.1,-470 950.1,-290 1280.14,-290 1280.14,-470"/>
<text xml:space="preserve" text-anchor="start" x="1011.78" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 본문 HTML 쓰기 (명령)</text>
</g>
<!-- pdf -->
<g id="node4" class="node">
<title>pdf</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1847.19,-470 1517.14,-470 1517.14,-290 1847.19,-290 1847.19,-470"/>
<text xml:space="preserve" text-anchor="start" x="1597.71" y="-384" font-family="Arial" font-size="20.00" fill="#f8fafc">4. PDF 만들기 (명령:</text>
<text xml:space="preserve" text-anchor="start" x="1578.24" y="-360" font-family="Arial" font-size="20.00" fill="#f8fafc">Chrome 으로 report.pdf)</text>
</g>
<!-- timeline -->
<g id="node5" class="node">
<title>timeline</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2298.24,-470 1968.19,-470 1968.19,-290 2298.24,-290 2298.24,-470"/>
<text xml:space="preserve" text-anchor="start" x="2018.75" y="-384" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 타임라인 단독 PDF 만들기</text>
<text xml:space="preserve" text-anchor="start" x="2025.41" y="-360" font-family="Arial" font-size="20.00" fill="#f8fafc">(명령: 공유용 timeline.pdf)</text>
</g>
<!-- check -->
<g id="node6" class="node">
<title>check</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2749.29,-470 2419.24,-470 2419.24,-290 2749.29,-290 2749.29,-470"/>
<text xml:space="preserve" text-anchor="start" x="2483.69" y="-384" font-family="Arial" font-size="20.00" fill="#f8fafc">6. 확인 (명령: 파일 있음 ·</text>
<text xml:space="preserve" text-anchor="start" x="2480.63" y="-360" font-family="Arial" font-size="20.00" fill="#f8fafc">쪽수 &gt; 0 · 빠진 자료 목록)</text>
</g>
<!-- deliver -->
<g id="node7" class="node">
<title>deliver</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3200.34,-470 2870.29,-470 2870.29,-290 3200.34,-290 3200.34,-470"/>
<text xml:space="preserve" text-anchor="start" x="2946.93" y="-396" font-family="Arial" font-size="20.00" fill="#f8fafc">7. upload/보고서 폴더</text>
<text xml:space="preserve" text-anchor="start" x="2951.41" y="-372" font-family="Arial" font-size="20.00" fill="#f8fafc">에 두기 (명령: 같은 파</text>
<text xml:space="preserve" text-anchor="start" x="2943.08" y="-348" font-family="Arial" font-size="20.00" fill="#f8fafc">일 복사, 중간 파일 정리)</text>
</g>
<!-- owh -->
<g id="node8" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1842.19,-180 1522.15,-180 1522.15,0 1842.19,0 1842.19,-180"/>
<text xml:space="preserve" text-anchor="start" x="1636.04" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="1632.31" y="-99.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="1557.56" y="-78.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="1550.87" y="-60.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="1655.08" y="-42.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- workdir -->
<g id="node9" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M3820.38,-453.64C3820.38,-462.67 3748.65,-470 3660.36,-470 3572.06,-470 3500.34,-462.67 3500.34,-453.64 3500.34,-453.64 3500.34,-306.36 3500.34,-306.36 3500.34,-297.33 3572.06,-290 3660.36,-290 3748.65,-290 3820.38,-297.33 3820.38,-306.36 3820.38,-306.36 3820.38,-453.64 3820.38,-453.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M3820.38,-453.64C3820.38,-444.61 3748.65,-437.27 3660.36,-437.27 3572.06,-437.27 3500.34,-444.61 3500.34,-453.64"/>
<text xml:space="preserve" text-anchor="start" x="3604.79" y="-401.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="3533.91" y="-380.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="3537.42" y="-359.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="3604.1" y="-341.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- collect&#45;&gt;pictures -->
<g id="edge1" class="edge">
<title>collect&#45;&gt;pictures</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-380C414.12,-380 452.44,-380 488.89,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-382.63 496.09,-380 488.59,-377.38 488.59,-382.63"/>
</g>
<!-- pictures&#45;&gt;html -->
<g id="edge2" class="edge">
<title>pictures&#45;&gt;html</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-380C865.16,-380 903.48,-380 939.94,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-382.63 947.14,-380 939.64,-377.38 939.64,-382.63"/>
</g>
<!-- html&#45;&gt;pdf -->
<g id="edge3" class="edge">
<title>html&#45;&gt;pdf</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1279.93,-380C1351.21,-380 1434.81,-380 1507.19,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1506.8,-382.63 1514.3,-380 1506.8,-377.38 1506.8,-382.63"/>
</g>
<!-- html&#45;&gt;owh -->
<g id="edge4" class="edge">
<title>html&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1279.93,-295.93C1353.21,-258.32 1439.52,-214.02 1513.27,-176.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1514.03,-178.73 1519.51,-172.97 1511.64,-174.06 1514.03,-178.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1340.14,-260.97 1340.14,-285.97 1457.14,-285.97 1457.14,-260.97 1340.14,-260.97"/>
<text xml:space="preserve" text-anchor="start" x="1340.14" y="-271.97" font-family="Arial" font-size="14.00" fill="#c9c9c9">보고서 본문 작성</text>
</g>
<!-- pdf&#45;&gt;timeline -->
<g id="edge5" class="edge">
<title>pdf&#45;&gt;timeline</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1847.19,-380C1883.26,-380 1921.58,-380 1958.03,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1957.74,-382.63 1965.24,-380 1957.74,-377.38 1957.74,-382.63"/>
</g>
<!-- timeline&#45;&gt;check -->
<g id="edge6" class="edge">
<title>timeline&#45;&gt;check</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2298.24,-380C2334.31,-380 2372.63,-380 2409.08,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2408.78,-382.63 2416.28,-380 2408.78,-377.38 2408.78,-382.63"/>
</g>
<!-- check&#45;&gt;deliver -->
<g id="edge7" class="edge">
<title>check&#45;&gt;deliver</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2749.29,-380C2785.36,-380 2823.68,-380 2860.13,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2859.83,-382.63 2867.33,-380 2859.83,-377.38 2859.83,-382.63"/>
</g>
<!-- deliver&#45;&gt;workdir -->
<g id="edge8" class="edge">
<title>deliver&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3200.01,-380C3289.06,-380 3399.08,-380 3489.12,-380"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3488.92,-382.63 3496.42,-380 3488.92,-377.38 3488.92,-382.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3260.34,-380 3260.34,-405 3440.34,-405 3440.34,-380 3260.34,-380"/>
<text xml:space="preserve" text-anchor="start" x="3260.34" y="-391" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/보고서에 결과 보관</text>
</g>
</g>
</svg>
`;case`driveBackupFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3760pt" height="690pt"
 viewBox="0.00 0.00 3760.00 690.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 675.05)">
<g id="clust1" class="cluster">
<title>cluster_drivebackup</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-371 8,-652 3722.38,-652 3722.38,-371 8,-371"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-639.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">드라이브 백업 (DRIVE&#45;BACKUP)</text>
</g>
<!-- access -->
<g id="node1" class="node">
<title>access</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-591 48,-591 48,-411 378.05,-411 378.05,-591"/>
<text xml:space="preserve" text-anchor="start" x="115.23" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 드라이브 접속 확인 (명</text>
<text xml:space="preserve" text-anchor="start" x="110.23" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 인증·남은 용량. 인증이</text>
<text xml:space="preserve" text-anchor="start" x="122.02" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">없으면 &quot;잠김&quot;으로 멈춤)</text>
</g>
<!-- plan -->
<g id="node2" class="node">
<title>plan</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="829.1,-591 499.05,-591 499.05,-411 829.1,-411 829.1,-591"/>
<text xml:space="preserve" text-anchor="start" x="569.05" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 올릴 목록·해시 (명령:</text>
<text xml:space="preserve" text-anchor="start" x="564.05" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 공간 훑기 → 큰 파일/</text>
<text xml:space="preserve" text-anchor="start" x="569.59" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">묶음 나누기 → sha256)</text>
</g>
<!-- large -->
<g id="node3" class="node">
<title>large</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1280.14,-591 950.1,-591 950.1,-411 1280.14,-411 1280.14,-591"/>
<text xml:space="preserve" text-anchor="start" x="1022.88" y="-505" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 큰 파일 올리기 (명령:</text>
<text xml:space="preserve" text-anchor="start" x="1002.31" y="-481" font-family="Arial" font-size="20.00" fill="#f8fafc">rclone copy, 끊기면 이어서)</text>
</g>
<!-- bundles -->
<g id="node4" class="node">
<title>bundles</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1731.19,-591 1401.14,-591 1401.14,-411 1731.19,-411 1731.19,-591"/>
<text xml:space="preserve" text-anchor="start" x="1471.7" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 작은 파일 묶어 올리기</text>
<text xml:space="preserve" text-anchor="start" x="1470.6" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">(명령: tar 묶음 만들기 →</text>
<text xml:space="preserve" text-anchor="start" x="1479.49" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">올리기 → 같은지 확인)</text>
</g>
<!-- verify -->
<g id="node5" class="node">
<title>verify</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2329.24,-591 1999.19,-591 1999.19,-411 2329.24,-411 2329.24,-591"/>
<text xml:space="preserve" text-anchor="start" x="2055.3" y="-505" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 검증 (명령: 큰 파일 크기·</text>
<text xml:space="preserve" text-anchor="start" x="2057.8" y="-481" font-family="Arial" font-size="20.00" fill="#f8fafc">해시 대조 + 묶음 해시 대조)</text>
</g>
<!-- record -->
<g id="node6" class="node">
<title>record</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2780.29,-591 2450.24,-591 2450.24,-411 2780.29,-411 2780.29,-591"/>
<text xml:space="preserve" text-anchor="start" x="2503.57" y="-505" font-family="Arial" font-size="20.00" fill="#f8fafc">6. 백업 기록 쓰기 (명령: 작업</text>
<text xml:space="preserve" text-anchor="start" x="2500.8" y="-481" font-family="Arial" font-size="20.00" fill="#f8fafc">공간·드라이브에 목록과 기록)</text>
</g>
<!-- extras -->
<g id="node7" class="node">
<title>extras</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3231.34,-591 2901.29,-591 2901.29,-411 3231.34,-411 3231.34,-591"/>
<text xml:space="preserve" text-anchor="start" x="2982.96" y="-537" font-family="Arial" font-size="20.00" fill="#f8fafc">7. 드라이브에 남은 옛</text>
<text xml:space="preserve" text-anchor="start" x="2985.19" y="-513" font-family="Arial" font-size="20.00" fill="#f8fafc">파일 점검 (명령: 세기</text>
<text xml:space="preserve" text-anchor="start" x="2957.67" y="-489" font-family="Arial" font-size="20.00" fill="#f8fafc">만, PRUNE_REMOTE=1</text>
<text xml:space="preserve" text-anchor="start" x="2993.38" y="-466" font-family="Arial" font-size="15.00" fill="#c2f0c2">목록 밖 원격 파일을 세고,</text>
<text xml:space="preserve" text-anchor="start" x="2945.24" y="-448" font-family="Arial" font-size="15.00" fill="#c2f0c2">PRUNE_REMOTE=1을 명시하면 정리.</text>
</g>
<!-- clean -->
<g id="node8" class="node">
<title>clean</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3682.38,-591 3352.34,-591 3352.34,-411 3682.38,-411 3682.38,-591"/>
<text xml:space="preserve" text-anchor="start" x="3444.57" y="-537" font-family="Arial" font-size="20.00" fill="#f8fafc">8. 로컬 정리 (명령:</text>
<text xml:space="preserve" text-anchor="start" x="3420.67" y="-513" font-family="Arial" font-size="20.00" fill="#f8fafc">THEN_CLEAN 이 있을</text>
<text xml:space="preserve" text-anchor="start" x="3439.02" y="-489" font-family="Arial" font-size="20.00" fill="#f8fafc">때만, 없으면 건너뜀)</text>
<text xml:space="preserve" text-anchor="start" x="3390.67" y="-466" font-family="Arial" font-size="15.00" fill="#c2f0c2">THEN_CLEAN을 명시했을 때 검증된 백업</text>
<text xml:space="preserve" text-anchor="start" x="3459.02" y="-448" font-family="Arial" font-size="15.00" fill="#c2f0c2">의 로컬 파일을 정리.</text>
</g>
<!-- owh -->
<g id="node9" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2324.24,-301 2004.2,-301 2004.2,-121 2324.24,-121 2324.24,-301"/>
<text xml:space="preserve" text-anchor="start" x="2118.09" y="-241.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="2114.36" y="-220.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="2039.61" y="-199.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="2032.92" y="-181.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="2137.13" y="-163.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- access&#45;&gt;plan -->
<g id="edge1" class="edge">
<title>access&#45;&gt;plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-501C414.12,-501 452.44,-501 488.89,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-503.63 496.09,-501 488.59,-498.38 488.59,-503.63"/>
</g>
<!-- access&#45;&gt;owh -->
<g id="edge2" class="edge">
<title>access&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M246.82,-411.14C305.91,-266.97 444.8,0 663.07,0 663.07,0 663.07,0 1567.17,0 1718,0 1878.63,-60.79 1995.09,-117.11"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1993.84,-119.42 2001.73,-120.34 1996.14,-114.7 1993.84,-119.42"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1049.62,0 1049.62,-25 1180.62,-25 1180.62,0 1049.62,0"/>
<text xml:space="preserve" text-anchor="start" x="1049.62" y="-11" font-family="Arial" font-size="14.00" fill="#c9c9c9">드라이브 접속 인증</text>
</g>
<!-- plan&#45;&gt;large -->
<g id="edge3" class="edge">
<title>plan&#45;&gt;large</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-501C865.16,-501 903.48,-501 939.94,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-503.63 947.14,-501 939.64,-498.38 939.64,-503.63"/>
</g>
<!-- large&#45;&gt;bundles -->
<g id="edge4" class="edge">
<title>large&#45;&gt;bundles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1280.14,-501C1316.21,-501 1354.53,-501 1390.99,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1390.69,-503.63 1398.19,-501 1390.69,-498.38 1390.69,-503.63"/>
</g>
<!-- large&#45;&gt;owh -->
<g id="edge5" class="edge">
<title>large&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1243.22,-411.05C1290.79,-381.27 1346.55,-350.74 1401.14,-331 1597.26,-260.08 1836.73,-231.04 1994.27,-219.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1994.22,-221.8 2001.5,-218.63 1993.83,-216.57 1994.22,-221.8"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1521.67,-331 1521.67,-356 1610.67,-356 1610.67,-331 1521.67,-331"/>
<text xml:space="preserve" text-anchor="start" x="1521.67" y="-342" font-family="Arial" font-size="14.00" fill="#c9c9c9">큰 파일 전송</text>
</g>
<!-- bundles&#45;&gt;verify -->
<g id="edge6" class="edge">
<title>bundles&#45;&gt;verify</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.83,-501C1810.98,-501 1907.52,-501 1989.03,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1988.88,-503.63 1996.38,-501 1988.88,-498.38 1988.88,-503.63"/>
</g>
<!-- bundles&#45;&gt;owh -->
<g id="edge7" class="edge">
<title>bundles&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1731.04,-438.15C1796.7,-411.46 1872.47,-378.73 1939.19,-345 1962.68,-333.12 1987.05,-319.74 2010.68,-306.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2011.9,-308.47 2017.07,-302.44 2009.27,-303.93 2011.9,-308.47"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1791.19,-410.07 1791.19,-435.07 1939.19,-435.07 1939.19,-410.07 1791.19,-410.07"/>
<text xml:space="preserve" text-anchor="start" x="1791.19" y="-421.07" font-family="Arial" font-size="14.00" fill="#c9c9c9">작은 파일을 묶어 전송</text>
</g>
<!-- verify&#45;&gt;record -->
<g id="edge8" class="edge">
<title>verify&#45;&gt;record</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2329.24,-501C2365.31,-501 2403.63,-501 2440.08,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2439.78,-503.63 2447.28,-501 2439.78,-498.38 2439.78,-503.63"/>
</g>
<!-- record&#45;&gt;extras -->
<g id="edge9" class="edge">
<title>record&#45;&gt;extras</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2780.29,-501C2816.36,-501 2854.68,-501 2891.13,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2890.83,-503.63 2898.33,-501 2890.83,-498.38 2890.83,-503.63"/>
</g>
<!-- extras&#45;&gt;clean -->
<g id="edge10" class="edge">
<title>extras&#45;&gt;clean</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3231.33,-501C3267.4,-501 3305.72,-501 3342.18,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3341.88,-503.63 3349.38,-501 3341.88,-498.38 3341.88,-503.63"/>
</g>
</g>
</svg>
`;case`driveRestoreFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2439pt" height="690pt"
 viewBox="0.00 0.00 2439.00 690.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 675.05)">
<g id="clust1" class="cluster">
<title>cluster_driverestore</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-371 8,-652 2401.24,-652 2401.24,-371 8,-371"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-639.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">드라이브 복원 (DRIVE&#45;RESTORE)</text>
</g>
<!-- access -->
<g id="node1" class="node">
<title>access</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-591 48,-591 48,-411 378.05,-411 378.05,-591"/>
<text xml:space="preserve" text-anchor="start" x="115.23" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 드라이브 접속 확인 (명</text>
<text xml:space="preserve" text-anchor="start" x="110.23" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 인증·남은 용량. 인증이</text>
<text xml:space="preserve" text-anchor="start" x="122.02" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">없으면 &quot;잠김&quot;으로 멈춤)</text>
</g>
<!-- plan -->
<g id="node2" class="node">
<title>plan</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="829.1,-591 499.05,-591 499.05,-411 829.1,-411 829.1,-591"/>
<text xml:space="preserve" text-anchor="start" x="566.83" y="-537" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 받을 목록 받기·고르기</text>
<text xml:space="preserve" text-anchor="start" x="555.17" y="-513" font-family="Arial" font-size="20.00" fill="#f8fafc">(명령: 드라이브 목록 읽기 →</text>
<text xml:space="preserve" text-anchor="start" x="552.95" y="-489" font-family="Arial" font-size="20.00" fill="#f8fafc">MODE 에 맞는 파일 고르기)</text>
<text xml:space="preserve" text-anchor="start" x="538.41" y="-466" font-family="Arial" font-size="15.00" fill="#c2f0c2">MODE=products는 산출물·메타, all은 원</text>
<text xml:space="preserve" text-anchor="start" x="614.06" y="-448" font-family="Arial" font-size="15.00" fill="#c2f0c2">본을 포함한 전체.</text>
</g>
<!-- large -->
<g id="node3" class="node">
<title>large</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1280.14,-591 950.1,-591 950.1,-411 1280.14,-411 1280.14,-591"/>
<text xml:space="preserve" text-anchor="start" x="1031.21" y="-505" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 큰 파일 받기 (명령:</text>
<text xml:space="preserve" text-anchor="start" x="1002.31" y="-481" font-family="Arial" font-size="20.00" fill="#f8fafc">rclone copy, 끊기면 이어서)</text>
</g>
<!-- bundles -->
<g id="node4" class="node">
<title>bundles</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1731.19,-591 1401.14,-591 1401.14,-411 1731.19,-411 1731.19,-591"/>
<text xml:space="preserve" text-anchor="start" x="1485.04" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 묶음 받아 풀기 (명</text>
<text xml:space="preserve" text-anchor="start" x="1474.48" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 묶음 받기 → 해시 확</text>
<text xml:space="preserve" text-anchor="start" x="1476.71" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">인 → 원래 자리에 풀기)</text>
</g>
<!-- verify -->
<g id="node5" class="node">
<title>verify</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2361.24,-591 2031.19,-591 2031.19,-411 2361.24,-411 2361.24,-591"/>
<text xml:space="preserve" text-anchor="start" x="2103.97" y="-517" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 대조 (명령: 큰 파일을</text>
<text xml:space="preserve" text-anchor="start" x="2112.87" y="-493" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브와 대조, 링크</text>
<text xml:space="preserve" text-anchor="start" x="2109.54" y="-469" font-family="Arial" font-size="20.00" fill="#f8fafc">만들기, 불러오기 기록)</text>
</g>
<!-- owh -->
<g id="node6" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2356.24,-301 2036.2,-301 2036.2,-121 2356.24,-121 2356.24,-301"/>
<text xml:space="preserve" text-anchor="start" x="2150.09" y="-241.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="2146.36" y="-220.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="2071.61" y="-199.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="2064.92" y="-181.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="2169.13" y="-163.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- access&#45;&gt;plan -->
<g id="edge1" class="edge">
<title>access&#45;&gt;plan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-501C414.12,-501 452.44,-501 488.89,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-503.63 496.09,-501 488.59,-498.38 488.59,-503.63"/>
</g>
<!-- access&#45;&gt;owh -->
<g id="edge2" class="edge">
<title>access&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M246.82,-411.14C305.91,-266.97 444.8,0 663.07,0 663.07,0 663.07,0 1567.17,0 1729.46,0 1903.64,-64.09 2027.3,-121.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2025.84,-123.85 2033.75,-124.65 2028.07,-119.09 2025.84,-123.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1049.62,0 1049.62,-25 1180.62,-25 1180.62,0 1049.62,0"/>
<text xml:space="preserve" text-anchor="start" x="1049.62" y="-11" font-family="Arial" font-size="14.00" fill="#c9c9c9">드라이브 접속 인증</text>
</g>
<!-- plan&#45;&gt;large -->
<g id="edge3" class="edge">
<title>plan&#45;&gt;large</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-501C865.16,-501 903.48,-501 939.94,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-503.63 947.14,-501 939.64,-498.38 939.64,-503.63"/>
</g>
<!-- large&#45;&gt;bundles -->
<g id="edge4" class="edge">
<title>large&#45;&gt;bundles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1280.14,-501C1316.21,-501 1354.53,-501 1390.99,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1390.69,-503.63 1398.19,-501 1390.69,-498.38 1390.69,-503.63"/>
</g>
<!-- large&#45;&gt;owh -->
<g id="edge5" class="edge">
<title>large&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1242.8,-411.08C1290.44,-381.22 1346.36,-350.62 1401.14,-331 1608.46,-256.75 1862.22,-228.45 2026.21,-217.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2026.05,-220.29 2033.37,-217.19 2025.71,-215.05 2026.05,-220.29"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1469.17,-331 1469.17,-356 1663.17,-356 1663.17,-331 1469.17,-331"/>
<text xml:space="preserve" text-anchor="start" x="1469.17" y="-342" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업 목록의 큰 파일을 가져옴</text>
</g>
<!-- bundles&#45;&gt;verify -->
<g id="edge6" class="edge">
<title>bundles&#45;&gt;verify</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.95,-501C1820.02,-501 1930.18,-501 2020.84,-501"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2020.7,-503.63 2028.2,-501 2020.7,-498.38 2020.7,-503.63"/>
</g>
<!-- bundles&#45;&gt;owh -->
<g id="edge7" class="edge">
<title>bundles&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1731.08,-444.94C1805.6,-417.62 1894.15,-382.57 1971.19,-345 1995.32,-333.23 2020.27,-319.74 2044.38,-305.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2045.41,-308.38 2050.59,-302.37 2042.78,-303.83 2045.41,-308.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1791.19,-420.16 1791.19,-445.16 1971.19,-445.16 1971.19,-420.16 1791.19,-420.16"/>
<text xml:space="preserve" text-anchor="start" x="1791.19" y="-431.16" font-family="Arial" font-size="14.00" fill="#c9c9c9">작은 파일 묶음을 받아 풀기</text>
</g>
</g>
</svg>
`;case`youtubeShareFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3105pt" height="988pt"
 viewBox="0.00 0.00 3105.00 988.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 973.05)">
<g id="clust1" class="cluster">
<title>cluster_youtubeshare</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="548.04,-593 548.04,-874 3067.28,-874 3067.28,-593 548.04,-593"/>
<text xml:space="preserve" text-anchor="start" x="556.04" y="-861.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">유튜브 공유 (YOUTUBE&#45;SHARE)</text>
</g>
<!-- auth -->
<g id="node1" class="node">
<title>auth</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="918.09,-813 588.04,-813 588.04,-633 918.09,-633 918.09,-813"/>
<text xml:space="preserve" text-anchor="start" x="705.83" y="-744" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 인증 확인</text>
<text xml:space="preserve" text-anchor="start" x="638.46" y="-721" font-family="Arial" font-size="15.00" fill="#c2f0c2">채널 조회와 업로드 권한 확인. 전용 키체</text>
<text xml:space="preserve" text-anchor="start" x="638.46" y="-703" font-family="Arial" font-size="15.00" fill="#c2f0c2">인 인증 우선, 없으면 공용 토큰으로 갱신</text>
<text xml:space="preserve" text-anchor="start" x="738.48" y="-685" font-family="Arial" font-size="15.00" fill="#c2f0c2">시도.</text>
</g>
<!-- chapters -->
<g id="node2" class="node">
<title>chapters</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1369.14,-813 1039.09,-813 1039.09,-633 1369.14,-633 1369.14,-813"/>
<text xml:space="preserve" text-anchor="start" x="1148.54" y="-744" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 챕터 만들기</text>
<text xml:space="preserve" text-anchor="start" x="1084.08" y="-721" font-family="Arial" font-size="15.00" fill="#c2f0c2">선택한 통합 MP4와 join.json으로 설명란</text>
<text xml:space="preserve" text-anchor="start" x="1087.4" y="-703" font-family="Arial" font-size="15.00" fill="#c2f0c2">을 준비. 0:00부터 최소 10초인 구간이 3</text>
<text xml:space="preserve" text-anchor="start" x="1131.18" y="-685" font-family="Arial" font-size="15.00" fill="#c2f0c2">개 이상일 때 챕터를 사용.</text>
</g>
<!-- upload_longform -->
<g id="node3" class="node">
<title>upload_longform</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1820.18,-813 1490.14,-813 1490.14,-633 1820.18,-633 1820.18,-813"/>
<text xml:space="preserve" text-anchor="start" x="1592.93" y="-735" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 올리기 (롱폼)</text>
<text xml:space="preserve" text-anchor="start" x="1537" y="-712" font-family="Arial" font-size="15.00" fill="#c2f0c2">KIND=longform일 때 일부 공개로 전송.</text>
<text xml:space="preserve" text-anchor="start" x="1537.64" y="-694" font-family="Arial" font-size="15.00" fill="#c2f0c2">같은 SHA 기록이 있으면 기존 링크 사용.</text>
</g>
<!-- upload_shorts -->
<g id="node4" class="node">
<title>upload_shorts</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2443.23,-813 2113.18,-813 2113.18,-633 2443.23,-633 2443.23,-813"/>
<text xml:space="preserve" text-anchor="start" x="2215.98" y="-744" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 올리기 (쇼츠)</text>
<text xml:space="preserve" text-anchor="start" x="2156.3" y="-721" font-family="Arial" font-size="15.00" fill="#c2f0c2">KIND=shorts일 때 일부 공개 일반 영상으</text>
<text xml:space="preserve" text-anchor="start" x="2163.6" y="-703" font-family="Arial" font-size="15.00" fill="#c2f0c2">로 전송. 3분 이하 세로·정사각형 통합본</text>
<text xml:space="preserve" text-anchor="start" x="2255.29" y="-685" font-family="Arial" font-size="15.00" fill="#c2f0c2">은 보류.</text>
</g>
<!-- verify -->
<g id="node5" class="node">
<title>verify</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3027.28,-813 2697.23,-813 2697.23,-633 3027.28,-633 3027.28,-813"/>
<text xml:space="preserve" text-anchor="start" x="2815.02" y="-735" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 기록 확인</text>
<text xml:space="preserve" text-anchor="start" x="2765.16" y="-712" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 결과의 영상 ID·주소·지문을</text>
<text xml:space="preserve" text-anchor="start" x="2772.2" y="-694" font-family="Arial" font-size="15.00" fill="#c2f0c2">upload/youtube.json과 대조.</text>
</g>
<!-- join -->
<g id="node6" class="node">
<title>join</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="320.04,-958 0,-958 0,-778 320.04,-778 320.04,-958"/>
<text xml:space="preserve" text-anchor="start" x="98.9" y="-869.8" font-family="Arial" font-size="20.00" fill="#f8fafc">롱폼 통합 (join)</text>
<text xml:space="preserve" text-anchor="start" x="109.79" y="-848.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
</g>
<!-- joinshorts -->
<g id="node7" class="node">
<title>joinshorts</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="320.04,-668 0,-668 0,-488 320.04,-488 320.04,-668"/>
<text xml:space="preserve" text-anchor="start" x="68.34" y="-579.8" font-family="Arial" font-size="20.00" fill="#f8fafc">쇼츠 통합 (join&#45;shorts)</text>
<text xml:space="preserve" text-anchor="start" x="68.98" y="-558.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join &#45;&#45;format short</text>
</g>
<!-- owh -->
<g id="node8" class="node">
<title>owh</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3022.28,-418 2702.24,-418 2702.24,-238 3022.28,-238 3022.28,-418"/>
<text xml:space="preserve" text-anchor="start" x="2816.13" y="-358.8" font-family="Arial" font-size="20.00" fill="#f8fafc">하네스 owh</text>
<text xml:space="preserve" text-anchor="start" x="2812.4" y="-337.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh ...</text>
<text xml:space="preserve" text-anchor="start" x="2737.65" y="-316.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">오버워치·섞임·저챗 VOD를 분석하고 편집</text>
<text xml:space="preserve" text-anchor="start" x="2730.96" y="-298.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하는 하네스. 렌더는 python &#45;m owh.render</text>
<text xml:space="preserve" text-anchor="start" x="2835.17" y="-280.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에서 시작</text>
</g>
<!-- auth&#45;&gt;chapters -->
<g id="edge3" class="edge">
<title>auth&#45;&gt;chapters</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M918.09,-723C954.16,-723 992.48,-723 1028.93,-723"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1028.63,-725.63 1036.13,-723 1028.63,-720.38 1028.63,-725.63"/>
</g>
<!-- auth&#45;&gt;owh -->
<g id="edge4" class="edge">
<title>auth&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M766.89,-633.26C800.15,-439.63 908.14,0 1203.11,0 1203.11,0 1203.11,0 2279.21,0 2469.5,0 2654.95,-134.71 2763.6,-231.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2761.7,-233.3 2769.03,-236.35 2765.2,-229.39 2761.7,-233.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1581.16,0 1581.16,-25 1729.16,-25 1729.16,0 1581.16,0"/>
<text xml:space="preserve" text-anchor="start" x="1581.16" y="-11" font-family="Arial" font-size="14.00" fill="#c9c9c9">채널 확인과 토큰 갱신</text>
</g>
<!-- chapters&#45;&gt;upload_longform -->
<g id="edge5" class="edge">
<title>chapters&#45;&gt;upload_longform</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1369.13,-723C1405.2,-723 1443.52,-723 1479.98,-723"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1479.68,-725.63 1487.18,-723 1479.68,-720.38 1479.68,-725.63"/>
</g>
<!-- chapters&#45;&gt;owh -->
<g id="edge6" class="edge">
<title>chapters&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1366.17,-633.13C1405.92,-613.18 1448.93,-593.42 1490.14,-578 1905.13,-422.76 2427.97,-361.69 2692.04,-339.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2692.21,-342.12 2699.47,-338.89 2691.78,-336.89 2692.21,-342.12"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1880.18,-461.87 1880.18,-486.87 2053.18,-486.87 2053.18,-461.87 1880.18,-461.87"/>
<text xml:space="preserve" text-anchor="start" x="1880.18" y="-472.87" font-family="Arial" font-size="14.00" fill="#c9c9c9">통합본으로 챕터 미리보기</text>
</g>
<!-- upload_longform&#45;&gt;upload_shorts -->
<g id="edge7" class="edge">
<title>upload_longform&#45;&gt;upload_shorts</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1820.15,-723C1907.26,-723 2014.33,-723 2102.95,-723"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2102.85,-725.63 2110.35,-723 2102.85,-720.38 2102.85,-725.63"/>
</g>
<!-- upload_longform&#45;&gt;owh -->
<g id="edge8" class="edge">
<title>upload_longform&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1819.99,-659.17C1906.68,-626.13 2015.18,-585.93 2113.18,-553 2310.53,-486.69 2540.18,-419.01 2692.43,-375.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2692.95,-378.02 2699.44,-373.43 2691.51,-372.97 2692.95,-378.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2211.21,-553 2211.21,-578 2345.21,-578 2345.21,-553 2211.21,-553"/>
<text xml:space="preserve" text-anchor="start" x="2211.21" y="-564" font-family="Arial" font-size="14.00" fill="#c9c9c9">롱폼 선택 시 업로드</text>
</g>
<!-- upload_shorts&#45;&gt;verify -->
<g id="edge9" class="edge">
<title>upload_shorts&#45;&gt;verify</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2442.89,-723C2518.99,-723 2609.57,-723 2686.95,-723"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2686.76,-725.63 2694.26,-723 2686.76,-720.38 2686.76,-725.63"/>
</g>
<!-- upload_shorts&#45;&gt;owh -->
<g id="edge10" class="edge">
<title>upload_shorts&#45;&gt;owh</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2442.98,-667.94C2506.69,-642.45 2578.36,-608.52 2637.23,-567 2692.92,-527.72 2745.56,-472.85 2785.8,-425.58"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2787.62,-427.5 2790.45,-420.08 2783.61,-424.11 2787.62,-427.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2503.23,-640.41 2503.23,-665.41 2637.23,-665.41 2637.23,-640.41 2503.23,-640.41"/>
<text xml:space="preserve" text-anchor="start" x="2503.23" y="-651.41" font-family="Arial" font-size="14.00" fill="#c9c9c9">쇼츠 선택 시 업로드</text>
</g>
<!-- join&#45;&gt;auth -->
<g id="edge1" class="edge">
<title>join&#45;&gt;auth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M319.8,-829.05C399.8,-809.42 496.96,-785.58 578.89,-765.49"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="585.92,-763.76 579.44,-768.82 584.76,-764.56 578.76,-766.03 578.64,-765.55 578.52,-765.06 584.53,-763.59 577.83,-762.27 585.92,-763.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-812.75 380.04,-837.75 528.04,-837.75 528.04,-812.75 380.04,-812.75"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-823.75" font-family="Arial" font-size="14.00" fill="#c9c9c9">롱폼 통합본 공유 선택</text>
</g>
<!-- joinshorts&#45;&gt;auth -->
<g id="edge2" class="edge">
<title>joinshorts&#45;&gt;auth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M319.8,-616.95C399.8,-636.58 496.96,-660.42 578.89,-680.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="585.92,-682.24 577.83,-683.73 584.53,-682.41 578.52,-680.94 578.64,-680.45 578.76,-679.97 584.76,-681.44 579.44,-677.18 585.92,-682.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="380.04,-667.75 380.04,-692.75 528.04,-692.75 528.04,-667.75 380.04,-667.75"/>
<text xml:space="preserve" text-anchor="start" x="380.04" y="-678.75" font-family="Arial" font-size="14.00" fill="#c9c9c9">쇼츠 통합본 공유 선택</text>
</g>
</g>
</svg>
`;case`workerFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3606pt" height="327pt"
 viewBox="0.00 0.00 3606.00 327.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 312.05)">
<g id="clust1" class="cluster">
<title>cluster_worker</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-8 8,-289 3568.38,-289 3568.38,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-276.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">AI 작업자 (기본 단계) (WORKER)</text>
</g>
<!-- meta -->
<g id="node1" class="node">
<title>meta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-228 48,-228 48,-48 378.05,-48 378.05,-228"/>
<text xml:space="preserve" text-anchor="start" x="165.79" y="-130" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 작업 정보</text>
</g>
<!-- survey -->
<g id="node2" class="node">
<title>survey</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="828.1,-228 498.05,-228 498.05,-48 828.1,-48 828.1,-228"/>
<text xml:space="preserve" text-anchor="start" x="635.28" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">2. 조사</text>
</g>
<!-- design -->
<g id="node3" class="node">
<title>design</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1278.14,-228 948.1,-228 948.1,-48 1278.14,-48 1278.14,-228"/>
<text xml:space="preserve" text-anchor="start" x="1065.88" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">3. 설계 메모</text>
</g>
<!-- implement -->
<g id="node4" class="node">
<title>implement</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1728.19,-228 1398.14,-228 1398.14,-48 1728.19,-48 1728.19,-228"/>
<text xml:space="preserve" text-anchor="start" x="1535.38" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">4. 구현</text>
</g>
<!-- selftest -->
<g id="node5" class="node">
<title>selftest</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2178.24,-228 1848.19,-228 1848.19,-48 2178.24,-48 2178.24,-228"/>
<text xml:space="preserve" text-anchor="start" x="1938.2" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">5. 자기 모듈 테스트</text>
</g>
<!-- verify -->
<g id="node6" class="node">
<title>verify</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2628.29,-228 2298.24,-228 2298.24,-48 2628.29,-48 2628.29,-228"/>
<text xml:space="preserve" text-anchor="start" x="2435.48" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">6. 확인</text>
</g>
<!-- report -->
<g id="node7" class="node">
<title>report</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="3078.34,-228 2748.29,-228 2748.29,-48 3078.34,-48 3078.34,-228"/>
<text xml:space="preserve" text-anchor="start" x="2857.74" y="-130" font-family="Arial" font-size="20.00" fill="#ffe0c2">7. 보고서 작성</text>
</g>
<!-- report_check -->
<g id="node8" class="node">
<title>report_check</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3528.38,-228 3198.34,-228 3198.34,-48 3528.38,-48 3528.38,-228"/>
<text xml:space="preserve" text-anchor="start" x="3307.79" y="-130" font-family="Arial" font-size="20.00" fill="#f8fafc">8. 보고서 확인</text>
</g>
<!-- meta&#45;&gt;survey -->
<g id="edge1" class="edge">
<title>meta&#45;&gt;survey</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378,-138C413.86,-138 451.93,-138 488.16,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="487.8,-140.63 495.3,-138 487.8,-135.38 487.8,-140.63"/>
</g>
<!-- survey&#45;&gt;design -->
<g id="edge2" class="edge">
<title>survey&#45;&gt;design</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M828.05,-138C863.9,-138 901.98,-138 938.21,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="937.85,-140.63 945.35,-138 937.85,-135.38 937.85,-140.63"/>
</g>
<!-- design&#45;&gt;implement -->
<g id="edge3" class="edge">
<title>design&#45;&gt;implement</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1278.09,-138C1313.95,-138 1352.03,-138 1388.26,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1387.9,-140.63 1395.4,-138 1387.9,-135.38 1387.9,-140.63"/>
</g>
<!-- implement&#45;&gt;selftest -->
<g id="edge4" class="edge">
<title>implement&#45;&gt;selftest</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1728.14,-138C1764,-138 1802.07,-138 1838.31,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1837.95,-140.63 1845.45,-138 1837.95,-135.38 1837.95,-140.63"/>
</g>
<!-- selftest&#45;&gt;verify -->
<g id="edge5" class="edge">
<title>selftest&#45;&gt;verify</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2178.19,-138C2214.05,-138 2252.12,-138 2288.35,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2287.99,-140.63 2295.49,-138 2287.99,-135.38 2287.99,-140.63"/>
</g>
<!-- verify&#45;&gt;report -->
<g id="edge6" class="edge">
<title>verify&#45;&gt;report</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2628.24,-138C2664.1,-138 2702.17,-138 2738.4,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2738.04,-140.63 2745.54,-138 2738.04,-135.38 2738.04,-140.63"/>
</g>
<!-- report&#45;&gt;report_check -->
<g id="edge7" class="edge">
<title>report&#45;&gt;report_check</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3078.29,-138C3114.14,-138 3152.22,-138 3188.45,-138"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3188.09,-140.63 3195.59,-138 3188.09,-135.38 3188.09,-140.63"/>
</g>
</g>
</svg>
`;case`utilityFlows`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2791pt" height="1196pt"
 viewBox="0.00 0.00 2791.00 1196.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1181.05)">
<g id="clust1" class="cluster">
<title>cluster_command</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-8 8,-579 418.05,-579 418.05,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-566.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">명령 하나 실행 (COMMAND)</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_smoke</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-587 8,-1158 2753.29,-1158 2753.29,-587 8,-587"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1145.1" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업판 시험 (SMOKE)</text>
</g>
<!-- meta -->
<g id="node1" class="node">
<title>meta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-228 48,-228 48,-48 378.05,-48 378.05,-228"/>
<text xml:space="preserve" text-anchor="start" x="165.79" y="-130" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 작업 정보</text>
</g>
<!-- run -->
<g id="node2" class="node">
<title>run</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-518 48,-518 48,-338 378.05,-338 378.05,-518"/>
<text xml:space="preserve" text-anchor="start" x="165.79" y="-420" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 명령 실행</text>
</g>
<!-- meta_1 -->
<g id="node3" class="node">
<title>meta_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.05,-978 48,-978 48,-798 378.05,-798 378.05,-978"/>
<text xml:space="preserve" text-anchor="start" x="165.79" y="-880" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 영상 정보</text>
</g>
<!-- ping -->
<g id="node4" class="node">
<title>ping</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="829.1,-978 499.05,-978 499.05,-798 829.1,-798 829.1,-978"/>
<text xml:space="preserve" text-anchor="start" x="552.93" y="-880" font-family="Arial" font-size="20.00" fill="#ffe0c2">2. AI 호출 확인 (Haiku 1번)</text>
</g>
<!-- check -->
<g id="node5" class="node">
<title>check</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1280.14,-978 950.1,-978 950.1,-798 1280.14,-798 1280.14,-978"/>
<text xml:space="preserve" text-anchor="start" x="1053.44" y="-892" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 멈춤 확인 (시</text>
<text xml:space="preserve" text-anchor="start" x="1047.89" y="-868" font-family="Arial" font-size="20.00" fill="#f8fafc">험이라 항상 멈춤)</text>
</g>
<!-- route -->
<g id="node6" class="node">
<title>route</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1731.19,-978 1401.14,-978 1401.14,-798 1731.19,-798 1731.19,-978"/>
<text xml:space="preserve" text-anchor="start" x="1535.6" y="-880" font-family="Arial" font-size="20.00" fill="#f0f9ff">멈췄나?</text>
</g>
<!-- no_hold -->
<g id="node7" class="node">
<title>no_hold</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2262.24,-807 1932.19,-807 1932.19,-627 2262.24,-627 2262.24,-807"/>
<text xml:space="preserve" text-anchor="start" x="2047.21" y="-709" font-family="Arial" font-size="20.00" fill="#f8fafc">안 멈춤, 계속</text>
</g>
<!-- person -->
<g id="node8" class="node">
<title>person</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2257.24,-1097 1937.2,-1097 1937.2,-917 2257.24,-917 2257.24,-1097"/>
<text xml:space="preserve" text-anchor="start" x="2023.87" y="-999" font-family="Arial" font-size="20.00" fill="#f0f9ff">4. 사람 확인 (시험)</text>
</g>
<!-- finish -->
<g id="node9" class="node">
<title>finish</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2713.29,-952 2383.24,-952 2383.24,-772 2713.29,-772 2713.29,-952"/>
<text xml:space="preserve" text-anchor="start" x="2520.48" y="-854" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 완료</text>
</g>
<!-- meta&#45;&gt;run -->
<g id="edge1" class="edge">
<title>meta&#45;&gt;run</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M213.02,-227.78C213.02,-261.09 213.02,-294.4 213.02,-327.72"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="210.4,-327.53 213.02,-335.03 215.65,-327.53 210.4,-327.53"/>
</g>
<!-- meta_1&#45;&gt;ping -->
<g id="edge2" class="edge">
<title>meta_1&#45;&gt;ping</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M378.05,-888C414.12,-888 452.44,-888 488.89,-888"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="488.59,-890.63 496.09,-888 488.59,-885.38 488.59,-890.63"/>
</g>
<!-- ping&#45;&gt;check -->
<g id="edge3" class="edge">
<title>ping&#45;&gt;check</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M829.09,-888C865.16,-888 903.48,-888 939.94,-888"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="939.64,-890.63 947.14,-888 939.64,-885.38 939.64,-890.63"/>
</g>
<!-- check&#45;&gt;route -->
<g id="edge4" class="edge">
<title>check&#45;&gt;route</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1280.14,-888C1316.21,-888 1354.53,-888 1390.99,-888"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1390.69,-890.63 1398.19,-888 1390.69,-885.38 1390.69,-890.63"/>
</g>
<!-- route&#45;&gt;no_hold -->
<g id="edge5" class="edge">
<title>route&#45;&gt;no_hold</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.94,-835.07C1791.72,-815.42 1860.84,-793.08 1922.48,-773.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1923.1,-775.71 1929.43,-770.91 1921.48,-770.72 1923.1,-775.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1797.69,-812.74 1797.69,-837.74 1865.69,-837.74 1865.69,-812.74 1797.69,-812.74"/>
<text xml:space="preserve" text-anchor="start" x="1797.69" y="-823.74" font-family="Arial" font-size="14.00" fill="#c9c9c9">통과 (ok)</text>
</g>
<!-- route&#45;&gt;person -->
<g id="edge6" class="edge">
<title>route&#45;&gt;person</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1730.94,-924.84C1793.3,-938.87 1864.45,-954.87 1927.29,-969"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1926.45,-971.5 1934.34,-970.59 1927.6,-966.38 1926.45,-971.5"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1791.19,-954.62 1791.19,-979.62 1872.19,-979.62 1872.19,-954.62 1791.19,-954.62"/>
<text xml:space="preserve" text-anchor="start" x="1791.19" y="-965.62" font-family="Arial" font-size="14.00" fill="#c9c9c9">멈춤 (hold)</text>
</g>
<!-- no_hold&#45;&gt;finish -->
<g id="edge7" class="edge">
<title>no_hold&#45;&gt;finish</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2262.24,-769.96C2298.46,-781.66 2336.96,-794.09 2373.55,-805.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2372.49,-808.32 2380.43,-808.13 2374.1,-803.33 2372.49,-808.32"/>
</g>
<!-- person&#45;&gt;finish -->
<g id="edge8" class="edge">
<title>person&#45;&gt;finish</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2257.17,-955.67C2294.96,-943.47 2335.47,-930.39 2373.88,-917.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2374.38,-920.58 2380.71,-915.78 2372.77,-915.59 2374.38,-920.58"/>
</g>
</g>
</svg>
`;case`crossCutting`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2421pt" height="1328pt"
 viewBox="0.00 0.00 2421.00 1328.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1313.45)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-1009.2 8,-1290.4 858,-1290.4 858,-1009.2 8,-1009.2"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1277.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="415,-8 415,-939.2 2145,-939.2 2145,-8 415,-8"/>
<text xml:space="preserve" text-anchor="start" x="423" y="-926.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- produce -->
<g id="node1" class="node">
<title>produce</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="818.02,-1229.2 487.98,-1229.2 487.98,-1049.2 818.02,-1049.2 818.02,-1229.2"/>
<text xml:space="preserve" text-anchor="start" x="574.65" y="-1172.2" font-family="Arial" font-size="20.00" fill="#f8fafc">12. 편 제작 시작 (편</text>
<text xml:space="preserve" text-anchor="start" x="588.55" y="-1148.2" font-family="Arial" font-size="20.00" fill="#f8fafc">전부를 대기열에)</text>
<text xml:space="preserve" text-anchor="start" x="522.77" y="-1125.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">AUTO_PRODUCE=1(기본)이면 제작을 한</text>
<text xml:space="preserve" text-anchor="start" x="536.31" y="-1107.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">번도 시작한 기록이 없는 편을 우선순위대</text>
<text xml:space="preserve" text-anchor="start" x="538.39" y="-1089.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">로 넣고 빈 자리만큼 시작. 0이면 건너뜀.</text>
</g>
<!-- meta -->
<g id="node2" class="node">
<title>meta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.02,-1229.2 47.98,-1229.2 47.98,-1049.2 378.02,-1049.2 378.02,-1229.2"/>
<text xml:space="preserve" text-anchor="start" x="165.76" y="-1131.2" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 영상 정보</text>
</g>
<!-- queue -->
<g id="node3" class="node">
<title>queue</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="785.02,-878 454.98,-878 454.98,-698 785.02,-698 785.02,-878"/>
<text xml:space="preserve" text-anchor="start" x="556.1" y="-827.8" font-family="Arial" font-size="20.00" fill="#f8fafc">동시 제작 대기열</text>
<text xml:space="preserve" text-anchor="start" x="505.45" y="-806.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_start · owh.pipeline.board</text>
<text xml:space="preserve" text-anchor="start" x="498.7" y="-785.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간의 jobs/queue.json에서 순서를</text>
<text xml:space="preserve" text-anchor="start" x="486.64" y="-767.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">관리. OWH_MAX_DRAFTS 코드 기본 3개,</text>
<text xml:space="preserve" text-anchor="start" x="497.06" y="-749.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">macOS 설치 스크립트 기본 8개. 작업판은</text>
<text xml:space="preserve" text-anchor="start" x="549.15" y="-731.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">30초마다 빈자리를 채움.</text>
</g>
<!-- resume -->
<g id="node4" class="node">
<title>resume</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1665.02,-878 1334.98,-878 1334.98,-698 1665.02,-698 1665.02,-878"/>
<text xml:space="preserve" text-anchor="start" x="1416.65" y="-818.8" font-family="Arial" font-size="20.00" fill="#f8fafc">멈춘 실행기 자동 재개</text>
<text xml:space="preserve" text-anchor="start" x="1369.23" y="-797.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.board · OWH_AUTO_RESUME</text>
<text xml:space="preserve" text-anchor="start" x="1385.39" y="-776.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행기 유실을 60초마다 확인. 마지막 기</text>
<text xml:space="preserve" text-anchor="start" x="1381.21" y="-758.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록에서 120초 유예 후 같은 단계 최대 3회</text>
<text xml:space="preserve" text-anchor="start" x="1422.9" y="-740.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재개. 사람 대기·취소 제외.</text>
</g>
<!-- eta -->
<g id="node5" class="node">
<title>eta</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1225.02,-878 894.98,-878 894.98,-698 1225.02,-698 1225.02,-878"/>
<text xml:space="preserve" text-anchor="start" x="993.32" y="-818.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편 제작 예상 시간</text>
<text xml:space="preserve" text-anchor="start" x="1013.02" y="-797.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.eta</text>
<text xml:space="preserve" text-anchor="start" x="945.39" y="-776.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과거 성공·재제작 시간과 동시 제작 수로</text>
<text xml:space="preserve" text-anchor="start" x="943.31" y="-758.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">남은 시간을 추정. 편 목록 전에는 영상 길</text>
<text xml:space="preserve" text-anchor="start" x="968.32" y="-740.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이와 이전 목록으로 편수를 추정.</text>
</g>
<!-- stepcards -->
<g id="node6" class="node">
<title>stepcards</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2105.02,-878 1774.98,-878 1774.98,-698 2105.02,-698 2105.02,-878"/>
<text xml:space="preserve" text-anchor="start" x="1884.43" y="-809.8" font-family="Arial" font-size="20.00" fill="#f8fafc">단계 설명 카드</text>
<text xml:space="preserve" text-anchor="start" x="1811.01" y="-788.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">GET /api/step&#45;doc · owh/pipeline/step_docs/</text>
<text xml:space="preserve" text-anchor="start" x="1815.39" y="-767.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">목적·입력·산출물·시간을 표시. worker 작</text>
<text xml:space="preserve" text-anchor="start" x="1816.22" y="-749.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">업은 STEPS나 KIND로 정한 설명을 우선.</text>
</g>
<!-- runner -->
<g id="node7" class="node">
<title>runner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1665.02,-553 1334.98,-553 1334.98,-373 1665.02,-373 1665.02,-553"/>
<text xml:space="preserve" text-anchor="start" x="1455.55" y="-493.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 실행기</text>
<text xml:space="preserve" text-anchor="start" x="1443.27" y="-472.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.runner</text>
<text xml:space="preserve" text-anchor="start" x="1383.31" y="-451.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">의존 관계를 따라 명령·모델·사람 단계와</text>
<text xml:space="preserve" text-anchor="start" x="1387.48" y="-433.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">분기를 진행. 상태와 산출물을 작업 기록</text>
<text xml:space="preserve" text-anchor="start" x="1477.08" y="-415.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">에 남김.</text>
</g>
<!-- failure -->
<g id="node8" class="node">
<title>failure</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1665.02,-228 1334.98,-228 1334.98,-48 1665.02,-48 1665.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1408.32" y="-168.8" font-family="Arial" font-size="20.00" fill="#f8fafc">실패 분류와 단계 재시도</text>
<text xml:space="preserve" text-anchor="start" x="1387.99" y="-147.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pipeline.failure · failure_rules.json</text>
<text xml:space="preserve" text-anchor="start" x="1387.48" y="-126.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">종료 코드와 로그로 실패를 분류. 단계의</text>
<text xml:space="preserve" text-anchor="start" x="1389.56" y="-108.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">재시도 설정과 일시 실패 정책으로 다시</text>
<text xml:space="preserve" text-anchor="start" x="1458.33" y="-90.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">실행할지 결정.</text>
</g>
<!-- board -->
<g id="node9" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1405.02,-1229.2 1084.98,-1229.2 1084.98,-1049.2 1405.02,-1049.2 1405.02,-1229.2"/>
<text xml:space="preserve" text-anchor="start" x="1143.85" y="-1161" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="1109.13" y="-1140" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="1117.89" y="-1118.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="1140.81" y="-1100.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- workdir -->
<g id="node10" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M375.02,-211.64C375.02,-220.67 303.3,-228 215,-228 126.7,-228 54.98,-220.67 54.98,-211.64 54.98,-211.64 54.98,-64.36 54.98,-64.36 54.98,-55.33 126.7,-48 215,-48 303.3,-48 375.02,-55.33 375.02,-64.36 375.02,-64.36 375.02,-211.64 375.02,-211.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M375.02,-211.64C375.02,-202.61 303.3,-195.27 215,-195.27 126.7,-195.27 54.98,-202.61 54.98,-211.64"/>
<text xml:space="preserve" text-anchor="start" x="159.43" y="-159.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="88.56" y="-138.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="92.06" y="-117.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="158.74" y="-99.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- produce&#45;&gt;queue -->
<g id="edge6" class="edge">
<title>produce&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M614.43,-1049.41C607.62,-1029.93 601.56,-1009.15 598,-989.2 592.15,-956.43 593.69,-920.35 597.93,-887.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="600.53,-888.36 598.98,-880.57 595.33,-887.63 600.53,-888.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="598,-947.2 598,-989.2 761,-989.2 761,-947.2 598,-947.2"/>
<text xml:space="preserve" text-anchor="start" x="598" y="-975.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTO_PRODUCE=1이면</text>
<text xml:space="preserve" text-anchor="start" x="598" y="-958.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">새 편을 대기열에 등록</text>
</g>
<!-- queue&#45;&gt;meta -->
<g id="edge7" class="edge">
<title>queue&#45;&gt;meta</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M465.23,-877.87C433.43,-898.91 401.1,-922.48 373,-947.2 341.26,-975.12 310.44,-1009.56 284.46,-1041.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="282.53,-1039.68 279.87,-1047.16 286.62,-1042.97 282.53,-1039.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="373,-955.7 373,-980.7 567,-980.7 567,-955.7 373,-955.7"/>
<text xml:space="preserve" text-anchor="start" x="373" y="-966.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">빈 자리만큼 검토용 작업 시작</text>
</g>
<!-- resume&#45;&gt;runner -->
<g id="edge8" class="edge">
<title>resume&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1500,-698.31C1500,-656.47 1500,-606.39 1500,-563.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1502.63,-563.3 1500,-555.8 1497.38,-563.3 1502.63,-563.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1500,-613 1500,-638 1648,-638 1648,-613 1500,-613"/>
<text xml:space="preserve" text-anchor="start" x="1500" y="-624" font-family="Arial" font-size="14.00" fill="#c9c9c9">대상 작업만 다시 실행</text>
</g>
<!-- eta&#45;&gt;workdir -->
<g id="edge9" class="edge">
<title>eta&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M944.28,-698.26C784.93,-576.06 499.25,-356.98 336.77,-232.38"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="338.6,-230.48 331.05,-228 335.41,-234.64 338.6,-230.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="748.98,-450.5 748.98,-475.5 976.98,-475.5 976.98,-450.5 748.98,-450.5"/>
<text xml:space="preserve" text-anchor="start" x="748.98" y="-461.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">이전 목록·성공·재제작 이력을 읽음</text>
</g>
<!-- runner&#45;&gt;failure -->
<g id="edge10" class="edge">
<title>runner&#45;&gt;failure</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1500,-373.31C1500,-331.47 1500,-281.39 1500,-238.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1502.63,-238.3 1500,-230.8 1497.38,-238.3 1502.63,-238.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1500,-288 1500,-313 1694,-313 1694,-288 1500,-288"/>
<text xml:space="preserve" text-anchor="start" x="1500" y="-299" font-family="Arial" font-size="14.00" fill="#c9c9c9">단계 실패 분류와 재시도 판단</text>
</g>
<!-- runner&#45;&gt;workdir -->
<g id="edge11" class="edge">
<title>runner&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1335.12,-425.89C1171.36,-390.19 913.04,-334.36 689,-288 555.42,-260.36 516.78,-272.97 388,-228 385.8,-227.23 383.59,-226.44 381.37,-225.62"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="382.41,-223.21 374.47,-223 380.55,-228.12 382.41,-223.21"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="799.43,-288 799.43,-313 964.43,-313 964.43,-288 799.43,-288"/>
<text xml:space="preserve" text-anchor="start" x="799.43" y="-299" font-family="Arial" font-size="14.00" fill="#c9c9c9">이벤트·상태·산출물 기록</text>
</g>
<!-- board&#45;&gt;queue -->
<g id="edge1" class="edge">
<title>board&#45;&gt;queue</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1085.07,-1081.2C1022.01,-1056.24 949.98,-1024.56 888,-989.2 835.06,-958.99 780.49,-919.91 734.51,-884.3"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="736.25,-882.32 728.72,-879.79 733.02,-886.47 736.25,-882.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="888,-955.7 888,-980.7 1120,-980.7 1120,-955.7 888,-955.7"/>
<text xml:space="preserve" text-anchor="start" x="888" y="-966.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">30초마다 빈자리 확인 · 대기열 조작</text>
</g>
<!-- board&#45;&gt;resume -->
<g id="edge2" class="edge">
<title>board&#45;&gt;resume</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1309.68,-1049.63C1346.09,-999.77 1391.61,-937.43 1429,-886.22"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1431.08,-887.83 1433.39,-880.22 1426.84,-884.73 1431.08,-887.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1380.15,-955.7 1380.15,-980.7 1570.15,-980.7 1570.15,-955.7 1380.15,-955.7"/>
<text xml:space="preserve" text-anchor="start" x="1380.15" y="-966.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">주기적으로 실행기 유실 확인</text>
</g>
<!-- board&#45;&gt;eta -->
<g id="edge3" class="edge">
<title>board&#45;&gt;eta</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1198.08,-1049.63C1171.77,-999.98 1138.91,-937.94 1111.84,-886.86"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1114.28,-885.85 1108.45,-880.45 1109.64,-888.31 1114.28,-885.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1163.58,-955.7 1163.58,-980.7 1266.58,-980.7 1266.58,-955.7 1163.58,-955.7"/>
<text xml:space="preserve" text-anchor="start" x="1163.58" y="-966.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">예상 시간 요청</text>
</g>
<!-- board&#45;&gt;stepcards -->
<g id="edge4" class="edge">
<title>board&#45;&gt;stepcards</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1404.9,-1080.53C1498.84,-1044.38 1618.66,-994.28 1720,-939.2 1750.23,-922.77 1781.48,-903.2 1810.59,-883.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1811.88,-886 1816.63,-879.63 1808.95,-881.64 1811.88,-886"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1695.54,-955.7 1695.54,-980.7 1831.54,-980.7 1831.54,-955.7 1695.54,-955.7"/>
<text xml:space="preserve" text-anchor="start" x="1695.54" y="-966.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">흐름·단계 설명 표시</text>
</g>
<!-- board&#45;&gt;runner -->
<g id="edge5" class="edge">
<title>board&#45;&gt;runner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1404.95,-1126.97C1641.53,-1106.66 2066.92,-1054.7 2160,-939.2 2227.27,-855.73 2221.85,-785.56 2160,-698 2050.95,-543.64 1830.95,-490.46 1674.97,-472.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1675.55,-469.92 1667.8,-471.7 1674.96,-475.14 1675.55,-469.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2208.44,-775.5 2208.44,-800.5 2390.44,-800.5 2390.44,-775.5 2208.44,-775.5"/>
<text xml:space="preserve" text-anchor="start" x="2208.44" y="-786.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 실행·재시도·재개 요청</text>
</g>
</g>
</svg>
`;case`profileFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2942pt" height="1110pt"
 viewBox="0.00 0.00 2942.00 1110.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1094.65)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#29472f" stroke="#1c3021" points="254,-689.2 254,-1071.6 2904,-1071.6 2904,-689.2 254,-689.2"/>
<text xml:space="preserve" text-anchor="start" x="262" y="-1058.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_analyze</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="294,-729.2 294,-1010.4 1144,-1010.4 1144,-729.2 294,-729.2"/>
<text xml:space="preserve" text-anchor="start" x="302" y="-997.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">풀영상 분석 (ANALYZE)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="8,-8 8,-631.2 1738,-631.2 1738,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-618.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- layout -->
<g id="node1" class="node">
<title>layout</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="664.02,-949.2 333.98,-949.2 333.98,-769.2 664.02,-769.2 664.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="417.87" y="-863.2" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 화면 배치 확인 (없</text>
<text xml:space="preserve" text-anchor="start" x="431.77" y="-839.2" font-family="Arial" font-size="20.00" fill="#f8fafc">으면 여기서 멈춤)</text>
</g>
<!-- preflight -->
<g id="node2" class="node">
<title>preflight</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1104.02,-949.2 773.98,-949.2 773.98,-769.2 1104.02,-769.2 1104.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="855.65" y="-883.2" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 사전 점검: 길이·코</text>
<text xml:space="preserve" text-anchor="start" x="854.55" y="-859.2" font-family="Arial" font-size="20.00" fill="#f8fafc">덱·디스크 (통과/실패)</text>
<text xml:space="preserve" text-anchor="start" x="818.14" y="-836.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">콘텐츠 프로필·방송 설명, 코덱·길이·여유</text>
<text xml:space="preserve" text-anchor="start" x="903.58" y="-818.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공간을 확인.</text>
</g>
<!-- register -->
<g id="node3" class="node">
<title>register</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1984.02,-949.2 1653.98,-949.2 1653.98,-769.2 1984.02,-769.2 1984.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="1752.32" y="-871.2" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 작업 공간 등록</text>
<text xml:space="preserve" text-anchor="start" x="1708.56" y="-848.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 공간과 원본을 묶고 프로필과 방송</text>
<text xml:space="preserve" text-anchor="start" x="1723.55" y="-830.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">설명을 workspace.json에 기록.</text>
</g>
<!-- render -->
<g id="node4" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1544.02,-949.2 1213.98,-949.2 1213.98,-769.2 1544.02,-769.2 1544.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="1308.99" y="-863.2" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 영상 만들기 (검</text>
<text xml:space="preserve" text-anchor="start" x="1308.99" y="-839.2" font-family="Arial" font-size="20.00" fill="#f8fafc">사 통과 후 검토용)</text>
</g>
<!-- author -->
<g id="node5" class="node">
<title>author</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2424.02,-949.2 2093.98,-949.2 2093.98,-769.2 2424.02,-769.2 2424.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="2184.54" y="-851.2" font-family="Arial" font-size="20.00" fill="#ffe0c2">2. 편집안 쓰기 (AI)</text>
</g>
<!-- plan_fix -->
<g id="node6" class="node">
<title>plan_fix</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="2864.02,-949.2 2533.98,-949.2 2533.98,-769.2 2864.02,-769.2 2864.02,-949.2"/>
<text xml:space="preserve" text-anchor="start" x="2604.54" y="-851.2" font-family="Arial" font-size="20.00" fill="#ffe0c2">3&#45;1. HOLD 고치기 (AI)</text>
</g>
<!-- profiles -->
<g id="node7" class="node">
<title>profiles</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="818.02,-570 487.98,-570 487.98,-390 818.02,-390 818.02,-570"/>
<text xml:space="preserve" text-anchor="start" x="552.98" y="-519.8" font-family="Arial" font-size="20.00" fill="#f8fafc">콘텐츠 프로필과 화면 배치</text>
<text xml:space="preserve" text-anchor="start" x="525.11" y="-498.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.profiles · owh.workspace · owh.signals</text>
<text xml:space="preserve" text-anchor="start" x="535.06" y="-477.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">overwatch(게임), mixed(섞임), talk(저</text>
<text xml:space="preserve" text-anchor="start" x="537.98" y="-459.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">챗). 분석은 프로필과 방송 설명을 요구하</text>
<text xml:space="preserve" text-anchor="start" x="542.56" y="-441.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">며 프로필마다 화면 배치의 필수 영역을</text>
<text xml:space="preserve" text-anchor="start" x="638.41" y="-423.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">확인.</text>
</g>
<!-- render_1 -->
<g id="node8" class="node">
<title>render_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1258.02,-570 927.98,-570 927.98,-390 1258.02,-390 1258.02,-570"/>
<text xml:space="preserve" text-anchor="start" x="1056.88" y="-510.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="980.28" y="-489.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="971.32" y="-468.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="1000.06" y="-450.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1054.65" y="-432.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- analysis -->
<g id="node9" class="node">
<title>analysis</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="378.02,-228 47.98,-228 47.98,-48 378.02,-48 378.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="132.43" y="-168.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 분석 지시문</text>
<text xml:space="preserve" text-anchor="start" x="171.45" y="-147.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.analyze ·</text>
<text xml:space="preserve" text-anchor="start" x="96.31" y="-126.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공통 뼈대와 프로필 문단을 조합해 타임라</text>
<text xml:space="preserve" text-anchor="start" x="90.06" y="-108.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인·방송 층·구간 후보·편 목록에 사용할 지</text>
<text xml:space="preserve" text-anchor="start" x="177.58" y="-90.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시문을 만듦.</text>
</g>
<!-- templates -->
<g id="node10" class="node">
<title>templates</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="818.02,-228 487.98,-228 487.98,-48 818.02,-48 818.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="572.43" y="-159.8" font-family="Arial" font-size="20.00" fill="#f8fafc">프로필별 제작 지시문</text>
<text xml:space="preserve" text-anchor="start" x="589.04" y="-138.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.author_templates</text>
<text xml:space="preserve" text-anchor="start" x="536.31" y="-117.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">프로필에 맞춰 편집안 작성, 수정, 판정 카</text>
<text xml:space="preserve" text-anchor="start" x="573.82" y="-99.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드와 세로 배치 안내를 조합.</text>
</g>
<!-- focus -->
<g id="node11" class="node">
<title>focus</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1258.02,-228 927.98,-228 927.98,-48 1258.02,-48 1258.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1015.21" y="-168.8" font-family="Arial" font-size="20.00" fill="#f8fafc">세로 쇼츠 한 칸 초점</text>
<text xml:space="preserve" text-anchor="start" x="970.16" y="-147.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</text>
<text xml:space="preserve" text-anchor="start" x="971.72" y="-126.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,</text>
<text xml:space="preserve" text-anchor="start" x="976.31" y="-108.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지정 구간의 캔버스·채팅·아바타 등 눈여</text>
<text xml:space="preserve" text-anchor="start" x="992.98" y="-90.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">겨볼 대상 하나를 가운데 칸에 표시.</text>
</g>
<!-- reframe -->
<g id="node12" class="node">
<title>reframe</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1698.02,-570 1367.98,-570 1367.98,-390 1698.02,-390 1698.02,-570"/>
<text xml:space="preserve" text-anchor="start" x="1449.65" y="-528.8" font-family="Arial" font-size="20.00" fill="#f8fafc">오버워치 쇼츠 세로 창</text>
<text xml:space="preserve" text-anchor="start" x="1496.88" y="-507.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.reframe</text>
<text xml:space="preserve" text-anchor="start" x="1407.1" y="-486.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷</text>
<text xml:space="preserve" text-anchor="start" x="1411.72" y="-468.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">마다 frame(cx 또는 path)을 더해 세로 편</text>
<text xml:space="preserve" text-anchor="start" x="1418.39" y="-450.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">집안으로 바꿈. 한 창에 안 들어가는 대상</text>
<text xml:space="preserve" text-anchor="start" x="1414.64" y="-432.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">은 unfit 으로 보고함. 원본 편집안은 안 고</text>
<text xml:space="preserve" text-anchor="start" x="1526.75" y="-414.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">침</text>
</g>
<!-- workdir -->
<g id="node13" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2128.02,-553.64C2128.02,-562.67 2056.3,-570 1968,-570 1879.7,-570 1807.98,-562.67 1807.98,-553.64 1807.98,-553.64 1807.98,-406.36 1807.98,-406.36 1807.98,-397.33 1879.7,-390 1968,-390 2056.3,-390 2128.02,-397.33 2128.02,-406.36 2128.02,-406.36 2128.02,-553.64 2128.02,-553.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2128.02,-553.64C2128.02,-544.61 2056.3,-537.27 1968,-537.27 1879.7,-537.27 1807.98,-544.61 1807.98,-553.64"/>
<text xml:space="preserve" text-anchor="start" x="1912.43" y="-501.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="1841.56" y="-480.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="1845.06" y="-459.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="1911.74" y="-441.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- layout&#45;&gt;preflight -->
<g id="edge4" class="edge">
<title>layout&#45;&gt;preflight</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M664,-859.2C697.26,-859.2 730.52,-859.2 763.78,-859.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="763.58,-861.83 771.08,-859.2 763.58,-856.58 763.58,-861.83"/>
</g>
<!-- layout&#45;&gt;profiles -->
<g id="edge5" class="edge">
<title>layout&#45;&gt;profiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M489.55,-769.42C488.53,-728.37 492.2,-679.82 509,-639.2 518,-617.43 531.38,-596.73 546.42,-577.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="548.3,-579.76 551.04,-572.3 544.25,-576.43 548.3,-579.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="509,-647.7 509,-672.7 671,-672.7 671,-647.7 509,-647.7"/>
<text xml:space="preserve" text-anchor="start" x="509" y="-658.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 필수 영역 확인</text>
</g>
<!-- preflight&#45;&gt;profiles -->
<g id="edge6" class="edge">
<title>preflight&#45;&gt;profiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M871.58,-769.29C828.05,-711.87 771.4,-637.16 726.69,-578.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="728.91,-576.77 722.29,-572.38 724.73,-579.94 728.91,-576.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="804.58,-647.7 804.58,-672.7 966.58,-672.7 966.58,-647.7 804.58,-647.7"/>
<text xml:space="preserve" text-anchor="start" x="804.58" y="-658.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필과 방송 설명 확인</text>
</g>
<!-- register&#45;&gt;profiles -->
<g id="edge2" class="edge">
<title>register&#45;&gt;profiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1728.86,-769.39C1691.69,-738.32 1646.27,-706.83 1599,-689.2 1570.63,-678.62 1492.91,-685.89 1463,-681.2 1389.09,-669.62 1374.13,-649.3 1300,-639.2 1252.98,-632.79 918.21,-645.63 873,-631.2 835.02,-619.08 797.68,-598.1 764.85,-575.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="766.74,-573.71 759.08,-571.57 763.73,-578.01 766.74,-573.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1463,-647.7 1463,-672.7 1594,-672.7 1594,-647.7 1463,-647.7"/>
<text xml:space="preserve" text-anchor="start" x="1463" y="-658.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">등록할 프로필 확인</text>
</g>
<!-- register&#45;&gt;workdir -->
<g id="edge1" class="edge">
<title>register&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1854.12,-769.29C1876.49,-712.65 1905.51,-639.19 1928.66,-580.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1931.04,-581.71 1931.36,-573.77 1926.16,-579.78 1931.04,-581.71"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1904.64,-647.7 1904.64,-672.7 2086.64,-672.7 2086.64,-647.7 1904.64,-647.7"/>
<text xml:space="preserve" text-anchor="start" x="1904.64" y="-658.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">원본 등록·프로필·방송 설명</text>
</g>
<!-- render&#45;&gt;render_1 -->
<g id="edge3" class="edge">
<title>render&#45;&gt;render_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1293.59,-769.27C1258.66,-738.48 1215.91,-707.21 1171,-689.2 1150.51,-680.98 1086.97,-697.42 1072,-681.2 1047.2,-654.32 1046.19,-615.95 1053.66,-579.99"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1056.17,-580.77 1055.3,-572.87 1051.06,-579.59 1056.17,-580.77"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1072,-647.7 1072,-672.7 1277,-672.7 1277,-647.7 1072,-647.7"/>
<text xml:space="preserve" text-anchor="start" x="1072" y="-658.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">검사 통과 후 검토용(draft) 렌더</text>
</g>
<!-- author&#45;&gt;reframe -->
<g id="edge12" class="edge">
<title>author&#45;&gt;reframe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M2170.26,-769.36C2132.94,-737.89 2087.04,-706.11 2039,-689.2 2000.53,-675.66 1707.93,-700.5 1672,-681.2 1630.15,-658.72 1598.27,-617.46 1575.67,-578.21"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1572.18,-572 1578.8,-576.88 1573.26,-572.9 1576.29,-578.29 1575.86,-578.54 1575.42,-578.78 1572.39,-573.39 1572.91,-580.19 1572.18,-572"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1672,-639.2 1672,-681.2 1862,-681.2 1862,-639.2 1672,-639.2"/>
<text xml:space="preserve" text-anchor="start" x="1672" y="-667.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">오버워치의 기존 가로 편집안</text>
<text xml:space="preserve" text-anchor="start" x="1672" y="-650.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 세로 창 방식으로 바꿀 때</text>
</g>
<!-- profiles&#45;&gt;analysis -->
<g id="edge7" class="edge">
<title>profiles&#45;&gt;analysis</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M537.97,-390.11C475.95,-342.19 399.39,-283.03 336.16,-234.17"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="338.06,-232.32 330.52,-229.81 334.85,-236.47 338.06,-232.32"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="459.34,-296.5 459.34,-321.5 604.34,-321.5 604.34,-296.5 459.34,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="459.34" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 분석 지시문</text>
</g>
<!-- profiles&#45;&gt;templates -->
<g id="edge8" class="edge">
<title>profiles&#45;&gt;templates</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M653,-390.11C653,-343.55 653,-286.39 653,-238.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="655.63,-238.49 653,-230.99 650.38,-238.49 655.63,-238.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="653,-296.5 653,-321.5 798,-321.5 798,-296.5 653,-296.5"/>
<text xml:space="preserve" text-anchor="start" x="653" y="-307.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 제작 지시문</text>
</g>
<!-- render_1&#45;&gt;focus -->
<g id="edge9" class="edge">
<title>render_1&#45;&gt;focus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1093,-390.11C1093,-343.55 1093,-286.39 1093,-238.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1095.63,-238.49 1093,-230.99 1090.38,-238.49 1095.63,-238.49"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1093,-288 1093,-330 1249,-330 1249,-288 1093,-288"/>
<text xml:space="preserve" text-anchor="start" x="1093" y="-316" font-family="Arial" font-size="14.00" fill="#c9c9c9">mixed·talk 세로 쇼츠의</text>
<text xml:space="preserve" text-anchor="start" x="1093" y="-299.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">초점 구간과 화면 구성</text>
</g>
<!-- templates&#45;&gt;author -->
<g id="edge10" class="edge">
<title>templates&#45;&gt;author</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M817.81,-211.02C836.21,-217.45 854.85,-223.29 873,-228 1156.94,-301.63 1971.69,-186.55 2183,-390 2281.13,-484.48 2284.17,-652.34 2274.05,-759.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2271.47,-758.73 2273.33,-766.45 2276.69,-759.25 2271.47,-758.73"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2275.93,-467.5 2275.93,-492.5 2406.93,-492.5 2406.93,-467.5 2275.93,-467.5"/>
<text xml:space="preserve" text-anchor="start" x="2275.93" y="-478.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">편집안 작성 지시문</text>
</g>
<!-- templates&#45;&gt;plan_fix -->
<g id="edge11" class="edge">
<title>templates&#45;&gt;plan_fix</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M817.79,-212.49C836.15,-218.62 854.79,-223.99 873,-228 1443.97,-353.77 2147.87,-162.19 2434,-390 2554.81,-486.19 2630.11,-653.43 2668.29,-759.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2665.77,-760.56 2670.75,-766.75 2670.71,-758.8 2665.77,-760.56"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2611.55,-467.5 2611.55,-492.5 2756.55,-492.5 2756.55,-467.5 2611.55,-467.5"/>
<text xml:space="preserve" text-anchor="start" x="2611.55" y="-478.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프로필별 수정 지시문</text>
</g>
</g>
</svg>
`;case`mediaSupport`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3214pt" height="1996pt"
 viewBox="0.00 0.00 3214.00 1996.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1980.65)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#29472f" stroke="#1c3021" points="966.02,-1274.2 966.02,-1957.6 3176.02,-1957.6 3176.02,-1274.2 966.02,-1274.2"/>
<text xml:space="preserve" text-anchor="start" x="974.02" y="-1944.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_draft</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="1006.02,-1314.2 1006.02,-1896.4 2296.02,-1896.4 2296.02,-1314.2 1006.02,-1314.2"/>
<text xml:space="preserve" text-anchor="start" x="1014.02" y="-1883.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">검토용 편 제작 (DRAFT)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="370.02,-285 370.02,-1233.2 2990.02,-1233.2 2990.02,-285 370.02,-285"/>
<text xml:space="preserve" text-anchor="start" x="378.02" y="-1220.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- author -->
<g id="node1" class="node">
<title>author</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1816.05,-1835.2 1486,-1835.2 1486,-1655.2 1816.05,-1655.2 1816.05,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="1576.57" y="-1737.2" font-family="Arial" font-size="20.00" fill="#ffe0c2">2. 편집안 쓰기 (AI)</text>
</g>
<!-- plan_fix -->
<g id="node2" class="node">
<title>plan_fix</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="1376.05,-1835.2 1046,-1835.2 1046,-1655.2 1376.05,-1655.2 1376.05,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="1116.56" y="-1737.2" font-family="Arial" font-size="20.00" fill="#ffe0c2">3&#45;1. HOLD 고치기 (AI)</text>
</g>
<!-- render -->
<g id="node3" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2256.05,-1835.2 1926,-1835.2 1926,-1655.2 2256.05,-1655.2 2256.05,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="2021.01" y="-1749.2" font-family="Arial" font-size="20.00" fill="#f8fafc">4. 영상 만들기 (검</text>
<text xml:space="preserve" text-anchor="start" x="2021.01" y="-1725.2" font-family="Arial" font-size="20.00" fill="#f8fafc">사 통과 후 검토용)</text>
</g>
<!-- listen -->
<g id="node4" class="node">
<title>listen</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1816.05,-1534.2 1486,-1534.2 1486,-1354.2 1816.05,-1354.2 1816.05,-1534.2"/>
<text xml:space="preserve" text-anchor="start" x="1536.56" y="-1477.2" font-family="Arial" font-size="20.00" fill="#f8fafc">3. 마무리·컷 경계 듣기 (명령,</text>
<text xml:space="preserve" text-anchor="start" x="1536.56" y="-1453.2" font-family="Arial" font-size="20.00" fill="#f8fafc">청음 한도면 기다렸다 이어 감)</text>
<text xml:space="preserve" text-anchor="start" x="1530.59" y="-1430.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">UNHEARD 설정에 따라 한도를 기다리거</text>
<text xml:space="preserve" text-anchor="start" x="1538.5" y="-1412.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">나 미청음 경계를 기록. 마무리 종료 2는</text>
<text xml:space="preserve" text-anchor="start" x="1607.27" y="-1394.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">편집안 HOLD.</text>
</g>
<!-- sheet -->
<g id="node5" class="node">
<title>sheet</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2256.05,-1534.2 1926,-1534.2 1926,-1354.2 2256.05,-1354.2 2256.05,-1534.2"/>
<text xml:space="preserve" text-anchor="start" x="2015.45" y="-1448.2" font-family="Arial" font-size="20.00" fill="#f8fafc">5. 장면 시트 (효과·</text>
<text xml:space="preserve" text-anchor="start" x="2015.45" y="-1424.2" font-family="Arial" font-size="20.00" fill="#f8fafc">태그·확대마다 1장)</text>
</g>
<!-- join -->
<g id="node6" class="node">
<title>join</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2696.05,-1835.2 2366,-1835.2 2366,-1655.2 2696.05,-1655.2 2696.05,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="2461.56" y="-1749.2" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 범퍼 넣어 한 통</text>
<text xml:space="preserve" text-anchor="start" x="2468.8" y="-1725.2" font-family="Arial" font-size="20.00" fill="#f8fafc">으로 잇기 (명령)</text>
</g>
<!-- join_1 -->
<g id="node7" class="node">
<title>join_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3136.05,-1835.2 2806,-1835.2 2806,-1655.2 3136.05,-1655.2 3136.05,-1835.2"/>
<text xml:space="preserve" text-anchor="start" x="2901.56" y="-1749.2" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 범퍼 넣어 한 통</text>
<text xml:space="preserve" text-anchor="start" x="2908.8" y="-1725.2" font-family="Arial" font-size="20.00" fill="#f8fafc">으로 잇기 (명령)</text>
</g>
<!-- finish -->
<g id="node8" class="node">
<title>finish</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2940.05,-1172 2610,-1172 2610,-992 2940.05,-992 2940.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2727.79" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">마무리·청음</text>
<text xml:space="preserve" text-anchor="start" x="2730.22" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.plan_finish</text>
<text xml:space="preserve" text-anchor="start" x="2652.08" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">효과음 채우기 → 궤적 채우기 → 청음 → 해</text>
<text xml:space="preserve" text-anchor="start" x="2677.08" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시 핀 → 검사. 종료 코드 0 통과, 2</text>
<text xml:space="preserve" text-anchor="start" x="2653.34" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">HOLD(편집안을 고쳐 다시), 3 청음 한도·</text>
<text xml:space="preserve" text-anchor="start" x="2658.33" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">연결, 4 청음 주간 예약선, 1 그 밖의 실패</text>
</g>
<!-- contact -->
<g id="node9" class="node">
<title>contact</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2060.05,-1172 1730,-1172 1730,-992 2060.05,-992 2060.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1858.91" y="-1103.8" font-family="Arial" font-size="20.00" fill="#f8fafc">장면 시트</text>
<text xml:space="preserve" text-anchor="start" x="1840.82" y="-1082.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.contact_sheet</text>
<text xml:space="preserve" text-anchor="start" x="1782.09" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 구간을 한 장의 접촉표로 만듦(타일</text>
<text xml:space="preserve" text-anchor="start" x="1794.58" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">최대 60). 효과·태그·확대마다 1장</text>
</g>
<!-- joiner -->
<g id="node10" class="node">
<title>joiner</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2500.05,-1172 2170,-1172 2170,-992 2500.05,-992 2500.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="2279.46" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">범퍼 넣어 잇기</text>
<text xml:space="preserve" text-anchor="start" x="2284.79" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_join</text>
<text xml:space="preserve" text-anchor="start" x="2220.42" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">각 편의 최신 검토 완료 영상을 모아 제목</text>
<text xml:space="preserve" text-anchor="start" x="2241.26" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">범퍼를 붙임. 기본은 스트림 복사,</text>
<text xml:space="preserve" text-anchor="start" x="2211.04" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">REENCODE=1이면 전체 인코딩. 쇼츠 통</text>
<text xml:space="preserve" text-anchor="start" x="2276.68" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">합은 세로 편을 모음.</text>
</g>
<!-- render_1 -->
<g id="node11" class="node">
<title>render_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1620.05,-1172 1290,-1172 1290,-992 1620.05,-992 1620.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="1418.91" y="-1112.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="1342.3" y="-1091.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="1333.34" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="1362.08" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- fix -->
<g id="node12" class="node">
<title>fix</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1180.05,-1172 850,-1172 850,-992 1180.05,-992 1180.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="931.67" y="-1121.8" font-family="Arial" font-size="20.00" fill="#f8fafc">HOLD 고치기 지시문</text>
<text xml:space="preserve" text-anchor="start" x="968.41" y="-1100.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.episode_fix</text>
<text xml:space="preserve" text-anchor="start" x="887.06" y="-1079.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">편집안과 finish.json 의 HOLD·clipped 목</text>
<text xml:space="preserve" text-anchor="start" x="901.67" y="-1061.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록으로 고치기 AI 지시문을 만듦. 재검사</text>
<text xml:space="preserve" text-anchor="start" x="898.33" y="-1043.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가 또 걸리면 같은 실행에서 최대 3회까지</text>
<text xml:space="preserve" text-anchor="start" x="987.94" y="-1025.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">다시 고침</text>
</g>
<!-- reframe -->
<g id="node13" class="node">
<title>reframe</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="740.05,-1172 410,-1172 410,-992 740.05,-992 740.05,-1172"/>
<text xml:space="preserve" text-anchor="start" x="491.67" y="-1130.8" font-family="Arial" font-size="20.00" fill="#f8fafc">오버워치 쇼츠 세로 창</text>
<text xml:space="preserve" text-anchor="start" x="538.9" y="-1109.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.reframe</text>
<text xml:space="preserve" text-anchor="start" x="449.13" y="-1088.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">가로 편집안에 canvas [1080, 1920] 과 컷</text>
<text xml:space="preserve" text-anchor="start" x="453.75" y="-1070.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">마다 frame(cx 또는 path)을 더해 세로 편</text>
<text xml:space="preserve" text-anchor="start" x="460.42" y="-1052.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">집안으로 바꿈. 한 창에 안 들어가는 대상</text>
<text xml:space="preserve" text-anchor="start" x="456.66" y="-1034.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">은 unfit 으로 보고함. 원본 편집안은 안 고</text>
<text xml:space="preserve" text-anchor="start" x="568.77" y="-1016.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">침</text>
</g>
<!-- listenswitch -->
<g id="node14" class="node">
<title>listenswitch</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2940.05,-505 2610,-505 2610,-325 2940.05,-325 2940.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="2730.57" y="-463.8" font-family="Arial" font-size="20.00" fill="#f8fafc">청음 스위치</text>
<text xml:space="preserve" text-anchor="start" x="2652.55" y="-442.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.listen_switch (pools.json 의 agy.listen)</text>
<text xml:space="preserve" text-anchor="start" x="2656.66" y="-421.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">off 면 agy 를 부르지 않고 모든 경계를 미</text>
<text xml:space="preserve" text-anchor="start" x="2658.33" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청음으로 적은 검토용 영상을 만듦. on 이</text>
<text xml:space="preserve" text-anchor="start" x="2725.01" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">면 한도가 막힐 때</text>
<text xml:space="preserve" text-anchor="start" x="2649.97" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">agy.unheard(allow·wait)를 따름. 공개용</text>
<text xml:space="preserve" text-anchor="start" x="2677.09" y="-349.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">렌더는 어느 쪽이든 사람 청음 필요</text>
</g>
<!-- ff -->
<g id="node15" class="node">
<title>ff</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2094.05,-830 1764,-830 1764,-650 2094.05,-650 2094.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="1879" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ffmpeg 통로</text>
<text xml:space="preserve" text-anchor="start" x="1911.68" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.ff</text>
<text xml:space="preserve" text-anchor="start" x="1803.56" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">ffmpeg·ffprobe 를 부르는 유일한 통로. 스</text>
<text xml:space="preserve" text-anchor="start" x="1825.25" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">레드 수만큼 cpu 풀 칸을 쥔 뒤 실행.</text>
<text xml:space="preserve" text-anchor="start" x="1827.12" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">OWH_POOL=off 면 풀 없이 실행</text>
</g>
<!-- focus -->
<g id="node16" class="node">
<title>focus</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1620.05,-830 1290,-830 1290,-650 1620.05,-650 1620.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="1377.23" y="-770.8" font-family="Arial" font-size="20.00" fill="#f8fafc">세로 쇼츠 한 칸 초점</text>
<text xml:space="preserve" text-anchor="start" x="1332.19" y="-749.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · owh.vertical_focus ·</text>
<text xml:space="preserve" text-anchor="start" x="1333.75" y="-728.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">mixed·talk 쇼츠에서 제목 띠를 유지하고,</text>
<text xml:space="preserve" text-anchor="start" x="1338.33" y="-710.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지정 구간의 캔버스·채팅·아바타 등 눈여</text>
<text xml:space="preserve" text-anchor="start" x="1355" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">겨볼 대상 하나를 가운데 칸에 표시.</text>
</g>
<!-- pools -->
<g id="node17" class="node">
<title>pools</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2500.05,-505 2170,-505 2170,-325 2500.05,-325 2500.05,-505"/>
<text xml:space="preserve" text-anchor="start" x="2307.24" y="-454.8" font-family="Arial" font-size="20.00" fill="#f8fafc">자원 풀</text>
<text xml:space="preserve" text-anchor="start" x="2258.78" y="-433.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.pool · owh/pools.json</text>
<text xml:space="preserve" text-anchor="start" x="2223.73" y="-412.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">머신 전체 동시 수 제한. heavy 6, cpu</text>
<text xml:space="preserve" text-anchor="start" x="2213.31" y="-394.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">12(ffmpeg 스레드 수만큼 칸), agy 16(청</text>
<text xml:space="preserve" text-anchor="start" x="2212.91" y="-376.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">음 호출, 주간 예약선 0.1). 칸은 flock 파일</text>
<text xml:space="preserve" text-anchor="start" x="2253.76" y="-358.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">이라 프로세스가 죽으면 풀림</text>
</g>
<!-- claude -->
<g id="node18" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="330.05,-830 0,-830 0,-650 330.05,-650 330.05,-830"/>
<text xml:space="preserve" text-anchor="start" x="107.23" y="-770.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="90.61" y="-749.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="46.87" y="-728.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="27.86" y="-710.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="110.85" y="-692.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- agy -->
<g id="node19" class="node">
<title>agy</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="2940.05,-180 2610,-180 2610,0 2940.05,0 2940.05,-180"/>
<text xml:space="preserve" text-anchor="start" x="2713.34" y="-120.8" font-family="Arial" font-size="20.00" fill="#eef2ff">agy (청음 전용)</text>
<text xml:space="preserve" text-anchor="start" x="2731.48" y="-99.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">~/.local/bin/agy</text>
<text xml:space="preserve" text-anchor="start" x="2663.33" y="-78.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역</text>
<text xml:space="preserve" text-anchor="start" x="2653.33" y="-60.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">할). 12초 이내 WAV 조각. 작업본·비공개</text>
<text xml:space="preserve" text-anchor="start" x="2666.67" y="-42.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">등급에서만 사람 청음을 임시로 대신함</text>
</g>
<!-- author&#45;&gt;listen -->
<g id="edge1" class="edge">
<title>author&#45;&gt;listen</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1651.02,-1655.3C1651.02,-1620.44 1651.02,-1580.29 1651.02,-1544.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1653.65,-1544.54 1651.02,-1537.04 1648.4,-1544.54 1653.65,-1544.54"/>
</g>
<!-- author&#45;&gt;reframe -->
<g id="edge2" class="edge">
<title>author&#45;&gt;reframe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1486.02,-1672.9C1467.66,-1666.33 1449.08,-1660.26 1431.02,-1655.2 1110.13,-1565.27 936.98,-1759.06 691.02,-1534.2 593.29,-1444.85 573.12,-1285.25 571.28,-1181.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="571.19,-1174.39 574.66,-1181.85 571.7,-1175.7 571.78,-1181.89 571.28,-1181.89 570.78,-1181.9 570.7,-1175.71 567.91,-1181.94 571.19,-1174.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="691.02,-1423.2 691.02,-1465.2 881.02,-1465.2 881.02,-1423.2 691.02,-1423.2"/>
<text xml:space="preserve" text-anchor="start" x="691.02" y="-1451.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">오버워치의 기존 가로 편집안</text>
<text xml:space="preserve" text-anchor="start" x="691.02" y="-1434.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 세로 창 방식으로 바꿀 때</text>
</g>
<!-- author&#45;&gt;claude -->
<g id="edge3" class="edge">
<title>author&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1486.07,-1671.41C1467.74,-1665.15 1449.15,-1659.55 1431.02,-1655.2 1047.15,-1562.98 877.77,-1755.78 551.02,-1534.2 310.39,-1371.02 214.38,-1013.65 180.83,-839.85"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="183.44,-839.53 179.46,-832.65 178.28,-840.51 183.44,-839.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="324.55,-1241.2 324.55,-1266.2 539.55,-1266.2 539.55,-1241.2 324.55,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="324.55" y="-1252.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">AUTHOR_MODEL 로 편집안 작성</text>
</g>
<!-- plan_fix&#45;&gt;fix -->
<g id="edge4" class="edge">
<title>plan_fix&#45;&gt;fix</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1046.05,-1657.29C1001.45,-1625.03 958.72,-1583.92 934.02,-1534.2 878.14,-1421.71 921.95,-1276.42 963.77,-1181.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="966.16,-1182.62 966.83,-1174.71 961.37,-1180.48 966.16,-1182.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="934.02,-1431.7 934.02,-1456.7 1034.02,-1456.7 1034.02,-1431.7 934.02,-1431.7"/>
<text xml:space="preserve" text-anchor="start" x="934.02" y="-1442.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">고치기 지시문</text>
</g>
<!-- render&#45;&gt;sheet -->
<g id="edge5" class="edge">
<title>render&#45;&gt;sheet</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2091.02,-1655.3C2091.02,-1620.44 2091.02,-1580.29 2091.02,-1544.48"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2093.65,-1544.54 2091.02,-1537.04 2088.4,-1544.54 2093.65,-1544.54"/>
</g>
<!-- render&#45;&gt;render_1 -->
<g id="edge6" class="edge">
<title>render&#45;&gt;render_1</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1926.2,-1673.43C1907.76,-1666.75 1889.11,-1660.5 1871.02,-1655.2 1591.12,-1573.22 1412.28,-1758.65 1226.02,-1534.2 1152.23,-1445.28 1177.06,-1378.87 1226.02,-1274.2 1243.17,-1237.55 1271.18,-1205.46 1301.83,-1178.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1303.39,-1180.68 1307.37,-1173.81 1299.97,-1176.69 1303.39,-1180.68"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1226.02,-1431.7 1226.02,-1456.7 1431.02,-1456.7 1431.02,-1431.7 1226.02,-1431.7"/>
<text xml:space="preserve" text-anchor="start" x="1226.02" y="-1442.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">검사 통과 후 검토용(draft) 렌더</text>
</g>
<!-- listen&#45;&gt;finish -->
<g id="edge9" class="edge">
<title>listen&#45;&gt;finish</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1740.76,-1354.23C1777.96,-1323.04 1823.51,-1291.5 1871.02,-1274.2 1890.25,-1267.2 2034.59,-1267.32 2055.02,-1266.2 2277.4,-1254.03 2344.51,-1305.89 2555.02,-1233.2 2591.94,-1220.45 2628.45,-1199.77 2660.79,-1177.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2662.19,-1180 2666.87,-1173.57 2659.2,-1175.68 2662.19,-1180"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2530.43,-1241.2 2530.43,-1266.2 2743.43,-1266.2 2743.43,-1241.2 2530.43,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="2530.43" y="-1252.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">plan_finish &#45;&#45;listen &#45;&#45;wait&#45;quota</text>
</g>
<!-- sheet&#45;&gt;contact -->
<g id="edge10" class="edge">
<title>sheet&#45;&gt;contact</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2017.26,-1354.31C1996.94,-1327.12 1976.1,-1296.41 1960.02,-1266.2 1945.98,-1239.82 1933.88,-1209.76 1924.05,-1181.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1926.58,-1181.02 1921.66,-1174.78 1921.61,-1182.73 1926.58,-1181.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1960.02,-1241.2 1960.02,-1266.2 2032.02,-1266.2 2032.02,-1241.2 1960.02,-1241.2"/>
<text xml:space="preserve" text-anchor="start" x="1960.02" y="-1252.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">장면 시트</text>
</g>
<!-- join&#45;&gt;joiner -->
<g id="edge7" class="edge">
<title>join&#45;&gt;joiner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2526.83,-1655.2C2519.42,-1552.16 2499.03,-1378.97 2443.02,-1241.2 2434.61,-1220.5 2423.17,-1199.76 2410.87,-1180.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2413.1,-1179.06 2406.82,-1174.2 2408.7,-1181.92 2413.1,-1179.06"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2514.43,-1431.7 2514.43,-1456.7 2617.43,-1456.7 2617.43,-1431.7 2514.43,-1431.7"/>
<text xml:space="preserve" text-anchor="start" x="2514.43" y="-1442.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼 넣어 잇기</text>
</g>
<!-- join_1&#45;&gt;joiner -->
<g id="edge8" class="edge">
<title>join_1&#45;&gt;joiner</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2928.01,-1655.63C2874.06,-1552.35 2772.8,-1382.08 2644.02,-1274.2 2610.64,-1246.23 2592.92,-1254.66 2555.02,-1233.2 2525.45,-1216.45 2494.72,-1196.94 2465.94,-1177.63"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2467.68,-1175.63 2459.99,-1173.61 2464.74,-1179.98 2467.68,-1175.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2858.56,-1431.7 2858.56,-1456.7 3009.56,-1456.7 3009.56,-1431.7 2858.56,-1431.7"/>
<text xml:space="preserve" text-anchor="start" x="2858.56" y="-1442.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">&#45;&#45;format short, 세로만</text>
</g>
<!-- finish&#45;&gt;listenswitch -->
<g id="edge11" class="edge">
<title>finish&#45;&gt;listenswitch</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2775.02,-992.01C2775.02,-868.13 2775.02,-644.42 2775.02,-515.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2777.65,-515.53 2775.02,-508.03 2772.4,-515.53 2777.65,-515.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2775.02,-727.5 2775.02,-752.5 2950.02,-752.5 2950.02,-727.5 2775.02,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="2775.02" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">off 면 청음 건너뜀(미청음)</text>
</g>
<!-- finish&#45;&gt;pools -->
<g id="edge12" class="edge">
<title>finish&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2716.14,-992.01C2633.85,-867.63 2484.97,-642.63 2399.69,-513.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2401.91,-512.33 2395.58,-507.52 2397.53,-515.23 2401.91,-512.33"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2605.94,-727.5 2605.94,-752.5 2708.94,-752.5 2708.94,-727.5 2605.94,-727.5"/>
<text xml:space="preserve" text-anchor="start" x="2605.94" y="-738.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">청음 호출 한도</text>
</g>
<!-- contact&#45;&gt;ff -->
<g id="edge13" class="edge">
<title>contact&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1903.91,-992.11C1908.57,-945.55 1914.28,-888.39 1919.09,-840.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1921.69,-840.69 1919.83,-832.97 1916.47,-840.17 1921.69,-840.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1914.06,-898.5 1914.06,-923.5 2000.06,-923.5 2000.06,-898.5 1914.06,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="1914.06" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">프레임 추출</text>
</g>
<!-- joiner&#45;&gt;ff -->
<g id="edge14" class="edge">
<title>joiner&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2228.88,-992.11C2171.77,-944.28 2101.3,-885.27 2043.02,-836.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2045.01,-834.7 2037.57,-831.9 2041.64,-838.73 2045.01,-834.7"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2156.33,-898.5 2156.33,-923.5 2301.33,-923.5 2301.33,-898.5 2156.33,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="2156.33" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">범퍼와 통합본을 처리</text>
</g>
<!-- render_1&#45;&gt;ff -->
<g id="edge15" class="edge">
<title>render_1&#45;&gt;ff</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1578.94,-992.11C1645.89,-944.09 1728.57,-884.79 1796.76,-835.87"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1797.98,-838.23 1802.55,-831.72 1794.92,-833.96 1797.98,-838.23"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1720.4,-898.5 1720.4,-923.5 1808.4,-923.5 1808.4,-898.5 1720.4,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="1720.4" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">ffmpeg 렌더</text>
</g>
<!-- render_1&#45;&gt;focus -->
<g id="edge16" class="edge">
<title>render_1&#45;&gt;focus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1439.74,-992.2C1436.94,-972.45 1434.46,-951.56 1433.02,-932 1430.83,-902.07 1432.89,-869.61 1436.48,-840.08"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1439.07,-840.55 1437.43,-832.77 1433.86,-839.88 1439.07,-840.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1433.02,-890 1433.02,-932 1589.02,-932 1589.02,-890 1433.02,-890"/>
<text xml:space="preserve" text-anchor="start" x="1433.02" y="-918" font-family="Arial" font-size="14.00" fill="#c9c9c9">mixed·talk 세로 쇼츠의</text>
<text xml:space="preserve" text-anchor="start" x="1433.02" y="-901.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">초점 구간과 화면 구성</text>
</g>
<!-- fix&#45;&gt;claude -->
<g id="edge17" class="edge">
<title>fix&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M850.13,-1013.46C831.58,-1006.11 812.93,-998.83 795.02,-992 595.63,-915.97 539.25,-913.87 343.02,-830 341.82,-829.48 340.61,-828.96 339.4,-828.44"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="340.74,-826.16 332.82,-825.56 338.64,-830.97 340.74,-826.16"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="622.08,-898.5 622.08,-923.5 773.08,-923.5 773.08,-898.5 622.08,-898.5"/>
<text xml:space="preserve" text-anchor="start" x="622.08" y="-909.5" font-family="Arial" font-size="14.00" fill="#c9c9c9">FIX_MODEL 로 고치기</text>
</g>
<!-- listenswitch&#45;&gt;agy -->
<g id="edge18" class="edge">
<title>listenswitch&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2775.02,-325.31C2775.02,-283.47 2775.02,-233.39 2775.02,-190.28"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2777.65,-190.3 2775.02,-182.8 2772.4,-190.3 2777.65,-190.3"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2775.02,-240 2775.02,-265 2987.02,-265 2987.02,-240 2775.02,-240"/>
<text xml:space="preserve" text-anchor="start" x="2775.02" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">on 일 때만 청음 요청 (agy 풀 16)</text>
</g>
<!-- ff&#45;&gt;pools -->
<g id="edge19" class="edge">
<title>ff&#45;&gt;pools</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2040.77,-650.1C2094.91,-607.02 2159.99,-555.25 2215.17,-511.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2216.63,-513.55 2220.86,-506.82 2213.36,-509.44 2216.63,-513.55"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2144.2,-565 2144.2,-590 2336.2,-590 2336.2,-565 2144.2,-565"/>
<text xml:space="preserve" text-anchor="start" x="2144.2" y="-576" font-family="Arial" font-size="14.00" fill="#c9c9c9">cpu 풀 칸을 스레드 수만큼 쥠</text>
</g>
</g>
</svg>
`;case`googleFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2836pt" height="1045pt"
 viewBox="0.00 0.00 2836.00 1045.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1029.65)">
<g id="clust1" class="cluster">
<title>cluster_flows</title>
<polygon fill="#29472f" stroke="#1c3021" points="8,-624.2 8,-1006.6 1778,-1006.6 1778,-624.2 8,-624.2"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-993.7" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">작업 흐름</text>
</g>
<g id="clust2" class="cluster">
<title>cluster_youtubeshare</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="48,-664.2 48,-945.4 898,-945.4 898,-664.2 48,-664.2"/>
<text xml:space="preserve" text-anchor="start" x="56" y="-932.5" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">유튜브 공유 (YOUTUBE&#45;SHARE)</text>
</g>
<g id="clust3" class="cluster">
<title>cluster_owh</title>
<polygon fill="#2c4e32" stroke="#1e3524" points="1353,-285 1353,-566.2 2643,-566.2 2643,-285 1353,-285"/>
<text xml:space="preserve" text-anchor="start" x="1361" y="-553.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#c2f0c2" fill-opacity="0.701961">하네스 OWH</text>
</g>
<!-- auth -->
<g id="node1" class="node">
<title>auth</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="418.02,-884.2 87.98,-884.2 87.98,-704.2 418.02,-704.2 418.02,-884.2"/>
<text xml:space="preserve" text-anchor="start" x="205.76" y="-815.2" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 인증 확인</text>
<text xml:space="preserve" text-anchor="start" x="138.39" y="-792.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">채널 조회와 업로드 권한 확인. 전용 키체</text>
<text xml:space="preserve" text-anchor="start" x="138.39" y="-774.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인 인증 우선, 없으면 공용 토큰으로 갱신</text>
<text xml:space="preserve" text-anchor="start" x="238.41" y="-756.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">시도.</text>
</g>
<!-- chapters -->
<g id="node2" class="node">
<title>chapters</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="858.02,-884.2 527.98,-884.2 527.98,-704.2 858.02,-704.2 858.02,-884.2"/>
<text xml:space="preserve" text-anchor="start" x="637.43" y="-815.2" font-family="Arial" font-size="20.00" fill="#f8fafc">2. 챕터 만들기</text>
<text xml:space="preserve" text-anchor="start" x="572.96" y="-792.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">선택한 통합 MP4와 join.json으로 설명란</text>
<text xml:space="preserve" text-anchor="start" x="576.29" y="-774.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">을 준비. 0:00부터 최소 10초인 구간이 3</text>
<text xml:space="preserve" text-anchor="start" x="620.07" y="-756.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">개 이상일 때 챕터를 사용.</text>
</g>
<!-- access -->
<g id="node3" class="node">
<title>access</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1298.02,-884.2 967.98,-884.2 967.98,-704.2 1298.02,-704.2 1298.02,-884.2"/>
<text xml:space="preserve" text-anchor="start" x="1035.2" y="-810.2" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 드라이브 접속 확인 (명</text>
<text xml:space="preserve" text-anchor="start" x="1030.2" y="-786.2" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 인증·남은 용량. 인증이</text>
<text xml:space="preserve" text-anchor="start" x="1042" y="-762.2" font-family="Arial" font-size="20.00" fill="#f8fafc">없으면 &quot;잠김&quot;으로 멈춤)</text>
</g>
<!-- access_1 -->
<g id="node4" class="node">
<title>access_1</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1738.02,-884.2 1407.98,-884.2 1407.98,-704.2 1738.02,-704.2 1738.02,-884.2"/>
<text xml:space="preserve" text-anchor="start" x="1475.2" y="-810.2" font-family="Arial" font-size="20.00" fill="#f8fafc">1. 드라이브 접속 확인 (명</text>
<text xml:space="preserve" text-anchor="start" x="1470.2" y="-786.2" font-family="Arial" font-size="20.00" fill="#f8fafc">령: 인증·남은 용량. 인증이</text>
<text xml:space="preserve" text-anchor="start" x="1482" y="-762.2" font-family="Arial" font-size="20.00" fill="#f8fafc">없으면 &quot;잠김&quot;으로 멈춤)</text>
</g>
<!-- googleauth -->
<g id="node5" class="node">
<title>googleauth</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1723.02,-505 1392.98,-505 1392.98,-325 1723.02,-325 1723.02,-505"/>
<text xml:space="preserve" text-anchor="start" x="1474.65" y="-463.8" font-family="Arial" font-size="20.00" fill="#f8fafc">구글 승인과 갱신 토큰</text>
<text xml:space="preserve" text-anchor="start" x="1440.22" y="-442.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.google_token · macOS 로그인 키체인</text>
<text xml:space="preserve" text-anchor="start" x="1445.48" y="-421.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 전용 토큰 우선, 없으면 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="1445.48" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">키체인의 공용 토큰으로 갱신 시도. 공용</text>
<text xml:space="preserve" text-anchor="start" x="1437.97" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">도구는 기존 OAuth 클라이언트로 Drive·</text>
<text xml:space="preserve" text-anchor="start" x="1439.64" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">유튜브 권한을 요청해 rclone 형식 파일을</text>
<text xml:space="preserve" text-anchor="start" x="1549.67" y="-349.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">씀.</text>
</g>
<!-- drive -->
<g id="node6" class="node">
<title>drive</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2163.02,-505 1832.98,-505 1832.98,-325 2163.02,-325 2163.02,-505"/>
<text xml:space="preserve" text-anchor="start" x="1917.43" y="-445.8" font-family="Arial" font-size="20.00" fill="#f8fafc">드라이브 백업과 복원</text>
<text xml:space="preserve" text-anchor="start" x="1920.68" y="-424.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.drive_backup · rclone</text>
<text xml:space="preserve" text-anchor="start" x="1883.39" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">큰 파일은 낱개로, 작은 파일은 묶어서 전</text>
<text xml:space="preserve" text-anchor="start" x="1881.31" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">송. 목록과 파일을 대조하고 백업·복원 기</text>
<text xml:space="preserve" text-anchor="start" x="1968.83" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">록을 남김.</text>
</g>
<!-- youtubeshare -->
<g id="node7" class="node">
<title>youtubeshare</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2603.02,-505 2272.98,-505 2272.98,-325 2603.02,-325 2603.02,-505"/>
<text xml:space="preserve" text-anchor="start" x="2374.1" y="-445.8" font-family="Arial" font-size="20.00" fill="#f8fafc">유튜브 일부 공개</text>
<text xml:space="preserve" text-anchor="start" x="2381.26" y="-424.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.youtube_share</text>
<text xml:space="preserve" text-anchor="start" x="2317.96" y="-403.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">통합 MP4와 join.json으로 챕터를 계산하</text>
<text xml:space="preserve" text-anchor="start" x="2320.48" y="-385.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">고 일부 공개로 업로드. 동일 SHA는 기존</text>
<text xml:space="preserve" text-anchor="start" x="2316.69" y="-367.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">링크를 씀. upload/youtube.json에 기록.</text>
</g>
<!-- operator -->
<g id="node8" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="2168.02,-884.2 1847.98,-884.2 1847.98,-704.2 2168.02,-704.2 2168.02,-884.2"/>
<text xml:space="preserve" text-anchor="start" x="1983" y="-806.2" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="1885.06" y="-783.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="1905.9" y="-765.2" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- joined -->
<g id="node9" class="node">
<title>joined</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2598.02,-867.84C2598.02,-876.87 2526.3,-884.2 2438,-884.2 2349.7,-884.2 2277.98,-876.87 2277.98,-867.84 2277.98,-867.84 2277.98,-720.56 2277.98,-720.56 2277.98,-711.53 2349.7,-704.2 2438,-704.2 2526.3,-704.2 2598.02,-711.53 2598.02,-720.56 2598.02,-720.56 2598.02,-867.84 2598.02,-867.84"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2598.02,-867.84C2598.02,-858.81 2526.3,-851.47 2438,-851.47 2349.7,-851.47 2277.98,-858.81 2277.98,-867.84"/>
<text xml:space="preserve" text-anchor="start" x="2350.76" y="-816" font-family="Arial" font-size="20.00" fill="#f8fafc">통합 MP4와 잇기 기록</text>
<text xml:space="preserve" text-anchor="start" x="2320.59" y="-795" font-family="Arial" font-size="13.00" fill="#cbd5e1">longform.mp4 또는 shorts.mp4 · join.json</text>
<text xml:space="preserve" text-anchor="start" x="2317.14" y="-773.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">영상과 편·범퍼의 시각, 검사 기록. 챕터 계</text>
<text xml:space="preserve" text-anchor="start" x="2408.83" y="-755.4" font-family="Arial" font-size="15.00" fill="#cbd5e1">산에 사용.</text>
</g>
<!-- googledrive -->
<g id="node10" class="node">
<title>googledrive</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1936.02,-180 1605.98,-180 1605.98,0 1936.02,0 1936.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="1718.21" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">구글 드라이브</text>
<text xml:space="preserve" text-anchor="start" x="1681.4" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">작업 공간 백업 파일·묶음·목록</text>
</g>
<!-- workdir -->
<g id="node11" class="node">
<title>workdir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M2366.02,-163.64C2366.02,-172.67 2294.3,-180 2206,-180 2117.7,-180 2045.98,-172.67 2045.98,-163.64 2045.98,-163.64 2045.98,-16.36 2045.98,-16.36 2045.98,-7.33 2117.7,0 2206,0 2294.3,0 2366.02,-7.33 2366.02,-16.36 2366.02,-16.36 2366.02,-163.64 2366.02,-163.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M2366.02,-163.64C2366.02,-154.61 2294.3,-147.27 2206,-147.27 2117.7,-147.27 2045.98,-154.61 2045.98,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="2150.43" y="-111.8" font-family="Arial" font-size="20.00" fill="#f8fafc">영상 작업 공간</text>
<text xml:space="preserve" text-anchor="start" x="2079.56" y="-90.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">workspace.json · analysis/ · jobs/ · edits/ ·</text>
<text xml:space="preserve" text-anchor="start" x="2083.06" y="-69.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">등록 원본, 프로필·방송 설명, 분석 자료, 작</text>
<text xml:space="preserve" text-anchor="start" x="2149.74" y="-51.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">업 기록과 편별 결과</text>
</g>
<!-- youtube -->
<g id="node12" class="node">
<title>youtube</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2806.02,-180 2475.98,-180 2475.98,0 2806.02,0 2806.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="2616" y="-93" font-family="Arial" font-size="20.00" fill="#eff6ff">유튜브</text>
<text xml:space="preserve" text-anchor="start" x="2536.81" y="-70" font-family="Arial" font-size="15.00" fill="#bfdbfe">일부 공개로 요청한 통합 영상과 링크</text>
</g>
<!-- auth&#45;&gt;chapters -->
<g id="edge5" class="edge">
<title>auth&#45;&gt;chapters</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M418,-794.2C451.26,-794.2 484.52,-794.2 517.78,-794.2"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="517.58,-796.83 525.08,-794.2 517.58,-791.58 517.58,-796.83"/>
</g>
<!-- auth&#45;&gt;googleauth -->
<g id="edge6" class="edge">
<title>auth&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M348.49,-704.29C385.03,-674.65 428.63,-644.14 473,-624.2 774.6,-488.68 1162.01,-441.26 1382.9,-424.75"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1382.99,-427.38 1390.27,-424.21 1382.6,-422.14 1382.99,-427.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="583.7,-582.7 583.7,-607.7 731.7,-607.7 731.7,-582.7 583.7,-582.7"/>
<text xml:space="preserve" text-anchor="start" x="583.7" y="-593.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">채널 확인과 토큰 갱신</text>
</g>
<!-- chapters&#45;&gt;youtubeshare -->
<g id="edge7" class="edge">
<title>chapters&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M757.71,-704.24C785.85,-672.85 821.65,-641.17 862,-624.2 900.1,-608.18 1565.73,-625.54 1606,-616.2 1648.22,-606.4 1651.81,-584.09 1694,-574.2 1750.69,-560.91 2162.5,-583.81 2218,-566.2 2256,-554.15 2293.35,-533.18 2326.18,-510.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2327.29,-513.1 2331.94,-506.66 2324.29,-508.79 2327.29,-513.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1694,-582.7 1694,-607.7 1867,-607.7 1867,-582.7 1694,-582.7"/>
<text xml:space="preserve" text-anchor="start" x="1694" y="-593.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">통합본으로 챕터 미리보기</text>
</g>
<!-- access&#45;&gt;googleauth -->
<g id="edge3" class="edge">
<title>access&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1184.48,-704.46C1212.12,-661.74 1248.93,-611.78 1290,-574.2 1318.18,-548.42 1351.22,-524.82 1384.3,-504.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1385.59,-506.44 1390.59,-500.27 1382.83,-501.97 1385.59,-506.44"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1290,-582.7 1290,-607.7 1421,-607.7 1421,-582.7 1290,-582.7"/>
<text xml:space="preserve" text-anchor="start" x="1290" y="-593.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">드라이브 접속 인증</text>
</g>
<!-- access_1&#45;&gt;googleauth -->
<g id="edge4" class="edge">
<title>access_1&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1497.25,-704.54C1478.8,-677.84 1461.62,-647.32 1452,-616.2 1441.17,-581.17 1452.29,-545.1 1470.8,-513.39"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1472.95,-514.92 1474.63,-507.15 1468.47,-512.18 1472.95,-514.92"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1452,-582.7 1452,-607.7 1583,-607.7 1583,-582.7 1452,-582.7"/>
<text xml:space="preserve" text-anchor="start" x="1452" y="-593.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">드라이브 접속 인증</text>
</g>
<!-- drive&#45;&gt;googledrive -->
<g id="edge8" class="edge">
<title>drive&#45;&gt;googledrive</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1903.15,-325.09C1885.63,-306.2 1868.36,-285.69 1854,-265 1837.85,-241.74 1823.31,-214.84 1811.08,-189.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1813.54,-188.31 1807.97,-182.64 1808.79,-190.55 1813.54,-188.31"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1854,-240 1854,-265 2018,-265 2018,-240 1854,-240"/>
<text xml:space="preserve" text-anchor="start" x="1854" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원용 읽기와 쓰기</text>
</g>
<!-- drive&#45;&gt;workdir -->
<g id="edge9" class="edge">
<title>drive&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2019.53,-325.09C2028.62,-296.65 2040.92,-265.87 2057,-240 2068.47,-221.54 2082.64,-203.63 2097.64,-187"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2099.39,-188.98 2102.54,-181.68 2095.53,-185.42 2099.39,-188.98"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2057,-240 2057,-265 2238,-265 2238,-240 2057,-240"/>
<text xml:space="preserve" text-anchor="start" x="2057" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">백업·복원 기록과 복원 파일</text>
</g>
<!-- youtubeshare&#45;&gt;workdir -->
<g id="edge11" class="edge">
<title>youtubeshare&#45;&gt;workdir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2374.3,-325.31C2343.99,-283.12 2307.66,-232.53 2276.52,-189.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2278.84,-187.91 2272.33,-183.35 2274.58,-190.97 2278.84,-187.91"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2328.96,-240 2328.96,-265 2470.96,-265 2470.96,-240 2328.96,-240"/>
<text xml:space="preserve" text-anchor="start" x="2328.96" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">upload/youtube.json</text>
</g>
<!-- youtubeshare&#45;&gt;youtube -->
<g id="edge10" class="edge">
<title>youtubeshare&#45;&gt;youtube</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2493.74,-325.31C2520.37,-282.94 2552.31,-232.11 2579.63,-188.65"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2581.83,-190.08 2583.6,-182.33 2577.38,-187.29 2581.83,-190.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2545.59,-240 2545.59,-265 2753.59,-265 2753.59,-240 2545.59,-240"/>
<text xml:space="preserve" text-anchor="start" x="2545.59" y="-251" font-family="Arial" font-size="14.00" fill="#c9c9c9">선택한 통합본 일부 공개 업로드</text>
</g>
<!-- operator&#45;&gt;googleauth -->
<g id="edge1" class="edge">
<title>operator&#45;&gt;googleauth</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1984.72,-704.3C1967.61,-657.52 1939.27,-603.85 1894,-574.2 1872.38,-560.04 1802.41,-574.67 1778,-566.2 1741.04,-553.38 1704.49,-532.63 1672.11,-510.6"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1665.98,-506.36 1674.07,-507.85 1667.34,-506.69 1672.43,-510.21 1672.15,-510.62 1671.86,-511.03 1666.77,-507.52 1670.23,-513.4 1665.98,-506.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1937.08,-574.2 1937.08,-616.2 2068.08,-616.2 2068.08,-574.2 1937.08,-574.2"/>
<text xml:space="preserve" text-anchor="start" x="1937.08" y="-602.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">필요한 계정과 채널</text>
<text xml:space="preserve" text-anchor="start" x="1937.08" y="-585.4" font-family="Arial" font-size="14.00" fill="#c9c9c9">을 골라 구글 승인</text>
</g>
<!-- joined&#45;&gt;youtubeshare -->
<g id="edge2" class="edge">
<title>joined&#45;&gt;youtubeshare</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2438,-703.33C2438,-646.7 2438,-573.52 2438,-515.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2440.63,-515.38 2438,-507.88 2435.38,-515.38 2440.63,-515.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2438,-582.7 2438,-607.7 2591,-607.7 2591,-582.7 2438,-582.7"/>
<text xml:space="preserve" text-anchor="start" x="2438" y="-593.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">MP4·편 시작 시각 제공</text>
</g>
</g>
</svg>
`;case`scanFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4047pt" height="1148pt"
 viewBox="0.00 0.00 4047.00 1148.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1133.05)">
<!-- operator -->
<g id="node1" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-793 0,-793 0,-613 320.04,-613 320.04,-793"/>
<text xml:space="preserve" text-anchor="start" x="135.02" y="-715" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="37.08" y="-692" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="57.92" y="-674" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- legacyintake -->
<g id="node2" class="node">
<title>legacyintake</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1014.46,-793 684.41,-793 684.41,-613 1014.46,-613 1014.46,-793"/>
<text xml:space="preserve" text-anchor="start" x="774.42" y="-724.8" font-family="Arial" font-size="20.00" fill="#f8fafc">옛 풀스캔 원본 입수</text>
<text xml:space="preserve" text-anchor="start" x="736.35" y="-703.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.intake_url · vod_preflight · source</text>
<text xml:space="preserve" text-anchor="start" x="728.16" y="-682.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">공개 VOD인지, 길이·SHA가 맞는지 확인</text>
<text xml:space="preserve" text-anchor="start" x="767.73" y="-664.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">하고 edition.json 으로 등록</text>
</g>
<!-- report -->
<g id="node3" class="node">
<title>report</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1014.46,-491 684.41,-491 684.41,-311 1014.46,-311 1014.46,-491"/>
<text xml:space="preserve" text-anchor="start" x="771.64" y="-422.8" font-family="Arial" font-size="20.00" fill="#f8fafc">타임라인·원장·감사</text>
<text xml:space="preserve" text-anchor="start" x="719.01" y="-401.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.full_match_report · game_flow_review ·</text>
<text xml:space="preserve" text-anchor="start" x="734.82" y="-380.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인</text>
<text xml:space="preserve" text-anchor="start" x="757.75" y="-362.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과 ★ 사유 점검, 원장·누락 감사</text>
</g>
<!-- legacyfiles -->
<g id="node4" class="node">
<title>legacyfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1798.24,-615.64C1798.24,-624.67 1726.52,-632 1638.22,-632 1549.93,-632 1478.2,-624.67 1478.2,-615.64 1478.2,-615.64 1478.2,-468.36 1478.2,-468.36 1478.2,-459.33 1549.93,-452 1638.22,-452 1726.52,-452 1798.24,-459.33 1798.24,-468.36 1798.24,-468.36 1798.24,-615.64 1798.24,-615.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1798.24,-615.64C1798.24,-606.61 1726.52,-599.27 1638.22,-599.27 1549.93,-599.27 1478.2,-606.61 1478.2,-615.64"/>
<text xml:space="preserve" text-anchor="start" x="1571.55" y="-563.8" font-family="Arial" font-size="20.00" fill="#f8fafc">옛 수동 인계 자료</text>
<text xml:space="preserve" text-anchor="start" x="1513.22" y="-542.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">edition.json · complete.json · merge.json ·</text>
<text xml:space="preserve" text-anchor="start" x="1515.28" y="-521.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,</text>
<text xml:space="preserve" text-anchor="start" x="1613.22" y="-503.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">타임라인</text>
</g>
<!-- scan -->
<g id="node5" class="node">
<title>scan</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2585.85,-957 2255.8,-957 2255.8,-777 2585.85,-777 2585.85,-957"/>
<text xml:space="preserve" text-anchor="start" x="2334.7" y="-888.8" font-family="Arial" font-size="20.00" fill="#f8fafc">전편 훑기·독립 재탐색</text>
<text xml:space="preserve" text-anchor="start" x="2303.39" y="-867.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.full_visual_run · independent_recall</text>
<text xml:space="preserve" text-anchor="start" x="2304.12" y="-846.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">120초 창 색인, 1시간 안팎 구간 배정, 봉</text>
<text xml:space="preserve" text-anchor="start" x="2397.91" y="-828.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">인, 병합</text>
</g>
<!-- editor -->
<g id="node6" class="node">
<title>editor</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="3373.31,-625 3053.27,-625 3053.27,-445 3373.31,-445 3373.31,-625"/>
<text xml:space="preserve" text-anchor="start" x="3138.28" y="-547" font-family="Arial" font-size="20.00" fill="#f0f9ff">로컬 검토자·청취자</text>
<text xml:space="preserve" text-anchor="start" x="3092.44" y="-524" font-family="Arial" font-size="15.00" fill="#b6ecf7">원본을 판독하고 편집점·컷 경계를 정하며,</text>
<text xml:space="preserve" text-anchor="start" x="3138.28" y="-506" font-family="Arial" font-size="15.00" fill="#b6ecf7">검토용 영상과 통합본을 봄</text>
</g>
<!-- policy -->
<g id="node7" class="node">
<title>policy</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="3378.32,-1118 3048.27,-1118 3048.27,-938 3378.32,-938 3378.32,-1118"/>
<text xml:space="preserve" text-anchor="start" x="3154.95" y="-1049.8" font-family="Arial" font-size="20.00" fill="#f8fafc">모델 선택·호출</text>
<text xml:space="preserve" text-anchor="start" x="3117.91" y="-1028.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.model_policy · provider_run</text>
<text xml:space="preserve" text-anchor="start" x="3098.69" y="-1007.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호</text>
<text xml:space="preserve" text-anchor="start" x="3128.27" y="-989.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">출해 영수증을 stdout 으로 냄</text>
</g>
<!-- claude -->
<g id="node8" class="node">
<title>claude</title>
<polygon fill="#a35829" stroke="#7e451d" stroke-width="0" points="4016.74,-1118 3686.69,-1118 3686.69,-938 4016.74,-938 4016.74,-1118"/>
<text xml:space="preserve" text-anchor="start" x="3793.92" y="-1058.8" font-family="Arial" font-size="20.00" fill="#ffe0c2">Claude (기본)</text>
<text xml:space="preserve" text-anchor="start" x="3777.3" y="-1037.8" font-family="Arial" font-size="13.00" fill="#f9b27c">hermes chat &#45;&#45;oneshot &#45;m</text>
<text xml:space="preserve" text-anchor="start" x="3733.56" y="-1016.2" font-family="Arial" font-size="15.00" fill="#f9b27c">역할별로 모델이 정해짐: simple=Haiku,</text>
<text xml:space="preserve" text-anchor="start" x="3714.55" y="-998.2" font-family="Arial" font-size="15.00" fill="#f9b27c">visual·standard=Sonnet, complex=Opus.</text>
<text xml:space="preserve" text-anchor="start" x="3797.54" y="-980.2" font-family="Arial" font-size="15.00" fill="#f9b27c">오디오 입력은 없음</text>
</g>
<!-- operator&#45;&gt;legacyintake -->
<g id="edge1" class="edge">
<title>operator&#45;&gt;legacyintake</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M320.02,-703C425.96,-703 565.19,-703 674.14,-703"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="674.06,-705.63 681.56,-703 674.06,-700.38 674.06,-705.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-706 383.04,-738.8 407.04,-738.8 407.04,-706 383.04,-706"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-719.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-706 410.04,-738.8 621.41,-738.8 621.41,-706 410.04,-706"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-716.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">공개 VOD 주소 또는 받은 파일을 넘김</text>
</g>
<!-- operator&#45;&gt;scan -->
<g id="edge3" class="edge">
<title>operator&#45;&gt;scan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M319.76,-757.93C422.41,-790.71 559.67,-829.45 684.41,-848 1206.61,-925.64 1343.44,-886.11 1871.27,-897 2015.47,-899.98 2051.88,-906.59 2195.8,-897 2212.24,-895.9 2229.31,-894.36 2246.36,-892.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2253.4,-891.78 2246.32,-895.95 2252.15,-892.42 2246,-893.09 2245.95,-892.59 2245.89,-892.1 2252.04,-891.42 2245.58,-889.24 2253.4,-891.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1077.46,-900.67 1077.46,-933.47 1101.46,-933.47 1101.46,-900.67 1077.46,-900.67"/>
<text xml:space="preserve" text-anchor="start" x="1085.57" y="-913.87" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1104.46,-900.67 1104.46,-933.47 1402.18,-933.47 1402.18,-900.67 1104.46,-900.67"/>
<text xml:space="preserve" text-anchor="start" x="1107.46" y="-911.47" font-family="Arial" font-size="14.00" fill="#c9c9c9">전편 훑기 실행. 내려받은 파일을 넘기는 연결은 사람 손</text>
</g>
<!-- operator&#45;&gt;editor -->
<g id="edge14" class="edge">
<title>operator&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M201.94,-604.2C289.47,-410.59 514.47,0 848.44,0 848.44,0 848.44,0 2421.83,0 2735.64,0 3017.73,-292.76 3143.31,-445.15"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="198.88,-611.03 198.87,-602.8 198.96,-609.62 201.49,-603.98 201.95,-604.19 202.4,-604.39 199.87,-610.03 205.03,-605.57 198.88,-611.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1468.18,-3 1468.18,-35.8 1499.76,-35.8 1499.76,-3 1468.18,-3"/>
<text xml:space="preserve" text-anchor="start" x="1476.18" y="-16.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">13</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1502.76,-3 1502.76,-35.8 1808.27,-35.8 1808.27,-3 1502.76,-3"/>
<text xml:space="preserve" text-anchor="start" x="1505.76" y="-13.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">후보 목록은 산출물 4개를 사람이 대조. 합치는 코드 없음</text>
</g>
<!-- legacyintake&#45;&gt;legacyfiles -->
<g id="edge2" class="edge">
<title>legacyintake&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.42,-669.45C1147.1,-642.29 1333.32,-604.19 1467.52,-576.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1467.7,-579.37 1474.53,-575.29 1466.65,-574.22 1467.7,-579.37"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1147.07,-658.43 1147.07,-691.23 1171.07,-691.23 1171.07,-658.43 1147.07,-658.43"/>
<text xml:space="preserve" text-anchor="start" x="1155.17" y="-671.63" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1174.07,-658.43 1174.07,-691.23 1332.58,-691.23 1332.58,-658.43 1174.07,-658.43"/>
<text xml:space="preserve" text-anchor="start" x="1177.07" y="-669.23" font-family="Arial" font-size="14.00" fill="#c9c9c9">당시 입수 기록 edition.json</text>
</g>
<!-- report&#45;&gt;legacyfiles -->
<g id="edge12" class="edge">
<title>report&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.42,-430.39C1147.1,-454.17 1333.32,-487.54 1467.52,-511.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1466.67,-514.1 1474.51,-512.84 1467.59,-508.93 1466.67,-514.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1090.77,-503.34 1090.77,-542.94 1122.34,-542.94 1122.34,-503.34 1090.77,-503.34"/>
<text xml:space="preserve" text-anchor="start" x="1098.77" y="-519.94" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1125.34,-503.34 1125.34,-542.94 1388.88,-542.94 1388.88,-503.34 1125.34,-503.34"/>
<text xml:space="preserve" text-anchor="start" x="1128.34" y="-525.94" font-family="Arial" font-size="14.00" fill="#c9c9c9">타임라인 조립 timeline.md/json, status.json.</text>
<text xml:space="preserve" text-anchor="start" x="1210.43" y="-509.14" font-family="Arial" font-size="14.00" fill="#c9c9c9">판독 대기 시 초안</text>
</g>
<!-- report&#45;&gt;legacyfiles -->
<g id="edge13" class="edge">
<title>report&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1014.28,-364.77C1126.87,-346.87 1278.33,-336.74 1405.18,-377.2 1450.15,-391.54 1493.87,-418.13 1531.01,-445.82"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1529.34,-447.86 1536.91,-450.29 1532.51,-443.67 1529.34,-447.86"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1151.47,-380.2 1151.47,-413 1183.04,-413 1183.04,-380.2 1151.47,-380.2"/>
<text xml:space="preserve" text-anchor="start" x="1159.47" y="-393.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1186.04,-380.2 1186.04,-413 1328.18,-413 1328.18,-380.2 1186.04,-380.2"/>
<text xml:space="preserve" text-anchor="start" x="1189.04" y="-391" font-family="Arial" font-size="14.00" fill="#c9c9c9">경기 원장·누락 감사 판정</text>
</g>
<!-- legacyfiles&#45;&gt;scan -->
<g id="edge4" class="edge">
<title>legacyfiles&#45;&gt;scan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1724.52,-640.09C1765.06,-680.88 1816.58,-725.12 1871.27,-753 1937.4,-786.71 2119.66,-820.75 2256.07,-842.74"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1726.59,-638.46 1719.46,-634.95 1722.85,-642.14 1726.59,-638.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1901.1,-834.2 1901.1,-867 1925.1,-867 1925.1,-834.2 1901.1,-834.2"/>
<text xml:space="preserve" text-anchor="start" x="1909.21" y="-847.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1928.1,-834.2 1928.1,-867 2165.96,-867 2165.96,-834.2 1928.1,-834.2"/>
<text xml:space="preserve" text-anchor="start" x="1931.1" y="-845" font-family="Arial" font-size="14.00" fill="#c9c9c9">전편 시각 색인 complete.json (120초 창)</text>
</g>
<!-- legacyfiles&#45;&gt;scan -->
<g id="edge9" class="edge">
<title>legacyfiles&#45;&gt;scan</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1808.77,-580.12C1959.37,-614.65 2160.93,-662.73 2195.8,-680.4 2244.68,-705.17 2292.27,-742.36 2330.94,-777.03"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1809.77,-577.66 1801.88,-578.55 1808.6,-582.78 1809.77,-577.66"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1874.27,-683.4 1874.27,-723 1898.27,-723 1898.27,-683.4 1874.27,-683.4"/>
<text xml:space="preserve" text-anchor="start" x="1882.37" y="-700" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1901.27,-683.4 1901.27,-723 2192.8,-723 2192.8,-683.4 1901.27,-683.4"/>
<text xml:space="preserve" text-anchor="start" x="1904.27" y="-706" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간 봉인 shard&#45;i.json 과 병합 merge.json. 일부만</text>
<text xml:space="preserve" text-anchor="start" x="1977.02" y="-689.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">끝나면 잠정(preliminary)</text>
</g>
<!-- legacyfiles&#45;&gt;editor -->
<g id="edge10" class="edge">
<title>legacyfiles&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1808.93,-541.24C2115.01,-539.88 2755.3,-537.03 3053.35,-535.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1801.52,-541.28 1809,-537.87 1802.83,-540.77 1809.02,-540.74 1809.02,-541.24 1809.02,-541.74 1802.83,-541.77 1809.03,-544.62 1801.52,-541.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2324.95,-542.2 2324.95,-575 2348.95,-575 2348.95,-542.2 2324.95,-542.2"/>
<text xml:space="preserve" text-anchor="start" x="2333.06" y="-555.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2351.95,-542.2 2351.95,-575 2516.7,-575 2516.7,-542.2 2351.95,-542.2"/>
<text xml:space="preserve" text-anchor="start" x="2354.95" y="-553" font-family="Arial" font-size="14.00" fill="#c9c9c9">사건 판정 adjudication.json</text>
</g>
<!-- legacyfiles&#45;&gt;editor -->
<g id="edge11" class="edge">
<title>legacyfiles&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1808.62,-520.46C1829.71,-517.89 1850.98,-515.34 1871.27,-513 2041.99,-493.28 2084.18,-481.28 2255.8,-472.2 2581.3,-454.98 2664.06,-475.37 2988.27,-509 3009.4,-511.19 3031.63,-513.62 3053.55,-516.09"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1801.37,-521.35 1808.41,-517.08 1802.61,-520.69 1808.75,-519.94 1808.82,-520.43 1808.88,-520.93 1802.73,-521.68 1809.22,-523.78 1801.37,-521.35"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2270.22,-475.2 2270.22,-508 2301.8,-508 2301.8,-475.2 2270.22,-475.2"/>
<text xml:space="preserve" text-anchor="start" x="2278.22" y="-488.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2304.8,-475.2 2304.8,-508 2571.43,-508 2571.43,-475.2 2304.8,-475.2"/>
<text xml:space="preserve" text-anchor="start" x="2307.8" y="-486" font-family="Arial" font-size="14.00" fill="#c9c9c9">경기·승패·저챗 구간 나누기 review&#45;input.json</text>
</g>
<!-- scan&#45;&gt;editor -->
<g id="edge5" class="edge">
<title>scan&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2585.68,-844.54C2727.29,-823.24 2919.67,-789.17 2988.27,-753 3044.09,-723.57 3095.41,-675.91 3134.81,-632.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3136.69,-634.48 3139.76,-627.15 3132.79,-630.97 3136.69,-634.48"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2648.85,-837.94 2648.85,-877.54 2672.85,-877.54 2672.85,-837.94 2648.85,-837.94"/>
<text xml:space="preserve" text-anchor="start" x="2656.96" y="-854.54" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2675.85,-837.94 2675.85,-877.54 2985.27,-877.54 2985.27,-837.94 2675.85,-837.94"/>
<text xml:space="preserve" text-anchor="start" x="2678.85" y="-860.54" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간별 판독 과제 assignment&#45;i.json. 니루·새지 폴더는</text>
<text xml:space="preserve" text-anchor="start" x="2799.44" y="-843.74" font-family="Arial" font-size="14.00" fill="#c9c9c9">사람만 판독</text>
</g>
<!-- scan&#45;&gt;editor -->
<g id="edge8" class="edge">
<title>scan&#45;&gt;editor</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2518.63,-770.28C2555.81,-737.68 2600.31,-703.7 2645.85,-680.4 2648.2,-679.2 2886.75,-618.15 3053.49,-575.54"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2516.95,-768.27 2513.08,-775.21 2520.43,-772.2 2516.95,-768.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2651.58,-683.4 2651.58,-723 2675.58,-723 2675.58,-683.4 2651.58,-683.4"/>
<text xml:space="preserve" text-anchor="start" x="2659.69" y="-700" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2678.58,-683.4 2678.58,-723 2982.54,-723 2982.54,-683.4 2678.58,-683.4"/>
<text xml:space="preserve" text-anchor="start" x="2681.58" y="-706" font-family="Arial" font-size="14.00" fill="#c9c9c9">구간 반환 local&#45;return&#45;i.json. 규칙을 어기면 그 구간은</text>
<text xml:space="preserve" text-anchor="start" x="2779.22" y="-689.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">봉인 안 됨(HOLD)</text>
</g>
<!-- scan&#45;&gt;policy -->
<g id="edge6" class="edge">
<title>scan&#45;&gt;policy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2585.74,-901.55C2605.98,-905.77 2626.39,-910 2645.85,-914 2777.36,-941.03 2926.18,-970.95 3038.27,-993.36"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3037.48,-995.88 3045.35,-994.77 3038.51,-990.73 3037.48,-995.88"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2711.1,-985.19 2711.1,-1017.99 2735.1,-1017.99 2735.1,-985.19 2711.1,-985.19"/>
<text xml:space="preserve" text-anchor="start" x="2719.21" y="-998.39" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2738.1,-985.19 2738.1,-1017.99 2923.02,-1017.99 2923.02,-985.19 2738.1,-985.19"/>
<text xml:space="preserve" text-anchor="start" x="2741.1" y="-995.99" font-family="Arial" font-size="14.00" fill="#c9c9c9">승인된 폴더에서만 모델 판독 요청</text>
</g>
<!-- policy&#45;&gt;claude -->
<g id="edge7" class="edge">
<title>policy&#45;&gt;claude</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3378.19,-1028C3469.6,-1028 3583.42,-1028 3676.45,-1028"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3676.3,-1030.63 3683.8,-1028 3676.3,-1025.38 3676.3,-1030.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3441.32,-1031 3441.32,-1063.8 3465.32,-1063.8 3465.32,-1031 3441.32,-1031"/>
<text xml:space="preserve" text-anchor="start" x="3449.43" y="-1044.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3468.32,-1031 3468.32,-1063.8 3623.69,-1063.8 3623.69,-1031 3468.32,-1031"/>
<text xml:space="preserve" text-anchor="start" x="3471.32" y="-1041.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">complex 역할로 한 번 호출</text>
</g>
</g>
</svg>
`;case`selectFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3401pt" height="1527pt"
 viewBox="0.00 0.00 3401.00 1527.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1512.2)">
<!-- editor -->
<g id="node1" class="node">
<title>editor</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="325.04,-1111 5,-1111 5,-931 325.04,-931 325.04,-1111"/>
<text xml:space="preserve" text-anchor="start" x="90.01" y="-1033" font-family="Arial" font-size="20.00" fill="#f0f9ff">로컬 검토자·청취자</text>
<text xml:space="preserve" text-anchor="start" x="44.17" y="-1010" font-family="Arial" font-size="15.00" fill="#b6ecf7">원본을 판독하고 편집점·컷 경계를 정하며,</text>
<text xml:space="preserve" text-anchor="start" x="90.01" y="-992" font-family="Arial" font-size="15.00" fill="#b6ecf7">검토용 영상과 통합본을 봄</text>
</g>
<!-- report -->
<g id="node2" class="node">
<title>report</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="330.05,-1419 0,-1419 0,-1239 330.05,-1239 330.05,-1419"/>
<text xml:space="preserve" text-anchor="start" x="87.23" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">타임라인·원장·감사</text>
<text xml:space="preserve" text-anchor="start" x="34.6" y="-1329.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.full_match_report · game_flow_review ·</text>
<text xml:space="preserve" text-anchor="start" x="50.4" y="-1308.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">원본 00:00부터 끝까지 한국어 타임라인</text>
<text xml:space="preserve" text-anchor="start" x="73.34" y="-1290.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">과 ★ 사유 점검, 원장·누락 감사</text>
</g>
<!-- legacyfiles -->
<g id="node3" class="node">
<title>legacyfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1200.51,-1479.64C1200.51,-1488.67 1128.78,-1496 1040.49,-1496 952.19,-1496 880.47,-1488.67 880.47,-1479.64 880.47,-1479.64 880.47,-1332.36 880.47,-1332.36 880.47,-1323.33 952.19,-1316 1040.49,-1316 1128.78,-1316 1200.51,-1323.33 1200.51,-1332.36 1200.51,-1332.36 1200.51,-1479.64 1200.51,-1479.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1200.51,-1479.64C1200.51,-1470.61 1128.78,-1463.27 1040.49,-1463.27 952.19,-1463.27 880.47,-1470.61 880.47,-1479.64"/>
<text xml:space="preserve" text-anchor="start" x="973.81" y="-1427.8" font-family="Arial" font-size="20.00" fill="#f8fafc">옛 수동 인계 자료</text>
<text xml:space="preserve" text-anchor="start" x="915.48" y="-1406.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">edition.json · complete.json · merge.json ·</text>
<text xml:space="preserve" text-anchor="start" x="917.54" y="-1385.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">입수 등록, 전편 색인, 구간 결과, 사건 판정,</text>
<text xml:space="preserve" text-anchor="start" x="1015.48" y="-1367.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">타임라인</text>
</g>
<!-- gate -->
<g id="node4" class="node">
<title>gate</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="330.05,-334 0,-334 0,-154 330.05,-154 330.05,-334"/>
<text xml:space="preserve" text-anchor="start" x="98.34" y="-265.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집안 검사·잠금</text>
<text xml:space="preserve" text-anchor="start" x="57.36" y="-244.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.creator_packet · semantic_cut ·</text>
<text xml:space="preserve" text-anchor="start" x="42.08" y="-223.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">형식·길이·층·인벤토리 대조, 경계 재확인,</text>
<text xml:space="preserve" text-anchor="start" x="48.72" y="-205.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">admission_sha256 발급(PLAN 잠금)</text>
</g>
<!-- indep -->
<g id="node5" class="node">
<title>indep</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="325.04,-649 5,-649 5,-469 325.04,-469 325.04,-649"/>
<text xml:space="preserve" text-anchor="start" x="98.34" y="-571" font-family="Arial" font-size="20.00" fill="#f0f9ff">독립 작성·검수자</text>
<text xml:space="preserve" text-anchor="start" x="44.17" y="-548" font-family="Arial" font-size="15.00" fill="#b6ecf7">제작자와 다른 사람. 원본 인벤토리를 쓰고,</text>
<text xml:space="preserve" text-anchor="start" x="45.42" y="-530" font-family="Arial" font-size="15.00" fill="#b6ecf7">완성 MP4를 정상속도로 보고 영수증을 씀</text>
</g>
<!-- jobfiles -->
<g id="node6" class="node">
<title>jobfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1200.51,-786.64C1200.51,-795.67 1128.78,-803 1040.49,-803 952.19,-803 880.47,-795.67 880.47,-786.64 880.47,-786.64 880.47,-639.36 880.47,-639.36 880.47,-630.33 952.19,-623 1040.49,-623 1128.78,-623 1200.51,-630.33 1200.51,-639.36 1200.51,-639.36 1200.51,-786.64 1200.51,-786.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1200.51,-786.64C1200.51,-777.61 1128.78,-770.27 1040.49,-770.27 952.19,-770.27 880.47,-777.61 880.47,-786.64"/>
<text xml:space="preserve" text-anchor="start" x="1004.37" y="-734.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집 입력</text>
<text xml:space="preserve" text-anchor="start" x="917.31" y="-713.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</text>
<text xml:space="preserve" text-anchor="start" x="917.54" y="-692.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성</text>
<text xml:space="preserve" text-anchor="start" x="986.31" y="-674.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">모델이 만든 편집안</text>
</g>
<!-- author -->
<g id="node7" class="node">
<title>author</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1957.54,-803 1627.49,-803 1627.49,-623 1957.54,-623 1957.54,-803"/>
<text xml:space="preserve" text-anchor="start" x="1725.84" y="-734.8" font-family="Arial" font-size="20.00" fill="#f8fafc">후보 → 경계 확정</text>
<text xml:space="preserve" text-anchor="start" x="1679.44" y="-713.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.source_author · story_assembly ·</text>
<text xml:space="preserve" text-anchor="start" x="1682.08" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">청취 기록이 확인된 후보에만 컷 경계를</text>
<text xml:space="preserve" text-anchor="start" x="1734.17" y="-674.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">줌. 이음새 결정 대조</text>
</g>
<!-- policy -->
<g id="node8" class="node">
<title>policy</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2640.31,-803 2310.26,-803 2310.26,-623 2640.31,-623 2640.31,-803"/>
<text xml:space="preserve" text-anchor="start" x="2416.94" y="-734.8" font-family="Arial" font-size="20.00" fill="#f8fafc">모델 선택·호출</text>
<text xml:space="preserve" text-anchor="start" x="2379.9" y="-713.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.model_policy · provider_run</text>
<text xml:space="preserve" text-anchor="start" x="2360.68" y="-692.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">작업 성격에 맞는 모델을 고르고 한 번 호</text>
<text xml:space="preserve" text-anchor="start" x="2390.26" y="-674.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">출해 영수증을 stdout 으로 냄</text>
</g>
<!-- agy -->
<g id="node9" class="node">
<title>agy</title>
<polygon fill="#6366f1" stroke="#4f46e5" stroke-width="0" points="3371.3,-803 3041.25,-803 3041.25,-623 3371.3,-623 3371.3,-803"/>
<text xml:space="preserve" text-anchor="start" x="3144.6" y="-743.8" font-family="Arial" font-size="20.00" fill="#eef2ff">agy (청음 전용)</text>
<text xml:space="preserve" text-anchor="start" x="3162.73" y="-722.8" font-family="Arial" font-size="13.00" fill="#c7d2fe">~/.local/bin/agy</text>
<text xml:space="preserve" text-anchor="start" x="3094.58" y="-701.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">소리를 들어야 하는 일만 맡음(listen 역</text>
<text xml:space="preserve" text-anchor="start" x="3084.58" y="-683.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">할). 12초 이내 WAV 조각. 작업본·비공개</text>
<text xml:space="preserve" text-anchor="start" x="3097.92" y="-665.2" font-family="Arial" font-size="15.00" fill="#c7d2fe">등급에서만 사람 청음을 임시로 대신함</text>
</g>
<!-- render -->
<g id="node10" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1205.51,-180 875.46,-180 875.46,0 1205.51,0 1205.51,-180"/>
<text xml:space="preserve" text-anchor="start" x="1004.37" y="-120.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="927.76" y="-99.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="918.8" y="-78.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="947.54" y="-60.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="1002.13" y="-42.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- editor&#45;&gt;legacyfiles -->
<g id="edge1" class="edge">
<title>editor&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M271.57,-1110.88C293.13,-1133.08 314.07,-1158.01 330.05,-1184 375.31,-1257.64 321.61,-1316.21 390.05,-1369 525.07,-1473.16 726.76,-1467.31 869.49,-1445"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="869.69,-1447.62 876.68,-1443.84 868.86,-1442.44 869.69,-1447.62"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="470.74,-1461.35 470.74,-1494.15 494.74,-1494.15 494.74,-1461.35 470.74,-1461.35"/>
<text xml:space="preserve" text-anchor="start" x="478.84" y="-1474.55" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="497.74,-1461.35 497.74,-1494.15 734.77,-1494.15 734.77,-1461.35 497.74,-1461.35"/>
<text xml:space="preserve" text-anchor="start" x="500.74" y="-1472.15" font-family="Arial" font-size="14.00" fill="#c9c9c9">★ 편집점 표시와 선정 사유(기대/변화/단서)</text>
</g>
<!-- editor&#45;&gt;jobfiles -->
<g id="edge3" class="edge">
<title>editor&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M324.83,-1075.88C463.05,-1113.56 664.36,-1143.43 815.46,-1061 911.22,-1008.76 972.19,-896.1 1005.95,-813.05"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1008.73,-806.1 1009.08,-814.32 1008.71,-807.51 1006.41,-813.25 1005.94,-813.07 1005.48,-812.88 1007.78,-807.14 1002.81,-811.82 1008.73,-806.1"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="439.22,-1116.66 439.22,-1149.46 463.22,-1149.46 463.22,-1116.66 439.22,-1116.66"/>
<text xml:space="preserve" text-anchor="start" x="447.33" y="-1129.86" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="466.22,-1116.66 466.22,-1149.46 766.29,-1149.46 766.29,-1116.66 466.22,-1116.66"/>
<text xml:space="preserve" text-anchor="start" x="469.22" y="-1127.46" font-family="Arial" font-size="14.00" fill="#c9c9c9">★ 를 후보 JOB.json 으로 손으로 옮김. 변환 코드 없음</text>
</g>
<!-- editor&#45;&gt;jobfiles -->
<g id="edge4" class="edge">
<title>editor&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M324.89,-1002.98C488.37,-982.7 730.75,-947.27 815.46,-907 864.78,-883.56 911.72,-846.2 949.76,-810.5"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="955,-805.54 951.88,-813.15 954.39,-806.8 949.9,-811.06 949.56,-810.7 949.21,-810.34 953.7,-806.08 947.23,-808.25 955,-805.54"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="427.55,-995.39 427.55,-1028.19 451.55,-1028.19 451.55,-995.39 427.55,-995.39"/>
<text xml:space="preserve" text-anchor="start" x="435.66" y="-1008.59" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="454.55,-995.39 454.55,-1028.19 777.96,-1028.19 777.96,-995.39 454.55,-995.39"/>
<text xml:space="preserve" text-anchor="start" x="457.55" y="-1006.19" font-family="Arial" font-size="14.00" fill="#c9c9c9">정상속도 청취 기록(listening). 청취 발췌·인계는 수동 절차</text>
</g>
<!-- editor&#45;&gt;jobfiles -->
<g id="edge8" class="edge">
<title>editor&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M257.27,-931.13C295.48,-898.17 342.12,-863.51 390.05,-841.2 411.94,-831.01 685.03,-778.94 870.04,-744.37"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="877.21,-743.03 870.46,-747.73 876.01,-743.77 869.93,-744.9 869.84,-744.41 869.74,-743.92 875.83,-742.78 869.22,-741.09 877.21,-743.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="482.77,-844.2 482.77,-877 506.77,-877 506.77,-844.2 482.77,-844.2"/>
<text xml:space="preserve" text-anchor="start" x="490.88" y="-857.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="509.77,-844.2 509.77,-877 722.74,-877 722.74,-844.2 509.77,-844.2"/>
<text xml:space="preserve" text-anchor="start" x="512.77" y="-855" font-family="Arial" font-size="14.00" fill="#c9c9c9">이웃 컷 이음새 청취 결정 audio_joins</text>
</g>
<!-- editor&#45;&gt;jobfiles -->
<g id="edge11" class="edge">
<title>editor&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M220.57,-931.31C256.18,-869.36 301.24,-784.02 330.05,-704 372.66,-585.64 292.12,-506.36 390.05,-427.4 537.23,-308.72 645.44,-344.68 815.46,-427.4 894.66,-465.94 954.16,-547.53 991.86,-613.67"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="995.38,-619.95 988.77,-615.06 994.31,-619.05 991.28,-613.65 991.71,-613.41 992.15,-613.16 995.18,-618.56 994.65,-611.76 995.38,-619.95"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="428.03,-430.4 428.03,-470 459.6,-470 459.6,-430.4 428.03,-430.4"/>
<text xml:space="preserve" text-anchor="start" x="436.03" y="-447" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">10</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="462.6,-430.4 462.6,-470 777.48,-470 777.48,-430.4 462.6,-430.4"/>
<text xml:space="preserve" text-anchor="start" x="465.6" y="-453" font-family="Arial" font-size="14.00" fill="#c9c9c9">PLAN.json 작성(사람 또는 standard 모델). 작성 코드는</text>
<text xml:space="preserve" text-anchor="start" x="608.37" y="-436.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">없음</text>
</g>
<!-- report&#45;&gt;legacyfiles -->
<g id="edge2" class="edge">
<title>report&#45;&gt;legacyfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M330.04,-1302C462.49,-1285.31 652.91,-1272.95 815.46,-1307.2 833.61,-1311.03 852.09,-1316.42 870.25,-1322.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="868.91,-1325.04 876.86,-1325.1 870.68,-1320.1 868.91,-1325.04"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="466.85,-1310.2 466.85,-1343 490.85,-1343 490.85,-1310.2 466.85,-1310.2"/>
<text xml:space="preserve" text-anchor="start" x="474.95" y="-1323.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="493.85,-1310.2 493.85,-1343 738.66,-1343 738.66,-1310.2 493.85,-1310.2"/>
<text xml:space="preserve" text-anchor="start" x="496.85" y="-1321" font-family="Arial" font-size="14.00" fill="#c9c9c9">★ 사유 점검. 설명이 비면 HOLD(판독 대기)</text>
</g>
<!-- gate&#45;&gt;jobfiles -->
<g id="edge9" class="edge">
<title>gate&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M267.21,-333.78C290.25,-358.04 312.95,-385.52 330.05,-414 374.53,-488.11 324.81,-542.3 390.05,-599 425.96,-630.21 689.19,-668.97 869.3,-692.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="868.92,-694.9 876.69,-693.26 869.59,-689.7 868.92,-694.9"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="512.35,-687.31 512.35,-720.11 536.35,-720.11 536.35,-687.31 512.35,-687.31"/>
<text xml:space="preserve" text-anchor="start" x="520.45" y="-700.51" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">8</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="539.35,-687.31 539.35,-720.11 693.16,-720.11 693.16,-687.31 539.35,-687.31"/>
<text xml:space="preserve" text-anchor="start" x="542.35" y="-698.11" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업 지시서 brief 지문 발급</text>
</g>
<!-- gate&#45;&gt;jobfiles -->
<g id="edge12" class="edge">
<title>gate&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M329.87,-212.48C470.15,-194.68 671.67,-191.84 815.46,-285.2 929.45,-359.21 988.9,-511.02 1017.18,-612.43"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1014.6,-612.93 1019.11,-619.47 1019.66,-611.54 1014.6,-612.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="393.05,-288.2 393.05,-321 424.62,-321 424.62,-288.2 393.05,-288.2"/>
<text xml:space="preserve" text-anchor="start" x="401.05" y="-301.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">11</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="427.62,-288.2 427.62,-321 812.46,-321 812.46,-288.2 427.62,-288.2"/>
<text xml:space="preserve" text-anchor="start" x="430.62" y="-299" font-family="Arial" font-size="14.00" fill="#c9c9c9">형식·길이·경계·핀 검사. 하나라도 어긋나면 HOLD(렌더로 못 넘어감)</text>
</g>
<!-- gate&#45;&gt;render -->
<g id="edge13" class="edge">
<title>gate&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M252.41,-154.08C290.94,-120.28 339.11,-85.8 390.05,-68.2 544.24,-14.92 731.46,-28.79 865.19,-50.95"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="864.71,-53.53 872.55,-52.19 865.59,-48.35 864.71,-53.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="451.36,-71.2 451.36,-104 482.93,-104 482.93,-71.2 451.36,-71.2"/>
<text xml:space="preserve" text-anchor="start" x="459.36" y="-84.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">12</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="485.93,-71.2 485.93,-104 754.15,-104 754.15,-71.2 485.93,-71.2"/>
<text xml:space="preserve" text-anchor="start" x="488.93" y="-82" font-family="Arial" font-size="14.00" fill="#c9c9c9">통과하면 admission_sha256 으로 PLAN 잠금</text>
</g>
<!-- indep&#45;&gt;jobfiles -->
<g id="edge10" class="edge">
<title>indep&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M324.91,-522.58C459.39,-498.98 655.25,-481.84 815.46,-537.2 862.58,-553.48 907.33,-584.21 944.27,-615.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="942.34,-617.28 949.74,-620.18 945.77,-613.3 942.34,-617.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="478.12,-540.2 478.12,-573 502.12,-573 502.12,-540.2 478.12,-540.2"/>
<text xml:space="preserve" text-anchor="start" x="486.23" y="-553.4" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">9</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="505.12,-540.2 505.12,-573 727.39,-573 727.39,-540.2 505.12,-540.2"/>
<text xml:space="preserve" text-anchor="start" x="508.12" y="-551" font-family="Arial" font-size="14.00" fill="#c9c9c9">독립 원본 인벤토리 INVENTORY.json</text>
</g>
<!-- jobfiles&#45;&gt;author -->
<g id="edge7" class="edge">
<title>jobfiles&#45;&gt;author</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1211.87,-713C1336.47,-713 1504.51,-713 1627.57,-713"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1211.99,-710.38 1204.49,-713 1211.99,-715.63 1211.99,-710.38"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1268.51,-716 1268.51,-748.8 1292.51,-748.8 1292.51,-716 1268.51,-716"/>
<text xml:space="preserve" text-anchor="start" x="1276.62" y="-729.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1295.51,-716 1295.51,-748.8 1564.49,-748.8 1564.49,-716 1295.51,-716"/>
<text xml:space="preserve" text-anchor="start" x="1298.51" y="-726.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">청취가 확인된 경계만 확정. 나머지는 undecided</text>
</g>
<!-- author&#45;&gt;policy -->
<g id="edge5" class="edge">
<title>author&#45;&gt;policy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1957.44,-713C2060.91,-713 2194.45,-713 2299.87,-713"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2299.78,-715.63 2307.28,-713 2299.78,-710.38 2299.78,-715.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2020.54,-716 2020.54,-748.8 2044.54,-748.8 2044.54,-716 2020.54,-716"/>
<text xml:space="preserve" text-anchor="start" x="2028.65" y="-729.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2047.54,-716 2047.54,-748.8 2247.26,-748.8 2247.26,-716 2047.54,-716"/>
<text xml:space="preserve" text-anchor="start" x="2050.54" y="-726.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업본·비공개에서만 agy 청음 요청</text>
</g>
<!-- policy&#45;&gt;agy -->
<g id="edge6" class="edge">
<title>policy&#45;&gt;agy</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2639.88,-713C2756.24,-713 2912.31,-713 3031,-713"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="3030.75,-715.63 3038.25,-713 3030.75,-710.38 3030.75,-715.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2703.31,-716 2703.31,-748.8 2727.31,-748.8 2727.31,-716 2703.31,-716"/>
<text xml:space="preserve" text-anchor="start" x="2711.41" y="-729.2" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2730.31,-716 2730.31,-748.8 2978.25,-748.8 2978.25,-716 2730.31,-716"/>
<text xml:space="preserve" text-anchor="start" x="2733.31" y="-726.8" font-family="Arial" font-size="14.00" fill="#c9c9c9">12초 이내 WAV 를 듣고 끊김·자연스러움 답</text>
</g>
</g>
</svg>
`;case`produceFlow`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2845pt" height="1142pt"
 viewBox="0.00 0.00 2845.00 1142.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1127.05)">
<!-- operator -->
<g id="node1" class="node">
<title>operator</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="320.04,-277 0,-277 0,-97 320.04,-97 320.04,-277"/>
<text xml:space="preserve" text-anchor="start" x="135.02" y="-199" font-family="Arial" font-size="20.00" fill="#f0f9ff">운영자</text>
<text xml:space="preserve" text-anchor="start" x="37.08" y="-176" font-family="Arial" font-size="15.00" fill="#b6ecf7">방송 원본·콘텐츠 프로필·방송 설명을 준비</text>
<text xml:space="preserve" text-anchor="start" x="57.92" y="-158" font-family="Arial" font-size="15.00" fill="#b6ecf7">하고 작업판에서 작업과 공유를 선택</text>
</g>
<!-- render -->
<g id="node2" class="node">
<title>render</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="1124.15,-801 794.1,-801 794.1,-621 1124.15,-621 1124.15,-801"/>
<text xml:space="preserve" text-anchor="start" x="923.01" y="-741.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 입구</text>
<text xml:space="preserve" text-anchor="start" x="846.4" y="-720.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">python &#45;m owh.render · render_ffmpeg</text>
<text xml:space="preserve" text-anchor="start" x="837.44" y="-699.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">사전 점검(자막·이음새·어댑터) 통과 후 샌</text>
<text xml:space="preserve" text-anchor="start" x="866.18" y="-681.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">드박스 렌더, 출력 검사, render&#45;</text>
<text xml:space="preserve" text-anchor="start" x="920.77" y="-663.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">receipt.json</text>
</g>
<!-- jobfiles -->
<g id="node3" class="node">
<title>jobfiles</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1968.82,-805.64C1968.82,-814.67 1897.09,-822 1808.8,-822 1720.5,-822 1648.78,-814.67 1648.78,-805.64 1648.78,-805.64 1648.78,-658.36 1648.78,-658.36 1648.78,-649.33 1720.5,-642 1808.8,-642 1897.09,-642 1968.82,-649.33 1968.82,-658.36 1968.82,-658.36 1968.82,-805.64 1968.82,-805.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1968.82,-805.64C1968.82,-796.61 1897.09,-789.27 1808.8,-789.27 1720.5,-789.27 1648.78,-796.61 1648.78,-805.64"/>
<text xml:space="preserve" text-anchor="start" x="1772.68" y="-753.8" font-family="Arial" font-size="20.00" fill="#f8fafc">편집 입력</text>
<text xml:space="preserve" text-anchor="start" x="1685.62" y="-732.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">JOB.json · INVENTORY.json · PLAN.json</text>
<text xml:space="preserve" text-anchor="start" x="1685.86" y="-711.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">후보 작업서, 독립 인벤토리, 사람 또는 작성</text>
<text xml:space="preserve" text-anchor="start" x="1754.62" y="-693.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">모델이 만든 편집안</text>
</g>
<!-- indep -->
<g id="node4" class="node">
<title>indep</title>
<polygon fill="#0284c7" stroke="#0369a1" stroke-width="0" points="1119.15,-490 799.11,-490 799.11,-310 1119.15,-310 1119.15,-490"/>
<text xml:space="preserve" text-anchor="start" x="892.45" y="-412" font-family="Arial" font-size="20.00" fill="#f0f9ff">독립 작성·검수자</text>
<text xml:space="preserve" text-anchor="start" x="838.27" y="-389" font-family="Arial" font-size="15.00" fill="#b6ecf7">제작자와 다른 사람. 원본 인벤토리를 쓰고,</text>
<text xml:space="preserve" text-anchor="start" x="839.52" y="-371" font-family="Arial" font-size="15.00" fill="#b6ecf7">완성 MP4를 정상속도로 보고 영수증을 씀</text>
</g>
<!-- renderout -->
<g id="node5" class="node">
<title>renderout</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1968.82,-163.64C1968.82,-172.67 1897.09,-180 1808.8,-180 1720.5,-180 1648.78,-172.67 1648.78,-163.64 1648.78,-163.64 1648.78,-16.36 1648.78,-16.36 1648.78,-7.33 1720.5,0 1808.8,0 1897.09,0 1968.82,-7.33 1968.82,-16.36 1968.82,-16.36 1968.82,-163.64 1968.82,-163.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1968.82,-163.64C1968.82,-154.61 1897.09,-147.27 1808.8,-147.27 1720.5,-147.27 1648.78,-154.61 1648.78,-163.64"/>
<text xml:space="preserve" text-anchor="start" x="1753.23" y="-111.8" font-family="Arial" font-size="20.00" fill="#f8fafc">렌더 출력 폴더</text>
<text xml:space="preserve" text-anchor="start" x="1714.14" y="-90.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">render.mp4 · render&#45;receipt.json</text>
<text xml:space="preserve" text-anchor="start" x="1690.02" y="-69.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">검사를 모두 통과해야 폴더가 만들어짐. 영</text>
<text xml:space="preserve" text-anchor="start" x="1732.11" y="-51.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">수증이 MP4 SHA 에 묶임</text>
</g>
<!-- board -->
<g id="node6" class="node">
<title>board</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1968.82,-1112 1648.78,-1112 1648.78,-932 1968.82,-932 1968.82,-1112"/>
<text xml:space="preserve" text-anchor="start" x="1707.64" y="-1043.8" font-family="Arial" font-size="20.00" fill="#f8fafc">작업 화면 (owh.pipeline)</text>
<text xml:space="preserve" text-anchor="start" x="1672.92" y="-1022.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">http://127.0.0.1:8091 (launchd local.owh.board)</text>
<text xml:space="preserve" text-anchor="start" x="1681.69" y="-1001.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">작업의 진행·소요·토큰·사람 단계와 복구 사</text>
<text xml:space="preserve" text-anchor="start" x="1704.61" y="-983.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">유, 제작 예상 시간, 단계 설명을 표시</text>
</g>
<!-- govern -->
<g id="node7" class="node">
<title>govern</title>
<polygon fill="#428a4f" stroke="#2d5d39" stroke-width="0" points="2814.93,-335 2484.88,-335 2484.88,-155 2814.93,-155 2814.93,-335"/>
<text xml:space="preserve" text-anchor="start" x="2574.89" y="-275.8" font-family="Arial" font-size="20.00" fill="#f8fafc">납품 직전 최종 판정</text>
<text xml:space="preserve" text-anchor="start" x="2564.27" y="-254.8" font-family="Arial" font-size="13.00" fill="#c2f0c2">owh.publish_review.governed</text>
<text xml:space="preserve" text-anchor="start" x="2537.38" y="-233.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">지시서 최신, 검수자≠제작자, 규칙 전부</text>
<text xml:space="preserve" text-anchor="start" x="2541.54" y="-215.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">pass, 영수증 SHA 일치 확인. 호출은</text>
<text xml:space="preserve" text-anchor="start" x="2591.97" y="-197.2" font-family="Arial" font-size="15.00" fill="#c2f0c2">AGENTS.md 규약</text>
</g>
<!-- deliverydir -->
<g id="node8" class="node">
<title>deliverydir</title>
<path fill="#64748b" stroke="#475569" stroke-width="2" d="M1119.15,-183.64C1119.15,-192.67 1047.42,-200 959.13,-200 870.83,-200 799.11,-192.67 799.11,-183.64 799.11,-183.64 799.11,-36.36 799.11,-36.36 799.11,-27.33 870.83,-20 959.13,-20 1047.42,-20 1119.15,-27.33 1119.15,-36.36 1119.15,-36.36 1119.15,-183.64 1119.15,-183.64"/>
<path fill="none" stroke="#475569" stroke-width="2" d="M1119.15,-183.64C1119.15,-174.61 1047.42,-167.27 959.13,-167.27 870.83,-167.27 799.11,-174.61 799.11,-183.64"/>
<text xml:space="preserve" text-anchor="start" x="903.56" y="-122" font-family="Arial" font-size="20.00" fill="#f8fafc">지정 납품 폴더</text>
<text xml:space="preserve" text-anchor="start" x="842.44" y="-99" font-family="Arial" font-size="15.00" fill="#cbd5e1">이 폴더로 옮기고 완료표를 남기는 코드는</text>
<text xml:space="preserve" text-anchor="start" x="846.6" y="-81" font-family="Arial" font-size="15.00" fill="#cbd5e1">확인되지 않음. 사람 또는 외부 스크립트</text>
</g>
<!-- operator&#45;&gt;render -->
<g id="edge1" class="edge">
<title>operator&#45;&gt;render</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M297.59,-276.78C441.1,-371.12 665.97,-518.94 812.72,-615.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="811.15,-617.53 818.86,-619.45 814.04,-613.14 811.15,-617.53"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="402.85,-559.16 402.85,-598.76 426.85,-598.76 426.85,-559.16 402.85,-559.16"/>
<text xml:space="preserve" text-anchor="start" x="410.96" y="-575.76" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">0</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="429.85,-559.16 429.85,-598.76 711.29,-598.76 711.29,-559.16 429.85,-559.16"/>
<text xml:space="preserve" text-anchor="start" x="432.85" y="-581.76" font-family="Arial" font-size="14.00" fill="#c9c9c9">python &#45;m owh.render PLAN.json OUT_DIR.</text>
<text xml:space="preserve" text-anchor="start" x="474.87" y="-564.96" font-family="Arial" font-size="14.00" fill="#c9c9c9">등급(release·draft·private) 선택</text>
</g>
<!-- operator&#45;&gt;deliverydir -->
<g id="edge8" class="edge">
<title>operator&#45;&gt;deliverydir</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M319.93,-171.65C455.43,-158.56 649.71,-139.79 788.26,-126.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="795.71,-125.69 788.57,-129.77 794.45,-126.31 788.29,-126.91 788.25,-126.41 788.2,-125.91 794.36,-125.32 787.92,-123.05 795.71,-125.69"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="383.04,-167.25 383.04,-200.05 407.04,-200.05 407.04,-167.25 383.04,-167.25"/>
<text xml:space="preserve" text-anchor="start" x="391.15" y="-180.45" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">7</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="410.04,-167.25 410.04,-200.05 731.1,-200.05 731.1,-167.25 410.04,-167.25"/>
<text xml:space="preserve" text-anchor="start" x="413.04" y="-178.05" font-family="Arial" font-size="14.00" fill="#c9c9c9">납품 폴더 이동·완료표. 코드 없음, 사람 또는 외부 스크립트</text>
</g>
<!-- render&#45;&gt;jobfiles -->
<g id="edge2" class="edge">
<title>render&#45;&gt;jobfiles</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1124.07,-715.06C1271.8,-718.72 1488.13,-724.08 1637.72,-727.79"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1637.34,-730.4 1644.9,-727.96 1637.47,-725.15 1637.34,-730.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1187.15,-729.37 1187.15,-768.97 1211.15,-768.97 1211.15,-729.37 1187.15,-729.37"/>
<text xml:space="preserve" text-anchor="start" x="1195.26" y="-745.97" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">1</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1214.15,-729.37 1214.15,-768.97 1585.78,-768.97 1585.78,-729.37 1214.15,-729.37"/>
<text xml:space="preserve" text-anchor="start" x="1217.15" y="-751.97" font-family="Arial" font-size="14.00" fill="#c9c9c9">편집안·인벤토리 재검사, 자막 선노출·이음새·어댑터 점검. 하나라도</text>
<text xml:space="preserve" text-anchor="start" x="1335.78" y="-735.17" font-family="Arial" font-size="14.00" fill="#c9c9c9">실패하면 폴더를 안 만듦</text>
</g>
<!-- render&#45;&gt;renderout -->
<g id="edge3" class="edge">
<title>render&#45;&gt;renderout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1123.97,-638.29C1258.29,-573.57 1448.44,-469.8 1588.78,-344 1622.14,-314.1 1620.24,-297.54 1648.78,-263 1669.17,-238.31 1692.01,-212.49 1713.88,-188.56"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1715.76,-190.4 1718.9,-183.09 1711.89,-186.85 1715.76,-190.4"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1256.37,-603.58 1256.37,-643.18 1280.37,-643.18 1280.37,-603.58 1256.37,-603.58"/>
<text xml:space="preserve" text-anchor="start" x="1264.48" y="-620.18" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">2</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1283.37,-603.58 1283.37,-643.18 1516.55,-643.18 1516.55,-603.58 1283.37,-603.58"/>
<text xml:space="preserve" text-anchor="start" x="1286.37" y="-626.18" font-family="Arial" font-size="14.00" fill="#c9c9c9">샌드박스 렌더, 출력 검사, render.mp4 와</text>
<text xml:space="preserve" text-anchor="start" x="1341.6" y="-609.38" font-family="Arial" font-size="14.00" fill="#c9c9c9">render&#45;receipt.json</text>
</g>
<!-- render&#45;&gt;board -->
<g id="edge4" class="edge">
<title>render&#45;&gt;board</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="1,5" d="M1123.85,-775.99C1144.12,-783.83 1164.59,-791.66 1184.15,-799 1337.76,-856.62 1513.87,-919.28 1639.68,-963.47"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1646.73,-965.94 1638.53,-966.64 1645.32,-965.98 1639.49,-963.93 1639.65,-963.46 1639.82,-962.99 1645.65,-965.04 1640.77,-960.27 1646.73,-965.94"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1190.25,-947.07 1190.25,-979.87 1214.25,-979.87 1214.25,-947.07 1190.25,-947.07"/>
<text xml:space="preserve" text-anchor="start" x="1198.36" y="-960.27" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">3</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1217.25,-947.07 1217.25,-979.87 1582.67,-979.87 1582.67,-947.07 1217.25,-947.07"/>
<text xml:space="preserve" text-anchor="start" x="1220.25" y="-957.87" font-family="Arial" font-size="14.00" fill="#c9c9c9">작업(produce) 밖에서 돌린 결과를 작업 화면에 보내는 연결은 없음</text>
</g>
<!-- indep&#45;&gt;renderout -->
<g id="edge5" class="edge">
<title>indep&#45;&gt;renderout</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1105.18,-310.12C1130.95,-296.07 1157.94,-282.54 1184.15,-271.4 1332.81,-208.18 1510.4,-158.91 1637.98,-127.77"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1638.24,-130.41 1644.91,-126.09 1637,-125.31 1638.24,-130.41"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1213.59,-274.4 1213.59,-314 1237.59,-314 1237.59,-274.4 1213.59,-274.4"/>
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-291" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">4</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1240.59,-274.4 1240.59,-314 1559.34,-314 1559.34,-274.4 1240.59,-274.4"/>
<text xml:space="preserve" text-anchor="start" x="1243.59" y="-297" font-family="Arial" font-size="14.00" fill="#c9c9c9">완성 MP4 를 정상속도로 시청. draft·private 등급은 납품</text>
<text xml:space="preserve" text-anchor="start" x="1364.18" y="-280.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">불가(HOLD)</text>
</g>
<!-- indep&#45;&gt;govern -->
<g id="edge6" class="edge">
<title>indep&#45;&gt;govern</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1118.98,-386.71C1387.93,-364.01 1950.05,-315.66 2424.88,-269 2441,-267.42 2457.76,-265.72 2474.54,-263.98"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2474.79,-266.59 2481.98,-263.21 2474.25,-261.37 2474.79,-266.59"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1686.88,-343.88 1686.88,-376.68 1710.88,-376.68 1710.88,-343.88 1686.88,-343.88"/>
<text xml:space="preserve" text-anchor="start" x="1694.99" y="-357.08" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">5</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1713.88,-343.88 1713.88,-376.68 1930.71,-376.68 1930.71,-343.88 1713.88,-343.88"/>
<text xml:space="preserve" text-anchor="start" x="1716.88" y="-354.68" font-family="Arial" font-size="14.00" fill="#c9c9c9">독립 검수 영수증 RECEIPT.json 넘김</text>
</g>
<!-- renderout&#45;&gt;govern -->
<g id="edge7" class="edge">
<title>renderout&#45;&gt;govern</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1979.66,-121.38C2127.15,-148.62 2339.34,-187.82 2485.04,-214.73"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1980.43,-118.85 1972.58,-120.07 1979.48,-124.01 1980.43,-118.85"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2031.82,-206.43 2031.82,-239.23 2055.82,-239.23 2055.82,-206.43 2031.82,-206.43"/>
<text xml:space="preserve" text-anchor="start" x="2039.92" y="-219.63" font-family="Arial" font-weight="bold" font-size="14.00" fill="#c9c9c9">6</text>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2058.82,-206.43 2058.82,-239.23 2421.88,-239.23 2421.88,-206.43 2058.82,-206.43"/>
<text xml:space="preserve" text-anchor="start" x="2061.82" y="-217.23" font-family="Arial" font-size="14.00" fill="#c9c9c9">지시서·검수자·규칙·영수증 SHA 확인. 아니면 HOLD(납품 보류)</text>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};