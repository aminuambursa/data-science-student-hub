import { ProjectSummary } from '../../types';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

interface ProjectCardProps {
  project: ProjectSummary;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const animatedDuration = useAnimatedNumber(project.durationWeeks, 600);

  const difficultyColor = {
    beginner: '#62d4ff',
    intermediate: '#7fb4ff',
    advanced: '#ff7b54',
  }[project.difficulty];

  return (
    <article className="project-card">
      <div className="project-header">
        <div className="project-pill" style={{ borderColor: difficultyColor, color: difficultyColor }}>
          {project.domain}
        </div>
        <div
          className="difficulty-badge"
          style={{ backgroundColor: difficultyColor }}
        >
          {project.difficulty}
        </div>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-footer">
        <div className="meta-item">
          <span className="meta-label">Duration</span>
          <span className="meta-value">{animatedDuration} week{animatedDuration > 1 ? 's' : ''}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Instructor</span>
          <span className="meta-value">{project.instructor}</span>
        </div>
      </div>
    </article>
  );
}
