import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import HomeworkPage from './pages/HomeworkPage';
import GradesPage from './pages/GradesPage';
import SettingsPage from './pages/SettingsPage';
import TimetablePage from './pages/TimetablePage';
import { usePersistentState } from './utils/usePersistentState';
import { createDefaultState, getTodayKey, isOverdue } from './utils/data';

function App() {
  const [appState, setAppState] = usePersistentState('elektron-kundalik-state', createDefaultState());

  const studentName = appState.studentName || 'O‘quvchi';
  const theme = appState.theme || 'light';

  const setStudentName = (name) => {
    setAppState((prev) => ({ ...prev, studentName: name }));
  };

  const setTheme = (nextTheme) => {
    setAppState((prev) => ({ ...prev, theme: nextTheme }));
  };

  const updateSchedule = (schedule) => {
    setAppState((prev) => ({ ...prev, schedule }));
  };

  const addHomework = (homework) => {
    setAppState((prev) => ({
      ...prev,
      homework: [{ ...homework, id: crypto.randomUUID(), completed: false }, ...prev.homework],
    }));
  };

  const toggleHomework = (id) => {
    setAppState((prev) => ({
      ...prev,
      homework: prev.homework.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    }));
  };

  const addGrade = (grade) => {
    setAppState((prev) => ({
      ...prev,
      grades: [{ ...grade, id: crypto.randomUUID() }, ...prev.grades],
    }));
  };

  const todayKey = getTodayKey();
  const todayLessons = appState.schedule[todayKey] || [];
  const completedTasks = appState.homework.filter((item) => item.completed).length;
  const pendingTasks = appState.homework.length - completedTasks;
  const overdueTasks = appState.homework.filter((item) => isOverdue(item.deadline, item.completed)).length;

  return (
    <Layout studentName={studentName} theme={theme}>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              studentName={studentName}
              lessons={todayLessons}
              completedTasks={completedTasks}
              pendingTasks={pendingTasks}
              overdueTasks={overdueTasks}
            />
          }
        />
        <Route
          path="/jadval"
          element={<TimetablePage schedule={appState.schedule} onScheduleChange={updateSchedule} />}
        />
        <Route
          path="/uy-vazifalari"
          element={<HomeworkPage homework={appState.homework} onAdd={addHomework} onToggle={toggleHomework} />}
        />
        <Route
          path="/baholar"
          element={<GradesPage grades={appState.grades} onAdd={addGrade} />}
        />
        <Route
          path="/sozlamalar"
          element={
            <SettingsPage
              studentName={studentName}
              theme={theme}
              onStudentNameChange={setStudentName}
              onThemeChange={setTheme}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
