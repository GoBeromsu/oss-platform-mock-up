import { opsCards } from "../data.js";
import { Badge, Button, Panel } from "../components/ui.jsx";

export default function Ops({ setRoute, setToast }) {
  return (
    <div className="screen-grid">
      <Panel title="관리자 운영 콘솔" eyebrow="Admin/Ops">
        <div className="ops-grid">
          {opsCards.map(([title, value, state]) => (
            <article key={title} className="ops-card">
              <span>{title}</span>
              <strong>{value}</strong>
              <Badge tone={state === "정상" || state === "활성" ? "good" : state === "대기" ? "warn" : "info"}>{state}</Badge>
            </article>
          ))}
        </div>
      </Panel>

      <div className="split">
        <Panel title="공개 및 권한 정책" eyebrow="Policy">
          <div className="form-grid">
            <label>
              <span>Staff Login Fallback</span>
              <select value="학교 메일 magic link" onChange={() => {}}>
                <option>학교 메일 magic link</option>
                <option>OTP</option>
                <option>관리자 초대</option>
              </select>
            </label>
            <label>
              <span>공개 정책</span>
              <select value="승인 프로젝트와 활동량만 공개" onChange={() => {}}>
                <option>승인 프로젝트와 활동량만 공개</option>
                <option>archive만 공개</option>
              </select>
            </label>
            <label className="full">
              <span>Release gate 메모</span>
              <textarea value="Privacy/Security Owner와 GitHub Org Admin 실명 확정 전 production shortcut 금지" readOnly />
            </label>
          </div>
          <div className="inline-actions">
            <Button variant="primary" route="public" setRoute={setRoute} onClick={() => setToast("공개 정책 저장 mock")}>정책 저장</Button>
            <Button route="repo" setRoute={setRoute}>repo 상태</Button>
          </div>
        </Panel>

        <Panel title="운영 체크리스트" eyebrow="Release">
          <ul className="boundary-list">
            <li><Badge tone="good">확인</Badge>API rate limit과 webhook retry 기준</li>
            <li><Badge tone="warn">필요</Badge>운영 owner와 개인정보 책임자 확정</li>
            <li><Badge tone="risk">금지</Badge>공개 정책 없이 repo를 public으로 자동 전환</li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
