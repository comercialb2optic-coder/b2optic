import { PARTNER } from '@/content';

interface Props {
  className?: string;
}

/**
 * Selo redondo de parceria com a ssÓtica, preso no canto do formulário do
 * hero. O anel de texto gira devagar para puxar o olho sem competir com o
 * formulário; o logo no miolo fica parado para continuar legível.
 *
 * O texto do anel é um `textPath` em volta de um círculo de raio 38 dentro de
 * um viewBox de 100. O tamanho do selo vem de fora (`className` com `w-*`),
 * então o mesmo componente serve no celular e no desktop. A posição também
 * vem de fora: o selo precisa de `absolute` ou `relative` no `className`.
 */
export default function PartnerSeal({ className = '' }: Props) {
  const texto = `${PARTNER.sealText.toUpperCase()} • `;

  return (
    <div
      className={`aspect-square rounded-full border border-line bg-card shadow-[0_10px_30px_-12px_rgba(8,11,20,0.35)] ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute inset-0 h-full w-full motion-safe:animate-[spin_22s_linear_infinite]"
      >
        <defs>
          <path
            id="partner-seal-ring"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text
          className="fill-heading"
          fontSize="8.2"
          fontWeight={700}
          letterSpacing="0.9"
        >
          <textPath href="#partner-seal-ring" textLength="236">
            {texto + texto}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-[24%] flex items-center justify-center rounded-full bg-primary-soft">
        <img
          src={PARTNER.logo}
          alt={`${PARTNER.name}, parceira oficial da B2Optic`}
          width={900}
          height={344}
          decoding="async"
          draggable={false}
          className="w-[78%] select-none"
        />
      </div>
    </div>
  );
}
