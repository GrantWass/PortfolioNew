// Home page rows, newest first. `did` says what the work was, `more` adds the detail worth knowing.
const experience = [
  { company: "Google", role: "Software Engineering Intern", dates: "May to August 2026", logo: "/google.png",
    did: "Found what was slowing down software builds.",
    more: "On the Developer Productivity team in Boulder, I used static analysis to spot the bottlenecks, then AI agents to surface and rank what to speed up next. I'm returning full time in 2027." },
  { company: "Signature Performance", role: "Development Manager, Design Studio", dates: "August 2025 to May 2026", logo: "/sig.jpg",
    did: "Led a team of five building an AI agent that gathers data from healthcare portals.",
    more: "It reads the screen and finds its own way around, replacing slow work done by hand. The models can run on the company's own servers, so the data stays private." },
  { company: "University of Nebraska", role: "Learning Assistant, Math", dates: "August 2025 to May 2026", logo: "/unl.png", href: "/blog/teaching-calculus-taught-me-how-to-think-again",
    did: "Helped students through calculus and mathematical proofs.",
    more: "I also wrote about it:", link: "Teaching calculus taught me how to think again" },
  { company: "Garmin", role: "Software Engineering Intern", dates: "May to August 2025", logo: "/garminicon.png",
    did: "Made cartographers 75% more efficient with computer vision.",
    more: "I built the tool that outlines map features automatically, fit it into an older C++ codebase, and owned the system design. I presented demos to stakeholders and refined it with the cartographers' feedback." },
  { company: "Kiewit", role: "Software Engineer, Design Studio", dates: "August 2024 to April 2025", logo: "/kiewiticon.png",
    did: "Built a virtual reality environment for recruiting and onboarding.",
    more: "I worked in Unity and C#, turned what sponsors and users asked for into a plan, and documented it all for hand-off." },
  { company: "Speedway Motors", role: "Software Developer Intern", dates: "May 2024 to May 2025", logo: "/speedwayicon.png",
    did: "Cut API costs by $2,000 a month and brought live package tracking to 60% of customers.",
    more: "I worked across the React and C# sides of the online store. One of my product page experiments raised the add-to-cart rate by 6%. I also started the move to a new front-end state system and became the person others went to for help with it." },
];

export default experience;
