import React from 'react';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Solution } from './components/Solution';
import { Testimonials } from './components/Testimonials';
import { Offer } from './components/Offer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-white flex flex-col items-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col border-x-0 lg:border-x-8 lg:border-y-8 border-[#1A1A1A] bg-[#0A0A0A] min-h-screen box-border overflow-hidden lg:rounded-xl lg:shadow-2xl lg:my-8">
        <Hero />
        <main 
          className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 lg:p-8 bg-cover" 
          style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #1a0505 0%, #0a0a0a 100%)" }}
        >
          <PainPoints />
          <Solution />
          <Testimonials />
        </main>
        <Offer />
      </div>
    </div>
  );
}
