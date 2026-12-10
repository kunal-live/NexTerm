// ==========================================================================
// NexTerm — In-App Auto-Update Subsystem
// Checks GitHub releases for updates, downloads the new payload,
// and initiates a hot-swap and automatic restart.
// ==========================================================================

import { showModal, hideModal } from "./modal.js";
import { showToast, escapeHtml } from "./notifications.js";

let isChecking = false;
let updateModalOpen = false;

/**
 * Opens an external URL in the user's system browser via Wails runtime.
 * Falls back to window.open and clipboard copy if running outside Wails.
 */
function openExternalUrl(url) {
  if (!url || !/^https?:\/\//i.test(url)) return false;
  const rt = window.runtime || (window.wails && window.wails.runtime) || null;
  if (rt && typeof rt.BrowserOpenURL === "function") {
    try {
      rt.BrowserOpenURL(url);
      return true;
    } catch (_) {}
  }
  try {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) return true;
  } catch (_) {}
  try {
    navigator.clipboard?.writeText(url);
    showToast("Opened/copied GitHub URL: " + url, "info");
    return true;
  } catch (_) {}
  showToast(url, "info");
  return false;
}

/**
 * Formats Markdown release notes safely into clean, readable HTML.
 * Strips repetitive CI download tables so changelog items appear immediately.
 */
