'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { formatGBP } from '@/lib/utils';

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    removeFromCart,
    couponCode,
    discountPercent,
    couponError,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    vatAmount,
    total,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon) {
      applyCoupon(inputCoupon);
    }
  };

  return (
    <div className="w-full bg-[#ffffff] text-[#090d16] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#e2e8f0] pb-6 mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-headline text-[30px] sm:text-[38px] font-bold text-[#090d16]">
              Enrolment Cart
            </h1>
            <p className="font-title text-[14px] text-[#64748b]">
              Review your course enrolments before proceeding to secure UK checkout.
            </p>
          </div>
          <Link
            href="/courses"
            className="text-[13px] font-title text-[#0072bc] hover:underline flex items-center gap-1"
          >
            <span>Continue Browsing</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-[#f5f9fe] border border-[#e2e8f0] p-16 text-center my-8">
            <span className="material-symbols-outlined text-[#0072bc] text-[56px] mb-3 block">
              shopping_bag
            </span>
            <h2 className="font-headline text-[24px] font-bold text-[#090d16] mb-2">
              Your Enrolment Cart is Empty
            </h2>
            <p className="font-body text-[15px] text-[#64748b] max-w-md mx-auto mb-6">
              You have not added any diplomas or courses to your cart yet. Explore our Ofqual-aligned London curriculum.
            </p>
            <Link
              href="/courses"
              className="px-8 py-3.5 bg-[#0072bc] text-[#ffffff] font-title text-[13px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors inline-block"
            >
              Explore Course Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Cart Items List */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.courseId}
                  className="bg-[#f5f9fe] border border-[#e2e8f0] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-[#0072bc]/40 transition-colors shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-20 shrink-0 border border-[#e2e8f0] overflow-hidden">
                      <Image
                        src={item.thumbnailUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-title font-bold text-[#0072bc] uppercase tracking-wider block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-headline text-[17px] font-bold text-[#090d16] mb-1">
                        <Link href={`/courses/${item.slug}`} className="hover:text-[#005fa0]">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-[12px] font-title text-[#64748b]">
                        Faculty: {item.instructorName}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-3 sm:pt-0 border-t sm:border-0 border-[#e2e8f0]">
                    <span className="font-headline text-[22px] font-bold text-[#0072bc]">
                      {formatGBP(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.courseId)}
                      className="text-[12px] font-title text-[#ffb4ab] hover:underline flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {/* Trust Callout */}
              <div className="p-4 bg-[#f8fcff] border border-[#e2e8f0] flex items-center gap-3 text-[13px] font-title text-[#64748b] mt-2">
                <span className="material-symbols-outlined text-[#0072bc] text-[20px] shrink-0">
                  verified_user
                </span>
                <span>
                  All enrolments grant lifetime syllabus updates, dedicated UK AWS cloud sandbox credentials, and tamper-proof cryptographic ledger verification.
                </span>
              </div>
            </div>

            {/* Right: Order Summary Card */}
            <div className="lg:col-span-4 bg-[#f5f9fe] border border-[#0072bc]/30 p-6 shadow-2xl sticky top-28">
              <h2 className="font-headline text-[20px] font-bold text-[#090d16] pb-3 border-b border-[#e2e8f0] mb-4">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="mb-6">
                <label className="block text-[12px] font-title text-[#64748b] mb-1.5">
                  Promotional Voucher or Coupon Code:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder="e.g. LONDON15 or TECH25"
                    className="flex-1 px-3 py-2 bg-[#f8fcff] border border-[#cbd5e1]/50 text-[#090d16] text-[13px] uppercase font-title focus:outline-none focus:border-[#0072bc]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#e2e8f0] text-[#090d16] hover:bg-[#0072bc] hover:text-[#ffffff] font-title text-[12px] font-bold uppercase transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[12px] text-[#ffb4ab] font-title mt-1.5">{couponError}</p>
                )}
                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-[12px] font-title text-[#0072bc] mt-2 bg-[#ffffff] p-2 border border-[#0072bc]/30">
                    <span>Coupon &ldquo;{couponCode}&rdquo; Applied ({discountPercent}% Off)</span>
                    <button type="button" onClick={removeCoupon} className="hover:underline font-bold">
                      Remove
                    </button>
                  </div>
                )}
              </form>

              {/* Cost Calculations */}
              <div className="space-y-3 text-[14px] font-title text-[#334155] pb-4 border-b border-[#e2e8f0]">
                <div className="flex justify-between">
                  <span>Course Subtotal</span>
                  <span className="text-[#090d16] font-semibold">{formatGBP(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#0072bc]">
                    <span>Discount ({discountPercent}%)</span>
                    <span>-{formatGBP(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>UK VAT (Standard 20%)</span>
                  <span className="text-[#090d16] font-semibold">{formatGBP(vatAmount)}</span>
                </div>
              </div>

              {/* Total Due */}
              <div className="py-4 flex justify-between items-baseline mb-6">
                <div>
                  <span className="font-headline text-[18px] font-bold text-[#090d16] block">
                    Total Payable
                  </span>
                  <span className="text-[11px] font-title text-[#64748b] uppercase">
                    Settled in GBP (£) via Stripe
                  </span>
                </div>
                <span className="font-headline text-[32px] font-black text-[#0072bc]">
                  {formatGBP(total)}
                </span>
              </div>

              {/* Proceed to Checkout button */}
              <Link
                href="/checkout"
                className="w-full py-4 bg-[#0072bc] text-[#ffffff] font-title text-[14px] font-bold uppercase tracking-wider hover:bg-[#005fa0] transition-colors shadow-lg block text-center"
              >
                Proceed to Checkout (Step 1 of 3)
              </Link>

              <div className="mt-4 flex items-center justify-center gap-3 text-[12px] font-title text-[#64748b]">
                <span className="material-symbols-outlined text-[16px] text-[#0072bc]">lock</span>
                <span>PCI-DSS SAQ A Compliant Encrypted Stripe Portal</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
