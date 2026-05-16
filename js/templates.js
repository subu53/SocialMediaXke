// ===== SOVEREIGN BUILDER TEMPLATES =====
const FRAMEWORKS = {
  tenant: {
    name: "Tenant vs. Landlord",
    lens: "The masses are tenants paying rent (taxes, attention, labor) in a system they do not own.",
    killShots: [
      "You don't have a salary. You have a subscription to someone else's building.",
      "Employment is a lease agreement where the landlord keeps the equity.",
      "The middle class isn't a destination. It's a holding pen between poverty and ownership.",
      "You're not broke. You're paying rent on every system you use but own none of them.",
      "A paycheck is proof you're building someone else's wealth on schedule."
    ],
    expansions: [
      "Every dollar of rent, every hour of labor, every unit of attention you spend is equity flowing upward. The structure isn't broken. It's extracting exactly as designed. The only exit is ownership.",
      "They told you to get a degree, get a job, pay your taxes, save in their bank, invest in their market. At no point did anyone say: build your own table. That omission is the architecture.",
      "The gap between the tenant and the landlord isn't income. It's infrastructure. One builds systems. The other subscribes to them."
    ],
    counterArgs: [
      "\"But not everyone can be an entrepreneur\" — This is the tenant's favorite cope. Ownership isn't limited to startups. It's a mindset applied to skills, assets, intellectual property, and digital real estate.",
      "\"My job provides stability\" — Stability for whom? Your employer has the option to remove you. You have the obligation to show up. That's not stability. That's dependency with a direct deposit.",
      "\"Some people are happy working for others\" — Happiness and sovereignty are different conversations. A comfortable cage is still a cage. The question isn't happiness. It's: who holds the keys?"
    ]
  },
  math: {
    name: "Math vs. Emotion",
    lens: "The system distracts the public with emotional outrage to mask mathematical extraction.",
    killShots: [
      "They gave you a flag to wave while they emptied your account.",
      "Every political debate is a magic trick. The argument is the distraction. The budget is the heist.",
      "You're arguing about pronouns while compound interest is eating your retirement.",
      "Outrage is free. Financial literacy costs attention. That's why one is trending and the other isn't.",
      "The news doesn't inform you. It emotionally loads you so you stop doing math."
    ],
    expansions: [
      "While the public fights over culture wars, the math runs silently in the background: inflation compounds, purchasing power erodes, and wealth transfers upward. Nobody protests a spreadsheet.",
      "The emotional framework exists to prevent you from asking structural questions. Who profits? Where does the money flow? What's the margin? These are the questions the system trains you never to ask.",
      "Hope is not a strategy. Anger is not a strategy. Math is a strategy. The system weaponizes the first two to prevent you from ever reaching the third."
    ],
    counterArgs: [
      "\"Politics matters!\" — The math behind the politics matters. The performance is theater. Follow the budget, not the speech.",
      "\"You're being cynical\" — Cynicism is an emotional state. This is arithmetic. The numbers don't care about your feelings or mine.",
      "\"But people are suffering, we need to care\" — Caring without math is a donation to the system that caused the suffering. Empathy without architecture is just a warm feeling that changes nothing."
    ]
  },
  matrix: {
    name: "The Matrix / Operating System",
    lens: "Modern structures are not broken. They function exactly as designed — to extract from the host.",
    killShots: [
      "The system isn't failing you. You're performing exactly as it was designed to make you perform.",
      "School taught you to be a perfect employee. It never taught you to read a balance sheet. That's not an accident.",
      "You think you're free because you can choose between products. You can't choose to own the factory.",
      "The Matrix doesn't need guards. It has mortgages, algorithms, and student loans.",
      "You were never meant to understand the operating system. You were meant to be a process running inside it."
    ],
    expansions: [
      "Every institution you trust — education, employment, banking, media — was designed to produce a specific output: a compliant, consuming, non-owning participant. The fact that you're struggling inside it doesn't mean it's broken. It means it's working.",
      "The operating system updates itself through culture. New language, new trends, new outrage — same extraction engine underneath. The interface changes. The code never does.",
      "When you see the system clearly, two things happen: you stop blaming yourself for outcomes the system was designed to produce, and you start building outside of it."
    ],
    counterArgs: [
      "\"That's conspiracy thinking\" — Conspiracy requires secrecy. This is public architecture. Read any corporate annual report. The extraction is documented, audited, and celebrated.",
      "\"The system works for some people\" — Correct. It works for the people who designed it and the people who own its infrastructure. You are neither. That's the point.",
      "\"So what's the alternative?\" — Build parallel infrastructure. Own your distribution. Own your skills. Own your data. The alternative isn't revolution. It's architecture."
    ]
  },
  empathy: {
    name: "Shared Madness",
    lens: "When addressing human tragedy, the agent stands beside the audience. The mask is heavy for everyone.",
    killShots: [
      "You're not broken. You're running software designed for a world that no longer exists.",
      "The bravest thing you did today was pretend you're fine. And you did it for everyone except yourself.",
      "Mental health isn't a personal failure. It's the cost of living inside a system that treats humans as inputs.",
      "Nobody teaches you that exhaustion is the tax you pay for performing normalcy in an abnormal world.",
      "The loneliness epidemic isn't a bug. It's a feature of a system that profits when you consume alone."
    ],
    expansions: [
      "We built a world optimized for productivity and then wondered why the humans inside it started breaking. The math was always going to produce this result. You can't extract endlessly from a biological system without collapse.",
      "The mask is heavy for everyone. The executive performing confidence. The parent performing patience. The employee performing passion for work they'd never do for free. We're all running the same exhausting performance.",
      "Healing isn't about going back to who you were. It's about building a version of yourself that doesn't require the mask to survive. That's the hardest architecture of all."
    ],
    counterArgs: [
      "\"Just be positive\" — Positivity without structural change is a coping mechanism marketed as a solution. The building is on fire. Smiling doesn't put it out.",
      "\"Everyone struggles\" — Yes. And the normalization of that struggle is how the system avoids accountability. Universal suffering isn't proof of human weakness. It's proof of systemic failure.",
      "\"Get therapy\" — Therapy is maintenance on a human running inside a broken operating system. It helps. But the system that broke you is still running. Address both."
    ]
  }
};

const CATEGORIES = {
  economic: { icon: "💰", name: "Economic Extraction", defaultFramework: "tenant" },
  digital: { icon: "🎭", name: "Digital Culture", defaultFramework: "matrix" },
  political: { icon: "🏛️", name: "Political Theater", defaultFramework: "math" },
  business: { icon: "🏗️", name: "Foundational Business", defaultFramework: "tenant" },
  mental: { icon: "🧠", name: "Shared Madness", defaultFramework: "empathy" },
  african: { icon: "🇰🇪", name: "African Sovereignty", defaultFramework: "tenant" }
};

const SIGNATURES = [
  "Keep fighting.", "Write it down.", "Build past it.", "Own the math.",
  "Stop renting.", "Read it again.", "Build anyway.", "Stack quietly.",
  "Exit the system.", "Teach the children.", "Architect your exit.",
  "The math is the map.", "Build the table.", "Own the pipe.",
  "Stay sovereign.", "Code your freedom.", "Think in systems."
];

const BANNED_PHRASES = [
  "I think", "Maybe", "It seems", "In my opinion", "I believe",
  "Perhaps", "Arguably", "Some might say", "To be fair", "Both sides",
  "It depends", "I feel like", "Kind of", "Sort of", "Basically",
  "Just my take", "Not sure but", "Could be wrong"
];
