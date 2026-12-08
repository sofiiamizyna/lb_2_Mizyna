import React from 'react';
import { deadlineFor, isWeekend, formatDate } from '../assignmentState.js';

export default function StepDeadlines({ state, groups, dispatch }) {
  const same = state.deadlineMode === 'same';

  return (
    <div className="form">
      <div className="modes">
        <label className={`pick ${same ? 'is-checked' : ''}`}>
          <input type="radio" name="mode" checked={same}
                 onChange={() => dispatch({ type: 'deadlineMode', value: 'same' })} />
          <span>
            <span className="pick-title">Один дедлайн для всіх вибраних груп</span>
            <span className="pick-sub">Одна дата й час для потоку</span>
          </span>
        </label>
        <label className={`pick ${!same ? 'is-checked' : ''}`}>
          <input type="radio" name="mode" checked={!same}
                 onChange={() => dispatch({ type: 'deadlineMode', value: 'per-group' })} />
          <span>
            <span className="pick-title">Різні дедлайни по групах</span>
            <span className="pick-sub">Дата для кожної групи окремо</span>
          </span>
        </label>
      </div>

      {same ? (
        <div className="row">
          <div className="field grow">
            <label className="label" htmlFor="date">Дата</label>
            <input id="date" className="input" type="date" value={state.baseDeadline.date}
                   onChange={(e) => dispatch({ type: 'baseDeadline', name: 'date', value: e.target.value })} />
          </div>
          <div className="field narrow">
            <label className="label" htmlFor="time">Час</label>
            <input id="time" className="input" type="time" value={state.baseDeadline.time}
                   onChange={(e) => dispatch({ type: 'baseDeadline', name: 'time', value: e.target.value })} />
          </div>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Група</th><th style={{ width: '190px' }}>Дата</th><th style={{ width: '150px' }}>Час</th></tr>
            </thead>
            <tbody>
              {groups.map((g) => {
                const d = deadlineFor(state, g.id);
                return (
                  <tr key={g.id}>
                    <td>
                      <strong>{g.name}</strong>
                      <span className="cell-sub">{g.students} студентів</span>
                    </td>
                    <td>
                      <input className="input input-sm" type="date" aria-label={`Дата дедлайну групи ${g.name}`}
                             value={d.date}
                             onChange={(e) => dispatch({ type: 'groupDeadline', id: g.id, name: 'date', value: e.target.value })} />
                    </td>
                    <td>
                      <input className="input input-sm" type="time" aria-label={`Час дедлайну групи ${g.name}`}
                             value={d.time}
                             onChange={(e) => dispatch({ type: 'groupDeadline', id: g.id, name: 'time', value: e.target.value })} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="hint">Час за замовчуванням 23:59 — змінювати не обов'язково.</p>

      {groups.some((g) => isWeekend(deadlineFor(state, g.id).date)) && (
        <p className="note note-warn">
          Деякі дедлайни припадають на вихідний
          ({groups.filter((g) => isWeekend(deadlineFor(state, g.id).date))
            .map((g) => `${g.name} — ${formatDate(deadlineFor(state, g.id).date)}`).join(', ')}).
          Поставити можна, але цього дня студенти не зможуть звернутися по консультацію.
        </p>
      )}
    </div>
  );
}
