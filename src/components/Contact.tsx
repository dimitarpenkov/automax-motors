"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-dark via-dark-light to-navy text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-2 tracking-tight">
          Get in Touch
        </h2>
        <p className="text-center text-gray-300 text-lg mb-12">
          Ready to find your perfect vehicle? Reach out today.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <FadeIn>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <span className="text-3xl">&#128205;</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Visit Our Showroom</h3>
                  <p className="text-gray-300">1234 Motor Avenue<br />Dallas, TX 75201</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl">&#128222;</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Call Us</h3>
                  <p className="text-gray-300">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl">&#9993;</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email Us</h3>
                  <p className="text-gray-300">sales@automaxmotors.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl">&#128338;</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">Business Hours</h3>
                  <p className="text-gray-300">
                    Mon – Fri: 9:00 AM – 8:00 PM<br />
                    Sat: 9:00 AM – 6:00 PM<br />
                    Sun: 11:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn>
            {submitted ? (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-10 text-center flex flex-col items-center justify-center h-full">
                <span className="text-5xl mb-4">&#10003;</span>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-300">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors"
                />
                <select
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-gray-400 focus:outline-none focus:border-primary transition-colors"
                  defaultValue=""
                >
                  <option value="" disabled>I&apos;m interested in...</option>
                  <option value="buying">Buying a Vehicle</option>
                  <option value="test-drive">Scheduling a Test Drive</option>
                  <option value="financing">Financing Options</option>
                  <option value="trade-in">Trade-In Appraisal</option>
                  <option value="service">Service &amp; Repair</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-primary text-white font-semibold text-lg hover:bg-primary-dark hover:shadow-[0_4px_16px_rgba(233,69,96,0.4)] transition-all duration-300 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
