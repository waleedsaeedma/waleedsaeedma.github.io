/* =====================================================================
   ALL CV CONTENT LIVES HERE.
   To add something new, copy an existing { ... } block in the right
   list, paste it, and change the text. Keep the comma between blocks.
   Items appear on the page in the same order as in this file.
   ===================================================================== */

const CV = {

  /* ---------- Header ---------- */
  name: "Waleed Saeed Mohammed Ahmed",
  shortName: "Waleed Saeed",          // used in the menu bar and footer
  title: "AI Agents Developer · Mechatronics Engineer",
  summary: "I build AI agents that plan, use tools and work together: multi-agent systems, RAG and LLM apps with LangGraph, LlamaIndex and smolagents. Looking for a role in agentic AI.",
  location: "Utrecht, Netherlands",
  email: "waleed.saeed.ma@gmail.com",
  linkedin: "https://www.linkedin.com/in/waleed-saeed-a4155a224",
  github: "https://github.com/waleedsaeedma",
  photo: "img/profile.jpg",
  cvFile: "",                         // put "cv.pdf" here once the file is added; empty hides the button

  /* ---------- About ---------- */
  about: "I'm a mechatronics engineer based in Utrecht, and what excites me most in AI is agents and agentic AI: systems that plan, call tools, remember context and work together to finish real tasks. Mechatronics taught me to think in systems, where sensors, control and software only work if every part fits together, and I bring the same thinking to building agents. Since moving into AI I have built agent projects ranging from a VS Code code reviewer and a customer support agent with human-in-the-loop escalation to multilingual RAG and multi-agent route planning, and completed courses from Hugging Face, LangChain and DeepLearning.AI along the way. I'm looking for a role where I can design, build and ship agentic AI systems.",

  /* ---------- Skills (each group is one box) ---------- */
  skills: [
    {
      group: "AI & Agents",
      items: ["LangGraph", "LlamaIndex", "smolagents", "RAG", "Multi-agent systems", "MCP", "OpenAI API", "Human-in-the-loop"]
    },
    {
      group: "Machine Learning & Engineering",
      items: ["Python", "PyTorch", "Hugging Face", "Embeddings", "Chroma", "Streamlit", "Google APIs", "Git & GitHub"]
    }
  ],

  /* ---------- Work experience (newest first) ---------- */
  experience: [
    {
      title: "AI Engineer, Independent Projects",
      org: "Self-directed",
      date: "Sep 2026 – Present",
      bullets: [
        "Built an <b>AI code reviewer</b> VS Code extension: LangGraph agents check Python for security and pattern issues, using code context from AST and Chroma; tested against code with planted bugs.",
        "Built a <b>customer support agent</b> that answers from real policy documents (RAG), recommends products, remembers customers across chats and hands refund requests to a human.",
        "Built <b>Study Coach</b>, an AI tutor that explains your PDF notes, quizzes you, tracks weak topics and talks live in English and Dutch.",
        "Built <b>multi-agent systems</b> with smolagents and LlamaIndex (drone delivery routes, a multilingual book Q&amp;A in English, Dutch and Arabic)."
      ]
    }
  ],

  /* ---------- Education (newest first) ---------- */
  education: [
    {
      title: "Mechatronics Engineering",
      org: "",
      date: "",
      bullets: []
    }
  ],

  /* ---------- Courses & certificates ----------
     logo: a file in img/logos/  (huggingface.svg, langchain.svg,
           pytorch.svg, deeplearningai.png ... add new logos there)
     year and link are optional: leave "" to hide them.          */
  courses: [
    {
      name: "AI Agents Course",
      provider: "Hugging Face",
      logo: "img/logos/huggingface.svg",
      year: "",
      link: ""
    },
    {
      name: "LangGraph",
      provider: "LangChain",
      logo: "img/logos/langchain.svg",
      year: "",
      link: ""
    },
    {
      name: "PyTorch for Deep Learning",
      provider: "DeepLearning.AI",
      logo: "img/logos/deeplearningai.png",
      year: "",
      link: ""
    },
    {
      name: "MCP Course",
      provider: "Hugging Face",
      logo: "img/logos/huggingface.svg",
      year: "",
      link: ""
    }
  ],

  /* ---------- Projects gallery ----------
     image: a screenshot in img/projects/  (leave "" to get a colored
            cover with the "kicker" and "cover" text instead)        */
  projects: [
    {
      name: "AI Code Reviewer",
      url: "https://github.com/waleedsaeedma/ai-code-reviewer",
      image: "img/projects/ai-code-reviewer.png",
      kicker: "", cover: "",
      description: "VS Code extension that reviews Python code with LangGraph specialist agents (security and patterns), using AST and Chroma context.",
      tags: ["LangGraph", "Chroma", "VS Code"]
    },
    {
      name: "Customer Support Agent",
      url: "https://github.com/waleedsaeedma/customer-support-agent",
      image: "img/projects/customer-support-agent.png",
      kicker: "", cover: "",
      description: "Support chatbot that answers from policy documents (RAG), recommends products, remembers customers and escalates refunds to a human.",
      tags: ["LangGraph", "RAG", "Human-in-the-loop"]
    },
    {
      name: "Study Coach",
      url: "https://github.com/waleedsaeedma/study-coach",
      image: "",
      kicker: "AI Tutor", cover: "Study Coach",
      description: "AI study tutor that explains your PDF notes, quizzes you, remembers weak topics and talks live in English or Dutch.",
      tags: ["LangGraph", "Voice", "Memory"]
    },
    {
      name: "EventScout",
      url: "https://github.com/waleedsaeedma/calendar-event-pipeline",
      image: "",
      kicker: "Event Finder", cover: "EventScout",
      description: "Turns requests like “find me a music event in Utrecht” into real event cards with ticket links, then adds them to Google Calendar and confirms by Gmail.",
      tags: ["Python", "Web search", "Google APIs"]
    },
    {
      name: "Drone Multi-Agent Delivery",
      url: "https://github.com/waleedsaeedma/drone-multi-agent",
      image: "",
      kicker: "Multi-Agent", cover: "Drone Delivery Analysis",
      description: "Two specialised agents research Dutch cities and calculate drone delivery routes from a warehouse in Amsterdam.",
      tags: ["smolagents", "OpenAI", "Multi-agent"]
    },
    {
      name: "Darwin RAG Agent",
      url: "https://github.com/waleedsaeedma/RAG-_using_llamaindex",
      image: "",
      kicker: "Multilingual RAG", cover: "Darwin RAG Agent",
      description: "Ask questions in English, Dutch or Arabic about <em>On the Origin of Species</em>; the agent searches the book and answers in your language.",
      tags: ["LlamaIndex", "Chroma", "Workflows"]
    },
    {
      name: "Reinforcement Learning RAG Agent",
      url: "https://github.com/waleedsaeedma/huggingface-code-agent",
      image: "",
      kicker: "Code Agent", cover: "Reinforcement Learning RAG",
      description: "A code agent that answers questions from Sutton &amp; Barto’s RL textbook using a BM25 retriever as a tool.",
      tags: ["smolagents", "BM25", "Hugging Face"]
    },
    {
      name: "Flower Classifier (PyTorch)",
      url: "https://github.com/waleedsaeedma/flower-classifier-pytorch",
      image: "",
      kicker: "Computer Vision", cover: "Flower Classifier",
      description: "Step-by-step PyTorch project: from raw, messy image files to a trained classifier on Oxford Flowers 102.",
      tags: ["PyTorch", "CNN", "Image data"]
    },
    {
      name: "RAG Pipeline",
      url: "https://github.com/waleedsaeedma/my-first-ai",
      image: "",
      kicker: "RAG Pipeline", cover: "My First AI",
      description: "A RAG pipeline with retrieval, tools and structured output.",
      tags: ["RAG", "Tools", "Structured output"]
    }
  ],

  /* ---------- Languages (percent = length of the bar) ---------- */
  languages: [
    // { name: "English", level: "Fluent", percent: 90 },
  ]
};
