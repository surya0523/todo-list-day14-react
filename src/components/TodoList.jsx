import React, { useState } from "react";

const TodoList = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // ✅ Add task
  const handleAdd = () => {
    if (task.trim() === "") return;
    setTasks(prev => [...prev, task]);
    setTask(""); // clear input
  };

  // ✅ Remove task
  const handleRemove = index => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
      <h2 className="text-xl font-bold mb-4 text-center">📝 Dynamic Todo List</h2>

      {/* ✍️ Input field */}
      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={task}
          onChange={e => setTask(e.target.value)}
          className="flex-grow border px-3 py-2 rounded"
          placeholder="Enter a task"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      {/* 📋 Task list */}
      <ul className="space-y-2">
        {tasks.map((t, i) => (
          <li
            key={i}
            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded"
          >
            <span>{t}</span>
            <button
              onClick={() => handleRemove(i)}
              className="text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {/* 📌 Empty state */}
      {tasks.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No tasks added yet.</p>
      )}
    </div>
  );
};

export default TodoList;
