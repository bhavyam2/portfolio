// Photos use paths relative to index.html and descriptive alt text.
const photos = [];

// The first four projects are featured. Only include public repository links.
const projects = [
  {
    name:'Inferval', repo:'rohitsandadi/inferval', tags:['Python','Next.js','Modal','MCP'],
    short:'Tests two versions of inference code on the same GPU to see what got faster and what broke.',
    details:[
      'A speedup is hard to trust when the hardware, model weights, and inputs all change between runs. I built a dashboard and evaluation tools that hold those variables fixed.',
      'Inferval alternates the two revisions in an isolated GPU sandbox. It compares their outputs and timing against thresholds defined in the repository. An agent can investigate a regression and request follow-up tests, but only the thresholds determine the verdict. Developers can inspect the results in the dashboard or run checks through MCP.'
    ], live:'https://inferval.vercel.app'
  },
  {
    name:'QueueMaxxing', repo:'bhavyam2/Queuemaxxing', tags:['Go','HTTP','Storage'],
    short:'A message queue built from scratch in Go that recovers unfinished work after a crash.',
    details:[
      'I built an HTTP queue using only the Go standard library. Each queue has an append-only log on disk. On startup, the service replays the log to recover messages that still need a worker.',
      'Workers acknowledge a message after processing it. If a worker disappears, its message becomes available again after a timeout. Queues support FIFO and LIFO ordering, and individual messages can carry a priority or a delivery delay.'
    ]
  },
  {
    name:'LoRA Switchboard', repo:'bhavyam2/lora-switchboard',tags:['PyTorch','FastAPI','CUDA'],
    short:'Serves several fine-tuned models on one GPU by swapping small sets of weights between requests.',
    details:[
      'I kept one copy of the base model in memory and built a router that selects the right LoRA adapter for each request. A two-tier cache moves less recently used adapters from GPU to CPU memory.',
      'In my benchmark, batching four requests cut total inference time from 206 ms to 94 ms. I wrote ten tests covering the model math, cache behavior, and routing.'
    ]
  },
  {
    name:'Thread', repo:'aditya-chandrasekhar/Thread', tags:['MongoDB Atlas','Next.js','ElevenLabs'],
    short:'Keeps track of promises and spots introductions you could make between people you’ve met.',
    details:[
      'I helped build Thread at MongoDB’s Persistent Context Sprint Hackathon. In our demo, Maya needs help with vector search, and you promise to send her a paper. Later, you meet Daniel, who works on exactly that problem.',
      'We used ElevenLabs to transcribe conversations and Atlas Vector Search to match what one person needs with what someone else can offer. When Maya comes back, Thread reminds you to send the paper and suggests introducing her to Daniel.'
    ],
    demo:'https://www.loom.com/share/6c8beb2cd993460fbe9c32634430ccee',
    submission:'https://cerebralvalley.ai/e/persistent-context-sprint-hackathon/hackathon/gallery/64'
  },
  {
    name:'Foreman', repo:'bhavyam2/Foreman',tags:['Python','FastAPI','PostgreSQL'],
    short:'A team of AI agents that divides a research question into tasks and streams each result back as it arrives.',
    details:[
      'I gave the lead agent two actions. It can delegate work or deliver an answer. Specialist agents work in parallel, with a limit of five tool calls per task.',
      'I separated those rules from the prompts so the runtime enforces them. Each round starts with an updated view of completed tasks, failed requests, and the remaining budget. The interface streams progress through server-sent events.'
    ]
  },
  {
    name:'DocFlow Lite',repo:'yogyam/docflow',tags:['Gemini','GitHub API'],
    short:'Writes onboarding guides for different engineering roles and opens a pull request with the docs.',
    details:[
      'A frontend engineer and a backend engineer need different starting points in the same repository. I helped build a tool that traces dependencies, entry points, and workflows and turns them into a guide for the role you choose.',
      'We made the guide a pull request so the team can review it alongside the code. Our project took second place at the hackathon.'
    ]
  },
  {
    name:'LiveTodo',repo:'bhavyam2/LiveTodo',tags:['WebSockets','Supabase'],
    short:'A shared task board where teammates can see who’s online and watch edits happen in real time.',
    details:[
      'I used WebSockets to keep connected browsers in sync as teammates added, completed, and removed tasks. A presence indicator shows who else is viewing the board.',
      'I stored boards and tasks in Supabase so a teammate can close the tab and return to the same list later.'
    ]
  },
  {
    name:'Startup Research',repo:'bhavyam2/startups',tags:['Ollama','Local LLMs'],
    short:'A local research tool that turns startup listings, engineering posts, and user feedback into company briefs.',
    details:[
      'I built a pipeline to find companies in the Y Combinator directory and Hacker News threads, then pull together their engineering posts, documentation, and job listings.',
      'A local language model summarizes the research into a Markdown brief for each company and a single tracking spreadsheet.'
    ]
  },
  {
    name:'CryptoPulse',repo:'bhavyam2/crypto-pulse',tags:['Python','Streamlit','Supabase'],
    short:'Tracks stocks and cryptocurrencies in one portfolio with live prices and interactive allocation charts.',
    details:[
      'I built a dashboard that combines market prices with each user’s saved holdings to calculate gains and losses. Plotly charts show how the portfolio is distributed across assets.',
      'I used Supabase for sign-in and PostgreSQL storage so people can return to their portfolios across sessions.'
    ]
  }
];
