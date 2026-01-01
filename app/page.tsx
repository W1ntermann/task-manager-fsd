'use client';

import { useState, useEffect } from 'react';
import { TaskList } from 'features/task-list';
import { Button } from 'shared/ui/button';
import { CreateTaskModal } from 'features/task-create';
import { taskApi } from 'entities/task';
import { Task } from 'entities/task';
import { PlusCircle, TrendingUp, CheckCircle, Clock } from 'lucide-react';

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);



  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleTaskCreated = () => {
    loadTasks();
  };

  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;

  return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <header className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900">
                    TaskFlow <span className="text-blue-600">Dashboard</span>
                  </h1>
                  <p className="text-gray-600 mt-2 max-w-2xl">
                    Streamline your workflow with our FSD-powered task management system
                  </p>
                </div>
                <Button
                    onClick={() => setIsModalOpen(true)}
                    size="lg"
                    className="shadow-lg hover:shadow-xl transition-shadow"
                >
                  <PlusCircle className="w-5 h-5 mr-2" />
                  New Task
                </Button>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <aside className="lg:col-span-1 space-y-6">
                {/* Quick Stats */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h2 className="font-semibold text-lg mb-6 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
                    Quick Stats
                  </h2>
                  <div className="space-y-5">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                      <div>
                        <p className="text-sm text-gray-600">Total Tasks</p>
                        <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
                      </div>
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Completed</span>
                        <span className="font-semibold text-green-600">
                        {completedTasks}
                      </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">In Progress</span>
                        <span className="font-semibold text-blue-600">
                        {inProgressTasks}
                      </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">To Do</span>
                        <span className="font-semibold text-gray-600">
                        {todoTasks}
                      </span>
                      </div>
                    </div>
                  </div>
                </div>


                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h2 className="font-semibold text-lg mb-6">Quick Actions</h2>
                  <div className="space-y-3">
                    <Button
                        variant="secondary"
                        className="w-full justify-start h-12"
                    >
                      📊 View Analytics
                    </Button>
                    <Button
                        variant="secondary"
                        className="w-full justify-start h-12"
                    >
                      🏷️ Manage Tags
                    </Button>
                    <Button
                        variant="secondary"
                        className="w-full justify-start h-12"
                    >
                      ⚙️ Settings
                    </Button>
                  </div>
                </div>
              </aside>


              <main className="lg:col-span-3">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">All Tasks</h2>
                        <p className="text-gray-600 mt-1">
                          {tasks.length} tasks in your workspace
                        </p>
                      </div>
                      <Button
                          onClick={() => setIsModalOpen(true)}
                          className="shadow-md"
                      >
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Create Task
                      </Button>
                    </div>
                  </div>

                  <div className="p-6">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                          <p className="text-gray-500">Loading your tasks...</p>
                        </div>
                    ) : tasks.length === 0 ? (
                        <div className="text-center py-16">
                          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Clock className="w-8 h-8 text-blue-600" />
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            No tasks yet
                          </h3>
                          <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Get started by creating your first task to organize your workflow
                          </p>
                          <Button onClick={() => setIsModalOpen(true)}>
                            Create Your First Task
                          </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                          <TaskList tasks={tasks} />
                        </div>
                    )}
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>

        <CreateTaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={handleTaskCreated}
        />
      </>
  );
}