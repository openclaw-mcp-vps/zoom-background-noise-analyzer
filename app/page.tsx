export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Real-Time Audio Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Distracting Audio in{" "}
          <span className="text-[#58a6ff]">Zoom Calls</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Zoom Background Noise Analyzer monitors your call audio in real time,
          alerting participants the moment typing, barking, or construction noise
          threatens to derail your meeting.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started – $9/mo
        </a>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#8b949e]">
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-[#58a6ff] font-semibold mb-1">Live Detection</span>
            Identifies noise types as they happen
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-[#58a6ff] font-semibold mb-1">Instant Alerts</span>
            Browser notifications &amp; in-call overlays
          </li>
          <li className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
            <span className="block text-[#58a6ff] font-semibold mb-1">Zoom SDK</span>
            Deep integration with Zoom's audio stream
          </li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$9</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited Zoom sessions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Real-time noise classification</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Browser &amp; overlay alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Meeting noise history reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Priority support</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">How does the noise detection work?</p>
            <p className="text-sm text-[#8b949e]">We use the Web Audio API to capture your Zoom call's audio stream and run it through a real-time classifier that identifies common disruptive sounds like keyboard typing, dogs barking, and construction noise, then triggers an alert instantly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">Does it record or store my audio?</p>
            <p className="text-sm text-[#8b949e]">No. All audio processing happens locally in your browser. We never transmit or store raw audio data — only anonymized noise-level metrics are sent to generate your meeting reports.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">Which Zoom plan do I need?</p>
            <p className="text-sm text-[#8b949e]">The analyzer works with any Zoom account (Free, Pro, or Business) via Zoom's Web SDK. No special Zoom plan is required — just install our browser extension and join your call as usual.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Zoom Background Noise Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
