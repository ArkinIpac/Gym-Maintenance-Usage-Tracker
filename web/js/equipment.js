// LIME GYM - Premium Equipment Management

App.pages.equipment = (() => {

  const PAGE = 25;

  let category = "";
  let offset = 0;
  let rows = [];
  let matched = 0;
  let selected = null;
  let mode = "empty";
  let editing = false;
  let timer;
  let requestId = 0;

  function init() {

    const cats = App.meta.categories;

    $("#page-equipment").innerHTML = `
      <div class="fitness-workspace">

        <section class="fitness-section-banner">
          <div>
            <span class="fitness-kicker">ASSET MANAGEMENT</span>
            <h2>YOUR EQUIPMENT.<br>
              <span>YOUR CONTROL.</span>
            </h2>
            <p>Manage, monitor and maintain your entire equipment inventory.</p>
          </div>

          <div class="fitness-banner-symbol">
            ${ICON.box}
          </div>
        </section>

        <div class="inventory-layout">

          <section class="fitness-panel inventory-main">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">INVENTORY</span>
                <h3>Equipment directory</h3>
                <p>Browse and manage registered machines.</p>
              </div>

              <div class="inventory-total">
                <strong id="eqAllCount">—</strong>
                <small>Total equipment</small>
              </div>
            </div>

            <div class="inventory-tabs" id="eqTabs">

              <button class="ftab active"
                data-cat=""
                aria-pressed="true">
                All equipment
              </button>

              ${cats.map(c => `
                <button class="ftab"
                  data-cat="${esc(c)}"
                  aria-pressed="false">
                  ${pretty(c)}
                </button>
              `).join("")}

            </div>

            <div class="inventory-toolbar">

              <label class="inventory-search">

                <svg viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/>
                  <path d="M20 20l-3.5-3.5"/>
                </svg>

                <input id="eqSearch"
                  aria-label="Search equipment"
                  placeholder="Search ID, name or zone..."
                  autocomplete="off">

              </label>

              <button class="btn ghost" id="eqRefresh">
                Refresh
              </button>

            </div>

            <div class="table-wrap inventory-table">

              <table class="tight">

                <thead>
                  <tr>
                    <th scope="col">Equipment</th>
                    <th scope="col">Category</th>
                    <th scope="col">Zone</th>
                    <th scope="col">Condition</th>
                    <th scope="col" class="num">Usage</th>
                  </tr>
                </thead>

                <tbody id="eqBody"></tbody>

              </table>

            </div>

            <div class="table-foot inventory-footer">

              <span id="eqShowing">Loading...</span>

              <div class="pager">
                <button class="btn ghost sm"
                  id="eqPrev"
                  aria-label="Previous page">‹</button>

                <span id="eqPage"></span>

                <button class="btn ghost sm"
                  id="eqNext"
                  aria-label="Next page">›</button>
              </div>

            </div>

          </section>

          <aside class="fitness-panel inventory-details"
            id="eqPanel"
            aria-live="polite">
          </aside>

        </div>

      </div>
    `;

    $("#eqTabs").addEventListener("click", e => {
      const tab = e.target.closest(".ftab");
      if (tab) setCategory(tab.dataset.cat);
    });

    $("#eqSearch").addEventListener("input", () => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        offset = 0;
        load();
      }, 200);
    });

    $("#eqRefresh").addEventListener("click", load);

    $("#eqPrev").addEventListener("click", () => {
      offset = Math.max(0, offset - PAGE);
      load();
    });

    $("#eqNext").addEventListener("click", () => {
      offset += PAGE;
      load();
    });

    $("#eqBody").addEventListener("click", e => {
      const tr = e.target.closest("tr[data-id]");

      if (tr) {
        select(rows.find(r => r.id === tr.dataset.id));
      }
    });

    $("#eqBody").addEventListener("keydown", e => {
      const tr = e.target.closest("tr[data-id]");

      if (tr && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        select(rows.find(r => r.id === tr.dataset.id));
      }
    });

    $("#eqPanel").addEventListener("click", onPanelClick);
    $("#eqPanel").addEventListener("submit", onSubmit);

    renderPanel();
  }


  // INVENTORY DATA

  async function load() {

    const currentRequest = ++requestId;

    const q = encodeURIComponent(
      $("#eqSearch").value.trim()
    );

    const r = await api(
      `/api/equipment?q=${q}&category=${encodeURIComponent(category)}&offset=${offset}&limit=${PAGE}`
    );

    if (currentRequest !== requestId) return;

    if (!r.ok) {
      toast(r.message || "Unable to load equipment.", true);
      return;
    }

    rows = r.rows;
    matched = r.matched;

    if (offset > 0 && offset >= matched) {
      offset = Math.max(
        0,
        Math.floor((matched - 1) / PAGE) * PAGE
      );
      return load();
    }

    if (!category) {
      $("#eqAllCount").textContent = fmt(r.total);
    }

    $("#eqBody").innerHTML = rows.length
      ? rows.map(e => `

        <tr class="clickable ${
          selected && selected.id === e.id ? "selected" : ""
        }"
          data-id="${esc(e.id)}"
          tabindex="0">

          <td>
            <div class="inventory-machine">

              <span class="inventory-machine-icon">
                ${ICON.box}
              </span>

              <div>
                <strong>${esc(e.name)}</strong>
                <small>${esc(e.id)}</small>
              </div>

            </div>
          </td>

          <td class="muted wrap">
            ${pretty(e.category)}
          </td>

          <td class="muted wrap">
            ${esc(e.location)}
          </td>

          <td>${condPill(e.condition)}</td>

          <td class="num mono">
            ${fmt(e.usage)}
          </td>

        </tr>

      `).join("")
      : `
        <tr>
          <td colspan="5">
            <div class="fitness-empty">
              <div class="fitness-empty-icon">${ICON.box}</div>
              <strong>No matching equipment</strong>
              <p>Try another search or category.</p>
            </div>
          </td>
        </tr>
      `;

    const from = matched ? offset + 1 : 0;
    const to = Math.min(offset + PAGE, matched);

    $("#eqShowing").textContent =
      `Showing ${fmt(from)}–${fmt(to)} of ${fmt(matched)}`;

    $("#eqPage").textContent =
      `${Math.floor(offset / PAGE) + 1} / ${Math.max(1, Math.ceil(matched / PAGE))}`;

    $("#eqPrev").disabled = offset === 0;
    $("#eqNext").disabled = offset + PAGE >= matched;
  }


  function setCategory(cat) {

    category = cat || "";
    offset = 0;

    $$("#eqTabs .ftab").forEach(t => {

      const active = t.dataset.cat === category;

      t.classList.toggle("active", active);
      t.setAttribute("aria-pressed", String(active));

    });

    if (App.current === "equipment") load();
  }


  function select(e) {

    if (!e) return;

    selected = e;
    mode = "detail";
    editing = false;

    $$("#eqBody tr").forEach(tr => {
      tr.classList.toggle(
        "selected",
        tr.dataset.id === e.id
      );
    });

    renderPanel();
  }


  async function focusOn(id) {

    category = "";
    offset = 0;

    $$("#eqTabs .ftab").forEach(t => {
      const active = t.dataset.cat === "";
      t.classList.toggle("active", active);
      t.setAttribute("aria-pressed", String(active));
    });

    $("#eqSearch").value = id;

    await load();

    select(rows.find(r => r.id === id));
  }


  function newItem() {

    if (!can("STAFF")) return;

    selected = null;
    editing = false;
    mode = "form";

    renderPanel();

    $("#eqPanel [name=id]").focus();
  }


  // EQUIPMENT DETAILS

  function renderPanel() {

    const p = $("#eqPanel");

    if (mode === "form") {

      const e = editing ? selected : {
        id: "",
        name: "",
        category: category || "CARDIO",
        location: "Cardio Zone A",
        condition: "GOOD",
        usage: 0
      };

      const zones = App.meta.zones.filter(
        z => z !== "Entrance"
      );

      p.innerHTML = `

        <div class="fitness-panel-head">
          <div>
            <span class="fitness-kicker">ASSET DETAILS</span>

            <h3>${editing ? "Edit equipment" : "Register equipment"}</h3>

            <p>${editing
              ? "Update the equipment information."
              : "Add a new machine to your inventory."}</p>
          </div>
        </div>

        <form class="form" novalidate>

          <label class="field">
            <span class="label">Equipment ID</span>

            <input class="input mono"
              name="id"
              value="${esc(e.id)}"
              placeholder="EQ-05001"
              maxlength="10"
              ${editing ? "readonly" : "required"}
              autocomplete="off">
          </label>

          <label class="field">
            <span class="label">Equipment name</span>

            <input class="input"
              name="name"
              value="${esc(e.name)}"
              placeholder="Treadmill 5001"
              maxlength="100"
              required>
          </label>

          <label class="field">
            <span class="label">Category</span>

            <select class="select" name="category">
              ${options(
                App.meta.categories.map(c => [c, pretty(c)]),
                e.category
              )}
            </select>
          </label>

          <label class="field">
            <span class="label">Condition</span>

            <select class="select" name="condition">
              ${options(
                App.meta.conditions.map(c => [c, pretty(c)]),
                e.condition
              )}
            </select>
          </label>

          <label class="field">
            <span class="label">Location</span>

            <select class="select" name="location">
              ${options(zones, e.location)}
            </select>
          </label>

          <label class="field">
            <span class="label">Usage count</span>

            <input class="input mono"
              name="usage"
              type="number"
              min="0"
              max="1000000"
              value="${esc(e.usage)}"
              required>
          </label>

          <p class="error-text"
            id="eqError"
            role="alert"></p>

          <button class="btn lime block" type="submit">
            ${editing ? "Save changes" : "Register equipment"}
          </button>

          <button class="btn ghost block"
            type="button"
            data-act="cancel">
            Cancel
          </button>

        </form>
      `;

      return;
    }


    if (mode === "detail" && selected) {

      const e = selected;
      const severity = App.meta.conditions.indexOf(e.condition);

      p.innerHTML = `

        <div class="inventory-detail-cover">
          ${ICON.box}
        </div>

        <span class="fitness-kicker">${esc(e.id)}</span>

        <h2 class="inventory-detail-name">
          ${esc(e.name)}
        </h2>

        <div class="chips">
          ${condPill(e.condition)}
          <span class="pill glassy">${pretty(e.category)}</span>
          <span class="pill glassy">${esc(e.location)}</span>
        </div>

        <div class="inventory-metrics">

          <div>
            <small>Usage count</small>
            <strong>${fmt(e.usage)}</strong>
          </div>

          <div>
            <small>Severity</small>
            <strong>${severity}</strong>
          </div>

          <div class="inventory-priority">
            <small>Priority score</small>
            <strong>${fmt(severity * 10000 + e.usage)}</strong>
          </div>

        </div>

        <div class="inventory-detail-actions">

          <button class="btn lime block"
            data-act="flag"
            data-need="staff">
            ${ICON.flag} Flag for maintenance
          </button>

          <div class="inventory-action-row">

            <button class="btn ghost"
              data-act="edit"
              data-need="staff">
              ${ICON.edit} Edit
            </button>

            <button class="btn danger"
              data-act="delete"
              data-need="admin">
              ${ICON.trash} Delete
            </button>

          </div>

        </div>

        <div class="inventory-history">

          <span class="fitness-kicker">MAINTENANCE LOG</span>
          <h3>Service history</h3>

          <div id="eqHistory" class="stack">
            <div class="skel" style="height:44px"></div>
          </div>

        </div>

      `;

      loadHistory(e.id);
      return;
    }


    p.innerHTML = `

      <div class="fitness-empty inventory-empty">

        <div class="fitness-empty-icon">
          ${ICON.box}
        </div>

        <strong>Select your equipment</strong>

        <p>
          Choose a machine from the inventory to view its
          condition, usage and maintenance history.
        </p>

        <button class="btn lime"
          data-act="new"
          data-need="staff">
          ${ICON.plus} Register equipment
        </button>

      </div>

    `;
  }


  async function loadHistory(id) {

    const r = await api(
      "/api/maintenance/history?id=" + encodeURIComponent(id)
    );

    const box = $("#eqHistory");

    if (!box || !selected || selected.id !== id) return;

    if (!r.ok) {
      box.textContent = r.message || "Unable to load history.";
      return;
    }

    box.innerHTML = r.records.length
      ? r.records.map(x => `

        <div class="inventory-history-item">

          <small>${esc(x.date)}</small>

          <div class="chips">
            ${condPill(x.before)}
            <span class="muted">→</span>
            ${condPill(x.after)}
          </div>

          ${x.by ? `<small>Serviced by ${esc(x.by)}</small>` : ""}

        </div>

      `).join("")
      : `<div class="hint">No service records yet.</div>`;
  }


  // EQUIPMENT ACTIONS

  async function onPanelClick(ev) {

    const b = ev.target.closest("[data-act]");

    if (!b) return;

    const act = b.dataset.act;

    if (act === "new") return newItem();

    if (act === "cancel") {

      mode = selected ? "detail" : "empty";
      editing = false;

      return renderPanel();
    }

    if (!selected) return;

    if (act === "edit" && can("STAFF")) {

      editing = true;
      mode = "form";

      return renderPanel();
    }

    if (act === "flag" && can("STAFF")) {

      await action(
        "/api/maintenance/flag",
        { id: selected.id },
        b
      );

      return;
    }

    if (act === "delete" && can("ADMIN")) {

      const id = selected.id;

      const ok = await confirmDialog(
        "Delete equipment",
        `<p>Delete <b>${esc(id)}</b> · ${esc(selected.name)}?</p>
         <p class="muted">This removes the machine from the inventory and database.</p>`,
        "Delete",
        true
      );

      if (!ok) return;

      const r = await action(
        "/api/equipment/delete",
        { id },
        b
      );

      if (r.ok) {

        selected = null;
        mode = "empty";

        renderPanel();
        load();
      }
    }
  }


  async function onSubmit(ev) {

    ev.preventDefault();

    if (!can("STAFF")) return;

    const data = Object.fromEntries(
      new FormData(ev.target)
    );

    if (editing) data.id = selected.id;

    const err = $("#eqError");

    if (!data.id.trim() || !data.name.trim()) {

      err.textContent = "ID and name are required.";
      return;
    }

    if (!/^\d+$/.test(String(data.usage).trim())) {

      err.textContent = "Usage must be a whole number, 0 or more.";
      return;
    }

    const r = await action(
      editing ? "/api/equipment/update" : "/api/equipment/add",
      data,
      ev.submitter
    );

    if (!r.ok) {

      err.textContent = r.message;
      return;
    }

    editing = false;

    await focusOn(data.id.trim());
  }


  return {

    title: "Equipment",

    eyebrow: "Inventory and asset management",

    actions: () => `
      <button class="btn lime"
        id="hdNewEq"
        data-need="staff">
        ${ICON.plus} Register equipment
      </button>
    `,

    bindActions: () => {
      $("#hdNewEq").addEventListener("click", newItem);
    },

    init,
    onShow: load,
    setCategory,
    focusOn,
    newItem

  };

})();