export default function ProgrammesSection() {
  const programmes = [
    {
      id: "academic-programme",
      title: "Academic Programme",
      subtitle: "IB, CBSE, ICSE & IGCSE Curriculum",
      description: "Personalized learning support tailored to IB, CBSE, ICSE, and IGCSE standards with regular feedback.",
      bullets: [
        "IB, CBSE, ICSE & IGCSE Curriculum Support",
        "Personalized Learning Plans",
        "Regular Progress & Feedback Sessions",
        "1-on-1 Focused Mentorship"
      ],
      icon: "1-1",
      tag: "1-on-1 Tutoring"
    },
    {
      id: "practical-learning",
      title: "Practical Learning",
      subtitle: "Real-Time Concept Understanding",
      description: "Tutors guide students through real-time learning by demonstrating ideas with tangible objects so concepts click naturally.",
      bullets: [
        "Real-Time Concept Demonstrations",
        "Hands-On Learning With Physical Objects",
        "Interactive Step-by-Step Explanations",
        "Stronger Retention Through Visual & Tactile Practice"
      ],
      icon: "🧩 🔍",
      tag: "Real-Time Learning"
    },
    {
      id: "leaders-circle",
      title: "Leaders Circle",
      subtitle: "Public Speaking & Character",
      description: "Building confidence, articulation, and ethical leadership skills through youth workshops.",
      bullets: [
        "Public Speaking & Debate Techniques",
        "Articulation & Persuasion Training",
        "Teamwork & Collaborative Projects",
        "Ethics & Leadership Growth"
      ],
      icon: "🎙️ 🤝",
      tag: "Public Speaking & Debate"
    },
    {
      id: "holiday-academy",
      title: "Holiday Academy",
      subtitle: "Specialized Workshops & Creativity",
      description: "Keeping children engaged during school breaks with creative and active group sessions.",
      bullets: [
        "School Break Enrichment Programs",
        "Arts, Crafts & Creativity Sessions",
        "Wellness & Team Group Activities",
        "Talent Showcases & Exhibitions"
      ],
      icon: "🎨 🏖️",
      tag: "Camps & Creative Arts"
    },
    {
      id: "zumba-dance",
      title: "Zumba Dance",
      subtitle: "Active Fitness & Joyful Movement",
      description: "Energizing young bodies with fun, high-energy dance routines to promote physical fitness.",
      bullets: [
        "High-Energy Kid-Friendly Routines",
        "Coordination & Balance Training",
        "Cardiorespiratory & Physical Fitness",
        "Music Appreciation & Social Interaction"
      ],
      icon: "💃 🎶",
      tag: "Fitness & Rhythm"
    },
    {
      id: "learning-language",
      title: "Learning Language",
      subtitle: "Online Hindi, Tamil & French Classes",
      description: "Interactive online language sessions in Hindi, Tamil, and French focused on speaking, reading, and everyday fluency.",
      bullets: [
        "Online Hindi, Tamil & French Classes",
        "Speaking, Listening, Reading & Writing Practice",
        "Structured Vocabulary & Grammar Guidance",
        "Live Interactive Online Sessions"
      ],
      icon: "🗣️ 🌍",
      tag: "Online Languages"
    }
  ];

  return (
    <section id="programmes" className="min-h-[calc(100vh-4.5rem)] w-full bg-[#F5F0E5] flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-3 overflow-y-auto">
      <div className="max-w-7xl mx-auto w-full flex flex-col justify-center space-y-3 my-auto">
        
        {/* 1. HEADLINE WITH TIGHTER SPACING */}
        <div className="text-center space-y-1">
          <span className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-[#C9AC5B]">
            OUR PROGRAMMES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#101D38] tracking-tight">
            Empowering Young Minds Across All Pillars
          </h2>
        </div>

        {/* 2. TOP ROW: 3 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          <ProgrammeCard item={programmes[0]} />
          <ProgrammeCard item={programmes[4]} />
          <ProgrammeCard item={programmes[2]} />
        </div>

        {/* 3. BOTTOM ROW: 3 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          <ProgrammeCard item={programmes[3]} />
          <ProgrammeCard item={programmes[1]} />
          <ProgrammeCard item={programmes[5]} />
        </div>

      </div>
    </section>
  );
}

// REUSABLE CARD WITH LARGER BOX PADDING AND BIGGER TEXT
function ProgrammeCard({ item, isFeatured = false }) {
  return (
    <div className={`group p-3.5 sm:p-4 rounded-xl bg-white border-2 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md ${
      isFeatured ? 'border-[#C9AC5B] shadow-sm' : 'border-[#101D38]/15 hover:border-[#101D38] shadow-sm'
    }`}>
      
      <div className="grid grid-cols-12 gap-3 items-center">
        
        {/* Left Side: Icon Tag */}
        <div className="col-span-4 sm:col-span-3 bg-[#F5F0E5] border border-[#C9AC5B]/40 rounded-lg p-3 flex flex-col items-center justify-center text-center h-full">
          <span className="text-2xl sm:text-3xl font-extrabold text-[#101D38] mb-1 transition-transform duration-300 group-hover:scale-110">
            {item.icon}
          </span>
          <span className="text-[11px] sm:text-xs font-bold text-[#101D38] leading-tight">
            {item.tag}
          </span>
        </div>

        {/* Right Side: Larger, Readable Text */}
        <div className="col-span-8 sm:col-span-9 space-y-1">
          <div>
            <h3 className="text-base sm:text-lg font-serif font-bold text-[#101D38] leading-tight">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm font-bold text-[#C9AC5B] leading-tight">
              {item.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-gray-700 font-medium leading-tight">
            {item.description}
          </p>

          <ul className="space-y-1 pt-0.5">
            {item.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start text-xs sm:text-sm text-gray-800 font-semibold leading-tight">
                <span className="text-[#C9AC5B] font-bold mr-1.5 shrink-0">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}