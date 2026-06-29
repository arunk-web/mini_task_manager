'use client';
import { useTasks } from '@/hooks/usetasks';
import TaskForm from '@/components/taskform';
import TaskList from '@/components/tasklist';

export default function HomePage() {
  const { tasks, loading, error, createTask, updateTask, deleteTask, toggleComplete } = useTasks();

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Task Manager</h1>
          <p className="text-slate-500 text-sm mt-1">Stay organised, one task at a time.</p>
        </div>

        <TaskForm onSubmit={createTask} />

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <TaskList tasks={tasks} onToggle={toggleComplete} onDelete={deleteTask} onUpdate={updateTask} />
        )}
      </div>
    </main>
  );
}