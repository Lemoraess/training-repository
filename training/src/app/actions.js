"use server";

import { revalidatePath } from "next/cache";

// Simulando um "banco de dados" simples (em produção use Prisma/ORM)
let tasks = [];

export async function addTask(formData) {
  const newTask = {
    id: Date.now(),
    text: formData.get("task"),
    completed: false,
  };

  tasks.push(newTask);
  revalidatePath("/"); // Atualiza a UI
}

export async function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;
  revalidatePath("/");
}

export async function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  revalidatePath("/");
}
