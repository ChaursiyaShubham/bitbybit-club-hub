/* ==========================================================================
   BitByBit Club — VIT Bhopal | Interactive App Controller
   Zero-build Vanilla JS with localStorage persistence + CSV export
   ========================================================================== */

(function () {
  const Data = window.BitByBitData;
  const KEYS = {
    theme: 'bbb_theme_v1',
    regs: 'bbb_regs_v1',
    checks: 'bbb_checks_v1',
    feedback: 'bbb_feedback_v1'
  };

  const SUN_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const STAR_LABELS = {
    1: '1 / 5 — Needs work',
    2: '2 / 5 — Fair',
    3: '3 / 5 — Good',
    4: '4 / 5 — Very Good',
    5: '5 / 5 — Excellent'
  };

  const safeLoad = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  };

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const state = {
    filter: 'All',
    eventQuery: '',
    regQuery: '',
    phase: 'before',
    scenarioId: Data.SCENARIOS[0].id,
    fbRating: 5,
    regs: safeLoad(KEYS.regs, Data.SEED_REGISTRATIONS),
    checks: safeLoad(KEYS.checks, { 'bf-1': true, 'bf-2': true, 'bf-3': true }),
    feedback: safeLoad(KEYS.feedback, Data.SEED_FEEDBACK)
  };

  const saveRegs = () => localStorage.setItem(KEYS.regs, JSON.stringify(state.regs));
  const saveChecks = () => localStorage.setItem(KEYS.checks, JSON.stringify(state.checks));
  const saveFeedback = () => localStorage.setItem(KEYS.feedback, JSON.stringify(state.feedback));

  function toast(msg, type = 'info') {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function eventSeatsUsed(evt) {
    const liveCount = state.regs.filter((r) => r.eventId === evt.id).length;
    return Math.min(evt.capacity, evt.registeredBase + liveCount);
  }

  function formatDateShort(iso) {
    return new Date(iso).toLocaleDateString(undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /* ---------- Hero & Metrics ---------- */
  function renderHeroAndStats() {
    const flagship = Data.EVENTS.find((e) => e.flagship) || Data.EVENTS[0];
    const used = eventSeatsUsed(flagship);
    const totalRegs = Data.EVENTS.reduce((acc, e) => acc + eventSeatsUsed(e), 0);
    const avg = state.feedback.length
      ? (state.feedback.reduce((a, f) => a + Number(f.rating || 0), 0) / state.feedback.length).toFixed(1)
      : '0.0';

    document.getElementById('stat-events').textContent = Data.EVENTS.length;
    document.getElementById('stat-registrations').textContent = totalRegs;
    document.getElementById('stat-rating').textContent = avg;

    document.getElementById('hero-event-title').textContent = flagship.title;
    document.getElementById('hero-event-desc').textContent = flagship.desc;
    document.getElementById('hero-event-date').textContent = formatDateShort(flagship.date);
    document.getElementById('hero-event-seats').textContent = `${flagship.capacity - used} seats left`;
    document.getElementById('hero-status-chip').textContent = used >= flagship.capacity ? 'Waitlist' : 'Registration Open';
  }

  function startCountdown() {
    const flagship = Data.EVENTS.find((e) => e.flagship) || Data.EVENTS[0];
    const target = new Date(flagship.date).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
      document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
      document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Responsibilities ---------- */
  function renderPillars() {
    document.getElementById('pillars-grid').innerHTML = Data.PILLARS.map(
      (p) => `
        <article class="pillar-card">
          <div class="pillar-icon mono">${esc(p.num)}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
          <a href="${esc(p.href)}" class="pillar-link">${esc(p.cta)}</a>
        </article>
      `
    ).join('');
  }

  /* ---------- Events Grid ---------- */
  function renderEvents() {
    const q = state.eventQuery.trim().toLowerCase();
    const list = Data.EVENTS.filter((e) => {
      const catOk = state.filter === 'All' || e.category === state.filter;
      const qOk = !q || e.title.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q) || e.platform.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const grid = document.getElementById('events-grid');
    if (!list.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><p class="muted">No events match your search filter.</p></div>`;
      return;
    }

    grid.innerHTML = list.map((e) => {
      const used = eventSeatsUsed(e);
      const pct = Math.round((used / e.capacity) * 100);
      const badgeClass = e.category === 'Hackathon' ? 'indigo' : e.category === 'Workshop' ? 'cyan' : 'amber';
      return `
        <article class="event-card">
          <div class="row" style="justify-content:space-between;">
            <span class="chip ${badgeClass}">${esc(e.category)}</span>
            <span class="chip">${esc(e.lead)}</span>
          </div>
          <h3>${esc(e.title)}</h3>
          <p>${esc(e.desc)}</p>
          <div class="event-meta">
            <span><strong>When:</strong> ${esc(formatDateShort(e.date))}</span>
            <span><strong>Where:</strong> ${esc(e.venue)}</span>
            <span><strong>Stack:</strong> ${esc(e.platform)}</span>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:12px;margin-bottom:5px;">
              <span class="muted">${used} / ${e.capacity} registered</span>
              <strong class="mono">${pct}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${pct > 80 ? 'emerald' : ''}" style="width:${pct}%"></div>
            </div>
          </div>
          <button class="btn btn-primary w-full" data-open-reg="${esc(e.id)}" ${used >= e.capacity ? 'disabled' : ''}>
            ${used >= e.capacity ? 'Seats Full' : 'Register Now →'}
          </button>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-reg]').forEach((btn) => {
      btn.addEventListener('click', () => openRegModal(btn.dataset.openReg));
    });
  }

  /* ---------- Before / During / After Workflow ---------- */
  function renderWorkflow() {
    document.querySelectorAll('[data-phase]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.phase === state.phase);
    });
    const items = Data.WORKFLOWS[state.phase] || [];
    const done = items.filter((i) => state.checks[i.id]).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;

    document.getElementById('wf-progress-label').textContent = `${done} / ${items.length} done (${pct}%)`;
    const bar = document.getElementById('wf-progress-bar');
    bar.style.width = `${pct}%`;
    bar.classList.toggle('emerald', pct === 100);

    const body = document.getElementById('workflow-body');
    body.innerHTML = items.map((item) => {
      const checked = Boolean(state.checks[item.id]);
      return `
        <label class="check-item ${checked ? 'done' : ''}">
          <input type="checkbox" data-check-id="${esc(item.id)}" ${checked ? 'checked' : ''} />
          <div style="flex:1;">
            <div class="row" style="justify-content:space-between;gap:6px;">
              <strong>${esc(item.title)}</strong>
              <span class="chip">${esc(item.owner)}</span>
            </div>
            <small>${esc(item.detail)}</small>
          </div>
        </label>
      `;
    }).join('');

    body.querySelectorAll('[data-check-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.checks[cb.dataset.checkId] = cb.checked;
        saveChecks();
        renderWorkflow();
      });
    });
  }

  /* ---------- Ops Console: Registrations & Platforms ---------- */
  function renderLedger() {
    const q = state.regQuery.trim().toLowerCase();
    const list = state.regs.filter((r) => {
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.ticketId.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.eventTitle.toLowerCase().includes(q) ||
        r.regNo.toLowerCase().includes(q)
      );
    });

    document.getElementById('ledger-subtitle').textContent =
      `Showing ${list.length} of ${state.regs.length} captured form submissions`;

    const tbody = document.getElementById('registrations-tbody');
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px;">No matching registrations found.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(
      (r) => `
        <tr>
          <td><span class="chip emerald mono">${esc(r.ticketId)}</span></td>
          <td><strong>${esc(r.name)}</strong><br/><span class="muted">${esc(r.regNo)} · ${esc(r.email)}</span></td>
          <td>${esc(r.eventTitle)}</td>
          <td>${esc(r.branch)}<br/><span class="muted">${esc(r.year)}</span></td>
          <td><button class="btn btn-sm btn-danger-soft" data-del-reg="${esc(r.ticketId)}">Remove</button></td>
        </tr>
      `
    ).join('');

    tbody.querySelectorAll('[data-del-reg]').forEach((b) => {
      b.addEventListener('click', () => {
        state.regs = state.regs.filter((x) => x.ticketId !== b.dataset.delReg);
        saveRegs();
        renderLedger();
        renderEvents();
        renderHeroAndStats();
        toast('Registration entry removed.', 'info');
      });
    });
  }

  function renderPlatforms() {
    document.getElementById('platforms-list').innerHTML = Data.PLATFORMS.map(
      (p) => `
        <div class="platform-item">
          <div>
            <strong>${esc(p.name)}</strong>
            <small>${esc(p.role)}</small>
          </div>
          <span class="chip emerald">${esc(p.status)}</span>
        </div>
      `
    ).join('');
  }

  function exportCsv() {
    const headers = ['Ticket ID', 'Event', 'Name', 'Reg No', 'Email', 'Branch', 'Year', 'Note', 'Timestamp'];
    const escapeCsv = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = state.regs.map((r) => [
      r.ticketId, r.eventTitle, r.name, r.regNo, r.email, r.branch, r.year, r.note, r.createdAt
    ].map(escapeCsv).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bitbybit-registrations-2026.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`Exported ${state.regs.length} registrations to CSV!`, 'success');
  }

  /* ---------- Incident Playbook ---------- */
  function renderPlaybook() {
    const listEl = document.getElementById('scenario-list');
    listEl.innerHTML = Data.SCENARIOS.map(
      (s) => `
        <button type="button" class="scenario-btn ${s.id === state.scenarioId ? 'active' : ''}" data-scn="${esc(s.id)}">
          <div class="row" style="justify-content:space-between;">
            <strong>${esc(s.title)}</strong>
            <span class="chip ${s.severity === 'High' ? 'rose' : 'amber'}">${esc(s.severity)}</span>
          </div>
          <span>Target recovery: ${esc(s.eta)}</span>
        </button>
      `
    ).join('');

    listEl.querySelectorAll('[data-scn]').forEach((b) => {
      b.addEventListener('click', () => {
        state.scenarioId = b.dataset.scn;
        renderPlaybook();
      });
    });

    const active = Data.SCENARIOS.find((s) => s.id === state.scenarioId) || Data.SCENARIOS[0];
    document.getElementById('scenario-detail').innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <span class="chip ${active.severity === 'High' ? 'rose' : 'amber'}">${esc(active.severity)} Priority</span>
        <span class="chip cyan mono">${esc(active.eta)}</span>
      </div>
      <h3 style="margin:0 0 6px;font-size:19px;">${esc(active.title)}</h3>
      <p class="muted" style="margin:0;">${esc(active.summary)}</p>
      <ol class="step-list">
        ${active.steps.map(
          (st, idx) => `
            <li class="step-item">
              <span class="step-num">${idx + 1}</span>
              <div>
                <strong>${esc(st.title)}</strong>
                <small>${esc(st.desc)}</small>
              </div>
            </li>
          `
        ).join('')}
      </ol>
    `;
  }

  /* ---------- Feedback Hub ---------- */
  function renderFeedback() {
    const total = state.feedback.length;
    const avg = total
      ? (state.feedback.reduce((a, f) => a + Number(f.rating || 0), 0) / total).toFixed(1)
      : '0.0';

    document.getElementById('fb-count-label').textContent = `${total} response${total === 1 ? '' : 's'} collected`;
    document.getElementById('fb-avg-score').textContent = avg;

    document.getElementById('fb-bars').innerHTML = [5, 4, 3, 2, 1].map((star) => {
      const count = state.feedback.filter((f) => Number(f.rating) === star).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `
        <div class="row" style="gap:10px;flex-wrap:nowrap;">
          <span class="mono" style="width:28px;font-size:12px;">${star}★</span>
          <div class="progress-track" style="flex:1;"><div class="progress-fill emerald" style="width:${pct}%"></div></div>
          <span class="muted mono" style="width:36px;text-align:right;font-size:12px;">${count}</span>
        </div>
      `;
    }).join('');

    document.getElementById('fb-feed').innerHTML = state.feedback.slice(0, 6).map(
      (f) => `
        <div class="fb-card">
          <div class="row" style="justify-content:space-between;">
            <strong>${esc(f.name)} <span class="chip" style="margin-left:6px;">${esc(f.category)}</span></strong>
            <span style="color:var(--amber);font-size:13px;">${'★'.repeat(Number(f.rating))}</span>
          </div>
          <div class="muted" style="font-size:11.5px;margin-top:2px;">${esc(f.eventTitle)}</div>
          <p>${esc(f.comment)}</p>
        </div>
      `
    ).join('');
  }

  function setStarRating(val) {
    state.fbRating = val;
    document.querySelectorAll('#fb-stars .star-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.star) <= val);
    });
    document.getElementById('fb-star-label').textContent = STAR_LABELS[val];
  }

  /* ---------- Registration Modal ---------- */
  function openRegModal(preselectedEventId) {
    const select = document.getElementById('rg-event');
    select.innerHTML = Data.EVENTS.map(
      (e) => `<option value="${esc(e.id)}" ${e.id === preselectedEventId ? 'selected' : ''}>${esc(e.title)}</option>`
    ).join('');
    document.getElementById('rg-error').hidden = true;
    document.getElementById('reg-form').hidden = false;
    document.getElementById('reg-success').hidden = true;
    document.getElementById('reg-modal').hidden = false;
  }

  function closeRegModal() {
    document.getElementById('reg-modal').hidden = true;
  }

  function populateEventSelects() {
    const fbSel = document.getElementById('fb-event');
    fbSel.innerHTML = Data.EVENTS.map((e) => `<option>${esc(e.title)}</option>`).join('');
  }

  /* ---------- Initialize ---------- */
  function init() {
    // Theme
    const savedTheme = localStorage.getItem(KEYS.theme) || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('theme-icon').innerHTML = savedTheme === 'dark' ? SUN_SVG : MOON_SVG;

    document.getElementById('theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(KEYS.theme, next);
      document.getElementById('theme-icon').innerHTML = next === 'dark' ? SUN_SVG : MOON_SVG;
    });

    // Mobile menu
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('nav-links').classList.toggle('open');
    });
    document.querySelectorAll('#nav-links a').forEach((a) => {
      a.addEventListener('click', () => document.getElementById('nav-links').classList.remove('open'));
    });

    // Register triggers
    document.getElementById('nav-register-btn').addEventListener('click', () => openRegModal());
    document.getElementById('hero-register-btn').addEventListener('click', () => {
      const flagship = Data.EVENTS.find((e) => e.flagship) || Data.EVENTS[0];
      openRegModal(flagship.id);
    });
    document.getElementById('reg-modal-close').addEventListener('click', closeRegModal);
    document.getElementById('rg-cancel').addEventListener('click', closeRegModal);
    document.getElementById('tk-done-btn').addEventListener('click', closeRegModal);
    document.getElementById('reg-modal').addEventListener('click', (e) => {
      if (e.target.id === 'reg-modal') closeRegModal();
    });

    document.getElementById('tk-copy-btn').addEventListener('click', async () => {
      const id = document.getElementById('tk-id').textContent;
      try {
        await navigator.clipboard.writeText(id);
        toast(`Copied ticket ID: ${id}`, 'success');
      } catch {
        toast(`Ticket ID: ${id}`, 'info');
      }
    });

    document.getElementById('reg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const eventId = document.getElementById('rg-event').value;
      const evt = Data.EVENTS.find((x) => x.id === eventId);
      const name = document.getElementById('rg-name').value.trim();
      const regNo = document.getElementById('rg-regno').value.trim().toUpperCase();
      const email = document.getElementById('rg-email').value.trim().toLowerCase();
      const branch = document.getElementById('rg-branch').value;
      const year = document.getElementById('rg-year').value;
      const note = document.getElementById('rg-note').value.trim() || 'Solo';

      const errEl = document.getElementById('rg-error');
      const duplicate = state.regs.some((r) => r.eventId === eventId && (r.email === email || r.regNo === regNo));
      if (duplicate) {
        errEl.textContent = 'This email or registration number is already registered for this event.';
        errEl.hidden = false;
        return;
      }

      const ticketId = `BBB-2026-${Math.floor(1200 + Math.random() * 8700)}`;
      state.regs.unshift({
        ticketId,
        eventId,
        eventTitle: evt.title,
        name,
        regNo,
        email,
        branch,
        year,
        note,
        createdAt: new Date().toISOString()
      });
      saveRegs();
      renderLedger();
      renderEvents();
      renderHeroAndStats();

      document.getElementById('reg-form').hidden = true;
      document.getElementById('reg-success').hidden = false;
      document.getElementById('tk-event').textContent = evt.title;
      document.getElementById('tk-id').textContent = ticketId;
      document.getElementById('tk-meta').textContent = `${name} (${regNo}) · ${branch} · ${year}`;
      e.target.reset();
      toast(`Registered! Ticket ${ticketId} generated.`, 'success');
    });

    // Event filters & search
    document.getElementById('event-search').addEventListener('input', (e) => {
      state.eventQuery = e.target.value;
      renderEvents();
    });
    document.querySelectorAll('#event-filters .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#event-filters .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderEvents();
      });
    });

    // Workflow phase tabs
    document.querySelectorAll('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.phase = btn.dataset.phase;
        renderWorkflow();
      });
    });

    // Ledger search, demo add, CSV export
    document.getElementById('reg-search').addEventListener('input', (e) => {
      state.regQuery = e.target.value;
      renderLedger();
    });
    document.getElementById('export-csv-btn').addEventListener('click', exportCsv);
    document.getElementById('add-demo-reg-btn').addEventListener('click', () => {
      const evt = Data.EVENTS[Math.floor(Math.random() * Data.EVENTS.length)];
      const n = Math.floor(100 + Math.random() * 899);
      const ticketId = `BBB-2026-${1300 + n}`;
      state.regs.unshift({
        ticketId,
        eventId: evt.id,
        eventTitle: evt.title,
        name: `Sample Student ${n}`,
        regNo: `26BAI10${n}`,
        email: `student${n}@vitbhopal.ac.in`,
        branch: 'CSE (AI & ML)',
        year: '1st Year',
        note: 'Walk-in desk demo',
        createdAt: new Date().toISOString()
      });
      saveRegs();
      renderLedger();
      renderEvents();
      renderHeroAndStats();
      toast(`Added sample entry (${ticketId}).`, 'success');
    });

    // Feedback form
    document.querySelectorAll('#fb-stars .star-btn').forEach((btn) => {
      btn.addEventListener('click', () => setStarRating(Number(btn.dataset.star)));
    });
    document.getElementById('feedback-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.feedback.unshift({
        id: 'fb-' + Date.now(),
        eventTitle: document.getElementById('fb-event').value,
        name: document.getElementById('fb-name').value.trim(),
        category: document.getElementById('fb-category').value,
        rating: state.fbRating,
        comment: document.getElementById('fb-comment').value.trim(),
        createdAt: new Date().toISOString()
      });
      saveFeedback();
      renderFeedback();
      renderHeroAndStats();
      e.target.reset();
      setStarRating(5);
      toast('Thanks! Feedback added to live pulse.', 'success');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeRegModal();
    });

    // Initial render
    populateEventSelects();
    renderPillars();
    renderHeroAndStats();
    renderEvents();
    renderWorkflow();
    renderLedger();
    renderPlatforms();
    renderPlaybook();
    renderFeedback();
    startCountdown();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
