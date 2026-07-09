import { journey } from "../data.js";
import { CompetitionCards } from "../components/domain.jsx";
import { Panel } from "../components/ui.jsx";

export default function CompetitionsPage({ competitions, role, setRoute }) {
  return (
    <div className="screen-grid">
      <CompetitionCards competitions={competitions} role={role} setRoute={setRoute} />
      <Panel title="대회 선택 이후 흐름" eyebrow="Next Userflow">
        <div className="journey">
          {journey.slice(3, 7).map(([step, title, text]) => (
            <div key={step} className="journey-step">
              <span>{step}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
