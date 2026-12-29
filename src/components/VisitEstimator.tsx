import { useMemo, useState } from 'react';
import { Icons8Icon } from './Icons8Icon';
import { CLINIC_DOCTORS, CLINIC_INFO, TREATMENTS } from '../data/clinic';

type CoverageKey = 'aasandha' | 'self-pay';
type TimeSlotKey = 'morning' | 'afternoon' | 'evening';

const TIME_SLOTS: Record<TimeSlotKey, { label: string; window: string; note: string }> = {
  morning: { label: 'Morning', window: '09:00 to 13:00', note: 'Sat to Thu' },
  afternoon: { label: 'Afternoon', window: '14:00 to 18:00', note: 'Fri opens 15:00' },
  evening: { label: 'Late Evening', window: '18:30 to 23:00', note: 'Open daily until 11 PM' },
};

interface VisitEstimatorProps {
  selectedTreatmentId: string;
  onSelectTreatment: (id: string) => void;
}

export function VisitEstimator({ selectedTreatmentId, onSelectTreatment }: VisitEstimatorProps) {
  const [coverage, setCoverage] = useState<CoverageKey>('aasandha');
  const [timeSlot, setTimeSlot] = useState<TimeSlotKey>('evening');
  const [doctorIndex, setDoctorIndex] = useState<number>(0);

  const selectedTreatment = useMemo(
    () => TREATMENTS.find((t) => t.id === selectedTreatmentId) ?? TREATMENTS[1],
    [selectedTreatmentId]
  );

  const doctorName =
    doctorIndex === 0 ? 'First available licensed doctor' : CLINIC_DOCTORS[doctorIndex - 1]?.name ?? 'First available licensed doctor';

  const displayedRate =
    coverage === 'aasandha' ? selectedTreatment.aasandhaRate : selectedTreatment.selfPayRate;

  const slotInfo = TIME_SLOTS[timeSlot];

  const bookingMessage = `Hello Emerald Dental Care (Hulhumalé Phase 1)! I would like to book an appointment:%0A- Treatment: ${selectedTreatment.name}%0A- Coverage: ${coverage === 'aasandha' ? 'Aasandha Holder' : 'Self-Pay / Insurance / Visitor'}%0A- Published Rate Guide: ${displayedRate}%0A- Preferred Time: ${slotInfo.label} (${slotInfo.window})%0A- Preferred Doctor: ${doctorName}%0APlease share the earliest open slot.`;

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${bookingMessage}`;
  const mailtoHref = `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
    `Appointment Request: ${selectedTreatment.name} (${slotInfo.label})`
  )}&body=${bookingMessage}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Field 1: Deep Emerald — Interactive Treatment & Coverage Picker */}
      <div className="bg-[var(--emerald-dark)] p-6 text-white sm:p-10 lg:p-12">
        <h2
          id="book-heading"
          className="text-[length:var(--step-head)] font-semibold tracking-[-0.04em] text-white"
        >
          Plan your clinic visit
        </h2>
        <p className="mt-4 max-w-[46ch] text-[length:var(--step-body)] text-[#d4eee6]">
          Select your care need, Aasandha status, and preferred appointment window to preview published MVR fees before messaging reception.
        </p>

        {/* Coverage Toggle */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setCoverage('aasandha')}
            aria-pressed={coverage === 'aasandha'}
            className={`cursor-pointer px-4 py-3.5 text-left font-medium ${
              coverage === 'aasandha'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--emerald-panel)] text-[#d4eee6] hover:bg-[#134c3e]'
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[length:var(--step-body)] font-semibold">
              <Icons8Icon name="shield" color="ffffff" size={18} />
              Aasandha Holder
            </span>
            <span className="mt-0.5 block text-[length:var(--step-small)]">Free consult · Fillings from 180 MVR</span>
          </button>

          <button
            type="button"
            onClick={() => setCoverage('self-pay')}
            aria-pressed={coverage === 'self-pay'}
            className={`cursor-pointer px-4 py-3.5 text-left font-medium ${
              coverage === 'self-pay'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--emerald-panel)] text-[#d4eee6] hover:bg-[#134c3e]'
            }`}
          >
            <span className="block text-[length:var(--step-body)] font-semibold">Self-Pay & Visitors</span>
            <span className="mt-0.5 block text-[length:var(--step-small)]">Card, NFC, or private insurance</span>
          </button>
        </div>

        {/* Treatment Selector Grid */}
        <div className="mt-7">
          <p className="text-[length:var(--step-small)] font-semibold text-[#b9f3e2]">
            Treatment category
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TREATMENTS.map((item) => {
              const active = item.id === selectedTreatment.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTreatment(item.id)}
                  aria-pressed={active}
                  className={`cursor-pointer px-4 py-3 text-left ${
                    active
                      ? 'bg-white text-[var(--ink)]'
                      : 'bg-[var(--emerald-panel)] text-white hover:bg-[#134c3e]'
                  }`}
                >
                  <span className="block text-[length:var(--step-small)] font-semibold">{item.name}</span>
                  <span
                    className={`mt-0.5 block text-[length:var(--step-small)] tabular-nums ${
                      active ? 'text-[var(--muted)]' : 'text-[#b9f3e2]'
                    }`}
                  >
                    {coverage === 'aasandha' ? item.aasandhaRate : item.selfPayRate}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Field 2: Porcelain Surface — Time Window, Doctor & Direct Confirmation */}
      <div className="flex flex-col justify-between bg-[var(--surface)] p-6 text-[var(--ink)] sm:p-10 lg:p-12">
        <div>
          <p className="text-[length:var(--step-head)] font-semibold leading-none tracking-[-0.04em] text-[var(--accent)] tabular-nums">
            {displayedRate}
          </p>
          <p className="mt-3 text-[length:var(--step-body)] font-semibold text-[var(--ink)]">
            {selectedTreatment.name} · approx. {selectedTreatment.duration}
          </p>
          <p className="mt-2 max-w-[48ch] text-[length:var(--step-body)] text-[var(--ink)]">
            {selectedTreatment.summary}
          </p>

          {/* Preferred Time Window */}
          <div className="mt-8">
            <p className="flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--ink)]">
              <Icons8Icon name="clock" color="007d5f" size={16} />
              Preferred appointment window
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(Object.keys(TIME_SLOTS) as TimeSlotKey[]).map((key) => {
                const slot = TIME_SLOTS[key];
                const active = timeSlot === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTimeSlot(key)}
                    aria-pressed={active}
                    className={`cursor-pointer px-3.5 py-3 text-left ${
                      active
                        ? 'bg-[var(--ink)] text-white'
                        : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[#d5e3df]'
                    }`}
                  >
                    <span className="block text-[length:var(--step-small)] font-semibold">{slot.label}</span>
                    <span
                      className={`mt-0.5 block text-[length:var(--step-small)] tabular-nums ${
                        active ? 'text-[#b9f3e2]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {slot.window}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Practitioner */}
          <div className="mt-7">
            <label
              htmlFor="doctor-select"
              className="flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--ink)]"
            >
              <Icons8Icon name="calendar" color="007d5f" size={16} />
              Preferred practitioner
            </label>
            <select
              id="doctor-select"
              value={doctorIndex}
              onChange={(e) => setDoctorIndex(Number(e.target.value))}
              className="mt-2.5 h-12 w-full bg-[var(--bg)] px-4 text-[length:var(--step-body)] text-[var(--ink)]"
            >
              <option value={0}>First available licensed doctor</option>
              {CLINIC_DOCTORS.map((doc, idx) => (
                <option key={doc.name} value={idx + 1}>
                  {doc.name} ({doc.role})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-9 space-y-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-emerald flex h-14 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 text-[length:var(--step-body)] font-semibold text-white"
          >
            <Icons8Icon name="whatsapp" color="ffffff" size={18} />
            Request slot on WhatsApp (+960 938-0007)
          </a>
          <a
            href={mailtoHref}
            className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--ink)] px-5 text-[length:var(--step-small)] font-semibold text-white hover:bg-[#143d32]"
          >
            <Icons8Icon name="mail" color="ffffff" size={16} />
            Email reception ({CLINIC_INFO.email})
          </a>
          <p className="text-[length:var(--step-small)] text-[var(--muted)]">
            {coverage === 'aasandha'
              ? 'No online prepayment needed. Bring your Maldivian ID card for Aasandha verification at reception.'
              : 'No online prepayment needed. Card, NFC, cash, and major private dental insurance accepted at reception.'}
          </p>
        </div>
      </div>
    </div>
  );
}
