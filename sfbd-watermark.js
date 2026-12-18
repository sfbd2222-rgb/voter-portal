(() => {
  if (document.querySelector(".sfbd-wm") || document.querySelector(".sfbd-wm-restore")) return;

  const HIDE_KEY = "sfbd_wm_hidden_v1";
  const POS_KEY = "sfbd_wm_bottom_v1";
  const MIN_BOTTOM = 12;
  const STEP = 70;

  // 1. CSS Inject
  const style = document.createElement("style");
  style.textContent = `
    .sfbd-wm {
      position: fixed;
      right: 12px;
      bottom: 12px;
      z-index: 999999;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 6px 4px 4px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(2, 6, 23, 0.94));
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
      transition: bottom 0.2s ease, transform 0.2s ease, opacity 0.2s ease;
      touch-action: none;
      user-select: none;
    }
    .sfbd-wm.is-dragging { transition: none; cursor: grabbing; }
    .sfbd-wm.is-hidden { display: none; }

    .sfbd-wm-avatar-wrap { position: relative; width: 30px; height: 30px; flex-shrink: 0; cursor: grab; }
    .sfbd-wm-avatar {
      width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
      border: 1.5px solid #22c55e; display: block; background: #1e293b; pointer-events: none;
    }
    .sfbd-wm-status {
      position: absolute; right: 0; bottom: 0; width: 8px; height: 8px;
      border-radius: 50%; background: #22c55e; border: 1.5px solid #0f172a;
    }
    .sfbd-wm-info { display: flex; flex-direction: column; line-height: 1.1; padding-right: 2px; cursor: grab; }
    .sfbd-wm-title { font-size: 10.5px; font-weight: 700; color: #fff; }
    .sfbd-wm-sub { font-size: 9px; color: #94a3b8; margin-top: 1px; }
    .sfbd-wm-actions { display: inline-flex; align-items: center; gap: 3px; }

    .sfbd-wm-wa {
      display: inline-flex; align-items: center; gap: 4px; padding: 5px 9px;
      border-radius: 999px; background: linear-gradient(135deg, #22c55e, #16a34a);
      color: #052e16; font-size: 10px; font-weight: 700; text-decoration: none;
    }
    .sfbd-wm-cp, .sfbd-wm-move, .sfbd-wm-hide {
      display: inline-flex; align-items: center; justify-content: center; gap: 3px;
      padding: 5px 7px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.12);
      cursor: pointer; background: rgba(255, 255, 255, 0.08); color: #e2e8f0;
      font-size: 9.5px; font-weight: 600; font-family: inherit; line-height: 1;
    }
    .sfbd-wm-cp:hover, .sfbd-wm-move:hover, .sfbd-wm-hide:hover { background: rgba(255, 255, 255, 0.18); }
    .sfbd-wm-cp.copied {
      background: rgba(34, 197, 94, 0.2); border-color: rgba(34, 197, 94, 0.45); color: #4ade80;
    }

    /* Mini Restore Pill when Hidden */
    .sfbd-wm-restore {
      position: fixed;
      right: 10px;
      bottom: 10px;
      z-index: 999999;
      display: none;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(15, 23, 42, 0.78);
      backdrop-filter: blur(8px);
      color: #cbd5e1;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 9.5px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
      opacity: 0.75;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .sfbd-wm-restore:hover { opacity: 1; transform: translateY(-1px); color: #fff; }
    .sfbd-wm-restore.is-visible { display: inline-flex; }
    .sfbd-wm-restore-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; }

    @media (max-width: 480px) {
      .sfbd-wm { right: 10px; gap: 4px; padding: 3px 5px 3px 3px; }
      .sfbd-wm-avatar-wrap { width: 26px; height: 26px; }
      .sfbd-wm-status { width: 7px; height: 7px; }
      .sfbd-wm-title { font-size: 10px; }
      .sfbd-wm-sub, .sfbd-cp-text { display: none; }
      .sfbd-wm-wa { padding: 4px 7px; font-size: 9.5px; }
      .sfbd-wm-cp, .sfbd-wm-move, .sfbd-wm-hide { padding: 4px 5px; font-size: 9px; }
    }

    @media print {
      .sfbd-wm, .sfbd-wm-restore { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  // 2. HTML Inject
  const wrap = document.createElement("div");
  wrap.className = "sfbd-wm";
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Support watermark");
  wrap.innerHTML = `
    <div class="sfbd-wm-avatar-wrap" title="Drag up/down">
      <img class="sfbd-wm-avatar" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" alt="SFBD Profile" />
      <span class="sfbd-wm-status" title="Online"></span>
    </div>
    <div class="sfbd-wm-info" title="Drag up/down">
      <div class="sfbd-wm-title">SFBD</div>
      <div class="sfbd-wm-sub">Help</div>
    </div>
    <div class="sfbd-wm-actions">
      <a class="sfbd-wm-wa" href="https://wa.me/97466002898?text=Hi%2C%20need%20help" target="_blank" rel="noopener noreferrer">Chat</a>
      <button type="button" class="sfbd-wm-cp" data-num="+974 6600 2898" title="Copy Number">
        <span class="sfbd-cp-text">Copy</span>
      </button>
      <button type="button" class="sfbd-wm-move" data-dir="up" title="Move up" aria-label="Move up">▲</button>
      <button type="button" class="sfbd-wm-move" data-dir="down" title="Move down" aria-label="Move down">▼</button>
      <button type="button" class="sfbd-wm-hide" title="Hide watermark" aria-label="Hide watermark">✕</button>
    </div>
  `;

  const restoreBtn = document.createElement("button");
  restoreBtn.type = "button";
  restoreBtn.className = "sfbd-wm-restore";
  restoreBtn.title = "Show watermark";
  restoreBtn.setAttribute("aria-label", "Show watermark");
  restoreBtn.innerHTML = `<span class="sfbd-wm-restore-dot"></span><span>SFBD</span>`;

  const clampBottom = (val) => {
    const h = wrap.offsetHeight || 44;
    const maxBottom = Math.max(MIN_BOTTOM, window.innerHeight - h - 12);
    return Math.min(maxBottom, Math.max(MIN_BOTTOM, val));
  };

  const setBottomPos = (val, save = true) => {
    const clamped = clampBottom(val);
    wrap.style.bottom = `${clamped}px`;
    if (save) {
      try { localStorage.setItem(POS_KEY, String(clamped)); } catch {}
    }
  };

  const applyHiddenState = (hidden) => {
    wrap.classList.toggle("is-hidden", hidden);
    restoreBtn.classList.toggle("is-visible", hidden);
    try { localStorage.setItem(HIDE_KEY, hidden ? "1" : "0"); } catch {}
  };

  const mount = () => {
    if (!document.querySelector(".sfbd-wm")) document.body.appendChild(wrap);
    if (!document.querySelector(".sfbd-wm-restore")) document.body.appendChild(restoreBtn);

    let savedBottom = MIN_BOTTOM;
    let initiallyHidden = false;
    try {
      const p = parseInt(localStorage.getItem(POS_KEY) || "", 10);
      if (!Number.isNaN(p)) savedBottom = p;
      initiallyHidden = localStorage.getItem(HIDE_KEY) === "1";
    } catch {}

    setBottomPos(savedBottom, false);
    applyHiddenState(initiallyHidden);

    const cpBtn = wrap.querySelector(".sfbd-wm-cp");
    const cpTxt = wrap.querySelector(".sfbd-cp-text");
    cpBtn?.addEventListener("click", async () => {
      const num = cpBtn.dataset.num || "";
      try {
        await navigator.clipboard.writeText(num);
      } catch {
        const t = document.createElement("textarea");
        t.value = num;
        document.body.appendChild(t);
        t.select();
        document.execCommand("copy");
        document.body.removeChild(t);
      }
      if (cpTxt) cpTxt.textContent = "Copied!";
      cpBtn.classList.add("copied");
      setTimeout(() => {
        if (cpTxt) cpTxt.textContent = "Copy";
        cpBtn.classList.remove("copied");
      }, 1400);
    });

    wrap.querySelectorAll(".sfbd-wm-move").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = parseInt(wrap.style.bottom || String(MIN_BOTTOM), 10) || MIN_BOTTOM;
        const delta = btn.dataset.dir === "up" ? STEP : -STEP;
        setBottomPos(current + delta, true);
      });
    });

    // Drag up/down on avatar or info area
    let dragging = false;
    let startY = 0;
    let startBottom = MIN_BOTTOM;

    const dragTargets = [wrap.querySelector(".sfbd-wm-avatar-wrap"), wrap.querySelector(".sfbd-wm-info")];
    dragTargets.forEach((el) => {
      el?.addEventListener("pointerdown", (e) => {
        dragging = true;
        startY = e.clientY;
        startBottom = parseInt(wrap.style.bottom || String(MIN_BOTTOM), 10) || MIN_BOTTOM;
        wrap.classList.add("is-dragging");
        el.setPointerCapture?.(e.pointerId);
      });
      el?.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dy = e.clientY - startY;
        setBottomPos(startBottom - dy, false);
      });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        wrap.classList.remove("is-dragging");
        const finalBottom = parseInt(wrap.style.bottom || String(MIN_BOTTOM), 10) || MIN_BOTTOM;
        setBottomPos(finalBottom, true);
      };
      el?.addEventListener("pointerup", endDrag);
      el?.addEventListener("pointercancel", endDrag);
    });

    window.addEventListener("resize", () => {
      const current = parseInt(wrap.style.bottom || String(MIN_BOTTOM), 10) || MIN_BOTTOM;
      setBottomPos(current, false);
    });

    wrap.querySelector(".sfbd-wm-hide")?.addEventListener("click", () => applyHiddenState(true));
    restoreBtn.addEventListener("click", () => applyHiddenState(false));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
