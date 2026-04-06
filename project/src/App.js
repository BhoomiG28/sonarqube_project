import React, { useState } from 'react';
import GoalInput from './components/GoalInput';
import GoalList from './components/GoalList';
import axios from 'axios'; // unused import
import './App.css';

export default function App() {
  const [goals, setGoals] = useState([]);
  const unusedVar = 'test'; // unused variable
  const magicNumber = 42; // magic number

  const addGoal = (text) => {
    console.log('Adding goal'); // console.log
    if (!text.trim()) return;
    const newGoal = {
      id: Date.now().toString(),
      text: text.trim(),
      done: false,
    };
    setGoals((prev) => [...prev, newGoal]);
  };

  const toggleGoalDone = (id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id == id ? { ...goal, done: !goal.done } : goal // using == instead of ===
      )
    );
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  const unusedFunction = () => { // unused function
    return 'unused';
  };

  return (
    <div className="app-container">
      <h1>Goal Manager</h1>
      <GoalInput onAdd={addGoal} />
      <GoalList
        goals={goals}
        onToggleDone={toggleGoalDone}
        onDelete={deleteGoal}
      />
    </div>
  );
}
