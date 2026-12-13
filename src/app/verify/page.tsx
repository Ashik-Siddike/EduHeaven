'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Award,
  Search,
  ExternalLink,
  Download,
  Share2,
  Wallet,
  Code2,
  CheckCircle2,
  Building2,
  Calendar,
  Lock,
  Layers,
  Sparkles,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import { VERIFIED_CERTIFICATES, getCertificateById, DetailedCertificate } from '@/data/certificates';

export default function VerifyCertificatePage() {
  const [searchQuery, setSearchQuery] = useState('EHL-2025-9841');
  const [activeCertificate, setActiveCertificate] = useState<DetailedCertificate | null>(
    VERIFIED_CERTIFICATES['EHL-2025-9841']
  );
  const [activeTab, setActiveTab] = useState<'ledger' | 'transcript' | 'governance'>('ledger');
  const [notification, setNotification] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [showJsonLdModal, setShowJsonLdModal] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    const cert = getCertificateById(searchQuery);
    if (cert) {
      setActiveCertificate(cert);
      showToast(`Found verified record: ${cert.certificateNumber} (${cert.learnerName})`);
    } else {
      setActiveCertificate(null);
      showToast(`No verified record found for "${searchQuery}". Verify format.`);
    }
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(true);
    showToast('Cryptographic hash copied to clipboard');
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#090d16] pt-6 pb-20">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0072bc] text-[#ffffff] px-5 py-3 rounded shadow-2xl flex items-center gap-3 font-semibold text-sm animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      {/* JSON-LD Modal */}
      {showJsonLdModal && activeCertificate && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#f5f9fe] border border-[#0072bc]/40 w-full max-w-2xl p-6 rounded-lg shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#cbd5e1] pb-3">
              <div className="flex items-center gap-2 text-[#0072bc]">
                <Code2 className="w-5 h-5" />
                <h3 className="font-bold text-lg">W3C Verifiable Credential (JSON-LD)</h3>
              </div>
              <button
                onClick={() => setShowJsonLdModal(false)}
                className="text-[#334155] hover:text-[#0072bc] text-sm px-2 py-1 bg-[#f0f7fc]"
              >
                ✕ Close
              </button>
            </div>
            <pre className="bg-[#f8fcff] text-[#4ADE80] p-4 text-xs font-mono overflow-x-auto max-h-96 border border-[#cbd5e1]">
              {JSON.stringify(
                {
                  '@context': [
                    'https://www.w3.org/2018/credentials/v1',
                    'https://schema.org',
                    'https://eduheaven.ac.uk/contexts/credentials/v1.jsonld',
                  ],
                  id: `urn:uuid:${activeCertificate.id}`,
                  type: ['VerifiableCredential', 'UniversityDegreeCredential'],
                  issuer: {
                    id: activeCertificate.did || 'did:cheqd:mainnet:ehl-academic-authority',
                    name: 'EduHeaven London Academy',
                    ukprn: '10089201',
                    companiesHouse: '12948192',
                  },
                  issuanceDate: activeCertificate.issueDate,
                  credentialSubject: {
                    id: `did:pkh:eip155:1:${activeCertificate.cryptographicHash.slice(0, 42)}`,
                    name: activeCertificate.learnerName,
                    degree: {
                      type: 'PostgraduateDiploma',
                      name: activeCertificate.courseTitle,
                      ofqualLevel: activeCertificate.ofqualLevel,
                      grade: activeCertificate.grade,
                    },
                  },
                  proof: {
                    type: 'Ed25519Signature2020',
                    created: new Date().toISOString(),
                    verificationMethod: `${activeCertificate.did}#key-1`,
                    proofPurpose: 'assertionMethod',
                    jws: 'eyJhbGciOiJFZERTQTEiLCJjcml0IjpbImJjbiJdfQ...',
                  },
                },
                null,
                2
              )}
            </pre>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(activeCertificate, null, 2));
                  showToast('JSON-LD proof copied to clipboard');
                }}
                className="px-4 py-2 bg-[#0072bc] text-[#ffffff] text-xs font-bold uppercase tracking-wider hover:bg-[#005fa0]"
              >
                Copy JSON-LD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Hero & Lookup Form */}
      <section className="relative px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-12">
        {/* Glow circles */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#0072bc]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 bottom-0 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-6">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#64748b]">
            <span className="text-[#0072bc]">Institutional Trust Ledger</span>
            <span>/</span>
            <span>Certificate Ledger Validator</span>
            <span>/</span>
            <span className="text-[#090d16]">{activeCertificate?.certificateNumber || searchQuery}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#090d16] font-['Syne']">
                Academic Credential Verification
              </h1>
              <p className="text-[#334155] mt-2 max-w-2xl text-sm sm:text-base">
                Real-time cryptographic consensus audit verifying the authenticity of postgraduate diplomas,
                fellowships, and executive awards issued by EduHeaven London Academy.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#f0f7fc] border border-[#0072bc]/30 text-[#0072bc] self-start md:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#0072bc] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-widest font-mono">
                UK TRUST NODE #04 CONNECTED
              </span>
            </div>
          </div>

          {/* Search Bar Input */}
          <form
            onSubmit={handleSearch}
            className="bg-[#f0f7fc] border border-[#0072bc]/40 p-3 sm:p-4 shadow-2xl flex flex-col sm:flex-row items-stretch gap-3"
          >
            <div className="flex-1 relative flex items-center">
              <ShieldCheck className="absolute left-3 w-5 h-5 text-[#0072bc]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Certificate ID e.g. EHL-2025-9841 or paste SHA-256 hash"
                className="w-full bg-[#f8fcff] text-[#090d16] pl-11 pr-4 py-3 border border-[#cbd5e1]/60 focus:border-[#0072bc] focus:outline-none transition-colors text-sm sm:text-base font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-[#0072bc] text-[#ffffff] font-bold uppercase tracking-wider px-6 py-3 hover:bg-[#005fa0] transition-all flex items-center justify-center gap-2 shrink-0 shadow-[0_0_15px_rgba(233,195,73,0.3)] text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Verify Credential</span>
            </button>
          </form>

          {/* Quick Select Specimens */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#64748b] uppercase tracking-wider font-semibold">Try sample IDs:</span>
            {['EHL-2025-9841', 'EH-2026-882190', 'EH-2026-440192'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSearchQuery(id);
                  const cert = getCertificateById(id);
                  if (cert) setActiveCertificate(cert);
                }}
                className={`px-2.5 py-1 text-xs font-mono border transition-colors ${
                  activeCertificate?.certificateNumber === id
                    ? 'bg-[#0072bc]/20 border-[#0072bc] text-[#0072bc]'
                    : 'bg-[#f5f9fe] border-[#cbd5e1] text-[#334155] hover:border-[#0072bc]'
                }`}
              >
                {id}
              </button>
            ))}
          </div>

          {/* Realtime Trust Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-3 flex items-center gap-3">
              <Building2 className="w-5 h-5 text-[#0072bc] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-bold">UK Public Ledger</span>
                <span className="text-xs sm:text-sm text-[#090d16] font-semibold truncate">Synced & Healthy</span>
              </div>
            </div>
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-3 flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#0072bc] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-bold">Ledger Block</span>
                <span className="text-xs sm:text-sm text-[#090d16] font-semibold truncate">
                  #{activeCertificate?.blockNumber?.toLocaleString() || '849,219'} (Finalized)
                </span>
              </div>
            </div>
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-3 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#0072bc] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-bold">Signature Timestamp</span>
                <span className="text-xs sm:text-sm text-[#090d16] font-semibold truncate">
                  {activeCertificate?.issueDate} UTC
                </span>
              </div>
            </div>
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-3 flex items-center gap-3">
              <Award className="w-5 h-5 text-[#0072bc] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-bold">Accreditation Base</span>
                <span className="text-xs sm:text-sm text-[#090d16] font-semibold truncate">
                  {activeCertificate?.ofqualLevel?.split('(')[0] || 'Ofqual Level 7'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Validation Canvas */}
      {activeCertificate ? (
        <div className="px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto flex flex-col gap-8">
          {/* Validation Banner */}
          <div className="bg-[#f5f9fe] border border-[#0072bc]/40 p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#0072bc]" />
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pl-2">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[#f0f7fc] border border-[#0072bc] text-[#0072bc] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(233,195,73,0.25)]">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#0D2818] border border-[#4ADE80]/40 text-[#4ADE80] text-[10px] uppercase tracking-wider font-bold">
                      Authentic & Cryptographically Validated
                    </span>
                    <span className="px-2 py-0.5 bg-[#f0f7fc] border border-[#0072bc]/30 text-[#0072bc] text-[10px] font-mono">
                      ID: {activeCertificate.certificateNumber}
                    </span>
                    {activeCertificate.cohort && (
                      <span className="px-2 py-0.5 bg-[#f0f7fc] border border-[#cbd5e1]/50 text-[#334155] text-[10px]">
                        Cohort: {activeCertificate.cohort}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#090d16] tracking-tight font-['Syne']">
                    {activeCertificate.learnerName} {activeCertificate.postNominals && `• ${activeCertificate.postNominals}`}
                  </h2>
                  <p className="text-sm sm:text-base text-[#0072bc] font-medium mt-0.5">
                    {activeCertificate.courseTitle}
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-auto flex flex-col gap-1.5 bg-[#f8fcff] p-3 sm:p-4 border border-[#cbd5e1]/40 shrink-0 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#64748b] uppercase text-[10px] font-bold">Audit Registry:</span>
                  <span className="text-[#090d16] font-medium">London Trust Ledger Node Alpha</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#64748b] uppercase text-[10px] font-bold">Integrity Digest:</span>
                  <button
                    onClick={() => handleCopyHash(activeCertificate.cryptographicHash)}
                    className="text-[#0072bc] font-mono text-xs hover:underline flex items-center gap-1"
                  >
                    <span>{activeCertificate.cryptographicHash.slice(0, 16)}...</span>
                    {copiedHash ? <Check className="w-3 h-3 text-[#4ADE80]" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#64748b] uppercase text-[10px] font-bold">Academic Standing:</span>
                  <span className="text-[#090d16] font-bold">{activeCertificate.grade}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Split: Digital Diploma Frame & Tabbed Ledger/Transcript */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Certificate Paper Frame */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#0072bc]" />
                  <span className="text-sm uppercase tracking-wider text-[#090d16] font-bold font-['Syne']">
                    Official Digital Diploma
                  </span>
                </div>
                <span className="text-[11px] text-[#0072bc] uppercase bg-[#f0f7fc] px-2 py-0.5 border border-[#0072bc]/30 font-mono">
                  Specimen ID: {activeCertificate.specimenId || '0092-ENG-LON'}
                </span>
              </div>

              {/* The Physical Certificate Representation */}
              <div
                id="certificate-print-area"
                className="relative w-full bg-[#f8fcff] border-2 border-[#0072bc]/60 p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                {/* Guilloche ornamental borders */}
                <div className="absolute inset-2 border border-[#0072bc]/30 pointer-events-none" />
                <div className="absolute inset-3 border border-[#0072bc]/15 pointer-events-none" />

                {/* Subtle Background Watermark */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                  <svg className="w-full h-full text-[#0072bc]" fill="currentColor" viewBox="0 0 800 600">
                    <circle cx="400" cy="300" fill="none" r="280" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1.5" />
                    <circle cx="400" cy="300" fill="none" r="230" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="400" cy="300" fill="none" r="170" stroke="currentColor" strokeDasharray="10 6" strokeWidth="2" />
                    <polygon fill="none" points="400,140 430,250 540,250 450,320 485,430 400,360 315,430 350,320 260,250 370,250" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>

                {/* Document Header */}
                <div className="relative z-10 flex flex-col items-center text-center pb-6 border-b border-[#0072bc]/20">
                  <div className="w-16 h-16 border-2 border-[#0072bc] bg-[#e2e8f0] p-2 flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(233,195,73,0.25)]">
                    <Image
                      src="/assets/logo_crest.png"
                      alt="EduHeaven Crest"
                      width={52}
                      height={52}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-[0.2em] text-[#090d16] font-['Syne']">
                    EduHeaven London Academy
                  </h3>
                  <span className="text-[11px] tracking-[0.25em] text-[#0072bc] uppercase font-bold mt-1">
                    Faculty of Advanced Technology & Systems Engineering
                  </span>
                  <p className="text-xs text-[#64748b] mt-1 italic">
                    Incorporated under the Companies Act • Canary Wharf, London, United Kingdom
                  </p>
                </div>

                {/* Main Award Body */}
                <div className="relative z-10 flex flex-col items-center text-center py-8 space-y-4">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#334155]">
                    By Authority of the Academic Council, it is hereby certified that
                  </span>

                  <div className="py-1">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090d16] tracking-normal uppercase border-b-2 border-[#0072bc]/40 pb-2 px-6 inline-block font-['Syne']">
                      {activeCertificate.learnerName}
                    </h2>
                    {activeCertificate.fellowship && (
                      <div className="text-sm text-[#0072bc] font-medium mt-1">
                        {activeCertificate.postNominals} • {activeCertificate.fellowship}
                      </div>
                    )}
                  </div>

                  <span className="text-sm text-[#334155] max-w-lg leading-relaxed">
                    has completed the prescribed curriculum, passed all comprehensive examinations and oral capstone defence, and is hereby awarded the
                  </span>

                  <div className="px-6 py-3 bg-[#f0f7fc]/80 border border-[#0072bc]/30 my-2 max-w-xl">
                    <div className="text-base sm:text-lg text-[#0072bc] font-bold uppercase tracking-wider font-['Syne']">
                      {activeCertificate.courseTitle}
                    </div>
                    <div className="text-xs text-[#090d16] uppercase tracking-widest mt-1 font-semibold">
                      Level 7 Postgraduate Framework • {activeCertificate.grade}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 w-full max-w-lg pt-4 text-center border-t border-[#cbd5e1]/30">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#64748b] uppercase">CPD Validation</span>
                      <span className="text-sm font-bold text-[#090d16]">{activeCertificate.cpdHours || 40} CPD Hours</span>
                    </div>
                    <div className="flex flex-col border-x border-[#cbd5e1]/30">
                      <span className="text-[10px] text-[#64748b] uppercase">Academic Credits</span>
                      <span className="text-sm font-bold text-[#090d16]">{activeCertificate.credits || 120} Credits</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#64748b] uppercase">UK Framework</span>
                      <span className="text-sm font-bold text-[#090d16]">Ofqual Level 7</span>
                    </div>
                  </div>
                </div>

                {/* Signatures & Seal */}
                <div className="relative z-10 pt-6 border-t border-[#0072bc]/20 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
                  {/* Registrar */}
                  <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                    <div className="font-serif italic text-lg text-[#0072bc] h-8 flex items-end tracking-wider">
                      {activeCertificate.academicRegistrar?.signatureText || 'R. Sterling, FAcSS'}
                    </div>
                    <div className="w-full border-t border-[#cbd5e1]/60 pt-1 mt-1" />
                    <span className="text-xs text-[#090d16] font-bold uppercase">
                      {activeCertificate.academicRegistrar?.name || 'Prof. Robert Sterling'}
                    </span>
                    <span className="text-[11px] text-[#64748b]">
                      {activeCertificate.academicRegistrar?.title || 'Academic Registrar'}
                    </span>
                  </div>

                  {/* Central Holographic Seal */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-2 border-[#0072bc] bg-gradient-to-tr from-[#0072bc]/30 via-[#ffffff] to-[#0072bc]/40 flex items-center justify-center p-1 shadow-[0_0_20px_rgba(233,195,73,0.35)]">
                      <div className="w-full h-full rounded-full border border-dashed border-[#0072bc] flex flex-col items-center justify-center text-center p-1">
                        <span className="text-[8px] text-[#0072bc] font-extrabold uppercase tracking-tighter">
                          OFFICIAL SEAL
                        </span>
                        <ShieldCheck className="w-4 h-4 text-[#0072bc]" />
                        <span className="text-[7px] text-[#090d16] font-mono">ED-LON-2025</span>
                      </div>
                    </div>
                    <span className="text-[9px] text-[#0072bc] uppercase tracking-widest mt-1 font-semibold">
                      Secure Stamp
                    </span>
                  </div>

                  {/* Faculty Dean */}
                  <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
                    <div className="font-serif italic text-lg text-[#0072bc] h-8 flex items-end tracking-wider">
                      {activeCertificate.facultyDean?.signatureText || 'Alistair Vance, DPhil'}
                    </div>
                    <div className="w-full border-t border-[#cbd5e1]/60 pt-1 mt-1" />
                    <span className="text-xs text-[#090d16] font-bold uppercase">
                      {activeCertificate.facultyDean?.name || 'Dr. Alistair Vance, PhD'}
                    </span>
                    <span className="text-[11px] text-[#64748b]">
                      {activeCertificate.facultyDean?.title || 'Dean & Faculty Lead'}
                    </span>
                  </div>
                </div>

                {/* Document Footer Meta & Dynamic QR */}
                <div className="relative z-10 mt-6 pt-4 border-t border-[#cbd5e1]/20 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#f5f9fe] p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white p-1 rounded-sm shrink-0">
                      <img
                        src={activeCertificate.qrCodeUrl}
                        alt="Verification QR"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] text-[#0072bc] uppercase font-bold">Dynamic QR Authenticator</span>
                      <span className="text-[11px] text-[#64748b]">
                        Scan to verify directly on national blockchain registry
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col text-right font-mono text-[10px] text-[#64748b]">
                    <span>SERIAL: {activeCertificate.certificateNumber}</span>
                    <span>OFQUAL LEVEL 7 REF: {activeCertificate.ofqualRef || 'QAN 603/4921/8'}</span>
                  </div>
                </div>
              </div>

              {/* Action Utility Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-3 py-2.5 bg-[#f0f7fc] border border-[#cbd5e1]/40 hover:border-[#0072bc] hover:text-[#0072bc] text-[#090d16] flex items-center justify-center gap-2 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <Download className="w-4 h-4 text-[#0072bc]" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
                      activeCertificate.courseTitle
                    )}&organizationName=EduHeaven+London+Academy&issueYear=2025&certUrl=${encodeURIComponent(
                      activeCertificate.credentialUrl
                    )}&certId=${encodeURIComponent(activeCertificate.certificateNumber)}`;
                    window.open(linkedInUrl, '_blank');
                    showToast('Opening LinkedIn Certification Add...');
                  }}
                  className="px-3 py-2.5 bg-[#f0f7fc] border border-[#cbd5e1]/40 hover:border-[#0072bc] hover:text-[#0072bc] text-[#090d16] flex items-center justify-center gap-2 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <Share2 className="w-4 h-4 text-[#0072bc]" />
                  <span>LinkedIn Share</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast('Generating PKPass Apple/Google Wallet credential...')}
                  className="px-3 py-2.5 bg-[#f0f7fc] border border-[#cbd5e1]/40 hover:border-[#0072bc] hover:text-[#0072bc] text-[#090d16] flex items-center justify-center gap-2 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <Wallet className="w-4 h-4 text-[#0072bc]" />
                  <span>Add to Wallet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowJsonLdModal(true)}
                  className="px-3 py-2.5 bg-[#f0f7fc] border border-[#cbd5e1]/40 hover:border-[#0072bc] hover:text-[#0072bc] text-[#090d16] flex items-center justify-center gap-2 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <Code2 className="w-4 h-4 text-[#0072bc]" />
                  <span>JSON-LD Proof</span>
                </button>
              </div>
            </div>

            {/* Right: Tabbed Inspector (Ledger, Transcript, Governance) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-[#f0f7fc] border border-[#0072bc]/30 shadow-xl overflow-hidden">
                {/* Tabs Navigation */}
                <div className="grid grid-cols-3 bg-[#f8fcff] border-b border-[#cbd5e1]/30 text-center text-xs font-bold uppercase tracking-wider">
                  <button
                    onClick={() => setActiveTab('ledger')}
                    className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-all ${
                      activeTab === 'ledger'
                        ? 'text-[#0072bc] border-b-2 border-[#0072bc] bg-[#f0f7fc]'
                        : 'text-[#334155] hover:text-[#0072bc]'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    <span>Ledger Proof</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('transcript')}
                    className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-all ${
                      activeTab === 'transcript'
                        ? 'text-[#0072bc] border-b-2 border-[#0072bc] bg-[#f0f7fc]'
                        : 'text-[#334155] hover:text-[#0072bc]'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    <span>Transcript</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('governance')}
                    className={`py-3 px-2 flex items-center justify-center gap-1.5 transition-all ${
                      activeTab === 'governance'
                        ? 'text-[#0072bc] border-b-2 border-[#0072bc] bg-[#f0f7fc]'
                        : 'text-[#334155] hover:text-[#0072bc]'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Governance</span>
                  </button>
                </div>

                {/* Tab 1: Ledger Proof */}
                {activeTab === 'ledger' && (
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-[#090d16] font-bold">
                        Merkle Tree Audit Record
                      </span>
                      <span className="text-[10px] px-2 py-0.5 bg-[#0D2818] text-[#4ADE80] font-bold uppercase">
                        Immutably Sealed
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 text-xs">
                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Merkle Root Digest</span>
                        <span className="font-mono text-[11px] text-[#090d16] break-all select-all">
                          {activeCertificate.merkleRoot ||
                            '0x9f18a23d8c11e74100778a2e5c898b04aef7210e741029cba0018aef82b90412'}
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Transaction Hash (TxID)</span>
                        <span className="font-mono text-[11px] text-[#090d16] break-all select-all">
                          {activeCertificate.txHash || activeCertificate.cryptographicHash}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                          <span className="text-[10px] text-[#64748b] uppercase">Consensus Protocol</span>
                          <span className="text-xs font-semibold text-[#090d16]">Proof-of-Authority</span>
                        </div>
                        <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                          <span className="text-[10px] text-[#64748b] uppercase">Block Confirmations</span>
                          <span className="text-xs font-semibold text-[#4ADE80]">
                            {activeCertificate.blockConfirmations?.toLocaleString() || '14,208'} Blocks
                          </span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#64748b] uppercase font-bold">Validator Node Consortia</span>
                        <span className="text-xs text-[#090d16] mt-0.5">
                          Imperial College London Federated Academic Ledger Node • British Computer Society Validation Key #81
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#64748b] uppercase font-bold">W3C Verifiable Credential</span>
                        <span className="text-xs text-[#090d16] flex items-center gap-1.5 mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-[#0072bc]" />
                          DID: <span className="font-mono text-[11px] text-[#0072bc]">{activeCertificate.did}</span>
                        </span>
                      </div>
                    </div>

                    {/* Inclusion Path SVG */}
                    <div className="p-3 bg-[#f8fcff] border border-[#cbd5e1]/30 flex flex-col items-center">
                      <span className="text-[10px] text-[#64748b] uppercase tracking-wider mb-2 font-bold">
                        Cryptographic Inclusion Path (Merkle Proof)
                      </span>
                      <svg className="w-full max-w-sm h-14 text-[#0072bc]" fill="none" stroke="currentColor" viewBox="0 0 300 70">
                        <circle cx="150" cy="15" fill="#f0f7fc" r="8" strokeWidth="2" />
                        <line strokeDasharray="2 2" strokeWidth="1.5" x1="150" x2="80" y1="23" y2="45" />
                        <line strokeWidth="1.5" x1="150" x2="220" y1="23" y2="45" />
                        <circle cx="80" cy="50" fill="#f0f7fc" r="6" strokeWidth="1.5" />
                        <circle cx="220" cy="50" fill="#0072bc" r="7" strokeWidth="2" />
                        <text fill="#0072bc" fontSize="7" textAnchor="middle" x="150" y="18">
                          ROOT
                        </text>
                        <text fill="#334155" fontSize="6" textAnchor="middle" x="80" y="53">
                          H(AB)
                        </text>
                        <text fill="#f8fcff" fontSize="6" fontWeight="bold" textAnchor="middle" x="220" y="53">
                          LEAF
                        </text>
                      </svg>
                    </div>
                  </div>
                )}

                {/* Tab 2: Transcript */}
                {activeTab === 'transcript' && (
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-[#090d16] font-bold">
                        Official Academic Record
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-[#e2e8f0] border border-[#0072bc]/40 text-[#0072bc] font-bold">
                        GPA: {activeCertificate.gpa || '3.96 / 4.0'}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      {(activeCertificate.modules || []).map((mod, idx) => (
                        <div key={idx} className="p-3 bg-[#f5f9fe] border-l-4 border-[#0072bc] flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#090d16]">
                              {idx + 1}. {mod.name}
                            </span>
                            <span className="text-xs font-bold text-[#0072bc]">{mod.score}%</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                            <span>
                              {mod.credits} Credits • {mod.description}
                            </span>
                            <span className="text-[#4ADE80] font-semibold">{mod.grade}</span>
                          </div>
                        </div>
                      ))}

                      {activeCertificate.capstone && (
                        <div className="p-3 bg-[#e2e8f0] border border-[#0072bc]/50 flex flex-col gap-1 mt-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-[#0072bc] uppercase font-bold">
                              Masters Capstone Thesis
                            </span>
                            <span className="text-[10px] px-2 py-0.5 bg-[#0072bc] text-[#ffffff] font-bold uppercase">
                              {activeCertificate.capstone.grade}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#090d16] leading-snug">
                            "{activeCertificate.capstone.title}"
                          </p>
                          <div className="flex items-center justify-between text-[11px] text-[#64748b] mt-1">
                            <span>Supervised by {activeCertificate.capstone.supervisor}</span>
                            <span className="text-[#0072bc] font-semibold">
                              Oral Defence: {activeCertificate.capstone.score}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Tab 3: Statutory Governance */}
                {activeTab === 'governance' && (
                  <div className="p-5 flex flex-col gap-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider text-[#090d16] font-bold">
                        Accreditation Mandate
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-[#e2e8f0] text-[#0072bc] font-bold">
                        UK Official Record
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Legal Awarding Body</span>
                        <span className="text-xs font-bold text-[#090d16]">EduHeaven London Academy Ltd</span>
                        <span className="text-[11px] text-[#64748b] mt-0.5">
                          UKPRN: 10089201 • Companies House: 12948192
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Framework Alignment</span>
                        <span className="text-xs font-semibold text-[#090d16]">
                          Ofqual Regulated Qualifications Framework (RQF) Level 7
                        </span>
                        <span className="text-[11px] text-[#64748b] mt-0.5">
                          Directly equivalent to European Qualifications Framework (EQF) Level 7 and UK Masters Degree framework.
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Data Protection Compliance</span>
                        <span className="text-xs text-[#090d16]">UK GDPR / DPA 2018 Immutable Academic Transcript</span>
                        <span className="text-[11px] text-[#64748b] mt-0.5">
                          Zero-knowledge proofs protect personal identifying details while granting instant public verification rights.
                        </span>
                      </div>

                      <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex flex-col">
                        <span className="text-[10px] text-[#0072bc] uppercase font-bold">Academic Disciplinary Code</span>
                        <span className="text-xs text-[#090d16]">
                          Registered Member of UK Standing Conference on Academic Credentials
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty / Not Found State */
        <div className="px-4 sm:px-8 max-w-3xl mx-auto my-12 p-8 bg-[#f5f9fe] border border-[#ffb4ab]/40 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-950/40 border border-red-500/40 text-red-400 flex items-center justify-center rounded-full">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-[#090d16] font-['Syne']">No Verified Credential Found</h2>
          <p className="text-[#334155] text-sm mt-2 max-w-md mx-auto">
            The certificate reference <span className="font-mono text-[#0072bc]">"{searchQuery}"</span> does not match any
            finalized block on the EduHeaven consensus ledger.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                setSearchQuery('EHL-2025-9841');
                setActiveCertificate(VERIFIED_CERTIFICATES['EHL-2025-9841']);
              }}
              className="px-4 py-2 bg-[#0072bc] text-[#ffffff] text-xs font-bold uppercase tracking-wider hover:bg-[#005fa0]"
            >
              Load Sample EHL-2025-9841
            </button>
          </div>
        </div>
      )}

      {/* Public Verified Ledger Table */}
      <section className="px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto mt-16 pt-8 border-t border-[#cbd5e1]/30">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-6 bg-[#0072bc]" />
            <div>
              <h2 className="text-xl font-bold text-[#090d16] font-['Syne']">Recent Public Ledger Verifications</h2>
              <p className="text-xs text-[#64748b]">
                Live feed of cryptographically committed academic credentials across UK institutions
              </p>
            </div>
          </div>
          <span className="text-xs text-[#0072bc] font-mono">Consensus: 100% Synced</span>
        </div>

        <div className="overflow-x-auto bg-[#f5f9fe] border border-[#cbd5e1]/30">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#f8fcff] text-[#64748b] uppercase tracking-wider border-b border-[#cbd5e1]/30">
                <th className="p-3">Certificate ID</th>
                <th className="p-3">Learner</th>
                <th className="p-3">Qualification</th>
                <th className="p-3">Status</th>
                <th className="p-3">Issue Date</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cbd5e1]/20 text-[#090d16]">
              {Object.values(VERIFIED_CERTIFICATES).map((cert) => (
                <tr key={cert.id} className="hover:bg-[#f0f7fc] transition-colors">
                  <td className="p-3 font-mono text-[#0072bc] font-semibold">{cert.certificateNumber}</td>
                  <td className="p-3 font-medium text-[#090d16]">{cert.learnerName}</td>
                  <td className="p-3 text-[#334155] max-w-xs truncate">{cert.courseTitle}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 bg-[#0D2818] border border-[#4ADE80]/30 text-[#4ADE80] text-[10px] font-bold">
                      VERIFIED
                    </span>
                  </td>
                  <td className="p-3 text-[#64748b]">{cert.issueDate}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => {
                        setSearchQuery(cert.certificateNumber);
                        setActiveCertificate(cert);
                        window.scrollTo({ top: 120, behavior: 'smooth' });
                      }}
                      className="px-2.5 py-1 bg-[#f0f7fc] hover:bg-[#0072bc] hover:text-[#ffffff] text-[#090d16] border border-[#cbd5e1] text-[10px] uppercase font-bold tracking-wider transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
