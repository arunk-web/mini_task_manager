'use client';
import { useState } from 'react';
import { CreateTaskInput } from '@/types/task';

export default function TaskForm({ onSubmit }: { onSubmit: (i: CreateTaskInput) => Promise<void> }) {
  const [title, setTitle]       = useState('');
  const [desc, setDesc]         = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setError('Title is required'); return; }

    try {
      setLoading(true); setError('');
      await onSubmit({ title: title.trim(), description: desc.trim() });
      setTitle(''); setDesc('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 p-6 mb-8 shadow-sm">
      <h2 className="font-semibold text-slate-800 mb-4">Add a new task</h2>

      <input
        value={title}
        onChange={e => { setTitle(e.target.value); setError(''); }}
        placeholder="Task title *"
        maxLength={200}
        className="w-full mb-2 px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

      <textarea
        value={desc}
        onChange={e => setDesc(e.target.value)}
        placeholder="Description (optional)"
        rows={2}
        maxLength={1000}
        className="w-full mb-3 px-4 py-2.5 border border-slate-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        type="submit" disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-medium transition disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}