function formatReleaseNotes(rawNotes) {
  const source = (rawNotes || "").trim();
  if (!source) {
    return "<div>Bug fixes, security patches, and performance optimizations.</div>";
  }

  const lines = source.split(/\r?\n/);
  const filtered = [];
  let inDownloadSection = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^###?\s*.*Official Downloads for All Operating Systems/i.test(trimmed)) {
      inDownloadSection = true;
      continue;
    }
    if (inDownloadSection) {
      if (trimmed === "---" || /^#{1,3}\s+What'?s Changed/i.test(trimmed) || /^\*\*Full Changelog\*\*/i.test(trimmed)) {
        inDownloadSection = false;
        if (trimmed === "---") continue;
      } else {
        continue;
      }
    }
    if (/^#\s+NexTerm Desktop SSH/i.test(trimmed)) continue;
    filtered.push(line);
  }

  const effective = filtered.join("\n").trim() ? filtered : lines;
  const formatInline = (text) => {
    let safe = escapeHtml(text);
    // Markdown links [label](https://...)
    safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => {
      return `<button type="button" class="update-ext-link" data-external-url="${url}" style="background:none;border:none;padding:0;color:#38bdf8;text-decoration:underline;cursor:pointer;font:inherit;">${label}</button>`;
    });
    // Bare URLs not already inside an attribute
    safe = safe.replace(/(^|[\s(>])(https?:\/\/[^\s<)]+)/g, (_, prefix, url) => {
      return `${prefix}<button type="button" class="update-ext-link" data-external-url="${url}" style="background:none;border:none;padding:0;color:#38bdf8;text-decoration:underline;cursor:pointer;font:inherit;">${url}</button>`;
    });
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#f1f5f9;">$1</strong>');
    safe = safe.replace(/`([^`]+)`/g, '<code style="background:rgba(56,189,248,0.12);color:#7dd3fc;padding:1px 5px;border-radius:4px;font-family:var(--font-mono, monospace);">$1</code>');
    return safe;
  };

  const out = [];
  for (const line of effective) {
    const t = line.trim();
    if (!t) {
      out.push('<div style="height:6px;"></div>');
      continue;
    }
    if (/^---+$/.test(t)) {
      out.push('<hr style="border:none;border-top:1px solid #1e293b;margin:8px 0;"/>');
      continue;
    }
    const headingMatch = t.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      out.push(`<div style="font-weight:700;color:#f1f5f9;font-size:12.5px;margin:6px 0 4px;">${formatInline(headingMatch[2])}</div>`);
      continue;
    }
    if (/^[-*•]\s+/.test(t)) {
      const item = t.replace(/^[-*•]\s+/, "");
      out.push(`<div style="display:flex;gap:8px;margin:3px 0;"><span style="color:#38bdf8;">•</span><span>${formatInline(item)}</span></div>`);
      continue;
    }
    if (t.startsWith(">")) {
      out.push(`<div style="border-left:2px solid #38bdf8;padding-left:8px;color:#94a3b8;margin:4px 0;">${formatInline(t.slice(1).trim())}</div>`);
      continue;
    }
    out.push(`<div style="margin:2px 0;">${formatInline(t)}</div>`);
  }

  return out.join("") || "<div>Bug fixes, security patches, and performance optimizations.</div>";
}

/**
 * Checks for updates against GitHub Releases.
 * @param {boolean} interactive - True if triggered by user click, false if background startup check.
 */
export async function checkForUpdates(interactive = false) {
  if (isChecking) return;
  if (!window.go || !window.go.main || !window.go.main.App || !window.go.main.App.CheckForUpdates) {
    if (interactive) showToast("Update service requires running the compiled desktop app", "info");
    return;
  }

  isChecking = true;
  if (interactive) showToast("Checking for updates...", "info");

  try {
    const info = await window.go.main.App.CheckForUpdates();
    if (info && info.hasUpdate) {
      showUpdateDialog(info);
    } else {
      if (interactive) {
        const curVer = info ? info.currentVersion : "";
        showToast(`NexTerm is up to date${curVer ? ` (v${curVer})` : ""}`, "success");
      }
    }
  } catch (err) {
    console.warn("[AutoUpdater] Check failed:", err);
    if (interactive) {
      showToast("Could not check for updates: " + (err.message || err), "warning");
    }
  } finally {
    isChecking = false;
  }
}

/**
 * Displays the modal for an available update.
 * @param {object} info - Update details from Go backend.
 */
export function showUpdateDialog(info) {
  if (updateModalOpen) return;
  updateModalOpen = true;

  const notesHtml = formatReleaseNotes(info.releaseNotes);
  const manualUrl = info.downloadURL || info.htmlURL || "https://github.com/kunal-live/NexTerm/releases/latest";
  const hasAutoAsset = Boolean(info.downloadURL);

  const sizeText = info.assetSize > 0
    ? ` (${(info.assetSize / (1024 * 1024)).toFixed(1)} MB)`
    : "";

  const assetLabel = info.assetName ? escapeHtml(info.assetName) : "release package";

  const modalHtml = `
    <div class="modal-header update-modal-header" style="background: rgba(15, 23, 42, 0.9); padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.08);">
      <div class="modal-title" style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:20px;">⚡</span>
        <div>
          <div style="font-size:15px; font-weight:700; color:#38bdf8; letter-spacing:0.2px;">NexTerm Update Available</div>
          <div style="font-size:12px; color:#94a3b8;">A new version is ready to install</div>
        </div>
      </div>
      <button class="modal-close-btn" id="updateCloseBtn" type="button" aria-label="Close update dialog" style="color:#94a3b8; font-size:20px; background:none; border:none; cursor:pointer;">&times;</button>
    </div>
    <div class="modal-body" style="padding: 20px;">
      <div style="display:flex; align-items:center; justify-content:space-between; background: rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:12px 18px; margin-bottom:16px;">
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:#94a3b8; font-weight:600; letter-spacing:0.5px;">Current Version</span>
          <div style="font-size:13.5px; font-weight:600; color:#cbd5e1; margin-top:2px;">v${escapeHtml(info.currentVersion)}</div>
        </div>
        <div style="color:#38bdf8; font-size:18px;">➔</div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:#38bdf8; font-weight:600; letter-spacing:0.5px;">Latest Version</span>
          <div style="font-size:14px; font-weight:700; color:#38bdf8; margin-top:2px;">${escapeHtml(info.latestVersion)}</div>
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <div style="font-size:12.5px; font-weight:600; color:#f1f5f9; margin-bottom:6px;">Release Notes &amp; Fixes:</div>
        <div id="updateNotesContainer" style="background:#090d16; border:1px solid #1e293b; border-radius:6px; padding:12px; max-height:160px; overflow-y:auto; font-size:12px; color:#cbd5e1; line-height:1.55;">
          ${notesHtml}
        </div>
      </div>

      <div id="updateProgressArea" class="${hasAutoAsset ? "hidden" : ""}" style="margin-top:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; font-size:12px; color:#38bdf8; margin-bottom:6px;">
          <span id="updateProgressText">${hasAutoAsset ? "Preparing update..." : "No automatic package matched for this platform."}</span>
          <span id="updateProgressPct" style="flex-shrink:0; font-weight:600; color:#94a3b8;">${hasAutoAsset ? "In progress" : "Manual"}</span>
        </div>
        <div style="height:6px; width:100%; background:#1e293b; border-radius:4px; overflow:hidden;">
          <div id="updateProgressBar" style="height:100%; width:100%; background:#0369a1; border-radius:4px;"></div>
        </div>
        <div id="updateErrorBox" class="${hasAutoAsset ? "hidden" : ""}" style="margin-top:10px; padding:10px 12px; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.35); border-radius:6px; font-size:12px; color:#fecaca; line-height:1.45;">
          <div id="updateErrorMsg">${hasAutoAsset ? "" : "Download the release package directly from GitHub to upgrade."}</div>
          <div style="margin-top:8px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" id="updateErrorDownloadBtn" style="background:#0369a1; border:none; color:#ffffff; border-radius:5px; padding:5px 12px; font-size:12px; font-weight:600; cursor:pointer;">
              ⬇ Download ${assetLabel} from GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-footer" style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:14px 20px; border-top:1px solid rgba(255,255,255,0.06); background: rgba(0,0,0,0.2); flex-wrap:wrap;">
      <div style="display:flex; align-items:center; gap:12px;">
        ${info.htmlURL ? `<button type="button" id="updateViewGithubBtn" style="background:none; border:none; padding:0; font-size:12px; color:#94a3b8; cursor:pointer; text-decoration:underline;">View on GitHub ↗</button>` : ""}
        <button type="button" id="updateManualDownloadBtn" style="background:none; border:none; padding:0; font-size:12px; color:#38bdf8; cursor:pointer; text-decoration:underline;">Download Manually ⬇</button>
      </div>
      <div style="display:flex; gap:10px;">
        <button type="button" class="btn" id="updateLaterBtn" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); color:#e2e8f0; border-radius:6px; padding:7px 14px; font-size:12px; cursor:pointer;">Remind Later</button>
        ${hasAutoAsset
          ? `<button type="button" class="btn btn-primary" id="updateNowBtn" style="background:#0369a1; border:none; color:#ffffff; border-radius:6px; padding:7px 16px; font-weight:600; font-size:12px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
              <span>⚡ Update &amp; Restart${escapeHtml(sizeText)}</span>
            </button>`
          : `<button type="button" class="btn btn-primary" id="updateDownloadPrimaryBtn" style="background:#0369a1; border:none; color:#ffffff; border-radius:6px; padding:7px 16px; font-weight:600; font-size:12px; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
              <span>⬇ Download from GitHub</span>
            </button>`
        }
      </div>
    </div>
  `;

  const box = showModal(modalHtml, "update-modal");
  if (!box) {
    updateModalOpen = false;
    return;
  }

  const cleanup = () => {
    updateModalOpen = false;
    hideModal();
  };

  box.querySelector("#updateCloseBtn")?.addEventListener("click", cleanup);
  box.querySelector("#updateLaterBtn")?.addEventListener("click", cleanup);
  box.querySelector("#updateViewGithubBtn")?.addEventListener("click", () => openExternalUrl(info.htmlURL));
  box.querySelector("#updateManualDownloadBtn")?.addEventListener("click", () => openExternalUrl(manualUrl));
  box.querySelector("#updateDownloadPrimaryBtn")?.addEventListener("click", () => openExternalUrl(manualUrl));
  box.querySelector("#updateErrorDownloadBtn")?.addEventListener("click", () => openExternalUrl(manualUrl));

  box.querySelectorAll(".update-ext-link[data-external-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetUrl = btn.getAttribute("data-external-url");
      if (targetUrl) openExternalUrl(targetUrl);
    });
  });

  box.querySelector("#updateNowBtn")?.addEventListener("click", async () => {
    const nowBtn = box.querySelector("#updateNowBtn");
    const laterBtn = box.querySelector("#updateLaterBtn");
    const progressArea = box.querySelector("#updateProgressArea");
    const progressText = box.querySelector("#updateProgressText");
    const progressPct = box.querySelector("#updateProgressPct");
    const progressBar = box.querySelector("#updateProgressBar");
    const errorBox = box.querySelector("#updateErrorBox");
    const errorMsg = box.querySelector("#updateErrorMsg");

    if (nowBtn) nowBtn.disabled = true;
    if (laterBtn) laterBtn.disabled = true;
    if (progressArea) progressArea.classList.remove("hidden");
    if (errorBox) errorBox.classList.add("hidden");
    if (progressBar) progressBar.style.background = "#0369a1";
    if (progressText) {
      progressText.style.color = "#38bdf8";
      progressText.textContent = "Downloading & verifying update package...";
    }
    if (progressPct) {
      progressPct.style.color = "#94a3b8";
      progressPct.textContent = "Downloading";
    }

    try {
      showToast("Downloading update... Please wait.", "info");
      await window.go.main.App.ApplyUpdate(info.downloadURL);
      if (progressText) {
        progressText.style.color = "#34d399";
        progressText.textContent = "✓ Update applied! Restarting NexTerm...";
      }
      if (progressPct) {
        progressPct.style.color = "#34d399";
        progressPct.textContent = "Ready";
      }
      if (progressBar) progressBar.style.background = "#10b981";
      showToast("NexTerm is restarting with the updated version...", "success");
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err || "Unknown error");
      if (progressText) {
        progressText.style.color = "#f87171";
        progressText.textContent = "Automatic update failed";
      }
      if (progressPct) {
        progressPct.style.color = "#f87171";
        progressPct.textContent = "Failed";
      }
      if (progressBar) progressBar.style.background = "#ef4444";
      if (errorMsg) errorMsg.textContent = msg;
      if (errorBox) errorBox.classList.remove("hidden");
      showToast("Update failed: " + msg, "error");
      if (nowBtn) nowBtn.disabled = false;
      if (laterBtn) laterBtn.disabled = false;
    }
  });
}

/**
 * Initializes continuous background update checking.
 * Checks on startup, periodically every 15 minutes, and whenever the app window is focused.
 */
export function initAutoUpdater() {
  // Silent check 4.5 seconds after launch
  setTimeout(() => {
    checkForUpdates(false);
  }, 4500);

  // Continuous background sync: check every 15 minutes across all running devices
  const SYNC_INTERVAL_MS = 15 * 60 * 1000;
  setInterval(() => {
    checkForUpdates(false);
  }, SYNC_INTERVAL_MS);

  // Fast wakeup: check when window regains focus or becomes visible (throttled to at most once per 5 minutes)
  let lastCheckTime = Date.now();
  const FOCUS_THROTTLE_MS = 5 * 60 * 1000;

  const onWindowFocusOrVisible = () => {
    if (document.visibilityState === "visible") {
      const now = Date.now();
      if (now - lastCheckTime > FOCUS_THROTTLE_MS) {
        lastCheckTime = now;
        checkForUpdates(false);
      }
    }
  };

  window.addEventListener("focus", onWindowFocusOrVisible);
  document.addEventListener("visibilitychange", onWindowFocusOrVisible);
}
