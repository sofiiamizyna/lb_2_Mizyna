// Довідкові дані предметної області.
// У реальній системі приходять із API деканату; тут — локальний набір.

export const DISCIPLINES = [
  {
    id: 'db',
    name: 'Бази даних',
    stream: 'Потік ІПЗ, 2 курс',
    plan: 'ІПЗ-2026/2027, 90 год',
    groupIds: ['ipz21', 'ipz22', 'ipz23'],
    note: 'Групи КН вивчають «Бази даних» у 3 семестрі за іншою робочою програмою, тому їх не можна додати до цього завдання.'
  },
  {
    id: 'web',
    name: 'Веб-технології',
    stream: 'Спільний потік ІПЗ + КН, 2 курс',
    plan: 'спільна програма, 2026/2027, 60 год',
    groupIds: ['ipz21', 'ipz22', 'ipz23', 'kn21', 'kn22'],
    note: null
  }
];

export const GROUPS = [
  { id: 'ipz21', name: 'ІПЗ-21', speciality: 'Інженерія ПЗ', students: 26 },
  { id: 'ipz22', name: 'ІПЗ-22', speciality: 'Інженерія ПЗ', students: 24 },
  { id: 'ipz23', name: 'ІПЗ-23', speciality: 'Інженерія ПЗ', students: 22 },
  { id: 'kn21', name: 'КН-21', speciality: "Комп'ютерні науки", students: 25 },
  { id: 'kn22', name: 'КН-22', speciality: "Комп'ютерні науки", students: 23 },
  { id: 'kn23', name: 'КН-23', speciality: "Комп'ютерні науки", students: 21 }
];

export const TASK_TYPES = [
  'Лабораторна робота',
  'Практична робота',
  'Домашнє завдання',
  'Тест',
  'Курсовий проєкт'
];

export const STEPS = [
  { num: 1, name: 'Опис', done: 'заповнено' },
  { num: 2, name: 'Групи', done: 'вибрано' },
  { num: 3, name: 'Дедлайни', done: 'задано' },
  { num: 4, name: 'Перевірка', done: 'готово' }
];
