// LIME GYM - Premium Maintenance Workspace

App.pages.maintenance = (() => {

  let state = null;

  function init() {

    $("#page-maintenance").innerHTML = `

      <div class="fitness-workspace">

        <section class="fitness-section-banner">

          <div>
            <span class="fitness-kicker">MAINTENANCE OPERATIONS</span>

            <h2>STAY READY.<br>
              <span>STAY STRONG.</span>
            </h2>

            <p>Prioritize critical machines and keep your gym performing at its best.</p>
          </div>

          <div class="fitness-banner-symbol">
            ${ICON.wrench}
          </div>

        </section>

        <div class="maintenance-kpis">

          <article class="fitness-kpi pending">

            <div class="kpi-head">
              <span>Reported equipment</span>
              <span class="kpi-icon">${ICON.flag}</span>
            </div>

            <strong id="mQueue">—</strong>
            <small>Waiting in FIFO queue</small>

          </article>

          <article class="fitness-kpi critical">

            <div class="kpi-head">
              <span>Prioritized equipment</span>
              <span class="kpi-icon">${ICON.wrench}</span>
            </div>

            <strong id="mHeap">—</strong>
            <small>Ranked in max-heap</small>

          </article>

          <article class="fitness-kpi healthy">

            <div class="kpi-head">
              <span>Completed services</span>
              <span class="kpi-icon">${ICON.check}</span>
            </div>

            <strong id="mServiced">—</strong>
            <small>Successfully serviced</small>

          </article>

        </div>

        <div class="maintenance-board-heading">

          <div>
            <span class="fitness-kicker">WORKFLOW</span>
            <h2>Maintenance board</h2>
            <p>Report → Prioritize → Service</p>
          </div>

          <button class="btn ghost" id="mRefresh">
            Refresh board
          </button>

        </div>

        <div class="maintenance-board">

          <!-- REPORTED -->

          <section class="kanban-column kanban-queue">

            <header class="kanban-header">

              <div>
                <span class="kanban-indicator"></span>
                <strong>Reported</strong>
              </div>

              <span class="kanban-count" id="mQueueCount">0</span>

            </header>

            <p class="kanban-description">
              First in, first out. Equipment waiting to be ranked.
            </p>

            <div class="kanban-list" id="mQueueList"></div>

            <div class="kanban-footer">

              <button class="btn lime block"
                id="mPromote"
                data-need="staff">
                Promote to heap ${ICON.arrow}
              </button>

            </div>

          </section>

          <!-- PRIORITIZED -->

          <section class="kanban-column kanban-heap">

            <header class="kanban-header">

              <div>
                <span class="kanban-indicator"></span>
                <strong>Prioritized</strong>
              </div>

              <span class="kanban-count" id="mHeapCount">0</span>

            </header>

            <p class="kanban-description">
              Ranked by priority score. Highest priority first.
            </p>

            <div class="kanban-list" id="mHeapList"></div>

            <div class="kanban-footer">

              <button class="btn lime block"
                id="mService"
                data-need="staff">

                ${ICON.wrench}
                <span id="mServiceLabel">Service next</span>

              </button>

              <button class="btn ghost block"
                id="mClearHeap"
                data-need="admin">
                Clear priority heap
              </button>

            </div>

          </section>

          <!-- COMPLETED -->

          <section class="kanban-column kanban-completed">

            <header class="kanban-header">

              <div>
                <span class="kanban-indicator"></span>
                <strong>Completed</strong>
              </div>

              <span class="kanban-count" id="mDoneCount">0</span>

            </header>

            <p class="kanban-description">
              Recent completed services, newest first.
            </p>

            <div class="kanban-list" id="mRecent"></div>

            <div class="kanban-footer">

              <button class="btn ghost block"
                id="mClearRecent"
                data-need="admin">
                Clear recent list
              </button>

            </div>

          </section>

        </div>

        <!-- ACTIVITY AND ALGORITHM -->

        <div class="fitness-analytics">

          <section class="fitness-panel">

            <div class="fitness-panel-head">

              <div>
                <span class="fitness-kicker">SYSTEM LOG</span>
                <h3>Maintenance activity</h3>
                <p>Recent changes and completed operations</p>
              </div>

              <span class="fitness-live">● Activity log</span>

            </div>

            <div id="mActivity"></div>

          </section>

          <section class="fitness-panel">

            <div class="fitness-panel-head">

              <div>
                <span class="fitness-kicker">ALGORITHM</span>
                <h3>Priority calculation</h3>
                <p>Severity and equipment usage determine ranking.</p>
              </div>

            </div>

            <div class="priority-formula">

              <span>Severity</span>
              <b>×</b>
              <span id="mWeight">10,000</span>
              <b>+</b>
              <span>Usage</span>

            </div>

            <div class="severity-scale">

              ${[
                ["EXCELLENT", "#c8ff00"],
                ["GOOD", "#8cb300"],
                ["FAIR", "#a3a3a3"],
                ["POOR", "#ffaa5c"],
                ["CRITICAL", "#ff6464"]
              ].map(([c, color], i) => `

                <div>

                  <i style="background:${color}"></i>

                  <strong>${i}</strong>

                  <small>${pretty(c)}</small>

                </div>

              `).join("")}

            </div>

            <div class="algorithm-note">

              <strong>Max-heap prioritization</strong>

              <p>
                Equipment with the highest calculated score
                is serviced first. Severity has a weighted
                contribution to the score, while usage
                increases maintenance priority.
              </p>

              <div class="algorithm-complexity">

                <div>
                  <small>Heap insertion</small>
                  <strong>O(log n)</strong>
                </div>

                <div>
                  <small>Extract maximum</small>
                  <strong>O(log n)</strong>
                </div>

              </div>

            </div>

          </section>

        </div>

      </div>

    `;


    $("#mRefresh").addEventListener("click", load);

    $("#mPromote").addEventListener("click", e => {
      run(
        "/api/maintenance/promote",
        {},
        e.currentTarget
      );
    });

    $("#mService").addEventListener("click", e => {
      run(
        "/api/maintenance/service",
        {},
        e.currentTarget
      );
    });

    $("#mClearRecent").addEventListener("click", async e => {

      const button = e.currentTarget;

      const ok = await confirmDialog(
        "Clear recent services?",
        `<p>Clear the recent completed-services list?</p>`,
        "Clear list",
        true
      );

      if (ok) {
        run("/api/maintenance/clear-recent", {}, button);
      }
    });

    $("#mClearHeap").addEventListener("click", async e => {

      const button = e.currentTarget;

      const ok = await confirmDialog(
        "Clear priority heap?",
        `<p>Remove all ${fmt(state ? state.heap : 0)} machines from the priority heap?</p>
         <p class="muted">Nothing is serviced. Equipment can be flagged again later.</p>`,
        "Clear heap",
        true
      );

      if (ok) {
        run("/api/maintenance/clear-heap", {}, button);
      }
    });

  }


  async function run(path, data, button) {

    await action(path, data, button);
    await load();
  }


  function empty(icon, title, message) {

    return `

      <div class="fitness-empty kanban-empty">

        <div class="fitness-empty-icon">${icon}</div>

        <strong>${title}</strong>

        <p>${message}</p>

      </div>

    `;
  }


  async function load() {

    const s = await api("/api/maintenance");

    if (!s.ok) {

      toast(s.message || "Unable to load maintenance.", true);
      return;
    }

    state = s;

    const queue = s.queueItems || [];
    const top = s.top || [];
    const recent = s.recent || [];

    $("#mQueue").textContent = fmt(s.queue);
    $("#mHeap").textContent = fmt(s.heap);
    $("#mServiced").textContent = fmt(s.serviced);

    $("#mQueueCount").textContent = fmt(s.queue);
    $("#mHeapCount").textContent = fmt(s.heap);
    $("#mDoneCount").textContent = fmt(recent.length);

    $("#mWeight").textContent = fmt(s.severityWeight);


    // REPORTED EQUIPMENT

    $("#mQueueList").innerHTML = queue.length
      ? queue.slice(0, 6).map((e, i) => `

        <article class="kanban-task">

          <div class="kanban-task-top">

            <span class="kanban-position">
              QUEUE #${i + 1}
            </span>

            ${condPill(e.condition)}

          </div>

          <h4>${esc(e.name)}</h4>

          <small>${esc(e.id)}</small>

        </article>

      `).join("") + (
        s.queue > 6
          ? `<div class="kanban-more">+ ${fmt(s.queue - 6)} more waiting</div>`
          : ""
      )
      : empty(
        ICON.flag,
        "No reported equipment",
        "Flag a machine to add it to the maintenance queue."
      );


    $("#mPromote").disabled = s.queue === 0;

    $("#mPromote").innerHTML =
      (s.queue
        ? `Promote ${fmt(s.queue)} machines `
        : "Promote to heap ")
      + ICON.arrow;


    // PRIORITY HEAP

    $("#mHeapList").innerHTML = top.length
      ? top.slice(0, 6).map((e, i) => `

        <article class="kanban-task ${i === 0 ? "kanban-root" : ""}">

          <div class="kanban-task-top">

            <span class="kanban-position">
              ${i === 0 ? "NEXT TO SERVICE" : "PRIORITY #" + (i + 1)}
            </span>

            ${condPill(e.condition)}

          </div>

          <h4>${esc(e.name)}</h4>

          <small>${esc(e.id)} · ${esc(e.location)}</small>

          <div class="kanban-task-score">

            <span>Priority score</span>

            <strong>${fmt(e.priority)}</strong>

          </div>

          <div class="fitness-track">

            <i style="width:${Math.max(
              0,
              Math.min(100, e.priority / Math.max(1, top[0].priority) * 100)
            )}%"></i>

          </div>

          <small>${fmt(e.usage)} uses</small>

        </article>

      `).join("") + (
        s.heap > 6
          ? `<div class="kanban-more">+ ${fmt(s.heap - 6)} more ranked</div>`
          : ""
      )
      : empty(
        ICON.box,
        "No prioritized equipment",
        "Promote the queue to rank machines by maintenance priority."
      );


    $("#mService").disabled = s.heap === 0;
    $("#mClearHeap").disabled = s.heap === 0;

    $("#mServiceLabel").textContent =
      top.length ? "Service next equipment" : "Service next";


    // COMPLETED SERVICES

    $("#mRecent").innerHTML = recent.length
      ? recent.map(r => `

        <article class="kanban-task kanban-success">

          <div class="kanban-task-top">

            <span class="kanban-position">
              ${ICON.check} SERVICED
            </span>

          </div>

          <h4>${esc(r.id)}</h4>

          <small>${esc(r.date)}</small>

          <div class="chips">
            ${condPill(r.before)}
            <span class="muted">→</span>
            ${condPill(r.after)}
          </div>

          <p>${esc(r.note)}</p>

          ${r.by ? `<small>Serviced by ${esc(r.by)}</small>` : ""}

        </article>

      `).join("")
      : empty(
        ICON.check,
        "No completed services",
        "Successfully serviced equipment will appear here."
      );


    $("#mClearRecent").disabled = recent.length === 0;

    $("#mActivity").innerHTML = activityHtml(s.activity);
  }


  async function flagFromHeader(button) {

    const input = $("#hdFlagId");
    const id = input.value.trim();

    if (!id) {

      toast("Enter an equipment ID, e.g. EQ-00042.", true);
      input.focus();

      return;
    }

    const r = await action(
      "/api/maintenance/flag",
      { id },
      button
    );

    if (r.ok) input.value = "";

    await load();
  }


  return {

    title: "Maintenance",

    eyebrow: "Equipment servicing and prioritization",

    actions: () => `

      <label class="inline-input flat" data-need="staff">

        <span class="label">ID</span>

        <input id="hdFlagId"
          class="mono"
          placeholder="EQ-00042"
          style="width:130px"
          autocomplete="off"
          aria-label="Equipment ID to flag">

        <button class="btn lime sm" id="hdFlag">
          Flag
        </button>

      </label>

      <button class="btn ghost"
        id="hdFlagAll"
        data-need="staff">

        ${ICON.flag} Flag all critical

      </button>

    `,

    bindActions: () => {

      $("#hdFlag").addEventListener("click", e => {
        flagFromHeader(e.currentTarget);
      });

      $("#hdFlagId").addEventListener("keydown", e => {

        if (e.key === "Enter") {

          e.preventDefault();
          flagFromHeader($("#hdFlag"));
        }

      });

      $("#hdFlagAll").addEventListener("click", e => {

        run(
          "/api/maintenance/flag-critical",
          {},
          e.currentTarget
        );

      });

    },

    init,
    onShow: load

  };

})();