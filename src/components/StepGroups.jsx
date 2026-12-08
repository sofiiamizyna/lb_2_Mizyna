import React from 'react';
import { GROUPS } from '../data/stream.js';

export default function StepGroups({ state, discipline, available, dispatch }) {
  const availableIds = available.map((g) => g.id);
  const allChecked = availableIds.length > 0 && availableIds.every((id) => state.selectedGroups.includes(id));
  const students = GROUPS
    .filter((g) => state.selectedGroups.includes(g.id))
    .reduce((sum, g) => sum + g.students, 0);

  return (
    <div className="form">
      <div className="banner">
        <span>
          <strong>{discipline.stream}</strong>
          <span className="banner-sub">робоча програма {discipline.plan}</span>
        </span>
        <span className="banner-count">
          {state.selectedGroups.length} з {available.length} груп · {students} студентів
        </span>
      </div>

      <label className="pick pick-all">
        <input type="checkbox" checked={allChecked} onChange={() => dispatch({ type: 'toggleAllGroups' })} />
        <span className="pick-title">Вибрати всі групи потоку</span>
      </label>

      <div className="grid">
        {GROUPS.map((g) => {
          const blocked = !availableIds.includes(g.id);
          const checked = state.selectedGroups.includes(g.id);
          return (
            <label key={g.id} className={`pick ${checked ? 'is-checked' : ''} ${blocked ? 'is-blocked' : ''}`}>
              <input
                type="checkbox"
                checked={checked}
                disabled={blocked}
                onChange={() => dispatch({ type: 'toggleGroup', id: g.id })}
              />
              <span>
                <span className="pick-title">{g.name}</span>
                <span className="pick-sub">
                  {blocked ? `${g.speciality} · інша робоча програма` : `${g.speciality} · ${g.students} студентів`}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      {discipline.note && <p className="note note-warn">{discipline.note}</p>}
    </div>
  );
}
