'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatGBP } from '@/lib/utils';

export default function BusinessTrainingPage() {
  const [seatCount, setSeatCount] = useState<number>(25);
  const [organisationName, setOrganisationName] = useState('Barclays Technology Europe');
  const [contactName, setContactName] = useState('Sarah Jenkins, VP Engineering');
  const [contactEmail, setContactEmail] = useState('sarah.jenkins@barclays.com');
  const [selectedTrack, setSelectedTrack] = useState('Blended Multi-Discipline Enterprise Mix');
  const [showInvoiceModal, setShowInvoiceModal] = useState<boolean>(false);
  const [showOktaModal, setShowOktaModal] = useState<boolean>(false);

  // Dynamic pricing calculation based on volume
  const getPerSeatPrice = (seats: number) => {
    if (seats >= 150) return 812; // 35% discount
    if (seats >= 50) return 937;  // 25% discount
    if (seats >= 15) return 1062; // 15% discount
    return 1250;                 // standard base
  };

  const getDiscountPercent = (seats: number) => {
    if (seats >= 150) return 35;
    if (seats >= 50) return 25;
    if (seats >= 15) return 15;
    return 0;
  };

  const perSeat = getPerSeatPrice(seatCount);
  const discountPct = getDiscountPercent(seatCount);
  const subtotal = seatCount * perSeat;
  const vat = subtotal * 0.20;
  const grandTotal = subtotal + vat;

  const invoiceNumber = `PRO-2026-EH-${seatCount}SEATS`;
  const invoiceDate = '25 November 2026';
  const paymentDue = '25 December 2026 (Net 30)';

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen pb-24">
      {/* 1. TOP HERO BANNER */}
      <section className="relative w-full bg-[#f8fcff] border-b border-[#e2e8f0] py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0072bc]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 lg:px-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] font-title text-[#64748b] mb-4">
            <Link href="/" className="hover:text-[#0072bc]">Home</Link>
            <span>/</span>
            <span className="text-[#0072bc]">Corporate &amp; Enterprise Training</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#f5f9fe] border border-[#0072bc]/40 text-[#0072bc] font-title text-[11px] font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-[#0072bc] rounded-full animate-ping" />
            <span>UK Apprenticeship Levy &amp; Corporate CPD Compliant • Canary Wharf</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <h1 className="font-headline text-[36px] sm:text-[48px] font-bold text-[#090d16] mb-6 leading-tight">
                Accelerate Enterprise Engineering with <span className="gold-gradient-text">Regulated UK Level 7</span> Qualifications
              </h1>
              <p className="font-body text-[16px] sm:text-[18px] text-[#334155] leading-relaxed mb-8 max-w-3xl">
                Upskill technical teams from 5 to 500+ seats. Fully accredited by Ofqual, tailored UK PRA resilience syllabi, zero-billing liability AWS/Azure sandbox environments, and automated corporate Okta SCIM 2.0 provisioning.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#seats-calculator"
                  className="px-6 py-3.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                  <span>Launch Seats Configurator</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowOktaModal(true)}
                  className="px-6 py-3.5 border border-[#0072bc] text-[#0072bc] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#0072bc]/10 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                  <span>Inspect Okta SCIM 2.0 Ingress</span>
                </button>
              </div>
            </div>

            {/* Client Marquee */}
            <div className="lg:col-span-4 bg-[#f5f9fe] border border-[#e2e8f0] p-6 shadow-2xl">
              <span className="font-title text-[11px] font-bold text-[#64748b] uppercase tracking-wider block mb-4">
                Trusted by Engineering Leadership At:
              </span>
              <div className="space-y-3 font-title text-[14px] text-[#090d16]">
                <div className="p-3 bg-[#ffffff] border border-[#e2e8f0] flex items-center justify-between">
                  <span>Barclays Capital</span>
                  <span className="text-[#0072bc] text-xs font-mono">150 Seats</span>
                </div>
                <div className="p-3 bg-[#ffffff] border border-[#e2e8f0] flex items-center justify-between">
                  <span>HSBC Global Cloud</span>
                  <span className="text-[#0072bc] text-xs font-mono">220 Seats</span>
                </div>
                <div className="p-3 bg-[#ffffff] border border-[#e2e8f0] flex items-center justify-between">
                  <span>Standard Chartered</span>
                  <span className="text-[#0072bc] text-xs font-mono">85 Seats</span>
                </div>
                <div className="p-3 bg-[#ffffff] border border-[#e2e8f0] flex items-center justify-between">
                  <span>London Stock Exchange Group</span>
                  <span className="text-[#0072bc] text-xs font-mono">110 Seats</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SEATS CONFIGURATOR & PRICING SLIDER */}
      <section id="seats-calculator" className="max-w-7xl mx-auto px-5 lg:px-12 py-16">
        <div className="border-b border-[#e2e8f0] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-title text-[11px] font-bold text-[#0072bc] tracking-widest uppercase block mb-1">
              B2B Enterprise Pricing Engine
            </span>
            <h2 className="font-headline text-[28px] sm:text-[38px] font-bold text-[#090d16]">
              Interactive Team Seats &amp; Curriculum Configurator
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowInvoiceModal(true)}
            className="px-6 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg flex items-center gap-2 shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">receipt_long</span>
            <span>Generate Official Pro-Forma Invoice</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Configurator Controls */}
          <div className="lg:col-span-8 bg-[#f5f9fe] border border-[#e2e8f0] p-8 shadow-2xl">
            {/* Seat Slider */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-headline text-[20px] font-bold text-[#090d16]">
                    Select Cohort Seat Capacity
                  </h3>
                  <p className="font-title text-[13px] text-[#64748b]">
                    Drag to adjust candidate seats from 5 to 500 engineering staff.
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-headline text-[36px] font-black text-[#0072bc] block leading-none">
                    {seatCount}
                  </span>
                  <span className="font-title text-[11px] font-bold text-[#64748b] uppercase">
                    Staff Seats
                  </span>
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={250}
                step={5}
                value={seatCount}
                onChange={(e) => setSeatCount(parseInt(e.target.value, 10))}
                className="w-full h-3 bg-[#f8fcff] rounded-lg appearance-none cursor-pointer accent-[#0072bc]"
              />

              <div className="flex justify-between text-[11px] font-title text-[#64748b] mt-2">
                <span>5 Seats (Min)</span>
                <span>50 Seats (25% Off)</span>
                <span>150+ Seats (35% Tier)</span>
                <span>250 Seats (Enterprise)</span>
              </div>
            </div>

            {/* Curriculum Track Selection */}
            <div className="mb-8">
              <h4 className="font-headline text-[16px] font-bold text-[#090d16] mb-3">
                Curriculum Focus or Multi-Track Blend
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] font-title">
                {[
                  'Blended Multi-Discipline Enterprise Mix',
                  'Track A: AWS & Azure Cloud Architecture (Level 7)',
                  'Track B: Cyber Threat Defense & Incident Crisis',
                  'Track C: FinTech & High-Frequency AI Systems',
                ].map((track) => (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setSelectedTrack(track)}
                    className={`p-3 border text-left transition-colors ${
                      selectedTrack === track
                        ? 'border-[#0072bc] bg-[#ffffff] text-[#0072bc] font-bold'
                        : 'border-[#e2e8f0] bg-[#f8fcff] text-[#334155] hover:border-[#cbd5e1]'
                    }`}
                  >
                    {track}
                  </button>
                ))}
              </div>
            </div>

            {/* Organisation Input for Live Quote */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#e2e8f0] text-[13px] font-title">
              <div>
                <label className="block text-[#64748b] mb-1">Company / Organization *</label>
                <input
                  type="text"
                  value={organisationName}
                  onChange={(e) => setOrganisationName(e.target.value)}
                  className="w-full px-4 py-2 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16]"
                />
              </div>
              <div>
                <label className="block text-[#64748b] mb-1">Corporate L&amp;D Lead Email *</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16]"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Quote Summary & Invoice Trigger */}
          <div className="lg:col-span-4 bg-[#f5f9fe] border border-[#0072bc]/40 p-6 shadow-2xl sticky top-28">
            <span className="text-[11px] font-title font-bold text-[#0072bc] uppercase tracking-wider block mb-1">
              Active Tier Quote
            </span>
            <h3 className="font-headline text-[22px] font-bold text-[#090d16] mb-4">
              Enterprise Seat Breakdown
            </h3>

            <div className="space-y-3 text-[14px] font-title text-[#334155] pb-6 border-b border-[#e2e8f0]">
              <div className="flex justify-between">
                <span>Selected Capacity:</span>
                <strong className="text-[#090d16]">{seatCount} Seats</strong>
              </div>
              <div className="flex justify-between">
                <span>Rate Per Seat:</span>
                <strong className="text-[#0072bc]">{formatGBP(perSeat)}</strong>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-[#0072bc]">
                  <span>Tier Volume Savings:</span>
                  <span>{discountPct}% Discount</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Subtotal (Net):</span>
                <span>{formatGBP(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>UK Standard VAT (20%):</span>
                <span>{formatGBP(vat)}</span>
              </div>
            </div>

            <div className="py-4 flex justify-between items-baseline mb-6">
              <div>
                <span className="font-headline text-[16px] font-bold text-[#090d16] block">
                  Total Investment:
                </span>
                <span className="text-[11px] font-title text-[#64748b]">
                  BACS 30-Day Terms or Card
                </span>
              </div>
              <span className="font-headline text-[32px] font-black text-[#0072bc]">
                {formatGBP(grandTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowInvoiceModal(true)}
              className="w-full py-4 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg block text-center mb-3"
            >
              Preview &amp; Print Pro-Forma Invoice
            </button>

            <button
              type="button"
              onClick={() => setShowOktaModal(true)}
              className="w-full py-2.5 border border-[#cbd5e1] text-[#334155] hover:border-[#0072bc] hover:text-[#0072bc] font-title text-[12px] text-center"
            >
              Verify Okta SCIM 2.0 Ingress Logs
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OFFICIAL UK PRO-FORMA INVOICE MODAL (Screen 12)                        */}
      {/* ========================================================================= */}
      {showInvoiceModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Pro-Forma Invoice"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
          onClick={() => setShowInvoiceModal(false)}
        >
          <div
            id="proformaInvoiceDocument"
            className="w-full max-w-4xl bg-[#f5f9fe] border border-[#0072bc] shadow-2xl p-6 sm:p-10 my-8 text-[#090d16]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header: Academy Seal & Invoice Meta */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[#e2e8f0] gap-4">
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-48 shrink-0">
                  <Image
                    src="/assets/logo_dark_theme.png"
                    alt="EduHeaven London Academy Official Seal"
                    fill
                    className="object-contain object-left"
                  />
                </div>
                <div>
                  <h3 className="font-headline text-[17px] font-bold text-[#090d16] uppercase tracking-wider">
                    EduHeaven London Academy Ltd
                  </h3>
                  <p className="font-title text-[11px] text-[#64748b]">
                    Level 38, 1 Canada Square, Canary Wharf, London E14 5AB • VAT: GB 384 9201 44
                  </p>
                </div>
              </div>

              <div className="text-right sm:text-right">
                <span className="px-2.5 py-1 bg-[#0072bc] text-[#ffffff] font-title text-[11px] font-bold uppercase tracking-wider block mb-1">
                  Official Pro-Forma Tax Invoice
                </span>
                <span className="font-title text-[13px] font-mono text-[#0072bc] block">
                  {invoiceNumber}
                </span>
                <span className="font-title text-[12px] text-[#64748b] block">
                  Issue Date: {invoiceDate}
                </span>
              </div>
            </div>

            {/* Client & Remittance Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-6 border-b border-[#e2e8f0] text-[13px] font-title">
              <div>
                <span className="font-bold text-[#64748b] uppercase tracking-wider block mb-1">
                  Billed To (Client Enterprise):
                </span>
                <strong className="text-[15px] text-[#090d16] block">{organisationName}</strong>
                <p className="text-[#334155]">Attn: {contactName}</p>
                <p className="text-[#64748b]">{contactEmail}</p>
                <p className="text-[#64748b]">Registered in the United Kingdom</p>
              </div>

              <div className="bg-[#f8fcff] p-4 border border-[#e2e8f0]">
                <span className="font-bold text-[#0072bc] uppercase tracking-wider block mb-1">
                  BACS Bank Transfer Settlement Details:
                </span>
                <div className="space-y-1 font-mono text-[12px] text-[#334155]">
                  <p>Bank: <strong className="text-[#090d16]">Barclays Corporate Banking London</strong></p>
                  <p>Account Name: <strong className="text-[#090d16]">EduHeaven London Academy Ltd</strong></p>
                  <p>Sort Code: <strong className="text-[#0072bc]">20-00-00</strong></p>
                  <p>Account No: <strong className="text-[#0072bc]">88219044</strong></p>
                  <p>IBAN: <strong className="text-[#090d16]">GB82 BARC 2000 0088 2190 44</strong></p>
                  <p>Terms: <strong className="text-[#0072bc]">{paymentDue}</strong></p>
                </div>
              </div>
            </div>

            {/* Invoice Line Items */}
            <div className="py-6">
              <table className="w-full text-left font-title text-[13px]">
                <thead className="border-b border-[#e2e8f0] text-[#64748b] uppercase text-[11px]">
                  <tr>
                    <th className="py-2">Description</th>
                    <th className="py-2 text-center">Seats</th>
                    <th className="py-2 text-right">Unit Price (Net)</th>
                    <th className="py-2 text-right">Total Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  <tr>
                    <td className="py-4">
                      <strong className="text-[#090d16] block">{selectedTrack}</strong>
                      <span className="text-[12px] text-[#64748b]">
                        Ofqual Level 7 Aligned • AWS/Azure Sandboxes • Okta SCIM Ingress • Verifiable Cryptographic Diplomas
                      </span>
                    </td>
                    <td className="py-4 text-center font-mono">{seatCount}</td>
                    <td className="py-4 text-right font-mono">{formatGBP(perSeat)}</td>
                    <td className="py-4 text-right font-mono text-[#0072bc]">{formatGBP(subtotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="border-t border-[#e2e8f0] pt-4 flex flex-col items-end gap-1.5 text-[14px] font-title">
              <div className="flex justify-between w-64 text-[#64748b]">
                <span>Net Subtotal:</span>
                <span className="text-[#090d16]">{formatGBP(subtotal)}</span>
              </div>
              <div className="flex justify-between w-64 text-[#64748b]">
                <span>UK VAT (20% Standard):</span>
                <span className="text-[#090d16]">{formatGBP(vat)}</span>
              </div>
              <div className="flex justify-between w-64 pt-2 border-t border-[#e2e8f0] font-headline text-[18px] font-bold text-[#0072bc]">
                <span>Total Due (GBP):</span>
                <span>{formatGBP(grandTotal)}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-8 pt-6 border-t border-[#e2e8f0] flex flex-wrap items-center justify-between gap-4">
              <div className="text-[12px] font-title text-[#64748b]">
                This is a legally binding pro-forma document issued under UK Electronic Communications Act 2000.
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">print</span>
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-4 py-2.5 border border-[#cbd5e1] text-[#090d16] font-title text-[13px] hover:border-[#0072bc]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. OKTA SAML 2.0 & SCIM 2.0 AUDIT MODAL (Screen 10 / 12) */}
      {showOktaModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enterprise IdP SCIM Verification"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
          onClick={() => setShowOktaModal(false)}
        >
          <div
            className="w-full max-w-4xl bg-[#f5f9fe] border border-[#0072bc] shadow-2xl p-6 sm:p-8 text-[#090d16]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div>
                <span className="font-title text-[11px] font-bold text-[#0072bc] uppercase">
                  Federated IAM Ingress Pipeline
                </span>
                <h3 className="font-headline text-[20px] font-bold text-[#090d16]">
                  Okta SAML 2.0 &amp; SCIM 2.0 Automated User Provisioning Verification
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOktaModal(false)}
                className="text-[#64748b] hover:text-[#0072bc]"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#f8fcff] border border-[#e2e8f0] mb-6 text-center font-title">
              <div>
                <span className="text-[11px] text-[#64748b] block uppercase">Synchronized Users</span>
                <span className="font-headline text-[22px] font-bold text-[#0072bc]">{seatCount} / {seatCount}</span>
                <span className="text-[10px] text-[#0072bc]">100% HEALTHY</span>
              </div>
              <div>
                <span className="text-[11px] text-[#64748b] block uppercase">Cloud Sandboxes</span>
                <span className="font-headline text-[22px] font-bold text-[#090d16]">{seatCount} Roles</span>
                <span className="text-[10px] text-[#64748b]">AWS + AZURE</span>
              </div>
              <div>
                <span className="text-[11px] text-[#64748b] block uppercase">mTLS 1.3 State</span>
                <span className="font-headline text-[22px] font-bold text-[#0072bc]">STRICT</span>
                <span className="text-[10px] text-[#0072bc]">SHA-256 PINNED</span>
              </div>
              <div>
                <span className="text-[11px] text-[#64748b] block uppercase">Sync Faults</span>
                <span className="font-headline text-[22px] font-bold text-[#090d16]">0 Detected</span>
                <span className="text-[10px] text-[#0072bc]">CLEAN</span>
              </div>
            </div>

            <div className="p-4 bg-[#ffffff] border border-[#e2e8f0] text-[12px] font-mono text-[#64748b] space-y-1 mb-6">
              <p>• SP Entity ID: <strong className="text-[#090d16]">urn:eduheaven:uk:saml2:sp:barclays</strong></p>
              <p>• SAML ACS Endpoint: <strong className="text-[#090d16]">https://auth.eduheaven.ac.uk/saml/v2/sso/acs</strong></p>
              <p>• SCIM 2.0 Base URL: <strong className="text-[#090d16]">https://api.eduheaven.ac.uk/scim/v2</strong></p>
              <p>• Inactivity Auto-Prune: <strong className="text-[#0072bc]">Active (7-day automated ephemeral sandbox tear-down)</strong></p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowOktaModal(false)}
                className="px-6 py-2.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider"
              >
                Close Verification Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
