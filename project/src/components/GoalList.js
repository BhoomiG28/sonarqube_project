import React from 'react';

export default function GoalList({ goals, onToggleDone, onDelete }) {
  if (goals.length === 0) {
    return <p>No goals yet. Add one above.</p>;
  }

  return (
    <ul className="goal-list">
      {goals.map((goal) => (
        <li key={goal.id} className={goal.done ? 'goal-done' : ''}>
          <span>{goal.text}</span>
          <div className="goal-actions">
            <button onClick={() => onToggleDone(goal.id)}>
              {goal.done ? 'Undo' : 'Mark as Done'}
            </button>
            <button onClick={() => onDelete(goal.id)} className="delete-btn">
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
