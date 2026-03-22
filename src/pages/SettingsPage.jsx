import Card from '../components/Card';
import Input from '../components/Input';

function SettingsPage({ studentName, theme, onStudentNameChange, onThemeChange }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Shaxsiy moslash</p>
          <h2>Sozlamalar</h2>
        </div>
      </div>

      <div className="two-column settings-grid">
        <Card title="O‘quvchi ma’lumoti" subtitle="Ism bosh sahifada ko‘rinadi">
          <Input
            id="student-name"
            label="O‘quvchi ismi"
            value={studentName}
            onChange={(event) => onStudentNameChange(event.target.value)}
          />
        </Card>

        <Card title="Ko‘rinish rejimi" subtitle="Yorug‘ yoki qorong‘i mavzu">
          <div className="theme-switcher">
            <button
              type="button"
              className={`theme-option${theme === 'light' ? ' selected' : ''}`}
              onClick={() => onThemeChange('light')}
            >
              Yorug‘
            </button>
            <button
              type="button"
              className={`theme-option${theme === 'dark' ? ' selected' : ''}`}
              onClick={() => onThemeChange('dark')}
            >
              Qorong‘i
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default SettingsPage;
