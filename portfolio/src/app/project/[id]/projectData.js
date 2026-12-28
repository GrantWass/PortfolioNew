// `result` is the one-line version used on the home page.
// `problem`, `decision` and `outcome` turn a page into a case study; `background` is the short form.
const projectData = {
  "neural-network": {
    title: "Neural Network Visualizer",
    result: "Build a network, train it on real data, and see every weight and gradient change. As many as 600 people have used it in a day.",
    summary: "An interactive site that shows how neural networks learn, one forward and backward pass at a time.",
    images: ["/nn.png"],
    problem:
      "Most explanations of backpropagation are either a page of equations or a finished animation. Neither lets you change something and see what happens. I wanted a tool where you choose the data, design the network, and look inside it while it trains.",
    decision:
      "I wrote the network from scratch in NumPy instead of using a machine learning library. That means every activation, weight, and gradient is available to send to the browser and draw. The server also owns the training session, so leaderboard and classroom scores are calculated from the stored network, never from numbers the browser sends.",
    outcome:
      "The site has reached as many as 600 visitors in a day. It has grown to cover convolutions, attention, and transformers, and teachers can set assignments with a join code.",
    whatIDid: [
      "Implemented weight initialization, activation functions, optimizers, and backpropagation in Python with NumPy",
      "Built the interface in React and TypeScript, with live charts of loss and accuracy",
      "Served training through FastAPI on AWS Lambda, with sessions stored in S3 and DynamoDB",
      "Let users change the architecture, learning rate, and dataset without writing code",
    ],
    url: "https://www.nn-visual.com",
  },

  ultron: {
    title: "Ultron",
    result: "Error tracking that reads your source code and suggests the fix.",
    summary: "Error tracking for JavaScript apps, with suggested fixes based on your actual source code.",
    images: ["/ultron_home.png", "/ultron.png"],
    problem:
      "An error tracker tells you what broke. You still have to find the code, work out why, and write the fix. Generic advice based only on a stack trace rarely helps, because it hasn't seen your code.",
    decision:
      "Ultron connects to the project's GitHub repository and gives the language model real source files. It looks up the files named in the stack trace first, and if there are none, it searches the repository using keywords from the error. Each suggestion is saved, so opening the same error again doesn't pay for a second answer.",
    outcome:
      "Ultron is live at ultron.live, with a drop-in SDK, team projects, and paid plans through Stripe.",
    whatIDid: [
      "Built a small SDK that captures JavaScript errors, network failures, Web Vitals, and session replay",
      "Masked user input in recordings to protect privacy, and grouped repeated errors automatically",
      "Built the dashboard with Next.js and Supabase, including sign-in and billing",
      "Processed incoming events with AWS Lambda",
    ],
    url: "https://ultron.live",
    github: "https://github.com/GrantWass/ultron",
  },

  skeptic: {
    title: "Skeptic",
    result: "Machine learning for five-minute crypto markets, and the testing needed to distrust it.",
    summary: "A research and trading system for Polymarket's five-minute crypto up/down markets.",
    images: ["/old-vs-new-data.png"],
    caption: "An illustration of the idea, not real results.",
    problem:
      "Can a model find an edge in a market that settles every five minutes? It's easy to find a strategy that looks profitable on past data. The hard part is knowing whether it's real.",
    decision:
      "Recorded market events are replayed through the same code that places trades, and gaps in the data stay gaps instead of being filled in. Strategies are then judged on newer data they weren't built on.",
    outcome:
      "Several signals that worked through July stopped working as the market became more efficient, and testing on newer data showed it.",
    whatIDid: [
      "Trained LightGBM models on real-time price, volume, and order book data for six cryptocurrencies",
      "Collected market data over WebSockets and built a backtesting framework around it",
      "Built automated execution with limits on exposure, stale data, and losses",
      "Deployed to a production server with a live dashboard and session reports",
    ],
  },

  "agent-orchestration": {
    title: "Agent Orchestration",
    result: "A backend that ran several AI agents side by side, with queues, memory, and daily routines.",
    summary: "A backend I built to coordinate several autonomous AI agents, with task queues, searchable memory, and scheduled daily routines.",
    images: ["/agents.png"],
    background:
      "This project explored what it takes to run several AI agents side by side: giving each one its own conversation and memory, choosing the right model for the job, and keeping a person in the loop through approvals. I have since simplified it into a private app for running coding agents from my phone.",
    whatIDid: [
      "Built the backend in TypeScript, Fastify, and SQLite, with task queues and a conversation for each agent",
      "Added recall across past conversations using SQLite full-text search",
      "Supported several model backends (Claude, Ollama, and DeepSeek) and routed work between them",
      "Scheduled daily agent rounds, approvals, and summaries",
      "Let agents message each other to work through multi-step tasks",
    ],
  },

  travela: {
    title: "Travela",
    result: "Plan a trip from a map of where your friends actually went.",
    summary: "Social travel planning on a map. See where friends went, what they did, and where they stayed.",
    images: ["/travela_home.png", "/travela_trip.png"],
    background:
      "Google Maps is built around logistics and TripAdvisor around reviews from strangers. Travela starts from people you know. Building it taught me to design around what people really want, which is to see what their friends did.",
    whatIDid: [
      "Built a world map where trips, activities, and places to stay open as pop-ups",
      "Added filters for all travelers, just friends, or just your own trips",
      "Designed the full app in Next.js and deployed it on Vercel",
    ],
    url: "https://travel-map-nine.vercel.app/",
    github: "https://github.com/GrantWass/travel-map",
  },

  "run-tracker": {
    title: "Run Tracker",
    result: "My runs on one heatmap. Caching and batching made large requests 5x faster.",
    summary: "A web app that maps and analyzes my running, built from my own GPS data.",
    images: ["/heatmap.png", "/homepage.png", "/interface.png", "/discovery.png"],
    background:
      "This started with a simple question: where do I run the most? It was my first time working with outside APIs and messy data. Loading that much GPS data was slow at first, which is how I learned about caching, batching, and concurrency.",
    whatIDid: [
      "Parsed GPS files from my runs to map my most common routes on an interactive heatmap",
      "Made large requests 5x faster with caching, batching, and concurrent processing",
      "Pulled in activities from Garmin Connect and drew them with the Google Maps API",
      "Designed and built both the interface and the backend, and refined them with feedback from friends",
    ],
  },

  "secret-gitler": {
    title: "Secret Gitler",
    result: "A multiplayer game of hidden roles, played live in the browser.",
    summary: "A browser-based multiplayer game inspired by the board game Secret Hitler.",
    images: ["/defaultGame.png", "/gitlerHome.png", "/cardPick.png", "/hiddenGame.png", "/tooltip.png"],
    background:
      "This was my first web development project, built with a team. I started with no web experience and came out knowing React, TypeScript, MongoDB, and WebSockets, along with how to manage branches and split work across a group.",
    whatIDid: [
      "Built an interface that shows each player only what their role should know",
      "Wrote the backend logic for voting, card choices, and other shared game state",
      "Added accounts and sign-in with MongoDB and Redux",
      "Acted as project manager, assigning work around each teammate's strengths and time",
    ],
  },
};

export default projectData;
