export function createDefaultState() {
  return {
    studentName: 'Aziza Abdullayeva',
    theme: 'light',
    schedule: {
      monday: [
        { subject: 'Matematika', time: '08:30 - 09:15' },
        { subject: 'Ingliz tili', time: '09:25 - 10:10' },
      ],
      tuesday: [
        { subject: 'Fizika', time: '08:30 - 09:15' },
        { subject: 'Tarix', time: '09:25 - 10:10' },
      ],
      wednesday: [
        { subject: 'Kimyo', time: '08:30 - 09:15' },
        { subject: 'Biologiya', time: '09:25 - 10:10' },
      ],
      thursday: [
        { subject: 'Ona tili', time: '08:30 - 09:15' },
        { subject: 'Adabiyot', time: '09:25 - 10:10' },
      ],
      friday: [
        { subject: 'Geografiya', time: '08:30 - 09:15' },
        { subject: 'Informatika', time: '09:25 - 10:10' },
      ],
      saturday: [{ subject: 'Jismoniy tarbiya', time: '09:00 - 09:45' }],
    },
    homework: [
      {
        id: 'hw-1',
        subject: 'Matematika',
        description: '12-mashqni yechish va daftarga yozish',
        deadline: getRelativeDate(0),
        completed: false,
      },
      {
        id: 'hw-2',
        subject: 'Tarix',
        description: 'Amir Temur mavzusini o‘qib kelish',
        deadline: getRelativeDate(1),
        completed: true,
      },
    ],
    grades: [
      { id: 'gr-1', subject: 'Matematika', grade: 5 },
      { id: 'gr-2', subject: 'Matematika', grade: 4 },
      { id: 'gr-3', subject: 'Ingliz tili', grade: 5 },
    ],
  };
}

function getRelativeDate(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

export function getTodayKey() {
  const dayMap = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return dayMap[new Date().getDay()];
}

export function formatDisplayDate(date) {
  return new Intl.DateTimeFormat('uz-UZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function isOverdue(deadline, completed) {
  if (completed || !deadline) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(deadline) < today;
}

export function isDueToday(deadline) {
  if (!deadline) {
    return false;
  }

  const today = new Date().toISOString().split('T')[0];
  return deadline === today;
}

export function sortHomeworkByDeadline(a, b) {
  return new Date(a.deadline) - new Date(b.deadline);
}

export function groupGradesBySubject(grades) {
  const grouped = grades.reduce((accumulator, item) => {
    if (!accumulator[item.subject]) {
      accumulator[item.subject] = [];
    }

    accumulator[item.subject].push(item.grade);
    return accumulator;
  }, {});

  return Object.entries(grouped).map(([subject, values]) => ({
    subject,
    values,
    average: (values.reduce((sum, grade) => sum + grade, 0) / values.length).toFixed(1),
  }));
}
