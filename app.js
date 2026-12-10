/* app.js — shared code used by every page
   Paul Rawson */

let p3cInTeams = false;

// Simple line icons. Add more here and reference them by name in config.js.
const P3C_ICONS = {
  ticket:    '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
  flag:      '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
  shield:    '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
  monitor:   '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  play:      '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
  userCheck: '<circle cx="9" cy="8" r="4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 11l2 2 4-4"/>',
  phone:     '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'
};

function isExternal(url) { return /^(https?:|mailto:)/.test(url); }

function svgIcon(name, cls) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("class", cls);
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = P3C_ICONS[name] || "";
  return s;
}

// Turns WordPress text like "Issue 18 &#8211; Dec" into plain text safely.
function plainText(html) {
  return new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();
}

/* ---------- Links ---------- */

// Opens an outside website or email link. Inside Teams, Teams opens it in the
// user's browser or mail app. Outside Teams, use a new tab.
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

/* ---------- Page pieces ---------- */

// Home page cards from P3C_CONFIG.cards into #cards.
function p3cRenderCards() {
  const grid = document.getElementById("cards");
  if (!grid) return;
  P3C_CONFIG.cards.forEach(c => {
    const a = document.createElement("a");
    a.className = "card" + (c.primary ? " card-primary" : "");
    a.href = c.url;
    if (isExternal(c.url)) { a.target = "_blank"; a.rel = "noopener"; }

    const h = document.createElement("h2"); h.textContent = c.title;
    const p = document.createElement("p"); p.textContent = c.text;
    const note = document.createElement("span");
    note.className = "card-note";
    note.textContent = isExternal(c.url) ? "Opens in your browser ↗" : "Open →";

    a.append(svgIcon(c.icon, "card-icon"), h, p, note);
    grid.append(a);
  });
}

// "Urgent issue? Call us" banner into any #urgent element.
function p3cRenderUrgent() {
  const u = P3C_CONFIG.urgent;
  document.querySelectorAll("#urgent").forEach(box => {
    box.className = "urgent";
    const text = document.createElement("span");
    text.textContent = u.label + " ";
    const call = document.createElement("a");
    call.href = "tel:" + u.tel;
    call.textContent = u.display;
    text.append(call);
    box.append(svgIcon("phone", "urgent-icon"), text);
  });
}

// Fills any element with data-fill="supportEmail" or "website" from config.
function p3cFillContacts() {
  document.querySelectorAll('[data-fill="supportEmail"]').forEach(a => {
    a.href = "mailto:" + P3C_CONFIG.supportEmail + "?subject=" + encodeURIComponent("Suspicious email");
    a.textContent = P3C_CONFIG.supportEmail;
    a.target = "_blank";
  });
  document.querySelectorAll('[data-fill="website"]').forEach(a => {
    a.href = P3C_CONFIG.website;
    a.target = "_blank"; a.rel = "noopener";
  });
}

