import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ClientsCarousel from '@/components/ClientsCarousel';
import DiagnosticPreview from '@/components/DiagnosticPreview';
import Cases from '@/components/Cases';
import Methodology from '@/components/Methodology';
import PerformancePanel from '@/components/PerformancePanel';
import Onboarding from '@/components/Onboarding';
import CtaBanner from '@/components/CtaBanner';
import Numbers from '@/components/Numbers';
import Qualification from '@/components/Qualification';
import About from '@/components/About';
import DiagnosticForm from '@/components/DiagnosticForm';
import Footer from '@/components/Footer';
import { CTA, CTA_BANNER } from '@/content';

/**
 * Ordem das seções e alternância de fundo.
 *
 * Topo escuro (hero + faixa de logos) e o resto claro, alternando branco e
 * surface; PerformancePanel é o outro bloco escuro. A seção Tecnologia
 * (ToolsOrbit) saiu em 17/12/2026: a LP passou a ser usada para cotação.
 */
export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      {/* Cases antes do diagnóstico, no celular e no PC (pedidos de 15 e 17/12/2026). */}
      <main>
        <Hero />
        <ClientsCarousel />
        <Cases />
        <DiagnosticPreview />
        <Methodology />
        <PerformancePanel />
        <Onboarding />
        <CtaBanner
          variant="card"
          titulo={CTA_BANNER.title}
          subtitulo={CTA_BANNER.subtitle}
          textoBotao={CTA.primary}
        />
        <Numbers />
        <Qualification />
        <About />
        <DiagnosticForm />
      </main>
      <Footer />
    </div>
  );
}
