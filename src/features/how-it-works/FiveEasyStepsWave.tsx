import { MessageCircle, FileText, Stethoscope, Plane, Building2, HeartHandshake } from 'lucide-react';
import { useL10n } from '../../hooks/useL10n';

const SIX_STEPS = [
  {
    num: '1',
    pos: 'top',
    icon: MessageCircle,
    en: 'Share Your\nMedical Needs',
    fr: 'Partagez Vos\nBesoins Médicaux',
    kr: 'Partaz Ou\nBezwin Medikal',
  },
  {
    num: '2',
    pos: 'bottom',
    icon: FileText,
    en: 'Medical Review\n& Hospital',
    fr: 'Examen Médical\n& Hôpital',
    kr: 'Revir Medikal\n& Lopital',
  },
  {
    num: '3',
    pos: 'top',
    icon: Stethoscope,
    en: 'Treatment Plan\n& Teleconsult',
    fr: 'Plan de Soins\n& Téléconsult',
    kr: 'Plan Tretman\n& Telekonsilt',
  },
  {
    num: '4',
    pos: 'bottom',
    icon: Plane,
    en: 'Travel & Visa\nCoordination',
    fr: 'Voyage, Visas\n& Logistique',
    kr: 'Vwayaz, Viza\n& Lozistik',
  },
  {
    num: '5',
    pos: 'top',
    icon: Building2,
    en: 'Treatment\nAbroad',
    fr: 'Soins à\nl\'Étranger',
    kr: 'Tretman\na Letranze',
  },
  {
    num: '6',
    pos: 'bottom',
    icon: HeartHandshake,
    en: 'Return Home\n& Follow-Up',
    fr: 'Retour &\nSuivi Médical',
    kr: 'Retour Lakaz\n& Swivi',
  },
] as const;

export function FiveEasyStepsWave() {
  const { isFr, isKr } = useL10n();

  return (
    <section className="hiw-five-steps" aria-labelledby="six-steps-heading">
      <div className="container">
        <h1 id="six-steps-heading" className="hiw-five-steps__heading">
          {isFr
            ? 'Accessible en 6 Étapes Simples'
            : isKr
            ? 'Disponib pou Ou dan 6 Letap Fasil'
            : 'Available to you in 6 Easy Steps'}
        </h1>

        <div className="hiw-wave-wrap">
          {/* Connecting dashed S-curve wave (desktop, 6 nodes) */}
          <svg
            className="hiw-wave-svg"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 100 68 C 190 68, 210 165, 300 165 C 390 165, 410 68, 500 68 C 590 68, 610 165, 700 165 C 790 165, 810 68, 900 68 C 990 68, 1010 165, 1100 165"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2.5"
              strokeDasharray="5 7"
            />
          </svg>

          <ol className="hiw-wave-grid">
            {SIX_STEPS.map((step) => {
              const Icon = step.icon;
              const label = isFr ? step.fr : isKr ? step.kr : step.en;
              return (
                <li
                  key={step.num}
                  className={`hiw-wave-node hiw-wave-node--${step.pos}`}
                >
                  <div className="hiw-wave-badge-wrap">
                    <span className="hiw-wave-num" aria-hidden="true">
                      {step.num}
                    </span>
                    <div className="hiw-wave-circle">
                      <div className="hiw-wave-icon-bg">
                        <Icon size={30} strokeWidth={1.8} />
                      </div>
                    </div>
                  </div>
                  <p className="hiw-wave-label">{label}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
