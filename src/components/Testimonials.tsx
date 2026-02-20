import FadeIn from "./FadeIn";

const reviews = [
  {
    text: "Incredible experience from start to finish. The team at AutoMax helped me find exactly what I was looking for within my budget. Highly recommend!",
    name: "James Davidson",
    detail: "Purchased 2025 Toyota Camry",
    initials: "JD",
  },
  {
    text: "Best dealership in town! No pressure sales, fair pricing, and the financing team got me an amazing rate. My family loves our new SUV.",
    name: "Sarah Reynolds",
    detail: "Purchased 2026 Honda CR-V",
    initials: "SR",
  },
  {
    text: "I've bought three cars from AutoMax over the years. Their service department is top-notch and the sales team always treats me like family.",
    name: "Michael Patel",
    detail: "Loyal Customer since 2018",
    initials: "MP",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-2 tracking-tight text-white">
          What Our Customers Say
        </h2>
        <p className="text-center text-gray-300 text-lg mb-12">
          Real stories from real customers
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <FadeIn key={r.name}>
              <div className="bg-dark-light p-8 rounded-xl shadow-lg h-full flex flex-col border border-white/5">
                <div className="text-amber-400 text-xl tracking-widest mb-4">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="text-gray-300 italic leading-relaxed mb-6 flex-1">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {r.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{r.name}</div>
                    <div className="text-xs text-gray-500">{r.detail}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
