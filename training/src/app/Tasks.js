"use client";
import { toggleTask, deleteTask } from "./actions";

export default function Tasks({ tasks }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />
          <span>{task.text}</span>
          <button onClick={() => deleteTask(task.id)}>✕</button>
        </li>
      ))}
    </ul>
  );
}
