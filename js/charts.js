/* TypingStudio — Crisp Inline SVG Charts & Canvas Result Card Exporter */
window.KP = window.KP || {};

KP.Charts = (function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderTimelineChart(container, buckets) {
    if (!container) return;
    if (!buckets || buckets.length < 2) {
      container.innerHTML = `<div class="chart-empty">Type a few more seconds to unlock the live WPM timeline chart.</div>`;
      return;
    }

    const W = 760;
    const H = 220;
    const pad = { top: 20, right: 20, bottom: 32, left: 46 };
    const iw = W - pad.left - pad.right;
    const ih = H - pad.top - pad.bottom;

    const maxSec = buckets[buckets.length - 1].sec;
    const minSec = buckets[0].sec;
    const spanSec = Math.max(1, maxSec - minSec);
    const maxWpm = Math.max(
      40,
      Math.ceil((Math.max(...buckets.map((b) => Math.max(b.wpm, b.raw))) + 10) / 10) * 10
    );

    const x = (sec) => pad.left + ((sec - minSec) / spanSec) * iw;
    const y = (wpm) => pad.top + ih - (wpm / maxWpm) * ih;

    // Grid lines
    const yTicks = 4;
    let grid = "";
    for (let i = 0; i <= yTicks; i++) {
      const val = Math.round((maxWpm / yTicks) * i);
      const yy = y(val);
      grid += `<line x1="${pad.left}" y1="${yy}" x2="${W - pad.right}" y2="${yy}" class="chart-grid" />`;
      grid += `<text x="${pad.left - 10}" y="${yy + 4}" text-anchor="end" class="chart-axis">${val}</text>`;
    }

    const stepX = Math.max(1, Math.ceil(buckets.length / 8));
    buckets.forEach((b, i) => {
      if (i % stepX === 0 || i === buckets.length - 1) {
        grid += `<text x="${x(b.sec)}" y="${H - 10}" text-anchor="middle" class="chart-axis">${b.sec}s</text>`;
      }
    });

    const wpmPath = buckets.map((b, i) => `${i === 0 ? "M" : "L"} ${x(b.sec).toFixed(1)} ${y(b.wpm).toFixed(1)}`).join(" ");
    const rawPath = buckets.map((b, i) => `${i === 0 ? "M" : "L"} ${x(b.sec).toFixed(1)} ${y(b.raw).toFixed(1)}`).join(" ");
    const areaPath = `${wpmPath} L ${x(maxSec).toFixed(1)} ${(pad.top + ih).toFixed(1)} L ${x(minSec).toFixed(1)} ${(pad.top + ih).toFixed(1)} Z`;

    let errMarks = "";
    buckets.forEach((b) => {
      if (b.errors > 0) {
        const cx = x(b.sec);
        const cy = y(Math.min(maxWpm, Math.max(4, b.wpm)));
        errMarks += `<g class="chart-err"><line x1="${cx - 4}" y1="${cy - 4}" x2="${cx + 4}" y2="${cy + 4}"/><line x1="${cx + 4}" y1="${cy - 4}" x2="${cx - 4}" y2="${cy + 4}"/></g>`;
      }
    });

    let hoverCols = "";
    const colW = Math.max(8, iw / buckets.length);
    buckets.forEach((b, i) => {
      const cx = x(b.sec);
      hoverCols += `<rect class="chart-hit" data-idx="${i}" x="${(cx - colW / 2).toFixed(1)}" y="${pad.top}" width="${colW.toFixed(1)}" height="${ih}" fill="transparent" />`;
    });

    container.innerHTML = `
      <div class="chart-wrap">
        <svg viewBox="0 0 ${W} ${H}" class="kp-chart" role="img" aria-label="WPM and Error Timeline">
          <defs>
            <linearGradient id="kpAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${grid}
          <path d="${areaPath}" fill="url(#kpAreaGrad)" />
          <path d="${rawPath}" class="chart-raw-line" fill="none" />
          <path d="${wpmPath}" class="chart-wpm-line" fill="none" />
          ${errMarks}
          <line class="chart-cursor" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + ih}" opacity="0"/>
          <circle class="chart-dot" cx="0" cy="0" r="4.5" opacity="0"/>
          ${hoverCols}
        </svg>
        <div class="chart-tooltip" hidden></div>
        <div class="chart-legend">
          <span><i class="lg-wpm"></i> Net WPM</span>
          <span><i class="lg-raw"></i> Raw WPM</span>
          <span><i class="lg-err"></i> Errors</span>
        </div>
      </div>
    `;

    const svg = container.querySelector("svg");
    const tooltip = container.querySelector(".chart-tooltip");
    const cursor = container.querySelector(".chart-cursor");
    const dot = container.querySelector(".chart-dot");

    svg.addEventListener("mousemove", (e) => {
      const target = e.target.closest(".chart-hit");
      if (!target) return;
      const idx = Number(target.dataset.idx);
      const b = buckets[idx];
      if (!b) return;
      const cx = x(b.sec);
      const cy = y(b.wpm);
      cursor.setAttribute("x1", cx);
      cursor.setAttribute("x2", cx);
      cursor.setAttribute("opacity", "1");
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", cy);
      dot.setAttribute("opacity", "1");

      tooltip.hidden = false;
      tooltip.innerHTML = `<strong>${b.sec}s</strong><span>${b.wpm} wpm</span><span>${b.raw} raw</span>${b.errors ? `<span class="t-err">${b.errors} err</span>` : ""}`;
      const rect = container.getBoundingClientRect();
      const leftPct = (cx / W) * 100;
      tooltip.style.left = `${Math.min(82, Math.max(18, leftPct))}%`;
      tooltip.style.top = `${Math.max(4, ((cy / H) * rect.height) - 44)}px`;
    });

    svg.addEventListener("mouseleave", () => {
      cursor.setAttribute("opacity", "0");
      dot.setAttribute("opacity", "0");
      tooltip.hidden = true;
    });
  }

  function renderHistoryTrendChart(container, history) {
    if (!container) return;
    const data = (history || []).slice(0, 40).reverse();
    if (data.length < 2) {
      container.innerHTML = `<div class="chart-empty">Complete at least 2 tests to view your speed trend curve.</div>`;
      return;
    }

    const W = 760;
    const H = 200;
    const pad = { top: 20, right: 18, bottom: 28, left: 44 };
    const iw = W - pad.left - pad.right;
    const ih = H - pad.top - pad.bottom;

    const maxWpm = Math.max(40, Math.ceil((Math.max(...data.map((d) => d.wpm)) + 10) / 10) * 10);
    const x = (i) => pad.left + (i / (data.length - 1)) * iw;
    const y = (wpm) => pad.top + ih - (wpm / maxWpm) * ih;

    let grid = "";
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxWpm / 4) * i);
      const yy = y(val);
      grid += `<line x1="${pad.left}" y1="${yy}" x2="${W - pad.right}" y2="${yy}" class="chart-grid" />`;
      grid += `<text x="${pad.left - 8}" y="${yy + 4}" text-anchor="end" class="chart-axis">${val}</text>`;
    }

    const path = data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(d.wpm).toFixed(1)}`).join(" ");
    const area = `${path} L ${x(data.length - 1).toFixed(1)} ${pad.top + ih} L ${pad.left} ${pad.top + ih} Z`;

    // Simple moving average (window 5)
    const maPath = data
      .map((d, i) => {
        const start = Math.max(0, i - 4);
        const slice = data.slice(start, i + 1);
        const avg = slice.reduce((a, b) => a + b.wpm, 0) / slice.length;
        return `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(avg).toFixed(1)}`;
      })
      .join(" ");

    const dots = data
      .map((d, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(d.wpm).toFixed(1)}" r="3.2" class="trend-dot"><title>${d.wpm} WPM · ${d.accuracy}% · ${esc(d.mode)}</title></circle>`)
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="kp-chart" role="img" aria-label="WPM Progress Trend">
        <defs>
          <linearGradient id="kpTrendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${grid}
        <path d="${area}" fill="url(#kpTrendGrad)" />
        <path d="${path}" class="chart-raw-line" fill="none" />
        <path d="${maPath}" class="chart-wpm-line" fill="none" />
        ${dots}
      </svg>
      <div class="chart-legend">
        <span><i class="lg-wpm"></i> 5-Test Moving Avg</span>
        <span><i class="lg-raw"></i> Individual Runs (last ${data.length})</span>
      </div>
    `;
  }

  function renderActivityHeatmap(container, daily) {
    if (!container) return;
    const weeks = 14;
    const totalDays = weeks * 7;
    const today = new Date();
    const cells = [];

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = KP.Storage.getTodayKey(d);
      const entry = daily[key];
      const count = entry ? entry.count : 0;
      const lvl = count === 0 ? 0 : count < 2 ? 1 : count < 5 ? 2 : count < 10 ? 3 : 4;
      const label = `${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}: ${count} run${count === 1 ? "" : "s"}${entry ? ` · Best ${entry.bestWpm} WPM` : ""}`;
      cells.push(`<span class="heat-cell heat-${lvl}" title="${esc(label)}"></span>`);
    }

    container.innerHTML = `
      <div class="heatmap-grid" style="--cols:${weeks}">${cells.join("")}</div>
      <div class="heatmap-legend">
        <span>Less</span>
        <span class="heat-cell heat-0"></span>
        <span class="heat-cell heat-1"></span>
        <span class="heat-cell heat-2"></span>
        <span class="heat-cell heat-3"></span>
        <span class="heat-cell heat-4"></span>
        <span>More</span>
      </div>
    `;
  }

  // Render sleek downloadable PNG Result Card via HTML5 Canvas
  function exportResultCardPNG(result, modeLabel) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");

    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue("--bg").trim() || "#0f131b";
    const panel = cs.getPropertyValue("--surface").trim() || "#181f2c";
    const accent = cs.getPropertyValue("--accent").trim() || "#f59e0b";
    const text = cs.getPropertyValue("--text").trim() || "#f1f5f9";
    const muted = cs.getPropertyValue("--muted").trim() || "#94a3b8";
    const err = cs.getPropertyValue("--danger").trim() || "#f43f5e";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle decorative accent glow
    const grad = ctx.createRadialGradient(900, 100, 40, 900, 100, 420);
    grad.addColorStop(0, accent + "33");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Inner card
    ctx.fillStyle = panel;
    ctx.beginPath();
    ctx.roundRect(44, 44, 992, 472, 24);
    ctx.fill();
    ctx.strokeStyle = accent + "55";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Brand header
    ctx.fillStyle = accent;
    ctx.font = "700 28px Inter, system-ui, sans-serif";
    ctx.fillText("TypingStudio", 88, 104);
    ctx.fillStyle = muted;
    ctx.font = "500 20px Inter, system-ui, sans-serif";
    ctx.fillText(`·  ${modeLabel}`, 282, 104);

    if (result.isPB) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(816, 76, 174, 38, 19);
      ctx.fill();
      ctx.fillStyle = bg;
      ctx.font = "700 17px Inter, system-ui, sans-serif";
      ctx.fillText("PERSONAL BEST", 836, 101);
    }

    // Hero WPM
    ctx.fillStyle = muted;
    ctx.font = "600 18px Inter, system-ui, sans-serif";
    ctx.fillText("NET WPM", 88, 182);
    ctx.fillStyle = accent;
    ctx.font = "800 116px Inter, system-ui, sans-serif";
    ctx.fillText(String(result.wpm), 84, 290);

    // Secondary metrics row
    const metrics = [
      { label: "ACCURACY", value: `${result.accuracy}%` },
      { label: "RAW WPM", value: String(result.rawWpm) },
      { label: "CONSISTENCY", value: `${result.consistency}%` },
      { label: "TIME", value: `${result.elapsed}s` }
    ];
    metrics.forEach((m, i) => {
      const mx = 390 + i * 155;
      ctx.fillStyle = muted;
      ctx.font = "600 16px Inter, system-ui, sans-serif";
      ctx.fillText(m.label, mx, 198);
      ctx.fillStyle = text;
      ctx.font = "700 44px Inter, system-ui, sans-serif";
      ctx.fillText(m.value, mx, 254);
    });

    // Mini sparkline chart
    const buckets = result.buckets || [];
    if (buckets.length >= 2) {
      const cx = 88, cy = 340, cw = 904, ch = 104;
      const maxW = Math.max(40, ...buckets.map((b) => Math.max(b.wpm, b.raw)));
      ctx.strokeStyle = muted + "55";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      buckets.forEach((b, i) => {
        const px = cx + (i / (buckets.length - 1)) * cw;
        const py = cy + ch - (b.raw / maxW) * ch;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      buckets.forEach((b, i) => {
        const px = cx + (i / (buckets.length - 1)) * cw;
        const py = cy + ch - (b.wpm / maxW) * ch;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      buckets.forEach((b, i) => {
        if (b.errors > 0) {
          const px = cx + (i / (buckets.length - 1)) * cw;
          const py = cy + ch - (b.wpm / maxW) * ch;
          ctx.fillStyle = err;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    // Footer
    ctx.fillStyle = muted;
    ctx.font = "500 18px Inter, system-ui, sans-serif";
    ctx.fillText(
      `Characters: ${result.correctChars} ok / ${result.incorrectChars} err / ${result.extraChars} extra`,
      88,
      482
    );
    ctx.textAlign = "right";
    ctx.fillText(new Date().toLocaleDateString(undefined, { dateStyle: "medium" }), 992, 482);

    const a = document.createElement("a");
    a.download = `typingstudio-${result.wpm}wpm-${Date.now()}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  return {
    renderTimelineChart,
    renderHistoryTrendChart,
    renderActivityHeatmap,
    exportResultCardPNG
  };
})();
