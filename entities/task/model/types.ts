export interface Task {
    id: string;
    title: string;
    description?: string;
    status: 'todo' | 'in-progress' | 'done' | 'backlog';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    projectId?: string;
    tags: string[];
}

export type TaskStatus = Task['status'];
export type TaskPriority = Task['priority'];

export interface TaskCreateDTO {
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    projectId?: string;
    tags?: string[];
}

export interface TaskUpdateDTO extends Partial<TaskCreateDTO> {
    id: string;
}