

export default function HeroSection() {
  const frameworkItems = [
    {
      letter: "B",
      title: "Build Knowledge",
      description: "Structured knowledge & creative learning."
    },
    {
      letter: "E",
      title: "Explore Ideas",
      description: "Challenging opportunities for student development."
    },
    {
      letter: "S",
      title: "Shape Character",
      description: "Character development & values-driven growth."
    },
    {
      letter: "T",
      title: "Transform Potential",
      description: "Lifelong benefits & personalized transformation."
    }
  ];

  return (
    <section className="min-h-[calc(100vh-4.5rem)] w-full bg-[#F5F0E5] flex flex-col items-center justify-between px-4 sm:px-8 py-3 overflow-hidden">
      
      {/* 1. MAIN HERO HEADINGS */}
      <div className="text-center space-y-0.5 max-w-4xl">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-extrabold text-[#101D38] tracking-tight">
          Rooted in Learning. Rising to Lead.
        </h1>
        <p className="text-base sm:text-lg font-bold text-[#C9AC5B]">
          More Than Tuition. A Foundation for Life.
        </p>
        <p className="text-xs sm:text-sm text-[#101D38] font-semibold">
          ThinkRoot helps students discover their potential.
        </p>
      </div>

      {/* 2. BRAND PHILOSOPHY & VISION / MISSION */}
      <div className="text-center space-y-2 max-w-4xl w-full">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9AC5B]">
            OUR BRAND PHILOSOPHY
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#101D38] mt-0.5">
            Strong Roots. Thoughtful Minds. Brighter Futures.
          </h2>
          <p className="text-sm sm:text-base text-[#101D38] font-medium max-w-2xl mx-auto pt-0.5 leading-snug">
            ThinkRoot is an intentional academy dedicated to nurturing students through balanced cognitive development and creative learning.
          </p>
        </div>

        {/* Vision & Mission Cards with Inverting Hover Transitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-3xl mx-auto pt-1">
          
          {/* OUR VISION CARD:
              Initial: Navy Blue background (#101D38), Gold title, White text
              Hover: White background, Black title, Black text */}
          <div className="group bg-[#101D38] text-white p-4 rounded-xl text-left border-2 border-[#C9AC5B]/40 shadow-md transition-all duration-300 ease-in-out hover:bg-white hover:border-[#101D38] hover:shadow-xl cursor-pointer">
            <h3 className="text-base sm:text-lg font-serif font-bold text-[#C9AC5B] flex items-center gap-2 mb-1 transition-colors duration-300 group-hover:text-[#101D38]">
              <span className="inline-block text-xl transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-6">
                👁️
              </span> 
              <span>Our Vision</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#E0E6F0] leading-snug font-normal transition-colors duration-300 group-hover:text-black">
              To be a transformative educational academy empowering young minds with critical thinking and leadership.
            </p>
          </div>

          {/* OUR MISSION CARD:
              Initial: White background, Navy Blue title (#101D38), Black text
              Hover: Navy Blue background (#101D38), Gold title, White text */}
          <div className="group bg-white text-black p-4 rounded-xl text-left border-2 border-[#C9AC5B]/40 shadow-md transition-all duration-300 ease-in-out hover:bg-[#101D38] hover:border-[#C9AC5B] hover:shadow-xl cursor-pointer">
            <h3 className="text-base sm:text-lg font-serif font-bold text-[#101D38] flex items-center gap-2 mb-1 transition-colors duration-300 group-hover:text-[#C9AC5B]">
              <span className="inline-block text-xl transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-6">
                🎯
              </span> 
              <span>Our Mission</span>
            </h3>
            <p className="text-xs sm:text-sm text-black leading-snug font-normal transition-colors duration-300 group-hover:text-[#E0E6F0]">
              To deliver personalized tutoring, hands-on STEM, and confidence-building skills in an inspiring environment.
            </p>
          </div>

        </div>
      </div>

      {/* 3. BEST GROWTH FRAMEWORK CARD */}
      <div className="max-w-4xl w-full">
        <div className="bg-[#101D38] text-white p-4 sm:p-5 rounded-2xl shadow-xl border-2 border-[#C9AC5B]/40">
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#C9AC5B] mb-2 border-b border-[#C9AC5B]/30 pb-1.5">
            BEST Growth Framework
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
            {frameworkItems.map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <span className="text-2xl sm:text-3xl font-serif font-extrabold text-[#C9AC5B] leading-none shrink-0">
                  {item.letter}
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-serif font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#E0E6F0] leading-tight mt-0.5 font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}