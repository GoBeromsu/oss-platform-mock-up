import { staffQueue } from "../data.js";
import { ForceLeaderboard } from "../components/domain.jsx";
import { Badge, Button, Metrics, Panel } from "../components/ui.jsx";

export default function StaffDashboard({ setRoute }) {
  return (
    <div className="screen-grid">
      <Metrics items={[["검토 대기", "3건"], ["Repo 실패", "1건"], ["공개 후보", "2팀"], ["폼 초안", "4개"]]} />
      <div className="split">
        <ForceLeaderboard mode="staff" />
        <Panel title="교직원 작업 큐" eyebrow="Today">
          <div className="queue">
            {staffQueue.map((item) => (
              <article key={item.team} className="queue-row">
                <div>
                  <div className="row-between">
                    <strong>{item.team}</strong>
                    <Badge tone={item.state.includes("실패") ? "risk" : item.state.includes("승인") ? "good" : "warn"}>{item.state}</Badge>
                  </div>
                  <p>{item.issue} / {item.detail}</p>
                </div>
                <Button route="staff-review" setRoute={setRoute}>{item.action}</Button>
              </article>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="대회 운영 바로가기" eyebrow="Competition CRUD">
        <p>교직원은 대회 신청 폼을 생성하고, 활성/종료 상태를 관리하며, 제출 검토와 공개 승인 흐름으로 연결합니다.</p>
        <div className="inline-actions">
          <Button variant="primary" route="staff-competitions" setRoute={setRoute}>대회 관리</Button>
          <Button route="repo" setRoute={setRoute}>Repo 실패 확인</Button>
        </div>
      </Panel>
    </div>
  );
}
