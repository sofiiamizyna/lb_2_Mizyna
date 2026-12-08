import React from 'react';
import { DISCIPLINES, TASK_TYPES } from '../data/stream.js';

export default function StepDescription({ task, dispatch }) {
  const set = (name) => (e) => dispatch({ type: 'field', name, value: e.target.value });

  return (
    <div className="form">
      <div className="field">
        <label className="label" htmlFor="title">Назва завдання</label>
        <input id="title" className="input" value={task.title} onChange={set('title')} />
      </div>

      <div className="row">
        <div className="field grow">
          <label className="label" htmlFor="discipline">Дисциплінa (визначає потік)</label>
          <select
            id="discipline"
            className="input"
            value={task.disciplineId}
            onChange={(e) => dispatch({ type: 'discipline', value: e.target.value })}
          >
            {DISCIPLINES.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>

        <div className="field grow">
          <label className="label" htmlFor="type">Тип роботи</label>
          <select id="type" className="input" value={task.type} onChange={set('type')}>
            {TASK_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div className="field narrow">
          <label className="label" htmlFor="score">Максимальний бал</label>
          <input id="score" className="input" type="number" min="1" max="100"
                 value={task.maxScore} onChange={set('maxScore')} />
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="instructions">Інструкції для студентів</label>
        <textarea id="instructions" className="input textarea"
                  value={task.instructions} onChange={set('instructions')} />
        <p className="hint">Підтримується розмітка Markdown.</p>
      </div>
    </div>
  );
}
