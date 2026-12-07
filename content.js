/* =====================================================================
   ALL CV CONTENT LIVES HERE.
   To add something new, copy an existing { ... } block in the right
   list, paste it, and change the text. Keep the comma between blocks.
   Items appear on the page in the same order as in this file.
   ===================================================================== */

const CV = {

  /* ---------- Header ---------- */
  name: "Waleed Saeed Mohammed Ahmed",
  title: "AI Agents Developer · Mechatronics Engineer",
  location: "Hoogstraat 8, 3956 NB Leersum, Netherlands",
  nationality: "Yemeni",
  born: "1998, Taiz, Yemen",
  email: "waleed.saeed.ma@gmail.com",
  linkedin: "https://www.linkedin.com/in/waleed-saeed-a4155a224",
  github: "https://github.com/waleedsaeedma",
  website: "https://waleedsaeedma.github.io",
  photo: "img/profile.jpg",
  cvFile: "cv.pdf",

  /* ---------- About ---------- */
  about: "Mechatronics Engineer passionate about <b>Agentic AI and multi-agent systems</b>, focused on building intelligent agents that reason, plan, use tools, and collaborate to solve real-world problems. Experienced in hands-on projects involving AI agents, RAG, and agent orchestration. Interested in AI Engineering and building reliable, context-aware agentic applications.",

  /* ---------- Skills (one list, shown in this order) ---------- */
  skills: [
    "Python", "PyTorch", "LangGraph", "MCP", "RAG", "Multi-agent systems", "Hugging Face"
  ],

  /* ---------- Work experience (newest first) ---------- */
  experience: [
    {
      title: "AI Engineer, Independent Projects",
      org: "Self-directed",
      date: "Sep 2026 – Present",
      bullets: [
        "Built <b>My AI Assistant</b>, a Windows desktop AI agent (LangGraph, Gemini, MCP) that works with your files, the web and reminders; local privacy guards and approval cards protect personal data, and it ships as a one-click installer.",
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
      title: "B.Sc. Mechatronics Engineering",
      org: "Erciyes University, Kayseri, Türkiye",
      date: "Graduated 2026",
      bullets: []
    }
  ],

  /* ---------- Courses ----------
     logo: a file in img/logos/  (huggingface.svg, langchain.svg,
           pytorch.svg, deeplearningai.png ... add new logos there)
     year is optional: leave "" to hide it.                       */
  courses: [
    {
      name: "AI Agents Course",
      provider: "Hugging Face",
      logo: "img/logos/huggingface.svg",
      year: ""
    },
    {
      name: "LangGraph",
      provider: "LangChain",
      logo: "img/logos/langchain.svg",
      year: ""
    },
    {
      name: "PyTorch for Deep Learning",
      provider: "DeepLearning.AI",
      logo: "img/logos/deeplearningai.png",
      year: ""
    },
    {
      name: "MCP Course",
      provider: "Hugging Face",
      logo: "img/logos/huggingface.svg",
      year: ""
    }
  ],

  /* ---------- Projects gallery ----------
     inPdf: false  -> the project is shown on the website but left out of cv.pdf
     image: a screenshot in img/projects/  (leave "" to get a colored
            cover with the "kicker" and "cover" text instead)        */
  projects: [
    {
      name: "My AI Assistant",
      url: "https://github.com/waleedsaeedma/my-ai-assistant-windows",
      image: "img/projects/my-ai-assistant.jpg",
      kicker: "Desktop AI Agent", cover: "My AI Assistant",
      description: "Windows AI agent (Alt+A from any app) that works with files, the web, tasks and your screen. Privacy guards check files on the PC first, risky steps need your OK. Installer included.",
      tags: ["LangGraph", "MCP", "Privacy"]
    },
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
      image: "img/projects/study-coach.png",
      kicker: "AI Tutor", cover: "Study Coach",
      description: "AI study tutor that explains your PDF notes, quizzes you, remembers weak topics and talks live in English or Dutch.",
      tags: ["LangGraph", "Voice", "Memory"]
    },
    {
      name: "EventScout",
      url: "https://github.com/waleedsaeedma/calendar-event-pipeline",
      image: "img/projects/eventscout.png",
      kicker: "Event Finder", cover: "EventScout",
      description: "Turns requests like “find me a music event in Utrecht” into real event cards with ticket links, then adds them to Google Calendar and confirms by Gmail.",
      tags: ["Python", "Web search", "Google APIs"]
    },
    {
      name: "Drone Multi-Agent Delivery",
      inPdf: false,          // shown on the website only, not in cv.pdf
      url: "https://github.com/waleedsaeedma/drone-multi-agent",
      image: "",
      kicker: "Multi-Agent", cover: "Drone Delivery Analysis",
      description: "Two specialised agents research Dutch cities and calculate drone delivery routes from a warehouse in Amsterdam.",
      tags: ["smolagents", "OpenAI", "Multi-agent"]
    },
    {
      name: "Darwin RAG Agent",
      inPdf: false,          // shown on the website only, not in cv.pdf
      url: "https://github.com/waleedsaeedma/RAG-_using_llamaindex",
      image: "",
      kicker: "Multilingual RAG", cover: "Darwin RAG Agent",
      description: "Ask questions in English, Dutch or Arabic about <em>On the Origin of Species</em>; the agent searches the book and answers in your language.",
      tags: ["LlamaIndex", "Chroma", "Workflows"]
    },
    {
      name: "Reinforcement Learning RAG Agent",
      inPdf: false,          // shown on the website only, not in cv.pdf
      url: "https://github.com/waleedsaeedma/huggingface-code-agent",
      image: "",
      kicker: "Code Agent", cover: "Reinforcement Learning RAG",
      description: "A code agent that answers questions from Sutton &amp; Barto’s RL textbook using a BM25 retriever as a tool.",
      tags: ["smolagents", "BM25", "Hugging Face"]
    },
    {
      name: "Flower Classifier (PyTorch)",
      url: "https://github.com/waleedsaeedma/flower-classifier-pytorch",
      image: "img/projects/flower-classifier.jpg",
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

  /* ---------- Languages ---------- */
  languages: [
    { name: "Arabic",  level: "Native" },
    { name: "Turkish", level: "C2" },
    { name: "English", level: "Advanced" },
    { name: "Dutch",   level: "A1" }
  ]
};
