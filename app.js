/* app.js — shared Teams setup used by every page
   Paul Rawson */

let p3cInTeams = false;

// Opens an outside website. Inside Teams, ask Teams to open it in the
// user's browser (works on desktop, web and mobile). Outside Teams, use a new tab.
function p3cOpenExternal(url) {
  if (p3cInTeams) {
    microsoftTeams.app.openLink(url).catch(() => window.open(url, "_blank", "noopener"));
  } else {
    window.open(url, "_blank", "noopener");
  }
}

// Any link with target="_blank" is treated as an outside link.
// Links without it (like videos.html) stay inside the tab.
document.addEventListener("click", e => {
  const a = e.target.closest('a[target="_blank"]');
  if (!a || !a.href) return;
  e.preventDefault();
  p3cOpenExternal(a.href);
});

// Runs on every page: connects to Teams, greets the user, fills config links.
async function p3cStart() {
  // Fill any element with data-link="name" from P3C_CONFIG.links
  document.querySelectorAll("[data-link]").forEach(el => {
    const url = P3C_CONFIG.links[el.dataset.link];
    if (url) {
      el.href = url;
    } else {
      el.classList.add("is-disabled");
      el.removeAttribute("href");
      const note = el.querySelector(".card-note");
      if (note) note.textContent = "Coming soon";
    }
  });

  const greet = document.getElementById("greeting");
  const tenantEl = document.getElementById("tenant");
  try {
    await microsoftTeams.app.initialize();
    p3cInTeams = true;
    const c = await microsoftTeams.app.getContext();
    const name = (c.user?.displayName || c.user?.userPrincipalName || "").split(" ")[0];
    if (greet && name) greet.textContent = "Hi " + name + ", how can we help?";
    // Tenant ID tells you which client is viewing. Useful later for per-client content.
    if (tenantEl) tenantEl.textContent = c.user?.tenant?.id || "";
    microsoftTeams.app.notifySuccess();
  } catch {
    // Opened in a normal browser instead of Teams. Page still works.
  }
}

document.addEventListener("DOMContentLoaded", p3cStart);