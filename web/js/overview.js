// LIME GYM - Premium Fitness Overview

App.pages.overview = (() => {

  const COLORS = {
    EXCELLENT: "#C8FF00",
    GOOD: "#8CB300",
    FAIR: "#A3A3A3",
    POOR: "#FFAA5C",
    CRITICAL: "#FF6464"
  };

  function init() {
    $("#page-overview").innerHTML = `
      <div class="premium-overview">

        <!-- HERO BANNER -->

        <section class="fitness-banner">
          <div class="fitness-banner-content">
            <span class="fitness-kicker">
              LIME GYM / OPERATIONS
            </span>

            <h2>BUILT FOR<br>
              <span>PERFORMANCE.</span>
            </h2>

            <p>
              Keep every machine ready for every workout.
              Monitor equipment health and manage maintenance
              from one powerful workspace.
            </p>

            <div class="fitness-actions">
              <a class="btn lime" href="#equipment">
                Manage equipment ${ICON.arrow}
              </a>

              <a class="btn fitness-secondary" href="#maintenance">
                Maintenance
              </a>
            </div>
          </div>
        </section>

        <!-- KPI CARDS -->

        <div class="fitness-kpis">

          <article class="fitness-kpi">
            <div class="kpi-head">
              <span>Total equipment</span>
              <span class="kpi-icon">${ICON.box}</span>
            </div>
            <strong id="ovTotal">—</strong>
            <small>Registered machines</small>
          </article>

          <article class="fitness-kpi critical">
            <div class="kpi-head">
              <span>Critical equipment</span>
              <span class="kpi-icon">${ICON.flag}</span>
            </div>
            <strong id="ovCritical">—</strong>
            <small>Requires attention</small>
          </article>

          <article class="fitness-kpi healthy">
            <div class="kpi-head">
              <span>Fleet health</span>
              <span class="kpi-icon">${ICON.check}</span>
            </div>
            <strong id="ovHealthy">—</strong>
            <small>Good or excellent condition</small>
          </article>

          <article class="fitness-kpi pending">
            <div class="kpi-head">
              <span>Pending maintenance</span>
              <span class="kpi-icon">${ICON.wrench}</span>
            </div>
            <strong id="ovPending">—</strong>
            <small>Queue and priority heap</small>
          </article>

        </div>

        <!-- ANALYTICS -->

        <div class="fitness-analytics">

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">INVENTORY</span>
                <h3>Equipment distribution</h3>
                <p>Machines across all categories</p>
              </div>

              <a href="#equipment" class="fitness-link">
                View all →
              </a>
            </div>

            <div id="ovFolders" class="fitness-distribution"></div>

          </section>

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">CONDITION</span>
                <h3>Fleet health</h3>
                <p>Equipment condition breakdown</p>
              </div>
            </div>

            <div class="fitness-health">

              <div class="fitness-donut">
                <svg id="ovDonut"
                  viewBox="0 0 160 160"
                  role="img"
                  aria-label="Equipment condition chart">
                </svg>

                <div class="fitness-donut-center">
                  <strong id="ovHealthyRing">—</strong>
                  <small>Healthy</small>
                </div>
              </div>

              <div id="ovLegend" class="fitness-legend"></div>

            </div>

          </section>

        </div>

        <!-- MAINTENANCE PIPELINE -->

        <section class="fitness-panel">

          <div class="fitness-panel-head">
            <div>
              <span class="fitness-kicker">WORKFLOW</span>
              <h3>Maintenance pipeline</h3>
              <p>Track equipment from reporting to servicing</p>
            </div>

            <a href="#maintenance" class="fitness-link">
              Open maintenance →
            </a>
          </div>

          <div class="fitness-pipeline">

            <div class="fitness-stage stage-queue">
              <span>01 / REPORTED</span>
              <strong id="ovQueue">—</strong>
              <p>Waiting in queue</p>
            </div>

            <div class="fitness-stage stage-heap">
              <span>02 / PRIORITIZED</span>
              <strong id="ovHeap">—</strong>
              <p>Priority heap</p>
            </div>

            <div class="fitness-stage stage-done">
              <span>03 / COMPLETED</span>
              <strong id="ovServiced">—</strong>
              <p>Serviced equipment</p>
            </div>

          </div>

          <div class="fitness-actions">
            <button class="btn lime"
              id="ovFlagAll"
              data-need="staff">
              ${ICON.flag} Flag all critical
            </button>

            <button class="btn ghost"
              id="ovPromote"
              data-need="staff">
              Promote queue ${ICON.arrow}
            </button>
          </div>

        </section>

        <!-- PRIORITY MAINTENANCE -->

        <div class="fitness-analytics">

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">PRIORITY</span>
                <h3>Maintenance priorities</h3>
                <p>Ranked equipment awaiting service</p>
              </div>

              <span class="fitness-count" id="ovHeapTab">0</span>
            </div>

            <div id="ovTop"></div>

          </section>

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">NEXT ACTION</span>
                <h3>Next equipment to service</h3>
              </div>
            </div>

            <div id="ovNext"></div>

          </section>

        </div>

        <!-- ZONES AND ACTIVITY -->

        <div class="fitness-analytics">

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">FACILITY</span>
                <h3>Critical zones</h3>
                <p>Areas requiring maintenance attention</p>
              </div>
            </div>

            <div id="ovZones" class="fitness-distribution"></div>

          </section>

          <section class="fitness-panel">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">SYSTEM</span>
                <h3>Recent activity</h3>
              </div>

              <span class="fitness-live">● Activity log</span>
            </div>

            <div id="ovActivity"></div>

          </section>

        </div>

      </div>
    `;

    $("#ovFlagAll").addEventListener("click", async (e) => {
      await action(
        "/api/maintenance/flag-critical",
        {},
        e.currentTarget
      );
      await load();
    });

    $("#ovPromote").addEventListener("click", async (e) => {
      await action(
        "/api/maintenance/promote",
        {},
        e.currentTarget
      );
      await load();
    });

    $("#ovNext").addEventListener("click", async (e) => {
      const button = e.target.closest("[data-service]");

      if (button) {
        await action("/api/maintenance/service", {}, button);
        await load();
      }
    });
  }

  async function load() {

    const d = await api("/api/overview");

    if (!d.ok) {
      toast(d.message || "Unable to load overview.", true);
      return;
    }

    const conditions = d.conditions || [];
    const categories = d.categories || [];

    const total = conditions.reduce(
      (sum, c) => sum + c.count, 0
    );

    const healthy = conditions
      .filter(c => c.name === "EXCELLENT" || c.name === "GOOD")
      .reduce((sum, c) => sum + c.count, 0);

    const critical = conditions
      .filter(c => c.name === "CRITICAL")
      .reduce((sum, c) => sum + c.count, 0);

    const healthPercent = total
      ? Math.round(healthy / total * 100)
      : 0;

    // KPI statistics

    $("#ovTotal").textContent = fmt(d.count);
    $("#ovCritical").textContent = fmt(critical);
    $("#ovHealthy").textContent = healthPercent + "%";
    $("#ovHealthyRing").textContent = healthPercent + "%";

    $("#ovPending").textContent =
      fmt(Number(d.queue) + Number(d.heap));

    $("#ovQueue").textContent = fmt(d.queue);
    $("#ovHeap").textContent = fmt(d.heap);
    $("#ovServiced").textContent = fmt(d.serviced);
    $("#ovHeapTab").textContent = fmt(d.heap);

    $("#ovPromote").disabled = d.queue === 0;

    // Equipment distribution

    const maxCategory = Math.max(
      1, ...categories.map(c => c.count)
    );

    $("#ovFolders").innerHTML = categories.map(c => `
      <a class="fitness-distribution-row"
        href="#equipment"
        data-cat="${esc(c.name)}">

        <div class="distribution-label">
          <span>${pretty(c.name)}</span>
          <strong>${fmt(c.count)}</strong>
        </div>

        <div class="fitness-track">
          <i style="width:${c.count / maxCategory * 100}%"></i>
        </div>

        <div class="distribution-meta">
          <span>${fmt(c.avgUsage)} average uses</span>
          <span class="critical-text">
            ${fmt(c.critical)} critical
          </span>
        </div>

      </a>
    `).join("");

    $$("#ovFolders [data-cat]").forEach(a => {
      a.addEventListener("click", () => {
        App.pages.equipment.setCategory(a.dataset.cat);
      });
    });

    // Fleet health donut

    const circumference = 2 * Math.PI * 64;

    let offset = 0;

    let svg = `
      <circle cx="80" cy="80" r="64"
        fill="none"
        stroke="#303330"
        stroke-width="16"/>
    `;

    conditions.forEach(c => {

      const length = total
        ? c.count / total * circumference
        : 0;

      if (length > 0) {
        svg += `
          <circle
            cx="80" cy="80" r="64"
            fill="none"
            stroke="${COLORS[c.name] || "#777777"}"
            stroke-width="16"
            stroke-dasharray="${length} ${circumference}"
            stroke-dashoffset="${-offset}"
            transform="rotate(-90 80 80)"/>
        `;
      }

      offset += length;
    });

    $("#ovDonut").innerHTML = svg;

    $("#ovDonut").setAttribute(
      "aria-label",
      conditions.map(c =>
        `${pretty(c.name)}: ${fmt(c.count)}`
      ).join(", ")
    );

    $("#ovLegend").innerHTML = conditions.map(c => `
      <div class="fitness-legend-row">
        <i style="background:${COLORS[c.name] || "#777777"}"></i>
        <span>${pretty(c.name)}</span>
        <strong>${fmt(c.count)}</strong>
      </div>
    `).join("");

    // Next equipment

    const n = d.next;

    $("#ovNext").innerHTML = n ? `
      <div class="fitness-next">

        <span class="fitness-kicker">${esc(n.id)}</span>

        <h3>${esc(n.name)}</h3>

        <div class="chips">
          ${condPill(n.condition)}
          <span class="pill glassy">${esc(n.location)}</span>
        </div>

        <div class="fitness-priority-score">
          <small>Priority score</small>
          <strong>${fmt(n.priority)}</strong>
          <span>
            ${n.severity} × ${fmt(n.severityWeight)}
            + ${fmt(n.usage)}
          </span>
        </div>

        <button class="btn lime block"
          data-service
          data-need="staff">
          ${ICON.wrench} Service now
        </button>

      </div>
    ` : `
      <div class="fitness-empty">
        <div class="fitness-empty-icon">${ICON.check}</div>
        <strong>No equipment in the priority heap</strong>
        <p>Flag equipment and promote the queue to begin.</p>
      </div>
    `;

    // Priority ranking

    const top = d.top || [];

    $("#ovTop").innerHTML = top.length
      ? top.map((h, i) => `
        <div class="fitness-rank">

          <span class="fitness-rank-number">
            ${String(i + 1).padStart(2, "0")}
          </span>

          <div class="fitness-rank-info">
            <strong>${esc(h.name)}</strong>
            <small>${esc(h.id)} · ${esc(h.location)}</small>
          </div>

          <strong class="fitness-score">
            ${fmt(h.priority)}
          </strong>

        </div>
      `).join("")
      : `
        <div class="fitness-empty">
          <div class="fitness-empty-icon">${ICON.box}</div>
          <strong>No ranked equipment</strong>
          <p>Promote reported machines to the priority heap.</p>
        </div>
      `;

    // Critical zones

    const zones = [...(d.zones || [])]
      .sort((a, b) => b.critical - a.critical)
      .slice(0, 6);

    const maxZone = Math.max(
      1, ...zones.map(z => z.critical)
    );

    $("#ovZones").innerHTML = zones.map(z => `
      <div class="fitness-distribution-row">

        <div class="distribution-label">
          <span>${esc(z.name)}</span>
          <strong class="critical-text">
            ${fmt(z.critical)}
          </strong>
        </div>

        <div class="fitness-track danger-track">
          <i style="width:${z.critical / maxZone * 100}%"></i>
        </div>

      </div>
    `).join("");

    $("#ovActivity").innerHTML = activityHtml(d.activity);
  }

  return {

    title: "Overview",

    eyebrow: () => today(),

    actions: () => `
      <button class="btn ghost" id="hdSearch">
        Search <span class="kbd">Ctrl K</span>
      </button>

      <a class="btn lime"
        href="#equipment"
        id="hdNew"
        data-need="staff">
        ${ICON.plus} Register equipment
      </a>
    `,

    bindActions: () => {

      $("#hdSearch").addEventListener("click", openPalette);

      $("#hdNew").addEventListener("click", () => {
        setTimeout(() => App.pages.equipment.newItem(), 0);
      });

    },

    init,
    onShow: load

  };

})();


// Shared activity feed.
// Also used by maintenance.js. Do not remove.

function activityHtml(list) {

  if (!list || !list.length) {
    return `
      <div class="fitness-empty">
        <div class="fitness-empty-icon">${ICON.clock}</div>
        <strong>No activity yet</strong>
        <p>System activity will appear here.</p>
      </div>
    `;
  }

  return list.map(a => {

    const message = a.message;

    const color =
      /^Serviced/.test(message) ? "var(--lime)" :
      /^Flagged/.test(message) ? "var(--amber)" :
      /^Deleted/.test(message) ? "var(--red)" :
      /MySQL|CSV/.test(message) ? "var(--green)" :
      "var(--text-2)";

    return `
      <div class="activity-row">

        <time>${esc(a.time)}</time>

        <span class="dot"
          style="background:${color}">
        </span>

        <span>
          ${esc(message)}

          ${a.user && a.user !== "system"
            ? `<span class="by">· ${esc(a.user)}</span>`
            : ""}
        </span>

      </div>
    `;

  }).join("");

}