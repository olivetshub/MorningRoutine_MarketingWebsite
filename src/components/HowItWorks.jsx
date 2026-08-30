const steps = [
  {
    n: '01',
    title: 'Pick your routine',
    text: 'Choose from starter templates or build your own from a library of habits — hydration, movement, journaling, and more.',
  },
  {
    n: '02',
    title: 'Follow the arc',
    text: 'Each morning becomes one guided sequence. Check off steps as you go and watch the arc fill in real time.',
  },
  {
    n: '03',
    title: 'Track your streak',
    text: 'See your consistency build day over day, with an honest, encouraging view of your progress — not guilt.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-paper-alt">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="max-w-[560px] mb-14 reveal">
          <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-ember font-semibold">How it works</span>
          <h2 className="font-display font-bold text-[2rem] sm:text-[2.6rem] leading-[1.12] mt-3">
            Three steps between you and a calmer morning.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.n} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="font-display font-extrabold text-[2.6rem] text-ember/25 block mb-4">{s.n}</span>
              <h3 className="font-display font-bold text-[19px] mb-2.5">{s.title}</h3>
              <p className="text-[14.5px] text-ink-soft leading-relaxed max-w-[320px]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
