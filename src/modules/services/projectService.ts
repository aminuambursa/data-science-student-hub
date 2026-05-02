import { ProjectSummary } from '../../types';
import { projectCatalog } from '../data/projectCatalog';

/**
 * Project repository holds data retrieval logic for the project catalog.
 * It is a thin abstraction that supports swapping the data source later
 * (mock data -> API -> database) without changing UI modules.
 */
export const projectRepository = {
  getAllProjects: async (): Promise<ProjectSummary[]> => {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        resolve(projectCatalog);
      }, 250);
    });
  },
};
