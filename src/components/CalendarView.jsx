import React, { useMemo, useState } from 'react'; // Ajout de useState
import { dataService } from '../services/dataService';

// Calendrier mensuel minimaliste sans lib externe

function startOfMonth(date) {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function getMonthMatrix(targetDate) {
  const start = startOfMonth(targetDate);
  const startWeekday = (start.getDay() + 6) % 7; // Lundi=0
  const gridStart = addDays(start, -startWeekday);
  const days = [];
  for (let i = 0; i < 42; i += 1) days.push(addDays(gridStart, i));
  return days;
}

function priorityClass(priority) {
  if (priority === 'haute') return 'priority-high';
  if (priority === 'moyenne') return 'priority-medium';
  if (priority === 'faible') return 'priority-low';
  return 'priority-low';
}

export default function CalendarView() {
  const user = dataService.getCurrentUser();
  const taches = dataService.listTasks(user.id);
  const [currentDate, setCurrentDate] = useState(new Date()); // État pour la date actuelle (mois)

  const days = useMemo(() => getMonthMatrix(currentDate), [currentDate]);
  const monthIndex = currentDate.getMonth();

  const eventsByDay = useMemo(() => {
    const map = new Map();
    taches.forEach((t) => {
      if (!t.date_echeance) return;
      const key = new Date(t.date_echeance).toDateString();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    });
    return map;
  }, [taches]);

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const goToPreviousMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  const goToNextMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="calendar-container">
      <div className="calendar-navigation" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-xl)',
        padding: 'var(--spacing-lg)',
        background: 'var(--primary-50)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--primary-200)'
      }}>
        <button onClick={goToPreviousMonth} className="nav-button" style={{
            background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--primary-700)'
        }}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <button onClick={goToToday} className="nav-button" style={{
            background: 'var(--primary-color)', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer'
        }}>
          Aujourd'hui
        </button>
        <h2 style={{
          margin: 0,
          color: 'var(--primary-700)',
          fontSize: '1.8rem',
          fontWeight: '700',
          flexGrow: 1,
          textAlign: 'center'
        }}>
          📅 {monthNames[monthIndex]} {currentDate.getFullYear()}
        </h2>
        <button onClick={goToNextMonth} className="nav-button" style={{
            background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--primary-700)'
        }}>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="calendar-header">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => (
          <div key={d} className="calendar-day-header">
            {d}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((d) => {
          const isOtherMonth = d.getMonth() !== monthIndex;
          const isToday = d.toDateString() === new Date().toDateString();
          const key = d.toDateString();
          const events = eventsByDay.get(key) || [];

          return (
            <div
              key={key}
              className={`calendar-day ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
            >
              <div className="calendar-day-number">{d.getDate()}</div>
              <div className="calendar-events">
                {events.map((t) => (
                  <div
                    key={t.id}
                    title={`${t.titre}${t.description ? ` - ${t.description}` : ''}`}
                    className={`calendar-event ${priorityClass(t.priorite)}`}
                  >
                    {t.titre}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: 'var(--spacing-xl)',
        padding: 'var(--spacing-lg)',
        background: 'var(--gray-50)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--gray-200)'
      }}>
        <h3 style={{
          margin: '0 0 var(--spacing-md) 0',
          color: 'var(--gray-700)',
          fontSize: '1.1rem'
        }}>
          🎨 Légende des priorités
        </h3>
        <div style={{ display: 'flex', gap: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <div className="priority-badge high">Haute</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Urgent</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <div className="priority-badge medium">Moyenne</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Important</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <div className="priority-badge low">Faible</div>
            <span style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>Normal</span>
          </div>
        </div>
      </div>
    </div>
  );
}


