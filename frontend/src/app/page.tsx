"use client";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <nav className="p-6 flex justify-between items-center border-b border-gray-100">
        <span className="text-2xl font-black tracking-tighter italic">VIBE.SaaS</span>
        <div className="space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-black">Features</a>
          <a href="#" className="hover:text-black">Pricing</a>
          <button className="bg-black text-white px-6 py-2 rounded-full font-bold">Get Started</button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-7xl font-extrabold mb-8 tracking-tight">
          Ship your SaaS <br /> 
          <span className="text-gray-400">in record time.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          The ultimate MERN stack boilerplate with Next.js 15, Fastify, and MongoDB.
          Optimized for performance and extreme developer vibes.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-black text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl shadow-gray-400">
            Start Building Free
          </button>
          <button className="border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-colors">
            View Components
          </button>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          <Feature title="Fastify Backend" desc="The fastest Node.js framework for high-performance APIs." />
          <Feature title="Next.js 15" desc="Modern App Router, Server Components, and sleek UI." />
          <Feature title="Auth Ready" desc="Pre-configured JWT authentication and secure routes." />
        </div>
      </main>
    </div>
  );
}

function Feature({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="group">
      <div className="h-1 bg-gray-100 mb-6 group-hover:bg-black transition-colors" />
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
}
