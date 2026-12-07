/* app.js — shared code used by every page
   Paul Rawson */

let p3cInTeams = false;

// Simple line icons. Add more here and reference them by name in config.js.
const P3C_ICONS = {
  ticket: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
  play:   '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  globe:  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>'
};

function isExternal(url) { return /^https?:\/\//.test(url); }

// Opens an outside website. Inside Teams, Teams opens it in the user's browser.
function p3cOpenExternal(url) {
  if (p3cInTeams) {
    microsoftTeams.app.openLink(url).catch(() => window.open(url, "_blank", "noopener"));
  } else {
    window.open(url, "_blank", "noopener");
  }
}

// Any link with target="_blank" is an outside link.
document.addEventListener("click", e => {
  const a = e.target.closest('a[target="_blank"]');
  if (!a || !a.href) return;
  e.preventDefault();
  p3cOpenExternal(a.href);
});

// Builds the home page cards from P3C_CONFIG.cards into #cards.
function p3cRenderCards() {
  const grid = document.getElementById("cards");
  if (!grid) return;
  P3C_CONFIG.cards.forEach(c => {
    const a = document.createElement("a");
    a.className = "card" + (c.primary ? " card-primary" : "");
    a.href = c.url;
    if (isExternal(c.url)) { a.target = "_blank"; a.rel = "noopener"; }

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("class", "card-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = P3C_ICONS[c.icon] || "";

    const h = document.createElement("h2"); h.textContent = c.title;
    const p = document.createElement("p"); p.textContent = c.text;
    const note = document.createElement("span");
    note.className = "card-note";
    note.textContent = isExternal(c.url) ? "Opens in your browser ↗" : "Open →";

    a.append(icon, h, p, note);
    grid.append(a);
  });
}

// Runs on every page: builds cards, connects to Teams, greets the user.
async function p3cStart() {
  p3cRenderCards();
  try {
    await microsoftTeams.app.initialize();
    p3cInTeams = true;
    const c = await microsoftTeams.app.getContext();
    const first = (c.user?.displayName || "").split(" ")[0];
    const greet = document.getElementById("greeting");
    if (greet && first) greet.textContent = "Hi " + first + ", how can we help?";
    // Tenant ID identifies the client. Logged for troubleshooting (F12 → Console).
    console.log("P3C app tenant:", c.user?.tenant?.id);
    microsoftTeams.app.notifySuccess();
  } catch {
    // Opened in a normal browser instead of Teams. Page still works.
  }
}

document.addEventListener("DOMContentLoaded", p3cStart);