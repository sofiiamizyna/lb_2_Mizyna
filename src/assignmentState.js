// Стан майстра та правила переходів між кроками.
// Уся логіка зібрана в reducer, щоб її можна було тестувати окремо від UI.

import { DISCIPLINES, GROUPS } from './data/stream.js';

export const DEFAULT_TIME = '23:59';

export const initialState = {
  step: 1,
  published: null,
  task: {
    title: 'Лабораторна робота №4. Нормалізація схеми БД',
    type: 'Лабораторна робота',
    disciplineId: 'db',
    maxScore: 20,
    instructions: 'Привести схему БД із завдання №3 до третьої нормальної форми. Здати звіт у PDF та SQL-скрипт.'
  },
  selectedGroups: [],
  deadlineMode: 'same',           // 'same' | 'per-group'
  baseDeadline: { date: '', time: DEFAULT_TIME },
  perGroup: {}                    // { [groupId]: { date, time } }
};

export function disciplineOf(state) {
  return DISCIPLINES.find((d) => d.id === state.task.disciplineId);
}

// Групи, доступні для вибору: лише ті, що вчаться за однією робочою програмою.
export function availableGroups(state) {
  const ids = disciplineOf(state).groupIds;
  return GROUPS.filter((g) => ids.includes(g.id));
}

export function selectedGroupObjects(state) {
  return GROUPS.filter((g) => state.selectedGroups.includes(g.id));
}

export function totalStudents(state) {
  return selectedGroupObjects(state).reduce((sum, g) => sum + g.students, 0);
}

// Ефективний дедлайн групи: власний, якщо заданий, інакше базовий.
export function deadlineFor(state, groupId) {
  if (state.deadlineMode === 'same') return state.baseDeadline;
  return state.perGroup[groupId] ?? state.baseDeadline;
}

export function isWeekend(dateStr) {
  if (!dateStr) return false;
  const day = new Date(`${dateStr}T00:00:00`).getDay();
  return day === 0 || day === 6;
}

export function isPast(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${dateStr}T00:00:00`) < today;
}

// Перевірка кроку: повертає список помилок. Порожній список = крок пройдено.
export function validateStep(state, step) {
  const errors = [];
  if (step === 1) {
    if (!state.task.title.trim()) errors.push('Вкажіть назву завдання.');
    const score = Number(state.task.maxScore);
    if (!Number.isFinite(score) || score <= 0 || score > 100) {
      errors.push('Максимальний бал має бути числом від 1 до 100.');
    }
  }
  if (step === 2 && state.selectedGroups.length === 0) {
    errors.push('Виберіть хоча б одну групу потоку.');
  }
  if (step === 3) {
    const checked = state.selectedGroups.map((id) => ({ id, ...deadlineFor(state, id) }));
    if (checked.some((d) => !d.date)) errors.push('Задайте дату дедлайну для кожної вибраної групи.');
    if (checked.some((d) => isPast(d.date))) errors.push('Дедлайн не може бути в минулому.');
    if (checked.some((d) => !d.time)) errors.push('Задайте час здачі.');
  }
  return errors;
}

// Попередження не блокують перехід, але показуються користувачеві.
export function warningsFor(state) {
  const out = [];
  state.selectedGroups.forEach((id) => {
    const group = GROUPS.find((g) => g.id === id);
    const { date } = deadlineFor(state, id);
    if (isWeekend(date)) out.push(`${group.name}: дедлайн припадає на вихідний (${formatDate(date)}).`);
  });
  return out;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
}

// Дані, які пішли б на сервер методом POST /api/assignments.
export function buildPayload(state) {
  return {
    title: state.task.title.trim(),
    type: state.task.type,
    disciplineId: state.task.disciplineId,
    maxScore: Number(state.task.maxScore),
    instructions: state.task.instructions.trim(),
    deadlines: state.selectedGroups.map((id) => ({ groupId: id, ...deadlineFor(state, id) })),
    createdAt: new Date().toISOString()
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case 'field':
      return { ...state, task: { ...state.task, [action.name]: action.value } };

    case 'discipline': {
      // Зміна дисципліни змінює потік, тому групи іншої програми знімаються.
      const next = { ...state, task: { ...state.task, disciplineId: action.value } };
      const allowed = disciplineOf(next).groupIds;
      return { ...next, selectedGroups: state.selectedGroups.filter((id) => allowed.includes(id)) };
    }

    case 'toggleGroup': {
      const has = state.selectedGroups.includes(action.id);
      return {
        ...state,
        selectedGroups: has
          ? state.selectedGroups.filter((id) => id !== action.id)
          : [...state.selectedGroups, action.id]
      };
    }

    case 'toggleAllGroups': {
      const ids = availableGroups(state).map((g) => g.id);
      const all = ids.every((id) => state.selectedGroups.includes(id));
      return { ...state, selectedGroups: all ? [] : ids };
    }

    case 'deadlineMode':
      return { ...state, deadlineMode: action.value };

    case 'baseDeadline':
      return { ...state, baseDeadline: { ...state.baseDeadline, [action.name]: action.value } };

    case 'groupDeadline': {
      const current = deadlineFor(state, action.id);
      return {
        ...state,
        perGroup: { ...state.perGroup, [action.id]: { ...current, [action.name]: action.value } }
      };
    }

    case 'next': {
      if (validateStep(state, state.step).length > 0) return state;
      return { ...state, step: Math.min(4, state.step + 1) };
    }

    case 'back':
      return { ...state, step: Math.max(1, state.step - 1) };

    case 'goto': {
      // Назад по індикатору можна, вперед — лише через «Далі».
      if (action.step > state.step) return state;
      return { ...state, step: action.step };
    }

    case 'publish':
      return { ...state, published: buildPayload(state) };

    case 'reset':
      return { ...initialState, task: { ...initialState.task } };

    default:
      return state;
  }
}
