import { ReactNode } from 'react';

interface AppLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AppLayout({ title, subtitle, children }: AppLayoutProps) {
  return (
    <div className="app-shell">
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Learning pathway for UK data science students</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </header>
      <main className="content-panel">{children}</main>
    </div>
  );
}
