import { Suspense, lazy, useState } from "react";
import { initialCompetitions, roleRoutes, routeMeta, routeRoles } from "./data.js";
import { Shell, Topbar } from "./components/layout.jsx";

const pages = {
  landing: lazy(() => import("./pages/Landing.jsx")),
  overview: lazy(() => import("./pages/Overview.jsx")),
  "student-dashboard": lazy(() => import("./pages/StudentDashboard.jsx")),
  competitions: lazy(() => import("./pages/CompetitionsPage.jsx")),
  intake: lazy(() => import("./pages/Intake.jsx")),
  repo: lazy(() => import("./pages/Repo.jsx")),
  "student-works": lazy(() => import("./pages/StudentWorksPage.jsx")),
  "staff-dashboard": lazy(() => import("./pages/StaffDashboard.jsx")),
  "staff-competitions": lazy(() => import("./pages/CompetitionManager.jsx")),
  "staff-review": lazy(() => import("./pages/StaffReview.jsx")),
  public: lazy(() => import("./pages/PublicArchive.jsx")),
  "admin-dashboard": lazy(() => import("./pages/AdminDashboard.jsx")),
  ops: lazy(() => import("./pages/Ops.jsx")),
  settings: lazy(() => import("./pages/Settings.jsx"))
};

function scrollTop() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
}

export function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [active, setActive] = useState("student-dashboard");
  const [role, setRole] = useState("학생");
  const [filter, setFilter] = useState("전체");
  const [toast, setToast] = useState("");
  const [competitions, setCompetitions] = useState(initialCompetitions);

  const setRoute = (route) => {
    setActive(route);
    if (routeRoles[route]) setRole(routeRoles[route]);
    const match = routeMeta[route];
    setToast(match ? `${match.label} 화면으로 전환` : "");
    scrollTop();
  };

  const chooseRole = (nextRole) => {
    setRole(nextRole);
    setActive(roleRoutes[nextRole]);
    setToast(`${nextRole} userflow 시작`);
    scrollTop();
  };

  const enterPersona = (nextRole) => {
    setIsEntered(true);
    setRole(nextRole);
    setActive(roleRoutes[nextRole]);
    setToast(`${nextRole} persona mock 진입`);
    scrollTop();
  };

  const logout = () => {
    setIsEntered(false);
    setActive("student-dashboard");
    setRole("학생");
    setToast("로그아웃 mock");
    scrollTop();
  };

  if (!isEntered) {
    const Landing = pages.landing;
    return (
      <Suspense fallback={<main className="loading-state">랜딩 로딩 중</main>}>
        <Landing enterPersona={enterPersona} />
      </Suspense>
    );
  }

  const Page = pages[active] || pages[roleRoutes[role]];
  const currentRoute = routeMeta[active] || routeMeta[roleRoutes[role]];
  const pageProps = {
    active,
    role,
    filter,
    setFilter,
    toast,
    setToast,
    competitions,
    setCompetitions,
    setRoute
  };

  return (
    <div className="app">
      <Shell active={active} setRoute={setRoute} role={role} chooseRole={chooseRole} toast={toast} logout={logout} />
      <main className="workspace" id="main">
        <Topbar active={active} role={role} setRoute={setRoute} />
        <div className="route-state" aria-live="polite">현재 화면: {currentRoute.label}</div>
        <div key={`${role}-${active}`} className="screen">
          <Suspense fallback={<div className="loading-state">페이지 로딩 중</div>}>
            <Page {...pageProps} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
