import FadeIn from "./FadeIn";

const services = [
  {
    icon: "\uD83D\uDD0D",
    title: "Vehicle Sales",
    desc: "Browse our extensive inventory of new and certified pre-owned vehicles from top manufacturers.",
  },
  {
    icon: "\uD83D\uDCB0",
    title: "Auto Financing",
    desc: "Flexible financing options with competitive rates. Get pre-approved in minutes with our easy application.",
  },
  {
    icon: "\uD83D\uDD27",
    title: "Service & Repair",
    desc: "Factory-trained technicians using genuine parts. Scheduled maintenance to major repairs.",
  },
  {
    icon: "\uD83D\uDD04",
    title: "Trade-In",
    desc: "Get fair market value for your current vehicle. Instant appraisals and hassle-free trade-in process.",
  },
  {
    icon: "\uD83D\uDCCB",
    title: "Insurance",
    desc: "Comprehensive vehicle insurance plans tailored to your needs with coverage you can count on.",
  },
  {
    icon: "\uD83D\uDE9A",
    title: "Test Drives",
    desc: "Schedule a test drive at your convenience. Experience any vehicle from our lot before you decide.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-2 tracking-tight text-white">
          Our Services
        </h2>
        <p className="text-center text-gray-300 text-lg mb-12">
          Everything you need, all under one roof
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <FadeIn key={s.title}>
              <div className="bg-dark-light p-8 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 h-full border border-white/5">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{s.title}</h3>
                <p className="text-gray-300 text-[0.95rem] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
