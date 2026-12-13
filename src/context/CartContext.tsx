'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, CartItem } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
  couponCode: string;
  discountPercent: number;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  subtotal: number;
  discountAmount: number;
  vatAmount: number; // 20% UK VAT
  total: number;
  itemsCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const VALID_COUPONS: Record<string, number> = {
  'LONDON15': 15,
  'SUMMER20': 20,
  'OFQUAL10': 10,
  'TECH25': 25,
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Initialize with initial course for realistic demonstration
  useEffect(() => {
    try {
      const saved = localStorage.getItem('eh_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      } else {
        // Default with Course 1 in cart
        setItems([
          {
            courseId: 'course-1',
            title: 'AWS & Azure Hybrid Cloud Solutions Architect Diploma',
            slug: 'aws-azure-hybrid-cloud-solutions-architect-diploma',
            price: 1450.00,
            thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
            instructorName: 'Dr. Alistair Vance, PhD, CISSP',
            category: 'Technology & Cloud',
          },
        ]);
      }
    } catch {
      // fallback
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('eh_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addToCart = (course: Course) => {
    setItems((prev) => {
      if (prev.some((item) => item.courseId === course.id)) {
        return prev;
      }
      return [
        ...prev,
        {
          courseId: course.id,
          title: course.title,
          slug: course.slug,
          price: course.salePrice || course.price,
          thumbnailUrl: course.thumbnailUrl,
          instructorName: course.instructor.name,
          category: course.category,
        },
      ];
    });
  };

  const removeFromCart = (courseId: string) => {
    setItems((prev) => prev.filter((item) => item.courseId !== courseId));
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountPercent(0);
    setCouponError(null);
  };

  const isInCart = (courseId: string) => items.some((item) => item.courseId === courseId);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (VALID_COUPONS[clean]) {
      setCouponCode(clean);
      setDiscountPercent(VALID_COUPONS[clean]);
      setCouponError(null);
      return true;
    } else {
      setCouponError('Invalid or expired coupon code. Try "LONDON15" or "TECH25".');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
    setCouponError(null);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const netAmount = subtotal - discountAmount;
  // Prices in UK course descriptions usually include VAT or 20% VAT is applied on checkout
  const vatAmount = netAmount * 0.20;
  const total = netAmount + vatAmount;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        couponCode,
        discountPercent,
        couponError,
        applyCoupon,
        removeCoupon,
        subtotal,
        discountAmount,
        vatAmount,
        total,
        itemsCount: items.length,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
