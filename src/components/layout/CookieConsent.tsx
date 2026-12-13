'use client';

import React, { useState, useEffect } from 'react';

export const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // always required
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    try {
      const consent = localStorage.getItem('eh_cookie_consent');
      if (!consent) {
        setShowBanner(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem('eh_cookie_consent', JSON.stringify({ essential: true, analytics: true, marketing: true, timestamp: new Date().toISOString() }));
    } catch {}
    setShowBanner(false);
    setShowPreferences(false);
  };

  const handleRejectAll = () => {
    try {
      localStorage.setItem('eh_cookie_consent', JSON.stringify({ essential: true, analytics: false, marketing: false, timestamp: new Date().toISOString() }));
    } catch {}
    setShowBanner(false);
    setShowPreferences(false);
  };

  const handleSavePreferences = () => {
    try {
      localStorage.setItem('eh_cookie_consent', JSON.stringify({ ...preferences, essential: true, timestamp: new Date().toISOString() }));
    } catch {}
    setShowBanner(false);
    setShowPreferences(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="UK GDPR & Privacy Cookie Consent Banner"
      className="fixed bottom-0 left-0 w-full z-50 p-4 sm:p-6 bg-[#ffffff]/95 backdrop-blur-xl border-t border-[#0072bc]/30 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-[#0072bc] text-[20px]">cookie</span>
            <h4 className="font-headline text-[16px] font-bold text-[#090d16]">
              Privacy & Cookie Consent (UK GDPR / PECR)
            </h4>
          </div>
          <p className="font-title text-[13px] text-[#64748b] leading-relaxed max-w-4xl">
            EduHeaven London Academy uses necessary cookies for secure session authentication, video player state, and checkout order processing. We also use privacy-first analytics to evaluate curriculum engagement under UK GDPR. You may accept all cookies, reject optional cookies, or tailor your preferences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowPreferences(!showPreferences)}
            className="px-4 py-2 border border-[#cbd5e1] text-[#334155] hover:text-[#0072bc] hover:border-[#0072bc] font-title text-[13px] transition-colors"
          >
            Manage Preferences
          </button>
          <button
            type="button"
            onClick={handleRejectAll}
            className="px-4 py-2 border border-[#cbd5e1] text-[#334155] hover:text-[#0072bc] hover:border-[#0072bc] font-title text-[13px] transition-colors"
          >
            Reject Optional
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="px-5 py-2 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-md"
          >
            Accept All
          </button>
        </div>
      </div>

      {showPreferences && (
        <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-[#e2e8f0] grid grid-cols-1 md:grid-cols-3 gap-6 text-[13px] font-title">
          <div className="p-3 bg-[#f5f9fe] border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[#090d16]">Strictly Essential</span>
              <span className="text-[11px] text-[#0072bc] font-bold uppercase">Always Active</span>
            </div>
            <p className="text-[#64748b] text-[12px]">
              Required for secure sign-in, CSRF tokens, cart storage, and course player progress.
            </p>
          </div>

          <div className="p-3 bg-[#f5f9fe] border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[#090d16]">Performance Analytics</span>
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                className="w-4 h-4 accent-[#0072bc]"
              />
            </div>
            <p className="text-[#64748b] text-[12px]">
              Helps us monitor curriculum completion rates, player buffering, and Core Web Vitals.
            </p>
          </div>

          <div className="p-3 bg-[#f5f9fe] border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[#090d16]">Functional & Marketing</span>
              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                className="w-4 h-4 accent-[#0072bc]"
              />
            </div>
            <p className="text-[#64748b] text-[12px]">
              Enables personalized course recommendations and campus event invitations.
            </p>
          </div>

          <div className="md:col-span-3 flex justify-end">
            <button
              type="button"
              onClick={handleSavePreferences}
              className="px-6 py-2 bg-[#e2e8f0] text-[#090d16] hover:bg-[#0072bc] hover:text-[#ffffff] font-title font-semibold text-[13px] transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
