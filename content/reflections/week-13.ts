import type { Reflection } from "../types";

const week13: Reflection = {
  week: 13,
  title: "Putting Things in Order",
  dateRange: "November 16 – November 20",
  status: "published",
  isPlaceholder: false,
  excerpt: "No class this week, but I followed through on writing a daily to-do list and used a research-writing agent to help put together my methods appendix.",
  tags: ["time management", "research writing", "grad applications"],
  keyLearningMoments: [
    "There was no class this week, so most of my learning came from continuing my research and working on applications. It was similar to last week in terms of what needed attention, but I did make one change: I started writing a daily to-do list instead of keeping all the smaller tasks in my head.",
    "Last week, I wrote about how I already set weekly goals but did not write down what I needed to do the next day. This week I actually tried that next step. I am still figuring out how well it fits my routine, but it gives me something concrete to follow up on rather than leaving it as another thing I said I wanted to try.",
  ],
  personalConnections: [
    "I also used the research-writing agent I mentioned, Google Orchestra Agent, to help put together my methods appendix and related material. That connects directly to my research work because writing up the methods is part of explaining what I actually did.",
    "For me, the important part is making sure the paper represents the work properly. Help with organizing a section can be useful, but the description still needs to match the research. A polished paragraph is only useful if someone reading it can understand the method accurately.",
    "That turned out to matter more than I expected this week. When I used ChatGPT for part of the research writing, it produced references that did not exist. The titles, authors and venues all looked plausible, which is exactly what makes it dangerous — a fake citation does not look like a mistake, it looks like a citation. In a paper that is not a small problem. Citing work that was never written is the kind of thing that undermines everything else in the document.",
    "Grad applications are still part of what I am working on too. Between those and the research, having a daily list is something I want to keep trying. I do not have to change my whole routine at once; I can start with the part I identified last week and see how it goes.",
  ],
  challengesAndGrowth: [
    "This week was more about continuing the work than having one big new experience. With research and applications ongoing, there are still smaller tasks within the larger goals that need attention.",
    "Writing the daily list was a concrete follow-through on last week's reflection. I want to give it more time before deciding how much it helps. For the research writing, my next step is to keep reviewing the appendix alongside the work it describes, so the organization and wording support an accurate explanation.",
  ],
  ai: {
    tool: "Google Orchestra Agent (the name I used for my research-writing tool); ChatGPT for part of the research writing; Codex for this reflection",
    purpose: "I used the research-writing agent to help assemble my methods appendix and related material, and ChatGPT for part of the writing around it. I also used Codex to organize my notes into this reflection.",
    howItHelped: "The agent helped me put the methods appendix together, and Codex helped structure my weekly notes. ChatGPT was useful for drafting, but it is also where the problem below came from, so the time it saved came back out of my week in checking.",
    verification: {
      aiOriginallySaid: "gave me references for my research writing that do not exist. ChatGPT produced papers and citations with plausible titles, authors and venues, formatted exactly like the real ones, and nothing in the output marked them as uncertain.",
      iChangedItTo: "citations I found and verified myself. I removed the fabricated ones and replaced them with real sources, then went back over the rest rather than assuming the others were fine.",
      howIChecked: "I looked them up. A citation either resolves to a real paper or it does not, and several of these did not.",
    },
  },
};

export default week13;
