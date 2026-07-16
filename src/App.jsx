import React, { useState } from 'react';

// 1. Reusable Functional Component (Props & Destructuring)
const TaskItem = ({ task, onComplete }) => {
  return (
    <li style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '8px', 
      borderBottom: '1px solid #eee' 
    }}>
      <span>{task.text}</span>
      {/* 2. Event Handling */}
      <button 
        onClick={() => onComplete(task.id)}
        style={{ color: 'red', cursor: 'pointer' }}
      >
        Done
      </button>
    </li>
  );
};

export default function App() {
  // 3. State for controlled input
  const [taskInput, setTaskInput] = useState('');
  
  // State for list of tasks
  const [taskList, setTaskList] = useState([
    { id: 1, text: 'Learn React Props' },
    { id: 2, text: 'Practice List Keys' }
  ]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    // Add new task to array
    const newTask = {
      id: Date.now(),
      text: taskInput
    };
    setTaskList([...taskList, newTask]);
    setTaskInput(''); // Clear input
  };

  const handleDeleteTask = (id) => {
    setTaskList(taskList.filter(task => task.id !== id));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>My Day 1 Practice App</h2>

      {/* 4. Form & Controlled Input */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={taskInput} 
          onChange={(e) => setTaskInput(e.target.value)} 
          placeholder="Enter a new task..."
          style={{ flexGrow: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 12px', cursor: 'pointer' }}>Add</button>
      </form>

      <h3>Active Tasks:</h3>
      {/* 5. Conditional Rendering & List Rendering with Keys */}
      {taskList.length === 0 ? (
        <p style={{ color: 'gray' }}>No tasks left! Well done.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {taskList.map((task) => (
            <TaskItem 
              key={task.id} // Importance of Key
              task={task} 
              onComplete={handleDeleteTask} 
            />
          ))}
        </ul>
      )}
    </div>
  );
}