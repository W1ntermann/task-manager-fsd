'use client';

import { useState } from 'react';
import { Button } from 'shared/ui/button';
import { Badge } from 'shared/ui/badge';
import { X, Plus, Calendar, Tag } from 'lucide-react';
import { TaskCreateDTO } from 'entities/task';

export interface TaskFormProps {
    initialData?: Partial<TaskCreateDTO>;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export const TaskForm = ({ initialData, onSuccess, onCancel }: TaskFormProps) => {
    const [formData, setFormData] = useState<TaskCreateDTO>({
        title: initialData?.title || '',
        description: initialData?.description || '',
        status: initialData?.status || 'todo',
        priority: initialData?.priority || 'medium',
        tags: initialData?.tags || [],
        ...initialData,
    });

    const [tagInput, setTagInput] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Імітація запиту
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log('Form submitted:', formData);

            // Тут буде: await taskApi.create(formData);

            onSuccess?.();
        } catch (error) {
            console.error('Failed to create task:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const addTag = () => {
        if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
            setFormData({
                ...formData,
                tags: [...(formData.tags || []), tagInput.trim()],
            });
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setFormData({
            ...formData,
            tags: formData.tags?.filter(tag => tag !== tagToRemove) || [],
        });
    };

    const priorityOptions = [
        { value: 'low', label: 'Low', color: 'text-green-600 bg-green-50' },
        { value: 'medium', label: 'Medium', color: 'text-yellow-600 bg-yellow-50' },
        { value: 'high', label: 'High', color: 'text-orange-600 bg-orange-50' },
        { value: 'urgent', label: 'Urgent', color: 'text-red-600 bg-red-50' },
    ];

    const statusOptions = [
        { value: 'todo', label: 'To Do', color: 'text-gray-600 bg-gray-50' },
        { value: 'in-progress', label: 'In Progress', color: 'text-blue-600 bg-blue-50' },
        { value: 'done', label: 'Done', color: 'text-green-600 bg-green-50' },
        { value: 'backlog', label: 'Backlog', color: 'text-purple-600 bg-purple-50' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder="What needs to be done?"
                />
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                </label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none min-h-[120px] resize-none"
                    placeholder="Describe the task in detail..."
                />
            </div>

            {/* Status & Priority Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Status */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {statusOptions.map((status) => (
                            <button
                                key={status.value}
                                type="button"
                                onClick={() => setFormData({ ...formData, status: status.value as any })}
                                className={`p-3 rounded-lg border-2 text-center transition-all ${
                                    formData.status === status.value
                                        ? `${status.color} border-current font-semibold`
                                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                {status.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Priority */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Priority
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {priorityOptions.map((priority) => (
                            <button
                                key={priority.value}
                                type="button"
                                onClick={() => setFormData({ ...formData, priority: priority.value as any })}
                                className={`p-3 rounded-lg border-2 text-center transition-all ${
                                    formData.priority === priority.value
                                        ? `${priority.color} border-current font-semibold`
                                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                {priority.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Due Date */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline-block w-4 h-4 mr-2" />
                    Due Date
                </label>
                <div className="relative">
                    <input
                        type="date"
                        value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''}
                        onChange={(e) => setFormData({
                            ...formData,
                            dueDate: e.target.value ? new Date(e.target.value) : undefined
                        })}
                        className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
            </div>

            {/* Tags */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Tag className="inline-block w-4 h-4 mr-2" />
                    Tags
                </label>
                <div className="flex gap-2 mb-3">
                    <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        placeholder="Add a tag and press Enter"
                    />
                    <Button
                        type="button"
                        onClick={addTag}
                        variant="secondary"
                        size="sm"
                        className="whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Tag
                    </Button>
                </div>

                {/* Tags List */}
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                    {formData.tags?.map((tag) => (
                        <Badge
                            key={tag}
                            variant="secondary"
                            className="group pr-1"
                        >
                            {tag}
                            <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-1 text-gray-500 hover:text-red-500 transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                {onCancel && (
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                )}
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-w-[120px]"
                >
                    {isSubmitting ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Creating...
                        </>
                    ) : (
                        'Create Task'
                    )}
                </Button>
            </div>
        </form>
    );
};