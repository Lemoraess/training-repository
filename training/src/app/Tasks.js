"use client";
import { toggleTask, deleteTask } from "./actions";

export default function Tasks({ tasks }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between py-2 border-b"
        >
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="mr-3 h-5 w-5"
            />
            <span
              className={task.completed ? "line-through text-gray-500" : ""}
            >
              {task.text}
            </span>
          </div>
          <button
            onClick={() => deleteTask(task.id)}
            className="text-red-500 hover:text-red-700"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
