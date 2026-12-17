import TaskForm from './components/TaskForm';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const { tasks, addTask } = useTasks();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>
          TeamBoard
        </h1>
      </header>

      <main>
        <TaskForm 
          onAddTask={addTask}
        />

        <p>
          taches enregistrées : {tasks.length}
        </p>

            // ceci est juste un petit pour voir la liste des tache, verifier aussi le local storage
        <p>
          {
            tasks.map((task) => (
              <ul>
                <li> 
                  {task.title}
                </li>
                <li>
                  {task.createdAt}
                </li>
              </ul>
            ))
          }
        </p>

      </main>
    </div>
  );
}
