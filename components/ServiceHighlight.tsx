export default function ServiceHighlight() {
  const cards = [
    "Over a decade of proven expertise delivering innovative digital solutions that drive measurable business growth and success.",
    "Multiple industry awards highlighting our breakthrough solutions, exceptional service standards, and commitment to client satisfaction.",
    "Thousands of satisfied businesses across diverse industries trust our expertise to deliver transformative digital solutions and results.",
    "Highly skilled professionals with deep technical knowledge and industry experience dedicated to exceeding your expectations every time."
  ];

  return (
    <section className="py-24 px-10 bg-slate-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {cards.map((text, idx) => (
          <div key={idx} className="bg-[#1e40af] rounded-3xl p-14 min-h-[340px] flex items-center relative overflow-hidden shadow-2xl">
            {/* Dot Pattern Overlay */}
            <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 bg-dots rounded-tl-full" />
            <p className="text-white text-3xl font-semibold leading-tight relative z-10">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}