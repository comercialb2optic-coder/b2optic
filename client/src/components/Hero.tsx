import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WordReveal, BlurFade, EASE_OUT_QUINT } from '@/components/motion';
import SectionBackdrop from '@/components/SectionBackdrop';
import CertificationBadges from '@/components/CertificationBadges';
import LeadForm from '@/components/LeadForm';
import { HERO, FORM } from '@/content';

/**
 * Estrutura emprestada da V4, que as duas referências seguem:
 * filtro de público → promessa com o ano → subtítulo que já manda agendar →
 * checks → selos → formulário. Sem botão de CTA: o próprio formulário é o CTA.
 *
 * O formulário aqui e o da seção do fim usam o mesmo `LeadForm`, cada um com
 * estado próprio.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-[52px] pb-16 sm:pt-14 sm:pb-20">
      <SectionBackdrop variant="rings" origin="30% 30%" />
      <SectionBackdrop variant="glow" origin="50% 0%" />

      <QualifierStrip />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Coluna de conteúdo */}
          <div>
            <h1 className="text-[36px] leading-[1.05] sm:text-[46px] lg:text-[54px]">
              <WordReveal text={HERO.headlineBefore} delay={0.12} as="span" />{' '}
              <WordReveal
                text={HERO.highlight}
                delay={0.3}
                as="span"
                className="text-primary"
              />{' '}
              <WordReveal text={HERO.headlineAfter} delay={0.42} as="span" />
            </h1>

            <motion.p
              className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: EASE_OUT_QUINT }}
            >
              {HERO.subtitle}
            </motion.p>

            <motion.ul
              className="mt-8 space-y-3.5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: EASE_OUT_QUINT }}
            >
              {HERO.benefits.map((benefit, i) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] leading-snug text-foreground sm:text-[16px]">
                    <span className="lg:hidden">{HERO.benefitsMobile[i]}</span>
                    <span className="hidden lg:inline">{benefit}</span>
                  </span>
                </li>
              ))}
            </motion.ul>

            <BlurFade delay={0.86} y={14} className="mt-9">
              <CertificationBadges size="compact" align="left" />
            </BlurFade>
          </div>

          {/* Formulário — o CTA da dobra. No mobile cai abaixo do conteúdo. */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT_QUINT }}
          >
            <LeadForm
              title={FORM.heroTitle}
              subtitle={FORM.heroSubtitle}
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}

/** Faixa de ponta a ponta com o filtro de público passando (pedido de 15/12/2026).
 *  Mesma mecânica do carrossel de logos: a lista vai duplicada e anda -50% em loop.
 *  Com movimento reduzido fica parada, com a frase uma vez só. */
function QualifierStrip() {
  const reduced = useReducedMotion();
  const item = (key: number) => (
    <span key={key} className="flex shrink-0 items-center gap-6 pr-6">
      <span>
        {HERO.qualifierPre} <strong className="font-bold">{HERO.qualifierBold}</strong>
      </span>
      <span aria-hidden className="h-1 w-1 rotate-45 bg-white/60" />
    </span>
  );
  return (
    <div className="relative bg-primary py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white sm:text-[13px]">
      <p className="sr-only">
        {HERO.qualifierPre} {HERO.qualifierBold}
      </p>
      {reduced ? (
        <div aria-hidden className="px-4 text-center">
          {HERO.qualifierPre} <strong className="font-bold">{HERO.qualifierBold}</strong>
        </div>
      ) : (
        <div aria-hidden className="overflow-hidden">
          <motion.div
            className="flex w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
          >
            {Array.from({ length: 12 }, (_, i) => item(i))}
          </motion.div>
        </div>
      )}
    </div>
  );
}
