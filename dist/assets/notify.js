/* ══════════════════════════════════════════════════════════════
   NOVA Notify — FiveM Notification System (Vanilla JS)
   ══════════════════════════════════════════════════════════════ */

var nextId = 1;
var container = null;

// ── ACCENT COLORS PER TYPE ──
var ACCENTS = {
  info:       "#3b82f6",
  warning:    "#eab308",
  success:    "#22c55e",
  error:      "#ef4444",
  police:     "#6366f1",
  phone:      "#a855f7",
  money:      "#10b981",
  mechanic:   "#f97316",
  medical:    "#f43f5e",
  radio:      "#06b6d4",
  location:   "#8b5cf6",
  gang:       "#dc2626",
  locked:     "#71717a",
  action:     "#0ea5e9",
  "car-lock": "#ef4444",
  "car-unlock":"#22c55e"
};

// ── SVG ICONS (Lucide, viewBox 0 0 24 24) ──
var ICON_PATHS = {
  info:       '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  warning:    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  success:    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
  error:      '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  police:     '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  phone:      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  money:      '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  mechanic:   '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  medical:    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3.332.94-4.5 2.33A5.711 5.711 0 0 0 7.5 3 5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  radio:      '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/><circle cx="12" cy="12" r="2"/>',
  location:   '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  gang:       '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  locked:     '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  action:     '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  "car-lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  "car-unlock":'<path d="M15 11h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7c0-1.1.9-2 2-2h1"/><path d="M7.5 11V7a4.5 4.5 0 0 1 9 0"/><circle cx="12" cy="16" r="1"/>'
};

// ── DEFAULT TITLES PER TYPE ──
var DEFAULT_TITLES = {
  info: "Information",
  warning: "Warning",
  success: "Success",
  error: "Error",
  police: "Police",
  phone: "Phone",
  money: "Transaction",
  mechanic: "Mechanic",
  medical: "Medical",
  radio: "Radio",
  location: "Location",
  gang: "Gang",
  locked: "Locked",
  action: "Action",
  "car-lock": "Vehicle Locked",
  "car-unlock": "Vehicle Unlocked"
};

function getIcon(type, size) {
  var color = ACCENTS[type] || "#3b82f6";
  var paths = ICON_PATHS[type] || ICON_PATHS.info;
  return '<svg width="'+(size||12)+'" height="'+(size||12)+'" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 4px '+color+'44)">'+paths+'</svg>';
}

// ── PUSH NOTIFICATION ──
function pushNotification(type, title, message, duration) {
  type = type || "info";
  if (!ACCENTS[type]) type = "info";
  title = title || DEFAULT_TITLES[type] || "Notification";
  message = message || "";
  duration = duration || 5000;

  var accent = ACCENTS[type];
  var id = nextId++;

  var toast = document.createElement("div");
  toast.className = "notify-toast";
  toast.id = "notif-" + id;
  toast.style.borderLeftColor = accent + "66";

  toast.innerHTML =
    '<div class="notify-content">' +
      '<div class="notify-icon">' + getIcon(type, 12) + '</div>' +
      '<div class="notify-text">' +
        '<span class="notify-title">' + escHtml(title) + '</span>' +
        '<span class="notify-message">' + escHtml(message) + '</span>' +
      '</div>' +
      '<span class="notify-badge" style="color:' + accent + '">' + type.replace("-", " ") + '</span>' +
    '</div>' +
    '<div class="notify-countdown">' +
      '<div class="notify-countdown-fill" id="cd-' + id + '" style="width:100%;background:' + accent + ';box-shadow:0 0 4px ' + accent + '44"></div>' +
    '</div>';

  container.appendChild(toast);

  // Countdown bar
  var startTime = Date.now();
  var cdFill = document.getElementById("cd-" + id);
  var cdTimer = setInterval(function() {
    var elapsed = Date.now() - startTime;
    var pct = Math.max(0, 100 - (elapsed / duration) * 100);
    if (cdFill) cdFill.style.width = pct + "%";
    if (pct <= 0) clearInterval(cdTimer);
  }, 50);

  // Auto-remove after duration
  setTimeout(function() {
    clearInterval(cdTimer);
    toast.classList.add("exiting");
    setTimeout(function() {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 350);
  }, duration);
}

function escHtml(str) {
  var div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── NUI MESSAGE HANDLER ──
window.addEventListener("message", function(e) {
  var d = e.data;
  if (!d || !d.action) return;

  if (d.action === "notification") {
    // Support BOTH old format (data.notifyType + data.text) and new format (type + title + message)
    var data = d.data || d;
    var type = d.type || data.notifyType || data.type || "info";
    var title = d.title || data.title || "";
    var message = d.message || data.text || data.message || "";
    var duration = d.duration || data.duration || 5000;

    // If no title provided, use default for type
    if (!title) title = DEFAULT_TITLES[type] || "Notification";

    pushNotification(type, title, message, duration);
  }
});

// ── INIT ──
(function() {
  container = document.getElementById("notify-container");
})();
