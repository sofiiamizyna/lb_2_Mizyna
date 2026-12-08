import React from 'react';
import { deadlineFor, formatDate } from '../assignmentState.js';

export default function StepReview({ state, discipline, groups, students, warnings }) {
  return (
    <div className="review">
      <dl className="summary">
        <div><dt>Завдання</dt><dd>{state.task.title}</dd></div>
        <div><dt>Тип</dt><dd>{state.task.type}</dd></div>
        <div><dt>Дисциплінa</dt><dd>{discipline.name}</dd></div>
        <div><dt>Максимальний бал</dt><dd>{state.task.maxScore}</dd></div>
        <div><dt>Груп · студентів</dt><dd>{groups.length} · {students}</dd></div>
      </dl>

      <div className="panel">
        <h3 className="panel-title">Дедлайн по групах</h3>
        <ul className="list">
          {groups.map((g) => {
            const d = deadlineFor(state, g.id);
            return (
              <li key={g.id}>
                <span className="list-name">{g.name}</span>
                <span className="list-value">{formatDate(d.date)}, {d.time}</span>
              </li>
            );
          })}
        </ul>
        {warnings.length > 0 && <p className="note note-warn">{warnings.join(' ')}</p>}
        <p className="hint">Студенти отримають повідомлення одразу після публікації.</p>
      </div>
    </div>
  );
}