// Pulls the 11-character video ID out of any YouTube link (watch, youtu.be,
// shorts or embed). Tracking extras like ?si=... are ignored.
function youtubeId(url) {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// Video list from P3C_CONFIG.videos into #videos.
function p3cRenderVideos() {
  const list = document.getElementById("videos");
  if (!list) return;
  const videos = P3C_CONFIG.videos || [];

  if (!videos.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Videos are on the way. Check back soon.";
    list.append(empty);
    return;
  }

  videos.forEach(v => {
    const box = document.createElement("section");
    box.className = "video";

    const h = document.createElement("h2"); h.textContent = v.title;
    box.append(h);
    if (v.description) {
      const p = document.createElement("p"); p.textContent = v.description;
      box.append(p);
    }

    const id = youtubeId(v.url);
    if (id) {
      const frame = document.createElement("div");
      frame.className = "frame";
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?rel=0";
      iframe.title = v.title;
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.append(iframe);
      box.append(frame);
    }

    // Backup link in case the player is blocked on a client's network.
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = id ? "https://www.youtube.com/watch?v=" + id : v.url;
    link.target = "_blank"; link.rel = "noopener";
    link.textContent = id ? "Watch on YouTube ↗" : "Watch in your browser ↗";
    box.append(link);

    list.append(box);
  });
}

// Latest Friday Firewall issues, read from the P3C WordPress site into #newsletters.
// If the site can't be reached, the "See all issues" link still works.
async function p3cRenderNewsletters() {
  const list = document.getElementById("newsletters");
  if (!list) return;
  const n = P3C_CONFIG.newsletter;
  const all = document.getElementById("newsletter-archive");
  if (all) { all.href = n.archive; all.target = "_blank"; all.rel = "noopener"; }

  const status = document.createElement("p");
  status.className = "empty";
  status.textContent = "Loading the latest issues…";
  list.append(status);

  const get = async url => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(url, { signal: ctrl.signal });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } finally { clearTimeout(timer); }
  };

  try {
    const api = n.site + "/wp-json/wp/v2";
    const cats = await get(api + "/categories?slug=" + encodeURIComponent(n.category) + "&_fields=id");
    if (!cats.length) throw new Error("category not found");
    const posts = await get(api + "/posts?categories=" + cats[0].id + "&per_page=" + n.count +
                            "&_fields=title,link,date,excerpt");
    status.remove();

    posts.forEach((post, i) => {
      const a = document.createElement("a");
      a.className = "news" + (i === 0 ? " news-latest" : "");
      a.href = post.link; a.target = "_blank"; a.rel = "noopener";

      if (i === 0) {
        const tag = document.createElement("span");
        tag.className = "news-tag"; tag.textContent = "Latest issue";
        a.append(tag);
      }
      const h = document.createElement("h3"); h.textContent = plainText(post.title?.rendered);
      const d = document.createElement("time");
      d.dateTime = post.date;
      d.textContent = new Date(post.date).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
      a.append(h, d);

      if (i === 0) {
        const ex = plainText(post.excerpt?.rendered).replace(/\s*\[…\]\s*$|\s*Read More.*$/i, "");
        if (ex) {
          const p = document.createElement("p");
          p.textContent = ex.length > 220 ? ex.slice(0, 220).trim() + "…" : ex;
          a.append(p);
        }
      }
      list.append(a);
    });
  } catch {
    status.textContent = "We couldn't load the latest issues here. Use the link below to read them on our website.";
  }
}

/* ---------- Teams ---------- */

// Follows Teams' light, dark and high-contrast themes.
function p3cApplyTheme(theme) {
  document.documentElement.dataset.theme =
    theme === "dark" ? "dark" : theme === "contrast" ? "contrast" : "light";
}

// "Welcome, Sarah from Jasen Wealth Advisors"
function p3cWelcome(c) {
  const el = document.getElementById("welcome");
  if (!el) return;
  // displayName isn't always filled in, so fall back to the sign-in name (first.last@...).
  const upn = c.user?.userPrincipalName || c.user?.loginHint || "";
  const name = c.user?.displayName ||
    upn.split("@")[0].split(".").map(s => s ? s[0].toUpperCase() + s.slice(1) : "").join(" ");
  const first = name.trim().split(" ")[0];
  const company = (P3C_CONFIG.clients || {})[c.user?.tenant?.id];
  el.textContent = "Welcome" + (first ? ", " + first : "") + (company ? " from " + company : "");
}

// Runs on every page.
async function p3cStart() {
  p3cRenderUrgent();
  p3cRenderCards();
  p3cFillContacts();
  p3cRenderVideos();
  p3cRenderNewsletters();

  try {
    await microsoftTeams.app.initialize();
    p3cInTeams = true;
    const c = await microsoftTeams.app.getContext();
    p3cApplyTheme(c.app?.theme);
    microsoftTeams.app.registerOnThemeChangeHandler(p3cApplyTheme);
    p3cWelcome(c);
    // Tenant ID identifies the client. Logged for troubleshooting (F12 → Console).
    // This is fine for a greeting, but it can be faked, so never use it to decide
    // what someone is allowed to see. That needs Teams SSO and a backend.
    console.log("P3C app tenant:", c.user?.tenant?.id);
    microsoftTeams.app.notifySuccess();
  } catch {
    // Opened in a normal browser instead of Teams. Page still works.
  }
}

document.addEventListener("DOMContentLoaded", p3cStart);