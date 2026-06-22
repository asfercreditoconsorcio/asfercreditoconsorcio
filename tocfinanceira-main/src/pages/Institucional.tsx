import { useState, useEffect, useRef } from 'react';

function AnimatedCounter({ end, prefix = "", suffix = "", duration = 2000 }: { end: number, prefix?: string, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(easeProgress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Menu, X, CheckCircle2, MessageCircle, Shield, Zap,
  CreditCard, Building2, Clock, ArrowRight,
  ChevronDown, Star, ArrowUpRight, Check,
  Wallet, Landmark, Briefcase, TrendingUp, ShieldCheck, Home, Plane
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5514991455489?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20fazer%20uma%20simula%C3%A7%C3%A3o!";

const faqs = [
  { q: "Como funciona a antecipação do FGTS?", a: "Você pode antecipar até 5 parcelas do seu saque-aniversário sem comprometer sua renda mensal. O desconto é feito anualmente direto no saldo do FGTS." },
  { q: "Preciso ter o nome limpo para aprovar?", a: "Para a modalidade de antecipação do FGTS, não há consulta ao SPC/Serasa. Para outras modalidades, fazemos uma análise flexível para encontrar a melhor opção." },
  { q: "Quanto tempo demora para o dinheiro cair na conta?", a: "Na maioria das vezes, após a aprovação do crédito, o dinheiro é depositado na sua conta via PIX em até 15 minutos!" },
  { q: "É seguro fazer empréstimo pelo WhatsApp?", a: "Sim! Somos correspondentes bancários autorizados e utilizamos sistemas seguros para garantir a privacidade e segurança total dos seus dados." }
];

export default function Institucional() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleFaq = (index: number) => setOpenFaq(openFaq === index ? null : index);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#2300ff]/20 text-slate-800">

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <a href="#inicio" className="flex-shrink-0 flex items-center cursor-pointer transition-transform hover:scale-105">
              <img src="/assets/logosite.png" alt="Toc Financeira" className="h-10 md:h-12 w-auto object-contain" fetchPriority="high" />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#inicio" className="text-slate-600 hover:text-[#2300ff] font-semibold text-[15px] transition-colors">Início</a>
              <a href="#sobre" className="text-slate-600 hover:text-[#2300ff] font-semibold text-[15px] transition-colors">Sobre Nós</a>
              <a href="#solucoes" className="text-slate-600 hover:text-[#2300ff] font-semibold text-[15px] transition-colors">Soluções</a>
              <a href="#depoimentos" className="text-slate-600 hover:text-[#2300ff] font-semibold text-[15px] transition-colors">Depoimentos</a>
              <a href="#faq" className="text-slate-600 hover:text-[#2300ff] font-semibold text-[15px] transition-colors">FAQ</a>

              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#2300ff] hover:bg-[#1a00cc] text-white px-7 py-3.5 rounded-full font-bold text-[15px] transition-all shadow-lg shadow-[#2300ff]/30 hover:shadow-[#2300ff]/50 hover:-translate-y-0.5 ml-4">
                Começar Simulação
                <ArrowRight className="w-4 h-4" />
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-800 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-2xl overflow-hidden"
            >
              <a href="#inicio" onClick={toggleMenu} className="block px-4 py-3.5 font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors">Início</a>
              <a href="#sobre" onClick={toggleMenu} className="block px-4 py-3.5 font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors">Sobre Nós</a>
              <a href="#solucoes" onClick={toggleMenu} className="block px-4 py-3.5 font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors">Soluções</a>
              <a href="#depoimentos" onClick={toggleMenu} className="block px-4 py-3.5 font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors">Depoimentos</a>
              <a href="#faq" onClick={toggleMenu} className="block px-4 py-3.5 font-bold text-slate-800 hover:bg-slate-50 rounded-xl transition-colors">FAQ</a>

              <div className="pt-4 pb-2">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-[#2300ff] text-white px-5 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-[#2300ff]/30 active:scale-95">
                  Começar Simulação
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-16 md:pt-20">

        {/* HERO SECTION - GELO */}
        <section id="inicio" className="relative pt-16 pb-0 lg:pt-28 overflow-hidden bg-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-16 lg:mb-24">

              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="max-w-2xl z-10"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2300ff]/10 text-[#2300ff] text-[13px] font-bold tracking-widest mb-8 uppercase border border-[#2300ff]/20">
                  <CheckCircle2 className="w-4 h-4 text-[#2300ff]" /> Aprovação Rápida e Fácil
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#0F172A] leading-[1.05] mb-6 tracking-tight">
                  Qual o tamanho do seu <span className="text-[#2300ff]">sonho?</span>
                </h1>

                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg font-medium">
                  Trabalhamos para ajudar pessoas como você a ter uma vida melhor a partir do crédito inteligente e descomplicado.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 bg-[#2300ff] hover:bg-[#1a00cc] text-white px-8 py-4.5 rounded-full font-bold text-lg transition-all shadow-xl shadow-[#2300ff]/30 hover:-translate-y-1">
                    Começar Simulação <ArrowRight className="w-5 h-5" />
                  </a>
                  <a href="#solucoes" className="inline-flex justify-center items-center gap-2 bg-white border-2 border-slate-200 hover:border-[#2300ff] hover:text-[#2300ff] text-slate-700 px-8 py-4.5 rounded-full font-bold text-lg transition-all">
                    Ver Nossas Soluções
                  </a>
                </div>
              </motion.div>

              {/* Right Content - Animação de WhatsApp no Celular */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative lg:ml-auto w-full lg:h-[600px] flex items-center justify-center lg:justify-end"
              >
                <div className="relative w-full max-w-[400px] mx-auto h-[550px] md:h-[600px] flex items-center justify-center">

                  {/* Backdrop Azul */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#2300ff]/10 rounded-full -z-10 blur-3xl"></div>

                  {/* Phone Mockup Frame */}
                  <div className="relative w-[280px] md:w-[300px] h-[550px] md:h-[600px] bg-slate-50 rounded-[40px] md:rounded-[48px] border-[8px] border-slate-900 shadow-2xl shadow-[#2300ff]/20 overflow-hidden flex flex-col z-20">

                    {/* Phone Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-30"></div>

                    {/* WhatsApp Header */}
                    <div className="bg-[#075e54] pt-12 pb-3 px-4 flex items-center gap-3 text-white z-20 shadow-md">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden bg-[#2300ff]">
                        <img src="/assets/logo.png" alt="Logo" className="w-full h-full object-cover scale-[1.3]" fetchPriority="high" />
                      </div>
                      <div>
                        <p className="font-bold text-[15px] leading-tight flex items-center gap-1">
                          Toc Financeira
                          <img src="/assets/verificado.png" alt="Verificado" className="w-[14px] h-[14px] object-contain" loading="lazy" />
                        </p>
                        <p className="text-[11px] text-white/80">online</p>
                      </div>
                    </div>

                    {/* Chat Background */}
                    <div className="flex-1 bg-[#efeae2] p-4 flex flex-col gap-3 relative z-10" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 1px, transparent 0)', backgroundSize: '20px 20px' }}>

                      {/* Date Badge */}
                      <div className="flex justify-center mb-2 mt-2">
                        <span className="bg-[#e1f3fb] text-slate-600 text-[11px] font-bold px-3 py-1 rounded-lg shadow-sm">Hoje</span>
                      </div>

                      {/* Message 1: Toc Financeira */}
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.4 }}
                        className="bg-white p-3 rounded-2xl rounded-tl-sm w-[85%] shadow-sm relative"
                      >
                        <p className="text-[#0F172A] text-[14px] leading-snug">Olá! Tenho uma ótima notícia. Seu crédito de <strong>R$ 15.000,00</strong> acabou de ser aprovado! 🎉</p>
                        <p className="text-[10px] text-slate-400 text-right mt-1">10:42</p>
                      </motion.div>

                      {/* Message 2: Cliente */}
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 2.2, duration: 0.4 }}
                        className="bg-[#dcf8c6] p-3 rounded-2xl rounded-tr-sm w-[80%] self-end shadow-sm relative"
                      >
                        <p className="text-[#0F172A] text-[14px] leading-snug">Nossa, que rápido!! Já posso usar? 😍</p>
                        <div className="flex justify-end items-center gap-1 mt-1">
                          <p className="text-[10px] text-slate-500">10:43</p>
                          <CheckCircle2 className="w-3 h-3 text-[#53bdeb] fill-current" />
                        </div>
                      </motion.div>

                      {/* Message 3: Toc Financeira */}
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 3.8, duration: 0.4 }}
                        className="bg-white p-3 rounded-2xl rounded-tl-sm w-[85%] shadow-sm relative"
                      >
                        <p className="text-[#0F172A] text-[14px] leading-snug">Sim! O PIX já está na sua conta. Aproveite muito! 💸</p>
                        <p className="text-[10px] text-slate-400 text-right mt-1">10:44</p>
                      </motion.div>

                    </div>

                    {/* WhatsApp Footer */}
                    <div className="bg-[#f0f0f0] p-2 flex items-center gap-2 z-20">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 shrink-0">
                        <span className="text-2xl leading-none -mt-1">+</span>
                      </div>
                      <div className="flex-1 bg-white h-10 rounded-full border border-slate-200 px-4 flex items-center">
                        <span className="text-slate-400 text-sm">Mensagem...</span>
                      </div>
                      <div className="w-10 h-10 bg-[#128c7e] rounded-full flex items-center justify-center text-white shrink-0">
                        <div className="w-4 h-4 bg-white rounded-sm"></div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Element - Crédito Aprovado */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 4.5, duration: 0.6, type: "spring" }}
                    className="absolute top-32 -left-8 md:-left-16 bg-white p-4 rounded-2xl shadow-xl shadow-green-500/10 border border-green-100 flex items-center gap-4 z-30"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-6 h-6 text-green-600 font-extrabold" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0F172A]">Crédito Aprovado</p>
                      <p className="text-xs text-slate-500 font-medium">PIX realizado com sucesso</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* STATS SECTION - AZUL FORTE (#2300ff) */}
        <section className="bg-[#2300ff] py-16 relative z-20 shadow-2xl shadow-[#2300ff]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/20">
              <div className="text-center px-4">
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  <AnimatedCounter end={100} prefix="+" suffix="mil" />
                </h3>
                <p className="text-white/80 font-bold text-sm md:text-base uppercase tracking-wider">Clientes atendidos</p>
              </div>
              <div className="text-center px-4">
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  <AnimatedCounter end={50} prefix="+" />
                </h3>
                <p className="text-white/80 font-bold text-sm md:text-base uppercase tracking-wider">Especialistas prontos</p>
              </div>
              <div className="text-center px-4">
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  <AnimatedCounter end={30} prefix="+" suffix="mi" />
                </h3>
                <p className="text-white/80 font-bold text-sm md:text-base uppercase tracking-wider">Comercializados</p>
              </div>
              <div className="text-center px-4">
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  <AnimatedCounter end={15} prefix="+" />
                </h3>
                <p className="text-white/80 font-bold text-sm md:text-base uppercase tracking-wider">Bancos parceiros</p>
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE NÓS SECTION - BRANCO */}
        <section id="sobre" className="py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-[#2300ff] font-bold mb-2 uppercase tracking-widest text-sm">Sobre Nós</p>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] mb-8 leading-[1.1]">
                  A parceria certa para o seu <span className="text-[#2300ff]">crédito.</span>
                </h2>
                <div className="w-20 h-1.5 bg-[#2300ff] mb-8"></div>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                  Somos a porta de entrada para a sua aprovação financeira, garantindo agilidade na liberação de crédito para FGTS e CLT com diversas opções sob medida para você.
                </p>

                <div className="mb-10 space-y-4">
                  <div className="bg-slate-200 p-5 rounded-2xl shadow-sm border border-slate-200 flex gap-5 items-center group hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-[#2300ff]/5 flex items-center justify-center shrink-0 font-extrabold text-3xl text-[#2300ff] group-hover:bg-[#2300ff] group-hover:text-white transition-colors">T</div>
                    <div>
                      <h4 className="text-[#0F172A] font-extrabold text-lg mb-1">Transparência</h4>
                      <p className="text-slate-600 font-medium text-[15px] leading-relaxed">Operamos com clareza em cada etapa, sem taxas ocultas ou surpresas desagradáveis.</p>
                    </div>
                  </div>

                  <div className="bg-slate-200 p-5 rounded-2xl shadow-sm border border-slate-200 flex gap-5 items-center group hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-[#2300ff]/5 flex items-center justify-center shrink-0 font-extrabold text-3xl text-[#2300ff] group-hover:bg-[#2300ff] group-hover:text-white transition-colors">O</div>
                    <div>
                      <h4 className="text-[#0F172A] font-extrabold text-lg mb-1">Organização</h4>
                      <p className="text-slate-600 font-medium text-[15px] leading-relaxed">Ajudamos a colocar sua vida financeira em ordem, oferecendo o crédito ideal para você se planejar com tranquilidade.</p>
                    </div>
                  </div>

                  <div className="bg-slate-200 p-5 rounded-2xl shadow-sm border border-slate-200 flex gap-5 items-center group hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-[#2300ff]/5 flex items-center justify-center shrink-0 font-extrabold text-3xl text-[#2300ff] group-hover:bg-[#2300ff] group-hover:text-white transition-colors">C</div>
                    <div>
                      <h4 className="text-[#0F172A] font-extrabold text-lg mb-1">Confiança</h4>
                      <p className="text-slate-600 font-medium text-[15px] leading-relaxed">Proteção total e sigilo absoluto dos seus dados para você contratar seu crédito com segurança.</p>
                    </div>
                  </div>
                </div>

                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2300ff] font-extrabold text-lg hover:text-[#1a00cc] transition-colors group">
                  Fale com um Especialista Agora
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="relative h-[600px] flex items-center justify-center">
                {/* Background decorative glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#2300ff]/10 rounded-full blur-3xl -z-10"></div>

                {/* Main Dashboard Card */}
                <div className="w-full max-w-md bg-white rounded-[40px] p-8 shadow-2xl shadow-[#2300ff]/15 border border-slate-100 relative z-10 flex flex-col justify-between">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center shrink-0">
                      <Shield className="w-7 h-7 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#0F172A] text-xl">Ambiente Seguro</h4>
                      <p className="text-sm text-slate-500 font-medium">Dados criptografados</p>
                    </div>
                  </div>

                  <div className="space-y-8 flex-1">
                    {/* Step 1 */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-slate-700">Análise de Perfil</span>
                        <span className="text-xs font-bold bg-[#2300ff]/10 text-[#2300ff] px-2 py-1 rounded-md">Concluído</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#2300ff] rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-slate-700">Aprovação de Crédito</span>
                        <span className="text-xs font-bold bg-[#2300ff]/10 text-[#2300ff] px-2 py-1 rounded-md">Concluído</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#2300ff] rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-slate-700">Liberação via PIX</span>
                        <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-md">Imediato</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full w-full relative overflow-hidden">
                          <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite]"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Avaliação de Clientes</p>
                      <div className="flex text-[#FFD23F] gap-1">
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Satisfação</p>
                      <p className="text-3xl font-extrabold text-[#0F172A]">99,8%</p>
                    </div>
                  </div>
                </div>

                {/* Floating secondary card */}
                <div className="absolute -bottom-16 sm:-bottom-6 left-1/2 sm:left-auto -translate-x-1/2 sm:translate-x-0 sm:-right-4 md:-right-10 bg-[#0F172A] rounded-3xl p-6 shadow-2xl w-[90%] sm:w-72 z-20 border border-slate-800 transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-white text-sm font-bold">Sistema Operacional</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">Nossos especialistas estão online agora aguardando o seu contato para liberar o seu crédito.</p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-[#0F172A] flex items-center justify-center text-white text-xs font-bold">BR</div>
                      <div className="w-10 h-10 rounded-full bg-indigo-500 border-2 border-[#0F172A] flex items-center justify-center text-white text-xs font-bold">AN</div>
                      <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-[#0F172A] flex items-center justify-center text-white text-xs font-bold">MA</div>
                      <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-[#0F172A] flex items-center justify-center text-slate-400 text-xs font-bold">+50</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#2300ff] flex items-center justify-center text-white">
                      <Check className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NOSSOS SERVIÇOS - GELO */}
        <section id="solucoes" className="py-24 bg-slate-200 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <p className="text-[#2300ff] font-bold mb-2 uppercase tracking-widest text-sm">Soluções Toc</p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A]">
                Nossos <span className="text-[#2300ff]">serviços</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* Card 1 */}
              <div className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-lg shadow-slate-100 flex flex-col group hover:-translate-y-1 transition-all p-8 md:p-10">
                <div className="w-16 h-16 rounded-2xl bg-[#2300ff]/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#2300ff] transition-all duration-300">
                  <Briefcase className="w-8 h-8 text-[#2300ff] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-2xl font-extrabold text-[#0F172A] mb-4">Consignado para CLT</h3>
                  <p className="text-slate-600 mb-8 font-medium leading-relaxed flex-1">
                    Empréstimo exclusivo para trabalhadores CLT, com taxas muito mais baixas do que os demais empréstimos e aprovação ainda mais fácil!
                  </p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2300ff] font-extrabold hover:text-[#1a00cc] transition-colors">
                    Saiba mais <ArrowUpRight className="w-5 h-5 text-[#2300ff]" />
                  </a>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-lg shadow-slate-100 flex flex-col group hover:-translate-y-1 transition-all p-8 md:p-10 relative">
                <div className="w-16 h-16 rounded-2xl bg-[#2300ff]/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#2300ff] transition-all duration-300">
                  <Wallet className="w-8 h-8 text-[#2300ff] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-2xl font-extrabold text-[#0F172A] mb-4">Antecipação do FGTS</h3>
                  <p className="text-slate-600 mb-8 font-medium leading-relaxed flex-1">
                    Antecipe seu FGTS com condições especiais e conquiste mais liberdade financeira. Use seu benefício para realizar planos, quitar dívidas ou investir no que realmente importa!
                  </p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2300ff] font-extrabold hover:text-[#1a00cc] transition-colors">
                    Saiba mais <ArrowUpRight className="w-5 h-5 text-[#2300ff]" />
                  </a>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-lg shadow-slate-100 flex flex-col group hover:-translate-y-1 transition-all p-8 md:p-10">
                <div className="w-16 h-16 rounded-2xl bg-[#2300ff]/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#2300ff] transition-all duration-300">
                  <Landmark className="w-8 h-8 text-[#2300ff] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-2xl font-extrabold text-[#0F172A] mb-4">+ Opções de crédito</h3>
                  <p className="text-slate-600 mb-8 font-medium leading-relaxed flex-1">
                    Além de FGTS e CLT, trabalhamos com crédito para Aposentados, Pensionistas do INSS, Servidores Públicos e diversas outras opções de crédito com as melhores taxas.
                  </p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2300ff] font-extrabold hover:text-[#1a00cc] transition-colors">
                    Fale com especialista <ArrowUpRight className="w-5 h-5 text-[#2300ff]" />
                  </a>
                </div>
              </div>
            </div>

            {/* BENEFITS SUB-SECTION */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mt-32 mb-16">
              <div>
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-10 leading-[1.2]">
                  Temos as <span className="text-[#2300ff]">soluções financeiras</span> ideais para você:
                </h3>

                <ul className="space-y-6">
                  {[
                    "Tirar seus maiores projetos do papel, sem complicação.",
                    "Organizar a vida financeira e se livrar das dívidas caras.",
                    "Garantir um futuro mais tranquilo e seguro para sua família.",
                    "Reformar sua casa, viajar ou investir no seu negócio.",
                    "Ter liberdade financeira para cuidar de quem você mais ama."
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: i * 0.15, duration: 0.5 }}
                      className="flex items-center gap-4 group cursor-default"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#2300ff]/10 group-hover:bg-[#2300ff] group-hover:scale-110 flex items-center justify-center shrink-0 transition-all duration-300">
                        <Check className="w-4 h-4 text-[#2300ff] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="text-slate-700 font-bold text-lg group-hover:text-[#0F172A] transition-colors duration-300">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="relative h-[500px] flex items-center justify-center">
                {/* Decorative background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#2300ff]/10 rounded-full blur-3xl -z-10"></div>

                <div className="w-full max-w-md bg-white rounded-[40px] p-8 shadow-2xl shadow-[#2300ff]/15 border border-slate-100 relative z-10 flex flex-col h-[440px]">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                        <TrendingUp className="w-7 h-7 text-[#2300ff]" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-[#0F172A] text-xl">Suas Conquistas</h4>
                        <p className="text-sm text-slate-500 font-medium">Metas financeiras</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 flex-1">
                    {/* Meta 1: Dívidas */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-5 h-5 text-green-500" />
                          <span className="text-sm font-bold text-slate-700">Dívidas Quitadas</span>
                        </div>
                        <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-md">Concluído</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full w-full"></div>
                      </div>
                    </div>

                    {/* Meta 2: Reforma */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Home className="w-5 h-5 text-[#2300ff]" />
                          <span className="text-sm font-bold text-slate-700">Reforma da Casa</span>
                        </div>
                        <span className="text-xs font-bold text-[#2300ff] bg-[#2300ff]/10 px-2 py-1 rounded-md">85%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#2300ff] rounded-full w-[85%]"></div>
                      </div>
                    </div>

                    {/* Meta 3: Viagem */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Plane className="w-5 h-5 text-orange-500" />
                          <span className="text-sm font-bold text-slate-700">Viagem em Família</span>
                        </div>
                        <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-md">60%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full w-[60%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating card */}
                <div className="absolute -bottom-12 sm:-bottom-6 left-1/2 sm:left-auto -translate-x-1/2 sm:translate-x-0 sm:-right-4 md:-right-10 w-[90%] sm:w-auto bg-[#0F172A] rounded-3xl p-5 shadow-2xl border border-slate-800 z-20 transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-7 h-7 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm mb-0.5">Crédito Liberado!</p>
                      <p className="text-green-400 text-xs font-medium">Na sua conta agora</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* DEPOIMENTOS SECTION - BRANCO */}
        <section id="depoimentos" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #2300ff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-[#2300ff] font-bold tracking-[0.2em] text-sm uppercase mb-4">Depoimentos</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] mb-6">O que dizem nossos <span className="text-[#2300ff]">clientes</span></h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Maria Aparecida",
                  role: "Aposentada",
                  image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
                  text: "Fui super bem atendida! Fiz minha antecipação do saque aniversário e o dinheiro caiu na minha conta no mesmo dia. Muito obrigada equipe Toc!"
                },
                {
                  name: "João Guilherme",
                  role: "Trabalhador CLT",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
                  text: "Estava precisando organizar umas dívidas e o consignado foi a melhor escolha. A taxa me surpreendeu muito, bem menor que no meu banco."
                },
                {
                  name: "Ana Claudia",
                  role: "Pensionista",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
                  text: "Confio de olhos fechados. Já é o meu segundo empréstimo com a Toc Financeira e a agilidade deles no WhatsApp é incrível."
                }
              ].map((dep, i) => (
                <div key={i} className="bg-white p-10 rounded-[32px] text-left border border-slate-100 shadow-md">
                  <div className="flex text-[#FFD23F] mb-8">
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <p className="text-slate-600 text-lg leading-relaxed mb-10 min-h-[120px]">"{dep.text}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={dep.image}
                      alt={dep.name}
                      className="w-14 h-14 rounded-full object-cover shadow-md shadow-slate-200"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-bold text-[#0F172A] text-lg">{dep.name}</h4>
                      <p className="text-slate-500 font-medium">{dep.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* FAQ SECTION - GELO */}
        <section id="faq" className="py-24 bg-slate-200 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] mb-6">Perguntas <span className="text-[#2300ff]">frequentes</span></h2>
              <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">Tire todas as suas dúvidas sobre nossos serviços de crédito e processos de aprovação.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:border-[#2300ff]/30 transition-colors">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full px-8 py-6 text-left flex justify-between items-center bg-white"
                  >
                    <span className="font-extrabold text-lg text-slate-800 pr-8">{faq.q}</span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180 bg-[#2300ff] text-white' : 'bg-[#2300ff]/10 text-[#2300ff]'}`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-slate-50 border-t border-slate-100"
                      >
                        <div className="px-8 py-6 text-slate-600 text-lg font-medium leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#2300ff] font-bold text-lg hover:underline">
                Ainda tem dúvidas? Fale conosco no WhatsApp <ArrowRight className="w-5 h-5 text-[#2300ff]" />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER - DARKEST BLUE */}
      <footer className="bg-[#020617] pt-24 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
            <div className="lg:col-span-4">
              <img src="/assets/logosite.png" alt="Toc Financeira" className="h-12 w-auto mb-8" style={{ filter: "brightness(0) invert(1)" }} loading="lazy" />
              <p className="text-slate-400 text-base leading-relaxed mb-8 pr-4">
                Atuando com excelência no mercado de crédito, essa é a nossa garantia de que todo o processo terá credibilidade, segurança e transparência.
              </p>
              <div className="flex gap-4">
                {/* Instagram */}
                <a href="https://www.instagram.com/tocfinanceira/" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2300ff] cursor-pointer transition-colors">
                  <img src="/assets/insta.png" alt="Instagram" className="w-5 h-5 object-contain" loading="lazy" />
                </a>

                {/* Facebook */}
                <a href="https://www.facebook.com/people/Toc-Financeira/61589500747455/" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2300ff] cursor-pointer transition-colors">
                  <img src="/assets/facebook.png" alt="Facebook" className="w-5 h-5 object-contain" loading="lazy" />
                </a>

                {/* TikTok */}
                <a href="https://www.tiktok.com/@tocfinanceira" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2300ff] cursor-pointer transition-colors">
                  <img src="/assets/tiktok.png" alt="TikTok" className="w-5 h-5 object-contain" loading="lazy" />
                </a>

                {/* Youtube */}
                <a href="https://www.youtube.com/channel/UCx1Jv1gCVjP6KwfUeLPhU6A" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#2300ff] cursor-pointer transition-colors">
                  <img src="/assets/youtube.png" alt="Youtube" className="w-5 h-5 object-contain" loading="lazy" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-widest">Institucional</h4>
              <ul className="space-y-4">
                <li><a href="#inicio" className="text-base text-slate-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#sobre" className="text-base text-slate-400 hover:text-white transition-colors">Sobre nós</a></li>
                <li><a href="#solucoes" className="text-base text-slate-400 hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#depoimentos" className="text-base text-slate-400 hover:text-white transition-colors">Depoimentos</a></li>
                <li><a href="#faq" className="text-base text-slate-400 hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-widest">Soluções</h4>
              <ul className="space-y-4">
                <li><a href="#solucoes" className="text-base text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-white" /> Crédito Consignado</a></li>
                <li><a href="#solucoes" className="text-base text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-white" /> Antecipação de FGTS</a></li>
                <li><a href="#solucoes" className="text-base text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3 text-white" /> Mais opções de crédito</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-widest">Contatos</h4>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">WhatsApp</p>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-base text-white font-bold hover:text-[#2300ff] transition-colors">(14) 99145-5489</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">E-mail</p>
                    <p className="text-base text-white font-medium">tocfinanceira@gmail.com</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
            <p className="text-sm font-medium text-slate-500">
              © {new Date().getFullYear()} Toc Financeira. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 hover:scale-110 transition-all duration-300"
        aria-label="Fale conosco no WhatsApp"
      >
        <img src="/assets/wpp.png" alt="WhatsApp" className="w-full h-full object-contain" />
      </a>
    </div>
  );
}
