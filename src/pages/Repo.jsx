import { repos } from "../data.js";
import { Badge, Button, DataTable, Panel, cls } from "../components/ui.jsx";

export default function Repo({ setRoute }) {
  return (
    <div className="screen-grid">
      <Panel title="Repository provisioning 상태" eyebrow="GitHub Org" action={<Button variant="primary" route="ops" setRoute={setRoute}>운영 로그</Button>}>
        <DataTable
          columns={["팀", "repo", "visibility", "invite", "webhook", "다음 액션"]}
          rows={repos.map((repo) => [
            repo.team,
            <code key={`${repo.team}-repo`}>{repo.repo}</code>,
            repo.visibility,
            repo.invite,
            <Badge key={`${repo.team}-badge`} tone={repo.status === "good" ? "good" : repo.status === "risk" ? "risk" : "warn"}>{repo.webhook}</Badge>,
            repo.next
          ])}
        />
      </Panel>

      <div className="split">
        <Panel title="운영 실패를 숨기지 않는 이유" eyebrow="Risk Control">
          <p>Repo 생성, 초대, webhook 실패 사유를 팀 단위로 노출해 교직원이 보완 요청을 정확히 보낼 수 있게 합니다.</p>
          <div className="inline-actions">
            <Button route="staff-review" setRoute={setRoute}>검토 큐</Button>
            <Button route="public" setRoute={setRoute}>공개 후보</Button>
          </div>
        </Panel>
        <Panel title="Mock webhook timeline" eyebrow="Activity">
          <div className="timeline">
            {["Repo created", "Invite sent", "Webhook registered", "Public approval pending"].map((item, index) => (
              <div key={item} className={cls("timeline-item", index < 3 && "complete")}>
                <span />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
