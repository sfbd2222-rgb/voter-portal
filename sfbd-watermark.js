(() => {
  if (document.querySelector(".sfbd-wm") || document.querySelector(".sfbd-wm-restore")) return;

  const CONFIG = {
    brand: "SFBD",
    subtitle: "Help & Support",
    initials: "SF",
    avatarUrl: "https://i.ibb.co/RT4gYTGF/SAVE-20251228-232728-1.png",
    phoneRaw: "+97466002898",
    phoneDisplay: "+974 6600 2898",
    waText: "Hi, need help",
    hideKey: "sfbd_wm_hidden_v2",
    posKey: "sfbd_wm_bottom_v2",
    minBottom: 14,
    step: 72
  };

  const waHref = `https://wa.me/${CONFIG.phoneRaw.replace(/\D/g, "")}?text=${encodeURIComponent(CONFIG.waText)}`;

  const style = document.createElement("style");
  style.textContent = `
    .sfbd-wm, .sfbd-wm-restore, .sfbd-wm-popover {
      font-family: "Hind Siliguri", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      box-sizing: border-box;
    }

    .sfbd-wm {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 999999;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 7px 4px 5px;
      border-radius: 999px;
      background: linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.96));
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(148, 163, 184, 0.22);
      box-shadow: 0 12px 30px rgba(2, 6, 23, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      color: #f8fafc;
      transition: bottom 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, border-color 0.2s ease;
      touch-action: none;
      user-select: none;
    }
    .sfbd-wm:hover {
      border-color: rgba(34, 197, 94, 0.45);
      box-shadow: 0 16px 34px rgba(2, 6, 23, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.16);
    }
    .sfbd-wm.is-dragging {
      transition: none;
      cursor: grabbing;
      border-color: rgba(74, 222, 128, 0.7);
    }
    .sfbd-wm.is-hidden { display: none; }

    .sfbd-wm :focus-visible,
    .sfbd-wm-restore :focus-visible,
    .sfbd-wm-popover :focus-visible {
      outline: 2px solid #4ade80;
      outline-offset: 2px;
    }

    .sfbd-wm-trigger {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: transparent;
      border: 0;
      padding: 0 2px 0 0;
      color: inherit;
      cursor: grab;
      text-align: left;
    }
    .sfbd-wm.is-dragging .sfbd-wm-trigger { cursor: grabbing; }

    .sfbd-wm-avatar-wrap {
      position: relative;
      width: 30px;
      height: 30px;
      flex-shrink: 0;
      border-radius: 999px;
      background: linear-gradient(135deg, #16a34a, #0f172a);
      display: grid;
      place-items: center;
      border: 1.5px solid rgba(74, 222, 128, 0.85);
      overflow: visible;
    }
    .sfbd-wm-avatar {
      width: 100%;
      height: 100%;
      border-radius: 999px;
      object-fit: cover;
      display: block;
      pointer-events: none;
    }
    .sfbd-wm-fallback {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.4px;
      color: #dcfce7;
      line-height: 1;
    }
    .sfbd-wm-status {
      position: absolute;
      right: -1px;
      bottom: -1px;
      width: 9px;
      height: 9px;
      border-radius: 999px;
      background: #22c55e;
      border: 2px solid #0f172a;
    }
    .sfbd-wm-status::after {
      content: "";
      position: absolute;
      inset: -2px;
      border-radius: 999px;
      border: 1.5px solid rgba(34, 197, 94, 0.65);
      animation: sfbdPulse 2.2s infinite;
    }
    @keyframes sfbdPulse {
      0% { transform: scale(0.85); opacity: 0.9; }
      100% { transform: scale(1.75); opacity: 0; }
    }

    .sfbd-wm-info { display: flex; flex-direction: column; line-height: 1.12; }
    .sfbd-wm-title { font-size: 11px; font-weight: 700; color: #ffffff; letter-spacing: 0.2px; }
    .sfbd-wm-sub { font-size: 9px; color: #94a3b8; margin-top: 1px; }

    .sfbd-wm-actions { display: inline-flex; align-items: center; gap: 3px; }

    .sfbd-wm-wa {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 9px;
      border-radius: 999px;
      background: linear-gradient(135deg, #22c55e, #15803d);
      color: #f0fdf4;
      font-size: 10px;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 2px 8px rgba(22, 163, 74, 0.35);
      transition: filter 0.15s ease;
    }
    .sfbd-wm-wa:hover { filter: brightness(1.08); }

    .sfbd-wm-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      min-width: 24px;
      height: 24px;
      padding: 0 6px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.18);
      cursor: pointer;
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      font-size: 9.5px;
      font-weight: 600;
      transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }
    .sfbd-wm-btn:hover {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
    }
    .sfbd-wm-btn.is-copied {
      background: rgba(34, 197, 94, 0.2);
      border-color: rgba(74, 222, 128, 0.55);
      color: #86efac;
    }

    /* Sleek Quick Popover */
    .sfbd-wm-popover {
      position: fixed;
      right: 14px;
      z-index: 999998;
      width: 224px;
      padding: 12px;
      border-radius: 16px;
      background: rgba(15, 23, 42, 0.96);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(148, 163, 184, 0.24);
      box-shadow: 0 18px 40px rgba(2, 6, 23, 0.55);
      color: #f8fafc;
      display: none;
      flex-direction: column;
      gap: 8px;
    }
    .sfbd-wm-popover.is-open { display: flex; }
    .sfbd-wm-pop-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .sfbd-wm-pop-name { font-size: 12px; font-weight: 700; color: #fff; }
    .sfbd-wm-pop-num { font-size: 11px; color: #94a3b8; font-variant-numeric: tabular-nums; }
    .sfbd-wm-pop-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .sfbd-wm-pop-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 6px 8px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      text-decoration: none;
      border: 1px solid rgba(148, 163, 184, 0.2);
      background: rgba(255, 255, 255, 0.07);
      color: #f1f5f9;
      cursor: pointer;
    }
    .sfbd-wm-pop-link.primary {
      background: #16a34a;
      border-color: transparent;
      color: #fff;
    }
    .sfbd-wm-pop-reset {
      grid-column: span 2;
      background: transparent;
      color: #94a3b8;
      font-size: 10px;
      font-weight: 600;
    }

    /* Restore Pill */
    .sfbd-wm-restore {
      position: fixed;
      right: 12px;
      bottom: 12px;
      z-index: 999999;
      display: none;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.28);
      background: rgba(15, 23, 42, 0.86);
      backdrop-filter: blur(10px);
      color: #e2e8f0;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(2, 6, 23, 0.35);
    }
    .sfbd-wm-restore.is-visible { display: inline-flex; }
    .sfbd-wm-restore-dot { width: 6px; height: 6px; border-radius: 999px; background: #22c55e; }

    @media (max-width: 480px) {
      .sfbd-wm { right: 10px; gap: 4px; padding: 3px 5px 3px 4px; }
      .sfbd-wm-avatar-wrap { width: 26px; height: 26px; }
      .sfbd-wm-status { width: 7px; height: 7px; border-width: 1.5px; }
      .sfbd-wm-title { font-size: 10px; }
      .sfbd-wm-sub, .sfbd-cp-label, .sfbd-wa-label { display: none; }
      .sfbd-wm-wa { padding: 0 7px; height: 23px; }
      .sfbd-wm-btn { min-width: 22px; height: 22px; padding: 0 4px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .sfbd-wm, .sfbd-wm-status::after { transition: none; animation: none; }
    }

    @media print {
      .sfbd-wm, .sfbd-wm-restore, .sfbd-wm-popover { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  const icWhatsApp = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 7 2.9s2.9 4.4 2.9 7c0 5.4-4.4 9.8-9.9 9.8zm5.4-7.3c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5 .8.3 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>`;
  const icCopy = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const icCheck = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const icUp = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`;
  const icDown = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
  const icClose = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

  const wrap = document.createElement("div");
  wrap.className = "sfbd-wm";
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", `${CONFIG.brand} support watermark`);
  wrap.innerHTML = `
    <button type="button" class="sfbd-wm-trigger" title="Drag up/down or click for options" aria-expanded="false">
      <span class="sfbd-wm-avatar-wrap">
        <img class="sfbd-wm-avatar" src="${CONFIG.avatarUrl}" alt="${CONFIG.brand}" />
        <span class="sfbd-wm-fallback" style="display:none;">${CONFIG.initials}</span>
        <span class="sfbd-wm-status" aria-hidden="true"></span>
      </span>
      <span class="sfbd-wm-info">
        <span class="sfbd-wm-title">${CONFIG.brand}</span>
        <span class="sfbd-wm-sub">${CONFIG.subtitle}</span>
      </span>
    </button>
    <div class="sfbd-wm-actions">
      <a class="sfbd-wm-wa" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        ${icWhatsApp}<span class="sfbd-wa-label">Chat</span>
      </a>
      <button type="button" class="sfbd-wm-btn sfbd-wm-cp" data-num="${CONFIG.phoneDisplay}" title="Copy number" aria-label="Copy WhatsApp number">
        <span class="sfbd-cp-icon">${icCopy}</span><span class="sfbd-cp-label">Copy</span>
      </button>
      <button type="button" class="sfbd-wm-btn sfbd-wm-move" data-dir="up" title="Move up" aria-label="Move up">${icUp}</button>
      <button type="button" class="sfbd-wm-btn sfbd-wm-move" data-dir="down" title="Move down" aria-label="Move down">${icDown}</button>
      <button type="button" class="sfbd-wm-btn sfbd-wm-hide" title="Hide watermark" aria-label="Hide watermark">${icClose}</button>
    </div>
  `;

  const popover = document.createElement("div");
  popover.className = "sfbd-wm-popover";
  popover.setAttribute("role", "dialog");
  popover.setAttribute("aria-label", "Quick contact");
  popover.innerHTML = `
    <div class="sfbd-wm-pop-head">
      <div>
        <div class="sfbd-wm-pop-name">${CONFIG.brand} Help Desk</div>
        <div class="sfbd-wm-pop-num">${CONFIG.phoneDisplay}</div>
      </div>
      <button type="button" class="sfbd-wm-btn sfbd-wm-pop-close" aria-label="Close menu">${icClose}</button>
    </div>
    <div class="sfbd-wm-pop-grid">
      <a class="sfbd-wm-pop-link primary" href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a class="sfbd-wm-pop-link" href="tel:${CONFIG.phoneRaw}">Call</a>
      <button type="button" class="sfbd-wm-pop-link sfbd-wm-pop-reset">Reset Position</button>
    </div>
  `;

  const restoreBtn = document.createElement("button");
  restoreBtn.type = "button";
  restoreBtn.className = "sfbd-wm-restore";
  restoreBtn.title = "Show watermark";
  restoreBtn.setAttribute("aria-label", "Show watermark");
  restoreBtn.innerHTML = `<span class="sfbd-wm-restore-dot"></span><span>${CONFIG.brand}</span>`;

  const clampBottom = (val) => {
    const h = wrap.offsetHeight || 44;
    const maxBottom = Math.max(CONFIG.minBottom, window.innerHeight - h - 14);
    return Math.min(maxBottom, Math.max(CONFIG.minBottom, val));
  };

  const positionPopover = () => {
    const rect = wrap.getBoundingClientRect();
    popover.style.bottom = `${Math.round(window.innerHeight - rect.top + 8)}px`;
  };

  const setPopoverOpen = (open) => {
    popover.classList.toggle("is-open", open);
    const trig = wrap.querySelector(".sfbd-wm-trigger");
    trig?.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) positionPopover();
  };

  const setBottomPos = (val, save = true) => {
    const clamped = clampBottom(val);
    wrap.style.bottom = `${clamped}px`;
    if (save) {
      try { localStorage.setItem(CONFIG.posKey, String(clamped)); } catch {}
    }
    if (popover.classList.contains("is-open")) positionPopover();
  };

  const applyHiddenState = (hidden) => {
    wrap.classList.toggle("is-hidden", hidden);
    restoreBtn.classList.toggle("is-visible", hidden);
    if (hidden) setPopoverOpen(false);
    try { localStorage.setItem(CONFIG.hideKey, hidden ? "1" : "0"); } catch {}
  };

  const mount = () => {
    if (!document.querySelector(".sfbd-wm")) document.body.appendChild(wrap);
    if (!document.querySelector(".sfbd-wm-popover")) document.body.appendChild(popover);
    if (!document.querySelector(".sfbd-wm-restore")) document.body.appendChild(restoreBtn);

    const img = wrap.querySelector(".sfbd-wm-avatar");
    const fb = wrap.querySelector(".sfbd-wm-fallback");
    img?.addEventListener("error", () => {
      img.style.display = "none";
      if (fb) fb.style.display = "inline";
    });

    let savedBottom = CONFIG.minBottom;
    let initiallyHidden = false;
    try {
      const p = parseInt(localStorage.getItem(CONFIG.posKey) || "", 10);
      if (!Number.isNaN(p)) savedBottom = p;
      initiallyHidden = localStorage.getItem(CONFIG.hideKey) === "1";
    } catch {}

    setBottomPos(savedBottom, false);
    applyHiddenState(initiallyHidden);

    const cpBtn = wrap.querySelector(".sfbd-wm-cp");
    const cpIcon = wrap.querySelector(".sfbd-cp-icon");
    const cpLabel = wrap.querySelector(".sfbd-cp-label");
    cpBtn?.addEventListener("click", async () => {
      const num = cpBtn.dataset.num || CONFIG.phoneDisplay;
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
      if (cpIcon) cpIcon.innerHTML = icCheck;
      if (cpLabel) cpLabel.textContent = "Copied";
      cpBtn.classList.add("is-copied");
      setTimeout(() => {
        if (cpIcon) cpIcon.innerHTML = icCopy;
        if (cpLabel) cpLabel.textContent = "Copy";
        cpBtn.classList.remove("is-copied");
      }, 1500);
    });

    wrap.querySelectorAll(".sfbd-wm-move").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = parseInt(wrap.style.bottom || String(CONFIG.minBottom), 10) || CONFIG.minBottom;
        setBottomPos(cur + (btn.dataset.dir === "up" ? CONFIG.step : -CONFIG.step), true);
      });
    });

    // Drag vs click on trigger
    const trigger = wrap.querySelector(".sfbd-wm-trigger");
    let pointerDown = false;
    let movedDistance = 0;
    let startY = 0;
    let startBottom = CONFIG.minBottom;

    trigger?.addEventListener("pointerdown", (e) => {
      pointerDown = true;
      movedDistance = 0;
      startY = e.clientY;
      startBottom = parseInt(wrap.style.bottom || String(CONFIG.minBottom), 10) || CONFIG.minBottom;
      trigger.setPointerCapture?.(e.pointerId);
    });

    trigger?.addEventListener("pointermove", (e) => {
      if (!pointerDown) return;
      const dy = e.clientY - startY;
      movedDistance = Math.max(movedDistance, Math.abs(dy));
      if (movedDistance > 6) {
        wrap.classList.add("is-dragging");
        setPopoverOpen(false);
        setBottomPos(startBottom - dy, false);
      }
    });

    const finishPointer = () => {
      if (!pointerDown) return;
      pointerDown = false;
      const wasDrag = movedDistance > 6;
      wrap.classList.remove("is-dragging");
      if (wasDrag) {
        const finalBottom = parseInt(wrap.style.bottom || String(CONFIG.minBottom), 10) || CONFIG.minBottom;
        setBottomPos(finalBottom, true);
      } else {
        setPopoverOpen(!popover.classList.contains("is-open"));
      }
    };

    trigger?.addEventListener("pointerup", finishPointer);
    trigger?.addEventListener("pointercancel", finishPointer);

    popover.querySelector(".sfbd-wm-pop-close")?.addEventListener("click", () => setPopoverOpen(false));
    popover.querySelector(".sfbd-wm-pop-reset")?.addEventListener("click", () => {
      setBottomPos(CONFIG.minBottom, true);
      setPopoverOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target) && !popover.contains(e.target)) setPopoverOpen(false);
    });

    window.addEventListener("resize", () => {
      const cur = parseInt(wrap.style.bottom || String(CONFIG.minBottom), 10) || CONFIG.minBottom;
      setBottomPos(cur, false);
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
