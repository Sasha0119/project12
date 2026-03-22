import Card from '../components/Card';
import Input from '../components/Input';

const dayLabels = {
  monday: 'Dushanba',
  tuesday: 'Seshanba',
  wednesday: 'Chorshanba',
  thursday: 'Payshanba',
  friday: 'Juma',
  saturday: 'Shanba',
};

function TimetablePage({ schedule, onScheduleChange }) {
  const updateLesson = (dayKey, index, field, value) => {
    const nextLessons = schedule[dayKey].map((lesson, lessonIndex) =>
      lessonIndex === index ? { ...lesson, [field]: value } : lesson,
    );
    onScheduleChange({ ...schedule, [dayKey]: nextLessons });
  };

  const addLesson = (dayKey) => {
    onScheduleChange({
      ...schedule,
      [dayKey]: [...schedule[dayKey], { subject: '', time: '' }],
    });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Haftalik reja</p>
          <h2>Jadvalni tahrirlash</h2>
        </div>
      </div>

      <div className="timetable-grid">
        {Object.entries(dayLabels).map(([dayKey, dayLabel]) => (
          <Card key={dayKey} title={dayLabel} className="day-card">
            <div className="day-lessons">
              {schedule[dayKey].map((lesson, index) => (
                <div className="lesson-editor" key={`${dayKey}-${index}`}>
                  <Input
                    id={`${dayKey}-subject-${index}`}
                    label="Fan"
                    value={lesson.subject}
                    placeholder="Masalan, Matematika"
                    onChange={(event) => updateLesson(dayKey, index, 'subject', event.target.value)}
                  />
                  <Input
                    id={`${dayKey}-time-${index}`}
                    label="Vaqt"
                    value={lesson.time}
                    placeholder="08:30 - 09:15"
                    onChange={(event) => updateLesson(dayKey, index, 'time', event.target.value)}
                  />
                </div>
              ))}
            </div>
            <button type="button" className="link-button" onClick={() => addLesson(dayKey)}>
              + Dars qo‘shish
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default TimetablePage;
