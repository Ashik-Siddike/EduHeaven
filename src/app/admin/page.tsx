'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Building2,
  Users,
  CreditCard,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Download,
  Filter,
  Eye,
  Trash2,
  Settings,
  Lock,
  Search,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Receipt,
  FileText,
  Key,
  Radio,
  BookOpen,
} from 'lucide-react';
import { formatGBP } from '@/lib/utils';

interface CourseApprovalItem {
  id: string;
  code: string;
  title: string;
  faculty: string;
  track: string;
  submittedAt: string;
  status: 'IN_REVIEW' | 'APPROVED' | 'REVISIONS_REQUESTED';
}

interface StaffRBACItem {
  id: string;
  name: string;
  role: string;
  email: string;
  department: string;
  twoFactor: boolean;
  status: 'ACTIVE' | 'SUSPENDED';
}

interface FinancialTransaction {
  id: string;
  reference: string;
  accountName: string;
  orderType: string;
  grossGBP: number;
  rail: string;
  vatTreatment: string;
  status: 'COMPLETED' | 'REFUNDED' | 'PROCESSING';
  date: string;
}

interface AuditLogEvent {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entity: string;
  ip: string;
  hash: string;
}

export default function AdminConsolePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'rbac' | 'transactions' | 'audit'>('overview');
  const [notification, setNotification] = useState<string | null>(null);

  // Course Approvals State
  const [courseList, setCourseList] = useState<CourseApprovalItem[]>([
    {
      id: 'c1',
      code: 'OFQ-L7-CLOUD-401',
      title: 'Postgraduate Diploma in Cloud Native Architecture',
      faculty: 'Prof. Sarah Jenkins, FBCS',
      track: 'Cloud Systems',
      submittedAt: '24 Oct, 09:30',
      status: 'IN_REVIEW',
    },
    {
      id: 'c2',
      code: 'OFQ-L7-CYBER-882',
      title: 'Executive Cyber Defence: Threat Hunting & Zero Trust',
      faculty: 'Dr. Aris Thorne, CISSP',
      track: 'Cyber Security',
      submittedAt: '23 Oct, 18:14',
      status: 'IN_REVIEW',
    },
    {
      id: 'c3',
      code: 'OFQ-L7-FINOPS-109',
      title: 'Strategic FinOps & Sovereign Cloud Cost Governance',
      faculty: 'Eleanor Vance, CIMA',
      track: 'FinOps',
      submittedAt: '22 Oct, 14:02',
      status: 'IN_REVIEW',
    },
    {
      id: 'c4',
      code: 'OFQ-L7-AIGOV-550',
      title: 'LLM Governance, Guardrails & Enterprise AI Safety',
      faculty: 'Sir Marcus Sterling',
      track: 'AI Ethics',
      submittedAt: '22 Oct, 11:20',
      status: 'IN_REVIEW',
    },
  ]);

  // Financial Transactions State
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([
    {
      id: 'tx1',
      reference: 'EH-ORD-2024-9981',
      accountName: 'Deloitte UK LLP (12 Executive Seats)',
      orderType: 'P.O. REF #CORP-DEL-8819',
      grossGBP: 28800.0,
      rail: 'BACS Net-60',
      vatTreatment: 'UK Standard 20% (£4,800.00)',
      status: 'COMPLETED',
      date: '24 Oct 2026',
    },
    {
      id: 'tx2',
      reference: 'EH-ORD-2024-9980',
      accountName: 'Dr. Tariq Al-Mansoor',
      orderType: 'Individual Enrolment • Cyber Def.',
      grossGBP: 3450.0,
      rail: 'Stripe 3DS (Auth)',
      vatTreatment: 'UK Standard 20% (£575.00)',
      status: 'COMPLETED',
      date: '24 Oct 2026',
    },
    {
      id: 'tx3',
      reference: 'EH-ORD-2024-9979',
      accountName: 'NatWest Group FinTech Lab',
      orderType: 'Fast-Track Cohort Sponsorship',
      grossGBP: 9600.0,
      rail: 'BACS Net-60',
      vatTreatment: 'UK Standard 20% (£1,600.00)',
      status: 'COMPLETED',
      date: '23 Oct 2026',
    },
    {
      id: 'tx4',
      reference: 'EH-ORD-2024-9978',
      accountName: 'Helena Lindqvist',
      orderType: 'Course Transfer Credit Adjustment',
      grossGBP: 1000.0,
      rail: 'Stripe 3DS',
      vatTreatment: 'VAT Exempt (Academic Credit)',
      status: 'REFUNDED',
      date: '22 Oct 2026',
    },
  ]);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLogEvent[]>([
    {
      id: 'log1',
      timestamp: '2026-10-24 16:42:01 UTC',
      actor: 'Victoria Sterling (Dean Office)',
      action: 'OFQUAL_GRADE_SIGN_OFF',
      entity: 'COHORT-L7-ARCH-2024B',
      ip: '185.122.90.14 [CW-VLAN-SEC]',
      hash: '#hash:a9f8...291e',
    },
    {
      id: 'log2',
      timestamp: '2026-10-24 16:39:15 UTC',
      actor: 'System Daemon (BACS Sync Rail)',
      action: 'TX_RECONCILE_SUCCESS',
      entity: 'ORD-DELOITTE-8819',
      ip: '10.240.0.12 [INTERNAL-RAIL]',
      hash: '#hash:3c22...fd04',
    },
    {
      id: 'log3',
      timestamp: '2026-10-24 16:35:48 UTC',
      actor: 'Dr. Aris Thorne (Faculty Lead)',
      action: 'SYLLABUS_MODULE_UPDATE',
      entity: 'MOD-CYBER-ZERO-TRUST-4',
      ip: '185.122.90.88 [CW-SEC-WIFI]',
      hash: '#hash:8b71...101a',
    },
    {
      id: 'log4',
      timestamp: '2026-10-24 16:20:11 UTC',
      actor: 'Security Controller Node 04',
      action: 'IMMUTABLE_BLOCK_SEALED',
      entity: 'LEDGER_BLOCK_849219',
      ip: '127.0.0.1 [CONSENSUS-LOOP]',
      hash: '#hash:9f18...0412',
    },
  ]);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleApproveCourse = (id: string, code: string) => {
    setCourseList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'APPROVED' as const } : c))
    );
    // Add audit log
    const newLog: AuditLogEvent = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      actor: 'Academic Registrar (Admin Session)',
      action: 'OFQUAL_CURRICULUM_APPROVED',
      entity: code,
      ip: '185.122.90.14 [CW-AUTH]',
      hash: `#hash:${Math.random().toString(36).slice(2, 6)}...${Math.random().toString(36).slice(2, 6)}`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
    showToast(`Approved curriculum ${code} under Ofqual Level 7 Gate.`);
  };

  const handleRequestRevision = (id: string, code: string) => {
    setCourseList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'REVISIONS_REQUESTED' as const } : c))
    );
    showToast(`Revision request dispatched to faculty lead for ${code}.`);
  };

  const handleIssueRefund = (ref: string, account: string) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.reference === ref ? { ...tx, status: 'REFUNDED' as const } : tx))
    );
    showToast(`Issued refund & generated UK VAT Credit Note for ${ref} (${account}).`);
  };

  const handleTamperCheck = () => {
    showToast('Consensus Tamper Check Complete: 0 altered blocks. Merkle root valid.');
  };

  const handleExportSAR = () => {
    showToast('Exported UK GDPR Data Subject Access Request (SAR) & ICO Compliance Ledger.');
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#090d16] flex">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0072bc] text-[#ffffff] px-5 py-3 rounded shadow-2xl flex items-center gap-3 font-semibold text-sm animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      {/* Admin Sidebar Navigation */}
      <aside className="w-64 bg-[#f8fcff] border-r border-[#cbd5e1]/30 flex flex-col justify-between py-6 shrink-0 hidden md:flex">
        <div className="flex flex-col gap-6">
          {/* Logo brand */}
          <div className="px-5">
            <Link href="/" className="relative block h-10 w-44 hover:opacity-90 transition-opacity">
              <Image
                src="/assets/logo_dark_theme.png"
                alt="EduHeaven London Academy Official Seal"
                fill
                className="object-contain object-left"
              />
            </Link>
          </div>

          <div className="px-6">
            <div className="bg-[#f5f9fe] p-2.5 border border-[#cbd5e1]/30">
              <span className="text-[10px] text-[#64748b] block uppercase font-bold">Canary Wharf Node</span>
              <span className="text-xs text-[#0072bc] font-medium">Ofqual Level 7 Registered</span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-1 px-3">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#f0f7fc] text-[#090d16] shadow-[inset_3px_0_0_0_#0072bc]'
                  : 'text-[#334155] hover:text-[#0072bc] hover:bg-[#f5f9fe]'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-[#0072bc]" />
              <span>Operations Deck</span>
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition-all ${
                activeTab === 'courses'
                  ? 'bg-[#f0f7fc] text-[#090d16] shadow-[inset_3px_0_0_0_#0072bc]'
                  : 'text-[#334155] hover:text-[#0072bc] hover:bg-[#f5f9fe]'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#0072bc]" />
              <span>Course Approvals</span>
            </button>
            <button
              onClick={() => setActiveTab('rbac')}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition-all ${
                activeTab === 'rbac'
                  ? 'bg-[#f0f7fc] text-[#090d16] shadow-[inset_3px_0_0_0_#0072bc]'
                  : 'text-[#334155] hover:text-[#0072bc] hover:bg-[#f5f9fe]'
              }`}
            >
              <Users className="w-4 h-4 text-[#0072bc]" />
              <span>RBAC & GDPR Desk</span>
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition-all ${
                activeTab === 'transactions'
                  ? 'bg-[#f0f7fc] text-[#090d16] shadow-[inset_3px_0_0_0_#0072bc]'
                  : 'text-[#334155] hover:text-[#0072bc] hover:bg-[#f5f9fe]'
              }`}
            >
              <Receipt className="w-4 h-4 text-[#0072bc]" />
              <span>Financial Ledger</span>
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition-all ${
                activeTab === 'audit'
                  ? 'bg-[#f0f7fc] text-[#090d16] shadow-[inset_3px_0_0_0_#0072bc]'
                  : 'text-[#334155] hover:text-[#0072bc] hover:bg-[#f5f9fe]'
              }`}
            >
              <Radio className="w-4 h-4 text-[#0072bc]" />
              <span>Audit Feed (Append-Only)</span>
            </button>
          </nav>
        </div>

        {/* Bottom link back to public site */}
        <div className="px-3 flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 text-xs text-[#64748b] hover:text-[#0072bc] hover:bg-[#f5f9fe] transition-all"
          >
            <span>← Public Academy</span>
          </Link>
          <div className="px-3 py-2 bg-[#f5f9fe] border border-[#cbd5e1]/30 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[9px] text-[#64748b] uppercase">Academy Ops</span>
              <span className="text-[11px] text-[#090d16] font-mono">Session #4019</span>
            </div>
            <span className="w-2 h-2 bg-[#0072bc] rounded-full animate-ping" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-[#f8fcff] border-b border-[#cbd5e1]/30 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono px-2.5 py-1 bg-[#f0f7fc] text-[#0072bc] border border-[#0072bc]/30">
              CANARY WHARF SECURE TERMINAL
            </span>
            <span className="hidden sm:inline-block text-xs text-[#64748b]">
              Section 8 • Regulatory Operations Deck • Ofqual & ICO Master Sync
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs font-bold text-[#090d16]">Dean of Academy</div>
              <div className="text-[10px] text-[#0072bc] uppercase tracking-wider">Registrar Office</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#f0f7fc] border border-[#0072bc] flex items-center justify-center font-bold text-xs text-[#0072bc]">
              VS
            </div>
          </div>
        </header>

        {/* Body Container */}
        <div className="p-6 lg:p-8 flex flex-col gap-8 flex-1">
          {/* Top Title & Triggers Ribbon */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#0072bc] text-xs font-bold uppercase tracking-widest font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0072bc] animate-pulse" />
                <span>Canary Wharf Central Node #4019 • Cryptographic Ledger Active • ISO 27001 / GDPR Enforced</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#090d16] tracking-tight mt-1 font-['Syne']">
                EduHeaven Operational & Audit Console
              </h1>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleTamperCheck}
                className="flex items-center gap-1.5 bg-[#f0f7fc] hover:bg-[#e2e8f0] border border-[#cbd5e1]/40 px-3.5 py-2 text-[#090d16] text-xs font-semibold transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-[#0072bc]" />
                <span>Run Tamper Check</span>
              </button>
              <button
                type="button"
                onClick={handleExportSAR}
                className="flex items-center gap-1.5 bg-[#f0f7fc] hover:bg-[#e2e8f0] border border-[#cbd5e1]/40 px-3.5 py-2 text-[#090d16] text-xs font-semibold transition-all"
              >
                <Download className="w-4 h-4 text-[#b9c7e4]" />
                <span>Export SAR & ICO Dump</span>
              </button>
              <button
                type="button"
                onClick={() => showToast('Simulated Security Audit Lockdown Mode')}
                className="flex items-center gap-1.5 bg-[#0072bc] hover:bg-[#005fa0] text-[#ffffff] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(233,195,73,0.3)]"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Global Security Mode</span>
              </button>
            </div>
          </div>

          {/* Primary Metrics Mosaic (Bento Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Metric 1 */}
            <div className="bg-[#0a192f] border border-[#0072bc]/30 p-4 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-xs text-[#0072bc] uppercase tracking-wider font-bold">
                <span>Revenue Ledger</span>
                <CreditCard className="w-4 h-4 text-[#0072bc]" />
              </div>
              <div className="my-3">
                <span className="text-2xl font-bold text-[#090d16] block">£42,850.00</span>
                <div className="flex items-center gap-2 text-xs text-[#334155] mt-0.5">
                  <span className="text-[#0072bc] font-semibold">Today</span>
                  <span>| 30-Day: £384,200</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748b] border-t border-[#cbd5e1]/30 pt-2">
                <span>VAT Remitted: £8,570</span>
                <span className="text-[#0072bc] font-medium">99.8% 3DS</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#64748b] uppercase tracking-wider font-bold">
                <span>Active Learners</span>
                <Users className="w-4 h-4 text-[#b9c7e4]" />
              </div>
              <div className="my-3">
                <span className="text-2xl font-bold text-[#090d16] block">4,892</span>
                <div className="flex items-center gap-2 text-xs text-[#334155] mt-0.5">
                  <span className="text-[#0072bc] font-semibold">+184</span>
                  <span>Executive & Level 7</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748b] border-t border-[#cbd5e1]/30 pt-2">
                <span>Completion Velocity</span>
                <span className="text-[#090d16] font-semibold">88.4%</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#0072bc] uppercase tracking-wider font-bold">
                <span>Course Governance</span>
                <FileCheck className="w-4 h-4 text-[#0072bc]" />
              </div>
              <div className="my-3">
                <span className="text-2xl font-bold text-[#090d16] block">4 Cohorts</span>
                <div className="flex items-center gap-2 text-xs text-[#334155] mt-0.5">
                  <span className="text-[#0072bc] font-semibold">Pending Review</span>
                  <span>• Dean Sign-off</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748b] border-t border-[#cbd5e1]/30 pt-2">
                <span>Syllabus Compliance</span>
                <span className="text-[#0072bc] font-semibold">Stage 3 of 4</span>
              </div>
            </div>

            {/* Metric 4 */}
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#64748b] uppercase tracking-wider font-bold">
                <span>Moderation Queue</span>
                <AlertTriangle className="w-4 h-4 text-[#b9c7e4]" />
              </div>
              <div className="my-3">
                <span className="text-2xl font-bold text-[#090d16] block">14 Reviews</span>
                <div className="flex items-center gap-2 text-xs text-[#334155] mt-0.5">
                  <span className="text-[#b9c7e4] font-semibold">Pending Audit</span>
                  <span>• 4.92 Median</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748b] border-t border-[#cbd5e1]/30 pt-2">
                <span>Ofqual SLA</span>
                <span className="text-[#0072bc] font-semibold">&lt; 2h Remaining</span>
              </div>
            </div>

            {/* Metric 5 */}
            <div className="bg-[#f5f9fe] border border-[#cbd5e1]/30 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#0072bc] uppercase tracking-wider font-bold">
                <span>Corporate Sponsors</span>
                <Building2 className="w-4 h-4 text-[#0072bc]" />
              </div>
              <div className="my-3">
                <span className="text-2xl font-bold text-[#090d16] block">38 Orgs</span>
                <div className="flex items-center gap-2 text-xs text-[#334155] mt-0.5">
                  <span className="text-[#090d16] font-semibold">Tier 1 Investment</span>
                  <span>• BACS Net-60</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748b] border-t border-[#cbd5e1]/30 pt-2">
                <span>Seat Allocation</span>
                <span className="text-[#0072bc] font-semibold">92.4% Utilised</span>
              </div>
            </div>
          </div>

          {/* Section: Course Approvals & RBAC Controls */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Left: Course Approvals (8 cols) */}
            <div className="xl:col-span-8 bg-[#f8fcff] border border-[#cbd5e1]/30 p-5 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#cbd5e1]/30 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-[#0072bc]" />
                  <div>
                    <h2 className="text-base font-bold text-[#090d16] font-['Syne']">Curriculum & Course Approvals</h2>
                    <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-semibold">
                      Ofqual Tier 7 Regulatory Review Gate
                    </span>
                  </div>
                </div>
                <span className="bg-[#f0f7fc] border border-[#0072bc]/30 px-2.5 py-1 text-xs text-[#0072bc] font-mono">
                  {courseList.filter((c) => c.status === 'IN_REVIEW').length} In Moderation
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#f5f9fe] text-[#64748b] uppercase tracking-wider">
                      <th className="p-3">Qualification / Course</th>
                      <th className="p-3">Faculty Lead</th>
                      <th className="p-3">Track</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#cbd5e1]/20 text-[#090d16]">
                    {courseList.map((course) => (
                      <tr key={course.id} className="hover:bg-[#f5f9fe]/50 transition-colors">
                        <td className="p-3">
                          <div className="flex flex-col">
                            <span className="font-semibold text-[#090d16]">{course.title}</span>
                            <span className="font-mono text-[10px] text-[#0072bc]">{course.code}</span>
                          </div>
                        </td>
                        <td className="p-3 text-[#334155]">{course.faculty}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-[#f0f7fc] text-[#b9c7e4] text-[10px] font-mono border border-[#cbd5e1]/40">
                            {course.track}
                          </span>
                        </td>
                        <td className="p-3">
                          {course.status === 'IN_REVIEW' && (
                            <span className="px-2 py-0.5 bg-[#0072bc]/15 text-[#0072bc] font-bold text-[10px] uppercase">
                              In Review
                            </span>
                          )}
                          {course.status === 'APPROVED' && (
                            <span className="px-2 py-0.5 bg-[#0D2818] text-[#4ADE80] font-bold text-[10px] uppercase">
                              Approved
                            </span>
                          )}
                          {course.status === 'REVISIONS_REQUESTED' && (
                            <span className="px-2 py-0.5 bg-red-950/40 text-red-400 font-bold text-[10px] uppercase">
                              Revising
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {course.status !== 'APPROVED' && (
                              <button
                                onClick={() => handleApproveCourse(course.id, course.code)}
                                className="px-2.5 py-1 bg-[#0072bc] text-[#ffffff] text-[10px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors"
                              >
                                Approve
                              </button>
                            )}
                            {course.status === 'IN_REVIEW' && (
                              <button
                                onClick={() => handleRequestRevision(course.id, course.code)}
                                className="px-2.5 py-1 bg-[#f0f7fc] text-[#090d16] text-[10px] font-semibold uppercase hover:bg-[#e2e8f0] transition-colors"
                              >
                                Revise
                              </button>
                            )}
                            <button
                              onClick={() => showToast(`Previewing curriculum syllabus for ${course.code}`)}
                              className="p-1 text-[#64748b] hover:text-[#0072bc] transition-colors"
                              title="Preview Syllabus"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: RBAC & GDPR Controls (4 cols) */}
            <div className="xl:col-span-4 bg-[#f8fcff] border border-[#cbd5e1]/30 p-5 shadow-xl flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#cbd5e1]/30 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-[#0072bc]" />
                  <div>
                    <h2 className="text-base font-bold text-[#090d16] font-['Syne']">RBAC & GDPR Control</h2>
                    <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-semibold">
                      Identity & Key Governance
                    </span>
                  </div>
                </div>
                <Lock className="w-5 h-5 text-[#0072bc]" />
              </div>

              {/* 2FA Status */}
              <div className="bg-[#f5f9fe] p-3 border border-[#cbd5e1]/30 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#090d16] font-semibold">Staff 2FA Compliance</span>
                  <span className="text-[#0072bc] font-bold">100% ENFORCED</span>
                </div>
                <div className="w-full bg-[#f8fcff] h-1.5">
                  <div className="bg-[#0072bc] h-1.5 w-full" />
                </div>
                <span className="text-[10px] text-[#64748b]">
                  Hardware FIDO2 Security Token required for all Canary Wharf node operators.
                </span>
              </div>

              {/* Key Staff List */}
              <div className="flex flex-col gap-2">
                <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#090d16]">Victoria Sterling</div>
                    <div className="text-[10px] text-[#0072bc]">Dean of Academic Standards • Super Admin</div>
                  </div>
                  <button
                    onClick={() => showToast('Generated GDPR Article 15 Data Subject Access Request (SAR)')}
                    className="p-1 text-[#64748b] hover:text-[#0072bc]"
                    title="Export SAR"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#090d16]">Barclays Corporate Desk</div>
                    <div className="text-[10px] text-[#b9c7e4]">Enterprise Liaison • Corporate Manager</div>
                  </div>
                  <button
                    onClick={() => showToast('Revoked Enterprise Access Token')}
                    className="p-1 text-[#64748b] hover:text-red-400"
                    title="Revoke Token"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-2.5 bg-[#f5f9fe] border border-[#cbd5e1]/20 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#090d16]">David O'Connor</div>
                    <div className="text-[10px] text-[#64748b]">Cohort Student • ID #88492</div>
                  </div>
                  <button
                    onClick={() => showToast('Executed GDPR Right to be Forgotten (Anonymized PII)')}
                    className="p-1 text-[#64748b] hover:text-red-400"
                    title="GDPR Right to Be Forgotten"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-[#cbd5e1]/30 flex items-center justify-between text-xs">
                <span className="text-[10px] text-[#64748b] uppercase">GDPR Article 17 Compliant</span>
                <button
                  onClick={() => showToast('Running Batch SAR Export for Canary Wharf Node...')}
                  className="text-[#0072bc] font-semibold hover:underline"
                >
                  Batch SAR Export
                </button>
              </div>
            </div>
          </div>

          {/* Section: Institutional Financial Ledger */}
          <div className="bg-[#f8fcff] border border-[#cbd5e1]/30 p-5 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#cbd5e1]/30 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#0072bc]" />
                <div>
                  <h2 className="text-base font-bold text-[#090d16] font-['Syne']">
                    Institutional Ledger & Financial Transactions
                  </h2>
                  <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-semibold">
                    HMRC Compliant • Stripe 3DS & BACS Net-60 Gateway • UK VAT GB 384 9201 44
                  </span>
                </div>
              </div>
              <button
                onClick={() => showToast('Generated HMRC Quarterly VAT & Corporation Tax Pack.')}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#f0f7fc] border border-[#cbd5e1] hover:border-[#0072bc] text-[#090d16] text-xs font-semibold"
              >
                <FileText className="w-4 h-4 text-[#0072bc]" />
                <span>Generate HMRC Tax Pack</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#f5f9fe] text-[#64748b] uppercase tracking-wider">
                    <th className="p-3">Order Reference</th>
                    <th className="p-3">Learner / Sponsor Account</th>
                    <th className="p-3">Gross (£)</th>
                    <th className="p-3">Settlement Rail</th>
                    <th className="p-3">VAT Treatment</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#cbd5e1]/20 text-[#090d16]">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-[#f5f9fe]/50 transition-colors">
                      <td className="p-3 font-mono text-[#0072bc] font-semibold">{tx.reference}</td>
                      <td className="p-3">
                        <div className="flex flex-col">
                          <span className="font-semibold text-[#090d16]">{tx.accountName}</span>
                          <span className="text-[10px] text-[#64748b]">{tx.orderType}</span>
                        </div>
                      </td>
                      <td className="p-3 font-bold text-[#090d16]">{formatGBP(tx.grossGBP)}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-[#f0f7fc] text-[#090d16] text-[10px] border border-[#cbd5e1]/30 font-mono">
                          {tx.rail}
                        </span>
                      </td>
                      <td className="p-3 text-[#334155]">{tx.vatTreatment}</td>
                      <td className="p-3">
                        {tx.status === 'COMPLETED' ? (
                          <span className="px-2 py-0.5 bg-[#0D2818] text-[#4ADE80] font-bold text-[10px] uppercase">
                            Completed
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-red-950/40 text-red-400 font-bold text-[10px] uppercase">
                            Refunded
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => showToast(`Downloaded Official UK VAT Invoice for ${tx.reference}`)}
                            className="px-2 py-1 bg-[#f0f7fc] hover:bg-[#e2e8f0] text-[#090d16] border border-[#cbd5e1]/40 text-[10px] font-semibold"
                          >
                            VAT Inv
                          </button>
                          {tx.status === 'COMPLETED' && (
                            <button
                              onClick={() => handleIssueRefund(tx.reference, tx.accountName)}
                              className="px-2 py-1 bg-[#f5f9fe] hover:bg-red-950/60 text-red-400 text-[10px] font-semibold"
                            >
                              Refund
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Append-Only Cryptographic Audit Log Feed */}
          <div className="bg-[#f8fcff] border border-[#cbd5e1]/30 p-5 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#cbd5e1]/30 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-[#0072bc]" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-[#090d16] font-['Syne']">
                      Cryptographic Audit Feed (Append-Only)
                    </h2>
                    <span className="bg-[#0072bc]/15 text-[#0072bc] px-2 py-0.5 text-[10px] font-mono font-bold">
                      SHA-256 Chained
                    </span>
                  </div>
                  <span className="text-[10px] text-[#64748b] uppercase tracking-wider font-semibold">
                    Europe/London (UTC+0) • Section 2 Institutional Ledger
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0072bc] animate-pulse" />
                <span className="text-xs text-[#0072bc] font-mono font-semibold">Broadcasting Ledger Events</span>
              </div>
            </div>

            {/* Terminal Feed View */}
            <div className="bg-[#ffffff] border border-[#cbd5e1]/30 p-4 font-mono text-xs text-[#090d16] flex flex-col gap-2 max-h-72 overflow-y-auto">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#f0f7fc] pb-1.5 hover:bg-[#f5f9fe] p-1.5 transition-colors gap-1"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[#0072bc] font-bold">[{log.timestamp}]</span>
                    <span className="text-[#b9c7e4] font-semibold">{log.actor}</span>
                    <span className="text-[#090d16]">{log.action}</span>
                    <span className="bg-[#f0f7fc] text-[#0072bc] px-1.5 py-0.5 text-[10px]">{log.entity}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#64748b] text-[11px]">
                    <span>{log.ip}</span>
                    <span className="text-[#0072bc]">{log.hash}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
