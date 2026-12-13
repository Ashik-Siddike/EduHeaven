'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    discipline: 'Technology & Cloud',
    enquiryType: 'Postgraduate Diploma Enrolment',
    message: '',
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.consent) {
      setSubmitted(true);
    }
  };

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#e2e8f0] pb-8 mb-12">
          <span className="font-title text-[11px] font-bold text-[#0072bc] tracking-widest uppercase block mb-2">
            Admissions Senate &amp; Campus Office
          </span>
          <h1 className="font-headline text-[32px] sm:text-[44px] font-bold text-[#090d16] mb-3">
            Contact &amp; Campus Admissions
          </h1>
          <p className="font-body text-[16px] text-[#334155] max-w-3xl leading-relaxed">
            Connect directly with our London admissions tutors, schedule a confidential campus consultation, or request corporate team syllabus briefings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-[#f5f9fe] border border-[#e2e8f0] p-8 lg:p-10 shadow-2xl">
            <h2 className="font-headline text-[22px] font-bold text-[#090d16] mb-6">
              Executive Admissions Consultation
            </h2>

            {submitted ? (
              <div className="p-8 bg-[#f8fcff] border border-[#0072bc] text-center">
                <span className="material-symbols-outlined text-[#0072bc] text-[48px] mb-3">
                  check_circle
                </span>
                <h3 className="font-headline text-[20px] font-bold text-[#090d16] mb-2">
                  Enquiry Dispatched Successfully
                </h3>
                <p className="font-body text-[14px] text-[#64748b] max-w-md mx-auto mb-4">
                  A Senior Admissions Fellow from our Canary Wharf office will review your enquiry and respond within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-[13px] font-title">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#64748b] mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#64748b] mb-1">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#64748b] mb-1">Work Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#64748b] mb-1">Contact Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 7911 123456"
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#64748b] mb-1">Academic Discipline</label>
                    <select
                      value={formData.discipline}
                      onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    >
                      <option value="Technology & Cloud">Technology &amp; Cloud (AWS/Azure)</option>
                      <option value="Cyber Security">Cyber Defense &amp; Threat Intelligence</option>
                      <option value="FinTech & AI">FinTech &amp; Algorithmic Capital Markets</option>
                      <option value="Executive Leadership">Executive C-Suite Technology Leadership</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#64748b] mb-1">Enquiry Nature</label>
                    <select
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                    >
                      <option value="Postgraduate Diploma Enrolment">Postgraduate Diploma Enrolment</option>
                      <option value="Corporate L&D Team Seats">Corporate L&amp;D Team Seats</option>
                      <option value="Klarna / Sponsorship Funding">Klarna / Employer Sponsorship</option>
                      <option value="Academic Advisory">Speak with Faculty Advisor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#64748b] mb-1">Consultation Details &amp; Questions</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your background, career targets, or corporate team requirements..."
                    className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1]/60 text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="w-4 h-4 mt-0.5 accent-[#0072bc]"
                    />
                    <span className="text-[12px] text-[#64748b] leading-relaxed">
                      I consent to EduHeaven London Academy contacting me regarding admissions under the UK Data Protection Act 2018 &amp; Privacy Policy.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg"
                >
                  Submit Admissions Request
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Campus Details & Transit Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-8">
              <h3 className="font-headline text-[18px] font-bold text-[#090d16] mb-4 pb-2 border-b border-[#e2e8f0]">
                Canary Wharf Campus Location
              </h3>
              <div className="space-y-4 text-[14px] font-title text-[#334155]">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0 mt-0.5">location_on</span>
                  <div>
                    <strong className="text-[#090d16] block">Canary Wharf Tower</strong>
                    <span>Level 38, 1 Canada Square, London E14 5AB</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0">mail</span>
                  <span>admissions@eduheaven.ac.uk</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0">call</span>
                  <span>+44 (0) 20 7946 0912</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0">schedule</span>
                  <span>Monday – Friday: 08:30 – 18:30 GMT</span>
                </div>
              </div>
            </div>

            <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-8">
              <h3 className="font-headline text-[18px] font-bold text-[#090d16] mb-4 pb-2 border-b border-[#e2e8f0]">
                Transit &amp; Campus Access
              </h3>
              <ul className="space-y-3 text-[13px] font-title text-[#64748b]">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px] shrink-0">train</span>
                  <span><strong>Elizabeth Line:</strong> Canary Wharf Station (4-min walk)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px] shrink-0">subway</span>
                  <span><strong>Jubilee Line:</strong> Canary Wharf Underground (2-min walk)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#0072bc] text-[18px] shrink-0">tram</span>
                  <span><strong>DLR:</strong> Heron Quays / Canary Wharf DLR Stations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
