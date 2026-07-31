import React from 'react';
import { CTAButton } from './CTAButton';

export function Hero() {
  return (
    <header className="bg-gradient-to-b from-[#151515] to-[#0A0A0A] p-8 lg:p-12 text-center border-b border-red-900/30 flex flex-col items-center">
      <div className="inline-block px-3 py-1 mb-4 text-[10px] sm:text-xs font-bold tracking-widest text-white uppercase bg-red-600 rounded-full animate-pulse border border-red-500">
        OFERTA EXCLUSIVA: APENAS HOJE
      </div>
      
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-red-600 uppercase leading-none tracking-tighter drop-shadow-[0_0_15px_rgba(220,38,38,0.5)] mb-6 max-w-4xl">
        Volte a vestir sua calça mais apertada em apenas 15 dias!
      </h1>
      
      <p className="text-lg sm:text-xl text-gray-300 font-medium mb-10 max-w-2xl">
        O seu problema <strong className="text-white font-black">não é gordura</strong>. Você está sofrendo com inchaço severo e retenção de líquido que estão deformando o seu corpo.
      </p>
      
      <div className="w-full max-w-md">
        <CTAButton className="animate-pulse shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          Quero desinchar agora por apenas R$ 14,97
        </CTAButton>
      </div>
      
      <p className="text-[10px] text-gray-500 mt-5 flex items-center justify-center gap-2 font-medium uppercase tracking-widest">
        <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
        Pagamento 100% Seguro
      </p>
    </header>
  );
}
