import React, { useReducer, useMemo } from 'react';
import Stepper from './components/Stepper.jsx';
import StepDescription from './components/StepDescription.jsx';
import StepGroups from './components/StepGroups.jsx';
import StepDeadlines from './components/StepDeadlines.jsx';
import StepReview from './components/StepReview.jsx';
import PublishedScreen from './components/PublishedScreen.jsx';
import {
  reducer, initialState, disciplineOf, availableGroups,
  selectedGroupObjects, totalStudents, validateStep, warningsFor
} from './assignmentState.js';

const TITLES = [
  { title: 'Крок 1. Опис завдання', sub: 'Що саме студенти мають зробити і як це оцінюється.' },
  { title: 'Крок 2. Кому призначити', sub: 'Виберіть групи потоку, які отримають це завдання.' },
  { title: 'Крок 3. Коли здавати', sub: 'Один термін для всього потоку чи окремий для кожної групи.' },
  { title: 'Крок 4. Перевірка', sub: 'Переконайтеся, що все правильно, і опублікуйте завдання.' }
];

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const discipline = disciplineOf(state);
  const available = useMemo(() => availableGroups(state), [state.task.disciplineId]);
  const groups = selectedGroupObjects(state);
  const students = totalStudents(state);
  const errors = validateStep(state, state.step);
  const warnings = warningsFor(state);

  if (state.published) {
    return (
      <main className="page">
        <PublishedScreen
          payload={state.published}
          students={students}
          onReset={() => dispatch({ type: 'reset' })}
        />
      </main>
    );
  }

  const { title, sub } = TITLES[state.step - 1];

  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">{discipline.name} · {discipline.stream}</p>
        <h1 className="page-title">Нове завдання</h1>
      </header>

      <Stepper current={state.step} onGo={(step) => dispatch({ type: 'goto', step })} />

      <section className="card" aria-labelledby="step-title">
        <h2 className="card-title" id="step-title">{title}</h2>
        <p className="card-sub">{sub}</p>

        {state.step === 1 && <StepDescription task={state.task} dispatch={dispatch} />}
        {state.step === 2 && (
          <StepGroups state={state} discipline={discipline} available={available} dispatch={dispatch} />
        )}
        {state.step === 3 && <StepDeadlines state={state} groups={groups} dispatch={dispatch} />}
        {state.step === 4 && (
          <StepReview state={state} discipline={discipline} groups={groups}
                      students={students} warnings={warnings} />
        )}

        {errors.length > 0 && state.step !== 4 && (
          <ul className="errors" role="status">
            {errors.map((e) => <li key={e}>{e}</li>)}
          </ul>
        )}
      </section>

      <nav className="actions" aria-label="Навігація майстром">
        <span className="actions-info">
          Крок {state.step} з 4 · {groups.length ? `${groups.length} груп · ${students} студентів` : 'групи ще не вибрані'}
        </span>
        <button type="button" className="btn" disabled={state.step === 1}
                onClick={() => dispatch({ type: 'back' })}>Назад</button>
        {state.step < 4 ? (
          <button type="button" className="btn btn-primary" disabled={errors.length > 0}
                  onClick={() => dispatch({ type: 'next' })}>Далі</button>
        ) : (
          <button type="button" className="btn btn-primary"
                  onClick={() => dispatch({ type: 'publish' })}>Опублікувати завдання</button>
        )}
      </nav>
    </main>
  );
}
