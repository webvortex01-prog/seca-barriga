import React from 'react';

export function Solution() {
  return (
    <section className="flex flex-col justify-center bg-gradient-to-b from-[#1c1c1c] to-black p-6 sm:p-8 rounded-2xl border border-green-500/20 shadow-[0_0_50px_rgba(34,197,94,0.1)] h-full">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-green-500 uppercase tracking-tight mb-2">
          S.O.S. Seca Barriga
        </h2>
        <p className="text-[11px] sm:text-xs text-gray-400 font-mono tracking-widest uppercase">
          Protocolo de Emergência 15 Dias
        </p>
      </div>

      <div className="space-y-4 w-full">
        <div className="flex items-center gap-3 text-sm sm:text-base bg-white/5 p-3 rounded-xl border border-white/5">
          <span className="bg-green-600 text-white rounded-full p-1.5 shrink-0 text-xs">✅</span>
          <span className="text-gray-200 leading-snug"><b>O Suco Seca-Tudo:</b> A mistura exata para eliminar líquido retido logo nos primeiros 3 dias.</span>
        </div>
        <div className="flex items-center gap-3 text-sm sm:text-base bg-white/5 p-3 rounded-xl border border-white/5">
          <span className="bg-green-600 text-white rounded-full p-1.5 shrink-0 text-xs">✅</span>
          <span className="text-gray-200 leading-snug"><b>Despertador Metabólico:</b> O segredo matinal para destravar seu metabolismo.</span>
        </div>
        <div className="flex items-center gap-3 text-sm sm:text-base bg-white/5 p-3 rounded-xl border border-white/5">
          <span className="bg-green-600 text-white rounded-full p-1.5 shrink-0 text-xs">✅</span>
          <span className="text-gray-200 leading-snug"><b>O Chá Noturno:</b> Durma profundamente e acorde com a barriga desinchada.</span>
        </div>
      </div>
    </section>
  );
}
