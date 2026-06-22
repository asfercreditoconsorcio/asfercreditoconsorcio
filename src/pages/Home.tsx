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
  Calculator,
  PiggyBank,
  CreditCard,
  Info,
  BadgeCheck
} from 'lucide-react';

const SOCIAL_LINKS = [
  { icon: <img src="/assets/insta.png" alt="Instagram" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.instagram.com/asfer.credito/", label: "Instagram" },
  { icon: <img src="/assets/facebook.png" alt="Facebook" className="w-8 h-8 object-contain rounded-lg" loading="lazy" />, href: "https://www.facebook.com/profile.php?id=61589546353473", label: "Facebook" },
];


const NAV_LINKS = [
  { icon: <Calculator className="w-5 h-5" />, label: "Simular Empréstimo para CLT", href: "https://wa.me/5514991783198?text=Oi%2C%20gostaria%20de%20uma%20simula%C3%A7%C3%A3o%20do%20consignado%20CLT", highlight: false },
  { icon: <PiggyBank className="w-5 h-5" />, label: "Antecipe seu FGTS", href: "https://wa.me/5514991783198?text=Ol%C3%A1%2C%20gostaria%20de%20simular%20meu%20saque%20FGTS.", highlight: false },
  { icon: <CreditCard className="w-5 h-5" />, label: "Consultar outras opções de crédito", href: "https://wa.me/5514991783198?text=Oi%2C%20gostaria%20de%20consultar%20op%C3%A7%C3%B5es%20de%20cr%C3%A9dito", highlight: false },
  { icon: <Info className="w-5 h-5" />, label: "Conheça a Asfer Crédito & Consórcio", href: "/institucional", highlight: false },
  { icon: <MessageCircle className="w-5 h-5" />, label: "Converse conosco no WhatsAPP", href: "https://wa.me/5514991783198?text=Ol%C3%A1%2C%20tenho%20algumas%20d%C3%BAvidas%20sobre%20o%20cr%C3%A9dito", highlight: false },
];

export default function Home() {
  const navigate = useNavigate();

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Asfer Crédito & Consórcio',
          text: 'Confira os links da Asfer Crédito & Consórcio!',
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
    <div className="min-h-screen bg-[#eae7e5] font-sans selection:bg-[#eeac09]/20 md:py-10">
      <main className="max-w-[480px] md:max-w-[580px] mx-auto pt-24 pb-12 px-6 flex flex-col items-center bg-[#f7f5f4] shadow-xl md:rounded-[40px] relative z-0">
        <button
          onClick={handleShare}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#f7f5f4] hover:bg-[#eae7e5] transition-colors shadow-sm cursor-pointer z-10"
          aria-label="Share page"
        >
          <Share2 className="w-5 h-5 text-[#141515]" />
        </button>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="relative mb-6">
            <div className="w-32 h-32 bg-[#f7f5f4] rounded-full flex items-center justify-center shadow-lg overflow-hidden border-4 border-[#f7f5f4]">
              <img
                src="/assets/logohome.jpg"
                alt="Asfer Crédito & Consórcio Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                fetchPriority="high"
              />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-[#141515] tracking-tight mb-1 uppercase flex items-center justify-center gap-2">
            Asfer Crédito & Consórcio
            <BadgeCheck className="w-6 h-6 text-[#1D9BF0] fill-[#1D9BF0] text-white" />
          </h1>
          <p className="text-sm font-medium text-[#141515]/70">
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
                        "0 15px 35px -5px rgba(238, 172, 9, 0.6)",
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
                  className="group relative flex items-center w-full bg-[#eeac09] text-[#141515] h-[60px] sm:h-[64px] px-4 rounded-[12px] shadow-sm transition-all duration-200 border border-transparent"
                >
                  {/* Fixed Icons to ensure text is perfectly centered */}
                  <div className="absolute left-4 md:left-6 flex items-center justify-center text-[#141515]">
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

        {/* Featured Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full mb-12"
        >
          <div className="relative w-full rounded-2xl overflow-hidden aspect-video shadow-xl border border-[#141515]/10">
            <img
              src="/assets/seguranca.jpg"
              alt="Segurança Asfer Crédito & Consórcio"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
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
              className="w-12 h-12 flex items-center justify-center bg-[#eeac09]/10 rounded-2xl text-[#141515] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_30px_rgba(0,0,0,0.15)] border border-[#eeac09]/25 transition-all duration-200"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <p className="text-[10px] md:text-xs text-[#141515]/60 font-medium">
          © 2026 Asfer Crédito & Consórcio - Todos os direitos reservados.
        </p>
        <a href="/privacidade" className="text-[10px] md:text-xs text-[#141515]/60 hover:text-[#eeac09] font-medium underline mt-1">
          Política de Privacidade
        </a>
      </main>
    </div>
  );
}
