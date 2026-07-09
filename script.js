(function () {
  "use strict";

  const h = React.createElement;
  const { useMemo, useState } = React;

  const routes = [
    { id: "overview", label: "전체 흐름", group: "Service" },
    { id: "login", label: "로그인", group: "Access" },
    { id: "student", label: "학생 대시보드", group: "Student" },
    { id: "intake", label: "신청/팀 정보", group: "Student" },
    { id: "repo", label: "Repo 운영", group: "GitHub" },
    { id: "staff", label: "검토 큐", group: "Staff" },
    { id: "public", label: "공개 archive", group: "Public" },
    { id: "ops", label: "관리자 콘솔", group: "Ops" }
  ];

  const roleRoutes = {
    "학생": "student",
    "교직원": "staff",
    "관리자": "ops",
    "외부": "public"
  };

  const routeRoles = {
    student: "학생",
    intake: "학생",
    staff: "교직원",
    public: "외부",
    ops: "관리자"
  };

  const journey = [
    ["01", "사업단 공지", "OSS Platform 링크로 유입"],
    ["02", "GitHub 로그인", "학생 OAuth, 교직원 fallback"],
    ["03", "프로그램 선택", "마감일과 신청 가능 여부 확인"],
    ["04", "팀 정보 입력", "GitHub ID, repo 요청, 공개 동의"],
    ["05", "Repo provisioning", "생성, 초대, 권한, 실패 사유 추적"],
    ["06", "제출/검토", "링크-first 제출과 보완 요청"],
    ["07", "Public archive", "승인된 repo 활동만 공개"]
  ];

  const featureRows = [
    ["Must", "Identity/Auth", "학생 GitHub OAuth, Staff Login Fallback"],
    ["Must", "Intake/Form/Consent", "팀 정보, GitHub ID, repo 요청, 링크-first 제출"],
    ["Must", "GitHub Repo Provisioning", "repo 생성/연결/초대/권한/failure state"],
    ["Must", "Staff Operations", "승인, 반려, 보완 요청, 제출 완료 상태"],
    ["Should", "Public Archive/Activity", "repo/commit/PR/star 공개 활동량 visibility"],
    ["Should", "Admin/Ops Console", "API observability, 공개 정책, 감사 로그"]
  ];

  const programs = [
    { title: "2026 OSS 해커톤", state: "신청 가능", due: "D-12", teams: 18, route: "intake" },
    { title: "캡스톤 OSS 프로젝트", state: "접수 중", due: "D-28", teams: 42, route: "intake" },
    { title: "비교과 GitHub 실습", state: "운영 중", due: "상시", teams: 96, route: "student" }
  ];

  const repos = [
    { team: "Green Merge", repo: "jnu-oss/green-merge", visibility: "Private", invite: "2/3 accepted", webhook: "정상", next: "초대 재전송", status: "pending" },
    { team: "Patch Notes", repo: "jnu-oss/patch-notes", visibility: "Private", invite: "1/4 accepted", webhook: "실패", next: "GitHub ID 확인", status: "risk" },
    { team: "Campus Kernel", repo: "jnu-oss/campus-kernel", visibility: "Public after approval", invite: "4/4 accepted", webhook: "정상", next: "공개 검토", status: "good" }
  ];

  const staffQueue = [
    { team: "Green Merge", issue: "보고서 링크 누락", state: "보완 요청 전", detail: "Repo 정상, 동의 완료", action: "보완 요청" },
    { team: "Patch Notes", issue: "GitHub ID 오타 의심", state: "Repo 실패", detail: "초대 실패 3회", action: "로그 확인" },
    { team: "Campus Kernel", issue: "공개 문구 검토", state: "승인 대기", detail: "활동 지표 수집 완료", action: "승인" }
  ];

  const archiveProjects = [
    { name: "Campus Kernel", track: "해커톤", repo: "github.com/jnu-oss/campus-kernel", commits: 126, prs: 18, stars: 34, state: "공개 승인" },
    { name: "Data Bloom", track: "캡스톤", repo: "github.com/jnu-oss/data-bloom", commits: 94, prs: 12, stars: 21, state: "공개 승인" },
    { name: "Merge Mate", track: "비교과", repo: "github.com/jnu-oss/merge-mate", commits: 58, prs: 7, stars: 12, state: "문구 검토" }
  ];

  const opsCards = [
    ["GitHub API", "4,820 / 5,000 remaining", "정상"],
    ["Webhook delivery", "98.2% success, 3 retry", "관찰"],
    ["Backfill queue", "7 jobs, 평균 2분 18초", "대기"],
    ["Public policy", "승인 프로젝트와 활동량만 공개", "잠김"],
    ["Staff fallback", "학교 메일 magic link", "활성"],
    ["Audit log", "오늘 31 events", "정상"]
  ];

  function cls(...parts) {
    return parts.filter(Boolean).join(" ");
  }

  function Badge({ tone = "neutral", children }) {
    return h("span", { className: cls("badge", `badge-${tone}`) }, children);
  }

  function Button({ children, variant = "secondary", onClick, route, setRoute, type = "button" }) {
    const handleClick = () => {
      if (route) setRoute(route);
      if (onClick) onClick();
    };
    return h("button", { className: cls("btn", `btn-${variant}`), type, onClick: handleClick }, children);
  }

  function Panel({ title, eyebrow, action, children, className }) {
    return h("section", { className: cls("panel", className) },
      h("div", { className: "panel-head" },
        h("div", null,
          eyebrow ? h("p", { className: "eyebrow" }, eyebrow) : null,
          h("h2", null, title)
        ),
        action ? h("div", { className: "panel-action" }, action) : null
      ),
      h("div", { className: "panel-body" }, children)
    );
  }

  function DataTable({ columns, rows }) {
    return h("div", { className: "table-wrap" },
      h("table", null,
        h("thead", null, h("tr", null, columns.map((column) => h("th", { key: column }, column)))),
        h("tbody", null, rows.map((row, index) =>
          h("tr", { key: `${row[0]}-${index}` }, row.map((cell, cellIndex) =>
            h("td", { key: `${cell}-${cellIndex}`, "data-label": columns[cellIndex] }, cell)
          ))
        ))
      )
    );
  }

  function Shell({ active, setRoute, role, setRole, toast }) {
    const chooseRole = (item) => {
      setRole(item);
      setRoute(roleRoutes[item]);
    };

    return h("aside", { className: "sidebar" },
      h("button", { className: "brand", type: "button", onClick: () => setRoute("overview") },
        h("span", { className: "brand-mark" }, "OSS"),
        h("span", null,
          h("strong", null, "JNU OSS Platform"),
          h("small", null, "PRD v0.2 React mockup")
        )
      ),
      h("div", { className: "role-switch", role: "group", "aria-label": "역할 선택" },
        ["학생", "교직원", "관리자", "외부"].map((item) =>
          h("button", {
            key: item,
            className: cls(role === item && "active"),
            type: "button",
            onClick: () => chooseRole(item)
          }, item)
        )
      ),
      h("nav", { className: "nav-list", "aria-label": "목업 화면" },
        routes.map((route) =>
          h("button", {
            key: route.id,
            className: cls("nav-item", active === route.id && "active"),
            type: "button",
            onClick: () => setRoute(route.id),
            "aria-current": active === route.id ? "page" : undefined
          },
            h("span", null,
              h("small", null, route.group),
              h("strong", null, route.label)
            )
          )
        )
      ),
      h("div", { className: "sidebar-note" },
        h("strong", null, "공개 원칙"),
        h("p", null, "평가, 성적, FORCE 근거, 마일리지와 장학/시상 판단은 public 화면에서 제외합니다.")
      ),
      h("div", { className: cls("toast", toast && "show"), "aria-live": "polite" }, toast || "상태 대기")
    );
  }

  function Topbar({ active, role, setRoute }) {
    const route = routes.find((item) => item.id === active) || routes[0];
    return h("header", { className: "topbar" },
      h("div", null,
        h("p", { className: "route-label" }, `${role} view / ${route.group}`),
        h("h1", null, route.label)
      ),
      h("div", { className: "top-actions" },
        h(Button, { variant: "ghost", route: "public", setRoute }, "공개 archive"),
        h(Button, { variant: "primary", route: "student", setRoute }, "내 대시보드")
      )
    );
  }

  function Overview({ setRoute }) {
    return h("div", { className: "screen-grid" },
      h(Panel, { title: "한 페이지에서 보는 사용자 여정", eyebrow: "User Journey" },
        h("div", { className: "journey" }, journey.map(([step, title, text], index) =>
          h("button", {
            key: step,
            className: "journey-step",
            type: "button",
            onClick: () => setRoute(["overview", "login", "student", "intake", "repo", "staff", "public"][index])
          },
            h("span", null, step),
            h("strong", null, title),
            h("p", null, text)
          )
        ))
      ),
      h(Panel, { title: "PRD 기능 커버리지", eyebrow: "Scope" },
        h(DataTable, { columns: ["우선순위", "기능", "목업 커버리지"], rows: featureRows })
      ),
      h("div", { className: "split" },
        h(Panel, { title: "역할별 진입", eyebrow: "Roles" },
          h("div", { className: "role-cards" },
            [
              ["학생", "프로그램 탐색, 팀 정보 입력, repo 상태와 제출 현황 확인", "student"],
              ["교직원", "제출 검토, 보완 요청, 공개 승인", "staff"],
              ["관리자", "GitHub API 상태, 공개 정책, 감사 로그 관리", "ops"],
              ["외부", "승인된 프로젝트와 활동량 archive 탐색", "public"]
            ].map(([title, text, route]) =>
              h("button", { key: title, className: "role-card", type: "button", onClick: () => setRoute(route) },
                h("strong", null, title),
                h("span", null, text)
              )
            )
          )
        ),
        h(Panel, { title: "공개 데이터 경계", eyebrow: "Privacy" },
          h("ul", { className: "boundary-list" },
            h("li", null, h(Badge, { tone: "good" }, "공개"), "승인 프로젝트, repo 링크, commit, PR, star"),
            h("li", null, h(Badge, { tone: "risk" }, "비공개"), "개인정보, 평가, 성적, FORCE 산정 근거"),
            h("li", null, h(Badge, { tone: "info" }, "원칙"), "GitHub를 대체하지 않고 운영 레이어만 제공")
          )
        )
      )
    );
  }

  function Login({ setRoute, setToast }) {
    return h("div", { className: "login-layout" },
      h(Panel, { title: "GitHub 계정 연동으로 시작", eyebrow: "Identity/Auth", className: "github-login-panel" },
        h("div", { className: "github-login" },
          h("div", { className: "github-mark", "aria-hidden": "true" }, "GH"),
          h("div", null,
            h("h3", null, "학교 OSS 활동에 사용할 GitHub 계정을 연결합니다"),
            h("p", null, "학생은 GitHub OAuth로 계정을 확인하고, 팀 repo 생성과 초대 상태를 같은 흐름에서 추적합니다.")
          ),
          h("div", { className: "github-account-preview" },
            h("span", null, "연동 예정 계정"),
            h("strong", null, "@jnu-student"),
            h(Badge, { tone: "info" }, "mock OAuth")
          ),
          h("div", { className: "permission-list" },
            ["GitHub ID 확인", "사업단 org repo 초대 상태 확인", "팀 repo 링크 제출 흐름 연결"].map((item) =>
              h("span", { key: item }, item)
            )
          ),
          h("div", { className: "inline-actions" },
            h(Button, { variant: "primary", route: "student", setRoute, onClick: () => setToast("GitHub 계정 연동 mock: 학생 대시보드로 이동") }, "GitHub 계정 연동하고 시작"),
            h(Button, { route: "overview", setRoute }, "전체 흐름 먼저 보기")
          )
        )
      ),
      h("div", { className: "login-side" },
        h(Panel, { title: "교직원 fallback", eyebrow: "Staff Access" },
          h("div", { className: "auth-card" },
            h("strong", null, "GitHub 계정 없이 검토 큐로 진입"),
            h("p", null, "교직원은 학교 메일 magic link 또는 OTP로 검토 화면에 접근합니다."),
            h(Button, { variant: "secondary", route: "staff", setRoute, onClick: () => setToast("교직원 fallback mock: 검토 큐로 이동") }, "교직원으로 진입")
          )
        ),
        h(Panel, { title: "회원가입/역할 라우팅", eyebrow: "Wireframe" },
        h("div", { className: "form-grid" },
          ["이름", "학번/교직원 번호", "소속", "GitHub ID 또는 학교 이메일", "역할 선택", "개인정보 제공 동의"].map((label) =>
            h("label", { key: label }, h("span", null, label), h("input", { value: "", readOnly: true, placeholder: "mock field" }))
          )
        ),
        h("div", { className: "inline-actions" },
          h(Button, { route: "student", setRoute }, "학생 라우팅"),
          h(Button, { route: "ops", setRoute }, "관리자 라우팅")
        )
      )
      )
    );
  }

  function AuthGate({ onLogin }) {
    return h("main", { className: "auth-page" },
      h("section", { className: "auth-hero", "aria-labelledby": "auth-title" },
        h("div", { className: "auth-symbol", "aria-hidden": "true" },
          h("span", null, "OSS")
        ),
        h("div", { className: "auth-copy" },
          h("p", { className: "auth-kicker" }, "JNU OSS Platform"),
          h("h1", { id: "auth-title" }, "GitHub 계정으로 OSS 활동을 시작하세요"),
          h("p", null, "시범 단계에서는 실제 OAuth를 호출하지 않고, 로그인 버튼을 누르면 학생 대시보드 목업으로 이동합니다."),
          h("div", { className: "auth-actions" },
            h("button", { className: "auth-login-button", type: "button", onClick: onLogin },
              h("span", { className: "auth-button-mark", "aria-hidden": "true" }, "GH"),
              h("span", null, "GitHub 계정으로 로그인")
            )
          ),
          h("div", { className: "auth-note" },
            h("strong", null, "Mock login"),
            h("span", null, "로그인 후 repo 생성, 팀 초대, 제출 검토, 공개 archive 흐름을 확인합니다.")
          )
        )
      )
    );
  }

  function Student({ setRoute }) {
    return h("div", { className: "screen-grid" },
      h("div", { className: "metrics" },
        [["신청 가능", "3개"], ["내 repo", "2개"], ["보완 요청", "1건"], ["공개 위반", "0건"]].map(([label, value]) =>
          h("div", { key: label, className: "metric" }, h("strong", null, value), h("span", null, label))
        )
      ),
      h(Panel, { title: "프로그램 목록", eyebrow: "Student" },
        h("div", { className: "program-grid" }, programs.map((program) =>
          h("article", { key: program.title, className: "program-card" },
            h("div", { className: "program-art", "aria-hidden": "true" }),
            h("div", null,
              h("div", { className: "row-between" }, h("strong", null, program.title), h(Badge, { tone: "info" }, program.due)),
              h("p", null, `${program.state} / 현재 ${program.teams}팀 참여`),
              h(Button, { variant: "secondary", route: program.route, setRoute }, program.route === "intake" ? "신청하기" : "현황 보기")
            )
          )
        ))
      ),
      h(Panel, { title: "내 제출 상태", eyebrow: "Submission" },
        h("div", { className: "status-lane" },
          ["신청 완료", "Repo 생성 중", "팀원 초대 2/3", "보고서 링크 필요", "검토 대기"].map((item, index) =>
            h("button", { key: item, className: cls("status-step", index < 2 && "done", index === 3 && "risk"), type: "button", onClick: () => setRoute(index < 3 ? "repo" : "intake") },
              h("span", null, `0${index + 1}`),
              h("strong", null, item)
            )
          )
        )
      )
    );
  }

  function Intake({ setRoute, setToast }) {
    return h("div", { className: "split" },
      h(Panel, { title: "신청/팀 정보 입력", eyebrow: "Intake/Form/Consent" },
        h("div", { className: "form-grid" },
          [
            ["팀 이름", "Green Merge"],
            ["대회명/지원사업명", "2026 OSS 해커톤"],
            ["대표 GitHub ID", "green-lead"],
            ["팀원 GitHub ID", "hyewon-dev, minsu-patch"],
            ["Repo 요청", "사업단 org 안에 private repo 생성"],
            ["보고서/발표자료 링크", "https://drive.example/report"]
          ].map(([label, value]) =>
            h("label", { key: label }, h("span", null, label), h("input", { value, readOnly: true }))
          )
        ),
        h("label", { className: "checkline" },
          h("input", { type: "checkbox", checked: true, readOnly: true }),
          h("span", null, "개인정보 제공과 공개 범위에 동의했습니다.")
        ),
        h("div", { className: "inline-actions" },
          h(Button, { variant: "primary", route: "repo", setRoute, onClick: () => setToast("신청서 mock 제출: repo provisioning으로 이동") }, "신청서 제출"),
          h(Button, { route: "student", setRoute }, "내 현황")
        )
      ),
      h(Panel, { title: "제출 정책", eyebrow: "Features Out" },
        h("ul", { className: "boundary-list" },
          h("li", null, h(Badge, { tone: "good" }, "기본"), "보고서, 발표자료, demo URL은 링크-first 제출"),
          h("li", null, h(Badge, { tone: "neutral" }, "보류"), "무제한 파일 업로드는 저장/스캔/접근 로그 정책 이후 검토"),
          h("li", null, h(Badge, { tone: "risk" }, "차단"), "공개 금지 정보는 public archive로 전파하지 않음")
        )
      )
    );
  }

  function Repo({ setRoute }) {
    return h("div", { className: "screen-grid" },
      h(Panel, { title: "Repository provisioning 상태", eyebrow: "GitHub Org", action: h(Button, { variant: "primary", route: "ops", setRoute }, "운영 로그") },
        h(DataTable, {
          columns: ["팀", "repo", "visibility", "invite", "webhook", "다음 액션"],
          rows: repos.map((repo) => [
            repo.team,
            h("code", null, repo.repo),
            repo.visibility,
            repo.invite,
            h(Badge, { tone: repo.status === "good" ? "good" : repo.status === "risk" ? "risk" : "warn" }, repo.webhook),
            repo.next
          ])
        })
      ),
      h("div", { className: "split" },
        h(Panel, { title: "운영 실패를 숨기지 않는 이유", eyebrow: "Risk Control" },
          h("p", null, "Repo 생성, 초대, webhook 실패 사유를 팀 단위로 노출해 교직원이 보완 요청을 정확히 보낼 수 있게 합니다."),
          h("div", { className: "inline-actions" },
            h(Button, { route: "staff", setRoute }, "검토 큐"),
            h(Button, { route: "public", setRoute }, "공개 후보")
          )
        ),
        h(Panel, { title: "Mock webhook timeline", eyebrow: "Activity" },
          h("div", { className: "timeline" },
            ["Repo created", "Invite sent", "Webhook registered", "Public approval pending"].map((item, index) =>
              h("div", { key: item, className: cls("timeline-item", index < 3 && "complete") }, h("span", null), h("p", null, item))
            )
          )
        )
      )
    );
  }

  function Staff({ setRoute, filter, setFilter, setToast }) {
    const filtered = useMemo(() => {
      if (filter === "전체") return staffQueue;
      if (filter === "보완") return staffQueue.filter((item) => item.action === "보완 요청");
      return staffQueue.filter((item) => item.state.includes("승인"));
    }, [filter]);

    return h("div", { className: "screen-grid" },
      h(Panel, { title: "교직원 검토 큐", eyebrow: "Staff Operations", action:
        h("div", { className: "segment" }, ["전체", "보완", "승인"].map((item) =>
          h("button", { key: item, className: cls(filter === item && "active"), type: "button", onClick: () => { setFilter(item); setToast(`${item} 필터 적용`); } }, item)
        ))
      },
        h("div", { className: "queue" }, filtered.map((item) =>
          h("article", { key: item.team, className: "queue-row" },
            h("div", null,
              h("div", { className: "row-between" }, h("strong", null, item.team), h(Badge, { tone: item.state.includes("실패") ? "risk" : item.state.includes("승인") ? "good" : "warn" }, item.state)),
              h("p", null, `${item.issue} / ${item.detail}`)
            ),
            h("div", { className: "inline-actions" },
              h(Button, { route: item.action === "승인" ? "public" : "intake", setRoute, onClick: () => setToast(`${item.team}: ${item.action}`) }, item.action),
              h(Button, { variant: "ghost", route: "repo", setRoute }, "repo")
            )
          )
        ))
      ),
      h(Panel, { title: "검토 결정 로그", eyebrow: "Audit" },
        h("div", { className: "audit-list" },
          ["18:03 Green Merge 보완 요청 생성", "17:52 Campus Kernel 공개 후보 전환", "17:41 Webhook failure 3건 재시도 등록"].map((item) =>
            h("p", { key: item }, item)
          )
        )
      )
    );
  }

  function PublicArchive({ setToast }) {
    return h("div", { className: "screen-grid" },
      h(Panel, { title: "공개 프로젝트 archive", eyebrow: "Public Surface", action: h(Badge, { tone: "good" }, "개인정보 제외") },
        h("div", { className: "archive-grid" }, archiveProjects.map((project) =>
          h("article", { key: project.name, className: "archive-card" },
            h("div", { className: "archive-visual" }, h("span", null, project.track)),
            h("div", { className: "row-between" }, h("strong", null, project.name), h(Badge, { tone: project.state === "공개 승인" ? "good" : "warn" }, project.state)),
            h("code", null, project.repo),
            h("dl", null,
              h("div", null, h("dt", null, "Commits"), h("dd", null, project.commits)),
              h("div", null, h("dt", null, "PR"), h("dd", null, project.prs)),
              h("div", null, h("dt", null, "Stars"), h("dd", null, project.stars))
            ),
            h(Button, { variant: "ghost", onClick: () => setToast(`${project.name} archive card 선택`) }, "상세 미리보기")
          )
        ))
      ),
      h(Panel, { title: "공개 activity ranking", eyebrow: "Visibility, not evaluation" },
        h("div", { className: "ranking" }, archiveProjects.map((project, index) =>
          h("div", { key: project.name, className: "rank-row" },
            h("span", null, `#${index + 1}`),
            h("strong", null, project.name),
            h("div", { className: "bar" }, h("i", { style: { width: `${Math.min(100, project.commits / 1.4)}%` } })),
            h("em", null, `${project.commits} commits`)
          )
        )),
        h("p", { className: "caveat" }, "이 순위는 공개 GitHub 활동량 visibility입니다. 공식 평가, FORCE, mileage, scholarship, award decisioning에 사용하지 않습니다.")
      )
    );
  }

  function Ops({ setRoute, setToast }) {
    return h("div", { className: "screen-grid" },
      h(Panel, { title: "관리자 운영 콘솔", eyebrow: "Admin/Ops" },
        h("div", { className: "ops-grid" }, opsCards.map(([title, value, state]) =>
          h("article", { key: title, className: "ops-card" },
            h("span", null, title),
            h("strong", null, value),
            h(Badge, { tone: state === "정상" || state === "활성" ? "good" : state === "대기" ? "warn" : "info" }, state)
          )
        ))
      ),
      h("div", { className: "split" },
        h(Panel, { title: "공개 및 권한 정책", eyebrow: "Policy" },
          h("div", { className: "form-grid" },
            h("label", null, h("span", null, "Staff Login Fallback"), h("select", { value: "학교 메일 magic link", onChange: () => {} }, h("option", null, "학교 메일 magic link"), h("option", null, "OTP"), h("option", null, "관리자 초대"))),
            h("label", null, h("span", null, "공개 정책"), h("select", { value: "승인 프로젝트와 활동량만 공개", onChange: () => {} }, h("option", null, "승인 프로젝트와 활동량만 공개"), h("option", null, "archive만 공개"))),
            h("label", { className: "full" }, h("span", null, "Release gate 메모"), h("textarea", { value: "Privacy/Security Owner와 GitHub Org Admin 실명 확정 전 production shortcut 금지", readOnly: true }))
          ),
          h("div", { className: "inline-actions" },
            h(Button, { variant: "primary", route: "public", setRoute, onClick: () => setToast("공개 정책 저장 mock") }, "정책 저장"),
            h(Button, { route: "repo", setRoute }, "repo 상태")
          )
        ),
        h(Panel, { title: "운영 체크리스트", eyebrow: "Release" },
          h("ul", { className: "boundary-list" },
            h("li", null, h(Badge, { tone: "good" }, "확인"), "API rate limit과 webhook retry 기준"),
            h("li", null, h(Badge, { tone: "warn" }, "필요"), "운영 owner와 개인정보 책임자 확정"),
            h("li", null, h(Badge, { tone: "risk" }, "금지"), "공개 정책 없이 repo를 public으로 자동 전환")
          )
        )
      )
    );
  }

  function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [active, setActive] = useState("student");
    const [role, setRole] = useState("학생");
    const [filter, setFilter] = useState("전체");
    const [toast, setToast] = useState("");

    const setRoute = (route) => {
      setActive(route);
      if (routeRoles[route]) setRole(routeRoles[route]);
      const match = routes.find((item) => item.id === route);
      setToast(match ? `${match.label} 화면으로 전환` : "");
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
    };

    if (!isLoggedIn) {
      return h(AuthGate, {
        onLogin: () => {
          setIsLoggedIn(true);
          setActive("student");
          setToast("GitHub mock 로그인 완료: 학생 대시보드로 이동");
          window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
        }
      });
    }

    const screen = {
      overview: h(Overview, { setRoute }),
      login: h(Login, { setRoute, setToast }),
      student: h(Student, { setRoute }),
      intake: h(Intake, { setRoute, setToast }),
      repo: h(Repo, { setRoute }),
      staff: h(Staff, { setRoute, filter, setFilter, setToast }),
      public: h(PublicArchive, { setToast }),
      ops: h(Ops, { setRoute, setToast })
    }[active];

    return h("div", { className: "app" },
      h(Shell, { active, setRoute, role, setRole, toast }),
      h("main", { className: "workspace", id: "main" },
        h(Topbar, { active, role, setRoute }),
        h("div", { className: "route-state", "aria-live": "polite" }, `현재 화면: ${(routes.find((item) => item.id === active) || routes[0]).label}`),
        h("div", { key: active, className: "screen" }, screen)
      )
    );
  }

  function boot() {
    const root = document.getElementById("root");
    if (!root || !window.React || !window.ReactDOM) return;
    ReactDOM.createRoot(root).render(h(App));
  }

  boot();
})();
