/* TypingStudio — Interactive On-Screen Keyboard & Accuracy Heatmap */
window.KP = window.KP || {};

KP.Keyboard = (function () {
  let activeCharMap = KP.DATA.CHAR_TO_KEY_INFO;
  let activeLayoutName = "US QWERTY";

  function render(container, options = {}) {
    if (!container) return;
    const { fingerColors = true, heatmap = false, keyStats = {}, langCode = null } = options;

    const code = langCode || (window.KP && KP.Languages ? KP.Languages.getActiveCode() : "en");
    const hasNative = window.KP && KP.KBLayouts;
    const rows = hasNative ? KP.KBLayouts.getRowsForLanguage(code) : KP.DATA.KEYBOARD_ROWS;
    if (hasNative && !heatmap) {
      activeCharMap = Object.assign({}, KP.DATA.CHAR_TO_KEY_INFO, KP.KBLayouts.buildCharMap(rows));
      activeLayoutName = KP.KBLayouts.getLayout(code).name;
    }

    container.className = "vk-board" + (fingerColors && !heatmap ? " vk-fingers" : "") + (heatmap ? " vk-heatmap" : "");

    const rowsHtml = rows.map((row) => {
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
          const physLabel =
            !def.mod && code !== "en" && def.code
              ? def.code.replace(/^Key/, "").replace(/^Digit/, "").replace("BracketLeft", "[").replace("BracketRight", "]").replace("Backslash", "\\").replace("Semicolon", ";").replace("Quote", "'").replace("Comma", ",").replace("Period", ".").replace("Slash", "/").replace("Minus", "-").replace("Equal", "=")
              : "";
          const physSpan = physLabel && physLabel.length === 1 ? `<span class="vk-phys">${physLabel}</span>` : "";
          const bump = def.bump ? `<span class="vk-bump" aria-hidden="true"></span>` : "";
          const classes = ["vk-key"];
          if (def.mod) classes.push("vk-mod");
          if (def.shift) classes.push("vk-has-shift");
          if (def.finger) classes.push(`fg-${def.finger}`);

          return `<div class="${classes.join(" ")}" data-code="${def.code}" data-key="${encodeURIComponent(def.key)}" ${style} ${heatAttr} ${heatTitle}>
            ${shiftSpan}
            <span class="vk-label">${def.label}</span>
            ${physSpan}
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

  function renderHandOverlay(kbEl, svgEl, nextChar, showOverlay) {
    if (!svgEl) return;
    if (!showOverlay || !kbEl) {
      svgEl.innerHTML = "";
      svgEl.setAttribute("hidden", "");
      return;
    }

    const kbRect = kbEl.getBoundingClientRect();
    if (!kbRect.width || !kbRect.height) return;

    svgEl.removeAttribute("hidden");
    const W = kbRect.width;
    const H = kbRect.height;
    const extraBottom = Math.round(Math.max(46, H * 0.28));
    const totalH = H + extraBottom;
    svgEl.setAttribute("viewBox", `0 0 ${W.toFixed(1)} ${totalH.toFixed(1)}`);
    svgEl.style.height = `${totalH.toFixed(1)}px`;

    const keyCenter = (code) => {
      const el = kbEl.querySelector(`[data-code="${code}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - kbRect.left + r.width / 2,
        y: r.top - kbRect.top + r.height / 2,
        w: r.width,
        h: r.height
      };
    };

    // Home row resting anchors
    const anchors = {
      lp: keyCenter("KeyA"),
      lr: keyCenter("KeyS"),
      lm: keyCenter("KeyD"),
      li: keyCenter("KeyF"),
      lth: keyCenter("Space"),
      rth: keyCenter("Space"),
      ri: keyCenter("KeyJ"),
      rm: keyCenter("KeyK"),
      rr: keyCenter("KeyL"),
      rp: keyCenter("Semicolon")
    };
    if (!anchors.lp || !anchors.ri || !anchors.lth) return;

    // Offset left & right thumbs slightly apart on spacebar
    const spaceW = anchors.lth.w || 160;
    anchors.lth = { x: anchors.lth.x - Math.min(46, spaceW * 0.24), y: anchors.lth.y - 2 };
    anchors.rth = { x: anchors.rth.x + Math.min(46, spaceW * 0.24), y: anchors.rth.y - 2 };

    // Determine target finger & optional opposite Shift finger
    let activeFinger = null;
    let activeTarget = null;
    let shiftFinger = null;
    let shiftTarget = null;

    const lookupCharInfo = (ch) => {
      if (!ch) return null;
      if (activeCharMap[ch]) return activeCharMap[ch];
      const first = Array.from(ch)[0];
      if (first && activeCharMap[first]) return activeCharMap[first];
      return KP.DATA.CHAR_TO_KEY_INFO[ch] || null;
    };

    if (nextChar === "\n") {
      activeFinger = "rp";
      activeTarget = keyCenter("Enter");
    } else if (nextChar) {
      const info = lookupCharInfo(nextChar);
      if (info) {
        activeTarget = keyCenter(info.code);
        if (info.finger === "th") {
          activeFinger = "lth";
          shiftFinger = "rth";
          shiftTarget = anchors.rth;
          activeTarget = anchors.lth;
        } else {
          activeFinger = info.finger;
        }
        if (info.shift) {
          const isLeft = info.finger.startsWith("l");
          shiftFinger = isLeft ? "rp" : "lp";
          shiftTarget = keyCenter(isLeft ? "ShiftRight" : "ShiftLeft");
        }
      }
    }

    // Knuckle base positions slightly below bottom edge of keyboard
    const knuckleY = H + 12;
    const palmBaseY = totalH + 10;
    const fw = Math.max(18, Math.min(27, anchors.li.w * 0.56)); // natural finger width

    const fingerDefs = [
      { id: "lp", hand: "L", kx: anchors.lp.x - 16, ky: knuckleY + 18, w: fw * 0.88, cls: "fg-lp" },
      { id: "lr", hand: "L", kx: anchors.lr.x - 8, ky: knuckleY + 6, w: fw * 0.96, cls: "fg-lr" },
      { id: "lm", hand: "L", kx: anchors.lm.x - 4, ky: knuckleY, w: fw, cls: "fg-lm" },
      { id: "li", hand: "L", kx: anchors.li.x - 2, ky: knuckleY + 4, w: fw, cls: "fg-li" },
      { id: "lth", hand: "L", kx: anchors.lth.x - 26, ky: knuckleY + 26, w: fw * 1.12, cls: "fg-th", thumb: true },
      { id: "rth", hand: "R", kx: anchors.rth.x + 26, ky: knuckleY + 26, w: fw * 1.12, cls: "fg-th", thumb: true },
      { id: "ri", hand: "R", kx: anchors.ri.x + 2, ky: knuckleY + 4, w: fw, cls: "fg-ri" },
      { id: "rm", hand: "R", kx: anchors.rm.x + 4, ky: knuckleY, w: fw, cls: "fg-rm" },
      { id: "rr", hand: "R", kx: anchors.rr.x + 8, ky: knuckleY + 6, w: fw * 0.96, cls: "fg-rr" },
      { id: "rp", hand: "R", kx: anchors.rp.x + 16, ky: knuckleY + 18, w: fw * 0.88, cls: "fg-rp" }
    ];

    function drawFinger(f, target, mode) {
      const tx = target.x;
      const ty = target.y;
      const dx = tx - f.kx;
      const dy = ty - f.ky;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const hw = f.w / 2;
      const tipR = hw * 0.92;

      // Slight organic curve midpoint for realistic hand silhouette
      const curve = f.thumb ? (f.hand === "L" ? 7 : -7) : (f.hand === "L" ? 3 : -3);
      const mx = (f.kx + tx) / 2 + nx * curve;
      const my = (f.ky + ty) / 2 + ny * curve;

      // Outline path: knuckle-left -> curved shaft -> rounded fingertip arc -> curved shaft -> knuckle-right
      const kLx = f.kx + nx * (hw * 1.08);
      const kLy = f.ky + ny * (hw * 1.08);
      const kRx = f.kx - nx * (hw * 1.08);
      const kRy = f.ky - ny * (hw * 1.08);
      const tLx = tx + nx * tipR;
      const tLy = ty + ny * tipR;
      const tRx = tx - nx * tipR;
      const tRy = ty - ny * tipR;

      const d = [
        `M ${kLx.toFixed(1)} ${kLy.toFixed(1)}`,
        `Q ${(mx + nx * hw).toFixed(1)} ${(my + ny * hw).toFixed(1)} ${tLx.toFixed(1)} ${tLy.toFixed(1)}`,
        `A ${tipR.toFixed(1)} ${tipR.toFixed(1)} 0 0 0 ${tRx.toFixed(1)} ${tRy.toFixed(1)}`,
        `Q ${(mx - nx * hw).toFixed(1)} ${(my - ny * hw).toFixed(1)} ${kRx.toFixed(1)} ${kRy.toFixed(1)}`
      ].join(" ");

      // Subtle fingertip nail outline curving cleanly over the rounded tip
      const ux = dx / len;
      const uy = dy / len;
      const nailX = tx + ux * (tipR * 0.08);
      const nailY = ty + uy * (tipR * 0.08);
      const nR = tipR * 0.56;
      const nailPath = `M ${(nailX + nx * nR).toFixed(1)} ${(nailY + ny * nR).toFixed(1)} A ${nR.toFixed(1)} ${nR.toFixed(1)} 0 0 0 ${(nailX - nx * nR).toFixed(1)} ${(nailY - ny * nR).toFixed(1)}`;

      const isActive = mode === "active";
      const isShift = mode === "shift";
      const stateCls = isActive ? "is-active" : isShift ? "is-shift" : "is-rest";

      return `<g class="ho-finger ${f.cls} ${stateCls}">
        <path class="ho-outline" d="${d}" />
        <path class="ho-nail" d="${nailPath}" />
        ${isActive ? `<circle class="ho-dot" cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${(tipR * 0.36).toFixed(1)}" />` : ""}
      </g>`;
    }

    // Smooth palm wrist silhouettes for Left & Right hands
    const lpX = anchors.lp.x - 32;
    const liX = anchors.lth.x - 6;
    const leftPalm = `M ${lpX.toFixed(1)} ${palmBaseY} Q ${(lpX - 4).toFixed(1)} ${(knuckleY + 14).toFixed(1)} ${(anchors.lp.x - 24).toFixed(1)} ${(knuckleY + 18).toFixed(1)} M ${liX.toFixed(1)} ${palmBaseY} Q ${(liX + 6).toFixed(1)} ${(knuckleY + 26).toFixed(1)} ${(anchors.lth.x - 20).toFixed(1)} ${(knuckleY + 24).toFixed(1)}`;

    const rpX = anchors.rp.x + 32;
    const riX = anchors.rth.x + 6;
    const rightPalm = `M ${rpX.toFixed(1)} ${palmBaseY} Q ${(rpX + 4).toFixed(1)} ${(knuckleY + 14).toFixed(1)} ${(anchors.rp.x + 24).toFixed(1)} ${(knuckleY + 18).toFixed(1)} M ${riX.toFixed(1)} ${palmBaseY} Q ${(riX - 6).toFixed(1)} ${(knuckleY + 26).toFixed(1)} ${(anchors.rth.x + 20).toFixed(1)} ${(knuckleY + 24).toFixed(1)}`;

    // Draw resting fingers first, then shift/active fingers on top so highlight is always crystal clear
    const resting = [];
    const highlighted = [];
    fingerDefs.forEach((f) => {
      if (f.id === activeFinger && activeTarget) {
        highlighted.push(drawFinger(f, activeTarget, "active"));
      } else if (f.id === shiftFinger && shiftTarget) {
        const isSpacePair = nextChar === " ";
        highlighted.push(drawFinger(f, shiftTarget, isSpacePair ? "active" : "shift"));
      } else {
        resting.push(drawFinger(f, anchors[f.id], "rest"));
      }
    });

    svgEl.innerHTML = `
      <g class="ho-palms">
        <path d="${leftPalm}" />
        <path d="${rightPalm}" />
      </g>
      ${resting.join("")}
      ${highlighted.join("")}
    `;
  }

  function highlightNext(container, nextChar, fingerHintEl, handOverlayEl, showOverlay = true) {
    if (!container) return;
    container.querySelectorAll(".vk-next, .vk-next-shift").forEach((el) => {
      el.classList.remove("vk-next", "vk-next-shift");
    });

    if (!nextChar) {
      if (fingerHintEl) fingerHintEl.textContent = "Complete";
      renderHandOverlay(container, handOverlayEl, null, showOverlay);
      return;
    }

    if (nextChar === "\n") {
      const enterEl = container.querySelector('[data-code="Enter"]');
      if (enterEl) enterEl.classList.add("vk-next");
      if (fingerHintEl) fingerHintEl.innerHTML = `Next: <span class="hint-chip fg-rp">Enter</span> <span class="hint-finger fg-rp">Right Pinky</span>`;
      renderHandOverlay(container, handOverlayEl, nextChar, showOverlay);
      return;
    }

    const lookupCharInfo = (ch) => {
      if (!ch) return null;
      if (activeCharMap[ch]) return activeCharMap[ch];
      const first = Array.from(ch)[0];
      if (first && activeCharMap[first]) return activeCharMap[first];
      return KP.DATA.CHAR_TO_KEY_INFO[ch] || null;
    };

    const info = lookupCharInfo(nextChar);
    if (!info) {
      if (fingerHintEl) {
        fingerHintEl.innerHTML = `Next: <span class="hint-chip">${nextChar}</span> <span class="hint-cue">· ${activeLayoutName}</span>`;
      }
      renderHandOverlay(container, handOverlayEl, null, showOverlay);
      return;
    }

    const keyEl = container.querySelector(`[data-code="${info.code}"]`);
    if (keyEl) keyEl.classList.add("vk-next");

    let shiftText = "";
    if (info.shift) {
      const isLeftHand = info.finger.startsWith("l");
      const shiftCode = isLeftHand ? "ShiftRight" : "ShiftLeft";
      const shiftEl = container.querySelector(`[data-code="${shiftCode}"]`);
      if (shiftEl) shiftEl.classList.add("vk-next-shift");
      shiftText = isLeftHand ? " + R. Shift" : " + L. Shift";
    }

    const niceChar = nextChar === " " ? "Space" : nextChar;
    const fName = KP.DATA.FINGER_NAMES[info.finger] || "";
    const rowIdx = ROW_HINT[info.code];
    const rowCue =
      info.finger === "th"
        ? "Thumb tap"
        : rowIdx === 0
          ? "Top number row"
          : rowIdx === 1
            ? "Reach up"
            : rowIdx === 2
              ? "Home row"
              : rowIdx === 3
                ? "Reach down"
                : "";

    const fgCls = FINGER_COLOR_CLASS[info.finger] || "";
    if (fingerHintEl) {
      fingerHintEl.innerHTML = `Next: <span class="hint-chip ${fgCls}">${niceChar === " " ? "Space" : niceChar}</span> <span class="hint-finger ${fgCls}">${fName}${shiftText}</span>${rowCue ? ` <span class="hint-cue">· ${rowCue}</span>` : ""} <span class="hint-cue">(${activeLayoutName})</span>`;
    }

    renderHandOverlay(container, handOverlayEl, nextChar, showOverlay);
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
    renderHandOverlay,
    highlightNext,
    flashKey
  };
})();
