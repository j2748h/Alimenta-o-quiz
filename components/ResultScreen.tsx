import React, { useEffect, useState } from 'react';
import { SelectedAnswers } from '../types';
import { QUESTIONS } from '../constants';
import { ArrowRight, MessageCircle, ShieldCheck, Star } from 'lucide-react';

interface ResultScreenProps {
  answers: SelectedAnswers;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ answers }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  // Calculate score strictly based on the options defined in constants.ts
  const totalScore = QUESTIONS.reduce((acc, q, idx) => {
    const selectedValue = answers[idx];
    const option = q.options.find(o => o.value === selectedValue);
    return acc + (option?.points || 0);
  }, 0);

  let badgeColor = "";
  let badgeText = "";
  let descriptionText = "";
  let feedbackText = "";

  if (totalScore <= 4) {
    badgeColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
    badgeText = "Rotina mais organizada";
    descriptionText = "Suas respostas sugerem que planejar a alimentação já faz parte da sua rotina.";
    feedbackText = "O guia é opcional. Você pode consultá-lo se quiser novas ideias de receitas e organização.";
  } else if (totalScore <= 10) {
    badgeColor = "bg-amber-100 text-amber-800 border-amber-200";
    badgeText = "Hábitos para explorar";
    descriptionText = "Suas respostas sugerem alguns pontos da rotina que você pode explorar.";
    feedbackText = "Experimente começar por um ajuste que caiba no seu dia, como planejar uma ou duas refeições.";
  } else {
    badgeColor = "bg-rose-100 text-rose-800 border-rose-200";
    badgeText = "Planejamento pode ajudar";
    descriptionText = "Suas respostas indicam que talvez seja útil começar com uma organização mais simples das refeições.";
    feedbackText = "O guia traz exemplos educativos. Se precisar de orientação individual, procure um profissional de saúde.";
  }

  const whatsappMessage = [
    'Olá! Fiz o quiz de hábitos do Saúde Sem Segredos.',
    `Resumo educativo do meu resultado: ${badgeText}.`,
    'Tenho interesse no Saúde Sem Segredos e gostaria de saber mais sobre o projeto.'
  ].join('\n');
  const whatsappUrl = `https://wa.me/5598989190240?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 pb-24 overflow-x-hidden selection:bg-emerald-600 selection:text-white">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-emerald-100/40 via-emerald-50/20 to-transparent"></div>
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <header className="relative z-10 pt-24 pb-40 px-6 text-center">
        <div className={`max-w-4xl mx-auto transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="relative inline-flex items-center gap-4 bg-white px-8 py-3.5 rounded-full shadow-premium border border-emerald-50 mb-12">
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-700 font-mono">Resultado do quiz de hábitos</span>
          </div>
          <h1 className="text-4xl md:text-[4.5rem] font-serif font-bold text-slate-950 mb-8 leading-[1.05] tracking-tighter">
            Seu resultado <br/>
            <span className="italic font-light text-emerald-600">está pronto.</span>
          </h1>
        </div>
      </header>

      <main className="relative z-20 max-w-4xl mx-auto px-6 -mt-24">
        <div className="space-y-12">
          
          {/* RESULTADO PERSONALIZADO */}
          <div className="bg-white rounded-[4rem] shadow-premium p-8 md:p-16 border border-white/50 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/40 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
            
            <div className="text-center mb-12">
              <h2 className="text-emerald-600 text-[11px] font-black uppercase tracking-[0.5em] mb-4">Pontuação Obtida:</h2>
              <div className="text-5xl md:text-6xl font-serif font-bold text-slate-950 mb-4">{totalScore} <span className="text-xl text-slate-400 font-sans font-light">/ 18 pontos</span></div>
              <div className={`inline-block px-6 py-2.5 rounded-full border text-sm font-bold uppercase tracking-wider ${badgeColor}`}>
                {badgeText}
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-xl md:text-2xl text-slate-800 leading-relaxed font-serif italic text-center max-w-2xl mx-auto">
                "{descriptionText}"
              </p>
              
              <div className="p-8 bg-emerald-50/50 rounded-[2.5rem] border border-emerald-100 max-w-3xl mx-auto">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-4 flex items-center justify-center gap-2">
                   <ShieldCheck size={14} /> Entenda suas respostas
                </h4>
                <p className="text-base text-slate-600 leading-relaxed text-center italic font-light">
                  {feedbackText}
                </p>
              </div>
            </div>
          </div>

          {/* O QUE O GUIA OFERECE CARD */}
          <div className="bg-slate-950 rounded-[3.5rem] p-10 md:p-14 text-white relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest">
                  <Star size={12} className="fill-current" /> Conteúdo do Guia
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
                   O que você recebe no Alimentação Inteligente
                 </h3>
                 <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">
                   Um guia educativo sobre planejamento alimentar e hábitos, sem promessa de emagrecimento.
                </p>
              </div>
              
              <div className="lg:col-span-5 space-y-4">
                {[
                   { text: "PDF de 114 páginas", desc: "Edição ampliada de dezembro de 2026." },
                   { text: "30 receitas", desc: "Ideias para variar as refeições." },
                   { text: "20 exercícios", desc: "Orientações educativas para consultar no seu ritmo." },
                   { text: "Plano de 30 dias", desc: "Um roteiro para organizar a rotina." }
                ].map((item, id) => (
                  <div key={id} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">✔</div>
                    <div>
                      <p className="text-sm font-bold text-white">{item.text}</p>
                      <p className="text-xs text-slate-400 font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* OFERTA ESPECIAL COMPONENT */}
          <div className="bg-white rounded-[4rem] p-8 md:p-16 border-2 border-emerald-500/30 shadow-premium relative overflow-hidden max-w-3xl mx-auto text-center space-y-10">
            
             <div className="pt-6 space-y-4">
               <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-950">Conheça o e-book</h3>
               <p className="text-slate-500 font-light leading-relaxed max-w-lg mx-auto">
                 Quer saber mais sobre o Alimentação Inteligente e o projeto Saúde Sem Segredos? Converse com a gente no WhatsApp.
               </p>
             </div>

            {/* Price Box */}
            <div className="p-8 bg-emerald-50/50 rounded-[2.5rem] border border-emerald-100/80 max-w-md mx-auto relative overflow-hidden">
               <div className="space-y-2">
                 <p className="text-slate-500 text-sm">Preço normal: <del>R$ 45,80</del></p>
                 <p className="text-emerald-700 text-sm font-bold">Com 50% de desconto</p>
                 <p className="text-4xl md:text-5xl font-black text-emerald-700">R$ 22,90</p>
                 <p className="text-slate-500 text-sm">Confira o total, as taxas e os descontos disponíveis na Cakto antes de pagar.</p>
               </div>
            </div>

            <div className="space-y-6 max-w-xl mx-auto">
              <div className="text-slate-500 text-sm font-light space-y-1">
                 <p>✓ Acesso digital após a aprovação do pagamento.</p>
                 <p>✓ Pagamento único, sem renovação. Depois de baixar o PDF, ele fica com você.</p>
                 <p>✓ Futuras edições do e-book e revisões do plano de 30 dias sem nova cobrança. Receitas mensais na área de membros, conforme publicação.</p>
                 <p>✓ Grupo privado de compradores em preparação. Quando disponível, a entrada será opcional e por convite privado após confirmar a compra.</p>
                 <p>✓ Garantia de 7 dias.</p>
              </div>

              <p className="text-sm text-slate-600">
                Já comprou? Procure o e-mail de confirmação da Cakto ou{' '}
                <a href="https://e-book-alimenta-o.vercel.app/#recuperar-acesso" className="font-bold text-emerald-700 underline underline-offset-4">veja como recuperar o acesso</a>.
              </p>

              {/* Call to action button */}
              <a 
                 href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full overflow-hidden bg-emerald-600 text-white font-bold py-8 px-8 rounded-[2.5rem] shadow-2xl shadow-emerald-200 hover:bg-emerald-700 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-4 text-xl tracking-wide uppercase"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none"></div>
                <MessageCircle className="w-6 h-6 shrink-0" />
                <span>Conversar no WhatsApp</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </a>

               <p className="text-xs text-slate-500">
                 O WhatsApp abre com um resumo educativo do resultado. Você pode revisar e editar a mensagem antes de enviar. O quiz não é uma avaliação médica ou nutricional.
               </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default ResultScreen;
