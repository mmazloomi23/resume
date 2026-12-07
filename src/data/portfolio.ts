export type Locale = "en" | "fa";

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  badge?: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    fa: string[];
  };
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: "brain" | "code" | "server" | "compass";
  items: {
    name: string;
    level?: LocalizedText;
  }[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  field: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  status: LocalizedText;
  note?: LocalizedText;
}

export interface ProjectItem {
  id: string;
  category: "ai" | "research" | "standards";
  title: LocalizedText;
  context: LocalizedText;
  description: LocalizedText;
  highlights: {
    en: string[];
    fa: string[];
  };
  tags: string[];
  statusLabel: LocalizedText;
  codeUrl?: string;
  liveUrl?: string;
}

export interface ContactChannel {
  id: string;
  label: LocalizedText;
  value: string;
  href: string;
  icon: "mail" | "phone" | "building" | "linkedin" | "send" | "video";
  external?: boolean;
  copyable?: boolean;
}

export const portfolioData = {
  person: {
    name: {
      en: "Majid Mazloumi",
      fa: "مجید مظلومی",
    },
    monogram: "MM",
    title: {
      en: "Supervisor of Electrical & Mechanical Training · Applied AI & RAG Specialist",
      fa: "سرپرست آموزش برق و مکانیک · متخصص سیستم‌های RAG و هوش مصنوعی کاربردی",
    },
    shortRole: {
      en: "Training Supervisor & AI Group Member",
      fa: "سرپرست آموزش و عضو گروه هوش مصنوعی",
    },
    organization: {
      en: "National Iranian Drilling Company (NIDC)",
      fa: "شرکت ملی حفاری ایران (NIDC)",
    },
    location: {
      en: "Ahvaz, Iran (Born in Abadan)",
      fa: "اهواز، ایران (متولد آبادان)",
    },
    birthDate: {
      en: "1974 (1353/03/23 SH)",
      fa: "۱۳۵۳/۰۳/۲۳",
    },
    tenureSince: {
      en: "NIOC Tenure Since 2002 (1381 SH)",
      fa: "استخدام شرکت ملی نفت از ۱۳۸۱",
    },
    recognition: {
      en: "Employee of the Year — 1402 SH (2023–2024)",
      fa: "کارمند نمونه سال ۱۴۰۲",
    },
    photoPath: "/images/profile.png",
  },

  nav: [
    { id: "about", label: { en: "About", fa: "درباره من" } },
    { id: "experience", label: { en: "Experience", fa: "سوابق کاری" } },
    { id: "skills", label: { en: "Skills", fa: "مهارت‌ها" } },
    { id: "education", label: { en: "Education", fa: "تحصیلات" } },
    { id: "projects", label: { en: "Projects", fa: "پروژه‌ها" } },
    { id: "contact", label: { en: "Contact", fa: "تماس" } },
  ],

  hero: {
    eyebrow: {
      en: "NIDC · AHVAZ, IRAN · 20+ YEARS ENGINEERING & APPLIED AI",
      fa: "شرکت ملی حفاری ایران · اهواز · ۲۰+ سال سابقه مهندسی و هوش مصنوعی",
    },
    headline: {
      en: "Engineering Rigorous Training Systems & Applied AI for Drilling Operations.",
      fa: "تلفیق دو دهه تجربه آموزش مهندسی و حفاری با معماری هوش مصنوعی و RAG.",
    },
    subheadline: {
      en: "Supervisor of Electrical & Mechanical Training and AI Group Member at the National Iranian Drilling Company (NIDC), and Ph.D. Candidate in Mechanical Engineering researching neural fault diagnosis.",
      fa: "سرپرست آموزش برق و مکانیک و عضو گروه هوش مصنوعی شرکت ملی حفاری ایران؛ کاندیدای دکتری مهندسی مکانیک با تمرکز بر شبکه‌های عصبی، NLP و سیستم‌های RAG.",
    },
    primaryCta: {
      en: "Explore Career & AI Work",
      fa: "مشاهده سوابق و پروژه‌ها",
    },
    secondaryCta: {
      en: "Contact Me",
      fa: "ارتباط با من",
    },
    metrics: [
      {
        value: { en: "20+ Years", fa: "+۲۰ سال" },
        label: { en: "NIOC & NIDC Training Leadership", fa: "سابقه آموزش در صنعت نفت و حفاری" },
      },
      {
        value: { en: "1402 SH", fa: "۱۴۰۲" },
        label: { en: "Employee of the Year Award", fa: "کارمند نمونه سال" },
      },
      {
        value: { en: "Ph.D. Cand.", fa: "دکتری مکانیک" },
        label: { en: "Shiraz University of Technology", fa: "دانشگاه صنعتی شیراز (در حال تحصیل)" },
      },
      {
        value: { en: "IADC-KSA", fa: "IADC-KSA" },
        label: { en: "Competency & Mentoring Frameworks", fa: "استانداردهای شایستگی و منتورینگ" },
      },
    ],
  },

  about: {
    index: "01",
    eyebrow: { en: "Profile & Philosophy", fa: "معرفی و رویکرد حرفه‌ای" },
    heading: {
      en: "Where Heavy Industrial Standards Meet Modern Language Intelligence.",
      fa: "پیوند استانداردهای صنعت حفاری با فناوری‌های نوین پردازش زبان طبیعی.",
    },
    paragraphs: {
      en: [
        "Since joining the National Iranian Oil Company (NIOC) in 2002 (1381 SH), I have dedicated over 20 years to building technical capability across mechanical, electrical, and drilling operations—progressing from Mechanical Training Specialist to Senior Specialist and now Supervisor of Electrical & Mechanical Training at NIDC.",
        "Alongside leading national competency charters and IADC-KSA mentoring programs, I serve as a member of NIDC's Artificial Intelligence Group. I design and build domain-specific Retrieval-Augmented Generation (RAG) assistants, NLP pipelines, and policy chatbots tailored to well control, oil well acidizing, and drilling report analysis.",
        "Academically, I hold a B.Sc. in Mechanical Engineering (Shahid Chamran University of Ahvaz) and an M.Sc. in Aerospace Engineering (Amirkabir University of Technology), and I am currently a Ph.D. Candidate in Mechanical Engineering at Shiraz University of Technology applying Machine Learning and Artificial Neural Networks to acoustic-based damage diagnosis.",
      ],
      fa: [
        "از زمان استخدام در شرکت ملی نفت ایران در سال ۱۳۸۱، بیش از ۲۰ سال در حوزه آموزش‌های تخصصی مکانیک، برق و صنعت حفاری فعالیت داشته‌ام و مسیر حرفه‌ای خود را از کارشناس آموزش مکانیک به کارشناس ارشد و سپس سرپرست آموزش برق و مکانیک در شرکت ملی حفاری ایران طی کرده‌ام.",
        "در کنار مسئولیت‌های کلان تدوین استانداردهای شغلی، دبیرخانه سند ابرحرفه مکانیک و طراحی نظام آموزش شایستگی‌محور بر اساس IADC-KSA، به‌عنوان عضو گروه هوش مصنوعی شرکت ملی حفاری ایران در پیاده‌سازی سامانه‌های RAG، چت‌بات‌های تخصصی و دستیارهای مبتنی بر LLM برای آموزش کنترل فوران، اسیدکاری و تحلیل گزارشات حفاری مشارکت دارم.",
        "از نظر تحصیلی، دارای کارشناسی مهندسی مکانیک از دانشگاه چمران اهواز و کارشناسی ارشد مهندسی هوافضا از دانشگاه صنعتی امیرکبیر هستم و هم‌اکنون به‌عنوان کاندیدای دکتری مکانیک در دانشگاه صنعتی شیراز، از یادگیری ماشین و شبکه عصبی مصنوعی برای تشخیص آسیب بر اساس معیارهای صوتی استفاده می‌کنم.",
      ],
    },
    facts: [
      {
        label: { en: "Current Role", fa: "سمت فعلی" },
        value: {
          en: "Supervisor of Electrical & Mechanical Training · NIDC",
          fa: "سرپرست آموزش برق و مکانیک · شرکت ملی حفاری ایران",
        },
      },
      {
        label: { en: "AI & Research", fa: "هوش مصنوعی و پژوهش" },
        value: {
          en: "NIDC AI Group Member · Ph.D. Candidate (Acoustic ML/ANN)",
          fa: "عضو گروه هوش مصنوعی NIDC · کاندیدای دکتری (شبکه عصبی و تشخیص آسیب صوتی)",
        },
      },
      {
        label: { en: "Recognition", fa: "افتخارات" },
        value: {
          en: "Employee of the Year — 1402 SH (2023–2024)",
          fa: "کارمند نمونه سال ۱۴۰۲",
        },
      },
      {
        label: { en: "Location", fa: "محل سکونت" },
        value: {
          en: "Ahvaz, Iran · Born in Abadan",
          fa: "ساکن اهواز · متولد آبادان",
        },
      },
    ],
    strengthsTitle: {
      en: "Core Professional Attributes",
      fa: "خصوصیات و توانمندی‌های کلیدی حرفه‌ای",
    },
    strengths: [
      {
        title: { en: "Continuous Learner", fa: "یادگیرنده مستمر" },
        detail: {
          en: "Bridging classical mechanical/aerospace engineering with modern LLM, LangChain, and neural architectures.",
          fa: "تلفیق پیوسته دانش مهندسی مکانیک و هوافضا با فناوری‌های روز پایتون، NLP و RAG.",
        },
      },
      {
        title: { en: "High Ownership", fa: "پذیرش مسئولیت بالا" },
        detail: {
          en: "Led NIOC-wide Mechanical Super-Profession Charter secretariat and multi-company technical standards.",
          fa: "مسئولیت دبیرخانه سند ابرحرفه مکانیک و تدوین استانداردهای مشاغل در سطح شرکت ملی نفت و حفاری.",
        },
      },
      {
        title: { en: "Technical Instruction & Mentoring", fa: "تدریس و منتورینگ" },
        detail: {
          en: "20 years delivering drilling & mechanical courses, trainer guidelines, and competency-based OJT.",
          fa: "۲۰ سال تدریس دوره‌های مکانیک و صنعت حفاری و تدوین دستورالعمل‌های آموزش منتورینگ.",
        },
      },
      {
        title: { en: "Collaborative Execution", fa: "مشارکت در کار تیمی" },
        detail: {
          en: "Cross-functional collaboration across drilling AI teams, subject-matter experts, and training mentors.",
          fa: "همکاری مؤثر در پروژه‌های تیمی هوش مصنوعی، تحلیل گزارشات حفاری و آموزش منتورها.",
        },
      },
    ],
  },

  experience: {
    index: "02",
    eyebrow: { en: "Career Journey", fa: "سوابق و شاخصه‌های کاری" },
    heading: {
      en: "Two Decades of Progressive Leadership & AI Innovation.",
      fa: "مسیر پیشرفت ۲۰ ساله در آموزش صنعتی و پروژه‌های هوش مصنوعی.",
    },
    items: [
      {
        id: "nidc-supervisor",
        period: { en: "Current Role · 1402 Employee of the Year", fa: "سمت فعلی · کارمند نمونه سال ۱۴۰۲" },
        role: {
          en: "Supervisor of Electrical & Mechanical Training & AI Group Member",
          fa: "سرپرست آموزش برق و مکانیک و عضو گروه هوش مصنوعی",
        },
        organization: {
          en: "National Iranian Drilling Company (NIDC)",
          fa: "شرکت ملی حفاری ایران",
        },
        location: { en: "Ahvaz, Iran", fa: "اهواز، ایران" },
        badge: { en: "Leadership & AI", fa: "مدیریت آموزش و هوش مصنوعی" },
        summary: {
          en: "Leading electrical and mechanical training operations while driving applied AI, RAG, and NLP initiatives within NIDC's Artificial Intelligence Group and overseeing national mechanical competency standards.",
          fa: "هدایت آموزش‌های برق و مکانیک و هم‌زمان مشارکت فعال در گروه هوش مصنوعی شرکت ملی حفاری ایران برای توسعه سیستم‌های RAG و چت‌بات‌های تخصصی، در کنار رهبری تدوین استانداردهای ملی مشاغل مکانیک.",
        },
        highlights: {
          en: [
            "Built a Well Control Training Instructor Assistant integrating commercial LLMs with specialized domain RAG and NLP.",
            "Developed an Oil Well Acidizing Q&A Chatbot grounded in NIDC Policy via RAG architecture.",
            "Collaborated on the Drilling Reports Analysis & Q&A system powered by Retrieval-Augmented Generation.",
            "Head of Secretariat for the NIOC \"Mechanical Super-Profession Charter\" defining third-party mechanical training standards across NIOC subsidiaries.",
            "Lead for Mechanical Job Standards at NIDC, Competency-Based Mentoring long-term programs, and trainer mentoring guidelines.",
            "Authored thematic competency booklets for classroom, workshop, mentoring, and OJT learning based on IADC-KSA competencies.",
          ],
          fa: [
            "طراحی و پیاده‌سازی دستیار مربی آموزش کنترل فوران با استفاده از مدل‌های LLM تجاری، RAG تخصصی و NLP.",
            "توسعه چت‌بات پاسخ‌گوی سوالات اسیدکاری نفت بر اساس NIDC Policy مبتنی بر معماری RAG.",
            "همکاری در پروژه تحلیل گزارشات حفاری و پاسخ‌گویی هوشمند به سوالات با استفاده از RAG.",
            "مسئول دبیرخانه تدوین «سند ابرحرفه مکانیک» در شرکت ملی نفت جهت تدوین اسناد فنی و حرفه‌ای آموزش مشاغل ارکان ثالث.",
            "مسئول تدوین استانداردهای مشاغل مکانیک در شرکت ملی حفاری ایران و مسئول طراحی و اجرای دوره بلندمدت شایستگی‌محور به روش منتورینگ.",
            "تدوین کتابچه‌های شایستگی موضوعی (کلاسی، کارگاهی، منتورینگ، OJT) بر اساس شایستگی‌های IADC-KSA و تدوین دستورالعمل آموزش منتورها.",
          ],
        },
        tags: ["RAG", "LangChain", "NLP", "LLMs", "IADC-KSA", "OJT", "Mentoring"],
      },
      {
        id: "nidc-senior-specialist",
        period: { en: "Progression Stage · 20-Year Tenure", fa: "مسیر ارتقا · سابقه ۲۰ ساله" },
        role: {
          en: "Senior Mechanical Training Specialist",
          fa: "کارشناس ارشد آموزش مکانیک",
        },
        organization: {
          en: "National Iranian Drilling Company (NIDC) / NIOC",
          fa: "شرکت ملی حفاری ایران / شرکت ملی نفت",
        },
        location: { en: "Ahvaz, Iran", fa: "اهواز، ایران" },
        summary: {
          en: "Advanced mechanical training curriculum design, competency-based learning frameworks, and technical instruction across drilling and mechanical disciplines.",
          fa: "طراحی برنامه‌های پیشرفته آموزش مکانیک، تدوین نظام‌های یادگیری شایستگی‌محور و تدریس دوره‌های تخصصی مکانیک و صنعت حفاری.",
        },
        highlights: {
          en: [
            "Designed competency-based mentoring training structures aligned with industrial drilling standards.",
            "Taught specialized mechanical engineering and drilling industry courses for operational personnel.",
          ],
          fa: [
            "طراحی آموزش شایستگی‌محور به روش منتورینگ منطبق با نیازهای عملیاتی صنعت حفاری.",
            "تدریس دوره‌های مختلف مکانیک و صنعت حفاری برای نیروهای فنی و عملیاتی.",
          ],
        },
        tags: ["Curriculum Design", "Mechanical Engineering", "Drilling Operations", "Teaching"],
      },
      {
        id: "nioc-specialist",
        period: { en: "Joined 2002 (1381 SH)", fa: "استخدام از ۱۳۸۱" },
        role: {
          en: "Mechanical Training Specialist",
          fa: "کارشناس آموزش مکانیک",
        },
        organization: {
          en: "National Iranian Oil Company (NIOC)",
          fa: "شرکت ملی نفت ایران",
        },
        location: { en: "Iran", fa: "ایران" },
        summary: {
          en: "Began career in NIOC in 1381 SH (2002), establishing foundational expertise in technical training delivery, mechanical systems instruction, and workforce capability development.",
          fa: "آغاز فعالیت رسمی در شرکت ملی نفت ایران از سال ۱۳۸۱ و پایه‌گذاری تجربه گسترده در اجرای دوره‌های تخصصی مکانیک و توانمندسازی فنی.",
        },
        highlights: {
          en: [
            "Delivered core mechanical training programs and hands-on technical workshops.",
            "Built the operational foundation for two decades of training excellence across NIOC and NIDC.",
          ],
          fa: [
            "اجرای دوره‌های پایه و تخصصی آموزش مکانیک و کارگاه‌های فنی.",
            "شکل‌گیری زیربنای ۲۰ سال تجربه تخصصی در نظام آموزش صنعت نفت و حفاری.",
          ],
        },
        tags: ["NIOC", "Mechanical Systems", "Technical Training"],
      },
    ] as ExperienceItem[],
  },

  skills: {
    index: "03",
    eyebrow: { en: "Technical & Domain Stack", fa: "مهارت‌های تخصصی و کامپیوتری" },
    heading: {
      en: "Full-Spectrum Capabilities Across AI Pipelines, Python & Industrial Standards.",
      fa: "ترکیب مهارت‌های مهندسی داده و هوش مصنوعی با استانداردهای صنعت حفاری.",
    },
    groups: [
      {
        id: "ai-rag",
        title: { en: "AI, RAG & NLP Engineering", fa: "هوش مصنوعی، RAG و پردازش زبان" },
        subtitle: {
          en: "Production retrieval architectures, agent workflows, and neural modeling",
          fa: "پیاده‌سازی پایپ‌لاین‌های بازیابی دانش، ایجنت‌ها و یادگیری ماشین",
        },
        icon: "brain",
        items: [
          { name: "LangChain & RAG Pipelines", level: { en: "Proficient / Good", fa: "در حد خوب" } },
          { name: "LangGraph & LangSmith", level: { en: "Familiar", fa: "آشنایی" } },
          { name: "Embeddings & Vector Databases", level: { en: "Familiar", fa: "آشنایی" } },
          { name: "Python NLP & Regex", level: { en: "Intermediate", fa: "در حد متوسط" } },
          { name: "AI-Assisted Coding & Tools", level: { en: "Intermediate", fa: "در حد متوسط" } },
          { name: "Machine Learning & ANN", level: { en: "Ph.D. Research", fa: "پروژه دکتری" } },
        ],
      },
      {
        id: "python-stack",
        title: { en: "Python & Backend Stack", fa: "پایتون و کتابخانه‌های توسعه" },
        subtitle: {
          en: "Data processing, API backends, rapid AI interfaces, and persistence",
          fa: "پردازش داده، ساخت سرویس‌های API، رابط‌های کاربری و پایگاه داده",
        },
        icon: "code",
        items: [
          { name: "Python (Core & Advanced)", level: { en: "Good / Intermediate", fa: "مقدماتی خوب · پیشرفته متوسط" } },
          { name: "FastAPI", level: { en: "Backend APIs", fa: "توسعه API" } },
          { name: "Streamlit", level: { en: "AI Apps & UI", fa: "رابط‌های هوش مصنوعی" } },
          { name: "Pandas & NumPy", level: { en: "Data Analysis", fa: "تحلیل داده" } },
          { name: "SQLite", level: { en: "Embedded DB", fa: "پایگاه داده" } },
        ],
      },
      {
        id: "systems-devops",
        title: { en: "Systems, Environments & DevOps", fa: "سیستم‌ها، شبکه و ابزارهای توسعه" },
        subtitle: {
          en: "Server operations, reproducible environments, and version control",
          fa: "کار تحت سرور، مدیریت محیط‌ها و کنترل نسخه",
        },
        icon: "server",
        items: [
          { name: "Git & GitLab", level: { en: "Proficient", fa: "در حد کافی" } },
          { name: "Conda Environments", level: { en: "Good", fa: "در حد خوب" } },
          { name: "VS Code & Debugging", level: { en: "Intermediate", fa: "در حد متوسط" } },
          { name: "Networking & Server Work", level: { en: "Proficient", fa: "در حد کافی" } },
          { name: "Linux (Ubuntu)", level: { en: "Foundational", fa: "در حد مقدماتی" } },
        ],
      },
      {
        id: "domain-leadership",
        title: { en: "Drilling, Mechanical & Standards", fa: "مهندسی مکانیک، حفاری و استانداردها" },
        subtitle: {
          en: "20+ years industrial training leadership and international competency modeling",
          fa: "دو دهه تجربه آموزش، منتورینگ و تدوین اسناد مرجع صنعت نفت",
        },
        icon: "compass",
        items: [
          { name: "IADC-KSA Competency", level: { en: "Booklet Author", fa: "تدوین کتابچه شایستگی" } },
          { name: "NIOC Super-Profession Charter", level: { en: "Secretariat Lead", fa: "مسئول دبیرخانه" } },
          { name: "Mentoring & OJT Systems", level: { en: "Program Lead", fa: "طراحی و اجرا" } },
          { name: "Well Control & Drilling", level: { en: "Instructor", fa: "تدریس و راهنمایی" } },
        ],
      },
    ] as SkillGroup[],
  },

  education: {
    index: "04",
    eyebrow: { en: "Academic Credentials", fa: "تحصیلات دانشگاهی" },
    heading: {
      en: "Grounded in Mechanical & Aerospace Engineering.",
      fa: "پیشینه علمی در مهندسی مکانیک و هوافضا.",
    },
    items: [
      {
        id: "phd",
        degree: { en: "Ph.D. Candidate", fa: "کاندیدای دکتری" },
        field: { en: "Mechanical Engineering", fa: "مهندسی مکانیک" },
        institution: { en: "Shiraz University of Technology", fa: "دانشگاه صنعتی شیراز" },
        period: { en: "In Progress", fa: "در حال تحصیل" },
        status: { en: "Active Research", fa: "پژوهش فعال" },
        note: {
          en: "Applying Machine Learning and Artificial Neural Networks (ANN) to diagnose structural/mechanical damage using acoustic criteria.",
          fa: "استفاده از یادگیری ماشین و شبکه عصبی مصنوعی در تشخیص آسیب بر اساس معیارهای صوتی.",
        },
      },
      {
        id: "msc",
        degree: { en: "Master of Science (M.Sc.)", fa: "کارشناسی ارشد" },
        field: { en: "Aerospace Engineering", fa: "مهندسی هوافضا" },
        institution: { en: "Amirkabir University of Technology", fa: "دانشگاه صنعتی امیرکبیر" },
        period: { en: "2000 (1379 SH)", fa: "۱۳۷۹" },
        status: { en: "Completed", fa: "فارغ‌التحصیل" },
      },
      {
        id: "bsc",
        degree: { en: "Bachelor of Science (B.Sc.)", fa: "کارشناسی" },
        field: { en: "Mechanical Engineering", fa: "مهندسی مکانیک" },
        institution: { en: "Shahid Chamran University of Ahvaz", fa: "دانشگاه چمران اهواز" },
        period: { en: "1997 (1376 SH)", fa: "۱۳۷۶" },
        status: { en: "Completed", fa: "فارغ‌التحصیل" },
      },
    ] as EducationItem[],
    standardsCallout: {
      label: { en: "Industrial Standards & Frameworks", fa: "استانداردها و چارچوب‌های تخصصی" },
      title: {
        en: "IADC-KSA Competency Framework & NIOC Mechanical Super-Profession Charter",
        fa: "چارچوب شایستگی IADC-KSA و سند ابرحرفه مکانیک شرکت ملی نفت",
      },
      description: {
        en: "Authored thematic competency booklets across classroom, workshop, mentoring, and OJT modalities aligned with IADC-KSA, alongside leading the NIOC secretariat for third-party mechanical training standards.",
        fa: "تدوین کتابچه‌های شایستگی موضوعی برای فرصت‌های یادگیری کلاسی، کارگاهی، منتورینگ و OJT بر اساس IADC-KSA و مسئولیت دبیرخانه تدوین اسناد فنی و حرفه‌ای آموزش مشاغل ارکان ثالث در بخش مکانیک.",
      },
    },
  },

  projects: {
    index: "05",
    eyebrow: { en: "Selected Initiatives & Portfolio", fa: "پروژه‌ها و دستاوردهای شاخص" },
    heading: {
      en: "Applied AI Systems & Industrial Engineering Initiatives.",
      fa: "پروژه‌های هوش مصنوعی کاربردی و اسناد کلان مهندسی.",
    },
    notice: {
      en: "All initiatives below are documented directly from my resume. Public interactive demos and open repositories are being prepared and will be linked here soon.",
      fa: "تمامی پروژه‌های زیر برگرفته از سوابق واقعی رزومه هستند. نسخه‌های نمایشی و مخازن عمومی برخی پروژه‌ها در حال آماده‌سازی است و به‌زودی اضافه خواهد شد.",
    },
    filters: [
      { id: "all", label: { en: "All Initiatives", fa: "همه پروژه‌ها" } },
      { id: "ai", label: { en: "AI & RAG Systems", fa: "هوش مصنوعی و RAG" } },
      { id: "research", label: { en: "Doctoral Research", fa: "پژوهش دکتری" } },
      { id: "standards", label: { en: "Standards & Mentoring", fa: "استانداردها و منتورینگ" } },
    ] as const,
    items: [
      {
        id: "well-control-assistant",
        category: "ai",
        title: {
          en: "Well Control Training Instructor Assistant",
          fa: "دستیار هوشمند مربی آموزش کنترل فوران",
        },
        context: {
          en: "NIDC AI Group · Drilling Safety Training",
          fa: "گروه هوش مصنوعی NIDC · آموزش کنترل فوران",
        },
        description: {
          en: "An AI teaching assistant designed to support well control instructors by combining commercial Large Language Models with a specialized domain RAG pipeline and NLP processing.",
          fa: "دستیار تخصصی برای پشتیبانی از مربیان آموزش کنترل فوران با ترکیب مدل‌های LLM تجاری، پیاده‌سازی پایپ‌لاین RAG تخصصی و پردازش زبان طبیعی (NLP).",
        },
        highlights: {
          en: [
            "Custom domain-specific Retrieval-Augmented Generation pipeline",
            "Integration of commercial LLMs with specialized NLP preprocessing",
            "Built to elevate technical accuracy during critical well-control instruction",
          ],
          fa: [
            "پیاده‌سازی پایپ‌لاین RAG تخصصی متناسب با متون فنی کنترل فوران",
            "بهره‌گیری از مدل‌های LLM تجاری و تکنیک‌های NLP",
            "پشتیبانی از فرآیند آموزش و پاسخ‌گویی دقیق به پرسش‌های تخصصی",
          ],
        },
        tags: ["Commercial LLMs", "Specialized RAG", "NLP", "Python", "LangChain"],
        statusLabel: { en: "Case Study Coming Soon", fa: "جزئیات تکمیلی به‌زودی" },
      },
      {
        id: "acidizing-chatbot",
        category: "ai",
        title: {
          en: "Oil Well Acidizing Policy Chatbot (NIDC Policy RAG)",
          fa: "چت‌بات پاسخ‌گوی سوالات اسیدکاری نفت (NIDC Policy)",
        },
        context: {
          en: "NIDC AI Group · Technical Policy Retrieval",
          fa: "گروه هوش مصنوعی NIDC · اسیدکاری چاه‌های نفت",
        },
        description: {
          en: "A RAG-powered question-answering chatbot engineered to deliver grounded, policy-compliant answers on oil well acidizing procedures directly from NIDC Policy documentation.",
          fa: "چت‌بات هوشمند پاسخ‌گویی به پرسش‌های فنی اسیدکاری نفت، طراحی‌شده بر پایه معماری RAG و مستند به دستورالعمل‌ها و خط‌مشی رسمی NIDC Policy.",
        },
        highlights: {
          en: [
            "Grounded strictly in official NIDC Policy documentation",
            "Vector embedding retrieval for rapid technical policy lookup",
            "Reduces ambiguity when querying operational acidizing guidelines",
          ],
          fa: [
            "استناد دقیق و مستقیم به اسناد و سیاست‌های NIDC Policy",
            "جستجوی معنایی مبتنی بر Embedding و معماری RAG",
            "تسهیل دسترسی مهندسان به ضوابط و دستورالعمل‌های اسیدکاری",
          ],
        },
        tags: ["RAG", "Embeddings", "NIDC Policy", "NLP", "Python"],
        statusLabel: { en: "Demo & Writeup Coming Soon", fa: "دمو و مستندات به‌زودی" },
      },
      {
        id: "drilling-reports-rag",
        category: "ai",
        title: {
          en: "Drilling Reports Analysis & Q&A System",
          fa: "سامانه تحلیل گزارشات حفاری و پاسخ‌گویی هوشمند",
        },
        context: {
          en: "NIDC AI Group · Operational Intelligence",
          fa: "گروه هوش مصنوعی NIDC · تحلیل گزارشات عملیات",
        },
        description: {
          en: "Collaborative AI project enabling structured analysis and natural-language Q&A over technical drilling reports using Retrieval-Augmented Generation.",
          fa: "همکاری در پروژه هوشمند تحلیل گزارشات عملیات حفاری و پاسخ‌گویی به سوالات تخصصی بر بستر معماری RAG و پردازش متن.",
        },
        highlights: {
          en: [
            "Extracts insights and answers operational queries from drilling reports",
            "Applies RAG indexing and Python data pipelines for structured retrieval",
          ],
          fa: [
            "تحلیل گزارشات فنی حفاری و استخراج پاسخ‌های دقیق به زبان طبیعی",
            "استفاده از پایپ‌لاین‌های پایتون، Regex و معماری بازیابی RAG",
          ],
        },
        tags: ["RAG", "Drilling Reports", "Python", "Regex", "Data Analysis"],
        statusLabel: { en: "Case Study Coming Soon", fa: "گزارش پروژه به‌زودی" },
      },
      {
        id: "acoustic-fault-phd",
        category: "research",
        title: {
          en: "Acoustic-Based Damage Diagnosis with Neural Networks",
          fa: "تشخیص آسیب مکانیکی با معیارهای صوتی و شبکه عصبی",
        },
        context: {
          en: "Ph.D. Research · Shiraz University of Technology",
          fa: "پژوهش دکتری · دانشگاه صنعتی شیراز",
        },
        description: {
          en: "Doctoral mechanical engineering research leveraging Machine Learning and Artificial Neural Networks (ANN) to detect and classify mechanical damage from acoustic signatures.",
          fa: "پژوهش دوره دکتری مهندسی مکانیک با به‌کارگیری یادگیری ماشین و شبکه‌های عصبی مصنوعی برای تشخیص و ارزیابی آسیب بر اساس معیارهای صوتی.",
        },
        highlights: {
          en: [
            "Acoustic criteria feature analysis for non-destructive fault detection",
            "Artificial Neural Network modeling and ML experimentation",
          ],
          fa: [
            "تحلیل معیارهای صوتی جهت پایش وضعیت و تشخیص عیب",
            "طراحی و آموزش مدل‌های یادگیری ماشین و شبکه عصبی مصنوعی",
          ],
        },
        tags: ["Machine Learning", "Artificial Neural Networks", "Acoustics", "NumPy", "Python"],
        statusLabel: { en: "Research Summary Coming Soon", fa: "مقاله و نتایج به‌زودی" },
      },
      {
        id: "nioc-iadc-standards",
        category: "standards",
        title: {
          en: "NIOC Mechanical Super-Profession Charter & IADC-KSA Booklets",
          fa: "سند ابرحرفه مکانیک (NIOC) و کتابچه‌های شایستگی IADC-KSA",
        },
        context: {
          en: "NIOC & NIDC · National Technical Standards",
          fa: "شرکت ملی نفت و شرکت ملی حفاری ایران · استانداردسازی",
        },
        description: {
          en: "Led the secretariat formulating technical and vocational training charters for third-party mechanical roles across NIOC companies, alongside authoring IADC-KSA competency booklets and mentoring manuals.",
          fa: "مسئولیت دبیرخانه تدوین اسناد فنی و حرفه‌ای آموزش مشاغل ارکان ثالث مکانیک در مجموعه شرکت ملی نفت و تدوین کتابچه‌های شایستگی و دستورالعمل منتورینگ بر اساس IADC-KSA.",
        },
        highlights: {
          en: [
            "Secretariat Lead for NIOC Mechanical Super-Profession Charter",
            "Thematic competency booklets covering classroom, workshop, mentoring & OJT",
            "Authored official Mentoring Training Guidelines for trainer certification",
          ],
          fa: [
            "تدوین اسناد مرجع مشاغل مکانیک جهت شرکت‌های مجموعه ملی نفت",
            "طراحی فرصت‌های یادگیری کلاسی، کارگاهی، منتورینگ و OJT مبتنی بر IADC-KSA",
            "تدوین دستورالعمل روش آموزش منتورینگ برای تربیت منتورها",
          ],
        },
        tags: ["NIOC Charter", "IADC-KSA", "OJT", "Mentoring", "Job Standards"],
        statusLabel: { en: "Documentation Overview", fa: "معرفی چارچوب" },
      },
    ] as ProjectItem[],
  },

  contact: {
    index: "06",
    eyebrow: { en: "Direct Channels", fa: "اطلاعات تماس" },
    heading: {
      en: "Let's Connect on AI Systems, Training & Engineering.",
      fa: "ارتباط برای همکاری در پروژه‌های هوش مصنوعی، آموزش و مهندسی.",
    },
    subtitle: {
      en: "Available via email, phone, LinkedIn, Telegram, or Aparat. Based in Ahvaz, Iran.",
      fa: "راه‌های ارتباطی مستقیم از طریق ایمیل، تلفن، لینکدین، تلگرام و آپارات.",
    },
    channels: [
      {
        id: "email",
        label: { en: "Email", fa: "ایمیل" },
        value: "m_mazloomi@yahoo.com",
        href: "mailto:m_mazloomi@yahoo.com",
        icon: "mail",
        copyable: true,
      },
      {
        id: "mobile",
        label: { en: "Mobile", fa: "تلفن همراه" },
        value: "0935-895-7775",
        href: "tel:+989358957775",
        icon: "phone",
        copyable: true,
      },
      {
        id: "office",
        label: { en: "Office Phone", fa: "تلفن ثابت" },
        value: "061-34144515",
        href: "tel:+986134144515",
        icon: "building",
      },
      {
        id: "linkedin",
        label: { en: "LinkedIn", fa: "لینکدین" },
        value: "in/majid-mazloumi-555b213b",
        href: "https://www.linkedin.com/in/majid-mazloumi-555b213b/",
        icon: "linkedin",
        external: true,
      },
      {
        id: "telegram",
        label: { en: "Telegram", fa: "تلگرام" },
        value: "t.me/mmazloumi",
        href: "https://t.me/mmazloumi",
        icon: "send",
        external: true,
      },
      {
        id: "aparat",
        label: { en: "Aparat", fa: "آپارات" },
        value: "aparat.com/mmazloumi",
        href: "https://aparat.com/mmazloumi",
        icon: "video",
        external: true,
      },
    ] as ContactChannel[],
  },

  footer: {
    backToTop: { en: "Back to top", fa: "بازگشت به بالا" },
    copyright: {
      en: "Majid Mazloumi. Built from verified career credentials.",
      fa: "مجید مظلومی. تمامی اطلاعات منطبق با رزومه رسمی است.",
    },
  },
};
