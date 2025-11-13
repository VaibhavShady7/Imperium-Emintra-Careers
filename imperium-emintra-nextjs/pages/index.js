
import React from "react";
import { motion } from "framer-motion";

export default function Home() {
  const packages = [
    {
      title: "Package 1 — Standard Pack",
      price: "US $29 / GB £22",
      desc: "Perfect for students who just need a clean, professional resume.",
      bullets: [
        "1 Resume (ATS-Friendly, Fresh Graduate Focus)",
        "Formatting + Grammar Fix",
        "1 Revision",
        "Delivery in 24hours PDF + Word"
      ],
      popular: false
    },
    {
      title: "✅ PACKAGE 2 — PROFESSIONAL BOOST PACK",
      price: "US $59 / GB £49",
      desc: "Great for students who want both Resume + LinkedIn optimized.",
      bullets: [
        "1 Premium Resume",
        "LinkedIn Profile Optimization (Headline + About + Experience Rewrite)",
        "1 Revisions",
        "Recruiter Keyword Optimization",
        "Delivery in PDF + Word",
        "72-Hour Delivery"
      ],
      popular: false
    },
    {
      title: "PACKAGE 3 — PREMIUM ALL in one job ready Pack (Most Value – Best Seller)",
      price: "US $69 / GB £59",
      desc: "Designed so students say: “This is worth it.” They get everything plus the feeling that their job search is fully handled.",
      bullets: [
        "1 Top-Tier Resume (ATS-Maximized + Industry Positioning)",
        "Full LinkedIn Profile Makeover",
        "Cover Letter (Personalized)",
        "3 Revisions",
        "Job-Specific Keyword to impress experienced HR's and Managers",
        "48-Hour Priority Delivery",
        "Free One-Page Career Guidance Sheet (5 mistakes to avoid for freshers & professionals + 5 ways to fix them)"
      ],
      popular: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-indigo-700">Imperium Emintra Careers</h1>
        <a href="#packages" className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow">Get Started</a>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section id="hero" className="py-12 text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-extrabold">
            Accelerate Your Career Success
          </motion.h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Professional resume, LinkedIn, and career guidance to help students get hired.
          </p>
        </section>

        <section id="packages" className="py-12">
          <h3 className="text-3xl font-bold text-center mb-8">Our Packages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((p, idx) => (
              <motion.div key={idx} whileHover={{ y: -6 }} className={`bg-white rounded-xl p-6 shadow hover:shadow-lg relative ${p.popular ? 'ring-2 ring-indigo-600' : ''}`}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                    MOST POPULAR
                  </div>
                )}
                <h4 className="text-lg font-semibold text-indigo-700 mt-4">{p.title}</h4>
                <p className="text-2xl font-bold text-indigo-600 mt-2">{p.price}</p>
                <p className="text-sm text-gray-600 mt-2">{p.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  {p.bullets.map((b, i) => <li key={i}>• {b}</li>)}
                </ul>
                <div className="mt-4">
                  <button className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md">Get Started</button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full border border-gray-200 text-sm text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 font-semibold">Feature</th>
                  <th className="p-3 font-semibold text-center">Standard<br/>({"US $29 / GB £22"})</th>
                  <th className="p-3 font-semibold text-center">Professional Boost<br/>({"US $59 / GB £49"})</th>
                  <th className="p-3 font-semibold text-center">Premium All-in-One<br/>({"US $69 / GB £59"})</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3">ATS-Friendly Resume</td>
                  <td className="p-3 text-center">✅</td>
                  <td className="p-3 text-center">✅</td>
                  <td className="p-3 text-center">✅</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">LinkedIn Optimization</td>
                  <td className="p-3 text-center">❌</td>
                  <td className="p-3 text-center">✅</td>
                  <td className="p-3 text-center">✅</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">Cover Letter</td>
                  <td className="p-3 text-center">❌</td>
                  <td className="p-3 text-center">❌</td>
                  <td className="p-3 text-center">✅</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">Revisions</td>
                  <td className="p-3 text-center">1</td>
                  <td className="p-3 text-center">1</td>
                  <td className="p-3 text-center">3</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">Delivery Time</td>
                  <td className="p-3 text-center">24 hrs</td>
                  <td className="p-3 text-center">72 hrs</td>
                  <td className="p-3 text-center">48 hrs (Priority)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">Career Guidance Sheet</td>
                  <td className="p-3 text-center">❌</td>
                  <td className="p-3 text-center">❌</td>
                  <td className="p-3 text-center">✅ Free</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <footer className="py-8 text-center text-sm text-gray-500 border-t">
          © {new Date().getFullYear()} Imperium Emintra Careers — Empowering your journey to eminence.
        </footer>
      </main>
    </div>
  );
}
