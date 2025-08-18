import { addTask, getTasks } from "./actions";
import Tasks from "./Task";

export default async function FormTasks() {
  const tasks = await getTasks();

  return (
    <div>
      <form action={addTask}>
        <input name="task" placeholder="Nova tarefa..." />
        <button type="submit">Adicionar</button>
      </form>
      <Tasks tasks={tasks} />
    </div>
  );
}
