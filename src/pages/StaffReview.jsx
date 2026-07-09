import { useMemo } from "react";
import { staffQueue } from "../data.js";
import { Badge, Button, Panel, cls } from "../components/ui.jsx";

export default function StaffReview({ setRoute, filter, setFilter, setToast }) {
  const filtered = useMemo(() => {
    if (filter === "전체") return staffQueue;
    if (filter === "보완") return staffQueue.filter((item) => item.action === "보완 요청");
    return staffQueue.filter((item) => item.state.includes("승인"));
  }, [filter]);

  return (
    <div className="screen-grid">
      <Panel
        title="교직원 검토 큐"
        eyebrow="Staff Operations"
        action={
          <div className="segment">
            {["전체", "보완", "승인"].map((item) => (
              <button key={item} className={cls(filter === item && "active")} type="button" onClick={() => { setFilter(item); setToast(`${item} 필터 적용`); }}>
                {item}
              </button>
            ))}
          </div>
        }
      >
        <div className="queue">
          {filtered.map((item) => (
            <article key={item.team} className="queue-row">
              <div>
                <div className="row-between">
                  <strong>{item.team}</strong>
                  <Badge tone={item.state.includes("실패") ? "risk" : item.state.includes("승인") ? "good" : "warn"}>{item.state}</Badge>
                </div>
                <p>{item.issue} / {item.detail}</p>
              </div>
              <div className="inline-actions">
                <Button route={item.action === "승인" ? "public" : "intake"} setRoute={setRoute} onClick={() => setToast(`${item.team}: ${item.action}`)}>{item.action}</Button>
                <Button variant="ghost" route="repo" setRoute={setRoute}>repo</Button>
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <Panel title="검토 결정 로그" eyebrow="Audit">
        <div className="audit-list">
          {["18:03 Green Merge 보완 요청 생성", "17:52 Campus Kernel 공개 후보 전환", "17:41 Webhook failure 3건 재시도 등록"].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </Panel>
    </div>
  );
}
