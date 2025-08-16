import { addTask } from "./actions";
import Tasks from "./Tasks";

export default function FormTasks() {
  return (
    <div>
      <form action={addTask} className="flex mb-4">
        <input
          name="tasks"
          className="flex-grow px-4 py-2 border rounded-l focus:outline-none"
          placeholder="Nova tarefa..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          Adicionar
        </button>
      </form>
      <Tasks tasks={tasks} />
    </div>
  );
}
