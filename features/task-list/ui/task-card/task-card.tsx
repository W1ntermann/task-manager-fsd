import { Task } from 'entities/task';
import { Card } from 'shared/ui/card';
import { Badge } from 'shared/ui/badge';
import { format } from 'date-fns';
import { Calendar, Clock, Edit2, Trash2, Tag } from 'lucide-react';

export interface TaskCardProps {
    task: Task;
    onEdit?: (task: Task) => void;
    onDelete?: (id: string) => void;
}

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
    const statusVariantMap = {
        todo: 'secondary' as const,
        'in-progress': 'default' as const,
        done: 'success' as const,
        backlog: 'outline' as const,
    };

    const priorityColors = {
        low: 'text-green-600 bg-green-50 border-green-200',
        medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
        high: 'text-orange-600 bg-orange-50 border-orange-200',
        urgent: 'text-red-600 bg-red-50 border-red-200',
    };

    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

    return (
        <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start">
                <div className="flex-1">

                    <div className="mb-4">
                        <h3 className="font-bold text-lg text-gray-900 mb-1">
                            {task.title}
                        </h3>
                        {task.description && (
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {task.description}
                            </p>
                        )}
                    </div>


                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        <Badge
                            variant={statusVariantMap[task.status]}
                            className="px-3 py-1"
                        >
                            {task.status.replace('-', ' ')}
                        </Badge>

                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${priorityColors[task.priority]}`}>
                            {task.priority} priority
                        </div>

                        {isOverdue && (
                            <Badge variant="destructive" className="animate-pulse">
                                Overdue
                            </Badge>
                        )}
                    </div>

                    {task.tags.length > 0 && (
                        <div className="flex items-center gap-2 mb-4">
                            <Tag className="w-4 h-4 text-gray-400" />
                            <div className="flex flex-wrap gap-1">
                                {task.tags.map(tag => (
                                    <Badge
                                        key={tag}
                                        variant="outline"
                                        className="text-xs"
                                    >
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-gray-500">
                        {task.dueDate && (
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                <span className={`${isOverdue ? 'text-red-600 font-medium' : ''}`}>
                                    Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
                                </span>
                            </div>
                        )}
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>Created: {format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
                        </div>
                    </div>
                </div>


                <div className="flex gap-1 ml-4">
                    {onEdit && (
                        <button
                            onClick={() => onEdit(task)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit task"
                        >
                            <Edit2 className="w-5 h-5" />
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => onDelete(task.id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete task"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </div>
        </Card>
    );
};