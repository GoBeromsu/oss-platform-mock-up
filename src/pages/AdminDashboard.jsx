import { opsCards } from "../data.js";
import { Badge, Button, Metrics, Panel } from "../components/ui.jsx";

export default function AdminDashboard({ setRoute }) {
  return (
    <div className="screen-grid">
      <Metrics items={[["API 잔여량", "4,820"], ["Webhook 성공률", "98.2%"], ["감사 로그", "31건"], ["공개 정책", "잠김"]]} />
      <Panel title="관리자 운영 요약" eyebrow="Admin/Ops">
        <div className="ops-grid">
          {opsCards.slice(0, 4).map(([title, value, state]) => (
            <article key={title} className="ops-card">
              <span>{title}</span>
              <strong>{value}</strong>
              <Badge tone={state === "정상" || state === "활성" ? "good" : state === "대기" ? "warn" : "info"}>{state}</Badge>
            </article>
          ))}
        </div>
      </Panel>
      <div className="inline-actions">
        <Button variant="primary" route="ops" setRoute={setRoute}>운영 콘솔</Button>
        <Button route="settings" setRoute={setRoute}>설정</Button>
      </div>
    </div>
  );
}
