

export default function ProgrammesSection() {
  const programmes = [
    {
      id: "academic-studio",
      title: "Academic Studio",
      subtitle: "Home, In-Person & Online Tuition",
      description: "ThinkRoot helps students achieve high grades with personalized tutoring (Std 1st - 10th).",
      bullets: [
        "Personalized Learning Plans",
        "Home, In-Person & Online Tuition",
        "Std 1st - 10th Tutoring",
        "Exam Prep & Homework Guidance"
      ],
      icon: "👩‍🏫 📚",
      tag: "Classroom & 1-on-1"
    },
    {
      id: "innovation-lab",
      title: "Innovation Lab",
      subtitle: "STEM, Coding & Robotics for Kids",
      description: "Fostering digital fluency through hands-on STEM and coding classes for primary & secondary.",
      bullets: [
        "Beginner & Intermediate Coding",
        "Robotics Assembly & Problem-Solving",
        "Practical STEM Experiments",
        "Logic & Analytical Skill Building"
      ],
      icon: "🤖 💻",
      tag: "Robotics & STEM"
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

        {/* 3. BOTTOM ROW: 2 CARDS CENTERED */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto w-full">
          <ProgrammeCard item={programmes[3]} />
          <ProgrammeCard item={programmes[1]}  />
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
          <span className="text-3xl mb-1 transition-transform duration-300 group-hover:scale-110">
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