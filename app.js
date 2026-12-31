/* Workout Logger & Muscle Map - Offline-First PWA */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    ROUTINE: 'wl_pwa_routine_v1',
    DRAFTS: 'wl_pwa_drafts_v1',
    HISTORY: 'wl_pwa_history_v1'
  };

  const MUSCLE_LABELS = {
    chest: 'Chest (Pectorals)',
    front_delts: 'Front Delts',
    side_delts: 'Side Delts',
    rear_delts: 'Rear Delts',
    traps: 'Traps',
    biceps: 'Biceps',
    triceps: 'Triceps',
    forearms: 'Forearms',
    upper_back: 'Upper Back',
    lats: 'Lats',
    lower_back: 'Lower Back',
    abs: 'Abs',
    obliques: 'Obliques',
    glutes: 'Glutes',
    quads: 'Quadriceps',
    hamstrings: 'Hamstrings',
    calves: 'Calves'
  };

  const ALL_MUSCLE_IDS = Object.keys(MUSCLE_LABELS);

  const DAY_META = {
    push: { title: 'Day 1: Push', subtitle: 'Chest · Triceps · Shoulders · Core' },
    pull: { title: 'Day 2: Pull', subtitle: 'Back · Biceps · Shoulders · Core' },
    legs: { title: 'Day 3: Legs', subtitle: 'Legs · Core' }
  };

  const DEFAULT_ROUTINE = {
    push: [
      {
        id: 'push-1',
        name: 'Flat Bench Press',
        italianName: 'Panca piana',
        category: 'Chest',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 10,
        loadNote: '10-10 kg (per side)',
        maxRef: '45 kg',
        notes: '',
        primaryMuscles: ['chest'],
        secondaryMuscles: ['front_delts', 'triceps']
      },
      {
        id: 'push-2',
        name: 'Incline Bench Press',
        italianName: 'Panca inclinata',
        category: 'Chest',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 7.5,
        loadNote: '7.5-7.5 kg (per side)',
        maxRef: '40 kg',
        notes: '',
        primaryMuscles: ['chest', 'front_delts'],
        secondaryMuscles: ['triceps']
      },
      {
        id: 'push-3',
        name: 'Pectoral Machine (Chest Fly)',
        italianName: 'Pectoral machine',
        category: 'Chest',
        sets: 3,
        targetReps: '12',
        isTimed: false,
        defaultWeight: 15,
        loadNote: '15 kg',
        maxRef: '28 kg',
        notes: '',
        primaryMuscles: ['chest'],
        secondaryMuscles: ['front_delts']
      },
      {
        id: 'push-4',
        name: 'Rope Tricep Pushdown',
        italianName: 'Spinte in basso cavi alti corda',
        category: 'Triceps',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 15,
        loadNote: '15 kg',
        maxRef: '23 kg',
        notes: 'High cable with rope attachment',
        primaryMuscles: ['triceps'],
        secondaryMuscles: ['forearms']
      },
      {
        id: 'push-5',
        name: 'High Cable Overhead Tricep Extension',
        italianName: 'Estensione cavi alti',
        category: 'Triceps',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 11,
        loadNote: '11 kg',
        maxRef: '17 kg',
        notes: 'High cable',
        primaryMuscles: ['triceps'],
        secondaryMuscles: ['abs']
      },
      {
        id: 'push-6',
        name: 'Seated Dumbbell Shoulder Press',
        italianName: 'Spinte manubri',
        category: 'Shoulders',
        sets: 4,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 8,
        loadNote: '8-8 kg (per dumbbell)',
        maxRef: '13-13 kg',
        notes: '',
        primaryMuscles: ['front_delts', 'side_delts'],
        secondaryMuscles: ['triceps', 'traps']
      },
      {
        id: 'push-7',
        name: 'Plank',
        italianName: 'Plank',
        category: 'Core',
        sets: 4,
        targetReps: '40 sec',
        isTimed: true,
        defaultWeight: 0,
        loadNote: 'Bodyweight',
        maxRef: '',
        notes: 'Hold 40 sec per set',
        primaryMuscles: ['abs', 'obliques'],
        secondaryMuscles: ['lower_back', 'front_delts']
      },
      {
        id: 'push-8',
        name: 'Side Plank',
        italianName: 'Plank laterali',
        category: 'Core',
        sets: 4,
        targetReps: '30 sec',
        isTimed: true,
        defaultWeight: 0,
        loadNote: 'Bodyweight',
        maxRef: '',
        notes: '4 sets right + 4 sets left (30 sec each)',
        primaryMuscles: ['obliques'],
        secondaryMuscles: ['abs', 'glutes', 'side_delts']
      },
      {
        id: 'push-9',
        name: 'Straight-Arm Weighted Crunch',
        italianName: 'Crunch braccia tese',
        category: 'Core',
        sets: 4,
        targetReps: '12',
        isTimed: false,
        defaultWeight: 5,
        loadNote: '5 kg plate',
        maxRef: '',
        notes: 'Hold 5 kg plate with straight arms',
        primaryMuscles: ['abs'],
        secondaryMuscles: ['obliques', 'front_delts']
      }
    ],
    pull: [
      {
        id: 'pull-1',
        name: 'Wide-Grip Ergonomic Lat Pulldown',
        italianName: 'Lat Machine ergonomica larga',
        category: 'Back',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 40,
        loadNote: '40 kg',
        maxRef: '60 kg',
        notes: '',
        primaryMuscles: ['lats', 'upper_back'],
        secondaryMuscles: ['biceps', 'rear_delts', 'forearms']
      },
      {
        id: 'pull-2',
        name: 'Low Row',
        italianName: 'Low Row',
        category: 'Back',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 37.5,
        loadNote: '37.5 kg',
        maxRef: '65 kg',
        notes: 'Seat 5',
        primaryMuscles: ['upper_back', 'lats'],
        secondaryMuscles: ['rear_delts', 'biceps', 'traps', 'forearms']
      },
      {
        id: 'pull-3',
        name: 'Straight-Arm Cable Pulldown',
        italianName: 'Spinte in basso braccia tese',
        category: 'Back',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 12.5,
        loadNote: '12.5 kg',
        maxRef: '20 kg',
        notes: 'Straight bar',
        primaryMuscles: ['lats'],
        secondaryMuscles: ['triceps', 'rear_delts', 'abs']
      },
      {
        id: 'pull-4',
        name: 'Low Cable Bicep Curl',
        italianName: 'Bicipiti cavi bassi',
        category: 'Biceps',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 12.5,
        loadNote: '12.5 kg',
        maxRef: '20 kg',
        notes: 'Straight bar',
        primaryMuscles: ['biceps'],
        secondaryMuscles: ['forearms']
      },
      {
        id: 'pull-5',
        name: 'Incline Dumbbell Curl (45°)',
        italianName: 'Bicipiti panca inclinata 45°',
        category: 'Biceps',
        sets: 3,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 6,
        loadNote: '6-6 kg (per dumbbell)',
        maxRef: '10-10 kg',
        notes: '45° incline bench',
        primaryMuscles: ['biceps'],
        secondaryMuscles: ['forearms', 'front_delts']
      },
      {
        id: 'pull-6',
        name: 'Dumbbell Upright Row',
        italianName: 'Tirate al mento cavi bassi (Manubri)',
        category: 'Shoulders',
        sets: 4,
        targetReps: '8-10',
        isTimed: false,
        defaultWeight: 6,
        loadNote: '6-6 kg (per dumbbell)',
        maxRef: '10-10 kg',
        notes: 'Perform with dumbbells',
        primaryMuscles: ['side_delts', 'traps'],
        secondaryMuscles: ['front_delts', 'biceps', 'forearms']
      },
      {
        id: 'pull-7',
        name: 'Forehead Plate Crunch',
        italianName: 'Crunch disco su fronte',
        category: 'Core',
        sets: 4,
        targetReps: '15',
        isTimed: false,
        defaultWeight: 5,
        loadNote: '5 kg plate',
        maxRef: '',
        notes: 'Hold 5 kg plate at forehead',
        primaryMuscles: ['abs'],
        secondaryMuscles: ['obliques']
      },
      {
        id: 'pull-8',
        name: 'Mat Oblique Crunches',
        italianName: 'Obliqui tappeto',
        category: 'Core',
        sets: 4,
        targetReps: '15-15',
        isTimed: false,
        defaultWeight: 0,
        loadNote: 'Bodyweight',
        maxRef: '',
        notes: '15 reps per side',
        primaryMuscles: ['obliques'],
        secondaryMuscles: ['abs']
      },
      {
        id: 'pull-9',
        name: 'Side Plank',
        italianName: 'Plank laterali',
        category: 'Core',
        sets: 4,
        targetReps: '30 sec',
        isTimed: true,
        defaultWeight: 0,
        loadNote: 'Bodyweight',
        maxRef: '',
        notes: '4 sets right + 4 sets left (30 sec each)',
        primaryMuscles: ['obliques'],
        secondaryMuscles: ['abs', 'glutes', 'side_delts']
      }
    ],
    legs: [
      {
        id: 'legs-1',
        name: 'Horizontal Leg Press',
        italianName: 'Leg press orizzontale',
        category: 'Legs',
        sets: 3,
        targetReps: '8-12',
        isTimed: false,
        defaultWeight: 130,
        loadNote: '130 kg',
        maxRef: '210 kg',
        notes: 'Backrest 5 · 2 pins visible',
        primaryMuscles: ['quads', 'glutes'],
        secondaryMuscles: ['hamstrings', 'calves']
      },
      {
        id: 'legs-2',
        name: 'Single-Leg Hamstring Curl',
        italianName: 'Ischiocrurali-Leg Curl',
        category: 'Legs',
        sets: 3,
        targetReps: '8-12',
        isTimed: false,
        defaultWeight: 13.75,
        loadNote: '13.75 kg',
        maxRef: '22 kg',
        notes: '3 sets right + 3 sets left',
        primaryMuscles: ['hamstrings'],
        secondaryMuscles: ['calves', 'glutes']
      },
      {
        id: 'legs-3',
        name: 'Leg Extension',
        italianName: 'Leg extension',
        category: 'Legs',
        sets: 3,
        targetReps: '8-12',
        isTimed: false,
        defaultWeight: 40,
        loadNote: '40 kg',
        maxRef: '60 kg',
        notes: 'Machine settings: 2-3-5',
        primaryMuscles: ['quads'],
        secondaryMuscles: []
      },
      {
        id: 'legs-4',
        name: 'Smith Machine Lunges',
        italianName: 'Affondi Multypower',
        category: 'Legs',
        sets: 3,
        targetReps: '15',
        isTimed: false,
        defaultWeight: 5,
        loadNote: '5-5 kg (per side)',
        maxRef: '40 kg',
        notes: '3 sets right + 3 sets left',
        primaryMuscles: ['quads', 'glutes'],
        secondaryMuscles: ['hamstrings', 'calves', 'abs']
      },
      {
        id: 'legs-5',
        name: 'Standing Calf Machine',
        italianName: 'Calf machine',
        category: 'Legs',
        sets: 3,
        targetReps: '15',
        isTimed: false,
        defaultWeight: 32,
        loadNote: '32 kg',
        maxRef: '60 kg',
        notes: 'Height 3',
        primaryMuscles: ['calves'],
        secondaryMuscles: []
      },
      {
        id: 'legs-6',
        name: 'Machine Abdominal Crunch',
        italianName: 'Abdominal crunch',
        category: 'Core',
        sets: 4,
        targetReps: '15',
        isTimed: false,
        defaultWeight: 20,
        loadNote: '20 kg',
        maxRef: '',
        notes: '',
        primaryMuscles: ['abs'],
        secondaryMuscles: ['obliques']
      },
      {
        id: 'legs-7',
        name: 'Weighted Russian Twist',
        italianName: 'Russian twist',
        category: 'Core',
        sets: 4,
        targetReps: '15-15',
        isTimed: false,
        defaultWeight: 5,
        loadNote: '5 kg plate',
        maxRef: '',
        notes: '15 reps per side',
        primaryMuscles: ['obliques', 'abs'],
        secondaryMuscles: ['lower_back']
      },
      {
        id: 'legs-8',
        name: 'Plank',
        italianName: 'Plank',
        category: 'Core',
        sets: 4,
        targetReps: '30 sec',
        isTimed: true,
        defaultWeight: 0,
        loadNote: 'Bodyweight',
        maxRef: '',
        notes: 'Hold 30 sec per set',
        primaryMuscles: ['abs', 'obliques'],
        secondaryMuscles: ['lower_back', 'front_delts']
      }
    ]
  };

  // App State
  let activeTab = 'push';
  let routine = loadJSON(STORAGE_KEYS.ROUTINE, clone(DEFAULT_ROUTINE));
  let drafts = loadJSON(STORAGE_KEYS.DRAFTS, {});
  let history = loadJSON(STORAGE_KEYS.HISTORY, []);
  let expandedExercises = new Set();
  let expandedHistoryIds = new Set();
  let editingContext = null; // { dayKey, exerciseId | null }
  let activeMuscleExercise = null;
  let deferredInstallPrompt = null;
  let toastTimer = null;

  // Helpers
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      showToast('Storage full - export a backup soon');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseDefaultRepValue(targetReps) {
    const match = String(targetReps || '').match(/\d+/);
    return match ? match[0] : '';
  }

  function formatNumber(num) {
    const n = Number(num) || 0;
    return Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function getLastLoggedForExercise(exercise) {
    for (let i = 0; i < history.length; i++) {
      const session = history[i];
      const found = (session.exercises || []).find(
        (ex) => ex.exerciseId === exercise.id || ex.name.toLowerCase() === exercise.name.toLowerCase()
      );
      if (found && found.sets && found.sets.length > 0) {
        return { date: session.date, sets: found.sets };
      }
    }
    return null;
  }

  function ensureDraftForExercise(dayKey, exercise) {
    if (!drafts[dayKey]) drafts[dayKey] = {};
    if (!Array.isArray(drafts[dayKey][exercise.id]) || drafts[dayKey][exercise.id].length === 0) {
      const last = getLastLoggedForExercise(exercise);
      const count = Math.max(1, Number(exercise.sets) || 3);
      const defaultRep = parseDefaultRepValue(exercise.targetReps);
      const rows = [];
      for (let i = 0; i < count; i++) {
        const prevSet = last && last.sets[i] ? last.sets[i] : null;
        rows.push({
          weight: prevSet !== null ? String(prevSet.weight) : String(exercise.defaultWeight ?? 0),
          reps: prevSet !== null ? String(prevSet.reps) : defaultRep,
          done: false
        });
      }
      drafts[dayKey][exercise.id] = rows;
    }
    return drafts[dayKey][exercise.id];
  }

  function computeDayLiveStats(dayKey) {
    const exercises = routine[dayKey] || [];
    let completedSets = 0;
    let totalSets = 0;
    let totalVolume = 0;

    exercises.forEach((ex) => {
      const rows = ensureDraftForExercise(dayKey, ex);
      totalSets += rows.length;
      rows.forEach((r) => {
        if (r.done) {
          completedSets += 1;
          if (!ex.isTimed) {
            const w = parseFloat(r.weight) || 0;
            const reps = parseFloat(r.reps) || 0;
            totalVolume += w * reps;
          }
        }
      });
    });

    return { completedSets, totalSets, totalVolume };
  }

  function updateBottomBar() {
    const bar = document.getElementById('bottomBar');
    if (activeTab === 'history') {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'block';
    const { completedSets, totalSets, totalVolume } = computeDayLiveStats(activeTab);
    document.getElementById('liveSetsSummary').textContent = `${completedSets} / ${totalSets} sets completed`;
    document.getElementById('liveVolumeSummary').textContent = `Session volume: ${formatNumber(totalVolume)} kg`;
  }

  // Rendering
  function render() {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === activeTab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    const container = document.getElementById('mainContent');
    if (activeTab === 'history') {
      renderHistoryView(container);
    } else {
      renderDayView(container, activeTab);
    }
    updateBottomBar();
  }

  function renderDayView(container, dayKey) {
    const meta = DAY_META[dayKey];
    const exercises = routine[dayKey] || [];

    let html = `
      <div class="day-toolbar">
        <div class="day-heading">
          <h2>${escapeHtml(meta.title)}</h2>
          <p>${escapeHtml(meta.subtitle)} &middot; ${exercises.length} exercises</p>
        </div>
        <div class="toolbar-btns">
          <button class="btn btn-secondary btn-sm" data-action="reset-routine" type="button">Reset Routine</button>
          <button class="btn btn-primary btn-sm" data-action="add-exercise" type="button">+ Exercise</button>
        </div>
      </div>
    `;

    if (exercises.length === 0) {
      html += `<div class="empty-state">No exercises in this day yet. Tap <strong>+ Exercise</strong> to add one.</div>`;
      container.innerHTML = html;
      return;
    }

    html += `<div class="exercise-list">`;

    exercises.forEach((ex, index) => {
      const rows = ensureDraftForExercise(dayKey, ex);
      const doneCount = rows.filter((r) => r.done).length;
      const allDone = rows.length > 0 && doneCount === rows.length;
      const isExpanded = expandedExercises.has(ex.id);
      const lastLog = getLastLoggedForExercise(ex);
      const unitLabel = ex.isTimed ? 'Sec' : 'Reps';

      html += `
        <article class="exercise-card ${isExpanded ? 'expanded' : ''} ${allDone ? 'all-done' : ''}" data-ex-id="${escapeHtml(ex.id)}">
          <button class="exercise-header" type="button" data-action="toggle-expand" data-ex-id="${escapeHtml(ex.id)}">
            <div class="exercise-header-left">
              <div class="exercise-badges">
                <span class="cat-badge" data-cat="${escapeHtml(ex.category)}">${escapeHtml(ex.category)}</span>
                <span class="progress-pill ${allDone ? 'done' : ''}">${doneCount}/${rows.length} sets</span>
              </div>
              <h3 class="exercise-name">${escapeHtml(ex.name)}</h3>
              <div class="exercise-meta">
                <span>${rows.length} &times; ${escapeHtml(ex.targetReps)}</span>
                <span>&middot;</span>
                <span>${escapeHtml(ex.loadNote || (ex.defaultWeight ? ex.defaultWeight + ' kg' : 'Bodyweight'))}</span>
              </div>
            </div>
            <svg class="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          <div class="exercise-body">
            <div class="ref-strip">
              ${ex.italianName ? `<span class="ref-chip">Sheet: <strong>${escapeHtml(ex.italianName)}</strong></span>` : ''}
              ${ex.maxRef ? `<span class="ref-chip">Max Ref: <strong>${escapeHtml(ex.maxRef)}</strong></span>` : ''}
              ${ex.notes ? `<span class="ref-chip">Note: <strong>${escapeHtml(ex.notes)}</strong></span>` : ''}
              ${lastLog ? `<span class="ref-chip prev-chip">Last (${new Date(lastLog.date).toLocaleDateString()}): <strong>${escapeHtml(lastLog.sets.map((s) => (ex.isTimed ? `${s.reps}s` : `${s.weight}kg×${s.reps}`)).join(', '))}</strong></span>` : ''}
            </div>

            <div class="exercise-actions-bar">
              <button class="btn btn-sm btn-muscle-map" type="button" data-action="open-muscle-map" data-ex-id="${escapeHtml(ex.id)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="5" r="2.5"/>
                  <path d="M8 10h8l-1 11h-2l-1-6-1 6H9z"/>
                </svg>
                Muscle Map
              </button>
              <button class="btn btn-sm btn-secondary" type="button" data-action="move-up" data-ex-id="${escapeHtml(ex.id)}" ${index === 0 ? 'disabled style="opacity:0.4"' : ''}>&uarr;</button>
              <button class="btn btn-sm btn-secondary" type="button" data-action="move-down" data-ex-id="${escapeHtml(ex.id)}" ${index === exercises.length - 1 ? 'disabled style="opacity:0.4"' : ''}>&darr;</button>
              <button class="btn btn-sm btn-secondary" type="button" data-action="edit-exercise" data-ex-id="${escapeHtml(ex.id)}">Edit</button>
              <button class="btn btn-sm btn-danger-ghost" type="button" data-action="delete-exercise" data-ex-id="${escapeHtml(ex.id)}">Delete</button>
            </div>

            <div class="sets-table">
              <div class="sets-head">
                <span>Set</span>
                <span>Previous</span>
                <span>kg</span>
                <span>${unitLabel}</span>
                <span>Done</span>
                <span></span>
              </div>
              ${rows.map((row, sIdx) => {
                const prev = lastLog && lastLog.sets[sIdx]
                  ? (ex.isTimed ? `${lastLog.sets[sIdx].reps}s` : `${lastLog.sets[sIdx].weight}×${lastLog.sets[sIdx].reps}`)
                  : '—';
                return `
                  <div class="set-row ${row.done ? 'completed' : ''}" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}">
                    <span class="set-num">${sIdx + 1}</span>
                    <span class="set-prev">${escapeHtml(prev)}</span>
                    <input class="set-input" type="number" inputmode="decimal" step="0.25" min="0"
                      data-field="weight" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}"
                      value="${escapeHtml(row.weight)}" aria-label="Set ${sIdx + 1} weight in kg">
                    <input class="set-input" type="number" inputmode="numeric" step="1" min="0"
                      data-field="reps" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}"
                      value="${escapeHtml(row.reps)}" aria-label="Set ${sIdx + 1} ${unitLabel}">
                    <button class="btn-check" type="button" data-action="toggle-set" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}" aria-label="Mark set ${sIdx + 1} done">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </button>
                    <button class="btn-remove-set" type="button" data-action="remove-set" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}" aria-label="Remove set ${sIdx + 1}">&times;</button>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="add-set-wrap">
              <button class="btn btn-sm btn-add-set" type="button" data-action="add-set" data-ex-id="${escapeHtml(ex.id)}">+ Add Set</button>
            </div>
          </div>
        </article>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  function renderHistoryView(container) {
    const totalWorkouts = history.length;
    const lifetimeVolume = history.reduce((acc, s) => acc + (Number(s.totalVolume) || 0), 0);
    const totalSets = history.reduce((acc, s) => acc + (Number(s.totalSets) || 0), 0);

    let html = `
      <div class="day-toolbar">
        <div class="day-heading">
          <h2>History &amp; Stats</h2>
          <p>Stored locally on your device</p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Workouts</div>
          <div class="stat-value">${totalWorkouts}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Sets</div>
          <div class="stat-value">${formatNumber(totalSets)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Volume</div>
          <div class="stat-value">${formatNumber(lifetimeVolume)} kg</div>
        </div>
      </div>

      <section class="backup-card">
        <h3>Offline Backup &amp; Restore</h3>
        <p>Export your routine and full workout log to a JSON file, or restore a backup on a new phone.</p>
        <div class="backup-actions">
          <button class="btn btn-primary btn-sm" type="button" data-action="export-backup">Export Backup (.json)</button>
          <button class="btn btn-secondary btn-sm" type="button" data-action="import-backup">Import Backup (.json)</button>
        </div>
      </section>
    `;

    if (history.length === 0) {
      html += `<div class="empty-state">No saved workouts yet. Complete sets on Push, Pull, or Legs and tap <strong>Save Workout</strong>.</div>`;
      container.innerHTML = html;
      return;
    }

    html += `<div class="history-list">`;
    history.forEach((session) => {
      const isExpanded = expandedHistoryIds.has(session.id);
      const dateStr = new Date(session.date).toLocaleString(undefined, {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      html += `
        <article class="history-card ${isExpanded ? 'expanded' : ''}">
          <button class="history-head" type="button" data-action="toggle-history" data-session-id="${escapeHtml(session.id)}">
            <div>
              <div class="history-title">${escapeHtml(session.dayTitle)}</div>
              <div class="history-sub">${escapeHtml(dateStr)} &middot; ${session.totalSets} sets &middot; ${formatNumber(session.totalVolume)} kg</div>
            </div>
            <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          <div class="history-body">
            ${(session.exercises || []).map((ex) => `
              <div class="history-ex-item">
                <div class="history-ex-name">${escapeHtml(ex.name)}</div>
                <div class="history-sets-chips">
                  ${(ex.sets || []).map((s, i) => `
                    <span class="history-set-chip">S${i + 1}: ${ex.isTimed ? `${s.reps}s` : `${s.weight} kg × ${s.reps}`}</span>
                  `).join('')}
                </div>
              </div>
            `).join('')}
            <div style="margin-top:10px;display:flex;justify-content:flex-end;">
              <button class="btn btn-sm btn-danger-ghost" type="button" data-action="delete-session" data-session-id="${escapeHtml(session.id)}">Delete Session</button>
            </div>
          </div>
        </article>
      `;
    });
    html += `</div>`;
    container.innerHTML = html;
  }

  // Muscle Map Overlay Modal
  function openMuscleModal(exercise) {
    activeMuscleExercise = exercise;
    document.getElementById('muscleModalTitle').textContent = exercise.name;
    document.getElementById('muscleModalSub').textContent = `${exercise.category} · Tap or hover any muscle region to inspect`;

    const primarySet = new Set(exercise.primaryMuscles || []);
    const secondarySet = new Set(exercise.secondaryMuscles || []);

    document.querySelectorAll('.muscle-region').forEach((el) => {
      const mId = el.dataset.muscle;
      el.classList.remove('primary', 'secondary', 'inspected');
      if (primarySet.has(mId)) {
        el.classList.add('primary');
      } else if (secondarySet.has(mId)) {
        el.classList.add('secondary');
      }
    });

    const primaryTags = document.getElementById('primaryMuscleTags');
    const secondaryTags = document.getElementById('secondaryMuscleTags');

    primaryTags.innerHTML = exercise.primaryMuscles && exercise.primaryMuscles.length
      ? exercise.primaryMuscles.map((m) => `<span class="m-tag primary">${escapeHtml(MUSCLE_LABELS[m] || m)}</span>`).join('')
      : `<span style="font-size:0.76rem;color:var(--text-dim)">None</span>`;

    secondaryTags.innerHTML = exercise.secondaryMuscles && exercise.secondaryMuscles.length
      ? exercise.secondaryMuscles.map((m) => `<span class="m-tag secondary">${escapeHtml(MUSCLE_LABELS[m] || m)}</span>`).join('')
      : `<span style="font-size:0.76rem;color:var(--text-dim)">None</span>`;

    const inspector = document.getElementById('muscleInspector');
    inspector.textContent = 'Tap a muscle to inspect';
    inspector.dataset.role = 'none';

    document.getElementById('muscleModal').classList.add('open');
  }

  function closeMuscleModal() {
    document.getElementById('muscleModal').classList.remove('open');
    activeMuscleExercise = null;
  }

  function inspectMuscle(muscleId) {
    if (!activeMuscleExercise || !muscleId) return;
    const isPrimary = (activeMuscleExercise.primaryMuscles || []).includes(muscleId);
    const isSecondary = (activeMuscleExercise.secondaryMuscles || []).includes(muscleId);
    const label = MUSCLE_LABELS[muscleId] || muscleId;
    const roleText = isPrimary ? 'Primary' : (isSecondary ? 'Secondary' : 'Inactive');

    const inspector = document.getElementById('muscleInspector');
    inspector.textContent = `${label}: ${roleText}`;
    inspector.dataset.role = isPrimary ? 'primary' : (isSecondary ? 'secondary' : 'none');

    document.querySelectorAll('.muscle-region').forEach((el) => {
      el.classList.toggle('inspected', el.dataset.muscle === muscleId);
    });
  }

  // Exercise Add / Edit Modal
  let pickerPrimary = new Set();
  let pickerSecondary = new Set();

  function renderMusclePickers() {
    const pWrap = document.getElementById('primaryPicker');
    const sWrap = document.getElementById('secondaryPicker');

    pWrap.innerHTML = ALL_MUSCLE_IDS.map((m) => `
      <button type="button" class="muscle-chip-btn ${pickerPrimary.has(m) ? 'selected-primary' : ''}" data-pick-type="primary" data-muscle="${m}">
        ${escapeHtml(MUSCLE_LABELS[m])}
      </button>
    `).join('');

    sWrap.innerHTML = ALL_MUSCLE_IDS.map((m) => `
      <button type="button" class="muscle-chip-btn ${pickerSecondary.has(m) ? 'selected-secondary' : ''}" data-pick-type="secondary" data-muscle="${m}">
        ${escapeHtml(MUSCLE_LABELS[m])}
      </button>
    `).join('');
  }

  function openEditorModal(dayKey, exercise) {
    editingContext = { dayKey, exerciseId: exercise ? exercise.id : null };
    document.getElementById('editorModalTitle').textContent = exercise ? 'Edit Exercise' : 'Add Exercise';
    document.getElementById('exName').value = exercise ? exercise.name : '';
    document.getElementById('exCategory').value = exercise ? exercise.category : 'Chest';
    document.getElementById('exSets').value = exercise ? exercise.sets : 3;
    document.getElementById('exTargetReps').value = exercise ? exercise.targetReps : '8-10';
    document.getElementById('exDefaultWeight').value = exercise ? (exercise.defaultWeight ?? 0) : 0;
    document.getElementById('exLoadNote').value = exercise ? (exercise.loadNote || '') : '';
    document.getElementById('exMaxRef').value = exercise ? (exercise.maxRef || '') : '';
    document.getElementById('exNotes').value = exercise ? (exercise.notes || '') : '';
    document.getElementById('exIsTimed').checked = exercise ? Boolean(exercise.isTimed) : false;

    pickerPrimary = new Set(exercise ? (exercise.primaryMuscles || []) : []);
    pickerSecondary = new Set(exercise ? (exercise.secondaryMuscles || []) : []);
    renderMusclePickers();

    document.getElementById('editorModal').classList.add('open');
  }

  function closeEditorModal() {
    document.getElementById('editorModal').classList.remove('open');
    editingContext = null;
  }

  // Save Completed Workout Session
  function saveCurrentWorkout() {
    if (activeTab === 'history') return;
    const dayKey = activeTab;
    const exercises = routine[dayKey] || [];
    const loggedExercises = [];
    let totalVolume = 0;
    let totalSets = 0;

    exercises.forEach((ex) => {
      const rows = ensureDraftForExercise(dayKey, ex);
      const completed = rows
        .filter((r) => r.done)
        .map((r) => ({
          weight: parseFloat(r.weight) || 0,
          reps: parseFloat(r.reps) || 0
        }));

      if (completed.length > 0) {
        totalSets += completed.length;
        if (!ex.isTimed) {
          completed.forEach((s) => { totalVolume += s.weight * s.reps; });
        }
        loggedExercises.push({
          exerciseId: ex.id,
          name: ex.name,
          category: ex.category,
          isTimed: Boolean(ex.isTimed),
          sets: completed
        });
      }
    });

    if (loggedExercises.length === 0) {
      showToast('Check off at least one completed set first');
      return;
    }

    const session = {
      id: 'sess-' + Date.now(),
      date: new Date().toISOString(),
      dayKey,
      dayTitle: DAY_META[dayKey].title,
      totalSets,
      totalVolume,
      exercises: loggedExercises
    };

    history.unshift(session);
    saveJSON(STORAGE_KEYS.HISTORY, history);

    // Reset draft checkboxes for this day while keeping weights/reps ready for next time
    delete drafts[dayKey];
    saveJSON(STORAGE_KEYS.DRAFTS, drafts);

    showToast(`Saved ${DAY_META[dayKey].title} (${totalSets} sets)`);
    render();
  }

  // Backup Export & Import
  function exportBackup() {
    const payload = {
      app: 'Workout Logger PWA',
      version: 1,
      exportedAt: new Date().toISOString(),
      routine,
      drafts,
      history
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `workout-logger-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded');
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || !data.routine || !Array.isArray(data.history)) {
          throw new Error('Invalid backup structure');
        }
        routine = data.routine;
        drafts = data.drafts && typeof data.drafts === 'object' ? data.drafts : {};
        history = data.history;
        saveJSON(STORAGE_KEYS.ROUTINE, routine);
        saveJSON(STORAGE_KEYS.DRAFTS, drafts);
        saveJSON(STORAGE_KEYS.HISTORY, history);
        showToast('Backup restored successfully');
        render();
      } catch (err) {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(file);
  }

  // Event Wiring
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.getElementById('saveSessionBtn').addEventListener('click', saveCurrentWorkout);

  document.getElementById('mainContent').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const exId = btn.dataset.exId;

    if (action === 'toggle-expand') {
      if (expandedExercises.has(exId)) {
        expandedExercises.delete(exId);
      } else {
        expandedExercises.add(exId);
      }
      render();
      return;
    }

    if (action === 'open-muscle-map') {
      const ex = (routine[activeTab] || []).find((x) => x.id === exId);
      if (ex) openMuscleModal(ex);
      return;
    }

    if (action === 'toggle-set') {
      const idx = Number(btn.dataset.setIdx);
      const ex = (routine[activeTab] || []).find((x) => x.id === exId);
      if (!ex) return;
      const rows = ensureDraftForExercise(activeTab, ex);
      if (rows[idx]) {
        rows[idx].done = !rows[idx].done;
        saveJSON(STORAGE_KEYS.DRAFTS, drafts);
        render();
      }
      return;
    }

    if (action === 'add-set') {
      const ex = (routine[activeTab] || []).find((x) => x.id === exId);
      if (!ex) return;
      const rows = ensureDraftForExercise(activeTab, ex);
      const lastRow = rows[rows.length - 1] || { weight: String(ex.defaultWeight ?? 0), reps: parseDefaultRepValue(ex.targetReps) };
      rows.push({ weight: lastRow.weight, reps: lastRow.reps, done: false });
      saveJSON(STORAGE_KEYS.DRAFTS, drafts);
      render();
      return;
    }

    if (action === 'remove-set') {
      const idx = Number(btn.dataset.setIdx);
      const ex = (routine[activeTab] || []).find((x) => x.id === exId);
      if (!ex) return;
      const rows = ensureDraftForExercise(activeTab, ex);
      if (rows.length <= 1) {
        showToast('At least 1 set is required');
        return;
      }
      rows.splice(idx, 1);
      saveJSON(STORAGE_KEYS.DRAFTS, drafts);
      render();
      return;
    }

    if (action === 'move-up' || action === 'move-down') {
      const list = routine[activeTab] || [];
      const i = list.findIndex((x) => x.id === exId);
      const target = action === 'move-up' ? i - 1 : i + 1;
      if (i >= 0 && target >= 0 && target < list.length) {
        [list[i], list[target]] = [list[target], list[i]];
        saveJSON(STORAGE_KEYS.ROUTINE, routine);
        render();
      }
      return;
    }

    if (action === 'add-exercise') {
      openEditorModal(activeTab, null);
      return;
    }

    if (action === 'edit-exercise') {
      const ex = (routine[activeTab] || []).find((x) => x.id === exId);
      if (ex) openEditorModal(activeTab, ex);
      return;
    }

    if (action === 'delete-exercise') {
      const list = routine[activeTab] || [];
      const ex = list.find((x) => x.id === exId);
      if (!ex) return;
      if (confirm(`Remove "${ex.name}" from ${DAY_META[activeTab].title}?`)) {
        routine[activeTab] = list.filter((x) => x.id !== exId);
        if (drafts[activeTab]) delete drafts[activeTab][exId];
        saveJSON(STORAGE_KEYS.ROUTINE, routine);
        saveJSON(STORAGE_KEYS.DRAFTS, drafts);
        showToast('Exercise removed');
        render();
      }
      return;
    }

    if (action === 'reset-routine') {
      if (confirm('Reset your 3-day Push / Pull / Legs routine to the original 26 exercises? Your saved workout history will NOT be deleted.')) {
        routine = clone(DEFAULT_ROUTINE);
        drafts = {};
        saveJSON(STORAGE_KEYS.ROUTINE, routine);
        saveJSON(STORAGE_KEYS.DRAFTS, drafts);
        showToast('Routine reset to defaults');
        render();
      }
      return;
    }

    if (action === 'toggle-history') {
      const sid = btn.dataset.sessionId;
      if (expandedHistoryIds.has(sid)) {
        expandedHistoryIds.delete(sid);
      } else {
        expandedHistoryIds.add(sid);
      }
      render();
      return;
    }

    if (action === 'delete-session') {
      const sid = btn.dataset.sessionId;
      if (confirm('Delete this saved workout session?')) {
        history = history.filter((s) => s.id !== sid);
        saveJSON(STORAGE_KEYS.HISTORY, history);
        showToast('Session deleted');
        render();
      }
      return;
    }

    if (action === 'export-backup') {
      exportBackup();
      return;
    }

    if (action === 'import-backup') {
      const input = document.getElementById('importFileInput');
      input.value = '';
      input.click();
    }
  });

  // Auto-save weight & rep edits live
  document.getElementById('mainContent').addEventListener('input', (e) => {
    const input = e.target.closest('.set-input');
    if (!input) return;
    const exId = input.dataset.exId;
    const idx = Number(input.dataset.setIdx);
    const field = input.dataset.field;
    const ex = (routine[activeTab] || []).find((x) => x.id === exId);
    if (!ex) return;
    const rows = ensureDraftForExercise(activeTab, ex);
    if (rows[idx]) {
      rows[idx][field] = input.value;
      saveJSON(STORAGE_KEYS.DRAFTS, drafts);
      updateBottomBar();
    }
  });

  // Import file listener
  document.getElementById('importFileInput').addEventListener('change', (e) => {
    handleImportFile(e.target.files[0]);
  });

  // Muscle modal interactions
  document.getElementById('closeMuscleModal').addEventListener('click', closeMuscleModal);
  document.getElementById('muscleModal').addEventListener('click', (e) => {
    if (e.target.id === 'muscleModal') closeMuscleModal();
  });

  document.querySelectorAll('.muscle-region').forEach((region) => {
    region.addEventListener('mouseenter', () => inspectMuscle(region.dataset.muscle));
    region.addEventListener('click', () => inspectMuscle(region.dataset.muscle));
  });

  // Exercise editor interactions
  document.getElementById('closeEditorModal').addEventListener('click', closeEditorModal);
  document.getElementById('cancelEditorBtn').addEventListener('click', closeEditorModal);
  document.getElementById('editorModal').addEventListener('click', (e) => {
    if (e.target.id === 'editorModal') closeEditorModal();
  });

  document.getElementById('exerciseForm').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-pick-type]');
    if (!chip) return;
    const type = chip.dataset.pickType;
    const m = chip.dataset.muscle;
    if (type === 'primary') {
      if (pickerPrimary.has(m)) {
        pickerPrimary.delete(m);
      } else {
        pickerPrimary.add(m);
        pickerSecondary.delete(m);
      }
    } else {
      if (pickerSecondary.has(m)) {
        pickerSecondary.delete(m);
      } else {
        pickerSecondary.add(m);
        pickerPrimary.delete(m);
      }
    }
    renderMusclePickers();
  });

  document.getElementById('exerciseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!editingContext) return;
    const { dayKey, exerciseId } = editingContext;

    const payload = {
      id: exerciseId || `${dayKey}-${Date.now()}`,
      name: document.getElementById('exName').value.trim(),
      italianName: '',
      category: document.getElementById('exCategory').value,
      sets: Math.max(1, parseInt(document.getElementById('exSets').value, 10) || 3),
      targetReps: document.getElementById('exTargetReps').value.trim() || '10',
      isTimed: document.getElementById('exIsTimed').checked,
      defaultWeight: parseFloat(document.getElementById('exDefaultWeight').value) || 0,
      loadNote: document.getElementById('exLoadNote').value.trim(),
      maxRef: document.getElementById('exMaxRef').value.trim(),
      notes: document.getElementById('exNotes').value.trim(),
      primaryMuscles: Array.from(pickerPrimary),
      secondaryMuscles: Array.from(pickerSecondary)
    };

    if (!routine[dayKey]) routine[dayKey] = [];
    if (exerciseId) {
      const idx = routine[dayKey].findIndex((x) => x.id === exerciseId);
      if (idx >= 0) {
        payload.italianName = routine[dayKey][idx].italianName || '';
        routine[dayKey][idx] = payload;
      }
      showToast('Exercise updated');
    } else {
      routine[dayKey].push(payload);
      expandedExercises.add(payload.id);
      showToast('Exercise added');
    }

    saveJSON(STORAGE_KEYS.ROUTINE, routine);
    closeEditorModal();
    render();
  });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMuscleModal();
      closeEditorModal();
    }
  });

  // PWA Service Worker & Install Prompt
  function updateConnectivityBadge() {
    const dot = document.getElementById('statusDot');
    const text = document.getElementById('statusText');
    if (!navigator.onLine) {
      dot.classList.add('offline');
      text.textContent = 'Offline Mode · Local Data';
    } else {
      dot.classList.remove('offline');
      text.textContent = 'Offline Ready · Local Data';
    }
  }

  window.addEventListener('online', updateConnectivityBadge);
  window.addEventListener('offline', updateConnectivityBadge);
  updateConnectivityBadge();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    document.getElementById('installBtn').classList.add('visible');
  });

  document.getElementById('installBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('Installing Workout Logger...');
    }
    deferredInstallPrompt = null;
    document.getElementById('installBtn').classList.remove('visible');
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial Render
  render();
})();
