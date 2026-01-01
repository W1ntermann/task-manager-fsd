import { Task, TaskCreateDTO, TaskUpdateDTO } from '../model/types';

const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Initialize FSD project',
        description: 'Set up FSD architecture with Next.js 14',
        status: 'done',
        priority: 'high',
        dueDate: new Date('2024-01-15'),
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-12'),
        userId: 'user1',
        tags: ['setup', 'architecture'],
    },
    {
        id: '2',
        title: 'Create Task entity',
        description: 'Implement Task model, types and API layer',
        status: 'in-progress',
        priority: 'medium',
        dueDate: new Date('2024-01-20'),
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-12'),
        userId: 'user1',
        tags: ['development', 'entity'],
    },
    {
        id: '3',
        title: 'Add authentication',
        description: 'Implement NextAuth.js with Google and GitHub',
        status: 'todo',
        priority: 'high',
        createdAt: new Date('2024-01-13'),
        updatedAt: new Date('2024-01-13'),
        userId: 'user1',
        tags: ['auth', 'security'],
    },
];

export const taskApi = {
    getAll: async (): Promise<Task[]> => {
        await new Promise(resolve => setTimeout(resolve, 300)); // Імітація затримки
        return [...mockTasks];
    },

    getById: async (id: string): Promise<Task | null> => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return mockTasks.find(task => task.id === id) || null;
    },

    create: async (data: TaskCreateDTO): Promise<Task> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const newTask: Task = {
            ...data,
            id: Date.now().toString(),
            status: data.status || 'todo',
            priority: data.priority || 'medium',
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: 'user1',
            tags: data.tags || [],
        };
        mockTasks.push(newTask);
        return newTask;
    },

    update: async ({ id, ...data }: TaskUpdateDTO): Promise<Task | null> => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const index = mockTasks.findIndex(task => task.id === id);
        if (index === -1) return null;

        const updatedTask = {
            ...mockTasks[index],
            ...data,
            updatedAt: new Date(),
        };
        mockTasks[index] = updatedTask;
        return updatedTask;
    },
    delete: async (id: string): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const index = mockTasks.findIndex(task => task.id === id);
        if (index === -1) return false;
        mockTasks.splice(index, 1);
        return true;
    },

    getByStatus: async (status: Task['status']): Promise<Task[]> => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return mockTasks.filter(task => task.status === status);
    },
};