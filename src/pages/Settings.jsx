import { Badge, Button, Panel } from "../components/ui.jsx";

export default function Settings({ role, setToast }) {
  const copy = {
    학생: ["GitHub 계정", "@jnu-student", "내 repo와 제출 알림을 받습니다."],
    교직원: ["교직원 fallback", "school mail magic link", "검토 큐, Force 지표, 대회 폼 운영 알림을 받습니다."],
    관리자: ["관리자 권한", "GitHub App owner", "API, webhook, 공개 정책 변경 로그를 관리합니다."],
    외부인: ["공개 archive 보기", "read-only visitor", "승인 프로젝트와 공개 활동량만 확인합니다."]
  }[role] || ["계정", "mock user", "설정 화면"];

  return (
    <div className="split">
      <Panel title={`${role} 설정`} eyebrow="Settings">
        <div className="form-grid">
          <label>
            <span>{copy[0]}</span>
            <input value={copy[1]} readOnly />
          </label>
          <label>
            <span>알림</span>
            <select value="중요 이벤트만" onChange={() => {}}>
              <option>중요 이벤트만</option>
              <option>모든 이벤트</option>
              <option>끄기</option>
            </select>
          </label>
          <label className="full">
            <span>역할 설명</span>
            <textarea value={copy[2]} readOnly />
          </label>
        </div>
        <div className="inline-actions">
          <Button variant="primary" onClick={() => setToast(`${role} 설정 저장 mock`)}>설정 저장</Button>
        </div>
      </Panel>

      <Panel title="접근 가능한 데이터" eyebrow="Boundary">
        <ul className="boundary-list">
          <li><Badge tone="good">허용</Badge>{role === "외부인" ? "승인 프로젝트와 공개 활동량" : "역할에 필요한 운영 데이터"}</li>
          <li><Badge tone="risk">차단</Badge>공개 금지 개인정보와 공식 평가 결정 근거</li>
          <li><Badge tone="info">Mock</Badge>이 화면은 실제 인증/저장 API를 호출하지 않습니다.</li>
        </ul>
      </Panel>
    </div>
  );
}
