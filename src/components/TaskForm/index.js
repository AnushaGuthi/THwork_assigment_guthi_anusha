import React, { useState } from 'react';

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  const submit = e => {
    e.preventDefault();
    if (!title || !dueDate) {
      alert('Title and Due Date are required');
      return;
    }
    onCreate({ title, description, priority, due_date: dueDate, status: 'Open' });
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate('');
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <h2>Create Task</h2>
      <label>Title
        <input value={title} onChange={e => setTitle(e.target.value)} />
      </label>
      <label>Description
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </label>
      <label>Priority
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>
      <label>Due Date
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      </label>
      <button type="submit">Add Task</button>
    </form>
  );
}
