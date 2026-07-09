import { ForceLeaderboard, WorkArchive } from "../components/domain.jsx";

export default function StudentWorksPage() {
  return (
    <div className="screen-grid">
      <WorkArchive />
      <ForceLeaderboard mode="student" />
    </div>
  );
}
