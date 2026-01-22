export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0a1929] text-white py-24 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-[#0a1929] to-purple-900/50" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#3b82f6_0%,_transparent_60%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* HERO HEADER */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight mb-6">
              Welcome to{" "}
              <span className="text-blue-400">
                SquareSoftwareSolutions
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-blue-300 mb-6">
              Expert IT solutions with Finance, Audit and AI.
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Your Purple Squirrel Partner for complex ERP, Audit readiness,
              Program Management and AI-driven solutions — tailored to your
              business needs.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Visual / Tech Card */}
          {/* <div className="relative">
            <div className="h-[420px] rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-blue-400/30 flex items-center justify-center">
              <div className="text-center">
                <div className="w-44 h-44 mx-auto mb-6 rounded-full bg-blue-500/30 flex items-center justify-center border-4 border-blue-400/50">
                  <span className="text-6xl">🔐</span>
                </div>
                <p className="text-xl font-semibold">
                  Secure • Intelligent • Scalable
                </p>
              </div>
            </div>
          </div> */}
        </div>

        {/* WHO WE ARE & WHY US */}
        <div className="mt-24 grid md:grid-cols-2 gap-12">
          {/* Who we are */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-blue-400/20">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">
              Who we are
            </h3>
            <p className="text-gray-300 leading-relaxed">
              We are a unique firm delivering cost-effective ERP implementation
              solutions along with Internal Controls, Audit readiness checks for
              Federal and State projects, Program Management and AI — tailored
              specifically to your business needs.
            </p>
            <p className="mt-4 text-gray-300">
              We do the hard work, so you can focus on what matters most.
            </p>
          </div>

          {/* Why choose us */}
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-purple-400/20">
            <h3 className="text-2xl font-bold mb-4 text-purple-300">
              Why choose us over big firms
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>• Direct access to industry leaders</li>
              <li>• High-quality service at competitive rates</li>
              <li>• Tailor-made delivery solutions for your projects</li>
            </ul>
          </div>
        </div>

        {/* ADAPTABILITY */}
        <div className="mt-24 text-center">
          <h3 className="text-3xl font-bold mb-4 text-blue-400">
            Adaptability
          </h3>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Our structural advantages allow us to stay responsive and adaptive
            to your evolving needs.
          </p>
        </div>
      </div>
    </section>
  );
}
