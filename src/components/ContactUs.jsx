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

  const phoneNumber = '+91 74026440420'; // Replace with main phone number
  const officeNumber = '+91 8925715330'; // Replace with office number later

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', formData);
    setSubmitted(true);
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
            Have questions about our academic tuition or Zumba programs? Reach out to us, and our team will get back to you promptly.
          </p>
        </div>

        {/* MAIN CONTENT GRID: LEFT (INFO) + RIGHT (FORM) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* LEFT COLUMN: CONTACT DETAILS & FOUNDER INFO */}
          <div className="lg:col-span-5 h-full bg-[#101D38] text-white rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6 border-2 border-[#C9AC5B]/30">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-serif font-bold text-[#C9AC5B] mb-2">
                  We'd Love to Hear From You
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium">
                  Whether you are looking for home tuition, online classes, STEM workshops, or kid's fitness programs, ThinkRoot is here to help.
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

            <div className="space-y-4 pt-4 border-t border-white/10">

              {/* Phone / WhatsApp Option Box */}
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
                      href={`https://wa.me/${phoneNumber.replace('+', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white font-bold text-xs py-2 px-3 rounded text-center transition-colors flex items-center justify-center space-x-1"
                    >
                      <span>💬 WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Office Phone Number */}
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
                    +91 8925715330 {/* Replace when you have the number */}
                  </a>
                </div>
              </div>

              {/* Email (Redirects to Gmail) */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@thinkroot.com"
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
                    info@thinkroot.com
                  </p>
                </div>
              </a>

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
              /* CONTACT FORM WITH EVEN VERTICAL RHYTHM */
              <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                <h3 className="text-2xl font-serif font-bold text-[#101D38] border-b border-gray-200 pb-3">
                  Send Us a Message
                </h3>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                    />
                  </div>
                </div>

                {/* Email & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                      Enquiry Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 bg-white"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Academic Tuition">Academic Tuition</option>
                      <option value="Zumba Fitness Class">Zumba Fitness Class</option>
                      <option value="STEM & Robotics">STEM &amp; Robotics</option>
                      <option value="Public Speaking">Public Speaking</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message or enquiry details here..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full bg-[#101D38] hover:bg-[#1a2d54] text-[#C9AC5B] font-serif font-bold text-sm sm:text-base py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg uppercase tracking-wider"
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