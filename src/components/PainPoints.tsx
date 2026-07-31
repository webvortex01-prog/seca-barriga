import React from 'react';

export function PainPoints() {
  return (
    <section className="flex flex-col justify-center space-y-4 bg-black/40 p-6 rounded-2xl border border-white/5 backdrop-blur-md h-full">
      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-red-500 flex items-center gap-2 mb-2">
        <span className="w-2 h-2 bg-red-500 rounded-full"></span> Chega de sofrer com:
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-4 bg-red-900/10 rounded-lg border border-red-900/20 text-sm">
          <span className="text-red-500 shrink-0 mt-0.5">❌</span>
          <p className="text-gray-300 font-medium leading-tight">
            Roupas que antes serviam perfeitamente, agora te apertam e marcam a barriga o dia todo.
          </p>
        </div>
        <div className="flex items-start gap-3 p-4 bg-red-900/10 rounded-lg border border-red-900/20 text-sm">
          <span className="text-red-500 shrink-0 mt-0.5">❌</span>
          <p className="text-gray-300 font-medium leading-tight">
            Acorda se sentindo bem, mas chega ao fim do dia com a barriga dura e parecendo grávida.
          </p>
        </div>
        <div className="flex items-start gap-3 p-4 bg-red-900/10 rounded-lg border border-red-900/20 text-sm">
          <span className="text-red-500 shrink-0 mt-0.5">❌</span>
          <p className="text-gray-300 font-medium leading-tight">
            Foge do espelho e morre de vergonha de colocar um biquíni ou uma blusa mais justa.
          </p>
        </div>
      </div>
    </section>
  );
}
