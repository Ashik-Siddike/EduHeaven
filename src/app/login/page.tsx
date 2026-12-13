'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Shield, Key, Lock, ArrowRight, CheckCircle2, UserCheck, GraduationCap, Building2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ssoProvider, setSsoProvider] = useState<'credentials' | 'microsoft' | 'google' | 'okta'>('credentials');
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'learner' | 'faculty' | 'enterprise' | 'admin'>('learner');

  const rolePresets = [
    {
      id: 'learner' as const,
      title: 'Postgraduate Learner',
      desc: 'Access enrolled diplomas, labs & player',
      email: 'eleanor.thorne@alumni.cam.ac.uk',
      destination: '/dashboard',
      icon: GraduationCap,
    },
    {
      id: 'faculty' as const,
      title: 'Faculty / Examiner',
      desc: 'Grade capstones & host office hours',
      email: 'a.vance@faculty.eduheaven.ac.uk',
      destination: '/instructors/dr-alistair-vance',
      icon: UserCheck,
    },
    {
      id: 'enterprise' as const,
      title: 'Corporate Sponsor',
      desc: 'Configure seats & pro-forma invoices',
      email: 'procurement@barclays.co.uk',
      destination: '/business-training',
      icon: Building2,
    },
    {
      id: 'admin' as const,
      title: 'Academy Operations',
      desc: 'Audit consensus ledger & certificates',
      email: 'admin.senate@eduheaven.ac.uk',
      destination: '/admin',
      icon: Shield,
    },
  ];

  const handleSelectRole = (roleId: typeof selectedRole) => {
    setSelectedRole(roleId);
    const preset = rolePresets.find((r) => r.id === roleId);
    if (preset) {
      setEmail(preset.email);
      setPassword('••••••••••••');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const target = rolePresets.find((r) => r.id === selectedRole)?.destination || '/dashboard';

    setTimeout(() => {
      setLoading(false);
      router.push(target);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#090d16] pt-6 pb-20 flex items-center justify-center px-4 sm:px-6">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0072bc]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-xl bg-[#f8fcff] border border-[#0072bc]/30 p-6 sm:p-10 shadow-2xl relative z-10">
        {/* Seal and Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative h-14 w-56 mb-3">
            <Image
              src="/assets/logo_dark_theme.png"
              alt="EduHeaven London Academy Official Seal"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#0072bc] font-bold">
            Canary Wharf Secure Gateway
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold uppercase text-[#090d16] mt-1 font-['Syne']">
            Single Sign-On Portal
          </h1>
          <p className="text-xs text-[#64748b] mt-1">
            Enterprise SAML 2.0 / Okta / Azure AD &amp; Multi-Factor Authenticated
          </p>
        </div>

        {/* Role Quick Selector */}
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0072bc] mb-2">
            Select Demonstration Persona / Role:
          </label>
          <div className="grid grid-cols-2 gap-2">
            {rolePresets.map((r) => {
              const Icon = r.icon;
              const isSelected = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRole(r.id)}
                  className={`p-3 text-left border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#0072bc] bg-[#f5f9fe] text-[#090d16] shadow-[0_0_10px_rgba(233,195,73,0.15)]'
                      : 'border-[#cbd5e1]/30 bg-[#ffffff] text-[#64748b] hover:border-[#0072bc]/50 hover:text-[#0072bc]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#0072bc]' : 'text-[#64748b]'}`} />
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#0072bc]" />}
                  </div>
                  <div className="text-xs font-bold font-['Syne'] leading-tight">{r.title}</div>
                  <div className="text-[10px] text-[#64748b] line-clamp-1 mt-0.5">{r.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#64748b] mb-1 font-mono">
              Academic Institutional Email:
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@company.co.uk or name@ac.uk"
              className="w-full px-4 py-3 bg-[#ffffff] border border-[#cbd5e1]/50 text-[#090d16] font-mono text-xs focus:outline-none focus:border-[#0072bc] transition-colors"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs uppercase tracking-wider text-[#64748b] font-mono">
                Password / Passkey:
              </label>
              <a href="#" className="text-[11px] text-[#0072bc] hover:underline">
                Reset via FIDO2?
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 bg-[#ffffff] border border-[#cbd5e1]/50 text-[#090d16] font-mono text-xs focus:outline-none focus:border-[#0072bc] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#0072bc] hover:bg-[#005fa0] text-[#ffffff] font-bold uppercase tracking-widest text-xs font-['Syne'] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(233,195,73,0.3)] mt-6 disabled:opacity-60"
          >
            {loading ? (
              <span>Authenticating Cryptographic Token...</span>
            ) : (
              <>
                <span>Sign In to {rolePresets.find((r) => r.id === selectedRole)?.title}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* SSO Options */}
        <div className="mt-8 pt-6 border-t border-[#cbd5e1]/30 text-center">
          <span className="text-[11px] uppercase tracking-wider text-[#64748b] block mb-3 font-mono">
            Or Authenticate with Sovereign Federated IdP:
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleSelectRole('enterprise')}
              className="py-2.5 px-3 bg-[#ffffff] border border-[#cbd5e1]/40 hover:border-[#0072bc] text-xs font-mono text-[#334155] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Microsoft 365</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectRole('enterprise')}
              className="py-2.5 px-3 bg-[#ffffff] border border-[#cbd5e1]/40 hover:border-[#0072bc] text-xs font-mono text-[#334155] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Google Cloud</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectRole('admin')}
              className="py-2.5 px-3 bg-[#ffffff] border border-[#cbd5e1]/40 hover:border-[#0072bc] text-xs font-mono text-[#334155] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Okta SAML</span>
            </button>
          </div>
        </div>

        {/* Security Footer */}
        <div className="mt-6 pt-4 border-t border-[#cbd5e1]/20 flex items-center justify-between text-[11px] text-[#64748b] font-mono">
          <span className="flex items-center gap-1 text-[#0072bc]">
            <Lock className="w-3.5 h-3.5" />
            TLS 1.3 / HSM Key Signed
          </span>
          <span>Canary Wharf Node 04</span>
        </div>
      </div>
    </div>
  );
}
