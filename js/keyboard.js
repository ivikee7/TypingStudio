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

  const FINGER_COLOR_CLASS = {
    lp: "fg-lp", lr: "fg-lr", lm: "fg-lm", li: "fg-li",
    ri: "fg-ri", rm: "fg-rm", rr: "fg-rr", rp: "fg-rp",
    th: "fg-th"
  };

  // Determine home row vs reach cue for beginners
  const ROW_HINT = {};
  KP.DATA.KEYBOARD_ROWS.forEach((row, rIdx) => {
    row.forEach((def) => {
      if (def.code) ROW_HINT[def.code] = rIdx; // 0=num, 1=top, 2=home, 3=bottom, 4=space
    });
  });

  function renderHandGuide(container) {
    if (!container) return;
    container.innerHTML = `
      <div class="hand-pair" aria-label="Visual finger suggestion">
        <div class="hand-group">
          <span class="hand-caption">Left Hand</span>
          <svg viewBox="0 0 156 68" class="hand-svg" role="img" aria-label="Left hand fingers">
            <g class="h-finger fg-lp" data-finger="lp">
              <rect x="6" y="20" width="20" height="40" rx="10"/>
              <text x="16" y="45" text-anchor="middle">P</text>
            </g>
            <g class="h-finger fg-lr" data-finger="lr">
              <rect x="31" y="9" width="21" height="51" rx="10.5"/>
              <text x="41.5" y="38" text-anchor="middle">R</text>
            </g>
            <g class="h-finger fg-lm" data-finger="lm">
              <rect x="57" y="4" width="22" height="56" rx="11"/>
              <text x="68" y="35" text-anchor="middle">M</text>
            </g>
            <g class="h-finger fg-li" data-finger="li">
              <rect x="84" y="10" width="22" height="50" rx="11"/>
              <text x="95" y="38" text-anchor="middle">I</text>
            </g>
            <g class="h-finger fg-th" data-finger="lth">
              <rect x="112" y="28" width="28" height="32" rx="12" transform="rotate(16 126 44)"/>
              <text x="125" y="48" text-anchor="middle">T</text>
            </g>
          </svg>
        </div>

        <div class="hand-center-badge" id="handCenterBadge">
          <span class="hc-key">—</span>
          <span class="hc-label">Press any key</span>
        </div>

        <div class="hand-group">
          <span class="hand-caption">Right Hand</span>
          <svg viewBox="0 0 156 68" class="hand-svg" role="img" aria-label="Right hand fingers">
            <g class="h-finger fg-th" data-finger="rth">
              <rect x="16" y="28" width="28" height="32" rx="12" transform="rotate(-16 30 44)"/>
              <text x="31" y="48" text-anchor="middle">T</text>
            </g>
            <g class="h-finger fg-ri" data-finger="ri">
              <rect x="50" y="10" width="22" height="50" rx="11"/>
              <text x="61" y="38" text-anchor="middle">I</text>
            </g>
            <g class="h-finger fg-rm" data-finger="rm">
              <rect x="77" y="4" width="22" height="56" rx="11"/>
              <text x="88" y="35" text-anchor="middle">M</text>
            </g>
            <g class="h-finger fg-rr" data-finger="rr">
              <rect x="104" y="9" width="21" height="51" rx="10.5"/>
              <text x="114.5" y="38" text-anchor="middle">R</text>
            </g>
            <g class="h-finger fg-rp" data-finger="rp">
              <rect x="130" y="20" width="20" height="40" rx="10"/>
              <text x="140" y="45" text-anchor="middle">P</text>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

  function highlightNext(container, nextChar, fingerHintEl, handContainer) {
    if (!container) return;
    container.querySelectorAll(".vk-next, .vk-next-shift").forEach((el) => {
      el.classList.remove("vk-next", "vk-next-shift");
    });

    if (handContainer) {
      handContainer.querySelectorAll(".h-finger").forEach((el) => {
        el.classList.remove("is-active", "is-shift");
      });
    }

    const centerBadge = handContainer ? handContainer.querySelector("#handCenterBadge") : null;

    if (!nextChar) {
      if (fingerHintEl) fingerHintEl.textContent = "Complete";
      if (centerBadge) {
        centerBadge.className = "hand-center-badge";
        centerBadge.innerHTML = `<span class="hc-key">✓</span><span class="hc-label">Done</span>`;
      }
      return;
    }

    if (nextChar === "\n") {
      const enterEl = container.querySelector('[data-code="Enter"]');
      if (enterEl) enterEl.classList.add("vk-next");
      if (handContainer) handContainer.querySelector('[data-finger="rp"]')?.classList.add("is-active");
      if (fingerHintEl) fingerHintEl.innerHTML = `Next: <span class="hint-chip fg-rp">Enter · Right Pinky</span>`;
      if (centerBadge) {
        centerBadge.className = "hand-center-badge fg-rp";
        centerBadge.innerHTML = `<span class="hc-key">↵</span><span class="hc-label">Right Pinky</span>`;
      }
      return;
    }

    const info = KP.DATA.CHAR_TO_KEY_INFO[nextChar];
    if (!info) {
      if (fingerHintEl) fingerHintEl.textContent = `Next: ${nextChar}`;
      if (centerBadge) {
        centerBadge.className = "hand-center-badge";
        centerBadge.innerHTML = `<span class="hc-key">${nextChar}</span><span class="hc-label">Type key</span>`;
      }
      return;
    }

    const keyEl = container.querySelector(`[data-code="${info.code}"]`);
    if (keyEl) keyEl.classList.add("vk-next");

    let shiftText = "";
    if (info.shift) {
      const isLeftHand = info.finger.startsWith("l");
      const shiftCode = isLeftHand ? "ShiftRight" : "ShiftLeft";
      const shiftFinger = isLeftHand ? "rp" : "lp";
      const shiftEl = container.querySelector(`[data-code="${shiftCode}"]`);
      if (shiftEl) shiftEl.classList.add("vk-next-shift");
      if (handContainer) handContainer.querySelector(`[data-finger="${shiftFinger}"]`)?.classList.add("is-shift");
      shiftText = isLeftHand ? " + R. Shift" : " + L. Shift";
    }

    if (handContainer) {
      if (info.finger === "th") {
        handContainer.querySelector('[data-finger="lth"]')?.classList.add("is-active");
        handContainer.querySelector('[data-finger="rth"]')?.classList.add("is-active");
      } else {
        handContainer.querySelector(`[data-finger="${info.finger}"]`)?.classList.add("is-active");
      }
    }

    const niceChar = nextChar === " " ? "Space" : nextChar;
    const fName = KP.DATA.FINGER_NAMES[info.finger] || "";
    const rowIdx = ROW_HINT[info.code];
    const rowCue =
      info.finger === "th"
        ? "Thumb tap"
        : rowIdx === 0
          ? "Reach top number row"
          : rowIdx === 1
            ? "Reach up"
            : rowIdx === 2
              ? "Home row"
              : rowIdx === 3
                ? "Reach down"
                : "";

    const fgCls = FINGER_COLOR_CLASS[info.finger] || "";
    if (fingerHintEl) {
      fingerHintEl.innerHTML = `Next: <span class="hint-chip ${fgCls}">${niceChar === " " ? "Space" : niceChar}</span> <span class="hint-finger ${fgCls}">${fName}${shiftText}</span>${rowCue ? ` <span class="hint-cue">· ${rowCue}</span>` : ""}`;
    }

    if (centerBadge) {
      centerBadge.className = `hand-center-badge ${fgCls}`;
      centerBadge.innerHTML = `<span class="hc-key">${niceChar === "Space" ? "␣" : niceChar}</span><span class="hc-label">${fName}${shiftText ? " + Shift" : ""}</span>`;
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
    renderHandGuide,
    highlightNext,
    flashKey
  };
})();
