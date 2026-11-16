import type { Reflection } from "../types";

const week12: Reflection = {
  week: 12,
  title: "What I Kept in My Head",
  dateRange: "November 9 – November 13",
  status: "published",
  isPlaceholder: false,
  excerpt: "I wrote down my weekly goals, but I kept tomorrow's smaller tasks in my head. Being sick made it easier to see which parts of that routine worked and which part I want to change.",
  tags: ["time management", "grad applications", "research"],
  keyLearningMoments: [
    "AI 285 didn't meet this week, so I used my ENGR 405 time management reflection for this entry. One part of AI 285 I could still practice was checking whether an AI summary of my week matched what I actually did.",
    "I wrote down my weekly goals, but I kept the next day's tasks in my head. The goals were finishing my PhD and master's applications and getting my recommendation letters in, while still keeping up with research. For ENGR 405, I looked at eight time management suggestions from our textbook (Gido et al., 2018, pp. 391–393). Getting sick gave me a pretty good test of which habits I could actually keep up.",
    "Most of the things that helped were things I already do. I usually started the day with an application because that was my most important task, and I kept focus mode on. What stood out was the difference between knowing my big goal and remembering the small things I needed to do the next day. I had the first one on paper. I was relying on my memory for the second.",
  ],
  personalConnections: [
    "The bus turned out to be a useful place to read my statement of purpose. I could go over it and think about what I wanted to change without needing to finish an entire application on the ride. Between classes or while waiting for a professor, I checked my email and answered what I could. Research proposal emails needed a little more thought, so I took the time to figure out how I wanted to respond.",
    "This also connects to how I use AI for these reflections. If a summary just says I worked on applications, it misses the difference between what I was aiming for and what I actually got done. I made progress on the applications and letter requests. I still have applications to finish, and I'm still waiting on letters.",
  ],
  challengesAndGrowth: [
    "On the days I was sick, it was easy to lose track of smaller tasks. I didn't try every suggestion from the textbook: I didn't make a list for the next day, deliberately say no to plans, or reward myself at the end of the week. Some plans just got pushed aside. That's different from deciding ahead of time what I had room for.",
    "The first change I want to try is writing tomorrow's list before I finish for the day. That way I can keep the weekly goals and focus time that already work for me without having to remember the next small step. I also want to actually reward myself when I meet a goal. This week it didn't even cross my mind.",
  ],
  ai: {
    tool: "Codex",
    purpose: "I gave Codex my ENGR 405 time management reflection to adapt into this week's journal entry.",
    howItHelped: "Codex organized my examples into the learning, personal connection and growth sections, and checked the condensed wording against my original reflection.",
    verification: {
      aiOriginallySaid: "summarized my planning as “I wrote down my goals for the week.”",
      iChangedItTo: "wording that makes the limit of that habit explicit: I wrote down weekly goals, but I kept the next day's tasks in my head.",
      howIChecked: "The source check was against my ENGR 405 reflection, where I specifically wrote that I never made a to-do list for the next day. Starting one is a plan for next week, not something I already did.",
    },
  },
};

export default week12;
