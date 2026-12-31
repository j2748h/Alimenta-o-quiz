import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  Heart, 
  Clock, 
  ChevronDown, 
  Sparkles, 
  Star, 
  ShieldCheck, 
  Target, 
  ClipboardList, 
  Brain, 
  Shield, 
  Zap,
  Utensils,
  BookOpen,
  Info,
  Apple,
  Lock,
  Check,
  X,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { FAQS, getCheckoutUrl } from '../constants';

const TypewriterText: React.FC<{ text: string; speed?: number }> = ({ text, speed = 8 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, index + 1));
      index++;
      if (index >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayedText}
      {isTyping && (
        <span className="inline-block w-[3px] h-[1.1em] ml-1 bg-emerald-500 animate-pulse align-middle" />
      )}
    </span>
  );
};

const checkoutItems = [
  { tag: "Guia completo", icon: "📖", title: "E-book digital de 114 páginas", description: "O PDF completo da edição ampliada de dezembro de 2026." },
  { tag: "Receitas", icon: "🥗", title: "30 receitas", description: "Opções para variar as refeições com ingredientes do dia a dia." },
  { tag: "Atividade física", icon: "🏃", title: "20 exercícios", description: "Sugestões educativas de movimento para consultar no seu ritmo." },
  { tag: "Planejamento", icon: "📅", title: "Plano de 30 dias", description: "Um roteiro para organizar hábitos e colocar o conteúdo em prática." },
];

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselTimerKey, setCarouselTimerKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % checkoutItems.length);
    }, 20000);
    return () => clearInterval(timer);
  }, [carouselTimerKey]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % checkoutItems.length);
    setCarouselTimerKey((key) => key + 1);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + checkoutItems.length) % checkoutItems.length);
    setCarouselTimerKey((key) => key + 1);
  };


  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden selection:bg-emerald-600/10">
      
      {/* --- HERO SECTION --- */}
      <section className="sss-brand-hero relative flex items-center pt-14 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[90%] bg-emerald-50/60 rounded-full blur-[120px] animate-pulse-soft"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-[50%] h-[70%] bg-green-50/40 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-5xl mx-auto w-full relative z-10 text-center">
          <div className={`space-y-12 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-slate-100 animate-fade-in-down">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <ClipboardList className="w-4 h-4 text-emerald-600" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-600">
                  Teste Rápido de 1 Minuto
                </span>
              </div>

            </div>

            <h1 className="text-4xl md:text-[4.5rem] font-serif font-bold text-slate-950 leading-[1.05] tracking-tighter">
              Sua alimentação está <br/>
              <span className="italic font-light text-emerald-600 relative inline-block">
                ajudando ou atrapalhando
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-emerald-100 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
              <br/> a sua saúde?
            </h1>

            <div className="max-w-3xl mx-auto">
              <p className="text-slate-600 text-lg md:text-2xl font-light leading-relaxed">
                Responda a seis perguntas para refletir sobre seus hábitos e conhecer um guia de alimentação e organização para a rotina. O quiz não é um diagnóstico.
              </p>
            </div>

            <div className="flex flex-col items-center gap-8 pt-6">
              <button
                onClick={onStart}
                className="group relative w-full sm:w-auto overflow-hidden sss-brand-primary text-white font-bold py-6 px-5 sm:px-14 rounded-[2.5rem] text-lg shadow-2xl shadow-emerald-200 transition-all active:scale-95 flex items-center justify-center gap-4"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none"></div>
                <div className="flex flex-col items-start leading-tight text-left">
                    <span className="text-sm opacity-80 font-normal uppercase tracking-widest">Iniciar Questionário</span>
                    <span className="text-lg sm:text-2xl">FAZER TESTE RÁPIDO</span>
                </div>
                <ArrowRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.4em]">Prático • 100% Gratuito • Leva menos de 1 minuto</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SOBRE O GUIA SECTION --- */}
      <section className="py-24 px-6 bg-slate-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-emerald-600 rounded-full">
                <span className="text-white text-[10px] font-black uppercase tracking-[0.4em]">CONTEÚDO EXCLUSIVO</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-950 leading-tight tracking-tight">
                Sobre o Guia <br/>
                 <span className="text-emerald-600">Alimentação Inteligente</span>
              </h2>
              <p className="text-slate-600 text-lg font-light leading-relaxed">
                 Um guia educativo do Saúde Sem Segredos para quem quer organizar as refeições e os hábitos com sugestões práticas para a rotina.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0 text-emerald-600">
                  <Apple className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Foco na Realidade</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Técnicas acessíveis, adaptadas à rotina de quem tem pouquíssimo tempo.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0 text-emerald-600">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Sem Restrições Severas</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Aprenda a focar no equilíbrio, sem o sofrimento das dietas tradicionais.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-emerald-600/5 rounded-[4rem] -rotate-3 -z-10"></div>
            <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-premium border border-slate-100 relative overflow-hidden">
              <h3 className="text-2xl font-serif font-bold text-slate-950 mb-8 self-start">O que você vai dominar com este Guia:</h3>
              <ul className="space-y-6">
                {[
                   "PDF de 114 páginas",
                   "30 receitas para o dia a dia",
                   "20 exercícios",
                   "Um plano prático de 30 dias"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold shrink-0 mt-0.5">✓</span>
                    <span className="text-slate-700 font-light leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                <button
                  onClick={onStart}
                  className="w-full bg-slate-950 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl transition-all shadow-md active:scale-95"
                >
                  Fazer quiz grátis
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SEÇÃO O QUE VOCÊ RECEBE COM SEGURANÇA --- */}
      <section className="py-24 px-6 bg-slate-50 relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] bg-emerald-50/50 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[70%] bg-green-50/30 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
               <span className="text-[10px] font-black uppercase tracking-[0.4em]">Entrega Digital</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-950 tracking-tight">
              O que você recebe após a aprovação do pagamento
            </h2>
            <p className="text-slate-600 font-light max-w-3xl mx-auto text-lg leading-relaxed">
               O acesso ao PDF é liberado após a aprovação do pagamento.
            </p>
          </div>

          {/* --- NOVO CARROUSSEL DE ITENS COM DIGITAÇÃO & AUTO-PASS DE 20S --- */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes progress-bar {
              0% { width: 0%; }
              100% { width: 100%; }
            }
            .animate-progress {
              animation: progress-bar 20s linear forwards;
            }
          `}} />

          <div className="max-w-2xl mx-auto mb-16">
            {/* Carousel Control Buttons (On Top) */}
            <div className="flex items-center justify-between bg-white px-5 py-3.5 rounded-full border border-slate-100 shadow-sm mb-6">
              <button
                type="button"
                onClick={prevSlide}
                className="w-11 h-11 rounded-full border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-600 hover:text-emerald-700 transition-all flex items-center justify-center shrink-0 active:scale-95 cursor-pointer shadow-sm outline-none"
                title="Item Anterior"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              
              <div className="flex flex-col items-center select-none text-center">
                <span className="text-[9px] font-black tracking-[0.25em] uppercase text-slate-400">Você Receberá</span>
                <span className="text-xs font-black text-slate-700 font-mono mt-0.5">
                  Item {currentSlide + 1} de {checkoutItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                className="w-11 h-11 rounded-full border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-600 hover:text-emerald-700 transition-all flex items-center justify-center shrink-0 active:scale-95 cursor-pointer shadow-sm outline-none"
                title="Próximo Item"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Main Carousel Card with Typewriter Effect */}
            <div 
              key={currentSlide}
              className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-slate-100 shadow-premium flex flex-col justify-between min-h-[360px] sm:min-h-[300px] md:min-h-[280px] transition-all duration-350 hover:shadow-xl relative overflow-hidden"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full select-none">
                    {checkoutItems[currentSlide].tag}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium select-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                     Formato PDF
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg md:text-xl font-bold font-serif text-slate-950 leading-snug flex items-center gap-3">
                    <span className="text-2xl shrink-0 select-none leading-none">{checkoutItems[currentSlide].icon}</span>
                    <TypewriterText text={checkoutItems[currentSlide].title} speed={12} />
                  </h3>
                  <p className="text-slate-600 font-light leading-relaxed text-sm md:text-base">
                    <TypewriterText text={checkoutItems[currentSlide].description} speed={6} />
                  </p>
                </div>
              </div>

              {/* Automatic Progress Bar Indicator */}
              <div className="mt-8 pt-6 border-t border-slate-50">
                <div className="flex items-center justify-between mb-2 text-[10px] uppercase font-black tracking-wider text-slate-400 select-none">
                  <span>Carregando próximo recurso...</span>
                  <span className="font-mono text-emerald-600 font-bold">20s</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    key={currentSlide}
                    className="h-full bg-emerald-500 rounded-full origin-left animate-progress"
                    style={{ animationDuration: '20s', animationTimingFunction: 'linear', animationFillMode: 'forwards' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Highlight Box */}
          <div className="bg-white rounded-[3.5rem] p-10 md:p-14 border border-slate-200/60 max-w-3xl mx-auto shadow-premium text-center space-y-8 relative overflow-hidden">
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-emerald-600">
                 <span className="block text-sm font-sans font-medium text-slate-500">Preço normal: <del>R$ 45,80</del></span>
                 <span className="block mt-2">R$ 22,90</span>
                 <span className="block mt-1 text-sm font-sans font-bold">50% de desconto</span>
               </h3>
               <p className="text-slate-600 font-light text-base leading-relaxed max-w-xl mx-auto">
                 Confira a taxa da plataforma, o desconto no Pix e o total no checkout.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl max-w-sm mx-auto flex items-center justify-center gap-3 border border-slate-100">
              <Lock className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider leading-relaxed">
                🔒 Garantia Incondicional de 7 Dias:<br/>
                <span className="font-light text-[11px] capitalize text-slate-400">Experimente com total tranquilidade.</span>
              </p>
            </div>

            <a href={getCheckoutUrl("oferta_quiz")} className="group relative inline-flex items-center gap-4 sss-brand-primary text-white font-bold py-6 px-8 rounded-[2rem] shadow-xl shadow-emerald-100 transition-all active:scale-95">
              Comprar o e-book na Cakto
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </section>

      {/* --- SEÇÃO FAQ --- */}
      <section className="py-24 px-6 bg-white" id="faq">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600/5 rounded-full">
              <Info className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-600 text-[10px] font-black uppercase tracking-[0.5em]">Tire Suas Dúvidas</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-950 tracking-tight">Perguntas Frequentes</h2>
            <p className="text-slate-500 font-light max-w-xl mx-auto">Entenda melhor como o material e este quiz funcionam para você.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={index} 
                className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-8 py-6 flex justify-between items-center outline-none focus:bg-slate-100/50"
                >
                  <span className="font-serif font-bold text-slate-950 text-lg md:text-xl">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ml-4 ${openFaq === index ? 'rotate-180 text-emerald-600' : ''}`} 
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 animate-fade-in-down">
                    <p className="text-slate-600 leading-relaxed text-sm font-light">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={onStart}
              className="group relative inline-flex items-center gap-4 sss-brand-primary text-white font-bold py-6 px-12 rounded-[2rem] shadow-xl shadow-emerald-100 transition-all active:scale-95"
            >
              Começar Teste Rápido
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-slate-900 text-slate-400 text-center px-6">
        <div className="max-w-5xl mx-auto space-y-4">
          <p className="text-sm">© {new Date().getFullYear()} Alimentação Inteligente | Saúde Sem Segredos.</p>
          <p className="text-xs text-slate-500">Este questionário é um teste de hábitos básicos para fins de sugestão informativa e não substitui uma consulta médica ou nutricional personalizada.</p>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
