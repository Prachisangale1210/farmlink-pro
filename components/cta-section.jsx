"use client"

export default function CtaSection() {
  return (
    <section id="cta" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div
          className="
            relative overflow-hidden
            rounded-[32px]
            bg-gradient-to-r from-green-800 via-green-700 to-green-600
            px-6 py-16 md:px-16 md:py-20
            text-center text-white shadow-2xl
          "
        >
          {/* soft radial highlights – optional */}
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute -left-10 -top-10 h-64 w-64 rounded-full bg-green-500 blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-emerald-500 blur-3xl" />
          </div>

          {/* Leaf icon badge */}
          <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <span className="text-3xl">🍃</span>
          </div>

          {/* Heading */}
          <h2 className="relative text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            <span className="block">Ready to Transform Your</span>
            <span className="block">Farming Business?</span>
          </h2>

          {/* Sub text */}
          <p className="relative max-w-3xl mx-auto text-base md:text-lg text-green-50/90 mb-10">
            Join thousands of farmers and buyers who are already benefiting from
            transparent, assured contract farming with <span className="font-semibold">FarmLink</span>.
          </p>

          {/* Buttons */}
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className="
                w-full sm:w-auto
                rounded-full
                bg-yellow-400 px-8 py-3
                text-base md:text-lg font-semibold
                text-green-900
                shadow-lg shadow-yellow-500/40
                transition
                hover:brightness-110 hover:shadow-xl
              "
            >
              Get Started Free →
            </button>

            <button
              className="
                w-full sm:w-auto
                rounded-full
                border border-white/70
                bg-white/5
                px-8 py-3
                text-base md:text-lg font-semibold
                text-white
                backdrop-blur
                transition
                hover:bg-white/15 hover:border-white
              "
            >
              Schedule a Demo
            </button>
          </div>

          {/* Small note */}
          <p className="relative mt-6 text-sm text-green-50/80">
            No credit card required • Free trial for 30 days • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  )
}
