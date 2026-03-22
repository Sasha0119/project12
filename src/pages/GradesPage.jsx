import { useMemo, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { groupGradesBySubject } from '../utils/data';

function GradesPage({ grades, onAdd }) {
  const [form, setForm] = useState({ subject: '', grade: '' });

  const groupedGrades = useMemo(() => groupGradesBySubject(grades), [grades]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericGrade = Number(form.grade);

    if (!form.subject.trim() || Number.isNaN(numericGrade) || numericGrade <= 0) {
      return;
    }

    onAdd({
      subject: form.subject.trim(),
      grade: numericGrade,
    });
    setForm({ subject: '', grade: '' });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Natijalar kuzatuvi</p>
          <h2>Baholar</h2>
        </div>
      </div>

      <div className="two-column">
        <Card title="Baho qo‘shish" subtitle="Fan va olingan bahoni kiriting">
          <form className="form-stack" onSubmit={handleSubmit}>
            <Input
              id="grade-subject"
              label="Fan"
              value={form.subject}
              placeholder="Masalan, Ona tili"
              onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
            />
            <Input
              id="grade-value"
              label="Baho"
              type="number"
              min="1"
              max="100"
              value={form.grade}
              placeholder="95"
              onChange={(event) => setForm((prev) => ({ ...prev, grade: event.target.value }))}
            />
            <Button type="submit">Qo‘shish</Button>
          </form>
        </Card>

        <Card title="Fanlar bo‘yicha o‘rtacha" subtitle="Avtomatik hisoblangan natijalar">
          <div className="grades-list">
            {groupedGrades.length > 0 ? (
              groupedGrades.map((item) => (
                <article className="grade-summary" key={item.subject}>
                  <div>
                    <h3>{item.subject}</h3>
                    <p>Baholar: {item.values.join(', ')}</p>
                  </div>
                  <strong>{item.average}</strong>
                </article>
              ))
            ) : (
              <p className="empty-state">Hozircha baholar kiritilmagan.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default GradesPage;
