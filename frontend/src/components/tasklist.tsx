'use client';
import { useState } from 'react';
import { Task, UpdateTaskInput } from '@/types/task';
import TaskCard from './taskcard';

type Filter = 'all' | 'active' | 'completed';

interface Props {
  tasks: Task[];
  onToggle: (t: Task) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, i: UpdateTaskInput) => Promise<void>;
}

export default function TaskList({ tasks, onToggle, onDelete, onUpdate }: Props) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = tasks.filter(t =>
    filter === 'active' ? !t.completed :
    filter === 'completed' ? t.completed : true
  );

  const tabs: { key: Filter; label: string }[] = [
    { key: 'all', label: `All (${tasks.length})` },
    { key: 'active', label: `Active (${tasks.filter(t => !t.completed).length})` },
    { key: 'completed', label: `Done (${tasks.filter(t => t.completed).length})` },
  ];

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex gap-1 mb-5 bg-slate-100 p-1 rounded-xl">
        {tabs.map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`flex-1 text-xs py-2 rounded-lg font-medium transition-all ${filter === key ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Empty states */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-3xl mb-2">{filter === 'completed' ? '✅' : '📋'}</p>
          <p className="text-slate-400 text-sm">
            {filter === 'all' && 'No tasks yet. Add one above!'}
            {filter === 'active' && 'No active tasks!'}
            {filter === 'completed' && 'Nothing completed yet.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(task => (
            <TaskCard key={task._id} task={task} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}