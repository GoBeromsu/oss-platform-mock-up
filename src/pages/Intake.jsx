import { Badge, Button, Panel } from "../components/ui.jsx";

export default function Intake({ setRoute, setToast }) {
  const fields = [
    ["팀 이름", "Green Merge"],
    ["대회명/지원사업명", "2026 OSS 해커톤"],
    ["대표 GitHub ID", "green-lead"],
    ["팀원 GitHub ID", "hyewon-dev, minsu-patch"],
    ["Repo 요청", "사업단 org 안에 private repo 생성"],
    ["보고서/발표자료 링크", "https://drive.example/report"]
  ];

  return (
    <div className="split">
      <Panel title="신청/팀 정보 입력" eyebrow="Intake/Form/Consent">
        <div className="form-grid">
          {fields.map(([label, value]) => (
            <label key={label}>
              <span>{label}</span>
              <input value={value} readOnly />
            </label>
          ))}
        </div>
        <label className="checkline">
          <input type="checkbox" checked readOnly />
          <span>개인정보 제공과 공개 범위에 동의했습니다.</span>
        </label>
        <div className="inline-actions">
          <Button variant="primary" route="repo" setRoute={setRoute} onClick={() => setToast("신청서 mock 제출: repo provisioning으로 이동")}>신청서 제출</Button>
          <Button route="student-dashboard" setRoute={setRoute}>내 현황</Button>
        </div>
      </Panel>

      <Panel title="제출 정책" eyebrow="Features Out">
        <ul className="boundary-list">
          <li><Badge tone="good">기본</Badge>보고서, 발표자료, demo URL은 링크-first 제출</li>
          <li><Badge tone="neutral">보류</Badge>무제한 파일 업로드는 저장/스캔/접근 로그 정책 이후 검토</li>
          <li><Badge tone="risk">차단</Badge>공개 금지 정보는 public archive로 전파하지 않음</li>
        </ul>
      </Panel>
    </div>
  );
}
