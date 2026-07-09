import { forceRows, studentWorks } from "../data.js";
import { Badge, Button, Panel, cls } from "./ui.jsx";

export function CompetitionCards({ competitions, role, setRoute }) {
  const staffRole = role === "교직원" || role === "관리자";
  const publicRole = role === "외부인";

  return (
    <Panel title="대회 카드 그리드" eyebrow="Competition Selection" ariaLabel="대회 카드 그리드">
      <div className="program-grid">
        {competitions.map((competition) => (
          <article key={competition.id} className="program-card">
            <div className="program-art" aria-hidden="true" />
            <div>
              <div className="row-between">
                <strong>{competition.title}</strong>
                <Badge tone={competition.state === "종료" ? "neutral" : "info"}>{competition.due}</Badge>
              </div>
              <p>{competition.state} / {competition.track} / 현재 {competition.teams}팀 참여</p>
              <p>{competition.form}</p>
              <Button
                variant={staffRole || publicRole ? "secondary" : "primary"}
                route={staffRole ? "staff-competitions" : publicRole ? "public" : competition.route}
                setRoute={setRoute}
              >
                {staffRole ? "관리하기" : publicRole ? "공개 보기" : "신청하기"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Panel>
  );
}

export function ForceLeaderboard({ mode = "staff" }) {
  return (
    <Panel title={mode === "staff" ? "Force 지표 리더보드" : "내 활동 리더보드"} eyebrow={mode === "staff" ? "Internal Staff View" : "Student Activity"}>
      <div className="ranking">
        {forceRows.map((row) => (
          <div key={row.name} className={cls("rank-row", mode === "student" && row.name === "Campus Kernel" && "mine")}>
            <span>#{row.rank}</span>
            <strong>{row.name}</strong>
            <div className="bar">
              <i style={{ width: `${row.score}%` }} />
            </div>
            <em>{mode === "staff" ? `${row.score} FORCE` : `${row.score} activity`}</em>
          </div>
        ))}
      </div>
      <p className="caveat">
        {mode === "staff"
          ? "교직원 내부 운영 화면입니다. FORCE 산정 근거와 평가는 public archive로 전파하지 않습니다."
          : "학생 화면은 내 활동 위치와 올해 작업물을 함께 보여줍니다. 공개 순위나 성적 판단 화면이 아닙니다."}
      </p>
    </Panel>
  );
}

export function WorkArchive() {
  return (
    <Panel title="내 올해 작업물" eyebrow="2026 Works">
      <div className="work-grid">
        {studentWorks.map((work) => (
          <article key={work.title} className="work-card">
            <div className="row-between">
              <strong>{work.title}</strong>
              <Badge tone={work.state.includes("승인") ? "good" : "warn"}>{work.state}</Badge>
            </div>
            <p>{work.type}</p>
            <span>{work.stat}</span>
          </article>
        ))}
      </div>
    </Panel>
  );
}
