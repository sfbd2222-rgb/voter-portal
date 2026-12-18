(() => {
  if (document.querySelector(".sfbd-wm")) return;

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
      transition: transform 0.2s ease;
    }
    .sfbd-wm:hover { transform: translateY(-1px); }
    .sfbd-wm-avatar-wrap { position: relative; width: 30px; height: 30px; flex-shrink: 0; }
    .sfbd-wm-avatar {
      width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
      border: 1.5px solid #22c55e; display: block; background: #1e293b;
    }
    .sfbd-wm-status {
      position: absolute; right: 0; bottom: 0; width: 8px; height: 8px;
      border-radius: 50%; background: #22c55e; border: 1.5px solid #0f172a;
    }
    .sfbd-wm-info { display: flex; flex-direction: column; line-height: 1.1; padding-right: 2px; }
    .sfbd-wm-title { font-size: 10.5px; font-weight: 700; color: #fff; }
    .sfbd-wm-sub { font-size: 9px; color: #94a3b8; margin-top: 1px; }
    .sfbd-wm-actions { display: inline-flex; align-items: center; gap: 4px; }
    .sfbd-wm-wa {
      display: inline-flex; align-items: center; gap: 4px; padding: 5px 9px;
      border-radius: 999px; background: linear-gradient(135deg, #22c55e, #16a34a);
      color: #052e16; font-size: 10px; font-weight: 700; text-decoration: none;
    }
    .sfbd-wm-cp {
      display: inline-flex; align-items: center; gap: 3px; padding: 5px 8px;
      border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.12);
      cursor: pointer; background: rgba(255, 255, 255, 0.08); color: #e2e8f0;
      font-size: 10px; font-weight: 600; font-family: inherit;
    }
    .sfbd-wm-cp.copied {
      background: rgba(34, 197, 94, 0.2); border-color: rgba(34, 197, 94, 0.45); color: #4ade80;
    }
    @media (max-width: 480px) {
      .sfbd-wm { right: 10px; bottom: 10px; gap: 5px; padding: 3px 5px 3px 3px; }
      .sfbd-wm-avatar-wrap { width: 26px; height: 26px; }
      .sfbd-wm-status { width: 7px; height: 7px; }
      .sfbd-wm-title { font-size: 10px; }
      .sfbd-wm-sub, .sfbd-cp-text { display: none; }
      .sfbd-wm-wa { padding: 4px 7px; font-size: 9.5px; }
      .sfbd-wm-cp { padding: 4px 6px; }
    }
  `;
  document.head.appendChild(style);

  // 2. HTML Inject
  const wrap = document.createElement("div");
  wrap.className = "sfbd-wm";
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Support watermark");
  wrap.innerHTML = `
    <div class="sfbd-wm-avatar-wrap">
      <img class="sfbd-wm-avatar" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" alt="SFBD Profile" />
      <span class="sfbd-wm-status" title="Online"></span>
    </div>
    <div class="sfbd-wm-info">
      <div class="sfbd-wm-title">SFBD</div>
      <div class="sfbd-wm-sub">Help</div>
    </div>
    <div class="sfbd-wm-actions">
      <a class="sfbd-wm-wa" href="https://wa.me/97466002898?text=Hi%2C%20need%20help" target="_blank" rel="noopener noreferrer">Chat</a>
      <button type="button" class="sfbd-wm-cp" data-num="+974 6600 2898" title="Copy Number">
        <span class="sfbd-cp-text">Copy</span>
      </button>
    </div>
  `;

  const mount = () => {
    if (!document.querySelector(".sfbd-wm")) document.body.appendChild(wrap);
    const btn = wrap.querySelector(".sfbd-wm-cp");
    const txt = wrap.querySelector(".sfbd-cp-text");
    btn?.addEventListener("click", async () => {
      const num = btn.dataset.num || "";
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
      if (txt) txt.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        if (txt) txt.textContent = "Copy";
        btn.classList.remove("copied");
      }, 1400);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
