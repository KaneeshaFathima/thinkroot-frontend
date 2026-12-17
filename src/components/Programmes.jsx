export default function ProgrammesSection() {
  const programmes = [
    {
      id: "academic-programme",
      title: "Academic Programme",
      subtitle: "Curriculum Focus",
      description: "Focused curriculum support for students.",
      bullets: [
        "IB",
        "IGCSE",
        "CBSE"
      ],
      icon: "👩‍🏫 📚",
      tag: "1-on-1 Schooling"
    },
    {
      id: "practical-learning",
      title: "Practical Learning",
      subtitle: "Real-Time Application",
      description: "Active learning built around real-world use.",
      bullets: [
        "Practical hands-on learning",
        "Real-time application",
        "Applied knowledge"
      ],
      icon: "🧩 🔍",
      tag: "Hands-On"
    },
    {
      id: "learning-language",
      title: "Learning Language",
      subtitle: "Online Language Sessions",
      description: "Interactive online language training.",
      bullets: [
        "Hindi, Tamil & French (Online)",
        "Live interactive sessions",
        "Speaking, reading & writing fluency"
      ],
      icon: "🗣️ 🌍",
      tag: "Online Languages"
    },
    {
      id: "leaders-circle",
      title: "Leaders Circle",
      subtitle: "Voice & Leadership",
      description: "Building confidence and collaborative skills.",
      bullets: [
        "Public speaking & debate",
        "Clear expression & confidence",
        "Collaborative leadership"
      ],
      icon: "🎙️ 🤝",
      tag: "Leadership"
    },
    {
      id: "zumba-dance",
      title: "Zumba Dance",
      subtitle: "Movement & Energy",
      description: "Dynamic fitness through rhythm and motion.",
      bullets: [
        "High-energy movement & rhythm",
        "Fitness, agility & coordination",
        "Active group sessions"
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

        {/* 2. TOP ROW: 3 CARDS ON DESKTOP, STACKED ON MOBILE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
          <ProgrammeCard item={programmes[0]} />
          <ProgrammeCard item={programmes[1]} />
          <ProgrammeCard item={programmes[2]} />
        </div>

        {/* 3. BOTTOM ROW: 2 CARDS CENTERED ON DESKTOP, STACKED ON MOBILE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto w-full">
          <ProgrammeCard item={programmes[3]} />
          <ProgrammeCard item={programmes[4]} />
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