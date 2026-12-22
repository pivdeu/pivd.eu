export interface Project {
  name: string;
  summary: string;
  url?: string;
}

// The projects section stays hidden until there is at least one entry.
export const projects: Project[] = [];
