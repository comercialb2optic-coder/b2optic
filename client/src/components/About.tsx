import { motion } from 'framer-motion';
import { EASE_OUT_QUINT } from '@/components/motion';
import { ABOUT } from '@/content';

/**
 * A versão anterior usava a foto do time como fundo de tela cheia, com blur e
 * duas camadas de vinheta escura por cima só pra o texto branco ficar legível.
 * No tema claro isso não se sustenta — a foto vira um elemento de verdade,
 * ao lado do texto, sem overlay nenhum.
 */
export default function About() {
  const [before, after] = ABOUT.title.split(ABOUT.highlight);

  return (
    <section
      id="about"
      className="bg-background px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32"
    >
      {/* Sem a foto do time, no celular e no PC (pedidos de 15 e 17/12/2026). */}
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_QUINT }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <span className="eyebrow">
            <span className="block h-px w-7 bg-primary/50" />
            {ABOUT.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px]">
            {before}
            <span className="text-primary">{ABOUT.highlight}</span>
            {after}
          </h2>

          <div className="mt-6 space-y-4">
            {ABOUT.paragraphs.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="max-w-[62ch] text-[16px] leading-relaxed text-foreground"
              >
                {p}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
