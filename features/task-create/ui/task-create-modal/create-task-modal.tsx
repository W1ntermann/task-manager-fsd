'use client';

import { Button } from 'shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from 'shared/ui/card';
import { X } from 'lucide-react';
import { TaskForm } from '../task-form/task-form';
import { useEffect } from 'react';

export interface CreateTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export const CreateTaskModal = ({ isOpen, onClose, onSuccess }: CreateTaskModalProps) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSuccess = () => {
        onClose();
        onSuccess?.();
    };

    return (
        <div className="fixed inset-0 z-50">
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <Card className="w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl border-0">
                        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle className="text-2xl text-gray-900">
                                        Create New Task
                                    </CardTitle>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Add details for your new task
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={onClose}
                                    className="h-10 w-10 p-0 rounded-full hover:bg-white/50"
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                        </CardHeader>

                        <CardContent className="p-6 overflow-y-auto max-h-[60vh]">
                            <TaskForm
                                onSuccess={handleSuccess}
                                onCancel={onClose}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};