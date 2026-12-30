/* KeyPulse — Interactive On-Screen Keyboard & Accuracy Heatmap */
window.KP = window.KP || {};

KP.Keyboard = (function () {
  function render(container, options = {}) {
    if (!container) return;
    const { fingerColors = true, heatmap = false, keyStats = {} } = options;

    container.className = "vk-board" + (fingerColors && !heatmap ? " vk-fingers" : "") + (heatmap ? " vk-heatmap" : "");

    const rowsHtml = KP.DATA.KEYBOARD_ROWS.map((row) => {
      const keysHtml = row
        .map((def) => {
          const style = def.width ? `style="flex:${def.width}"` : "";
          let heatAttr = "";
          let heatTitle = "";
          let heatSub = "";

          if (heatmap && def.key && def.key.length === 1 && def.key !== " ") {
            const st = keyStats[def.key.toLowerCase()];
            const total = st ? st.hits + st.misses : 0;
            if (total >= 2) {
              const errPct = (st.misses / total) * 100;
              const avgMs = st.countMs > 0 ? Math.round(st.totalMs / st.countMs) : 0;
              const lvl = errPct === 0 ? "h0" : errPct < 4 ? "h1" : errPct < 10 ? "h2" : errPct < 20 ? "h3" : "h4";
              heatAttr = `data-heat="${lvl}"`;
              heatTitle = `title="${def.label}: ${(100 - errPct).toFixed(1)}% acc · ${avgMs}ms avg · ${total} hits"`;
              heatSub = `<span class="vk-sub">${Math.round(100 - errPct)}%</span>`;
            } else {
              heatAttr = `data-heat="none"`;
              heatTitle = `title="${def.label}: not enough data yet"`;
            }
          }

          const shiftSpan = def.shift ? `<span class="vk-shift">${def.shift}</span>` : "";
          const bump = def.bump ? `<span class="vk-bump" aria-hidden="true"></span>` : "";
          const classes = ["vk-key"];
          if (def.mod) classes.push("vk-mod");
          if (def.finger) classes.push(`fg-${def.finger}`);

          return `<div class="${classes.join(" ")}" data-code="${def.code}" data-key="${encodeURIComponent(def.key)}" ${style} ${heatAttr} ${heatTitle}>
            ${shiftSpan}
            <span class="vk-label">${def.label}</span>
            ${bump}
            ${heatSub}
          </div>`;
        })
        .join("");
      return `<div class="vk-row">${keysHtml}</div>`;
    }).join("");

    container.innerHTML = rowsHtml;
  }

  function highlightNext(container, nextChar, fingerHintEl) {
    if (!container) return;
    container.querySelectorAll(".vk-next, .vk-next-shift").forEach((el) => {
      el.classList.remove("vk-next", "vk-next-shift");
    });

    if (!nextChar) {
      if (fingerHintEl) fingerHintEl.textContent = "Complete";
      return;
    }

    if (nextChar === "\n") {
      const enterEl = container.querySelector('[data-code="Enter"]');
      if (enterEl) enterEl.classList.add("vk-next");
      if (fingerHintEl) fingerHintEl.textContent = "Next: Enter · Right Pinky";
      return;
    }

    const info = KP.DATA.CHAR_TO_KEY_INFO[nextChar];
    if (!info) {
      if (fingerHintEl) fingerHintEl.textContent = `Next: ${nextChar}`;
      return;
    }

    const keyEl = container.querySelector(`[data-code="${info.code}"]`);
    if (keyEl) keyEl.classList.add("vk-next");

    if (info.shift) {
      const isLeftHand = info.finger.startsWith("l");
      const shiftCode = isLeftHand ? "ShiftRight" : "ShiftLeft";
      const shiftEl = container.querySelector(`[data-code="${shiftCode}"]`);
      if (shiftEl) shiftEl.classList.add("vk-next-shift");
    }

    if (fingerHintEl) {
      const niceChar = nextChar === " " ? "Space" : nextChar;
      const fName = KP.DATA.FINGER_NAMES[info.finger] || "";
      const shiftTxt = info.shift ? " + opp. Shift" : "";
      fingerHintEl.textContent = `Next: ${niceChar} · ${fName}${shiftTxt}`;
    }
  }

  function flashKey(container, code, isOk) {
    if (!container || !code) return;
    const el = container.querySelector(`[data-code="${code}"]`);
    if (!el) return;
    const cls = isOk ? "vk-hit" : "vk-miss";
    el.classList.remove("vk-hit", "vk-miss");
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(() => el.classList.remove(cls), 180);
  }

  return {
    render,
    highlightNext,
    flashKey
  };
})();
