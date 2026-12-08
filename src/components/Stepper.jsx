import React from 'react';
import { STEPS } from '../data/stream.js';

export default function Stepper({ current, onGo }) {
  return (
    <ol className="stepper">
      {STEPS.map((s) => {
        const done = s.num < current;
        const active = s.num === current;
        return (
          <li key={s.num} className={`step ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}`}>
            <button
              type="button"
              className="step-btn"
              disabled={s.num > current}
              onClick={() => onGo(s.num)}
              aria-current={active ? 'step' : undefined}
            >
              <span className="step-badge" aria-hidden="true">{s.num}</span>
              <span className="step-text">
                <span className="step-name">{s.name}</span>
                <span className="step-state">{done ? s.done : active ? 'зараз' : 'далі'}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
