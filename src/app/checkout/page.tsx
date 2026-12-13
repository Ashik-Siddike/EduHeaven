'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { formatGBP } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, subtotal, vatAmount, discountAmount, clearCart } = useCart();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Account
  const [account, setAccount] = useState({
    fullName: 'Jonathan Sterling',
    email: 'j.sterling@london-bank.co.uk',
    phone: '+44 7911 234567',
  });

  // Step 2: Billing
  const [billing, setBilling] = useState({
    companyName: 'Barclays Capital Technologies',
    vatNumber: 'GB 123 4567 89',
    addressLine1: '5 North Colonnade, Canary Wharf',
    city: 'London',
    postcode: 'E14 4BB',
    country: 'United Kingdom',
  });

  // Step 3: Payment & Legal
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'klarna' | 'bacs'>('card');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExp, setCardExp] = useState('11/28');
  const [cardCvc, setCardCvc] = useState('882');
  const [digitalContentWaiver, setDigitalContentWaiver] = useState(false);
  const [termsConsent, setTermsConsent] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!digitalContentWaiver || !termsConsent) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setInvoiceNumber(`INV-2026-${Math.floor(100000 + Math.random() * 900000)}`);
      setOrderComplete(true);
      clearCart();
    }, 1500);
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-20 px-5 text-center">
        <h2 className="font-headline text-[24px] font-bold mb-4">No Active Order in Checkout</h2>
        <p className="font-title text-[14px] text-[#64748b] mb-6">
          Your cart is currently empty. Please select a course to continue.
        </p>
        <Link
          href="/courses"
          className="px-6 py-3 bg-[#0072bc] text-[#ffffff] font-title font-bold uppercase tracking-wider"
        >
          Browse Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {orderComplete ? (
          /* Order Confirmation Screen */
          <div className="max-w-2xl mx-auto bg-[#f5f9fe] border border-[#0072bc] p-8 lg:p-12 text-center shadow-2xl my-8">
            <div className="w-20 h-20 bg-[#0072bc] text-[#ffffff] rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl">
              <span className="material-symbols-outlined text-[44px]">verified</span>
            </div>

            <span className="font-title text-[12px] font-bold text-[#0072bc] tracking-widest uppercase block mb-1">
              Payment Confirmed • Immediate Enrolment Provisioned
            </span>
            <h1 className="font-headline text-[32px] font-bold text-[#090d16] mb-2">
              Welcome to EduHeaven London Academy
            </h1>
            <p className="font-title text-[14px] text-[#64748b] mb-6">
              Official Tax Receipt &amp; Invoice: <strong className="text-[#0072bc]">{invoiceNumber}</strong>
            </p>

            <div className="p-4 bg-[#f8fcff] border border-[#e2e8f0] text-left text-[13px] font-title space-y-2 mb-8">
              <div className="flex justify-between">
                <span className="text-[#64748b]">Learner:</span>
                <span className="text-[#090d16] font-semibold">{account.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b]">Registered Email:</span>
                <span className="text-[#090d16]">{account.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b]">UK VAT Status:</span>
                <span className="text-[#090d16]">20% Standard Rate (Receipt Emailed)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b]">Cloud Sandbox Provisioning:</span>
                <span className="text-[#0072bc] font-bold">AWS &amp; Azure Credentials Active</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="px-8 py-3.5 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg"
              >
                Access Learner Dashboard
              </Link>
              <Link
                href="/learn/course-1"
                className="px-6 py-3.5 border border-[#cbd5e1] text-[#090d16] font-title text-[14px] hover:border-[#0072bc] transition-colors"
              >
                Launch Course Player
              </Link>
            </div>
          </div>
        ) : (
          /* Active 3-Step Checkout Flow */
          <div>
            {/* Step Indicators */}
            <div className="max-w-4xl mx-auto mb-10">
              <div className="grid grid-cols-3 gap-2 text-center text-[12px] font-title font-bold uppercase tracking-wider">
                <div className={`p-3 border-b-2 ${step >= 1 ? 'border-[#0072bc] text-[#0072bc]' : 'border-[#e2e8f0] text-[#64748b]'}`}>
                  1. Learner Identity
                </div>
                <div className={`p-3 border-b-2 ${step >= 2 ? 'border-[#0072bc] text-[#0072bc]' : 'border-[#e2e8f0] text-[#64748b]'}`}>
                  2. UK VAT &amp; Billing
                </div>
                <div className={`p-3 border-b-2 ${step >= 3 ? 'border-[#0072bc] text-[#0072bc]' : 'border-[#e2e8f0] text-[#64748b]'}`}>
                  3. Secure Payment
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Current Step Form */}
              <div className="lg:col-span-8 bg-[#f5f9fe] border border-[#e2e8f0] p-6 lg:p-8 shadow-2xl">
                {step === 1 && (
                  <div>
                    <h2 className="font-headline text-[22px] font-bold text-[#090d16] mb-2">
                      Step 1: Registered Learner Account
                    </h2>
                    <p className="font-title text-[13px] text-[#64748b] mb-6">
                      Your accredited certificate and cloud sandbox credentials will be assigned to this name.
                    </p>

                    <div className="space-y-4 text-[13px] font-title">
                      <div>
                        <label className="block text-[#64748b] mb-1">Full Legal Name (as on passport / national ID) *</label>
                        <input
                          type="text"
                          required
                          value={account.fullName}
                          onChange={(e) => setAccount({ ...account, fullName: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[#64748b] mb-1">Primary Email Address *</label>
                          <input
                            type="email"
                            required
                            value={account.email}
                            onChange={(e) => setAccount({ ...account, email: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                        <div>
                          <label className="block text-[#64748b] mb-1">Mobile Phone (for 2FA SMS / alerts)</label>
                          <input
                            type="tel"
                            value={account.phone}
                            onChange={(e) => setAccount({ ...account, phone: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                      </div>

                      <div className="pt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="px-8 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors"
                        >
                          Continue to Billing Address
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-headline text-[22px] font-bold text-[#090d16] mb-2">
                      Step 2: UK VAT &amp; Corporate Billing Details
                    </h2>
                    <p className="font-title text-[13px] text-[#64748b] mb-6">
                      Required for official UK HMRC tax invoice generation and employer reimbursement.
                    </p>

                    <div className="space-y-4 text-[13px] font-title">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[#64748b] mb-1">Organisation / Company Name (Optional)</label>
                          <input
                            type="text"
                            value={billing.companyName}
                            onChange={(e) => setBilling({ ...billing, companyName: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                        <div>
                          <label className="block text-[#64748b] mb-1">VAT Number (UK / EU)</label>
                          <input
                            type="text"
                            value={billing.vatNumber}
                            onChange={(e) => setBilling({ ...billing, vatNumber: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[#64748b] mb-1">Billing Street Address *</label>
                        <input
                          type="text"
                          required
                          value={billing.addressLine1}
                          onChange={(e) => setBilling({ ...billing, addressLine1: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[#64748b] mb-1">City / Town *</label>
                          <input
                            type="text"
                            required
                            value={billing.city}
                            onChange={(e) => setBilling({ ...billing, city: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                        <div>
                          <label className="block text-[#64748b] mb-1">Postal Code *</label>
                          <input
                            type="text"
                            required
                            value={billing.postcode}
                            onChange={(e) => setBilling({ ...billing, postcode: e.target.value })}
                            className="w-full px-4 py-2.5 bg-[#f8fcff] border border-[#cbd5e1] text-[#090d16] focus:outline-none focus:border-[#0072bc]"
                          />
                        </div>
                        <div>
                          <label className="block text-[#64748b] mb-1">Country</label>
                          <input
                            type="text"
                            readOnly
                            value={billing.country}
                            className="w-full px-4 py-2.5 bg-[#f0f7fc] border border-[#cbd5e1] text-[#334155]"
                          />
                        </div>
                      </div>

                      <div className="pt-4 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-[#64748b] hover:text-[#0072bc]"
                        >
                          ← Back to Identity
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="px-8 py-3 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors"
                        >
                          Continue to Payment
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={handleCompleteOrder}>
                    <h2 className="font-headline text-[22px] font-bold text-[#090d16] mb-2">
                      Step 3: Secure Payment &amp; Statutory Consent
                    </h2>
                    <p className="font-title text-[13px] text-[#64748b] mb-6">
                      Card data is tokenized directly via Stripe. No credit card information is stored on our servers.
                    </p>

                    {/* Payment Method Selector */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 border text-center font-title text-[12px] font-bold uppercase transition-all ${
                          paymentMethod === 'card'
                            ? 'border-[#0072bc] bg-[#f0f7fc] text-[#0072bc]'
                            : 'border-[#e2e8f0] bg-[#f8fcff] text-[#64748b]'
                        }`}
                      >
                        Credit / Debit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('klarna')}
                        className={`p-3 border text-center font-title text-[12px] font-bold uppercase transition-all ${
                          paymentMethod === 'klarna'
                            ? 'border-[#0072bc] bg-[#f0f7fc] text-[#0072bc]'
                            : 'border-[#e2e8f0] bg-[#f8fcff] text-[#64748b]'
                        }`}
                      >
                        Klarna 3-Pay (£{(total / 3).toFixed(2)}/mo)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('bacs')}
                        className={`p-3 border text-center font-title text-[12px] font-bold uppercase transition-all ${
                          paymentMethod === 'bacs'
                            ? 'border-[#0072bc] bg-[#f0f7fc] text-[#0072bc]'
                            : 'border-[#e2e8f0] bg-[#f8fcff] text-[#64748b]'
                        }`}
                      >
                        BACS Wire Transfer
                      </button>
                    </div>

                    {/* Card fields */}
                    <div className="p-4 bg-[#f8fcff] border border-[#e2e8f0] space-y-3 mb-6 text-[13px] font-title">
                      <div>
                        <label className="block text-[#64748b] mb-1">Card Number (Stripe Test Simulation)</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-4 py-2 bg-[#f5f9fe] border border-[#cbd5e1] text-[#090d16]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[#64748b] mb-1">Expiration MM/YY</label>
                          <input
                            type="text"
                            value={cardExp}
                            onChange={(e) => setCardExp(e.target.value)}
                            className="w-full px-4 py-2 bg-[#f5f9fe] border border-[#cbd5e1] text-[#090d16]"
                          />
                        </div>
                        <div>
                          <label className="block text-[#64748b] mb-1">CVC Code</label>
                          <input
                            type="text"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full px-4 py-2 bg-[#f5f9fe] border border-[#cbd5e1] text-[#090d16]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* UK Consumer Contracts Regulations 2013 Statutory Checkbox */}
                    <div className="p-4 bg-[#ffffff] border border-[#0072bc]/40 space-y-3 mb-6">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={digitalContentWaiver}
                          onChange={(e) => setDigitalContentWaiver(e.target.checked)}
                          className="w-4 h-4 mt-0.5 accent-[#0072bc]"
                        />
                        <span className="text-[12px] font-title text-[#090d16] leading-relaxed">
                          <strong className="text-[#0072bc]">UK Statutory Digital Content Waiver:</strong> I hereby request immediate digital access to the curriculum modules upon payment completion and acknowledge that I thereby lose my statutory 14-day cancellation right under the UK Consumer Contracts Regulations 2013.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer pt-2 border-t border-[#e2e8f0]">
                        <input
                          type="checkbox"
                          required
                          checked={termsConsent}
                          onChange={(e) => setTermsConsent(e.target.checked)}
                          className="w-4 h-4 mt-0.5 accent-[#0072bc]"
                        />
                        <span className="text-[12px] font-title text-[#64748b] leading-relaxed">
                          I agree to the EduHeaven London Academy Terms of Enrolment, Student Code of Conduct, and Privacy Notice.
                        </span>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-[#64748b] hover:text-[#0072bc] text-[13px] font-title"
                      >
                        ← Back to Billing
                      </button>
                      <button
                        type="submit"
                        disabled={isProcessing || !digitalContentWaiver || !termsConsent}
                        className={`px-8 py-3.5 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider transition-all shadow-xl ${
                          isProcessing || !digitalContentWaiver || !termsConsent
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-[#005fa0]'
                        }`}
                      >
                        {isProcessing ? 'Authorizing with Stripe SCA...' : `Authorise Payment of ${formatGBP(total)}`}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Mini Summary */}
              <div className="lg:col-span-4 bg-[#f5f9fe] border border-[#e2e8f0] p-6 shadow-xl">
                <h3 className="font-headline text-[17px] font-bold text-[#090d16] mb-4 pb-2 border-b border-[#e2e8f0]">
                  Order Items ({items.length})
                </h3>
                <div className="divide-y divide-[#e2e8f0] mb-4">
                  {items.map((item) => (
                    <div key={item.courseId} className="py-2.5 flex justify-between text-[13px] font-title">
                      <div className="pr-2">
                        <span className="text-[#090d16] block line-clamp-1">{item.title}</span>
                        <span className="text-[11px] text-[#64748b]">{item.category}</span>
                      </div>
                      <span className="text-[#0072bc] font-bold shrink-0">{formatGBP(item.price)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#e2e8f0] pt-3 space-y-2 text-[13px] font-title text-[#64748b]">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="text-[#090d16]">{formatGBP(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#0072bc]">
                      <span>Discount:</span>
                      <span>-{formatGBP(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>UK VAT (20%):</span>
                    <span className="text-[#090d16]">{formatGBP(vatAmount)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#e2e8f0] text-[16px] font-headline font-bold text-[#0072bc]">
                    <span>Total Due:</span>
                    <span>{formatGBP(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
