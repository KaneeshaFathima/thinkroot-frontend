import { useState } from 'react';

export default function ResourcesSection() {
  const [selectedClass, setSelectedClass] = useState(null);

  // Official NCERT/CBSE Textbook Portal URL base
  
 const defaultLink = "https://google.com";
  // Class 1 to 12 subject mapping according to CBSE curriculum
  const cbseData = {
    1: [
      { name: 'English', link: defaultLink },
      { name: 'Hindi', link: defaultLink },
      { name: 'Maths', link: defaultLink }
    ],
    2: [
      { name: 'English', link: defaultLink },
      { name: 'Hindi', link: defaultLink },
      { name: 'Maths', link: defaultLink }
    ],
    3: [
      { name: 'English', link: defaultLink },
      { name: 'Hindi', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'Visual Arts', link: defaultLink }
    ],
    4: [
      { name: 'Hindi', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Visual Arts', link: defaultLink }
    ],
    5: [
      { name: 'Hindi', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Visual Arts', link: defaultLink }
    ],
    6: [
      { name: 'Hindi', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'Social Science', link: defaultLink },
      { name: 'Arts', link: defaultLink },
      { name: 'Vocational Education', link: defaultLink }
    ],
    7: [
      { name: 'Hindi', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'Social Science', link: defaultLink },
      { name: 'Arts', link: defaultLink },
      { name: 'Vocational Education', link: defaultLink }
    ],
    8: [
      { name: 'Hindi', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'Social Science', link: defaultLink },
      { name: 'Arts', link: defaultLink },
      { name: 'Vocational Education', link: defaultLink }
    ],
    9: [
      { name: 'Hindi', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Maths', link: defaultLink },
      { name: 'Science', link: defaultLink },
      { name: 'Social Science', link: defaultLink },
      { name: 'Physical Education', link: defaultLink }
    ],
    10: [
      { name: 'Maths', link: defaultLink },
      { name: 'Science', link: defaultLink },
      { name: 'English', link: defaultLink },
      { name: 'Hindi', link: defaultLink },
      { name: 'Social Science', link: defaultLink }
    ],
    11: [
      { name: 'Physics', link: defaultLink },
      { name: 'Chemistry', link: defaultLink },
      { name: 'Mathematics', link: defaultLink },
      { name: 'Biology', link: defaultLink },
      { name: 'English Core', link: defaultLink },
      { name: 'Hindi Core', link: defaultLink },
      { name: 'Computer Science', link: defaultLink },
      { name: 'Accountancy', link: defaultLink },
      { name: 'Business Studies', link: defaultLink },
      { name: 'Economics', link: defaultLink },
      { name: 'Physical Education', link: defaultLink }
    ],
    12: [
      { name: 'Physics', link: defaultLink },
      { name: 'Chemistry', link: defaultLink },
      { name: 'Mathematics', link: defaultLink },
      { name: 'Biology', link: defaultLink },
      { name: 'English Core', link: defaultLink },
      { name: 'Hindi Core', link: defaultLink },
      { name: 'Computer Science', link: defaultLink },
      { name: 'Accountancy', link: defaultLink },
      { name: 'Business Studies', link: defaultLink },
      { name: 'Economics', link: defaultLink },
      { name: 'Physical Education', link: defaultLink }
    ]
  };

  const handleClassClick = (classNum) => {
    setSelectedClass(classNum);
  };

  const closeModal = () => {
    setSelectedClass(null);
  };

  return (
    <section id="resources" className="py-16 bg-cream min-h-screen px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="bg-gold/20 text-navy font-bold text-xs uppercase px-3.5 py-1.5 rounded-full border border-gold/40 tracking-wider">
            Curriculum & Textbooks
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight mt-3">
            CBSE Academic <span className="text-gold">Resources</span>
          </h2>
          <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto font-medium">
            Select your class to explore official textbooks, subject guides, and learning resources.
          </p>
        </div>

        {/* Responsive Grid for Classes 1 to 12 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((classNum) => (
            <button
              key={classNum}
              onClick={() => handleClassClick(classNum)}
              className="bg-navy hover:bg-gold text-white hover:text-navy font-bold py-6 px-4 rounded-xl shadow-md transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center justify-center border-2 border-gold/20 hover:border-navy group"
            >
              <span className="text-xs uppercase tracking-wider text-gold group-hover:text-navy mb-1 font-semibold">
                CBSE
              </span>
              <span className="text-xl sm:text-2xl font-extrabold">
                Class {classNum}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subject Selector Pop-up Modal */}
      {selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative border-2 border-gold/40">
            
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-navy p-2 rounded-full focus:outline-none text-2xl font-bold"
              aria-label="Close modal"
            >
              ✕
            </button>

            {/* Modal Title */}
            <div className="text-center mb-6">
              <span className="bg-gold/20 text-navy font-bold text-xs uppercase px-3 py-1 rounded-full">
                CBSE Curriculum
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                Class {selectedClass} Subjects
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Select a subject to open the textbook resource:
              </p>
            </div>

            {/* Subject Buttons Grid */}
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {cbseData[selectedClass]?.map((subject, idx) => (
                <a
                  key={idx}
                  href={subject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-cream hover:bg-gold/20 text-navy font-bold p-4 rounded-xl border border-gold/30 hover:border-gold transition-all duration-200 group shadow-sm"
                >
                  <span className="text-base sm:text-lg">{subject.name}</span>
                  <span className="text-navy group-hover:translate-x-1 transition-transform duration-200 font-extrabold">
                    →
                  </span>
                </a>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="mt-6 text-center border-t border-gray-100 pt-4">
              <button
                onClick={closeModal}
                className="text-sm text-gray-500 hover:text-navy underline font-medium"
              >
                Back to all classes
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
