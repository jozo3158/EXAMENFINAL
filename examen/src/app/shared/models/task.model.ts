export interface Task {
    id?: number;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed';
    projectId: number;
    createdAt?: string;
  }
  