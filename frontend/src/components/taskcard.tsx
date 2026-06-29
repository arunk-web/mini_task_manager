'use client';
import { useState } from 'react';
import { Task, UpdateTaskInput } from '@/types/task';

interface Props {
  task: Task;
  onToggle: (t: Task) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, input: UpdateTaskInput) => Promise<void>;
}

export default function TaskCard({ task, onToggle, onDelete, onUpdate }: Props) {
  const [editing, setEditing]   = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc]  = useState(task.description || '');
  const [editErr, setEditErr]    = useState('');
  const [saving, setSaving]      = useState(false);

  const saveEdit = async () => {
    if (!editTitle.trim()) { setEditErr('Title cannot be empty'); return; }
    try {
      setSaving(true);
      await onUpdate(task._id, { title: editTitle.trim(), description: editDesc.trim() });
      setEditing(false); setEditErr('');
    } catch { setEditErr('Save failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className={`bg-white rounded-2xl border p-5 transition-all ${task.completed ? 'border-slate-100 opacity-60' : 'border-slate-100 hover:border-indigo-200 hover:shadow-sm'}`}>
      <div className="flex items-start gap-3">

        {/* Checkbox */}
        <button onClick={() => onToggle(task)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${task.completed ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 hover:border-indigo-400'}`}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="space-y-2">
              <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
                className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" autoFocus />
              <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} rows={2}
                className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              {editErr && <p className="text-xs text-red-500">{editErr}</p>}
              <div className="flex gap-2">
                <button onClick={saveEdit} disabled={saving}
                  className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button onClick={() => { setEditing(false); setEditTitle(task.title); setEditDesc(task.description || ''); }}
                  className="text-xs px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className={`text-sm font-medium break-words ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</p>
              {task.description && <p className="text-xs text-slate-500 mt-1">{task.description}</p>}
              <p className="text-xs text-slate-400 mt-2">{new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            </>
          )}
        </div>

        {/* Action buttons */}
        {!editing && (
          <div className="flex gap-1">
            <button onClick={() => setEditing(true)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
            </button>
            <button onClick={() => onDelete(task._id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}