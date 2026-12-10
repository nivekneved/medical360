import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ArrowRight,
  Search,
} from 'lucide-react';
import { useL10n } from '../../hooks/useL10n';
import { SEO } from '../../components/SEO/SEO';
import { getFaqPageSchema } from '../../core/services/schema.service';
import { buildMed360WhatsAppUrl } from '../../core/services/whatsapp.service';
import { PHONE_DISPLAY, CONTACT_EMAIL } from '../../core/config/site';
import './Faq.css';

type FaqCategory = 'all' | 'about' | 'medical' | 'travel' | 'practical';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  q: { en: string; fr: string; kr: string };
  a: { en: string; fr: string; kr: string };
}

const CATEGORIES: { id: FaqCategory; en: string; fr: string; kr: string }[] = [
  { id: 'all', en: 'All Questions', fr: 'Toutes les Questions', kr: 'Tou Kestion' },
  { id: 'about', en: 'About Med360', fr: 'À Propos de Med360', kr: 'Lor Med360' },
  { id: 'medical', en: 'Hospitals & Care', fr: 'Hôpitaux & Soins', kr: 'Lopital & Swen' },
  { id: 'travel', en: 'Travel & Visas', fr: 'Voyage & Visas', kr: 'Vwayaz & Viza' },
  { id: 'practical', en: 'Costs & Privacy', fr: 'Coûts & Confidentialité', kr: 'Pri & Konfidansialite' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'support-abroad',
    category: 'about',
    q: {
      en: 'How does Med360 support patients seeking care abroad?',
      fr: 'Comment Med360 accompagne-t-il les patients vers l\'étranger ?',
      kr: 'Kouma Med360 akonpagn bann pasian pou al swanye a letranze ?',
    },
    a: {
      en: 'Med360 coordinates every step of your healthcare journey — from your first medical enquiry, specialist review, and pre-travel video teleconsultation to hospital admission, travel logistics, bedside support abroad, and post-treatment follow-up once you return home to Mauritius.',
      fr: 'Med360 coordonne chaque étape de votre parcours de soins : de votre première demande médicale, l\'avis spécialiste et la téléconsultation vidéo avant le départ, jusqu\'à l\'admission hospitalière, la logistique de voyage, le soutien sur place et le suivi après votre retour à Maurice.',
      kr: 'Med360 kordonn sak letap ou parkour lasante : depi premie demann medikal, revir spesialis ek telekonsiltasion video avan vwayaze ziska ladmision lopital, vwayaz, sipor a letranze ek swivi kan ou retourn Moris.',
    },
  },
  {
    id: 'no-dividends',
    category: 'about',
    q: {
      en: 'What is the "No Dividends" social philosophy of Med360?',
      fr: 'Quelle est la philosophie sociale « Zéro Dividende » de Med360 ?',
      kr: 'Ki ete sa filozofi « Zero Dividann » Med360 la ?',
    },
    a: {
      en: 'Med360 is a social enterprise initiative of the Mauritian NGO Enn Rev Enn Sourir (founded in 2016). Our purpose is not to pay dividends to private shareholders, but to create sustainable humanitarian impact: 100% of net profits go back to Enn Rev Enn Sourir to help fund life-saving medical treatments for vulnerable patients who cannot afford care.',
      fr: 'Med360 est une entreprise sociale créée par l\'ONG mauricienne Enn Rev Enn Sourir (fondée en 2016). Notre vocation n\'est pas de distribuer des dividendes à des actionnaires privés, mais de générer un impact durable : 100 % des bénéfices nets sont reversés à Enn Rev Enn Sourir pour financer les soins de patients vulnérables.',
      kr: 'Med360 li enn linisiativ sosial l\'ONG morisien Enn Rev Enn Sourir (fonde an 2016). Oken dividann pa distribie : 100% bann profi net reinvesti dan Enn Rev Enn Sourir pou ed bann pasian vilnerab gagn tretman vital.',
    },
  },
  {
    id: 'accreditations',
    category: 'about',
    q: {
      en: 'What international accreditations and recognitions back Med360?',
      fr: 'Quelles accréditations internationales soutiennent Med360 ?',
      kr: 'Ki bann akreditasion internasional soutenir Med360 ?',
    },
    a: {
      en: 'Backed by Enn Rev Enn Sourir, our network holds Full Membership with the Union for International Cancer Control (UICC, Geneva), verified 2025 membership with the International Society of Paediatric Oncology (SIOP), and Associate Membership with Childhood Cancer International (CCI), connecting 182 member organisations across 94 countries.',
      fr: 'Soutenu par Enn Rev Enn Sourir, notre réseau bénéficie du statut de Membre à Part Entière de l\'Union Internationale Contre le Cancer (UICC, Genève), d\'une adhésion vérifiée 2025 à la Société Internationale d\'Oncologie Pédiatrique (SIOP) et du statut de Membre Associé de Childhood Cancer International (CCI, 182 organisations dans 94 pays).',
      kr: 'Avek Enn Rev Enn Sourir, nou rezo li Manb Konple Union for International Cancer Control (UICC, Zenev), manb verifie 2025 SIOP, ek Manb Asosie Childhood Cancer International (CCI — 182 lorganizasion dan 94 pei).',
    },
  },
  {
    id: 'hospitals-specialties',
    category: 'medical',
    q: {
      en: 'Which partner hospitals and medical specialties can Med360 connect me with?',
      fr: 'Avec quels hôpitaux partenaires et spécialités médicales Med360 travaille-t-il ?',
      kr: 'Avek ki bann lopital partener ek spesialite medikal Med360 travay ?',
    },
    a: {
      en: 'Med360 partners with 14 premier accredited hospitals across India — spanning Chennai, Bengaluru, Hyderabad, Mumbai, and New Delhi / NCR (including Apollo, Medanta, Manipal, Fortis, Max, Kokilaben, Artemis, and more) — covering 15 verified medical specialties such as Oncology, Cardiology, Orthopaedics, Neurology & Neurosurgery, Organ Transplantation, Haematology & BMT, and Paediatrics.',
      fr: 'Med360 collabore avec 14 hôpitaux partenaires accrédités en Inde — à Chennai, Bengaluru, Hyderabad, Mumbai et New Delhi / NCR (dont Apollo, Medanta, Manipal, Fortis, Max, Kokilaben, Artemis…) — couvrant 15 spécialités médicales vérifiées : oncologie, cardiologie, orthopédie, neurologie, greffe d\'organes, hématologie et pédiatrie.',
      kr: 'Med360 travay avek 14 gran lopital akredite dan L\'inde — Chennai, Bengaluru, Hyderabad, Mumbai ek New Delhi / NCR (Apollo, Medanta, Manipal, Fortis, Max, Kokilaben, Artemis...) — lor 15 spesialite medikal kouma Onkolozi, Kardiolozi, Ortopedi, Neurolozi, Gref Organ ek Pediatri.',
    },
  },
  {
    id: 'teleconsultation',
    category: 'medical',
    q: {
      en: 'Can Med360 arrange video teleconsultations before travel?',
      fr: 'Med360 peut-il organiser une téléconsultation vidéo avant le départ ?',
      kr: 'Eski Med360 kapav aranz enn telekonsiltasion video avan vwayaze ?',
    },
    a: {
      en: 'Yes. When appropriate, Med360 coordinates a video teleconsultation directly with the treating specialist abroad, giving you and your family the opportunity to discuss your diagnosis, proposed treatment protocol, expected duration of stay, and clinical questions before travelling.',
      fr: 'Oui. Lorsque cela est pertinent, Med360 organise une téléconsultation vidéo directe avec le spécialiste traitant à l\'étranger afin d\'échanger sur le diagnostic, le protocole thérapeutique proposé, la durée de séjour estimée et vos questions médicales avant de voyager.',
      kr: 'Wi. Kan bizin, Med360 aranz enn telekonsiltasion video direk ar dokter spesialis a letranze pou koz lor ou diagnostik, plan tretman, dire sezour ek tou ou kestion avan ou voyaze.',
    },
  },
  {
    id: 'documents-needed',
    category: 'medical',
    q: {
      en: 'What medical documents should I share for an initial review?',
      fr: 'Quels documents médicaux dois-je transmettre pour un premier avis ?',
      kr: 'Ki bann dokiman medikal mo bizin partaz pou enn premie revir ?',
    },
    a: {
      en: 'Please share any recent doctor notes, diagnosis summaries, lab test results, imaging reports (X-ray, CT, MRI, PET-CT, or biopsy), and your current medication list. If you are unsure what is needed, our Patient Navigator will guide you step-by-step.',
      fr: 'Partagez vos comptes rendus récents, diagnostics, résultats d\'analyses, examens d\'imagerie (radio, scanner, IRM, TEP-Scan ou biopsie) et votre liste de traitements actuels. Si vous avez un doute, votre Patient Navigator vous guidera pas à pas.',
      kr: 'Partaz ou bann rapor dokter resan, diagnostik, rezilta lanaliz, scan (X-ray, CT, MRI, PET-CT ou biopsi) ek lalis ou bann medikaman. Si ou pa sir, nou Patient Navigator pou gid ou letap par letap.',
    },
  },
  {
    id: 'family-companion',
    category: 'travel',
    q: {
      en: 'Can a family member accompany me during treatment?',
      fr: 'Un membre de ma famille peut-il m\'accompagner pendant le traitement ?',
      kr: 'Eski enn manb mo fami kapav vwayaze ar mwa pandan tretman ?',
    },
    a: {
      en: 'Yes, absolutely. We assist with medical attendant visas, flight bookings, verified accommodation close to the hospital, airport transfers, and on-ground bedside coordination for your accompanying family member throughout the stay.',
      fr: 'Oui, absolument. Nous facilitons le séjour de votre proche avec le visa d\'accompagnateur médical, les réservations de vols, un hébergement vérifié à proximité de l\'hôpital, les transferts aéroport et un soutien sur place durant tout le séjour.',
      kr: 'Wi, sirman. Nou aranz viza akonpanyater medikal, biye avion, lozman verifie pre ar lopital, transpor lareopor ek sipor lokal pou ou pros pandan tou ou sezour.',
    },
  },
  {
    id: 'visas-ambulance',
    category: 'travel',
    q: {
      en: 'Does Med360 coordinate medical visas, flights, and air-ambulance transfers?',
      fr: 'Med360 coordonne-t-il les visas médicaux, vols et évacuations sanitaires ?',
      kr: 'Eski Med360 kordonn viza medikal, biye avion ek avion medikalize ?',
    },
    a: {
      en: 'Yes. Once you choose to proceed, we coordinate hospital appointment letters for medical visa applications, flights, accommodation, and local transport. For critical cases, we can also facilitate ground ambulance services, airport medical transfers, and private air-ambulance / medical-jet arrangements subject to medical clearance and availability.',
      fr: 'Oui. Dès que vous décidez de procéder, nous coordonnons les lettres d\'invitation hospitalières pour le visa médical, les vols, l\'hébergement et les transports locaux. Pour les cas critiques, nous facilitons également ambulances terrestres et évacuations par avion médicalisé selon l\'avis médical et la disponibilité.',
      kr: 'Wi. Kan ou deside avanse, nou kordonn let lopital pou viza medikal, biye avion, lozman ek transpor lokal. Pou bann ka grav, nou kapav osi aranz lanbilans ek avion medikalize dapre lavi medikal ek disponibilite.',
    },
  },
  {
    id: 'follow-up',
    category: 'travel',
    q: {
      en: 'What happens after treatment when I return home to Mauritius?',
      fr: 'Quel suivi est prévu à mon retour à Maurice après le traitement ?',
      kr: 'Ki swivi ena kan mo retourn Moris apre tretman ?',
    },
    a: {
      en: 'Our support continues well beyond discharge. We help compile your complete discharge summaries and medical records, arrange follow-up consultations and video teleconsultations with your overseas treating specialists, and support ongoing continuity of care back home.',
      fr: 'Notre accompagnement se poursuit après votre sortie de l\'hôpital. Nous centralisons vos comptes rendus de sortie et dossiers médicaux, coordonnons les téléconsultations de suivi avec vos spécialistes traitants et veillons à la continuité de vos soins à Maurice.',
      kr: 'Nou sipor kontinie apre ou sorti lopital. Nou rasanble tou ou bann rapor de sorti ek dosie medikal, nou aranz telekonsiltasion swivi ar ou spesialis a letranze ek nou soutenir kontinwite ou swen dan Moris.',
    },
  },
  {
    id: 'transparent-costs',
    category: 'practical',
    q: {
      en: 'How transparent are the hospital treatment costs and estimates?',
      fr: 'Les estimations de coûts hospitaliers sont-elles transparentes ?',
      kr: 'Eski bann estimasion pri lopital kler ek transparan ?',
    },
    a: {
      en: 'Patient rights and ethics always come before commercial interests. Before you commit to travelling, you receive clear, itemised hospital estimates directly aligned with the recommended treatment plan — with no hidden markups — so you and your family can decide with complete clarity.',
      fr: 'Les droits du patient et l\'éthique priment toujours sur tout intérêt commercial. Avant de vous engager, vous recevez une estimation hospitalière claire et détaillée correspondant au plan de soins proposé, sans majoration cachée.',
      kr: 'Drwa pasian ek letik toultan pase avan. Avan ou vwayaze, ou gagn enn estimasion pri lopital kler ek detaye san oken fre kasiet pou ou ek ou fami kapav pran enn bon desizion.',
    },
  },
  {
    id: 'privacy-security',
    category: 'practical',
    q: {
      en: 'Is my medical information kept private and secure?',
      fr: 'Mes données médicales restent-elles confidentielles et sécurisées ?',
      kr: 'Eski mo bann linformasion medikal res konfidansiel ek an sekirite ?',
    },
    a: {
      en: 'Yes. All medical files and personal details are handled strictly in accordance with the Mauritius Data Protection Act 2017 and GDPR principles. Your records are transmitted securely and shared only with authorised specialists directly involved in evaluating your case.',
      fr: 'Oui. Vos dossiers médicaux et données personnelles sont traités en stricte conformité avec le Data Protection Act 2017 (Maurice) et les principes du RGPD. Ils sont transmis de manière sécurisée uniquement aux spécialistes autorisés en charge de votre dossier.',
      kr: 'Wi. Tou ou bann dosie medikal ek done personel trete dapre Data Protection Act 2017 (Moris) ek prinsip GDPR. Nou avoy ou dosie an sekirite zis ar bann spesialis otorize ki pe okip ou ka.',
    },
  },
  {
    id: 'how-to-start',
    category: 'practical',
    q: {
      en: 'How can I contact Med360 or request an appointment?',
      fr: 'Comment contacter Med360 ou demander un rendez-vous ?',
      kr: 'Kouma mo kapav kontak Med360 ou fer enn demann randevou ?',
    },
    a: {
      en: `You can submit your medical details online via our Request an Appointment form, message our WhatsApp helpline 7 days a week on ${PHONE_DISPLAY}, email ${CONTACT_EMAIL}, or visit our Port-Louis office (IKS Building, 4th Floor, Cnr R. Seeneevassen & Farquhar Streets) Monday to Saturday, 8:00 AM – 7:00 PM.`,
      fr: `Vous pouvez soumettre votre demande en ligne via notre formulaire de demande de rendez-vous, écrire à notre ligne WhatsApp 7j/7 au ${PHONE_DISPLAY}, envoyer un e-mail à ${CONTACT_EMAIL}, ou visiter notre bureau de Port-Louis (IKS Building, 4e étage, angle rues R. Seeneevassen & Farquhar) du lundi au samedi, de 8h00 à 19h00.`,
      kr: `Ou kapav avoy ou demann an lign lor nou formiler, ekrir lor nou WhatsApp 7/7 lor ${PHONE_DISPLAY}, avoy enn imel lor ${CONTACT_EMAIL}, ou vizit nou biro Port-Louis (IKS Building, 4em etaz, kwin R. Seeneevassen & Farquhar) depi Lindi ziska Samdi, 8h00 – 19h00.`,
    },
  },
];

