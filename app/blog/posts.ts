/* ============================================================
   BLOG · post registry (pure data)
   Single source of truth for the index list, sitemap entries,
   and cross-links. Prose bodies live in each post's page.tsx.
   ============================================================ */

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO date — drives <time> + sitemap lastModified + JSON-LD */
  date: string;
  /** Human-readable date for the card + byline */
  dateLabel: string;
  readingTime: string;
  tag: string;
  kind: "STORY" | "LATEST NEWS" | "LESSON" | "PLAYBOOK" | "PLAN";
  excerpt: string;
  /** <meta name="description"> + OG description */
  description: string;
  /** relative path under /public */
  ogImage: string;
  ogAlt: string;
};

export const POSTS: PostMeta[] = [
  {
    slug: "a-real-day-running-an-automation-agency-from-bali",
    title:
      "What a real day of running an automation agency from Bali actually looks like",
    date: "2026-06-28",
    dateLabel: "June 28, 2026",
    readingTime: "7 min read",
    tag: "Founder story",
    kind: "STORY",
    excerpt:
      "Pre-dawn cafe, an Italian travel plugin stuck behind a hosting firewall, agents building while I film, and a rule I don't break: no eight-hour days. An honest walk through one working day — and how an accounting-firm job led here.",
    description:
      "An honest account of one working day running an AI automation agency from Bali — a client fire, the quiet build, and the real cost.",
    ogImage: "/img/v2/post-real-day-bali.jpg",
    ogAlt:
      "Waseem Nasir working on a laptop at a cafe in Bali, seen from across the table",
  },
  {
    slug: "edited-10-travel-vlogs-in-one-night-with-claude-code",
    title: "We edited 10 travel vlogs in one night with Claude Code",
    date: "2026-07-04",
    dateLabel: "July 4, 2026",
    readingTime: "3 min read",
    tag: "Latest news",
    kind: "LATEST NEWS",
    excerpt:
      "Ten Ubud vlogs and their teasers, cut, captioned, and rendered in a single night — driven from the terminal with Claude Code and an ffmpeg NVENC pipeline. Here's exactly how the system works, in three steps.",
    description:
      "Ten Ubud travel vlogs plus teasers, edited and rendered in one night with Claude Code and an ffmpeg NVENC pipeline, in three steps.",
    ogImage: "/img/v2/post-ten-vlogs-dual-laptop.jpg",
    ogAlt:
      "Waseem Nasir at a dual-laptop setup with an analytics dashboard open and a coffee beside it",
  },
  {
    slug: "what-i-automate-first-in-a-small-business",
    title:
      "What I automate first in a small business (and why it's the boring stuff)",
    date: "2026-11-05",
    dateLabel: "November 5, 2026",
    readingTime: "4 min read",
    tag: "Playbook",
    kind: "PLAYBOOK",
    excerpt:
      "Owners ask for something clever. I start with leaks, then repeats, then reports, one build at a time. The order I use, where it came from, and a quick leak check you can run today.",
    description:
      "Why I start small-business automation with leaking inquiries, then repeated tasks, then reports, plus a five-minute leak check you can do yourself.",
    ogImage: "/img/v2/post-automate-first.jpg",
    ogAlt:
      "Waseem Nasir at a rooftop cafe table with a laptop and a tall glass of orange juice",
  },
  {
    slug: "why-i-never-let-ai-send-a-customer-reply-without-a-human-check",
    title: "Why I never let AI send a customer reply without a human check",
    date: "2026-11-05",
    dateLabel: "November 5, 2026",
    readingTime: "4 min read",
    tag: "Lesson",
    kind: "LESSON",
    excerpt:
      "The AI drafts, a person sends. The reasoning behind that rule, what approval looks like day to day, what I refuse to fully automate, and four checks before you add AI replies.",
    description:
      "My reasoning for having a person approve every AI-written customer reply, what I will not fully automate, and four things to check before you add AI replies.",
    ogImage: "/img/v2/post-human-check.jpg",
    ogAlt:
      "Waseem Nasir in a rattan chair under a thatched roof, headphones around his neck",
  },
  {
    slug: "why-trades-are-my-next-focus",
    title: "Why trades are my next focus, and how I'd start with a first client",
    date: "2026-11-05",
    dateLabel: "November 5, 2026",
    readingTime: "3 min read",
    tag: "Plan",
    kind: "PLAN",
    excerpt:
      "Trades are the direction I am choosing next, not a long client list. Here is the honest plan: why I picked it, what I would ask on a first call, what I would measure in week one, and what I would refuse to build.",
    description:
      "An honest plan for building automations for trades and local service businesses: why I am focusing there, how I would start with a first client, and a short exercise you can do before we talk.",
    ogImage: "/img/v2/post-trades.jpg",
    ogAlt:
      "Waseem Nasir smiling in a blue polo in front of green rice-terrace plants",
  },
  {
    slug: "my-claude-code-setup-for-client-work",
    title: "My Claude Code setup for running client work",
    date: "2026-11-10",
    dateLabel: "November 10, 2026",
    readingTime: "5 min read",
    tag: "Playbook",
    kind: "PLAYBOOK",
    excerpt:
      "A rules file, a file-based memory, four reviewer subagents, plan mode and a ship gate that blocks deploys. Plus three real failures and the rule each one became.",
    description:
      "How I run client work in Claude Code: rules file, memory, subagents, plan mode and a deploy gate, plus three real failures and the rules they became.",
    ogImage: "/img/v2/post-claude-code-setup.jpg",
    ogAlt:
      "Waseem Nasir working on a laptop on a cafe sofa in the evening",
  },
  {
    slug: "why-i-publish-my-n8n-workflows-for-free",
    title: "Why I publish my n8n workflows for free",
    date: "2026-11-17",
    dateLabel: "November 17, 2026",
    readingTime: "5 min read",
    tag: "Founder story",
    kind: "STORY",
    excerpt:
      "I show my n8n workflows in a free series and people ask if I am giving away what I sell. My reasoning, what I keep back, what the free route really costs you, and where to start.",
    description:
      "Why I publish my n8n workflows for free: what I share, what I do not, what the free route costs your time, and how to start with one small workflow.",
    ogImage: "/img/v2/post-free-n8n-workflows.jpg",
    ogAlt:
      "Waseem Nasir smiling in an olive jacket with headphones around his neck, cafe sign behind him",
  },
  {
    slug: "questions-before-buying-whatsapp-booking-assistant-clinic",
    title: "Six Questions to Ask Before You Buy a WhatsApp Booking Assistant for Your Clinic",
    date: "2026-12-16",
    dateLabel: "December 16, 2026",
    readingTime: "4 min read",
    tag: "Clinics",
    kind: "PLAYBOOK",
    excerpt:
      "Calendar access, the first reply, emergency routing, the 8 am summary, who does what, and setup time. Six questions to put to any vendor, built on a YouTube Short with an example clinic.",
    description:
      "Six questions a clinic owner should ask before buying a WhatsApp booking assistant: calendar access, first reply, emergency routing, the morning summary, roles and setup time.",
    ogImage: "/img/v2/post-automate-first.jpg",
    ogAlt:
      "Waseem Nasir at a rooftop cafe table with a laptop and a tall glass of orange juice",
  },
  // @pf30-industry-start generated by C:/yt2/pf30/engine/blogs/refresh_blogs.py from C:/yt2/pf30/ship/_blogs (do not hand-edit)
  {
    "slug": "clinic-front-desk-leaks-to-check-before-buying",
    "title": "Clinic Front Desk: 5 Leaks to Check Before You Buy Anything",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Clinics",
    "kind": "PLAYBOOK",
    "excerpt": "Five places a clinic loses patients, and the questions to put to any vendor about each one before you pay for an assistant.",
    "description": "Five places a clinic loses patients, and the questions to put to any vendor about each one before you pay for an assistant.",
    "ogImage": "/img/v2/post-automate-first.jpg",
    "ogAlt": "Waseem Nasir at a rooftop cafe table with a laptop and a tall glass of orange juice"
  },
  {
    "slug": "freight-distribution-leaks-to-check-before-buying",
    "title": "Freight and Distribution: 3 Leaks to Check Before You Buy",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Freight",
    "kind": "PLAYBOOK",
    "excerpt": "Late quotes, retyped purchase orders and 'where is my order?' calls. Three leaks in freight and distribution, and the questions to ask a vendor.",
    "description": "Late quotes, retyped purchase orders and 'where is my order?' calls. Three leaks in freight and distribution, and the questions to ask a vendor.",
    "ogImage": "/img/v2/post-trades.jpg",
    "ogAlt": "Waseem Nasir smiling in a blue polo in front of green rice-terrace plants"
  },
  {
    "slug": "home-services-leaks-to-check-before-buying",
    "title": "AC, Plumbing, Cleaning: 4 Leaks to Check Before You Buy",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Home services",
    "kind": "PLAYBOOK",
    "excerpt": "Missed calls, late quotes, few reviews and a silent winter. Four leaks in a home services business and the questions to ask before paying.",
    "description": "Missed calls, late quotes, few reviews and a silent winter. Four leaks in a home services business and the questions to ask before paying.",
    "ogImage": "/img/v2/post-human-check.jpg",
    "ogAlt": "Waseem Nasir in a rattan chair under a thatched roof, headphones around his neck"
  },
  {
    "slug": "online-store-leaks-to-check-before-buying",
    "title": "Online Store: Two Leaks to Check Before You Pay Anyone",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Online stores",
    "kind": "PLAYBOOK",
    "excerpt": "Abandoned carts and ChatGPT not naming your shop: two leaks in a small online store, and the questions to ask a vendor about each.",
    "description": "Abandoned carts and ChatGPT not naming your shop: two leaks in a small online store, and the questions to ask a vendor about each.",
    "ogImage": "/img/v2/post-claude-code-setup.jpg",
    "ogAlt": "Waseem Nasir working on a laptop on a cafe sofa in the evening"
  },
  {
    "slug": "real-estate-lead-leaks-to-check-before-buying",
    "title": "Real Estate: 3 Lead Leaks to Check Before You Buy Anything",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Real estate",
    "kind": "PLAYBOOK",
    "excerpt": "Weekend leads, an old lead spreadsheet and 'is it still available?' messages. Three leaks for agents and the questions to ask a vendor.",
    "description": "Weekend leads, an old lead spreadsheet and 'is it still available?' messages. Three leaks for agents and the questions to ask a vendor.",
    "ogImage": "/img/v2/post-real-day-bali.jpg",
    "ogAlt": "Waseem Nasir working on a laptop at a cafe in Bali, seen from across the table"
  },
  {
    "slug": "salon-gym-restaurant-leaks-to-check-before-buying",
    "title": "Salon, Gym or Restaurant: 3 Leaks to Check Before You Buy",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Salons, gyms, restaurants",
    "kind": "PLAYBOOK",
    "excerpt": "Missed calls at a salon, silent free trials at a gym, late table requests at a restaurant. Three leaks and the questions to ask a vendor.",
    "description": "Missed calls at a salon, silent free trials at a gym, late table requests at a restaurant. Three leaks and the questions to ask a vendor.",
    "ogImage": "/img/v2/post-ten-vlogs-dual-laptop.jpg",
    "ogAlt": "Waseem Nasir at a dual-laptop setup with an analytics dashboard open and a coffee beside it"
  },
  {
    "slug": "service-business-checks-before-buying-assistant",
    "title": "Service Business Owner: 5 Checks Before You Buy an Assistant",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Service business",
    "kind": "PLAYBOOK",
    "excerpt": "Late replies, quotes waiting on the owner, evening messages, scattered leads and untraceable videos. Five checks to run before you buy anything.",
    "description": "Late replies, quotes waiting on the owner, evening messages, scattered leads and untraceable videos. Five checks to run before you buy anything.",
    "ogImage": "/img/v2/post-free-n8n-workflows.jpg",
    "ogAlt": "Waseem Nasir smiling in an olive jacket with headphones around his neck, cafe sign behind him"
  },
  {
    "slug": "villa-hotel-guest-leaks-to-check-before-buying",
    "title": "Villa or Hotel: 3 Guest Leaks to Check Before You Buy",
    "date": "2026-12-19",
    "dateLabel": "December 19, 2026",
    "readingTime": "3 min read",
    "tag": "Villas and hotels",
    "kind": "PLAYBOOK",
    "excerpt": "Midnight enquiries, Instagram guests who book on a platform, and requests lost between chats. Three villa and hotel leaks and what to ask a vendor.",
    "description": "Midnight enquiries, Instagram guests who book on a platform, and requests lost between chats. Three villa and hotel leaks and what to ask a vendor.",
    "ogImage": "/img/v2/post-automate-first.jpg",
    "ogAlt": "Waseem Nasir at a rooftop cafe table with a laptop and a tall glass of orange juice"
  },
  // @pf30-industry-end
];

export function getPost(slug: string): PostMeta | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** Newest first; ties keep registry order. */
export function latestPosts(n: number): PostMeta[] {
  return POSTS.map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.date < b.p.date ? 1 : a.p.date > b.p.date ? -1 : a.i - b.i))
    .slice(0, n)
    .map((x) => x.p);
}
