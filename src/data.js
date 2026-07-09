export const personas = [
  { label: "학생", route: "student-dashboard", text: "대회 선택, 신청, repo 상태, 제출 현황을 확인합니다." },
  { label: "교직원", route: "staff-dashboard", text: "대회 폼을 만들고 제출/활동/공개 승인 상태를 운영합니다." },
  { label: "관리자", route: "admin-dashboard", text: "GitHub App, 권한, API 상태, 감사 로그를 관리합니다." },
  { label: "외부인", route: "public", text: "승인된 프로젝트와 공개 활동 archive를 둘러봅니다." }
];

export const roleRoutes = {
  학생: "student-dashboard",
  교직원: "staff-dashboard",
  관리자: "admin-dashboard",
  외부인: "public"
};

export const sidebarRoutes = {
  학생: [
    { id: "student-dashboard", label: "학생 대시보드", group: "Student" },
    { id: "competitions", label: "대회 카드 그리드", group: "Programs" },
    { id: "intake", label: "신청/팀 정보", group: "Application" },
    { id: "repo", label: "Repo/제출 상태", group: "GitHub" },
    { id: "student-works", label: "올해 작업물", group: "Activity" }
  ],
  교직원: [
    { id: "staff-dashboard", label: "교직원 대시보드", group: "Staff" },
    { id: "staff-competitions", label: "대회 관리", group: "Programs" },
    { id: "staff-review", label: "검토 큐", group: "Review" },
    { id: "repo", label: "Repo 운영", group: "GitHub" },
    { id: "public", label: "공개 승인", group: "Publish" }
  ],
  관리자: [
    { id: "admin-dashboard", label: "관리자 대시보드", group: "Ops" },
    { id: "ops", label: "운영 콘솔", group: "Ops" },
    { id: "staff-competitions", label: "대회 관리", group: "Programs" },
    { id: "public", label: "공개 정책", group: "Publish" }
  ],
  외부인: [
    { id: "public", label: "공개 Archive", group: "Public" },
    { id: "competitions", label: "대회 둘러보기", group: "Programs" }
  ]
};

export const routeRoles = {
  "student-dashboard": "학생",
  intake: "학생",
  "student-works": "학생",
  "staff-dashboard": "교직원",
  "staff-review": "교직원",
  "admin-dashboard": "관리자",
  ops: "관리자"
};

export const routeMeta = {
  overview: { id: "overview", label: "서비스 흐름", group: "Service" },
  settings: { id: "settings", label: "설정", group: "Account" },
  "student-dashboard": { id: "student-dashboard", label: "학생 대시보드", group: "Student" },
  competitions: { id: "competitions", label: "대회 카드 그리드", group: "Programs" },
  intake: { id: "intake", label: "신청/팀 정보", group: "Application" },
  repo: { id: "repo", label: "Repo/제출 상태", group: "GitHub" },
  "student-works": { id: "student-works", label: "올해 작업물", group: "Activity" },
  "staff-dashboard": { id: "staff-dashboard", label: "교직원 대시보드", group: "Staff" },
  "staff-competitions": { id: "staff-competitions", label: "대회 관리", group: "Programs" },
  "staff-review": { id: "staff-review", label: "검토 큐", group: "Review" },
  public: { id: "public", label: "공개 Archive", group: "Public" },
  "admin-dashboard": { id: "admin-dashboard", label: "관리자 대시보드", group: "Ops" },
  ops: { id: "ops", label: "운영 콘솔", group: "Ops" }
};

export const journey = [
  ["01", "사업단 공지", "OSS Platform 링크로 유입"],
  ["02", "GitHub 로그인", "학생 OAuth, 교직원 fallback"],
  ["03", "프로그램 선택", "마감일과 신청 가능 여부 확인"],
  ["04", "팀 정보 입력", "GitHub ID, repo 요청, 공개 동의"],
  ["05", "Repo provisioning", "생성, 초대, 권한, 실패 사유 추적"],
  ["06", "제출/검토", "링크-first 제출과 보완 요청"],
  ["07", "Public archive", "승인된 repo 활동만 공개"]
];

