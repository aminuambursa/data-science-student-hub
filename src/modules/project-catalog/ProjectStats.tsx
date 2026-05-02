import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

export function ProjectStats() {
  const animatedTotal = useAnimatedNumber(200, 1200);
  const animatedDomains = useAnimatedNumber(4, 1000);
  const animatedInstructor = useAnimatedNumber(1, 800);

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-number">{animatedTotal}</div>
        <div className="stat-label">Project Ideas</div>
        <div className="stat-bar">
          <div className="stat-bar-fill" style={{ width: `${(animatedTotal / 200) * 100}%` }} />
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number">{animatedDomains}</div>
        <div className="stat-label">Learning Domains</div>
        <div className="stat-bar">
          <div className="stat-bar-fill" style={{ width: `${(animatedDomains / 4) * 100}%` }} />
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-number">{animatedInstructor}</div>
        <div className="stat-label">Expert Instructor</div>
        <div className="stat-bar">
          <div className="stat-bar-fill" style={{ width: `${(animatedInstructor / 1) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
