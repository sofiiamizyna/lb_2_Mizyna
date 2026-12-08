import React from 'react';
import { GROUPS } from '../data/stream.js';
import { formatDate } from '../assignmentState.js';

// Екран результату: показує, що саме було б відправлено на сервер.
export default function PublishedScreen({ payload, students, onReset }) {
  return (
    <div className="published">
      <h2 className="published-title">Завдання опубліковано</h2>
      <p className="published-sub">
        «{payload.title}» призначено {payload.deadlines.length} групам ({students} студентів).
      </p>

      <ul className="list list-wide">
        {payload.deadlines.map((d) => (
          <li key={d.groupId}>
            <span className="list-name">{GROUPS.find((g) => g.id === d.groupId).name}</span>
            <span className="list-value">до {formatDate(d.date)}, {d.time}</span>
          </li>
        ))}
      </ul>

      <details className="payload">
        <summary>Дані запиту POST /api/assignments</summary>
        <pre>{JSON.stringify(payload, null, 2)}</pre>
      </details>

      <button type="button" className="btn btn-primary" onClick={onReset}>Створити ще одне завдання</button>
    </div>
  );
}
