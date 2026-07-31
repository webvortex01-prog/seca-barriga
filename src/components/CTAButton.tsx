import React from 'react';

interface CTAButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function CTAButton({ children, className = '' }: CTAButtonProps) {
  return (
    <a
      href="https://pay.kiwify.com.br/9T7Gph1"
      className={`block w-full text-center bg-green-500 hover:bg-green-400 text-black font-black py-4 px-6 rounded-xl text-lg sm:text-xl shadow-[0_10px_20px_rgba(34,197,94,0.3)] hover:-translate-y-1 transition-all duration-200 ease-in-out uppercase tracking-tight ${className}`}
    >
      {children}
    </a>
  );
}
