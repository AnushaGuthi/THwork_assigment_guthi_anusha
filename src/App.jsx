import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', sort: 'due_date', order: 'asc' });

  const fetchTasks = async () => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.order) params.append('order', filters.order);
    const res = await fetch(`${BACKEND}/tasks?${params.toString()}`);
    const data = await res.json();
    setTasks(data);
  };

  const fetchInsights = async () => {
    const res = await fetch(`${BACKEND}/insights`);
    if (res.ok) {
      const data = await res.json();
      setInsights(data);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchInsights();
  }, [filters]);

  const handleCreate = async (payload) => {
    const res = await fetch(`${BACKEND}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      await fetchTasks();
      await fetchInsights();
    } else {
      const err = await res.json();
      alert('Error creating task: ' + (err.error || JSON.stringify(err)));
    }
  };

  const handleUpdate = async (id, updates) => {
    const res = await fetch(`${BACKEND}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (res.ok) {
      await fetchTasks();
      await fetchInsights();
    } else {
      const err = await res.json();
      alert('Error updating task: ' + (err.error || JSON.stringify(err)));
    }
  };

  return (
    <div className="container">
      <h1>Task Tracker</h1>
      <div className="layout">
        <div className="left">
          <TaskForm onCreate={handleCreate} />
          <div className="filters">
            <label>
              Status:
              <select value={filters.status} onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))}>
                <option value="">All</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </label>

            <label>
              Priority:
              <select value={filters.priority} onChange={e => setFilters(prev => ({ ...prev, priority: e.target.value }))}>
                <option value="">All</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <label>
              Sort by:
              <select value={filters.sort} onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value }))}>
                <option value="due_date">Due Date</option>
                <option value="created_at">Created At</option>
                <option value="priority">Priority</option>
              </select>
            </label>

            <label>
              Order:
              <select value={filters.order} onChange={e => setFilters(prev => ({ ...prev, order: e.target.value }))}>
                <option value="asc">Asc</option>
                <option value="desc">Desc</option>
              </select>
            </label>

            <button onClick={() => { setFilters({ status: '', priority: '', sort: 'due_date', order: 'asc' }); }}>Reset</button>
          </div>

          <TaskList tasks={tasks} onUpdate={handleUpdate} />
        </div>

        <div className="right">
          <InsightsPanel insights={insights} />
        </div>
      </div>
    </div>
  );
}
