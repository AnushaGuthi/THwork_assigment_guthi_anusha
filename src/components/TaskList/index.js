import React from 'react';

export default function TaskList({ tasks = [], onUpdate }) {
  if (!tasks.length) {
    return <div className="task-list"><em>No tasks found</em></div>;
  }

  const updateField = (id, field, value) => {
    onUpdate(id, { [field]: value });
  };

  return (
    <div className="task-list">
      <h2>Tasks ({tasks.length})</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>
                <select value={t.priority} onChange={e => updateField(t.id, 'priority', e.target.value)}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </td>
              <td>{t.due_date}</td>
              <td>
                <select value={t.status} onChange={e => updateField(t.id, 'status', e.target.value)}>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Done</option>
                </select>
              </td>
              <td>
                <button onClick={() => updateField(t.id, 'status', 'Done')}>Mark Done</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
