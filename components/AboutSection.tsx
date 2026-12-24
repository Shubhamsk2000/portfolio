


const AboutSection = () => {
  return (
     <section id="about" className="py-24 sm:py-32 bg-white text-zinc-900">
        <div className="w-full px-6 sm:px-12 md:px-20 lg:px-24 max-w-[96rem] mx-auto">
          
          {/* Header */}
          <div className="max-w-2xl">
            <div data-motion="rise" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200/80 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                About Me
              </span>
            </div>
            <h2 data-motion="title" className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 font-cinzel-decorative leading-tight">
              Driven by Curiosity, Shaped by Craft. 
            </h2>
          </div>

          {/* Bio & Philosophy */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-zinc-600 leading-relaxed font-light">
              <p data-motion="read">
                Hello! I&apos;m <span className="font-semibold text-zinc-900">Shubham</span>, a software engineer with a deep passion for building thoughtful, resilient, and beautifully designed digital experiences.
              </p>
              <p data-motion="read">
                Currently pursuing my engineering degree at <span className="font-semibold text-zinc-900">PICT Pune</span>, I specialize in building full-stack platforms with React, Next.js, and Node.js, low-level systems programming in C++, and cloud architectures on AWS. Whether designing asynchronous data pipelines or perfecting microscopic UI transitions, I take pride in sweating the details.
              </p>
              
              {/* Focus highlights */}
              <div data-motion="group" className="pt-4 flex flex-wrap gap-2.5">
                <span className="px-3.5 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700">
                  Full-Stack Architecture
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700">
                  UI/UX Craftsmanship
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700">
                  Web Performance
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700">
                  Creative Engineering
                </span>
              </div>
            </div>

            <div data-motion="rise" className="lg:col-span-5 bg-zinc-50/80 rounded-2xl border border-zinc-200/70 p-6 sm:p-8 backdrop-blur-sm shadow-xs">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
                What Guides Me
              </h3>
              <ul className="space-y-4 text-sm text-zinc-700">
                <li className="flex items-start gap-3">
                  <span className="text-zinc-900 font-bold mt-0.5">✦</span>
                  <span><strong className="text-zinc-900">Clean code first:</strong> Maintainability, readability, and reliability over shortcuts.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-900 font-bold mt-0.5">✦</span>
                  <span><strong className="text-zinc-900">Intentional aesthetics:</strong> Design should feel effortless, harmonious, and functional.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-900 font-bold mt-0.5">✦</span>
                  <span><strong className="text-zinc-900">Continuous evolution:</strong> Learning from literature, art, and emerging technologies every day.</span>
                </li>
              </ul>
            </div>
          </div>



        </div>
      </section>
  )
}

export default AboutSection