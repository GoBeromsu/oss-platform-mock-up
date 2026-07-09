import { personas, roleRoutes, routeMeta, sidebarRoutes } from "../data.js";
import { Button, cls } from "./ui.jsx";

export function Shell({ active, setRoute, role, chooseRole, toast, logout }) {
  const nav = sidebarRoutes[role] || sidebarRoutes["학생"];
  const hasSettings = role !== "외부인";

  return (
    <aside className="sidebar">
      <div className="sidebar-main">
        <button className="brand" type="button" onClick={() => setRoute(roleRoutes[role])}>
          <span className="brand-mark">OSS</span>
          <span>
            <strong>JNU OSS Platform</strong>
            <small>PRD v0.2 React mockup</small>
          </span>
        </button>

        <div className="role-switch" role="group" aria-label="역할 선택">
          {personas.map((persona) => (
            <button key={persona.label} className={cls(role === persona.label && "active")} type="button" onClick={() => chooseRole(persona.label)}>
              {persona.label}
            </button>
          ))}
        </div>

        <nav className="nav-list" aria-label={`${role} 목업 화면`}>
          {nav.map((route) => (
            <button
              key={route.id}
              className={cls("nav-item", active === route.id && "active")}
              type="button"
              onClick={() => setRoute(route.id)}
              aria-current={active === route.id ? "page" : undefined}
            >
              <span>
                <small>{route.group}</small>
                <strong>{route.label}</strong>
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-note">
          <strong>공개 원칙</strong>
          <p>평가, 성적, FORCE 근거, 마일리지와 장학/시상 판단은 public 화면에서 제외합니다.</p>
        </div>
        <div className="footer-actions">
          {hasSettings ? (
            <button className={cls("footer-action", active === "settings" && "active")} type="button" onClick={() => setRoute("settings")}>
              설정
            </button>
          ) : null}
          <button className="footer-action" type="button" onClick={logout}>
            로그아웃
          </button>
        </div>
        <div className={cls("toast", toast && "show")} aria-live="polite">
          {toast || "상태 대기"}
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ active, role, setRoute }) {
  const route = routeMeta[active] || routeMeta[roleRoutes[role]];
  const actions = {
    학생: [
      ["신청하기", "intake", "primary"],
      ["Repo 상태", "repo", "secondary"]
    ],
    교직원: [
      ["대회 관리", "staff-competitions", "primary"],
      ["검토 큐", "staff-review", "secondary"]
    ],
    관리자: [
      ["운영 콘솔", "ops", "primary"],
      ["공개 정책", "public", "secondary"]
    ],
    외부인: [
      ["Archive 보기", "public", "primary"],
      ["대회 둘러보기", "competitions", "secondary"]
    ]
  }[role] || [];

  return (
    <header className="topbar">
      <div>
        <p className="route-label">{role} view / {route.group}</p>
        <h1>{route.label}</h1>
      </div>
      <div className="top-actions">
        {actions.map(([label, routeId, variant]) => (
          <Button key={label} variant={variant} route={routeId} setRoute={setRoute}>
            {label}
          </Button>
        ))}
      </div>
    </header>
  );
}
