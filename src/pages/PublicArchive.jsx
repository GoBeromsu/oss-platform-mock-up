import { archiveProjects } from "../data.js";
import { Badge, Button, Panel } from "../components/ui.jsx";

export default function PublicArchive({ setToast }) {
  const approvedProjects = archiveProjects.filter((project) => project.state === "공개 승인");

  return (
    <div className="screen-grid">
      <Panel title="공개 프로젝트 archive" eyebrow="Public Surface" action={<Badge tone="good">개인정보 제외</Badge>}>
        <div className="archive-grid">
          {approvedProjects.map((project) => (
            <article key={project.name} className="archive-card">
              <div className="archive-visual"><span>{project.track}</span></div>
              <div className="row-between">
                <strong>{project.name}</strong>
                <Badge tone="good">{project.state}</Badge>
              </div>
              <code>{project.repo}</code>
              <dl>
                <div><dt>Commits</dt><dd>{project.commits}</dd></div>
                <div><dt>PR</dt><dd>{project.prs}</dd></div>
                <div><dt>Stars</dt><dd>{project.stars}</dd></div>
              </dl>
              <Button variant="ghost" onClick={() => setToast(`${project.name} archive card 선택`)}>상세 미리보기</Button>
            </article>
          ))}
        </div>
      </Panel>

      <Panel title="공개 activity ranking" eyebrow="Visibility, not evaluation">
        <div className="ranking">
          {approvedProjects.map((project, index) => (
            <div key={project.name} className="rank-row">
              <span>#{index + 1}</span>
              <strong>{project.name}</strong>
              <div className="bar"><i style={{ width: `${Math.min(100, project.commits / 1.4)}%` }} /></div>
              <em>{project.commits} commits</em>
            </div>
          ))}
        </div>
        <p className="caveat">이 순위는 공개 GitHub 활동량 visibility입니다. 공식 평가, FORCE, mileage, scholarship, award decisioning에 사용하지 않습니다.</p>
      </Panel>
    </div>
  );
}
