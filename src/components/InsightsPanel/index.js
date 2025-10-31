import React from 'react';

export default function InsightsPanel({ insights }) {
  if (!insights) {
    return <div className="insights"><em>Loading insights...</em></div>;
  }

  const { totalTasks, totalOpen, priorityDistribution, dueSoonCount, summary, busiestDay } = insights;

  return (
    <div className="insights card">
      <h2>Smart Insights</h2>
      <p><strong>Summary:</strong> {summary}</p>
      <ul>
        <li>Total tasks: {totalTasks}</li>
        <li>Open tasks: {totalOpen}</li>
        <li>Due soon (next 3 days): {dueSoonCount}</li>
        <li>Priority distribution (Open): Low {priorityDistribution.Low}, Medium {priorityDistribution.Medium}, High {priorityDistribution.High}</li>
      </ul>
      {busiestDay && <p><strong>Busiest day:</strong> {busiestDay.due_date} ({busiestDay.c} tasks)</p>}
    </div>
  );
}
