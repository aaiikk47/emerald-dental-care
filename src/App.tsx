import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import BlurText from './components/BlurText/BlurText';
import { Icons8Icon } from './components/Icons8Icon';
import { VisitEstimator } from './components/VisitEstimator';
import {
  CLINIC_DOCTORS,
  CLINIC_FAQS,
  CLINIC_INFO,
  CLINIC_SPACES,
  HERO_MOSAIC,
  PATIENT_LETTERS,
  TREATMENTS,
} from './data/clinic';

const EASE = [0.16, 1, 0.3, 1] as const;
const HERO_LABELS = ['Reception', 'Operatory', 'Diagnostics', 'Lounge'] as const;

export function App() {
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>('cleaning');
  const [activeLetterIndex, setActiveLetterIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectTreatment = (id: string) => {
    setSelectedTreatmentId(id);
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLetter = PATIENT_LETTERS[activeLetterIndex];

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* SOVEREIGN 100svh DEEP EMERALD & MARBLE ARCHITECTURAL FLAGSHIP HERO */}
      <section
        id="top"
        aria-label="Emerald Dental Care hero"
        className="flex min-h-[100svh] w-full flex-col bg-[var(--emerald-dark)] text-white"
      >
        {/* Top Navigation Bar */}
        <header className="w-full px-5 pt-5 pb-4 md:px-10 lg:px-12">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-[1440px] items-center justify-between gap-4"
          >
            <a
              href="#top"
              className="whitespace-nowrap text-[15px] font-bold tracking-[-0.03em] text-white sm:text-[length:var(--step-body)]"
            >
              EMERALD DENTAL CARE
            </a>

            <div className="flex items-center gap-4 lg:gap-8">
              <div className="hidden items-center gap-5 lg:flex lg:gap-7">
                <a href="#treatments" className="nav-link text-[length:var(--step-small)] font-medium text-[#d4eee6] hover:text-white">
                  Treatments
                </a>
                <a href="#doctors" className="nav-link text-[length:var(--step-small)] font-medium text-[#d4eee6] hover:text-white">
                  Doctors
                </a>
                <a href="#book" className="nav-link text-[length:var(--step-small)] font-medium text-[#d4eee6] hover:text-white">
                  Fees &amp; Booking
                </a>
                <a href="#visit" className="nav-link text-[length:var(--step-small)] font-medium text-[#d4eee6] hover:text-white">
                  Location
                </a>
              </div>

              <a
                href="#book"
                className="btn-emerald inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap bg-[var(--accent)] px-3.5 text-[14px] font-semibold text-white sm:px-4 sm:text-[length:var(--step-small)]"
              >
                <Icons8Icon name="calendar" color="ffffff" size={15} />
                <span className="hidden sm:inline">Book appointment</span>
                <span className="sm:hidden">Book visit</span>
              </a>
            </div>
          </nav>
        </header>

        {/* Full-Viewport Asymmetric 12-Col Clinical Split */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Authority Panel */}
          <div className="flex flex-col justify-between px-5 pt-2 pb-7 md:px-10 lg:col-span-5 lg:py-12 lg:pl-12 lg:pr-10">
            {/* Mobile Compact Lobby Stage right above headline (keeps CTAs cleanly above the fold on 390x844) */}
            <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden bg-[var(--emerald-panel)] lg:hidden">
              {HERO_MOSAIC.map((cell, idx) => (
                <img
                  key={cell.image}
                  src={cell.image}
                  alt={cell.alt}
                  width={1600}
                  height={1200}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                  style={{ opacity: idx === heroSlideIdx ? 1 : 0 }}
                />
              ))}
              <div className="absolute right-2 bottom-2 flex flex-wrap gap-1 bg-[var(--emerald-dark)]/88 p-1">
                {HERO_LABELS.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    aria-pressed={idx === heroSlideIdx}
                    className={`cursor-pointer px-2 py-1 text-[13px] font-semibold ${
                      idx === heroSlideIdx
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[#d4eee6]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:my-auto">
              <h1
                aria-label="Emerald Dental Care"
                className="text-[clamp(2.35rem,4.9vw,4.65rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
              >
                <BlurText
                  text="Emerald Dental Care"
                  animateBy="words"
                  direction="bottom"
                  delay={65}
                  trigger="load"
                  className="inline-flex flex-wrap"
                />
              </h1>

              <motion.p
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
                className="mt-4 max-w-[42ch] text-[length:var(--step-lead)] leading-[1.35] text-[#e4f5ef] lg:mt-6"
              >
                Seven Ministry of Health licensed dentists and an oral surgeon in Hulhumalé Phase 1
                delivering calm cosmetic, orthodontic, and family care.
              </motion.p>

              <motion.div
                initial={{ opacity: 0.92, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-8"
              >
                <a
                  href="#book"
                  className="btn-emerald inline-flex h-13 w-full items-center justify-center gap-2.5 bg-[var(--accent)] px-6 text-[length:var(--step-body)] font-semibold text-white sm:w-auto"
                >
                  <Icons8Icon name="tooth" color="ffffff" size={18} />
                  Estimate fees &amp; book
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${CLINIC_INFO.phonePrimary.replace(/[^+\d]/g, '')}`}
                  className="inline-flex h-13 w-full items-center justify-center gap-2 bg-[var(--bg)] px-5 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] tabular-nums sm:w-auto"
                >
                  <Icons8Icon name="phone" color="007d5f" size={16} />
                  {CLINIC_INFO.phonePrimary}
                </a>
              </motion.div>
            </div>

            {/* Bottom Clinical Trust Strip */}
            <div className="mt-6 grid grid-cols-3 gap-3 bg-[var(--emerald-panel)] p-4 tabular-nums lg:mt-10 lg:p-5">
              <div>
                <span className="block text-sm text-[#b9f3e2]">Open Daily</span>
                <span className="mt-1 block text-sm font-semibold text-white sm:text-base">Till 23:00</span>
              </div>
              <div>
                <span className="block text-sm text-[#b9f3e2]">Coverage</span>
                <span className="mt-1 block text-sm font-semibold text-white sm:text-base">Aasandha</span>
              </div>
              <div>
                <span className="block text-sm text-[#b9f3e2]">Specialists</span>
                <span className="mt-1 block text-sm font-semibold text-white sm:text-base">7 Licensed</span>
              </div>
            </div>
          </div>

          {/* Right Full-Height Architectural Clinic Photography Stage (Desktop) */}
          <div className="relative hidden overflow-hidden bg-[var(--emerald-panel)] lg:col-span-7 lg:block">
            {HERO_MOSAIC.map((cell, idx) => (
              <img
                key={cell.image}
                src={cell.image}
                alt={cell.alt}
                width={1600}
                height={1200}
                className={`clinic-drift absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  idx === 0 ? 'object-left' : 'object-center'
                }`}
                style={{ opacity: idx === heroSlideIdx ? 1 : 0 }}
              />
            ))}

            {/* Floating Clinical View Selector */}
            <div
              className="absolute right-6 bottom-6 z-10 flex items-center gap-1.5 bg-[var(--emerald-dark)]/88 p-2"
              role="group"
              aria-label="Inspect clinic interior"
            >
              {HERO_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  aria-pressed={idx === heroSlideIdx}
                  className={`cursor-pointer px-3.5 py-2 text-sm font-semibold transition-colors ${
                    idx === heroSlideIdx
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[#d4eee6] hover:bg-[var(--emerald-panel)] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main>

        {/* SECTION 1: FEATURES — Comparison Set as Text (Treatments & Published Fees on 42% Axis) */}
        <section
          id="treatments"
          aria-labelledby="treatments-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[42%_1fr]">
              <div className="space-y-4">
                <p className="max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                  Every common treatment listed clearly with published MVR pricing and Aasandha eligibility before you sit in the chair.
                </p>
                <p className="text-[length:var(--step-small)] font-medium text-[var(--muted)] tabular-nums">
                  Google Maps 4.4/5 (37 reviews) · Ministry of Health Reg. {CLINIC_INFO.hemsReg}
                </p>
              </div>

              <div>
                <motion.h2
                  id="treatments-heading"
                  initial={{ opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-[var(--ink)]"
                >
                  Clinical scope & fees
                </motion.h2>

                <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                  {TREATMENTS.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0.92, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: idx * 0.03, ease: EASE }}
                      className="flex flex-col justify-between bg-[var(--bg)] p-6"
                    >
                      <div>
                        <h3 className="text-[length:var(--step-lead)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--ink)]">
                          {item.name}
                        </h3>
                        <p className="mt-2.5 text-[length:var(--step-body)] text-[var(--ink)]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-baseline justify-between gap-3">
                        <span className="text-[length:var(--step-small)] font-semibold text-[var(--accent)] tabular-nums">
                          {item.aasandhaRate}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSelectTreatment(item.id)}
                          className="cursor-pointer text-[length:var(--step-small)] font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                        >
                          Select visit
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SHOWCASE — Square Plate, Spare Text (Inside Emerald Dental Care) */}
        <section
          id="clinic"
          aria-labelledby="clinic-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[42%_1fr]">
              <p className="max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                Designed to feel calm rather than rushed. Clean marble surfaces, sound-buffered glass operatories, and digital diagnostics on every chair.
              </p>
              <motion.h2
                id="clinic-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-[var(--ink)]"
              >
                Inside the clinic
              </motion.h2>
            </div>

            <div className="mt-14 space-y-16">
              {CLINIC_SPACES.map((space, index) => (
                <div
                  key={space.title}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[42%_1fr]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className={index % 2 === 1 ? 'lg:order-2' : ''}
                  >
                    <h3 className="text-[length:var(--step-lead)] font-semibold tracking-[-0.025em] text-[var(--ink)]">
                      {space.title}
                    </h3>
                    <p className="mt-3 max-w-[40ch] text-[length:var(--step-body)] text-[var(--ink)]">
                      {space.caption}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0.92, scale: 0.985 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className={`aspect-[16/10] overflow-hidden bg-[var(--surface)] ${
                      index % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <img
                      src={space.image}
                      alt={space.alt}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW-IT-WORKS — Lines that Step Across (Licensed Clinical Team) */}
        <section
          id="doctors"
          aria-labelledby="doctors-heading"
          className="w-full bg-[var(--emerald-dark)] px-5 py-20 text-white md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[42%_1fr]">
              <p className="max-w-[34ch] text-[length:var(--step-body)] text-[#d4eee6]">
                Seven active dental practitioners registered under Ministry of Health license {CLINIC_INFO.hemsLicense}.
              </p>
              <motion.h2
                id="doctors-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-white"
              >
                Licensed clinical team
              </motion.h2>
            </div>

            <div className="mt-14 space-y-4">
              {CLINIC_DOCTORS.map((doc, index) => (
                <motion.div
                  key={doc.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.04, ease: EASE }}
                  className="grid grid-cols-1 items-baseline gap-4 bg-[var(--emerald-panel)] p-6 md:grid-cols-[42%_1fr]"
                >
                  <div>
                    <h3 className="text-[length:var(--step-lead)] font-semibold leading-[1.15] text-white">
                      {doc.name}
                    </h3>
                    <p className="mt-1 text-[length:var(--step-small)] font-medium text-[#b9f3e2] tabular-nums">
                      {doc.role} · {doc.license}
                    </p>
                  </div>
                  <p className="text-[length:var(--step-body)] text-white">{doc.focus}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: PRICING — Two Plans, Two Fields (Interactive Visit & Aasandha Estimator) */}
        <section
          id="book"
          aria-labelledby="book-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1360px]">
            <VisitEstimator
              selectedTreatmentId={selectedTreatmentId}
              onSelectTreatment={setSelectedTreatmentId}
            />
          </div>
        </section>

        {/* SECTION 5: TESTIMONIAL — One Long Letter */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[42%_1fr]">
              <div className="space-y-4">
                <h2
                  id="reviews-heading"
                  className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-[var(--ink)]"
                >
                  Patient voices
                </h2>
                <p className="max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)] tabular-nums">
                  4.4 out of 5 across 37 Google Maps reviews and 86% recommended on Facebook.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {PATIENT_LETTERS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLetterIndex(idx)}
                      aria-pressed={activeLetterIndex === idx}
                      className={`cursor-pointer px-4 py-2 text-[length:var(--step-small)] font-semibold ${
                        activeLetterIndex === idx
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-alt)]'
                      }`}
                    >
                      {item.author}
                    </button>
                  ))}
                </div>
              </div>

              <motion.blockquote
                key={activeLetter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="bg-[var(--bg)] p-7 sm:p-10"
              >
                <p className="text-[length:var(--step-lead)] leading-[1.45] text-[var(--ink)]">
                  “{activeLetter.quote}”
                </p>
                <footer className="mt-6 text-[length:var(--step-small)] font-semibold text-[var(--accent)]">
                  {activeLetter.author} · {activeLetter.treatment}
                </footer>
              </motion.blockquote>
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ — A Band per Question */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="w-full bg-[var(--bg)] pt-20 pb-10 md:pt-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 pb-10 md:px-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[42%_1fr]">
              <p className="max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                Answers on Aasandha coverage, evening clinic hours, tourist emergencies, and access.
              </p>
              <h2
                id="faq-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-[var(--ink)]"
              >
                Before your visit
              </h2>
            </div>
          </div>

          <div>
            {CLINIC_FAQS.map((item, idx) => (
              <div
                key={item.question}
                className={idx % 2 === 0 ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]'}
              >
                <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-4 px-5 py-8 md:px-10 lg:grid-cols-[42%_1fr] lg:gap-8">
                  <h3 className="text-[length:var(--step-body)] font-semibold leading-[1.3] text-[var(--ink)]">
                    {item.question}
                  </h3>
                  <p className="max-w-[58ch] text-[length:var(--step-body)] text-[var(--ink)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 7: CONTACT — Sentence, Portrait, Two Links */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-[42%_1fr]">
            <div>
              <h2
                id="visit-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-[var(--ink)]"
              >
                Find us in Hulhumalé
              </h2>
              <p className="mt-5 max-w-[38ch] text-[length:var(--step-body)] text-[var(--ink)]">
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}. {CLINIC_INFO.landmark}.
              </p>

              <dl className="mt-6 space-y-2 text-[length:var(--step-small)] tabular-nums">
                <div className="flex justify-between gap-4 bg-[var(--surface)] px-4 py-2.5">
                  <dt className="font-medium text-[var(--muted)]">Saturday to Thursday</dt>
                  <dd className="font-semibold text-[var(--ink)]">09:00 to 23:00</dd>
                </div>
                <div className="flex justify-between gap-4 bg-[var(--surface)] px-4 py-2.5">
                  <dt className="font-medium text-[var(--muted)]">Friday</dt>
                  <dd className="font-semibold text-[var(--ink)]">15:00 to 23:00</dd>
                </div>
                <div className="flex justify-between gap-4 bg-[var(--surface)] px-4 py-2.5">
                  <dt className="font-medium text-[var(--muted)]">Direct clinic lines</dt>
                  <dd className="font-semibold text-[var(--ink)]">
                    {CLINIC_INFO.phonePrimary} / {CLINIC_INFO.phoneSecondary}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(
                    'Hello Emerald Dental Care, I would like to book an appointment in Hulhumalé Phase 1.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-emerald inline-flex h-13 items-center gap-2 bg-[var(--accent)] px-6 text-[length:var(--step-body)] font-semibold text-white"
                >
                  <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                  WhatsApp reception
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="inline-flex h-13 items-center gap-2 bg-[var(--ink)] px-6 text-[length:var(--step-small)] font-semibold text-white hover:bg-[#143d32]"
                >
                  <Icons8Icon name="mail" color="ffffff" size={16} />
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface)] sm:col-span-2">
                <img
                  src="/images/storefront-facade-night-16ade0.jpg"
                  alt="Emerald Dental Care illuminated storefront on Chanbeylee Magu, Hulhumalé Phase 1"
                  width={1600}
                  height={1190}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                <img
                  src="/images/reception-counter-emblem-9cf0f3.jpg"
                  alt="Emerald Dental Care reception counter and emerald feature wall"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                <img
                  src="/images/emerald-feature-wall-logo-1384f2.jpg"
                  alt="3D Emerald Dental Care brand sign on curved textured lobby wall"
                  width={1205}
                  height={1600}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8: FOOTER — Columns Above, Wordmark Below */}
      <footer className="overflow-hidden bg-[var(--emerald-dark)] px-5 pt-20 pb-8 text-white md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <p className="text-[length:var(--step-body)] font-semibold text-white">
                {CLINIC_INFO.name}
              </p>
              <p className="mt-2 text-[length:var(--step-small)] text-[#d4eee6]">
                {CLINIC_INFO.slogan}. Multi-specialty family, orthodontic, and cosmetic dentistry in Hulhumalé Phase 1.
              </p>
            </div>

            <div className="space-y-2 text-[length:var(--step-small)] text-[#d4eee6]">
              <p className="font-semibold text-white">Clinic registration</p>
              <p>{CLINIC_INFO.ownerEntity}</p>
              <p className="tabular-nums">
                HEMS Reg. {CLINIC_INFO.hemsReg} · License {CLINIC_INFO.hemsLicense} ·{' '}
                <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
                  Icons by Icons8
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-2 text-[length:var(--step-small)]">
              <p className="font-semibold text-white">Direct channels</p>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#b9f3e2] hover:text-white"
              >
                <Icons8Icon name="whatsapp" color="b9f3e2" size={15} />
                WhatsApp {CLINIC_INFO.phonePrimary}
              </a>
              <a href={`mailto:${CLINIC_INFO.email}`} className="inline-flex items-center gap-1.5 text-[#b9f3e2] hover:text-white">
                <Icons8Icon name="mail" color="b9f3e2" size={15} />
                {CLINIC_INFO.email}
              </a>
              <a
                href={CLINIC_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#b9f3e2] hover:text-white"
              >
                <Icons8Icon name="tooth" color="b9f3e2" size={15} />
                Instagram {CLINIC_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-12 w-full select-none text-center text-[18.5vw] font-bold leading-[0.84] tracking-[-0.055em] text-white whitespace-nowrap"
          >
            EMERALD
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
