"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

const vehicles = [
  {
    name: "2026 Honda Accord",
    category: "sedan",
    specs: "2.0L Turbo \u2022 Automatic \u2022 30 MPG",
    price: "$32,490",
    badge: "New",
    gradient: "from-[#1a1a2e] to-[#16213e]",
    icon: "\uD83D\uDE97",
  },
  {
    name: "2026 Toyota RAV4",
    category: "suv",
    specs: "2.5L Hybrid \u2022 AWD \u2022 40 MPG",
    price: "$38,750",
    badge: "Popular",
    gradient: "from-[#0f3460] to-[#533483]",
    icon: "\uD83D\uDE99",
  },
  {
    name: "2025 BMW 5 Series",
    category: "luxury",
    specs: "3.0L Inline-6 \u2022 xDrive \u2022 28 MPG",
    price: "$57,200",
    badge: "Premium",
    gradient: "from-[#2d132c] to-[#801336]",
    icon: "\uD83D\uDE98",
  },
  {
    name: "2026 Ford F-150",
    category: "truck",
    specs: "3.5L EcoBoost \u2022 4WD \u2022 24 MPG",
    price: "$45,995",
    badge: "Best Seller",
    gradient: "from-[#1b1a17] to-[#3d3c3a]",
    icon: "\uD83D\uDE9B",
  },
  {
    name: "2025 Tesla Model 3",
    category: "sedan",
    specs: "Electric \u2022 AWD \u2022 358 mi Range",
    price: "$41,990",
    badge: "Low Miles",
    gradient: "from-[#1a1a2e] to-[#e94560]",
    icon: "\uD83D\uDE97",
  },
  {
    name: "2025 Mercedes GLE",
    category: "suv",
    specs: "2.0L Turbo \u2022 4MATIC \u2022 26 MPG",
    price: "$62,500",
    badge: "Certified",
    gradient: "from-[#145374] to-[#00b7c2]",
    icon: "\uD83D\uDE99",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Sedans", value: "sedan" },
  { label: "SUVs", value: "suv" },
  { label: "Trucks", value: "truck" },
  { label: "Luxury", value: "luxury" },
];

export default function Inventory() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === active);

  return (
    <section id="inventory" className="py-24 px-6 bg-dark-light">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-2 tracking-tight text-white">
          Featured Vehicles
        </h2>
        <p className="text-center text-gray-300 text-lg mb-10">
          Handpicked selections from our premium collection
        </p>

        {/* Filter bar */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`px-6 py-2 rounded-full font-semibold text-sm border-2 transition-all duration-300 cursor-pointer ${
                active === f.value
                  ? "bg-primary text-white border-primary"
                  : "bg-white/10 text-gray-300 border-white/10 hover:bg-primary hover:text-white hover:border-primary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Car grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((car) => (
            <FadeIn key={car.name}>
              <div className="bg-navy rounded-xl overflow-hidden shadow-lg hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 border border-white/5">
                <div
                  className={`h-48 flex items-center justify-center relative bg-gradient-to-br ${car.gradient}`}
                >
                  <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    {car.badge}
                  </span>
                  <span className="text-6xl drop-shadow-lg">{car.icon}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-1 text-white">{car.name}</h3>
                  <p className="text-gray-300 text-sm mb-4">{car.specs}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-primary">
                      {car.price}
                    </span>
                    <a
                      href="#contact"
                      className="px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
                    >
                      Inquire
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-block px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark hover:shadow-[0_4px_16px_rgba(233,69,96,0.4)] hover:-translate-y-0.5 transition-all duration-300"
          >
            View All Inventory
          </a>
        </div>
      </div>
    </section>
  );
}
