import React from 'react';
import { CTAButton } from './CTAButton';

export function Offer() {
  return (
    <section className="p-8 lg:p-12 bg-black flex flex-col items-center border-t border-white/5 w-full">
      
      <div className="text-center mb-8">
        <p className="text-gray-500 font-medium line-through text-lg">De R$ 47,00</p>
        <div className="text-5xl sm:text-6xl font-black text-white tracking-tighter my-2 flex items-start justify-center gap-1 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          <span className="text-3xl mt-1 text-green-500">R$</span>
          14,97
        </div>
        <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-4">
          Acesso Imediato
        </p>
      </div>

      <div className="w-full max-w-md mb-10">
        <CTAButton className="bg-[#ff4500] hover:bg-[#e63e00] text-white shadow-[0_4px_20px_rgba(255,69,0,0.5)] border-0">
          SIM! QUERO DESINCHAR AGORA!
        </CTAButton>
        <p className="text-center text-[10px] sm:text-xs text-red-500 font-bold mt-4 uppercase tracking-widest">
          ⚠️ ATENÇÃO: Restam poucas vagas por esse valor!
        </p>
      </div>

      {/* Guarantee Box */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl max-w-md w-full">
        <div className="text-4xl drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">🛡️</div>
        <div className="text-center sm:text-left">
          <p className="text-[10px] font-bold uppercase text-gray-300 leading-none mb-1">Garantia Incondicional</p>
          <p className="text-xs text-gray-500 leading-snug">
            7 dias de risco zero ou seu dinheiro de volta. Sem perguntas.
          </p>
        </div>
      </div>

      <footer className="w-full max-w-6xl mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gray-500 border-2 border-black"></div>
            <div className="w-6 h-6 rounded-full bg-gray-600 border-2 border-black"></div>
            <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-black"></div>
          </div>
          <p className="text-[10px] text-gray-500 font-medium">+4.280 mulheres já transformaram seus corpos</p>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
          <span>Compra Segura</span>
          <span>Acesso Imediato</span>
        </div>
      </footer>

    </section>
  );
}
