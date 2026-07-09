import { featureRows, journey } from "../data.js";
import { DataTable, Panel } from "../components/ui.jsx";

export default function Overview({ setRoute }) {
  return (
    <div className="screen-grid">
      <Panel title="한 페이지에서 보는 사용자 여정" eyebrow="User Journey">
        <div className="journey">
          {journey.map(([step, title, text], index) => (
            <button
              key={step}
              className="journey-step"
              type="button"
              onClick={() => setRoute(["student-dashboard", "student-dashboard", "competitions", "intake", "repo", "staff-review", "public"][index])}
            >
              <span>{step}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </button>
          ))}
        </div>
      </Panel>
      <Panel title="PRD 기능 커버리지" eyebrow="Scope">
        <DataTable columns={["우선순위", "기능", "목업 커버리지"]} rows={featureRows} />
      </Panel>
    </div>
  );
}
