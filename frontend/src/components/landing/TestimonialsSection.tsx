const testimonials = [
  {
    quote: "BRAHMOS AI completely transformed our department's evaluation cycle. What used to take faculty three weeks is now accomplished in 48 hours, with higher accuracy and zero subjective bias.",
    author: "Dr. Ananya Sharma",
    role: "HOD, Computer Science",
    institution: "National Institute of Technology"
  },
  {
    quote: "The semantic similarity detection caught complex structural plagiarism that our previous tools missed entirely. The predictive insights allow us to conduct remedial classes exactly when they are needed.",
    author: "Prof. Rajesh Kumar",
    role: "Dean of Academics",
    institution: "Tech University"
  },
  {
    quote: "As a faculty coordinator, the macro-analytics dashboard gives me unprecedented visibility into curriculum difficulty. It is the most powerful academic infrastructure investment we've made.",
    author: "Dr. Vikram Singh",
    role: "Faculty Coordinator",
    institution: "BMS College of Engineering"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Trusted by Academic Leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/60 flex flex-col justify-between">
              <p className="text-zinc-300 leading-relaxed mb-8 text-sm italic">
                "{test.quote}"
              </p>
              <div>
                <p className="text-base font-semibold text-zinc-100">{test.author}</p>
                <p className="text-sm text-amber-500">{test.role}</p>
                <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">{test.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
