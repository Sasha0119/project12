import { useMemo, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { isDueToday, isOverdue, sortHomeworkByDeadline } from '../utils/data';

function HomeworkPage({ homework, onAdd, onToggle }) {
  const [form, setForm] = useState({
    subject: '',
    description: '',
    deadline: '',
  });
  const [filter, setFilter] = useState('all');

  const filteredHomework = useMemo(() => {
    const ordered = [...homework].sort(sortHomeworkByDeadline);

    if (filter === 'completed') {
      return ordered.filter((item) => item.completed);
    }

    if (filter === 'pending') {
      return ordered.filter((item) => !item.completed);
    }

    return ordered;
  }, [filter, homework]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.subject.trim() || !form.description.trim() || !form.deadline) {
      return;
    }

    onAdd({
      subject: form.subject.trim(),
      description: form.description.trim(),
      deadline: form.deadline,
    });
    setForm({ subject: '', description: '', deadline: '' });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Vazifalar nazorati</p>
          <h2>Uy vazifalari</h2>
        </div>
      </div>

      <div className="two-column">
        <Card title="Yangi vazifa" subtitle="Fan, tavsif va muddat kiriting">
          <form className="form-stack" onSubmit={handleSubmit}>
            <Input
              id="homework-subject"
              label="Fan"
              value={form.subject}
              placeholder="Masalan, Fizika"
              onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
            />
            <Input
              id="homework-description"
              label="Tavsif"
              as="textarea"
              rows="4"
              value={form.description}
              placeholder="Bajarilishi kerak bo‘lgan topshiriq"
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            />
            <Input
              id="homework-deadline"
              label="Muddat"
              type="date"
              value={form.deadline}
              onChange={(event) => setForm((prev) => ({ ...prev, deadline: event.target.value }))}
            />
            <Button type="submit">Saqlash</Button>
          </form>
        </Card>

        <Card title="Vazifalar ro‘yxati" subtitle="Holat bo‘yicha filtrlash mumkin">
          <div className="filter-row">
            {[
              { key: 'all', label: 'Barchasi' },
              { key: 'completed', label: 'Bajarilgan' },
              { key: 'pending', label: 'Kutilmoqda' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className={`chip${filter === item.key ? ' chip-active' : ''}`}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="homework-list">
            {filteredHomework.length > 0 ? (
              filteredHomework.map((item) => {
                const overdue = isOverdue(item.deadline, item.completed);
                const dueToday = isDueToday(item.deadline);

                return (
                  <article
                    key={item.id}
                    className={`homework-item${overdue ? ' overdue' : ''}${dueToday ? ' due-today' : ''}`}
                  >
                    <div className="homework-main">
                      <div className="homework-title-row">
                        <h3>{item.subject}</h3>
                        <span className={`status-pill${item.completed ? ' done' : ''}`}>
                          {item.completed ? 'Bajarilgan' : 'Kutilmoqda'}
                        </span>
                      </div>
                      <p>{item.description}</p>
                      <div className="meta-row">
                        <span>Muddat: {item.deadline}</span>
                        {overdue && <span className="meta-alert">Kechikkan</span>}
                        {!overdue && dueToday && <span className="meta-today">Bugun topshiriladi</span>}
                      </div>
                    </div>
                    <Button variant="secondary" onClick={() => onToggle(item.id)}>
                      {item.completed ? 'Bekor qilish' : 'Bajarildi'}
                    </Button>
                  </article>
                );
              })
            ) : (
              <p className="empty-state">Hozircha vazifalar mavjud emas.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default HomeworkPage;
