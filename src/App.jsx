import { useState } from 'react';
import TaskForm from './components/TaskForm';
import { useTasks } from './hooks/useTasks';
import SearchBar from './components/SearchBar';

export default function App() {
  const { tasks, addTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase() 
  const filteredTasks = normalizedQuery ? 
      tasks.filter((task) => task.title.toLowerCase().includes(normalizedQuery)) : tasks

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
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <p>
          taches enregistrées : {filteredTasks.length}
        </p>
           
           

        
          {
            filteredTasks.length === 0 && normalizedQuery ? (
              <p className='search-empty'>
                  Aucune tahce ne correspond à "{searchQuery}"
              </p>
            ) : (
              <ul>
                {
                  filteredTasks.map((task) => (
                    <li key={task.title}>
                      {task.title}
                    </li>
                  ))
                }
              </ul>
            )
          }

      </main>
    </div>
  );
}
