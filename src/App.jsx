import React, { useState, useEffect } from 'react';

// --- ICONS (Direkt eingebaut, keine Installation nötig) ---
const IconPlus = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);
const IconTrash = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);
const IconCheck = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconChevronUp = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m18 15-6-6-6 6" />
  </svg>
);
const IconChevronDown = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const IconRefresh = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);
const IconSparkles = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M9 3v4" />
    <path d="M3 9h4" />
    <path d="M3 5h4" />
  </svg>
);

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loaded, setLoaded] = useState(false);

  // Initiales Laden und Überprüfen des Datums (Mit Fehlerschutz für Handys)
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('dailyRoutineTasks');
      const lastDate = localStorage.getItem('dailyRoutineDate');
      const today = new Date().toLocaleDateString();

      if (savedTasks) {
        let parsedTasks = JSON.parse(savedTasks);

        // Wenn das Datum nicht heute ist -> Reset der erledigten Aufgaben
        if (lastDate !== today) {
          parsedTasks = parsedTasks.map((task) => ({
            ...task,
            completed: false,
          }));
          localStorage.setItem('dailyRoutineDate', today);
        }

        setTasks(parsedTasks);
      } else {
        // Standard-Aufgaben für den ersten Start
        const defaultTasks = [
          { id: 1, text: 'Bett machen', completed: false },
          { id: 2, text: 'Zähne putzen', completed: false },
          { id: 3, text: '1 Glas Wasser trinken', completed: false },
        ];
        setTasks(defaultTasks);
        localStorage.setItem('dailyRoutineDate', today);
      }
    } catch (error) {
      console.log(
        'Speicher-Zugriff nicht möglich (z.B. Privater Modus)',
        error
      );
      // Fallback, falls Speicher deaktiviert ist
      setTasks([
        { id: 1, text: 'Bett machen', completed: false },
        { id: 2, text: 'Zähne putzen', completed: false },
      ]);
    }
    setLoaded(true);
  }, []);

  // Speichern bei Änderungen (Mit Fehlerschutz)
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem('dailyRoutineTasks', JSON.stringify(tasks));
        localStorage.setItem(
          'dailyRoutineDate',
          new Date().toLocaleDateString()
        );
      } catch (error) {
        console.log('Konnte nicht speichern', error);
      }
    }
  }, [tasks, loaded]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const moveTask = (index, direction) => {
    const newTasks = [...tasks];
    if (direction === 'up' && index > 0) {
      [newTasks[index], newTasks[index - 1]] = [
        newTasks[index - 1],
        newTasks[index],
      ];
    } else if (direction === 'down' && index < newTasks.length - 1) {
      [newTasks[index], newTasks[index + 1]] = [
        newTasks[index + 1],
        newTasks[index],
      ];
    }
    setTasks(newTasks);
  };

  const manualReset = () => {
    if (confirm('Möchtest du wirklich alle Aufgaben für heute zurücksetzen?')) {
      setTasks(tasks.map((t) => ({ ...t, completed: false })));
    }
  };

  // Fortschritt berechnen
  const completedCount = tasks.filter((t) => t.completed).length;
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4 font-sans text-gray-800">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header Section */}
        <div className="bg-indigo-600 p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold mb-1">Meine Routine</h1>
            <p className="text-indigo-200 text-sm">
              {new Date().toLocaleDateString('de-DE', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </p>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-semibold mb-2 text-indigo-100">
                <span>Fortschritt</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-indigo-900/30 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-400 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Decorative Circles */}
          <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-40 h-40 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>
        </div>

        {/* List Section */}
        <div className="p-6">
          {tasks.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <div className="w-12 h-12 mx-auto mb-3 opacity-50 flex items-center justify-center">
                <IconSparkles />
              </div>
              <p>Keine Aufgaben vorhanden.</p>
              <p className="text-sm">Füge unten eine neue hinzu!</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task, index) => (
                <li
                  key={task.id}
                  className={`group flex items-center p-3 rounded-xl transition-all duration-200 border ${
                    task.completed
                      ? 'bg-gray-50 border-gray-100'
                      : 'bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200'
                  }`}
                >
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-colors duration-200 ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-indigo-400'
                    }`}
                  >
                    {task.completed && (
                      <span className="text-white w-4 h-4 flex items-center justify-center">
                        <IconCheck />
                      </span>
                    )}
                  </button>

                  {/* Text */}
                  <span
                    onClick={() => toggleTask(task.id)}
                    className={`flex-grow cursor-pointer select-none transition-all ${
                      task.completed
                        ? 'text-gray-400 line-through'
                        : 'text-gray-700 font-medium'
                    }`}
                  >
                    {task.text}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center space-x-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <div className="flex flex-col space-y-0.5 mr-2">
                      <button
                        onClick={() => moveTask(index, 'up')}
                        disabled={index === 0}
                        className="text-gray-400 hover:text-indigo-600 disabled:opacity-20 transition-colors w-4 h-4"
                      >
                        <IconChevronUp />
                      </button>
                      <button
                        onClick={() => moveTask(index, 'down')}
                        disabled={index === tasks.length - 1}
                        className="text-gray-400 hover:text-indigo-600 disabled:opacity-20 transition-colors w-4 h-4"
                      >
                        <IconChevronDown />
                      </button>
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-300 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-lg transition-colors w-7 h-7 flex items-center justify-center"
                    >
                      <span className="w-4 h-4">
                        <IconTrash />
                      </span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Input */}
        <div className="bg-gray-50 p-4 border-t border-gray-100">
          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Neue Aufgabe..."
              className="flex-grow px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
            />
            <button
              type="submit"
              disabled={!newTask.trim()}
              className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center"
            >
              <span className="w-6 h-6 flex items-center justify-center">
                <IconPlus />
              </span>
            </button>
          </form>

          <div className="mt-4 flex justify-between items-center text-xs text-gray-400 px-1">
            <span>Automatischer Reset um Mitternacht</span>
            <button
              onClick={manualReset}
              className="flex items-center hover:text-gray-600 transition-colors"
            >
              <span className="w-3 h-3 mr-1 inline-flex items-center justify-center">
                <IconRefresh />
              </span>{' '}
              Manuell zurücksetzen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
