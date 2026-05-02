import { useEffect, useState } from 'react';
import { AppConfig } from '../../config/appConfig';

interface LoadingScreenProps {
  durationMs: number;
}

export function LoadingScreen({ durationMs }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = 50;
    const step = (100 * interval) / durationMs;
    const timer = window.setInterval(() => {
      setProgress((current) => Math.min(100, current + step));
    }, interval);

    return () => window.clearInterval(timer);
  }, [durationMs]);

  return (
    <div className="loading-shell">
      <div className="loading-card">
        <div className="loading-brand">UK Data Science Student Hub</div>
        <div className="loading-copy">{AppConfig.loadingMessage}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="loading-footer">Loading {Math.round(progress)}%</div>
      </div>
    </div>
  );
}
