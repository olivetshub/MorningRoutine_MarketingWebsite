import { useState } from 'react';

const faqs = [
  {
    q: 'Do I need to wake up early to use this?',
    a: 'No. Morning Routine Builder adapts to your actual wake time, whether that\u2019s 5:30am or 9am. What matters is the sequence and consistency of your first hour, not the specific clock time.',
  },
  {
    q: 'Can I build a completely custom routine?',
    a: 'Yes. Start from a template or build entirely from scratch, choosing from a full library of habits and setting your own durations and order.',
  },
  {
    q: 'What happens if I miss a day?',
    a: 'Nothing punishing. Your streak has a built-in grace window, and every routine has a shorter "minimum viable" version designed for your busiest or hardest mornings.',
  },
  {
    q: 'Is there a free version?',
    a: 'Yes — the core routine builder, reminders, and tracking are free. A premium plan unlocks advanced analytics, unlimited routines, and deeper personalisation.',
  },
  {
    q: 'Which platforms is it available on?',
    a: 'Morning Routine Builder is available on iOS and Android, with your data syncing automatically across both.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-paper-alt">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-12 reveal">
          <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-ember font-semibold">FAQ</span>
          <h2 className="font-display font-bold text-[2rem] sm:text-[2.4rem] leading-[1.12] mt-3">
            Questions, answered.
          </h2>
        </div>

        <div className="flex flex-col gap-3 reveal">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="rounded-2xl bg-white border border-ink/8 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-semibold text-[15.5px]">{item.q}</span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full bg-paper-alt flex items-center justify-center transition-transform duration-300 ${
                      open ? 'rotate-45' : ''
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-[14.5px] text-ink-soft leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
