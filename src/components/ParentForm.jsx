// src/components/ParentForm.jsx
import { useState } from 'react';

export default function ParentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    selectedClassType: 'Academic', // Academic or Zumba
    parentName: '',
    studentName: '',
    grade: 'Primary or PYP',
    contactNumber: '',
    email: '',
    curriculum: 'CBSE',
    tuitionNeededFor: 'All Subjects',
    specifiedSubjects: '',
    area: '',
    pincode: ''
  });

  const isZumba = formData.selectedClassType === 'Zumba';
  const isOnlySubjects = formData.tuitionNeededFor === 'Only Subjects';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);

 const SCRIPT_URL = 'https://script.google.com/macros/s/-1J4HJDzhhGkxcKh9R5DpM23Hi89RXJ1sse02SJWJiSy2omMsMy_tFdrxQ/execAKfycbzc9EZpgX2i';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const sheetName = formData.selectedClassType === 'Zumba' ? 'ZumbaForm' : 'AcademicForm';

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sheetName,
          ...formData,
        }),
      });

      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong while submitting. Please try again.');
    } finally {
      setLoading(false);
    }
  };
   
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F5F0E5] py-6 px-3 sm:py-10 sm:px-6 lg:px-8 pb-24 sm:pb-10 flex items-center justify-center">
      <div className="max-w-2xl w-full min-w-0 bg-white rounded-2xl shadow-xl border-2 border-[#C9AC5B]/40 p-4 sm:p-10">
        
        {/* ================= SUCCESS RESPONSE SCREEN ================= */}
        {submitted ? (
          <div className="text-center py-8 sm:py-10 space-y-5">
            <div className="w-20 h-20 bg-[#101D38] text-[#C9AC5B] rounded-full flex items-center justify-center mx-auto text-4xl shadow-lg border-2 border-[#C9AC5B]">
              ✓
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#101D38]">
              Your Response Has Been Submitted!
            </h2>
            
            <p className="text-sm sm:text-base text-gray-700 max-w-md mx-auto font-medium leading-relaxed break-words">
              Thank you, <span className="font-bold text-[#101D38]">{formData.parentName}</span>. We have received your enquiry for <span className="font-bold text-[#101D38]">{formData.studentName}</span> ({formData.selectedClassType}). Our ThinkRoot academic coordinator will reach out to you shortly.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => window.close()}
                className="w-full sm:w-auto bg-[#101D38] text-[#C9AC5B] hover:bg-[#1a2d54] font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-md"
              >
                Close Tab
              </button>
              
              <button
                onClick={() => setSubmitted(false)}
                className="w-full sm:w-auto bg-transparent text-[#101D38] border-2 border-[#101D38] hover:bg-[#101D38] hover:text-white font-bold px-6 py-3 rounded-xl transition-all duration-300"
              >
                Submit Another Response
              </button>
            </div>
          </div>
        ) : (
          /* ================= PARENT ENQUIRY FORM ================= */
          <div className="space-y-6 min-w-0">
            
            {/* Form Header */}
            <div className="text-center space-y-1 border-b border-gray-200 pb-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#C9AC5B]">
                THINKROOT ADMISSIONS
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#101D38]">
                Parent Enquiry Form
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 min-w-0">
              
              {/* 1. Classes Selection (Academic / Zumba) */}
              <div className="min-w-0">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1.5">
                  Classes *
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {['Academic', 'Zumba'].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, selectedClassType: type })}
                      className={`py-2.5 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-bold border transition-all ${
                        formData.selectedClassType === type
                          ? 'bg-[#101D38] text-[#C9AC5B] border-[#101D38] shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:border-[#101D38]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Parent Name & Student Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Parent Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent name"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter student name"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* 3. Contact Details (Phone & Email) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Contact Details (Phone) *
                  </label>
                  <input
                    type="tel"
                    name="contactNumber"
                    required
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* CONDITIONAL ACADEMIC FIELDS: Hidden completely when Zumba is selected */}
              {!isZumba && (
                <>
                  {/* Grades Selection */}
                  <div className="min-w-0">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                      Grades *
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 bg-white"
                    >
                      <option value="Primary or PYP">Primary or PYP</option>
                      <option value="Secondary or MYP">Secondary or MYP</option>
                    </select>
                  </div>

                  {/* Curriculum */}
                  <div className="min-w-0">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                      Curriculum *
                    </label>
                    <select
                      name="curriculum"
                      value={formData.curriculum}
                      onChange={handleChange}
                      className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 bg-white"
                    >
                      <option value="CBSE">CBSE</option>
                      <option value="IB">IB</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Tuition Needed For */}
                  <div className="min-w-0">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                      Tuition Needed For *
                    </label>
                    <select
                      name="tuitionNeededFor"
                      value={formData.tuitionNeededFor}
                      onChange={handleChange}
                      className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 bg-white"
                    >
                      <option value="All Subjects">All Subjects</option>
                      <option value="Language Subjects">Language Subjects</option>
                      <option value="All Subjects Except Language">All Subjects Except Language</option>
                      <option value="Only Subjects">Only Subjects</option>
                    </select>
                  </div>

                  {/* SPECIFIED SUBJECTS FIELD (Appears ONLY when "Only Subjects" is selected) */}
                  {isOnlySubjects && (
                    <div className="min-w-0 bg-[#F5F0E5]/60 p-3 rounded-lg border border-[#C9AC5B]/50 transition-all">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                        Specify Subjects Needed *
                      </label>
                      <input
                        type="text"
                        name="specifiedSubjects"
                        required={isOnlySubjects}
                        value={formData.specifiedSubjects}
                        onChange={handleChange}
                        placeholder="e.g. Mathematics, Science, Physics"
                        className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800 bg-white"
                      />
                    </div>
                  )}
                </>
              )}

              {/* Area & Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-gray-200 pt-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Area *
                  </label>
                  <input
                    type="text"
                    name="area"
                    required
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Location / Area"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#101D38] mb-1">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Pincode"
                    className="w-full min-w-0 px-3 sm:px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#C9AC5B] focus:ring-1 focus:ring-[#C9AC5B] text-xs sm:text-sm text-gray-800"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#101D38] hover:bg-[#1a2d54] disabled:opacity-60 text-[#C9AC5B] font-serif font-bold text-sm sm:text-base py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg uppercase tracking-wider"
                 >
                  {loading ? 'Submitting...' : 'Submit'}
               </button>
             </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}