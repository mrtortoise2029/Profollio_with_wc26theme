export const accentOptions = [
  "var(--cyan)",
  "var(--gold)",
  "var(--lime)",
  "var(--red)",
];

export const defaultPortfolioContent = {
  hero: {
    eyebrow: "Stadium World Online",
    marquee: [
      "3D Match Center",
      "Player Tunnel Story",
      "Stadium Museum Experience",
    ],
    titleLines: [
      "Enter the stadium,",
      "play the match,",
      "then explore the museum.",
    ],
    description:
      "This portfolio now works like a football world. Users step into a 3D arena, play through a short match flow to unlock who you are, then walk into the stadium museum to discover projects and achievements.",
    primaryCta: "Start The Match",
    secondaryCta: "Enter Museum Wing",
    stadiumZones: [
      "Playable Match Center on the pitch",
      "Player Tunnel for identity and story",
      "Museum wing for projects and achievements",
    ],
  },
  identity: {
    tag: "Creative Developer",
    name: "Fahiz Ahmed",
    role: "Interactive Builder / Matchday Storyteller",
    stats: [
      { label: "Vision", value: 96 },
      { label: "Playmaking", value: 91 },
      { label: "Execution", value: 94 },
      { label: "Composure", value: 89 },
    ],
    orbitTags: ["React", "Three.js", "GSAP", "Motion"],
  },
  match: {
    label: "Kick Off",
    title: "Play a short stadium match to unlock how I think and build.",
    introCommentary:
      "Kick off from the center circle. Complete the sequence to unlock more about the player behind the build.",
    completionCommentary:
      "Final whistle. The move is complete and the player tunnel is unlocked.",
    completionCta: "Enter Player Tunnel",
    plays: [
      {
        id: "scan",
        actionLabel: "Scan",
        label: "Scan The Pitch",
        factTitle: "Reads the game early",
        fact:
          "I like building interfaces with a clear system underneath, so motion and visuals never feel random.",
      },
      {
        id: "build",
        actionLabel: "Build",
        label: "Build The Attack",
        factTitle: "Strong in progression",
        fact:
          "My work usually starts with layout structure, then interaction rhythm, then polish so the whole product feels intentional.",
      },
      {
        id: "finish",
        actionLabel: "Finish",
        label: "Finish The Move",
        factTitle: "Delivers the final moment",
        fact:
          "I care a lot about launch-quality experiences, especially the parts users remember first: the intro, transitions, and reveal moments.",
      },
    ],
  },
  about: {
    label: "Player Tunnel",
    title: "The tunnel is where the player story becomes visible.",
    traits: [
      {
        title: "Tunnel Presence",
        text: "I approach web work like a match presentation: atmosphere first, then discipline, then the standout moment.",
      },
      {
        title: "Creative Direction",
        text: "I enjoy interfaces that feel bold and authored rather than generic templates with animation sprinkled on top.",
      },
      {
        title: "Build Mentality",
        text: "I focus on turning ambitious visuals into real, usable frontend systems that still hold up responsively.",
      },
    ],
  },
  museum: {
    label: "Museum Wing",
    title:
      "Inside the stadium museum: projects, trophies, and achievements under one roof.",
    projects: [
      {
        title: "Match Highlights Engine",
        role: "AI + Motion Systems",
        summary:
          "A cinematic analytics dashboard that turns product launches into replay-worthy highlight packages.",
        accent: "var(--cyan)",
        type: "Project Trophy",
      },
      {
        title: "Trophy Vault CMS",
        role: "Full Stack Platform",
        summary:
          "An achievement-focused content studio with role-based publishing, live previews, and holographic storytelling.",
        accent: "var(--gold)",
        type: "Project Trophy",
      },
      {
        title: "Formation Lab",
        role: "Frontend Architecture",
        summary:
          "A modular design system where squads of components adapt fluidly across mobile, desktop, and immersive canvases.",
        accent: "var(--lime)",
        type: "Project Trophy",
      },
    ],
    achievements: [
      {
        title: "Immersive portfolio direction",
        summary:
          "Designed showcase experiences around atmosphere, pacing, and signature reveal moments.",
        accent: "var(--gold)",
        type: "Achievement Shield",
      },
      {
        title: "Interactive 3D storytelling",
        summary:
          "Blended cinematic presentation and product messaging inside responsive frontend builds.",
        accent: "var(--cyan)",
        type: "Achievement Shield",
      },
      {
        title: "Performance-first frontend craft",
        summary:
          "Balanced visual ambition with code structure, motion fallbacks, and smoother interactions.",
        accent: "var(--red)",
        type: "Achievement Shield",
      },
    ],
  },
  skills: {
    label: "Training Ground",
    title: "Skills presented like high-level drills on the training complex.",
    description:
      "The training ground keeps the stadium metaphor alive while still showing practical strengths: interface systems, motion, 3D storytelling, and shipping quality.",
    items: [
      { name: "React / UI Systems", score: 98, tone: "var(--cyan)" },
      { name: "Three.js / R3F Worlds", score: 90, tone: "var(--gold)" },
      { name: "Motion Direction", score: 94, tone: "var(--lime)" },
      { name: "Backend Delivery", score: 87, tone: "var(--red)" },
    ],
  },
  cv: {
    label: "Manager Notes",
    title:
      "The CV suite keeps the professional profile inside the same stadium world.",
    summaryEyebrow: "Career Summary",
    summaryTitle: "Creative engineer building memorable web experiences",
    summaryText:
      "Frontend-focused builder shaping cinematic interfaces, interactive systems, and polished digital showcases with a clear sense of atmosphere and delivery.",
    downloadLabel: "Download CV",
    highlights: [
      {
        title: "Role Focus",
        value: "Creative Frontend Engineer",
        detail: "Design systems, motion direction, and premium web interactions.",
      },
      {
        title: "Match Style",
        value: "UI x 3D x Storytelling",
        detail: "Interfaces that feel theatrical without sacrificing structure.",
      },
      {
        title: "Core Stack",
        value: "React, GSAP, R3F, Vite",
        detail: "Modern tooling for immersive experiences and strong delivery speed.",
      },
      {
        title: "Strength",
        value: "Shipping The Big Moment",
        detail: "Turning concept-heavy showcases into polished, launch-ready pages.",
      },
    ],
    journey: [
      {
        period: "Current Era",
        title: "Freelance / Portfolio-led Builder",
        meta: "Interactive Web Experiences",
        detail:
          "Crafting cinematic portfolio systems, animated marketing surfaces, and distinctive product storytelling.",
      },
      {
        period: "Recent Seasons",
        title: "Frontend System Development",
        meta: "React + Motion Workflows",
        detail:
          "Built reusable interfaces, responsive layouts, and motion-forward experiences with a performance-first mindset.",
      },
      {
        period: "Foundation",
        title: "Design-to-Code Growth",
        meta: "Creative Engineering Track",
        detail:
          "Evolved from visual styling into full interactive implementation, with stronger attention to UX rhythm and delivery quality.",
      },
    ],
  },
  contact: {
    label: "Final Whistle",
    title:
      "Close the visit with contact options and sound placeholders for the stadium experience.",
    sounds: [
      "Stadium crowd",
      "Ball kick",
      "Trophy unlock",
      "Menu navigation",
    ],
    submitLabel: "Send to the tunnel",
  },
};
