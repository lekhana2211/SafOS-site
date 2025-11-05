import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* 🌍 Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 shadow-md">
        <h1 className="text-2xl font-bold text-green-400">SAFOS.ai</h1>
        <div className="space-x-6">
          <a href="#about" className="hover:text-green-400 transition">About</a>
          <a href="#features" className="hover:text-green-400 transition">Features</a>
          <a href="#contact" className="hover:text-green-400 transition">Contact</a>
        </div>
      </nav>

      {/* 🚀 Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-green-500/20 to-blue-500/10">
        <h2 className="text-5xl font-bold mb-4 text-green-400">
          The AI Brain for Sustainable Aviation Fuel (SAF)
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Empowering airlines and SAF suppliers with real-time decision intelligence — 
          determining when, where, and how much SAF to uplift for compliance and cost efficiency 
          across global mandates.
        </p>
        <button className="mt-8 px-8 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold shadow-md">
          Explore the Platform
        </button>
      </section>

      {/* ⚡ Features Section */}
      <section id="features" className="py-16 px-8 bg-gray-900">
        <h3 className="text-3xl font-bold text-center mb-12 text-green-400">
          Why SAFOS.ai?
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-800 rounded-xl shadow-md hover:shadow-green-400/20 transition">
            <h4 className="text-xl font-semibold mb-2">AI Decision Engine</h4>
            <p className="text-gray-400">
              Predict optimal SAF uplift volumes and timing dynamically to meet compliance
              and cost targets across diverse regions.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded-xl shadow-md hover:shadow-green-400/20 transition">
            <h4 className="text-xl font-semibold mb-2">Unified Data Layer</h4>
            <p className="text-gray-400">
              Integrate and normalize SAF-related airline data into one intelligent dashboard 
              — from procurement to deployment.
            </p>
          </div>

          <div className="p-6 bg-gray-800 rounded-xl shadow-md hover:shadow-green-400/20 transition">
            <h4 className="text-xl font-semibold mb-2">Supplier Optimization</h4>
            <p className="text-gray-400">
              Enable SAF suppliers to optimize delivery schedules and allocations across airports 
              with AI-driven insights.
            </p>
          </div>
        </div>
      </section>

      {/* 💬 About Section */}
      <section id="about" className="py-16 px-8 bg-gray-950 text-center">
        <h3 className="text-3xl font-bold text-green-400 mb-6">About SAFOS.ai</h3>
        <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
          SAFOS.ai is the decision intelligence operating system for the SAF ecosystem. 
          It unifies fragmented SAF data across airlines and suppliers to power 
          sustainability compliance, cost reduction, and decarbonization planning — all through AI.
        </p>
      </section>

      {/* 📞 Footer */}
      <footer id="contact" className="bg-gray-900 text-center py-8 text-gray-500 text-sm">
        © 2025 SAFOS.ai — Aviation Sustainability OS | Built with 💚 for a greener sky
      </footer>
    </div>
  );
}

export default App;

