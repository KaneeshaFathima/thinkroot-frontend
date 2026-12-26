import { useState } from 'react';

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [showPhoneOptions, setShowPhoneOptions] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  const phoneNumber = '+91 7402640420'; // Replace with main phone number
  const officeNumber = '+91 8925715330'; // Replace with office number later

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const SCRIPT_URL = 'https://script.google.com/macros/s/-1J4HJDzhhGkxcKh9R5DpM23Hi89RXJ1sse02SJWJiSy2omMsMy_tFdrxQ/execAKfycbzc9EZpgX2i';

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sheetName: 'ContactUs',
          ...formData
        })
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <section
      id="ContactUs"
      className="scroll-mt-16 min-h-screen w-full bg-[#F5F0E5] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-8">

        {/* SECTION HEADER */}
        <div className="text-center space-y-2">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#C9AC5B]">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#101D38] tracking-tight">
            Contact ThinkRoot Academy
          </h2>
          <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto font-medium">
            Have questions about our academic programmes or Zumba classes? Reach out to us, and our team will get back to you promptly.
          </p>
        </div>

        {/* MAIN CONTENT GRID: LEFT (INFO) + RIGHT (FORM) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* LEFT COLUMN: CONTACT DETAILS & FOUNDER INFO */}
          <div className="lg:col-span-5 h-full bg-[#101D38] text-white rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-5 border-2 border-[#C9AC5B]/30">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-serif font-bold text-[#C9AC5B] mb-2">
                  We'd Love to Hear From You
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Whether you are looking for 1-on-1 schooling, online classes, practical learning, or kid's fitness programs, ThinkRoot is here to help.
                </p>
              </div>

              {/* FOUNDER & LEAD MENTOR */}
              <div className="bg-white/5 border border-[#C9AC5B]/30 rounded-xl p-3.5 sm:p-4">
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#C9AC5B]">
                  Founder &amp; Lead Mentor
                </span>
                <p className="text-sm sm:text-base font-serif font-bold text-white mt-0.5">
                  Mohammed Muzammil, B.E.
                </p>
                <p className="text-xs sm:text-sm text-gray-300 font-medium mt-0.5">
                  Experienced IB Certified Teacher
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">

              {/* 1. Phone / WhatsApp Option Box */}
              <div
                className="relative group cursor-pointer bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all border border-transparent hover:border-[#C9AC5B]/40"
                onMouseEnter={() => setShowPhoneOptions(true)}
                onMouseLeave={() => setShowPhoneOptions(false)}
                onClick={() => setShowPhoneOptions(!showPhoneOptions)}
              >
                <div className="flex items-start space-x-3.5">
                  <div className="bg-[#C9AC5B]/20 p-2.5 rounded-lg text-[#C9AC5B] text-lg font-bold shrink-0">
                    📞
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C9AC5B]">
                      Phone / WhatsApp (Click / Hover)
                    </h4>
                    <p className="text-sm text-white font-semibold mt-0.5 break-words">
                      +91 7402640420
                    </p>
                  </div>
                </div>

                {/* Hover / Click Options Popup */}
                {showPhoneOptions && (
                  <div className="mt-3 grid grid-cols-2 gap-2 bg-[#1a2d54] p-2 rounded-lg border border-[#C9AC5B]/50 shadow-lg">
                    <a
                      href={`tel:${phoneNumber}`}
                      className="bg-[#C9AC5B] hover:bg-white text-[#101D38] font-bold text-xs py-2 px-3 rounded text-center transition-colors flex items-center justify-center space-x-1"
                    >
                      <span>📞 Dial</span>
                    </a>
                    <a
                      href={`https://wa.me/${phoneNumber.replace('+', '').replace(/\s+/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white font-bold text-xs py-2 px-3 rounded text-center transition-colors flex items-center justify-center space-x-1"
                    >
                      <span>💬 WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>

              {/* 2. Office Phone Number */}
              <div className="flex items-start space-x-3.5 bg-white/5 p-3 rounded-xl border border-transparent hover:border-[#C9AC5B]/40">
                <div className="bg-[#C9AC5B]/20 p-2.5 rounded-lg text-[#C9AC5B] text-lg font-bold shrink-0">
                  🏢
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C9AC5B]">
                    Office Phone Number
                  </h4>
                  <a
                    href={`tel:${officeNumber}`}
                    className="text-sm text-white font-semibold mt-0.5 block hover:text-[#C9AC5B] transition-colors break-words"
                  >
                    +91 8925715330
                  </a>
                </div>
              </div>

              {/* 3. Email (Redirects to Gmail) */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=thinkrooteducation@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-3.5 bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all border border-transparent hover:border-[#C9AC5B]/40"
              >
                <div className="bg-[#C9AC5B]/20 p-2.5 rounded-lg text-[#C9AC5B] text-lg font-bold shrink-0">
                  ✉️
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C9AC5B]">
                    Email Address (Open in Gmail)
                  </h4>
                  <p className="text-sm text-white font-semibold mt-0.5 hover:text-[#C9AC5B] transition-colors break-all">
                    thinkrooteducation@gmail.com
                  </p>
                </div>
              </a>

              {/* 4. Address (Last inside Dark Navy Blue Box) */}
              <div className="flex items-start space-x-3.5 bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all border border-transparent hover:border-[#C9AC5B]/40">
                <div className="bg-[#C9AC5B]/20 p-2.5 rounded-lg text-[#C9AC5B] text-lg font-bold shrink-0">
                  📍
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C9AC5B]">
                    Address
                  </h4>
                  <p className="text-sm text-white font-semibold mt-0.5 leading-snug">
                    132/a2 Patcha Road,<br />
                    Kannankurichi,<br />
                    Salem - 636008
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM OR SUCCESS MESSAGE */}
          <div className="lg:col-span-7 h-full bg-white rounded-2xl shadow-xl p-6 sm:p-8 border-2 border-[#C9AC5B]/40 flex flex-col">

            {submitted ? (
              /* SUCCESS STATE */
              <div className="text-center py-12 space-y-4 my-auto">
                <div className="w-16 h-16 bg-[#101D38] text-[#C9AC5B] rounded-full flex items-center justify-center mx-auto text-3xl shadow-md border-2 border-[#C9AC5B]">
                  ✓
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#101D38]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm sm:text-base text-gray-700 max-w-md mx-auto font-medium leading-relaxed">
                  Thank you, <span className="font-bold text-[#101D38]">{formData.fullName}</span>. We have received your message and will get back to you promptly.
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        subject: 'General Enquiry',
                        message: ''
                      });
                    }}
                    className="bg-[#101D38] text-[#C9AC5B] hover:bg-[#1a2d54] font-bold px-8 py-3 rounded-xl transition-all duration-300 shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              /* CONTACT FORM WITH SLIGHTLY LARGER MESSAGE BOX */
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-5">
                <h3 className="text-2xl font-serif font-bold text-[#101D38] border-b border-gray-200 pb-3.5">
                  Send Us a Message
                </h3>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101D38] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-sm text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101D38] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-sm text-gray-800"
                    />
                  </div>
                </div>

                {/* Email & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101D38] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-sm text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101D38] mb-2">
                      Enquiry Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-sm text-gray-800 bg-white"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Academic Programme">Academic Programme</option>
                      <option value="Practical Learning">Practical Learning</option>
                      <option value="Learning Language">Learning Language</option>
                      <option value="Leaders Circle">Leaders Circle</option>
                      <option value="Zumba Dance">Zumba Dance</option>
                    </select>
                  </div>
                </div>

                {/* Message (Slightly larger box) */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[#101D38] mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message or enquiry details here..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-sm text-gray-800 resize-none"
                  ></textarea>
                </div>

                {/* Centered Submit Button */}
                <div className="mt-5 mb-2 flex justify-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto sm:min-w-[240px] px-10 bg-[#101D38] hover:bg-[#1a2d54] text-[#C9AC5B] font-serif font-bold text-sm sm:text-base py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg uppercase tracking-wider text-center"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}