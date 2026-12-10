import { useState, useEffect } from 'react';
// Import your logo image from assets
import logo from '../assets/thinkroot-logo.png';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home'); // 👈 Default is strictly Home

  // Automatically update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      // If user is at the top of the page, force 'home' to be active by default
      if (window.scrollY < 50) {
        setActiveSection('home');
        return;
      }

      const sections = ['home', 'programmes', 'resources', 'contactus'];
      const scrollPosition = window.scrollY + 120; // Offset for navbar height

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Precise smooth scroll handler with navbar height offset
  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveSection(id);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 85; // Accounts for the sticky header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Helper for dynamic active link styling
  const getLinkStyle = (id) => {
    const base = "transition-colors pb-1 ";
    return activeSection === id
      ? `${base} text-gold border-b-2 border-gold font-bold`
      : `${base} text-gray-100 hover:text-gold`;
  };

  return (
    <header className="bg-navy text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* 1. Brand Logo & Name */}
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="flex items-center space-x-3 group">
          <img 
            src={logo} 
            alt="ThinkRoot Logo" 
            className="h-10 md:h-12 w-auto object-contain" 
          />
          <span className="text-xl md:text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors">
            Think<span className="text-gold hover:text-cream">Root</span>
          </span>
        </a>

        {/* 2. Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7 text-base font-semibold whitespace-nowrap">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={getLinkStyle('home')}>
            Home
          </a>
          <a href="/enquiry" target="_blank" rel="noopener noreferrer" className="text-gray-100 hover:text-gold transition-colors pb-1">
            Classes
          </a>
          <a href="#programmes" onClick={(e) => handleNavClick(e, 'programmes')} className={getLinkStyle('programmes')}>
            Programmes
          </a>
          <a href="#resources" onClick={(e) => handleNavClick(e, 'resources')} className={getLinkStyle('resources')}>
            Resources
          </a>
          <a href="#ContactUs" onClick={(e) => handleNavClick(e, 'ContactUs')} className={getLinkStyle('contactus')}>
            Contact Us
          </a>
        </nav>

        {/* 3. Right Action Area */}
        <div className="flex items-center space-x-3 md:space-x-4">
          
          {/* CTA Button */}
          <div className="hidden sm:block">
            <a 
              href="/enquiry" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gold text-navy font-bold px-5 py-2.5 rounded-lg text-base hover:bg-opacity-90 shadow-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap inline-block"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-200 hover:text-gold focus:outline-none p-2 rounded-md hover:bg-navy-light"
            aria-label="Toggle Menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* 4. Mobile & Tablet Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-navy/95 backdrop-blur-md border-t border-gold/20 px-6 py-6 space-y-5 shadow-2xl transition-all duration-300 ease-in-out">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={`block font-semibold py-1.5 text-base tracking-wide border-b border-gray-800/60 ${activeSection === 'home' ? 'text-gold font-bold' : 'text-gray-200'}`}>
            Home
          </a>
          <a href="/enquiry" target="_blank" rel='noopener noreferrer' onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-200 hover:text-gold py-1.5 text-base transition-colors border-b border-gray-800/60">
            Classes
          </a>
          <a href="#programmes" onClick={(e) => handleNavClick(e, 'programmes')} className={`block py-1.5 text-base transition-colors border-b border-gray-800/60 ${activeSection === 'programmes' ? 'text-gold font-bold' : 'text-gray-200'}`}>
            Programmes
          </a>
          <a href="#resources" onClick={(e) => handleNavClick(e, 'resources')} className={`block py-1.5 text-base transition-colors border-b border-gray-800/60 ${activeSection === 'resources' ? 'text-gold font-bold' : 'text-gray-200'}`}>
            Resources
          </a>
          <a href="#ContactUs" onClick={(e) => handleNavClick(e, 'ContactUs')} className={`block py-1.5 text-base transition-colors ${activeSection === 'contactus' ? 'text-gold font-bold' : 'text-gray-200'}`}>
            Contact Us
          </a>
          
          <div className="pt-3 sm:hidden">
            <a 
              href="/enquiry" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full bg-gold text-navy font-bold px-5 py-3 rounded-xl hover:bg-opacity-90 shadow-lg text-center transition-all"
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}