import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Send,
  MessageCircle,
  Briefcase,
  Search,
  Laptop,
  Share2,
  ExternalLink,
  Play,
  Calculator,
  PiggyBank,
  CreditCard,
  Info,
  BadgeCheck
} from 'lucide-react';

const SOCIAL_LINKS = [
  { icon: <img src="/assets/insta.png" alt="Instagram" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.instagram.com/tocfinanceira/", label: "Instagram" },
  { icon: <img src="/assets/facebook.png" alt="Facebook" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.facebook.com/people/Toc-Financeira/61589500747455/", label: "Facebook" },
  { icon: <img src="/assets/youtube.png" alt="YouTube" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.youtube.com/channel/UCx1Jv1gCVjP6KwfUeLPhU6A", label: "YouTube" },
  { icon: <img src="/assets/tiktok.png" alt="TikTok" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.tiktok.com/@tocfinanceira", label: "TikTok" },
];


const NAV_LINKS = [
  { icon: <Calculator className="w-5 h-5" />, label: "Simular Empréstimo para CLT", href: "https://wa.me/5514991455489?text=Oi%2C%20gostaria%20de%20uma%20simula%C3%A7%C3%A3o%20do%20consignado%20CLT", highlight: false },
  { icon: <PiggyBank className="w-5 h-5" />, label: "Antecipe seu FGTS", href: "https://wa.me/5514991455489?text=Ol%C3%A1%2C%20gostaria%20de%20simular%20meu%20saque%20FGTS.", highlight: false },
  { icon: <CreditCard className="w-5 h-5" />, label: "Consultar outras opções de crédito", href: "https://wa.me/5514991455489?text=Oi%2C%20gostaria%20de%20consultar%20op%C3%A7%C3%B5es%20de%20cr%C3%A9dito", highlight: false },
  { icon: <Info className="w-5 h-5" />, label: "Conheça a Toc Financeira", href: "/institucional", highlight: false },
  { icon: <MessageCircle className="w-5 h-5" />, label: "Converse conosco no WhatsAPP", href: "https://wa.me/5514991455489?text=Ol%C3%A1%2C%20tenho%20algumas%20d%C3%BAvidas%20sobre%20o%20cr%C3%A9dito", highlight: false },
];

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Toc Financeira',
          text: 'Confira os links da Toc Financeira!',
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copiado para a área de transferência!');
      } catch (error) {
        console.error('Error copying link:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 font-sans selection:bg-[#2300ff]/20 md:py-10">
      <main className="max-w-[480px] md:max-w-[580px] mx-auto pt-24 pb-12 px-6 flex flex-col items-center bg-white shadow-xl md:rounded-[40px] relative z-0">
        <button
          onClick={handleShare}
          className="absolute top-6 right-6 p-2 rounded-full bg-neutral-50 hover:bg-neutral-100 transition-colors shadow-sm cursor-pointer z-10"
          aria-label="Share page"
        >
          <Share2 className="w-5 h-5 text-neutral-600" />
        </button>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="relative mb-6">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden border-4 border-white">
              <img
                src="/assets/logo.png"
                alt="Toc Financeira Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                fetchPriority="high"
              />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight mb-1 uppercase flex items-center justify-center gap-2">
            Toc Financeira
            <BadgeCheck className="w-6 h-6 text-[#1D9BF0] fill-[#1D9BF0] text-white" />
          </h1>
          <p className="text-sm font-medium text-neutral-600">
            Sua aprovação batendo na porta.
          </p>
        </motion.div>

        {/* Links Grid */}
        <div className="w-full space-y-4 mb-12">
          <AnimatePresence>
            {NAV_LINKS.map((link, index) => {
              const isInternal = link.href.startsWith('/');
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={isInternal ? undefined : "_blank"}
                  rel={isInternal ? undefined : "noopener noreferrer"}
                  onClick={(e) => {
                    if (isInternal) {
                      e.preventDefault();
                      navigate(link.href);
                    }
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    ...(index === 0 ? {
                      scale: [1, 1.05, 1],
                      filter: ["brightness(1)", "brightness(1.4)", "brightness(1)"],
                      boxShadow: [
                        "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        "0 15px 35px -5px rgba(35, 0, 255, 0.6)",
                        "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                      ]
                    } : {})
                  }}
                  transition={{
                    delay: index * 0.05,
                    ...(index === 0 ? {
                      scale: {
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      filter: {
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      boxShadow: {
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    } : {})
                  }}
                  whileHover={{ opacity: 0.90, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex items-center w-full bg-[#2300ff] text-white h-[60px] sm:h-[64px] px-4 rounded-[12px] shadow-sm transition-all duration-200 border border-transparent"
                >
                  {/* Fixed Icons to ensure text is perfectly centered */}
                  <div className="absolute left-4 md:left-6 flex items-center justify-center text-white">
                    {link.icon}
                  </div>

                  <div className="w-full pl-11 pr-4 md:px-14 text-center">
                    <span className="font-semibold text-[14px] sm:text-[16px] md:text-[19px] tracking-tight leading-tight block break-words">
                      {link.label}
                    </span>
                  </div>

                  {link.highlight && (
                    <div className="absolute inset-0 rounded-full ring-2 ring-yellow-400/50 pointer-events-none" />
                  )}
                </motion.a>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Featured Video Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full mb-12"
        >
          <div className="relative w-full rounded-xl overflow-hidden aspect-video shadow-xl bg-black">
            {isPlaying ? (
              <iframe
                src="https://www.youtube.com/embed/tCN2TQd_sAg?autoplay=1&modestbranding=1&rel=0&iv_load_policy=3"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
            ) : (
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 w-full h-full group cursor-pointer overflow-hidden flex items-center justify-center"
              >
                <img
                  src="https://img.youtube.com/vi/tCN2TQd_sAg/maxresdefault.jpg"
                  alt="Thumbnail do Vídeo"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Custom Glassmorphism Play Button */}
                <div className="relative z-10 w-16 h-16 bg-white/20 backdrop-blur-md rounded-full border border-white/30 flex items-center justify-center shadow-2xl group-hover:bg-white/40 transition-all duration-300">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </button>
            )}
          </div>
        </motion.div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 md:gap-8 mb-8">
          {SOCIAL_LINKS.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 1)" }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 flex items-center justify-center bg-slate-200 rounded-2xl text-neutral-800 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_30px_rgba(0,0,0,0.25)] border border-slate-300 transition-all duration-200"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <p className="text-[10px] md:text-xs text-neutral-400 font-medium">
          © 2026 Toc Financeira - Todos os direitos reservados.
        </p>
      </main>
    </div>
  );
}
