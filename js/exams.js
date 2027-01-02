/* TypingStudio — Competitive & Government Exam Typing Test Simulator */
window.KP = window.KP || {};

KP.Exams = (function () {
  const STORE_KEY = "kp_exams_v1";

  const PRESETS = [
    {
      id: "ssc-cgl-en",
      category: "Government / Civil",
      name: "SSC CGL / CHSL (DEST)",
      region: "India · English",
      lang: "en",
      durationMin: 15,
      targetWpm: 35,
      targetKdph: 8000,
      minAcc: 95,
      allowBackspace: true,
      note: "Standard Data Entry Skill Test — steady formal prose, accuracy critical.",
      passage: "Public administration relies on accurate record keeping, transparent communication, and timely citizen service. Every department must verify numerical entries, maintain clear correspondence, and coordinate smoothly across regional offices. Consistent digital literacy ensures that essential public schemes reach eligible families without unnecessary delay. Officers who cultivate disciplined typing accuracy alongside careful proofreading minimize administrative errors and strengthen public trust across every level of governance."
    },
    {
      id: "ssc-cgl-hi",
      category: "Government / Civil",
      name: "SSC / CPCT (Hindi)",
      region: "India · हिन्दी",
      lang: "hi",
      durationMin: 10,
      targetWpm: 30,
      targetKdph: 7500,
      minAcc: 95,
      allowBackspace: true,
      note: "Hindi Devanagari skill test (uses your system Hindi keyboard / IME).",
      passage: "सरकारी कार्यालयों में सटीक अभिलेख और समय पर कार्य निष्पादन अत्यंत महत्वपूर्ण होता है। नियमित अभ्यास से टाइपिंग की गति के साथ-साथ शुद्धता में भी निरंतर सुधार आता है। परीक्षा के दौरान घबराए बिना प्रत्येक शब्द को ध्यानपूर्वक पढ़ें और शांत मन से अपना उत्तर दर्ज करें। सही मुद्रा, एकाग्रता और निरंतर प्रयास आपको प्रत्येक प्रतियोगी परीक्षा में निश्चित रूप से सफलता दिलाएंगे।"
    },
    {
      id: "rrb-ntpc",
      category: "Government / Civil",
      name: "RRB NTPC Railway",
      region: "India · Strict No Backspace",
      lang: "en",
      durationMin: 10,
      targetWpm: 30,
      targetKdph: 7500,
      minAcc: 95,
      allowBackspace: false,
      note: "Simulates strict railway typing exam: Backspace disabled, 5% error tolerance.",
      passage: "Railways connect distant cities, industrial hubs, and rural towns across vast geographical regions. Punctual operations depend on synchronized signaling systems, disciplined station staff, and rigorous safety inspections conducted every day. Thousands of engineers, ticket clerks, and dispatch teams collaborate silently behind the scenes so millions of passengers travel securely and arrive on schedule regardless of challenging weather conditions."
    },
    {
      id: "cpct-en",
      category: "Government / Civil",
      name: "CPCT / State PSC Clerk",
      region: "India · English",
      lang: "en",
      durationMin: 15,
      targetWpm: 30,
      targetKdph: 8000,
      minAcc: 92,
      allowBackspace: true,
      note: "Balanced clerical qualification exam with practical office prose.",
      passage: "Efficient office management begins with clear documentation and structured scheduling. Clerks prepare daily summaries, organize incoming petitions, verify dates and invoice references, and archive verified reports for future audits. Developing calm keyboard fluency allows staff to complete lengthy correspondence swiftly while preserving complete factual accuracy throughout every single paragraph."
    },
    {
      id: "high-court",
      category: "Legal / Court",
      name: "High Court / Stenographer",
      region: "Global · Legal Prose",
      lang: "en",
      durationMin: 10,
      targetWpm: 50,
      targetKdph: 12000,
      minAcc: 96,
      allowBackspace: true,
      note: "Formal judicial vocabulary requiring high accuracy and exact punctuation.",
      passage: "Pursuant to the submissions placed on record by learned counsel for both parties, the court observes that procedural fairness requires timely notice, verified documentary evidence, and an impartial hearing. Where statutory timelines are prescribed, parties are expected to adhere strictly to filing protocols unless sufficient cause is demonstrated on affidavit prior to the adjourned date of hearing."
    },
    {
      id: "us-civil",
      category: "International / Office",
      name: "Civil Service / Data Entry",
      region: "US / UK / Global",
      lang: "en",
      durationMin: 5,
      targetWpm: 45,
      targetKdph: 11000,
      minAcc: 96,
      allowBackspace: true,
      note: "Includes realistic numbers, dates, references, and business terminology.",
      passage: "On March 18, 2026, Account #4829-B submitted an invoice total of $1,420.50 covering Q1 maintenance across 14 regional stations. Please confirm receipt before 17:00 UTC and update line item 204 to reflect the approved 7.5% discount. All finalized receipts must be filed inside Folder 03-A by Friday, April 3, 2026."
    },
    {
      id: "ielts-toefl",
      category: "Academic / Writing",
      name: "IELTS / TOEFL Speed Prep",
      region: "Global · Essay Fluency",
      lang: "en",
      durationMin: 10,
      targetWpm: 40,
      targetKdph: 9500,
      minAcc: 94,
      allowBackspace: true,
      note: "Builds effortless typing stamina for computer-delivered academic writing exams.",
      passage: "Although digital tools have transformed modern education, effective learning still depends on sustained attention and thoughtful reflection. Students who summarize concepts in their own words retain complex ideas significantly longer than those who passively highlight paragraphs. Consequently, balanced classrooms combine interactive technology with structured independent writing."
    },
    {
      id: "pro-exec",
      category: "Corporate / Pro",
      name: "Executive / Transcription Pro",
      region: "Global · High Speed",
      lang: "en",
      durationMin: 5,
      targetWpm: 70,
      targetKdph: 17500,
      minAcc: 97,
      allowBackspace: true,
      note: "High-speed accuracy benchmark for transcriptionists, writers, and engineers.",
      passage: "Quarterly performance reviews indicated strong retention across core enterprise accounts, driven primarily by faster onboarding cycles and proactive customer support. Engineering teams reduced median response latency by thirty-eight percent while maintaining ninety-nine point nine percent uptime throughout peak seasonal demand."
    }
  ];

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function recordAttempt(exam, metrics) {
    const kdph = Math.round(((metrics.totalKeystrokes || 0) / Math.max(0.5, metrics.elapsed)) * 3600);
    const passed =
      metrics.wpm >= (exam.targetWpm || 30) &&
      metrics.accuracy >= (exam.minAcc || 92);

    const attempt = {
      id: `ex_${Date.now()}`,
      timestamp: Date.now(),
      examId: exam.id,
      examName: exam.name,
      lang: exam.lang || "en",
      wpm: metrics.wpm,
      rawWpm: metrics.rawWpm,
      accuracy: metrics.accuracy,
      kdph,
      targetWpm: exam.targetWpm,
      minAcc: exam.minAcc,
      allowBackspace: exam.allowBackspace !== false,
      elapsed: metrics.elapsed,
      passed
    };

    const list = loadHistory();
    list.unshift(attempt);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 100)));
    } catch {}
    return attempt;
  }

  function renderView(container, callbacks = {}) {
    if (!container) return;
    const hist = loadHistory();
    const categories = ["All", ...Array.from(new Set(PRESETS.map((p) => p.category)))];

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Competitive &amp; Government Exam Simulator</h2>
          <p class="section-sub">Official-style typing exams with KDPH calculation, strict accuracy cutoffs, No-Backspace mode, and Pass/Fail scorecards.</p>
        </div>
      </div>

      <div class="card exam-builder">
        <div class="card-head">
          <h3>Custom Exam Builder</h3>
          <span class="muted-small">Create any exam rules in any language</span>
        </div>
        <div class="exam-builder-grid">
          <label class="ex-field"><span>Exam Name</span><input type="text" id="exName" class="mini-input" value="Custom Official Exam" /></label>
          <label class="ex-field"><span>Duration (min)</span><input type="number" id="exDur" class="mini-input" min="1" max="60" value="5" /></label>
          <label class="ex-field"><span>Target WPM</span><input type="number" id="exWpm" class="mini-input" min="10" max="150" value="35" /></label>
          <label class="ex-field"><span>Min Accuracy %</span><input type="number" id="exAcc" class="mini-input" min="70" max="100" value="95" /></label>
          <label class="ex-field"><span>Backspace</span>
            <select id="exBs" class="mini-select">
              <option value="yes">Allowed</option>
              <option value="no">Locked (Strict)</option>
            </select>
          </label>
          <div class="ex-field" style="justify-content:flex-end">
            <button class="btn primary" id="exStartCustomBtn" style="width:100%">Start Custom Exam</button>
          </div>
        </div>
      </div>

      <div class="exam-filter-row" id="examFilterRow">
        ${categories.map((c, i) => `<button class="meta-chip ${i === 0 ? "active" : ""}" data-ecat="${c}">${c}</button>`).join("")}
      </div>

      <div class="exam-grid" id="examGrid"></div>

      ${hist.length ? `
      <div class="card" style="margin-top:18px">
        <div class="card-head"><h3>Recent Exam Scorecards</h3><span class="muted-small">${hist.length} recorded</span></div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Date</th><th>Exam</th><th>Result</th><th>WPM</th><th>KDPH</th><th>Acc</th><th>Time</th></tr></thead>
            <tbody>
              ${hist.slice(0, 20).map((h) => `
                <tr>
                  <td>${new Date(h.timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</td>
                  <td>${h.examName}</td>
                  <td><span class="exam-res-pill ${h.passed ? "pass" : "fail"}">${h.passed ? "PASS" : "FAIL"}</span></td>
                  <td><strong>${h.wpm}</strong>/${h.targetWpm}</td>
                  <td>${h.kdph.toLocaleString()}</td>
                  <td>${h.accuracy}%</td>
                  <td>${h.elapsed}s</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>` : ""}
    `;

    function renderCards(cat = "All") {
      const grid = container.querySelector("#examGrid");
      const list = cat === "All" ? PRESETS : PRESETS.filter((p) => p.category === cat);
      grid.innerHTML = list.map((p) => `
        <div class="exam-card">
          <div class="ec-top">
            <span class="level-badge">${p.region}</span>
            <span class="ec-bs ${p.allowBackspace ? "" : "strict"}">${p.allowBackspace ? "Backspace OK" : "No Backspace"}</span>
          </div>
          <div class="ec-title">${p.name}</div>
          <div class="ec-note">${p.note}</div>
          <div class="ec-specs">
            <div><small>Time</small><strong>${p.durationMin}m</strong></div>
            <div><small>Target</small><strong>${p.targetWpm} WPM</strong></div>
            <div><small>Min Acc</small><strong>${p.minAcc}%</strong></div>
            <div><small>KDPH</small><strong>${p.targetKdph.toLocaleString()}</strong></div>
          </div>
          <button class="btn primary" data-exam-id="${p.id}" style="width:100%;margin-top:4px">Launch Exam →</button>
        </div>`).join("");
    }

    renderCards("All");

    container.querySelector("#examFilterRow").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ecat]");
      if (!btn) return;
      container.querySelectorAll("[data-ecat]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCards(btn.dataset.ecat);
    });

    container.querySelector("#examGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exam-id]");
      if (!btn) return;
      const preset = PRESETS.find((p) => p.id === btn.dataset.examId);
      if (preset && callbacks.onStart) callbacks.onStart(preset);
    });

    container.querySelector("#exStartCustomBtn").addEventListener("click", () => {
      const dur = Math.max(1, Math.min(60, parseInt(container.querySelector("#exDur").value, 10) || 5));
      const wpm = Math.max(10, Math.min(150, parseInt(container.querySelector("#exWpm").value, 10) || 35));
      const acc = Math.max(70, Math.min(100, parseInt(container.querySelector("#exAcc").value, 10) || 95));
      const allowBs = container.querySelector("#exBs").value === "yes";
      const name = (container.querySelector("#exName").value || "Custom Exam").trim();
      const lang = KP.Languages ? KP.Languages.getActive() : { code: "en" };
      const generated =
        (KP.Languages && lang.code !== "en" && KP.Languages.generateText(100)) ||
        KP.Engine.generateWordsText({ count: 100, difficulty: "medium", punctuation: true });
      if (callbacks.onStart) {
        callbacks.onStart({
          id: `custom_${Date.now()}`,
          name,
          category: "Custom",
          region: lang.name || "Custom",
          lang: lang.code || "en",
          durationMin: dur,
          targetWpm: wpm,
          targetKdph: wpm * 250,
          minAcc: acc,
          allowBackspace: allowBs,
          passage: generated
        });
      }
    });
  }

  return {
    PRESETS,
    loadHistory,
    recordAttempt,
    renderView
  };
})();
