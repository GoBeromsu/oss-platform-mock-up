import { useState } from "react";
import { Badge, Button, Panel, cls } from "../components/ui.jsx";

export default function CompetitionManager({ competitions, setCompetitions, setToast }) {
  const emptyDraft = { title: "AI 해커톤 2026", due: "D-21", track: "해커톤", form: "팀 정보, GitHub ID, repo 요청, 공개 동의" };
  const [draft, setDraft] = useState(emptyDraft);
  const [editingId, setEditingId] = useState("");

  const updateDraft = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const resetDraft = () => {
    setDraft(emptyDraft);
    setEditingId("");
  };
  const saveCompetition = () => {
    const title = draft.title.trim();
    if (!title) {
      setToast("대회명을 입력하세요");
      return;
    }

    if (editingId) {
      setCompetitions((items) => items.map((item) => (item.id === editingId ? { ...item, ...draft, title } : item)));
      setToast(`${title} 수정 저장`);
    } else {
      setCompetitions((items) => [{
        id: `competition-${Date.now()}`,
        title,
        state: "신청 준비",
        due: draft.due,
        teams: 0,
        track: draft.track,
        year: "2026",
        form: draft.form,
        route: "intake"
      }, ...items]);
      setToast(`${title} 대회 생성`);
    }
    resetDraft();
  };
  const editCompetition = (competition) => {
    setEditingId(competition.id);
    setDraft({ title: competition.title, due: competition.due, track: competition.track, form: competition.form });
    setToast(`${competition.title} 수정 모드`);
  };
  const archiveCompetition = (competition) => {
    setCompetitions((items) => items.map((item) => (item.id === competition.id ? { ...item, state: "종료", due: "종료" } : item)));
    setToast(`${competition.title} archive 처리`);
  };
  const deleteCompetition = (competition) => {
    setCompetitions((items) => items.filter((item) => item.id !== competition.id));
    setToast(`${competition.title} 삭제`);
    if (editingId === competition.id) resetDraft();
  };

  return (
    <div className="screen-grid">
      <Panel title={editingId ? "대회 신청 폼 수정" : "대회 신청 폼 생성"} eyebrow="Staff CRUD" ariaLabel="대회 신청 폼 관리">
        <div className="form-grid">
          <label>
            <span>대회명</span>
            <input value={draft.title} onChange={(event) => updateDraft("title", event.target.value)} />
          </label>
          <label>
            <span>마감</span>
            <input value={draft.due} onChange={(event) => updateDraft("due", event.target.value)} />
          </label>
          <label>
            <span>트랙</span>
            <select value={draft.track} onChange={(event) => updateDraft("track", event.target.value)}>
              {["해커톤", "캡스톤", "비교과", "공모전"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="full">
            <span>신청 폼 필드</span>
            <textarea value={draft.form} onChange={(event) => updateDraft("form", event.target.value)} />
          </label>
        </div>
        <div className="inline-actions">
          <Button variant="primary" onClick={saveCompetition}>{editingId ? "대회 수정 저장" : "대회 생성"}</Button>
          <Button onClick={resetDraft}>초기화</Button>
        </div>
      </Panel>

      <Panel title="운영 중인 대회" eyebrow="Competition Cards" ariaLabel="교직원 대회 CRUD 목록">
        <div className="program-grid">
          {competitions.map((competition) => (
            <article key={competition.id} className={cls("program-card", competition.state === "종료" && "muted-card")}>
              <div className="program-art" aria-hidden="true" />
              <div className="row-between">
                <strong>{competition.title}</strong>
                <Badge tone={competition.state === "종료" ? "neutral" : "info"}>{competition.state}</Badge>
              </div>
              <p>{competition.track} / {competition.due} / {competition.teams}팀 / {competition.form}</p>
              <div className="inline-actions">
                <Button variant="secondary" onClick={() => editCompetition(competition)} ariaLabel={`${competition.title} 수정`}>수정</Button>
                <Button variant="ghost" onClick={() => archiveCompetition(competition)} ariaLabel={`${competition.title} archive`}>Archive</Button>
                <Button variant="ghost" onClick={() => deleteCompetition(competition)} ariaLabel={`${competition.title} 삭제`}>삭제</Button>
              </div>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  );
}
