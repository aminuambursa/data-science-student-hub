import { useEffect, useMemo, useState } from 'react';
import { AppConfig } from './config/appConfig';
import { LoadingScreen } from './modules/loading/LoadingScreen';
import { ProjectCatalog } from './modules/project-catalog/ProjectCatalog';
import { ProjectSummary } from './modules/project-catalog/types';
import { projectRepository } from './modules/services/projectService';
import { AppLayout } from './modules/layout/AppLayout';
import { DifficultyLevel, DomainArea } from './types';

const LOADING_DURATION_MS = 5000;
const domainOptions: Array<'All' | DomainArea> = ['All', 'Data Science', 'Data Analytics', 'Data Engineering', 'Cybersecurity'];
const difficultyOptions: Array<'All' | DifficultyLevel> = ['All', 'beginner', 'intermediate', 'advanced'];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<'All' | DomainArea>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const loadTimer = window.setTimeout(() => setIsLoading(false), LOADING_DURATION_MS);
    return () => window.clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    projectRepository.getAllProjects().then(setProjects);
  }, []);

  const content = useMemo(
    () => (
      <AppLayout title={AppConfig.appName} subtitle={AppConfig.appTagline}>
        <ProjectCatalog
          projects={projects}
          searchText={searchText}
          selectedDomain={selectedDomain}
          selectedDifficulty={selectedDifficulty}
          domainOptions={domainOptions}
          difficultyOptions={difficultyOptions}
          onSearchTextChange={setSearchText}
          onDomainChange={setSelectedDomain}
          onDifficultyChange={setSelectedDifficulty}
        />
      </AppLayout>
    ),
    [projects, searchText, selectedDomain, selectedDifficulty]
  );

  return isLoading ? <LoadingScreen durationMs={LOADING_DURATION_MS} /> : content;
}

export default App;