export const featureRows = [
  ["Must", "Identity/Auth", "학생 GitHub OAuth, Staff Login Fallback"],
  ["Must", "Intake/Form/Consent", "팀 정보, GitHub ID, repo 요청, 링크-first 제출"],
  ["Must", "GitHub Repo Provisioning", "repo 생성/연결/초대/권한/failure state"],
  ["Must", "Staff Operations", "승인, 반려, 보완 요청, 제출 완료 상태"],
  ["Should", "Public Archive/Activity", "repo/commit/PR/star 공개 활동량 visibility"],
  ["Should", "Admin/Ops Console", "API observability, 공개 정책, 감사 로그"]
];

export const initialCompetitions = [
  {
    id: "hackathon-2026",
    title: "2026 OSS 해커톤",
    state: "신청 가능",
    due: "D-12",
    teams: 18,
    track: "해커톤",
    year: "2026",
    form: "팀 정보, GitHub ID, repo 요청, 공개 동의",
    route: "intake"
  },
  {
    id: "capstone-oss",
    title: "캡스톤 OSS 프로젝트",
    state: "접수 중",
    due: "D-28",
    teams: 42,
    track: "캡스톤",
    year: "2026",
    form: "교과 연계 신청서, 발표자료 링크, repo 공개 후보",
    route: "intake"
  },
  {
    id: "github-practice",
    title: "비교과 GitHub 실습",
    state: "운영 중",
    due: "상시",
    teams: 96,
    track: "비교과",
    year: "2026",
    form: "개인 GitHub ID, 실습 repo, 활동 공개 범위",
    route: "student-dashboard"
  }
];

export const repos = [
  { team: "Green Merge", repo: "jnu-oss/green-merge", visibility: "Private", invite: "2/3 accepted", webhook: "정상", next: "초대 재전송", status: "pending" },
  { team: "Patch Notes", repo: "jnu-oss/patch-notes", visibility: "Private", invite: "1/4 accepted", webhook: "실패", next: "GitHub ID 확인", status: "risk" },
  { team: "Campus Kernel", repo: "jnu-oss/campus-kernel", visibility: "Public after approval", invite: "4/4 accepted", webhook: "정상", next: "공개 검토", status: "good" }
];

export const staffQueue = [
  { team: "Green Merge", issue: "보고서 링크 누락", state: "보완 요청 전", detail: "Repo 정상, 동의 완료", action: "보완 요청" },
  { team: "Patch Notes", issue: "GitHub ID 오타 의심", state: "Repo 실패", detail: "초대 실패 3회", action: "로그 확인" },
  { team: "Campus Kernel", issue: "공개 문구 검토", state: "승인 대기", detail: "활동 지표 수집 완료", action: "승인" }
];

export const archiveProjects = [
  { name: "Campus Kernel", track: "해커톤", repo: "github.com/jnu-oss/campus-kernel", commits: 126, prs: 18, stars: 34, state: "공개 승인" },
  { name: "Data Bloom", track: "캡스톤", repo: "github.com/jnu-oss/data-bloom", commits: 94, prs: 12, stars: 21, state: "공개 승인" },
  { name: "Merge Mate", track: "비교과", repo: "github.com/jnu-oss/merge-mate", commits: 58, prs: 7, stars: 12, state: "문구 검토" }
];

export const opsCards = [
  ["GitHub API", "4,820 / 5,000 remaining", "정상"],
  ["Webhook delivery", "98.2% success, 3 retry", "관찰"],
  ["Backfill queue", "7 jobs, 평균 2분 18초", "대기"],
  ["Public policy", "승인 프로젝트와 활동량만 공개", "잠김"],
  ["Staff fallback", "학교 메일 magic link", "활성"],
  ["Audit log", "오늘 31 events", "정상"]
];

export const forceRows = [
  { rank: 1, name: "Campus Kernel", score: 92 },
  { rank: 2, name: "Green Merge", score: 86 },
  { rank: 3, name: "Data Bloom", score: 78 }
];

export const studentWorks = [
  { title: "Campus Kernel", type: "해커톤 repo", stat: "126 commits · 18 PR", state: "공개 승인" },
  { title: "OSS 회고 보고서", type: "보고서 링크", stat: "보완 완료", state: "검토 대기" },
  { title: "Data Bloom 발표자료", type: "발표자료", stat: "Drive link", state: "제출 완료" }
];
