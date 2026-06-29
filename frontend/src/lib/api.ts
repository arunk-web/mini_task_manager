import { CreateTaskInput, Task, UpdateTaskInput } from '@/types/task';

const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'API error');
  return json.data as T;
}

export const taskApi = {
  getAll:  ()                          => req<Task[]>('/tasks'),
  create:  (body: CreateTaskInput)     => req<Task>('/tasks',      { method: 'POST',  body: JSON.stringify(body) }),
  update:  (id: string, body: UpdateTaskInput) => req<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove:  (id: string)                => req<void>(`/tasks/${id}`, { method: 'DELETE' }),
};