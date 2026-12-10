/* config.js — P3C Teams app content
   Paul Rawson
   Edit cards, contacts, videos and clients here. The pages build themselves from this file. */

const P3C_CONFIG = {
  // Shown as a banner on the home page and the report-email guide.
  urgent: {
    label: "Urgent issue? Give us a call at",
    display: "262.423.6267 x888",
    tel: "+12624236267,888"          // comma = pause, then dials the extension
  },

  supportEmail: "support@p3ctech.com",
  website: "https://www.p3ctech.com/",

  // Client tenant ID -> company name, for "Welcome, Sarah from Company".
  // Find a tenant ID by opening the app in Teams, pressing F12, and checking the Console.
  // NOTE: the GitHub repo is public, so this list is public too. Move hosting
  // somewhere private before adding real clients.
  clients: {
    // "00000000-0000-0000-0000-000000000000": "P3C Technologies LLC",
  },

  // Home page cards, in display order.
  // url starting with https:// opens in the user's browser; "page.html" stays inside the app.
  // icon: ticket, flag, shield, monitor, play, userCheck
  cards: [
    {
      title: "Support portal",
      text: "Open a new ticket or check on an existing one.",
      icon: "ticket",
      url: "https://p3ctech.syncromsp.com/my_profile/login",
      primary: true
    },
    {
      title: "Report a suspicious email",
      text: "Got an email that seems off? Here's how to send it to us safely.",
      icon: "flag",
      url: "report-email.html"
    },
    {
      title: "Security corner",
      text: "The latest Friday Firewall newsletters and quick safety tips.",
      icon: "shield",
      url: "security.html"
    },
    {
      title: "What's my computer name?",
      text: "A quick how-to for when a technician asks for it.",
      icon: "monitor",
      url: "computer-name.html"
    },
    {
      title: "Onboarding videos",
      text: "Short guides to getting started with P3C.",
      icon: "play",
      url: "videos.html"
    },
    {
      title: "Verify a technician",
      text: "Make sure the person contacting you really works for P3C.",
      icon: "userCheck",
      url: "https://www.p3ctech.com/verify-a-p3c-technician/"
    }
  ],

  // Friday Firewall newsletters, read live from the P3C website (WordPress).
  newsletter: {
    site: "https://www.p3ctech.com",
    category: "newsletter",
    count: 3,
    archive: "https://www.p3ctech.com/category/newsletter/"
  },

  // Onboarding videos, in display order.
  // YouTube links play inside the app. Any other link opens in the browser.
  videos: [
    {
      title: "Using Mesh Email Security",
      description: "How Mesh protects your inbox and what to do with quarantined or flagged email.",
      url: "https://youtu.be/cvGzZx4x2NE"
    },
    {
      title: "Intro to the security training portal",
      description: "How to sign in to the training portal and complete your assigned lessons.",
      url: "https://youtu.be/ELSmTbZ1C6A"
    }
  ]
};