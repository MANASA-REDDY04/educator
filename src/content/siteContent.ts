export const siteContent = {
  meta: {
    title: "Kandadi Manasa Reddy | Coding Teacher for Kids & Teens",
    description:
      "Helping students turn their ideas into code. 1-on-1 & small-group coding classes in English, Telugu, and Hindi for kids and teens in Hyderabad and online.",
  },

  // Set to true if you want to preview where your photo and video slots will appear.
  // When false (default for published site), empty photo/video slots are hidden.
  showPlaceholders: false,

  nav: {
    brand: "Manasa Reddy",
    links: [
      { label: "About", href: "#about" },
      { label: "Paths", href: "#learning-paths" },
      { label: "Try It", href: "#try-it" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Book a free demo",
    ctaHref: "#contact",
  },

  hero: {
    name: "Kandadi Manasa Reddy",
    role: "Coding Teacher for Kids and Teens",
    tagline: "Helping students turn their ideas into code",
    subtext:
      "Warm, step-by-step coding classes from Hyderabad — on Zoom or Google Meet, in English, Telugu, or Hindi.",
    primaryCta: {
      label: "Book a free demo class",
      href: "https://wa.me/917780631293?text=Hi%20Manasa%2C%20I%27d%20like%20to%20book%20a%20free%2030-minute%20demo%20class.",
    },
    secondaryCta: {
      label: "See what kids can build",
      href: "#try-it",
    },
    codeBlocksDemo: {
      title: "Snap blocks together to run an idea",
      runLabel: "Run Idea",
      resetLabel: "Reset",
      blocks: [
        { id: "when", label: "When ▶ clicked", color: "yellow" as const },
        { id: "move", label: "Rocket.flyUp()", color: "teal" as const },
        { id: "sparkle", label: "Stars.twinkle()", color: "coral" as const },
        { id: "say", label: 'Say "Idea launched!"', color: "teal" as const },
      ],
    },
  },

  about: {
    heading: "Meet Your Teacher",
    bio: "I'm a software engineer who has worked on live products. Children learn how real software is planned, built, tested and fixed, in words a beginner can follow.",
    highlights: [
      {
        title: "Real-world engineering, kid-friendly words",
        detail: "Students learn how to break big ideas into small steps and debug calmly when things don't work on the first try.",
      },
      {
        title: "Languages",
        detail: "Teaches in English, Telugu and Hindi — so students can ask questions comfortably in the language they think in.",
      },
      {
        title: "Mentoring experience",
        detail: "Has mentored junior students, guiding beginners from their very first line of code to working projects.",
      },
    ],
    // Add your photo path (e.g. "/images/manasa.jpg") when ready.
    photoUrl: "/images/me.png",
    photoAlt: "Kandadi Manasa Reddy, Coding Teacher",
    photoPlaceholderLabel: "Teacher Photo Placeholder — Add your photo URL in siteContent.ts",
  },

  ideaToCode: {
    heading: "From Idea to Code",
    subtitle: "Every class follows four simple steps so students never feel stuck.",
    steps: [
      {
        step: "01",
        title: "Imagine",
        description: "Pick a fun idea — a game, a quiz, or a mini web page — and talk about what it should do.",
        accent: "yellow" as const,
      },
      {
        step: "02",
        title: "Plan",
        description: "Break the idea into small, clear steps using plain words and simple sketches.",
        accent: "teal" as const,
      },
      {
        step: "03",
        title: "Build",
        description: "Write the code together, test it right away, and fix any bugs step by step.",
        accent: "coral" as const,
      },
      {
        step: "04",
        title: "Share",
        description: "Show off the finished project, explain how it works, and celebrate what they built.",
        accent: "teal" as const,
      },
    ],
  },

  learningPaths: {
    heading: "Learning Paths",
    subtitle: "Structured tracks that grow with your child's curiosity and pace.",
    paths: [
      {
        level: "Starter",
        audience: "Beginners",
        focus: "Python basics",
        builds: "Builds a number guessing game and quiz.",
        accent: "yellow" as const,
      },
      {
        level: "Builder",
        audience: "Growing coders",
        focus: "Functions, lists, files, debugging",
        builds: "Builds a to-do list and score keeper.",
        accent: "teal" as const,
      },
      {
        level: "Web creator",
        audience: "Creative builders",
        focus: "HTML, CSS, JavaScript",
        builds: "Builds a personal page and clicker game.",
        accent: "coral" as const,
      },
      {
        level: "AI explorer",
        audience: "Teens",
        focus: "Gemini API, clear prompts, checking AI answers, online safety",
        builds: "Builds a study helper with an adult-managed key.",
        accent: "teal" as const,
      },
      {
        level: "Advanced",
        audience: "Teens",
        focus: "OOP, SQL, APIs, Java problem solving",
        builds: "Builds structured applications and solves real coding problems.",
        accent: "yellow" as const,
      },
    ],
  },

  tryIt: {
    heading: "Try It Yourself",
    subtitle: "Play three mini-projects students build, and peek at the simple code behind each one.",
    codeToggleLabel: "See the idea behind the code",
    games: {
      guessing: {
        title: "Number Guessing Game",
        badge: "Starter • Python",
        description: "I picked a secret number between 1 and 20. Can you guess it?",
        codeSnippet: `secret = 14\nguess = int(input("Pick 1–20: "))\nif guess == secret:\n    print("You got it!")\nelif guess < secret:\n    print("Too low, try higher!")\nelse:\n    print("Too high, try lower!")`,
      },
      quiz: {
        title: "Mini Coding Quiz",
        badge: "Starter • Python",
        description: "Test your instincts with 3 quick questions.",
        questions: [
          {
            question: "Which Python keyword repeats something?",
            options: ["for", "stop", "color"],
            correctIndex: 0,
          },
          {
            question: "In HTML, what tag makes a button?",
            options: ["<click>", "<button>", "<press>"],
            correctIndex: 1,
          },
          {
            question: "What do we call fixing a mistake in code?",
            options: ["Painting", "Debugging", "Printing"],
            correctIndex: 1,
          },
        ],
        codeSnippet: `score = 0\nanswer = input("What fixes bugs? ")\nif answer.lower() == "debugging":\n    score = score + 1\n    print("Nice! Score:", score)`,
      },
      clicker: {
        title: "Star Clicker Game",
        badge: "Web Creator • JS",
        description: "Click the star to score points in 10 seconds!",
        codeSnippet: `let score = 0;\nstarButton.onclick = () => {\n  score = score + 1;\n  scoreText.textContent = score;\n};`,
      },
    },
  },

  insideClass: {
    heading: "Inside a Class",
    subtitle: "A calm, predictable routine that keeps students engaged without overwhelm.",
    steps: [
      {
        title: "Warm-up",
        description: "A quick 5-minute puzzle or recap of what we built last time.",
      },
      {
        title: "One new idea",
        description: "One clear concept explained with an everyday example.",
      },
      {
        title: "Hands-on build",
        description: "The student types, tests, and experiments with live guidance.",
      },
      {
        title: "Show and tell",
        description: "The student runs their project and explains how it works.",
      },
      {
        title: "Note to parents",
        description: "A short update on what was covered and what comes next.",
      },
    ],
  },

  watchMeTeach: {
    heading: "Watch Me Teach",
    subtitle: "See how a concept is explained step by step.",
    // Add your video URL (e.g. YouTube embed URL or "/videos/demo.mp4") when ready.
    videoUrl: "",
    placeholderLabel: "Teaching Video Placeholder — Add your video URL in siteContent.ts",
  },

  faq: {
    heading: "FAQ for Parents",
    subtitle: "Quick answers before you book a free 30-minute demo class.",
    items: [
      {
        question: "What ages do you teach?",
        answer:
          "Classes are tailored for kids and teens, from complete beginners starting with Python basics to teens exploring Web development, AI, and Java.",
      },
      {
        question: "What devices are needed?",
        answer:
          "A laptop or desktop computer with a working microphone, webcam, and stable internet connection. A tablet is not recommended for typing code.",
      },
      {
        question: "What is the class format?",
        answer:
          "Live, interactive online classes on Zoom or Google Meet. Students share their screen and write code themselves with step-by-step guidance.",
      },
      {
        question: "Which languages do you teach in?",
        answer:
          "English, Telugu, and Hindi. We can use whichever language helps your child feel most comfortable asking questions.",
      },
      {
        question: "What are the class timings?",
        answer:
          "All 7 days of the week, between 8:00 AM and 10:00 PM IST. We pick a regular slot that fits your child's school schedule.",
      },
    ],
  },

  contact: {
    heading: "Book a Free 30-Minute Demo Class",
    subtitle:
      "Message on WhatsApp or send an email to pick a convenient time. No pressure, just a friendly 30-minute session to see how your child enjoys coding.",
    whatsappUrl: "https://wa.me/917780631293",
    whatsappLabel: "Book on WhatsApp",
    email: "kandadimanasa03@gmail.com",
    linkedinUrl: "https://linkedin.com/in/kandadi-manasa",
    scheduleNote: "Classes on Zoom or Google Meet • All 7 days • 8 AM to 10 PM IST",
  },
} as const;
