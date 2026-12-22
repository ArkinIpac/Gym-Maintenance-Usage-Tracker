// LIME GYM - Performance Intelligence

App.pages.benchmark = (() => {

  const SORTS = [
    ["bubbleMs", "Bubble sort", "#626862"],
    ["insertionMs", "Insertion sort", "#ffffff"],
    ["insertionIdMs", "Insertion by ID", "#c8ff00"]
  ];

  const SEARCHES = [
    ["linearNs", "Linear", "#626862"],
    ["binaryNs", "Binary", "#a3aaa0"],
    ["bstNs", "BST", "#ffffff"],
    ["hashNs", "Hash", "#c8ff00"]
  ];

  let loaded = false;
  let running = false;

  function legend(series) {
    return `
      <div class="benchmark-legend">
        ${series.map(([, label, color]) => `
          <span>
            <i style="background:${color}"></i>
            ${label}
          </span>
        `).join("")}
      </div>
    `;
  }

  function init() {

    $("#page-benchmark").innerHTML = `

      <div class="fitness-workspace">

        <section class="fitness-section-banner">

          <div>
            <span class="fitness-kicker">
              PERFORMANCE INTELLIGENCE
            </span>

            <h2>
              BUILT FOR SPEED.<br>
              <span>PROVEN BY DATA.</span>
            </h2>

            <p>
              Measure algorithm performance using actual
              execution times and compare theoretical complexity.
            </p>
          </div>

          <div class="fitness-banner-symbol">
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.5">
              <path d="M3 3v18h18"/>
              <path d="m6 15 5-5 4 3 6-8"/>
            </svg>
          </div>

        </section>

        <div class="benchmark-kpis">

          <article class="benchmark-metric">
            <span>Largest tested dataset</span>
            <strong id="bmDataset">—</strong>
            <small>Equipment records</small>
          </article>

          <article class="benchmark-metric">
            <span>Fastest sorting algorithm</span>
            <strong id="bmFastSort">—</strong>
            <small id="bmFastSortTime">
              Run benchmarks to measure
            </small>
          </article>

          <article class="benchmark-metric">
            <span>Fastest search algorithm</span>
            <strong id="bmFastSearch">—</strong>
            <small id="bmFastSearchTime">
              Run benchmarks to measure
            </small>
          </article>

          <article class="benchmark-metric">
            <span>Benchmark status</span>
            <strong id="bmRunState">Ready</strong>
            <small id="bmSamples">Awaiting execution</small>
          </article>

        </div>

        <div class="benchmark-charts">

          <section class="fitness-panel benchmark-chart">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">SORTING</span>
                <h3>Sorting performance</h3>
                <p>Execution time in milliseconds</p>
              </div>
            </div>

            ${legend(SORTS)}

            <svg class="svg-viz"
              id="bmSort"
              viewBox="0 0 520 260"
              role="img"
              aria-label="Sorting performance chart">

              <text x="260" y="130"
                text-anchor="middle"
                fill="#858b81"
                font-size="13">
                Run benchmarks to visualize results
              </text>

            </svg>

          </section>

          <section class="fitness-panel benchmark-chart">

            <div class="fitness-panel-head">
              <div>
                <span class="fitness-kicker">SEARCHING</span>
                <h3>Lookup performance</h3>
                <p>Nanoseconds per lookup · logarithmic scale</p>
              </div>
            </div>

            ${legend(SEARCHES)}

            <svg class="svg-viz"
              id="bmSearch"
              viewBox="0 0 520 260"
              role="img"
              aria-label="Search performance chart">

              <text x="260" y="130"
                text-anchor="middle"
                fill="#858b81"
                font-size="13">
                Run benchmarks to visualize results
              </text>

            </svg>

          </section>

        </div>

        <section class="fitness-panel">

          <div class="fitness-panel-head">
            <div>
              <span class="fitness-kicker">EXPERIMENTAL RESULTS</span>
              <h3>Measured running times</h3>
              <p id="bmStatus">
                No benchmark results yet.
              </p>
            </div>
          </div>

          <div class="table-wrap benchmark-table">

            <table>
              <thead>
                <tr>
                  <th class="num">Records</th>
                  <th class="num">Bubble ms</th>
                  <th class="num">Insertion ms</th>
                  <th class="num">Insertion ID ms</th>
                  <th class="num">Linear ns</th>
                  <th class="num">Binary ns</th>
                  <th class="num">Hash ns</th>
                  <th class="num">BST ns</th>
                </tr>
              </thead>

              <tbody id="bmBody">
                <tr>
                  <td colspan="8">
                    <div class="fitness-empty">
                      <div class="fitness-empty-icon">
                        ${ICON.clock}
                      </div>
                      <strong>No measurements yet</strong>
                      <p>Run the benchmark to generate actual results.</p>
                    </div>
                  </td>
                </tr>
              </tbody>

            </table>

          </div>

        </section>

        <section class="fitness-panel">

          <div class="fitness-panel-head">
            <div>
              <span class="fitness-kicker">ALGORITHM THEORY</span>
              <h3>Theoretical complexity</h3>
              <p>
                Compare best, average and worst-case complexity.
                h represents BST height.
              </p>
            </div>
          </div>

          <div class="table-wrap benchmark-table">

            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Structure</th>
                  <th>Best</th>
                  <th>Average</th>
                  <th>Worst</th>
                  <th>Space</th>
                </tr>
              </thead>

              <tbody id="bmComplexity"></tbody>
            </table>

          </div>

        </section>

        <div class="benchmark-disclaimer">
          <strong>About these measurements</strong>
          <p>
            Results are measured by the Java backend.
            Execution times may vary depending on hardware,
            JVM warm-up, dataset size and system load.
            Lower execution time is better.
          </p>
        </div>

      </div>

    `;
  }


  async function onShow() {

    if (loaded) return;

    const r = await api("/api/complexity");

    if (!r.ok) {
      $("#bmComplexity").innerHTML = `
        <tr>
          <td colspan="6">${esc(r.message || "Unable to load complexity.")}</td>
        </tr>
      `;
      return;
    }

    loaded = true;

    $("#bmComplexity").innerHTML = r.rows.map(row => `

      <tr>
        <td><strong>${esc(row[0])}</strong></td>
        <td class="muted">${esc(row[1])}</td>

        ${row.slice(2).map(c => `
          <td>
            <span class="complexity-value">
              ${esc(c)}
            </span>
          </td>
        `).join("")}
      </tr>

    `).join("");
  }


  function updateMetrics(rows) {

    if (!rows.length) return;

    const largest = rows.reduce(
      (a, b) => a.size >= b.size ? a : b
    );

    const bestSort = SORTS.reduce(
      (a, b) => largest[a[0]] <= largest[b[0]] ? a : b
    );

    const bestSearch = SEARCHES.reduce(
      (a, b) => largest[a[0]] <= largest[b[0]] ? a : b
    );

    $("#bmDataset").textContent = fmt(largest.size);

    $("#bmFastSort").textContent = bestSort[1];

    $("#bmFastSortTime").textContent =
      largest[bestSort[0]].toFixed(3) +
      " ms at n = " + fmt(largest.size);

    $("#bmFastSearch").textContent = bestSearch[1];

    $("#bmFastSearchTime").textContent =
      fmt(Math.round(largest[bestSearch[0]])) +
      " ns at n = " + fmt(largest.size);

    $("#bmSamples").textContent =
      rows.length + " dataset sizes tested";
  }


  async function run(btn) {

    if (running) return;

    running = true;
    btn.disabled = true;

    btn.innerHTML = `${ICON.clock} Running...`;

    $("#bmRunState").textContent = "Running";

    $("#bmStatus").textContent =
      "Measuring algorithm performance. Please wait...";

    try {

      const r = await api("/api/benchmark", {});

      if (!r.ok) {
        throw new Error(r.message || "Benchmark failed.");
      }

      const rows = r.rows || [];

      if (!rows.length) {
        throw new Error("No benchmark measurements returned.");
      }

      $("#bmRunState").textContent = "Complete";

      $("#bmStatus").textContent =
        "Results saved to " + r.savedTo;

      updateMetrics(rows);

      $("#bmBody").innerHTML = rows.map(x => `

        <tr>

          <td class="num">
            <strong>${fmt(x.size)}</strong>
          </td>

          <td class="num mono">
            ${x.bubbleMs.toFixed(3)}
          </td>

          <td class="num mono">
            ${x.insertionMs.toFixed(3)}
          </td>

          <td class="num mono">
            ${x.insertionIdMs.toFixed(3)}
          </td>

          <td class="num mono">
            ${fmt(Math.round(x.linearNs))}
          </td>

          <td class="num mono">
            ${fmt(Math.round(x.binaryNs))}
          </td>

          <td class="num mono">
            ${fmt(Math.round(x.hashNs))}
          </td>

          <td class="num mono">
            ${fmt(Math.round(x.bstNs))}
          </td>

        </tr>

      `).join("");

      chart(
        "#bmSort",
        rows,
        SORTS,
        false,
        v => v.toFixed(3) + " ms"
      );

      chart(
        "#bmSearch",
        rows,
        SEARCHES,
        true,
        v => fmt(Math.round(v)) + " ns"
      );

      toast("Benchmark completed.");

    } catch (error) {

      $("#bmRunState").textContent = "Failed";

      $("#bmStatus").textContent = error.message;

      toast(error.message, true);

    } finally {

      running = false;
      btn.disabled = false;

      btn.innerHTML = `${ICON.play} Run again`;
    }
  }


  function chart(sel, rows, series, logScale, label) {

    const W = 520;
    const H = 260;

    const left = 58;
    const bottom = 35;
    const top = 15;

    const plotH = H - top - bottom;
    const plotW = W - left - 12;

    const vals = rows.flatMap(r =>
      series.map(([k]) => Math.max(r[k], 0.001))
    );

    const max = Math.max(...vals);
    const min = Math.min(...vals);

    const lo = logScale
      ? Math.log10(min) - 0.3
      : 0;

    const hi = logScale
      ? Math.log10(max)
      : max;

    const scale = v => logScale
      ? (Math.log10(Math.max(v, 0.001)) - lo) /
        Math.max(hi - lo, 0.001)
      : v / max;

    let s = "";

    for (let i = 0; i <= 4; i++) {

      const y = top + plotH - plotH * i / 4;

      const v = logScale
        ? Math.pow(10, lo + (hi - lo) * i / 4)
        : max * i / 4;

      s += `
        <line
          x1="${left}"
          x2="${W - 12}"
          y1="${y}"
          y2="${y}"
          stroke="#30352e"
          stroke-width="1"/>

        <text
          x="${left - 8}"
          y="${y + 4}"
          text-anchor="end"
          font-size="10"
          fill="#92988e">

          ${logScale
            ? fmt(Math.round(v))
            : v.toFixed(max < 10 ? 2 : 0)}

        </text>
      `;
    }

    const gw = plotW / rows.length;

    const bw = Math.max(
      1,
      Math.min(24, (gw - 12) / series.length)
    );

    rows.forEach((r, gi) => {

      const x0 =
        left + gi * gw +
        (gw - bw * series.length) / 2;

      series.forEach(([k, name, color], si) => {

        const h = Math.max(
          1.5,
          Math.min(plotH, scale(r[k]) * plotH)
        );

        s += `
          <rect
            x="${x0 + si * bw + 1}"
            y="${top + plotH - h}"
            width="${Math.max(0.5, bw - 2)}"
            height="${h}"
            rx="3"
            fill="${color}">

            <title>
              ${esc(name)} · n=${fmt(r.size)} · ${label(r[k])}
            </title>

          </rect>
        `;
      });

      s += `
        <text
          x="${left + gi * gw + gw / 2}"
          y="${H - 10}"
          text-anchor="middle"
          font-size="11"
          fill="#92988e">

          ${fmt(r.size)}

        </text>
      `;
    });

    $(sel).innerHTML = s;
  }


  return {

    title: "Benchmarks",

    eyebrow: "Algorithm performance and complexity",

    actions: () => `
      <button class="btn lime"
        id="hdRunBench"
        data-need="staff">
        ${ICON.play} Run benchmarks
      </button>
    `,

    bindActions: () => {

      $("#hdRunBench").disabled = running;

      $("#hdRunBench").addEventListener("click", e => {
        run(e.currentTarget);
      });

    },

    init,
    onShow

  };

})();