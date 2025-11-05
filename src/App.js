import React, { useState } from "react";

function App() {
  const [airlineDecision, setAirlineDecision] = useState("");
  const [supplierDecision, setSupplierDecision] = useState("");

  const generateDecisions = () => {
    setAirlineDecision(
      "5000 litres of SAF is available at Airport A by Supplier X to escape penalties and comply to the mandates and also fulfilling the 2% annual SAF usage. Approve?"
    );
    setSupplierDecision(
      "This airline is in need of 3200 litres at Airport B to reduce the risk of uncertainty in future compliance. Approve?"
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-800 shadow-md">
        <h1 className="text-2xl font-bold text-blue-400">SafOS.ai</h1>
        <ul className="flex space-x-6 text-gray-300">
          <li className="hover:text-blue-400 cursor-pointer">About</li>
          <li className="hover:text-blue-400 cursor-pointer">Features</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-b from-gray-900 to-gray-800">
        <h2 className="text-5xl font-extrabold text-blue-400 mb-4">
          The AI Brain for Sustainable Aviation Fuel
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          SafOS.ai unifies data across airlines and SAF suppliers to provide
          AI-powered decision intelligence — determining when, where, and how
          much SAF to uplift for compliance and cost optimization.
        </p>
        <button
          onClick={() =>
            window.scrollTo({ top: 800, behavior: "smooth" })
          }
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl text-lg font-semibold shadow-lg transition"
        >
          See AI in Action
        </button>
      </section>

      {/* Why SafOS Section */}
      <section className="py-16 px-8 bg-gray-800 text-center">
        <h3 className="text-3xl font-bold text-blue-400 mb-8">
          Why SafOS.ai?
        </h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-700 p-6 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">Compliance Simplified</h4>
            <p className="text-gray-300">
              Stay ahead of regional mandates and avoid penalties with dynamic
              SAF allocation and monitoring.
            </p>
          </div>
          <div className="bg-gray-700 p-6 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">
              Cost Optimization
            </h4>
            <p className="text-gray-300">
              Optimize when and where to uplift SAF for the best cost-benefit
              ratio using predictive intelligence.
            </p>
          </div>
          <div className="bg-gray-700 p-6 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">
              Unified SAF Ecosystem
            </h4>
            <p className="text-gray-300">
              Connect airlines, suppliers, and regulators through one
              intelligent decision layer.
            </p>
          </div>
        </div>
      </section>

      {/* AI Decision Simulation Section */}
      <section
        id="demo"
        className="py-20 px-8 bg-gray-900 text-center border-t border-gray-700"
      >
        <h3 className="text-3xl font-bold text-blue-400 mb-6">
          ✈️ AI Decision Intelligence Demo
        </h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          SafOS.ai analyzes both airline and supplier data to suggest optimal
          SAF movements across airports for compliance, cost, and carbon
          efficiency.
        </p>

        <button
          onClick={generateDecisions}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl text-lg font-semibold shadow-lg transition"
        >
          Generate AI Decision
        </button>

        {(airlineDecision || supplierDecision) && (
          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Airline Decision Panel */}
            <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3 text-blue-400">
                Airline Decision
              </h4>
              <p className="text-gray-200 mb-6">{airlineDecision}</p>
              <div className="flex justify-center gap-4">
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md font-medium">
                  Approve
                </button>
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium">
                  Reject
                </button>
              </div>
            </div>

            {/* Supplier Decision Panel */}
            <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3 text-green-400">
                Supplier Decision
              </h4>
              <p className="text-gray-200 mb-6">{supplierDecision}</p>
              <div className="flex justify-center gap-4">
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md font-medium">
                  Approve
                </button>
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium">
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-800 text-gray-400 text-sm text-center">
        © {new Date().getFullYear()} SafOS.ai — Intelligent SAF Optimization
      </footer>
    </div>
  );
}

export default App;
