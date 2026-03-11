/* ============================================================
   WHAT NEXT: TBD — THE GAME
   Engine — State machine, game logic, save/load
   ============================================================ */

'use strict';

(function () {

  /* ── GAME STATE ──────────────────────────────────────────── */

  const INITIAL_STATE = {
    version: '1.0',
    screen:  'title',
    day:     1,
    scene:   0,
    stats: {
      episodeQuality: 50,
      audienceTrust:  50,
      sponsorSat:     50,
      stress:         20
    },
    history:       [],
    flags:         {},
    endingId:      null,
    patrickOutcome: null,
    _hasSave:      false
  };

  let GameState = deepCopy(INITIAL_STATE);

  /* ── PURE UTILITIES ──────────────────────────────────────── */

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function applyStatDeltas(stats, deltas) {
    const stress = stats.stress;
    const highStress = stress >= 80;

    const next = {};
    for (const key in stats) {
      const delta = deltas[key] || 0;
      // High stress reduces positive gains (except stress itself)
      const effective = (highStress && delta > 0 && key !== 'stress')
        ? Math.round(delta * 0.7)
        : delta;
      next[key] = clamp(stats[key] + effective, 0, 100);
    }
    return next;
  }

  /* ── SCENE RESOLUTION ────────────────────────────────────── */

  function getVisibleScenes(day, state) {
    return UI.getVisibleScenes(Object.assign({}, state, { day: day }));
  }

  /* ── CHOICE APPLICATION ──────────────────────────────────── */

  function applyChoice(choice, sceneId) {
    // Apply stat deltas
    GameState.stats = applyStatDeltas(GameState.stats, choice.statDeltas || {});

    // Set flags
    const flags = choice.setFlags || {};
    for (const key in flags) {
      GameState.flags[key] = flags[key];
    }

    // Record history
    GameState.history.push({
      day:         GameState.day,
      sceneId:     sceneId,
      choiceId:    choice.id,
      choiceLabel: choice.label,
      statDeltas:  choice.statDeltas || {},
      result:      choice.result
    });
  }

  /* ── ENDING COMPUTATION ──────────────────────────────────── */

  function computeEnding(state) {
    const eq = state.stats.episodeQuality;
    const at = state.stats.audienceTrust;
    const ss = state.stats.sponsorSat;
    const st = state.stats.stress;
    const f  = state.flags;

    // Priority: flag-driven endings first
    if (f.publishedLeakedDocs && at >= 70) return 'whistleblower_vindicated';
    if (f.censoredByLegalTeam && at >= 60) return 'editorial_integrity';
    if (st >= 85)                           return 'burnout';

    // Stat-driven endings
    if (eq >= 75 && at >= 70)               return 'breakout_hit';
    if (ss >= 75 && eq >= 60)               return 'commercial_success';
    if (at >= 75 && eq < 60)                return 'niche_darling';

    return 'solid_work';
  }

  function computePatrickOutcome(state) {
    const f = state.flags;

    // Nuanced and Tough: flagged script + pushed back on Senator ground rules
    if (f.flaggedPatrickScript && f.patrickPushedBack) return 'nuanced';

    // Safe but Solid: provided some help at any point
    const helped = f.helpedPatrickDay1 ||
                   f.reviewedPatrickQuestions ||
                   f.quickPatrickAdvice ||
                   f.advisedPatrickOnSenator ||
                   f.helpedPatrickDay5 ||
                   f.textedPatrickFix ||
                   f.listenedToPatrick;
    if (helped) return 'safe';

    return 'missed';
  }

  /* ── SAVE / LOAD ─────────────────────────────────────────── */

  const SAVE_KEY = 'wntbd-game-save';

  function saveGame() {
    try {
      const toSave = deepCopy(GameState);
      toSave._hasSave = true;
      localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
    } catch (e) {
      // localStorage not available — silent fail
    }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (saved.version !== INITIAL_STATE.version) return null;
      return saved;
    } catch (e) {
      return null;
    }
  }

  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {}
  }

  /* ── STATE MACHINE ───────────────────────────────────────── */

  function advance(action, payload) {
    switch (GameState.screen) {

      case 'title': {
        if (action === 'new-game') {
          clearSave();
          GameState = deepCopy(INITIAL_STATE);
          GameState.screen = 'day_intro';
          saveGame();
        } else if (action === 'continue') {
          const saved = loadGame();
          if (saved) {
            GameState = saved;
            // Return to the active screen (don't reshow title)
          }
        }
        break;
      }

      case 'day_intro': {
        if (action === 'begin-day') {
          GameState.scene = 0;
          GameState.screen = 'scene';
          saveGame();
        }
        break;
      }

      case 'scene': {
        if (action === 'choose') {
          const scenes  = getVisibleScenes(GameState.day, GameState);
          const scene   = scenes[GameState.scene];
          if (!scene) break;

          const idx    = parseInt(payload.choiceIndex, 10);
          const choice = scene.choices[idx];
          if (!choice) break;

          applyChoice(choice, scene.id);
          GameState.screen = 'result';
          saveGame();
        }
        break;
      }

      case 'result': {
        if (action === 'continue-result') {
          const scenes = getVisibleScenes(GameState.day, GameState);
          GameState.scene += 1;

          if (GameState.scene < scenes.length) {
            GameState.screen = 'scene';
          } else {
            GameState.screen = 'day_end';
          }
          saveGame();
        }
        break;
      }

      case 'day_end': {
        if (action === 'next-day') {
          GameState.day   += 1;
          GameState.scene  = 0;
          GameState.screen = 'day_intro';
          saveGame();
        } else if (action === 'see-results') {
          GameState.endingId      = computeEnding(GameState);
          GameState.patrickOutcome = computePatrickOutcome(GameState);
          GameState.screen = 'end_screen';
          saveGame();
        }
        break;
      }

      case 'end_screen': {
        if (action === 'see-epilogue') {
          GameState.screen = 'epilogue';
          saveGame();
        }
        break;
      }

      case 'epilogue': {
        if (action === 'see-credits') {
          GameState.screen = 'credits';
          saveGame();
        }
        break;
      }

      case 'credits': {
        if (action === 'restart') {
          clearSave();
          GameState = deepCopy(INITIAL_STATE);
          GameState.screen = 'title';
        }
        break;
      }
    }

    UI.renderScreen(GameState);
  }

  /* ── EVENT HANDLER ───────────────────────────────────────── */

  function handleClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const payload = {
      choiceIndex: btn.dataset.choiceIndex
    };

    advance(action, payload);
  }

  /* ── KEYBOARD NAVIGATION ─────────────────────────────────── */

  function handleKeydown(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      const cards = Array.from(document.querySelectorAll('.choice-card'));
      if (!cards.length) return;
      const idx = cards.indexOf(document.activeElement);
      if (idx === -1) {
        cards[0].focus();
      } else if (idx < cards.length - 1) {
        cards[idx + 1].focus();
      }
      e.preventDefault();
    }

    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      const cards = Array.from(document.querySelectorAll('.choice-card'));
      if (!cards.length) return;
      const idx = cards.indexOf(document.activeElement);
      if (idx > 0) cards[idx - 1].focus();
      e.preventDefault();
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const focused = document.activeElement;
      if (focused && (focused.dataset.action || focused.closest('[data-action]'))) {
        focused.click();
        e.preventDefault();
      }
    }
  }

  /* ── INIT ────────────────────────────────────────────────── */

  document.addEventListener('DOMContentLoaded', function () {
    // Check for existing save
    const saved = loadGame();
    if (saved) {
      GameState._hasSave = true;
    }

    // Attach single delegated event listener
    const root = document.getElementById('game-root');
    if (root) {
      root.addEventListener('click', handleClick);
    }

    document.addEventListener('keydown', handleKeydown);

    // Render initial screen
    UI.renderScreen(GameState);
  });

}());
