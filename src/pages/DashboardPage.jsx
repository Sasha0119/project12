import Card from '../components/Card';
import { formatDisplayDate } from '../utils/data';

function DashboardPage({ studentName, lessons, completedTasks, pendingTasks, overdueTasks }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Bugungi ko‘rinish</p>
          <h2>{studentName} uchun kundalik</h2>
        </div>
        <div className="date-chip">{formatDisplayDate(new Date())}</div>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <p className="stat-label">Bajarilgan vazifalar</p>
          <strong>{completedTasks}</strong>
        </Card>
        <Card className="stat-card">
          <p className="stat-label">Kutilayotgan vazifalar</p>
          <strong>{pendingTasks}</strong>
        </Card>
        <Card className="stat-card">
          <p className="stat-label">Kechikkan vazifalar</p>
          <strong>{overdueTasks}</strong>
        </Card>
      </div>

      <Card title="Bugungi darslar" subtitle="Bugungi jadvaldagi fanlar va vaqtlar">
        {lessons.length > 0 ? (
          <div className="lesson-list">
            {lessons.map((lesson) => (
              <div className="lesson-item" key={`${lesson.subject}-${lesson.time}`}>
                <div>
                  <h3>{lesson.subject}</h3>
                  <p>{lesson.time}</p>
                </div>
                <span className="badge">Bugun</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">Bugun uchun darslar kiritilmagan.</p>
        )}
      </Card>
    </div>
  );
}

export default DashboardPage;
