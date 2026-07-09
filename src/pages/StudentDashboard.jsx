import { CompetitionCards, ForceLeaderboard, WorkArchive } from "../components/domain.jsx";
import { Metrics, Panel, cls } from "../components/ui.jsx";

export default function StudentDashboard({ competitions, setRoute }) {
  return (
    <div className="screen-grid">
      <Metrics items={[["신청 가능", "3개"], ["내 repo", "2개"], ["보완 요청", "1건"], ["공개 위반", "0건"]]} />
      <CompetitionCards competitions={competitions} role="학생" setRoute={setRoute} />

      <Panel title="내 제출 상태" eyebrow="Submission">
        <div className="status-lane">
          {["신청 완료", "Repo 생성 중", "팀원 초대 2/3", "보고서 링크 필요", "검토 대기"].map((item, index) => (
            <button key={item} className={cls("status-step", index < 2 && "done", index === 3 && "risk")} type="button" onClick={() => setRoute(index < 3 ? "repo" : "intake")}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
            </button>
          ))}
        </div>
      </Panel>

      <div className="split">
        <ForceLeaderboard mode="student" />
        <WorkArchive />
      </div>
    </div>
  );
}
