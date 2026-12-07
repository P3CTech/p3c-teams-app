/* config.js — P3C Teams app content
   Paul Rawson
   Edit cards and videos here. The pages build themselves from this file. */

const P3C_CONFIG = {
  // Home page cards, in display order.
  // url starting with https:// opens in the user's browser.
  // url like "videos.html" stays inside the app.
  // icon: ticket, play, shield, globe
  cards: [
    {
      title: "Support portal",
      text: "Open a new ticket or check on an existing one.",
      icon: "ticket",
      url: "https://p3ctech.syncromsp.com/my_profile/login",
      primary: true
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
      icon: "shield",
      url: "https://www.p3ctech.com/verify-a-p3c-technician/"
    },
    {
      title: "P3C website",
      text: "Our services, news, and contact information.",
      icon: "globe",
      url: "https://www.p3ctech.com/"
    }
  ],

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