"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
  target: number;
  label: string;
}

function Counter({ target, label }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();

          function update(now: number) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * target));
            if (progress < 1) requestAnimationFrame(update);
          }

          requestAnimationFrame(update);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl md:text-5xl font-extrabold text-primary">
        {count.toLocaleString()}+
      </span>
      <span className="block text-sm text-gray-500 mt-1">{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-light to-navy" />
      <div className="absolute -top-1/2 -right-1/5 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(233,69,96,0.15)_0%,transparent_70%)]" />
      <div className="absolute -bottom-1/3 -left-[10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(22,33,62,0.6)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center py-32">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-5">
          Find Your Perfect Drive
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Premium new and pre-owned vehicles at unbeatable prices. Your dream car
          is waiting.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <a
            href="#inventory"
            className="px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark hover:shadow-[0_4px_16px_rgba(233,69,96,0.4)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Browse Inventory
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-dark hover:-translate-y-0.5 transition-all duration-300"
          >
            Book a Test Drive
          </a>
        </div>

        <div className="flex justify-center gap-12 md:gap-20 flex-wrap">
          <Counter target={500} label="Vehicles in Stock" />
          <Counter target={15} label="Years in Business" />
          <Counter target={10000} label="Happy Customers" />
        </div>
      </div>
    </section>
  );
}
