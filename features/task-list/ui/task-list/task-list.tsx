'use client';

import { Task } from 'entities/task';
import { TaskCard } from '../task-card/task-card';

export interface TaskListProps {
    tasks: Task[];
}

export const TaskList = ({ tasks }: TaskListProps) => {
    const handleEdit = (task: Task) => {
        console.log('Edit task:', task);
        // Тут буде логіка редагування
    };

    const handleDelete = async (id: string) => {
        console.log('Delete task:', id);
        // Тут буде логіка видалення
    };

    if (tasks.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No tasks found. Create your first task!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ))}
        </div>
    );
};