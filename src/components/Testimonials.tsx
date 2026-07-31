import React from 'react';

export function Testimonials() {
  return (
    <section className="flex flex-col justify-center space-y-4 h-full">
      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-400 px-2 mb-2">
        Quem já testou aprova:
      </h3>
      
      <div className="space-y-4">
        <div className="bg-[#0B141A] p-4 rounded-xl rounded-tl-none border-l-4 border-green-500 shadow-md">
          <p className="text-xs sm:text-sm font-semibold text-green-400 mb-2">Amanda, 32</p>
          <p className="text-sm text-gray-300 leading-relaxed italic">
            "Meninas, achei que era gordura mas perdi 4kg de puro inchaço em 10 dias! Minha calça jeans 38 voltou a fechar, sem sofrimento 😍"
          </p>
        </div>

        <div className="bg-[#0B141A] p-4 rounded-xl rounded-tl-none border-l-4 border-green-500 shadow-md">
          <p className="text-xs sm:text-sm font-semibold text-green-400 mb-2">Camila, 28</p>
          <p className="text-sm text-gray-300 leading-relaxed italic">
            "Não fico mais sem o chá noturno. Acordo com a barriga colada nas costas, salvou minha autoestima pras festas de fim de ano!"
          </p>
        </div>

        <div className="bg-[#0B141A] p-4 rounded-xl rounded-tl-none border-l-4 border-green-500 shadow-md">
          <p className="text-xs sm:text-sm font-semibold text-green-400 mb-2">Renata, 35</p>
          <p className="text-sm text-gray-300 leading-relaxed italic">
            "Em 15 dias fiz o protocolo e fui pra praia sem canga. Indico pra todo mundo, melhor R$15 que já gastei na vida."
          </p>
        </div>
      </div>
    </section>
  );
}
