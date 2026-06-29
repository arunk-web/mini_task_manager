'use client';
import { useCallback, useEffect, useState } from 'react';
import { taskApi } from '@/lib/api';
import { CreateTaskInput, Task, UpdateTaskInput } from '@/types/task';

export function useTasks() {
  const [tasks, setTasks]   = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (input: CreateTaskInput) => {
    const task = await taskApi.create(input);
    setTasks(prev => [task, ...prev]);
  };

  const updateTask = async (id: string, input: UpdateTaskInput) => {
    const updated = await taskApi.update(id, input);
    setTasks(prev => prev.map(t => t._id === id ? updated : t));
  };

  const deleteTask = async (id: string) => {
    await taskApi.remove(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const toggleComplete = (task: Task) =>
    updateTask(task._id, { completed: !task.completed });

  return { tasks, loading, error, createTask, updateTask, deleteTask, toggleComplete };
}