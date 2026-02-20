import FadeIn from "./FadeIn";

const highlights = [
  "Certified and inspected vehicles",
  "Transparent pricing with no hidden fees",
  "Extended warranty options available",
  "Award-winning customer service",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-dark-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="bg-gradient-to-br from-dark-light to-navy rounded-xl h-96 flex flex-col items-center justify-center text-gray-300">
              <span className="text-7xl mb-4">&#127970;</span>
              <p className="text-sm">AutoMax Motors Showroom</p>
            </div>
          </FadeIn>

          <FadeIn>
            <div>
              <h2 className="text-4xl font-extrabold mb-6 tracking-tight text-white">
                About AutoMax Motors
              </h2>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                For over 15 years, AutoMax Motors has been the trusted name in
                automobile sales in the region. Founded on the principles of
                integrity, transparency, and customer satisfaction, we&apos;ve grown
                from a small lot to a full-service automobile house.
              </p>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Our team of dedicated professionals is passionate about helping
                you find the perfect vehicle that fits your lifestyle and budget.
              </p>

              <ul className="space-y-3 mb-8">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-gray-300 font-medium"
                  >
                    <span className="text-primary font-bold text-lg mt-0.5">
                      &#10003;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-block px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark hover:shadow-[0_4px_16px_rgba(233,69,96,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
