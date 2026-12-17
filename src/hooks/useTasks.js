import { useEffect, useState } from "react";

const STORAGE_KEY = "teamboard_tasks"; // ceci est la cle de stockage qu'on va use pour lire et ecrire dans le ls

/**
 * Custom hook pour geerer l'etat des taches et leur sauvegarde atomatique en localstorage
 * @returns {{ tasks: Array, setTasks: Function, addTask: Function }}
 */
export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      return error;
    }
  }, [tasks]);

  const addTask = (title) => {
    const trimedTitle = title.trim();
    if (!trimedTitle) return false;

    const newTask = {
      id: crypto.randomUUID(),
      title: trimedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTask) => [newTask, ...prevTask]);
    return true;
  };

  return { tasks, setTasks, addTask };
}
