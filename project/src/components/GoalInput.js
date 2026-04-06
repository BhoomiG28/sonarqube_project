import React, { useState } from 'react';

export default function GoalInput({ onAdd }) {
  const [value, setValue] = useState('');

  const handleAdd = () => {
    onAdd(value);
    setValue('');
  };

  const handleEnter = (event) => {
    if (event.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="goal-input">
      <input
        type="text"
        placeholder="Add new goal"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleEnter}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
