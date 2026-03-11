/* ============================================================
   WHAT NEXT: TBD — THE GAME
   UI — All rendering functions and DOM helpers
   ============================================================ */

'use strict';

const UI = (function () {

  /* ── HELPERS ─────────────────────────────────────────────── */

  function parseMarkdown(text) {
    // Bold, italic, newlines — trusted content only
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  function qualLabel(value) {
    if (value <= 20) return 'CRITICAL';
    if (value <= 40) return 'LOW';
    if (value <= 60) return 'MODERATE';
    if (value <= 80) return 'STRONG';
    return 'EXCELLENT';
  }

  const STAT_NAMES = {
    episodeQuality: 'EP.QUAL',
    audienceTrust:  'TRUST',
    sponsorSat:     'SPONSOR',
    stress:         'STRESS'
  };

  /* ── HUD ─────────────────────────────────────────────────── */

  function updateHUD(state) {
    const root = document.getElementById('game-root');
    if (!root) return;

    // Show/hide header
    if (state.screen === 'title') {
      root.className = 'screen-title';
    } else {
      root.className = '';
    }

    // Update day label
    const dayEl = document.getElementById('header-day');
    if (dayEl) {
      dayEl.textContent = state.screen !== 'title'
        ? 'DAY ' + state.day + '/5'
        : '';
    }

    // Update bars
    const stats = state.stats;
    Object.keys(stats).forEach(function (key) {
      const bar = document.getElementById('bar-' + key);
      if (bar) bar.style.width = stats[key] + '%';
    });
  }

  /* ── SCREEN DISPATCHER ───────────────────────────────────── */

  function renderScreen(state) {
    updateHUD(state);

    const el = document.getElementById('screen-content');
    if (!el) return;

    switch (state.screen) {
      case 'title':       el.innerHTML = renderTitle(state);     break;
      case 'day_intro':   el.innerHTML = renderDayIntro(state);  break;
      case 'scene':       el.innerHTML = renderScene(state);     break;
      case 'result':      el.innerHTML = renderResult(state);    break;
      case 'day_end':     el.innerHTML = renderDayEnd(state);    break;
      case 'end_screen':  el.innerHTML = renderEndScreen(state); break;
      case 'epilogue':    el.innerHTML = renderEpilogue(state);  break;
      case 'credits':     el.innerHTML = renderCredits(state);   break;
      default:            el.innerHTML = renderTitle(state);
    }

    // Move focus to content for keyboard users
    el.focus();
  }

  /* ── TITLE SCREEN ────────────────────────────────────────── */

  function renderTitle(state) {
    const hasSave = state._hasSave;
    const continueBtn = hasSave
      ? '<button class="action-btn" data-action="continue">▶ CONTINUE</button>'
      : '';

    return `
      <div class="title-screen">
        <div class="title-art">
          <p class="title-border">══════════════════════════</p>
          <h1 class="title-main">WHAT NEXT:<br>TBD</h1>
          <h2 class="title-sub">THE GAME</h2>
          <p class="title-border">══════════════════════════</p>
        </div>
        <p class="title-tag">A SLATE PODCAST</p>
        <p class="title-flavor">
          A week in the life of a podcast producer.<br>
          Technology. Society. Deadlines.
        </p>
        <div class="title-menu">
          <button class="action-btn" data-action="new-game">▶ NEW GAME</button>
          ${continueBtn}
        </div>
      </div>
    `;
  }

  /* ── DAY INTRO SCREEN ────────────────────────────────────── */

  function renderDayIntro(state) {
    const dayData = GAME_CONTENT.days[state.day - 1];
    const recap   = renderDayRecap(state);

    return `
      <div class="day-intro-screen">
        <p class="day-eyebrow">── WHAT NEXT: TBD ──</p>
        <p class="day-number">${dayData.title}</p>
        <h2 class="day-title">"${dayData.subtitle}"</h2>
        <div class="day-intro-text">${parseMarkdown(dayData.dayIntroText)}</div>
        ${recap}
        <button class="action-btn" data-action="begin-day">[BEGIN DAY ${state.day}]</button>
      </div>
    `;
  }

  function renderDayRecap(state) {
    if (state.day === 1) return '';

    const prevDayHistory = state.history.filter(function (h) {
      return h.day === state.day - 1;
    });

    if (!prevDayHistory.length) return '';

    const items = prevDayHistory.map(function (h) {
      return '<p class="day-recap-item">' + h.choiceLabel + '</p>';
    }).join('');

    return `
      <div class="day-recap">
        <p class="day-recap-label">PREVIOUSLY...</p>
        ${items}
      </div>
    `;
  }

  /* ── SCENE SCREEN ────────────────────────────────────────── */

  function renderScene(state) {
    const scenes = getVisibleScenes(state);
    const scene  = scenes[state.scene];

    if (!scene) return '<p style="color:var(--red)">SCENE NOT FOUND</p>';

    const speaker = scene.speaker
      ? '<span class="speaker-label">// ' + scene.speaker + '</span>'
      : '';

    const choicesHtml = scene.choices.map(function (choice, idx) {
      return renderChoiceCard(choice, idx);
    }).join('');

    return `
      <div class="scene-screen">
        <div class="scene-meta">
          <span class="location-label">📍 ${scene.location}</span>
          ${speaker}
        </div>
        <div class="scene-text">
          ${parseMarkdown(scene.text)}<span class="cursor">_</span>
        </div>
        <p class="choices-prompt">── WHAT DO YOU DO? ──</p>
        <div class="choices-area">
          ${choicesHtml}
        </div>
      </div>
    `;
  }

  function renderChoiceCard(choice, idx) {
    return `
      <button class="choice-card"
              data-action="choose"
              data-choice-index="${idx}">
        <span class="choice-label">${choice.label}</span>
        <span class="choice-preview">${choice.preview}</span>
      </button>
    `;
  }

  /* ── RESULT SCREEN ───────────────────────────────────────── */

  function renderResult(state) {
    const last = state.history[state.history.length - 1];
    if (!last) return '';

    const statChangesHtml = renderStatChanges(last.statDeltas);

    return `
      <div class="result-screen">
        <p class="result-eyebrow">── RESULT ──</p>
        <div class="result-text">
          ${parseMarkdown(last.result)}
        </div>
        ${statChangesHtml}
        <button class="action-btn" data-action="continue-result">[CONTINUE]</button>
      </div>
    `;
  }

  function renderStatChanges(deltas) {
    if (!deltas) return '';

    const rows = Object.entries(deltas)
      .filter(function (e) { return e[1] !== 0; })
      .map(function (e) {
        const key   = e[0];
        const val   = e[1];
        const label = STAT_NAMES[key] || key.toUpperCase();
        const sign  = val > 0 ? '+' : '';
        const arrow = val > 0 ? '▲' : '▼';
        const cls   = val > 0 ? 'positive' : 'negative';
        return `
          <div class="stat-change-row">
            <span class="stat-change-name">${label}</span>
            <span class="stat-change-delta ${cls}">${arrow} ${sign}${val}</span>
          </div>
        `;
      }).join('');

    if (!rows) return '';

    return `
      <div class="stat-changes">
        <p class="stat-changes-label">STAT CHANGES</p>
        ${rows}
      </div>
    `;
  }

  /* ── DAY END SCREEN ──────────────────────────────────────── */

  function renderDayEnd(state) {
    const dayData = GAME_CONTENT.days[state.day - 1];
    const isLastDay = state.day === 5;

    const todaysHistory = state.history.filter(function (h) {
      return h.day === state.day;
    });

    const historyItems = todaysHistory.map(function (h) {
      return '<p class="day-end-history-item">' + h.choiceLabel + '</p>';
    }).join('');

    const nextLabel = isLastDay ? '[SEE RESULTS]' : '[NEXT DAY ▶]';
    const nextAction = isLastDay ? 'see-results' : 'next-day';

    return `
      <div class="day-end-screen">
        <p class="day-end-eyebrow">── END OF DAY ${state.day} ──</p>
        <p class="day-end-label">${dayData.title} COMPLETE</p>
        <div class="day-end-text">${parseMarkdown(dayData.dayEndText)}</div>
        <div class="day-end-history">
          <p class="day-end-history-label">TODAY'S DECISIONS</p>
          ${historyItems}
        </div>
        <button class="action-btn" data-action="${nextAction}">${nextLabel}</button>
      </div>
    `;
  }

  /* ── END SCREEN ──────────────────────────────────────────── */

  function renderEndScreen(state) {
    const ending = GAME_CONTENT.endings[state.endingId] || GAME_CONTENT.endings.solid_work;
    const finalStats = renderFinalStats(state.stats);

    return `
      <div class="end-screen">
        <p class="ending-eyebrow">── FRIDAY EPISODE — RESULT ──</p>
        <h2 class="ending-title">${ending.title}</h2>
        <div class="ending-body">${parseMarkdown(ending.bodyText)}</div>
        <div class="final-stats">
          <p class="final-stats-label">FINAL STATS</p>
          ${finalStats}
        </div>
        <div class="end-actions">
          <button class="action-btn" data-action="see-epilogue">[MEANWHILE, ON SUNDAY...]</button>
        </div>
      </div>
    `;
  }

  function renderFinalStats(stats) {
    return Object.entries(stats).map(function (e) {
      const key   = e[0];
      const val   = e[1];
      const label = STAT_NAMES[key] || key.toUpperCase();
      return `
        <div class="final-stat-row">
          <span class="final-stat-name">${label}</span>
          <span class="final-stat-val">${qualLabel(val)} (${val})</span>
        </div>
      `;
    }).join('');
  }

  /* ── EPILOGUE SCREEN ─────────────────────────────────────── */

  function renderEpilogue(state) {
    const outcome = GAME_CONTENT.patrickOutcomes[state.patrickOutcome] ||
                    GAME_CONTENT.patrickOutcomes.safe;

    return `
      <div class="epilogue-screen">
        <p class="epilogue-eyebrow">── PATRICK'S SHOW ──</p>
        <h2 class="epilogue-header">MEANWHILE, ON SUNDAY...</h2>
        <h3 class="epilogue-title">${outcome.title}</h3>
        <div class="epilogue-text">${parseMarkdown(outcome.text)}</div>
        <button class="action-btn" data-action="see-credits">[SEE CREDITS]</button>
      </div>
    `;
  }

  /* ── CREDITS SCREEN ──────────────────────────────────────── */

  function renderCredits(state) {
    return `
      <div class="credits-screen">
        <h2 class="credits-title">CREDITS</h2>

        <div class="credits-block">
          <p class="credits-section-label">WHAT NEXT: TBD — THE GAME</p>
          <p class="credits-line">PRODUCED BY EVAN CAMPBELL</p>
        </div>

        <p class="credits-divider">──────────────────────────</p>

        <div class="credits-block">
          <p class="credits-section-label">CAST</p>
          <p class="credits-line">EVAN CAMPBELL — Producer</p>
          <p class="credits-line">PATRICK FORT — Co-Producer</p>
          <p class="credits-line">LIZZIE O'LEARY — Host</p>
          <p class="credits-line">PAIGE OSBURN — Editor</p>
          <p class="credits-line">JORDAN CHU — Source</p>
          <p class="credits-line">DR. LENA OKAFOR — Researcher</p>
          <p class="credits-line">MARCUS WEBB — Sponsor</p>
          <p class="credits-line">RAY — Audio Engineer</p>
        </div>

        <p class="credits-divider">──────────────────────────</p>

        <div class="credits-block">
          <p class="credits-real-show">
            WHAT NEXT: TBD IS A REAL PODCAST<br>
            FROM SLATE ABOUT TECHNOLOGY AND<br>
            HOW IT'S CHANGING EVERYTHING.
          </p>
        </div>

        <div class="credits-actions">
          <button class="action-btn" data-action="restart">[PLAY AGAIN ↩]</button>
        </div>
      </div>
    `;
  }

  /* ── VISIBLE SCENES HELPER ───────────────────────────────── */

  function getVisibleScenes(state) {
    const dayData = GAME_CONTENT.days[state.day - 1];
    if (!dayData) return [];
    return dayData.scenes.filter(function (scene) {
      return sceneIsVisible(scene, state);
    });
  }

  function sceneIsVisible(scene, state) {
    if (!scene.conditions) return true;

    const cond = scene.conditions;
    const flags = cond.flags || {};
    const flagsAny = cond.flagsAny || [];
    const stats = cond.stats || {};

    // All required flags must match
    for (const key in flags) {
      if (state.flags[key] !== flags[key]) return false;
    }

    // At least one of flagsAny must be true
    if (flagsAny.length > 0) {
      const anyTrue = flagsAny.some(function (f) {
        return state.flags[f] === true;
      });
      if (!anyTrue) return false;
    }

    // Stat constraints
    for (const stat in stats) {
      const val = state.stats[stat];
      const constraint = stats[stat];
      if (constraint.min !== undefined && val < constraint.min) return false;
      if (constraint.max !== undefined && val > constraint.max) return false;
    }

    return true;
  }

  /* ── PUBLIC API ──────────────────────────────────────────── */

  return {
    renderScreen:      renderScreen,
    updateHUD:         updateHUD,
    getVisibleScenes:  getVisibleScenes,
    sceneIsVisible:    sceneIsVisible
  };

}());
