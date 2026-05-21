export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          For Developer Interviews
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Practice Code Reviews<br />
          <span className="text-[#58a6ff]">with AI Feedback</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Get real code snippets with hidden bugs, performance issues, and style violations. Write your review, then receive instant AI-powered feedback to sharpen your skills before the interview.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-150"
        >
          Start Practicing — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card required to browse.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Bug Detection", "Performance Issues", "Style Violations", "AI Scoring", "Constructive Feedback", "Interview Scenarios"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Get a Snippet", desc: "Receive a realistic code snippet from common interview domains like React, Node.js, or Python." },
            { step: "02", title: "Write Your Review", desc: "Identify issues and write constructive comments just like you would in a real pull request." },
            { step: "03", title: "AI Evaluates", desc: "Our AI scores your review, highlights what you missed, and suggests how to phrase feedback better." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-mono text-sm font-bold mb-2">{step}</div>
              <h3 className="text-white font-semibold mb-1">{title}</h3>
              <p className="text-[#8b949e] text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited code review scenarios",
              "AI feedback on every submission",
              "Multiple languages & frameworks",
              "Interview difficulty levels",
              "Progress tracking dashboard",
              "New scenarios added weekly"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors duration-150"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What kinds of code issues will I practice reviewing?",
              a: "Scenarios cover bugs (null pointer errors, off-by-one), performance problems (N+1 queries, unnecessary re-renders), security issues, and style/readability violations across JavaScript, TypeScript, Python, and more."
            },
            {
              q: "How does the AI evaluate my review comments?",
              a: "The AI checks whether you identified the key issues, assesses the clarity and constructiveness of your feedback, and compares your comments to expert-level reviews — giving you a score and specific suggestions."
            },
            {
              q: "Is this useful even if I'm not actively interviewing?",
              a: "Absolutely. Strong code review skills make you a better collaborator and engineer day-to-day. Many users subscribe to stay sharp and improve their team communication."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} CodeReview Prep. All rights reserved.
      </footer>
    </main>
  );
}
