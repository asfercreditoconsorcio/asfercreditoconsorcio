import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, MessageCircle, Mail } from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5514991783198?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20fazer%20uma%20simula%C3%A7%C3%A3o!";

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl md:text-2xl font-extrabold text-[#141515] mb-3">{titulo}</h2>
      <div className="text-[#141515]/80 text-[15px] md:text-base leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function Privacidade() {
  return (
    <div className="min-h-screen bg-[#f7f5f4] font-sans text-[#141515] selection:bg-[#eeac09]/20">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#f7f5f4]/95 backdrop-blur-xl border-b border-[#141515]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center cursor-pointer transition-transform hover:scale-105">
            <img src="/assets/logo400x100.png" alt="Asfer Crédito & Consórcio" className="h-9 md:h-11 w-auto object-contain" />
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-[#141515]/80 hover:text-[#eeac09] font-semibold text-[15px] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar ao site
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

        {/* Título */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eeac09]/10 text-[#141515] text-[13px] font-bold tracking-widest mb-6 uppercase border border-[#eeac09]/30">
          <ShieldCheck className="w-4 h-4 text-[#eeac09]" /> Privacidade & LGPD
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#141515] leading-tight mb-2">
          Política de <span className="text-[#eeac09]">Privacidade</span>
        </h1>
        <p className="text-[#141515]/60 font-medium mb-8">Última atualização: 12 de junho de 2026</p>

        <p className="text-[#141515]/80 text-[15px] md:text-base leading-relaxed">
          A <strong>Asfer Crédito & Consórcio</strong>, na condição de <strong>correspondente bancário autorizado</strong>,
          leva a sério a proteção dos seus dados. Esta política explica, de forma clara, quais informações
          coletamos, por que usamos e quais são os seus direitos, em conformidade com a{' '}
          <strong>Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)</strong>.
        </p>

        {/* Destaque */}
        <div className="mt-8 bg-[#eeac09]/10 border border-[#eeac09]/40 rounded-2xl p-5 md:p-6">
          <p className="text-[#141515] text-[15px] md:text-base leading-relaxed">
            <strong>O essencial:</strong> só consultamos seus dados <strong>com a sua autorização</strong>.
            Você nos procura, autoriza a consulta e nos envia seu CPF. Se a qualquer momento você não quiser
            continuar, é só dizer <strong>NÃO</strong> — e não consultamos absolutamente nada.
          </p>
        </div>

        <Secao titulo="1. Quem somos">
          <p>
            Asfer Crédito & Consórcio — correspondente bancário autorizado, que intermedia a contratação de crédito
            consignado (como o Crédito do Trabalhador / CLT e a antecipação do FGTS) junto a instituições
            financeiras parceiras.
          </p>
          <p>
            <strong>Contato / Encarregado de dados (DPO):</strong>{' '}
            <a href="mailto:asfercreditoconsorcio@gmail.com" className="text-[#eeac09] font-semibold hover:underline">asfercreditoconsorcio@gmail.com</a>
          </p>
        </Secao>

        <Secao titulo="2. Quais dados coletamos">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Que você nos envia:</strong> nome, número de WhatsApp e CPF.</li>
            <li><strong>Da conversa:</strong> as mensagens trocadas com a Asfer no WhatsApp.</li>
            <li><strong>Da consulta autorizada:</strong> dados de vínculo empregatício e margem consignável
              disponível, obtidos junto às bases oficiais <em>somente após a sua autorização</em>
              (ex.: empregador, data de admissão, margem e ofertas disponíveis).</li>
          </ul>
        </Secao>

        <Secao titulo="3. Como coletamos">
          <p>
            Você inicia a conversa com a Asfer pelo WhatsApp (por anúncio ou contato direto). Antes de qualquer
            consulta, mostramos um aviso de autorização. A consulta da sua margem só acontece depois que você
            <strong> autoriza expressamente</strong> e nos envia o seu CPF.
          </p>
        </Secao>

        <Secao titulo="4. Para que usamos os seus dados">
          <ul className="list-disc pl-5 space-y-2">
            <li>Verificar se você tem margem e elegibilidade para crédito consignado;</li>
            <li>Apresentar as melhores ofertas disponíveis nas instituições parceiras;</li>
            <li>Dar continuidade ao atendimento e, se você quiser, à contratação.</li>
          </ul>
        </Secao>

        <Secao titulo="5. Base legal (LGPD)">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Consentimento</strong> (art. 7º, I) — você autoriza a consulta;</li>
            <li><strong>Procedimentos preliminares a um contrato</strong> a seu pedido (art. 7º, V);</li>
            <li><strong>Cumprimento de obrigação legal/regulatória</strong> aplicável ao crédito consignado.</li>
          </ul>
        </Secao>

        <Secao titulo="6. Com quem compartilhamos">
          <p>
            Compartilhamos seus dados <strong>apenas com as instituições financeiras parceiras</strong> e com
            as <strong>plataformas tecnológicas de consulta</strong> estritamente necessárias para viabilizar a
            verificação da margem e a apresentação da oferta. <strong>Não vendemos seus dados</strong> e não os
            usamos para finalidades alheias ao crédito que você solicitou.
          </p>
        </Secao>

        <Secao titulo="7. Por quanto tempo guardamos">
          <p>
            Mantemos os dados pelo tempo necessário ao atendimento e à contratação, e pelos prazos exigidos por
            lei e pelas normas do setor financeiro. Encerrada a finalidade e vencidos esses prazos, os dados são
            eliminados ou anonimizados.
          </p>
        </Secao>

        <Secao titulo="8. Segurança">
          <p>
            Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado,
            perda ou uso indevido. O acesso é restrito às pessoas envolvidas no seu atendimento.
          </p>
        </Secao>

        <Secao titulo="9. Seus direitos">
          <p>A LGPD (art. 18) garante a você, a qualquer momento:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Confirmar e acessar os dados que temos sobre você;</li>
            <li>Corrigir dados incompletos ou desatualizados;</li>
            <li>Solicitar a eliminação dos seus dados;</li>
            <li><strong>Revogar o consentimento</strong> — basta nos avisar no WhatsApp;</li>
            <li>Saber com quem compartilhamos seus dados.</li>
          </ul>
        </Secao>

        <Secao titulo="10. Como revogar o consentimento ou pedir exclusão">
          <p>
            É só mandar uma mensagem no nosso WhatsApp pedindo, ou escrever para{' '}
            <a href="mailto:asfercreditoconsorcio@gmail.com" className="text-[#eeac09] font-semibold hover:underline">asfercreditoconsorcio@gmail.com</a>.
            Atendemos o seu pedido dentro dos prazos legais.
          </p>
        </Secao>

        {/* Contato CTA */}
        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#eeac09] hover:bg-[#d29807] text-[#141515] px-6 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-[#eeac09]/30 hover:-translate-y-0.5">
            <MessageCircle className="w-5 h-5" /> Falar no WhatsApp
          </a>
          <a href="mailto:asfercreditoconsorcio@gmail.com"
            className="flex items-center gap-3 bg-[#f7f5f4] border-2 border-[#141515]/20 hover:border-[#eeac09] hover:text-[#eeac09] text-[#141515]/80 px-6 py-4 rounded-2xl font-bold transition-all">
            <Mail className="w-5 h-5" /> asfercreditoconsorcio@gmail.com
          </a>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#141515] py-10 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src="/assets/logo400x100.png" alt="Asfer Crédito & Consórcio" className="h-9 w-auto" style={{ filter: "brightness(0) invert(1)" }} />
          <p className="text-sm font-medium text-[#f7f5f4]/60 text-center">
            © {new Date().getFullYear()} Asfer Crédito & Consórcio — correspondente bancário autorizado.
          </p>
        </div>
      </footer>
    </div>
  );
}
