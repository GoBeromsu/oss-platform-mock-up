import { initialCompetitions, journey, personas } from "../data.js";
import { Badge, Panel } from "../components/ui.jsx";

export default function Landing({ enterPersona }) {
  return (
    <main className="auth-page landing-page">
      <section className="auth-hero landing-hero" aria-labelledby="landing-title">
        <div className="auth-symbol" aria-hidden="true">
          <span>OSS</span>
        </div>
        <div className="auth-copy">
          <p className="auth-kicker">JNU OSS Platform</p>
          <h1 id="landing-title">GitHub 기반 OSS 활동을 신청부터 공개 archive까지 연결합니다</h1>
          <p>현재 목업은 실제 OAuth나 API를 호출하지 않습니다. 아래 persona를 선택해 각 사용자 흐름이 어떤 대시보드로 분리되는지 확인합니다.</p>

          <div className="auth-actions">
            <button className="auth-login-button" type="button" onClick={() => enterPersona("학생")}>
              <span className="auth-button-mark" aria-hidden="true">GH</span>
              <span>GitHub 계정으로 로그인</span>
            </button>

            <div className="persona-entry" aria-label="persona userflow entry">
              {personas.map((persona) => (
                <button key={persona.label} type="button" onClick={() => enterPersona(persona.label)}>
                  <strong>{persona.label}</strong>
                  <span>{persona.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="auth-note">
            <strong>Mock flow</strong>
            <span>GitHub login CTA 아래에서 학생, 교직원, 관리자, 외부인 userflow를 직접 시작합니다.</span>
          </div>
        </div>
      </section>

      <section className="landing-section" aria-label="서비스 흐름">
        <div className="section-heading">
          <p className="eyebrow">Service Flow</p>
          <h2>응축된 기능을 userflow 단위 페이지로 펼칩니다</h2>
        </div>
        <div className="journey">
          {journey.map(([step, title, text]) => (
            <div key={step} className="journey-step">
              <span>{step}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-section landing-split" aria-label="역할과 공개 경계">
        <Panel title="역할별 대시보드 시작점" eyebrow="Personas">
          <div className="role-cards">
            {personas.map((persona) => (
              <button key={persona.label} className="role-card" type="button" onClick={() => enterPersona(persona.label)}>
                <strong>{persona.label}</strong>
                <span>{persona.text}</span>
              </button>
            ))}
          </div>
        </Panel>

        <Panel title="공개 데이터 경계" eyebrow="Privacy">
          <ul className="boundary-list">
            <li><Badge tone="good">공개</Badge>승인 프로젝트, repo 링크, commit, PR, star</li>
            <li><Badge tone="risk">비공개</Badge>개인정보, 평가, 성적, FORCE 산정 근거</li>
            <li><Badge tone="info">원칙</Badge>GitHub를 대체하지 않고 운영 레이어만 제공</li>
          </ul>
        </Panel>
      </section>

      <section className="landing-section" aria-label="대회와 공개 archive 미리보기">
        <div className="section-heading">
          <p className="eyebrow">Preview</p>
          <h2>대회 카드, repo, review, archive가 같은 데이터 흐름을 공유합니다</h2>
        </div>
        <div className="program-grid">
          {initialCompetitions.map((competition) => (
            <article key={competition.id} className="program-card">
              <div className="program-art" aria-hidden="true" />
              <div className="row-between">
                <strong>{competition.title}</strong>
                <Badge tone="info">{competition.due}</Badge>
              </div>
              <p>{competition.state} / {competition.teams}팀 참여 / {competition.form}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