export function FaqPage() {
  const navigate = useNavigate();
  const { isFr, isKr } = useL10n();
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const pick = (text: { en: string; fr: string; kr: string }) =>
    isFr ? text.fr : isKr ? text.kr : text.en;

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const question = pick(item.q).toLowerCase();
      const answer = pick(item.a).toLowerCase();
      return question.includes(q) || answer.includes(q);
    });
  }, [activeCategory, query, isFr, isKr]);

  const faqSchema = useMemo(
    () =>
      getFaqPageSchema(
        FAQ_ITEMS.map((item) => ({
          question: pick(item.q),
          answer: pick(item.a),
        }))
      ),
    [isFr, isKr]
  );

  return (
    <main className="faq-page" style={{ paddingTop: 'var(--navbar-height)' }}>
      <SEO pageKey="faq" schema={faqSchema} />

      <section className="faq-hero">
        <div className="container">
          <div className="faq-hero__inner">
            <span className="faq-hero__eyebrow">
              <HelpCircle size={14} />
              {isFr ? 'Foire Aux Questions' : isKr ? 'Kestion Frekan' : 'Frequently Asked Questions'}
            </span>
            <h1 className="faq-hero__title">
              {isFr
                ? 'Des Réponses Claires Pour Vous Rassurer'
                : isKr
                ? 'Repons Kler Pou Rasir Ou Lespri'
                : 'Clear Answers to Put Your Mind at Ease'}
            </h1>
            <p className="faq-hero__subtitle">
              {isFr
                ? 'Tout ce que vous devez savoir sur l\'accompagnement Med360, nos 14 hôpitaux partenaires, les téléconsultations, les visas médicaux et la confidentialité de votre dossier.'
                : isKr
                ? 'Tou seki ou bizin kone lor Med360, nou 14 lopital partener, telekonsiltasion, viza medikal ek konfidansialite ou dosie.'
                : 'Everything you need to know about Med360 coordination, our 14 partner hospitals, video teleconsultations, medical visas, transparent estimates, and patient confidentiality.'}
            </p>

            <div className="faq-search">
              <Search size={18} className="faq-search__icon" aria-hidden="true" />
              <input
                type="search"
                className="faq-search__input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isFr
                    ? 'Rechercher une question (ex. visa, téléconsultation, coût)...'
                    : isKr
                    ? 'Rod enn kestion (ex. viza, telekonsiltasion, pri)...'
                    : 'Search a question (e.g. visa, teleconsultation, costs)...'
                }
                aria-label={isFr ? 'Rechercher dans la FAQ' : 'Search FAQ'}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="faq-body">
        <div className="container">
          <div className="faq-categories" role="tablist" aria-label="FAQ Categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`faq-cat-btn ${activeCategory === cat.id ? 'faq-cat-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {pick(cat)}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFaqs.length === 0 ? (
              <div className="faq-empty">
                <p>
                  {isFr
                    ? 'Aucune question ne correspond à votre recherche. Contactez notre équipe directement sur WhatsApp.'
                    : 'No questions matched your search. Reach our Patient Navigator directly on WhatsApp.'}
                </p>
              </div>
            ) : (
              filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span>{pick(item.q)}</span>
                      <ChevronDown
                        size={20}
                        className={`faq-item__chevron ${isOpen ? 'faq-item__chevron--open' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="faq-item__answer">
                        <p style={{ margin: 0 }}>{pick(item.a)}</p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="faq-cta">
            <h2 className="faq-cta__title">
              {isFr
                ? 'Vous Avez Une Question Médicale Spécifique ?'
                : isKr
                ? 'Ou Ena Enn Kestion Medikal Spesifik ?'
                : 'Still Have a Specific Medical Question?'}
            </h2>
            <p className="faq-cta__text">
              {isFr
                ? 'Échangez gratuitement et en toute confidentialité avec un Patient Navigator Med360 pour discuter de votre situation.'
                : isKr
                ? 'Koz an konfidansialite avek enn Patient Navigator Med360 pou diskit ou sitiasion.'
                : 'Speak confidentially with a dedicated Med360 Patient Navigator to discuss your medical needs and next steps.'}
            </p>
            <div className="faq-cta__actions">
              <button
                type="button"
                className="btn btn-accent"
                onClick={() => navigate('/describe-need?from=FAQ+Page+CTA')}
              >
                <span>
                  {isFr ? 'Demander un Rendez-vous' : isKr ? 'Demann Enn Randevou' : 'Request an Appointment'}
                </span>
                <ArrowRight size={17} />
              </button>
              <a
                href={buildMed360WhatsAppUrl(
                  isFr
                    ? 'Bonjour Med360, j\'ai une question suite à la lecture de votre FAQ.'
                    : 'Hello Med360, I have a question after reading your FAQ.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                <span>WhatsApp ({PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FaqPage;
