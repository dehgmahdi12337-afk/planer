'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const source = fs.readFileSync(
  path.join(__dirname, '../app/src/main/assets/database.js'),
  'utf8'
);
const htmlSource = fs.readFileSync(
  path.join(__dirname, '../app/src/main/assets/planner.html'),
  'utf8'
);

function databaseContext() {
  const context = vm.createContext({});
  vm.runInContext(source, context, { filename: 'database.js' });
  return context;
}

function pageCompatibilityContext() {
  const start = htmlSource.indexOf('function fromV4State(o)');
  const end = htmlSource.indexOf('function load()', start);
  assert.ok(start >= 0 && end > start, 'embedded compatibility helpers must be present');
  const context = vm.createContext({ cleanHTML: value => value });
  vm.runInContext(htmlSource.slice(start, end), context, { filename: 'planner.html data helpers' });
  return context;
}

test('v3 migration separates daily habits and moves their history', () => {
  const db = databaseContext();
  const migrated = db.normalizeImport({
    app: 'planner',
    v: 3,
    tasks: [
      { id: 'habit-1', title: 'Read', type: 'd' },
      { id: 'task-1', title: 'Plan', type: 'w' }
    ],
    R: {
      'habit-1': { '2026-03-01': { d: 1, a: 10 } },
      'task-1': { '2026-03-02': { d: 1 } }
    }
  });

  assert.equal(migrated.v, 4);
  assert.deepEqual(JSON.parse(JSON.stringify(migrated.tasks.map(x => x.id))), ['task-1']);
  assert.deepEqual(JSON.parse(JSON.stringify(migrated.habits.map(x => x.id))), ['habit-1']);
  assert.equal(migrated.HR['habit-1']['2026-03-01'].a, 10);
  assert.equal(migrated.R['task-1']['2026-03-02'].d, 1);
});

test('v3 restore rejects unsupported task shapes', () => {
  const db = databaseContext();
  const normalized = db.normalizeImport({
    app: 'planner',
    v: 3,
    tasks: [{ id: 'bad-task', title: 'Unknown type', type: 'x' }],
    R: {}
  });

  assert.equal(normalized, null);
});

test('restore merge keeps current entity details and unions unique history', () => {
  const db = databaseContext();
  const merged = db.mergeStates(
    {
      tasks: [{ id: 'task-1', title: 'Current title', type: 'w' }],
      habits: [],
      R: {
        'task-1': {
          occurrence: { d: 1, ss: [{ i: 'session-1', m: 10, t: 1 }] }
        }
      },
      HR: {},
      notes: []
    },
    {
      tasks: [
        { id: 'task-1', title: 'Backup title', type: 'm' },
        { id: 'task-2', title: 'Backup-only task', type: 'w' }
      ],
      habits: [],
      R: {
        'task-1': {
          occurrence: {
            d: 1,
            ss: [
              { i: 'session-1', m: 10, t: 1 },
              { i: 'session-2', m: 3, t: 2 }
            ]
          },
          legacy: { d: 1, a: 5 }
        }
      },
      HR: {},
      notes: []
    }
  );

  assert.equal(merged.tasks.find(x => x.id === 'task-1').title, 'Current title');
  assert.ok(merged.tasks.some(x => x.id === 'task-2'));
  assert.equal(merged.R['task-1'].occurrence.ss.length, 2);
  assert.equal(merged.R['task-1'].occurrence.a, 13);
  assert.equal(merged.R['task-1'].legacy.a, 5);
});

test('merge preserves a legacy total when the other record has session details', () => {
  const db = databaseContext();
  const merged = db.mergeStates(
    {
      tasks: [],
      habits: [],
      R: { task: { occurrence: { d: 1, ss: [{ i: 'session-1', m: 10, t: 1 }] } } },
      HR: {},
      notes: []
    },
    {
      tasks: [],
      habits: [],
      R: { task: { occurrence: { d: 1, a: 5 } } },
      HR: {},
      notes: []
    }
  );

  assert.equal(merged.R.task.occurrence.a, 15);
  assert.equal(merged.R.task.occurrence.ss.length, 2);
});

test('embedded v4 compatibility keeps habits and history when converting', () => {
  const page = pageCompatibilityContext();
  const state = {
    v: 4,
    tasks: [{ id: 'task-1', title: 'Current task', type: 'w' }],
    habits: [{ id: 'habit-1', title: 'Read', days: [0, 1] }],
    R: { 'task-1': { '2026-03-01': { d: 1 } } },
    HR: { 'habit-1': { '2026-03-01': { d: 1 } } },
    notes: [{ id: 'note-1', body: '<p>saved</p>' }]
  };

  assert.equal(page.validV4State(state), true);
  const converted = page.fromV4State(state);
  assert.deepEqual(JSON.parse(JSON.stringify(converted.tasks.map(x => x.type))), ['w', 'd']);
  assert.equal(converted.R['habit-1']['2026-03-01'].d, 1);
  assert.equal(converted.notes[0].body, '<p>saved</p>');
});

test('embedded restore merge keeps current details and unions unique history', () => {
  const page = pageCompatibilityContext();
  const merged = page.mergeStates(
    {
      tasks: [{ id: 'task-1', title: 'Current title', type: 'w' }],
      R: { 'task-1': { occurrence: { d: 1, ss: [{ i: 'session-1', m: 10, t: 1 }] } } },
      notes: [{ id: 'note-1', title: 'Current note' }],
      theme: 'current'
    },
    {
      tasks: [
        { id: 'task-1', title: 'Backup title', type: 'm' },
        { id: 'task-2', title: 'Backup-only task', type: 'w' }
      ],
      R: {
        'task-1': {
          occurrence: {
            d: 1,
            ss: [
              { i: 'session-1', m: 10, t: 1 },
              { i: 'session-2', m: 5, t: 2 }
            ]
          }
        }
      },
      notes: [{ id: 'note-1', title: 'Backup note' }, { id: 'note-2', title: 'Restored note' }],
      theme: 'backup'
    }
  );

  assert.equal(merged.tasks.find(x => x.id === 'task-1').title, 'Current title');
  assert.ok(merged.tasks.some(x => x.id === 'task-2'));
  assert.equal(merged.R['task-1'].occurrence.ss.length, 2);
  assert.equal(merged.R['task-1'].occurrence.a, 15);
  assert.equal(merged.notes.find(x => x.id === 'note-1').title, 'Current note');
  assert.ok(merged.notes.some(x => x.id === 'note-2'));
  assert.equal(merged.theme, 'current');
});

test('embedded v4 compatibility rejects malformed entities', () => {
  const page = pageCompatibilityContext();
  assert.equal(page.validV4State({
    tasks: [{ id: 'bad-task', title: 'Unknown type', type: 'd' }],
    habits: [],
    R: {},
    HR: {}
  }), false);
});
