import { siteContent } from "@/content/siteContent";
import { HeroCodeBlocks } from "@/components/HeroCodeBlocks";
import { TryItGames } from "@/components/TryItGames";
import { FaqAccordion } from "@/components/FaqAccordion";

const accentBorder = {
  yellow: "border-t-[#F6C343]",
  teal: "border-t-[#14566B]",
  coral: "border-t-[#F26B5B]",
};

export default function Home() {
  const showPhoto = Boolean(siteContent.about.photoUrl) || siteContent.showPlaceholders;
  const showVideo = Boolean(siteContent.watchMeTeach.videoUrl) || siteContent.showPlaceholders;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#14566B]/10 bg-[#FAF8F5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="text-lg font-bold text-[#14566B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
          >
            {siteContent.nav.brand}
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#14566B] hover:text-[#F26B5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={siteContent.nav.ctaHref}
            className="rounded-full bg-[#F26B5B] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#D95344] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B] sm:text-sm"
          >
            {siteContent.nav.ctaLabel}
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. Hero */}
        <section className="mx-auto max-w-5xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-[#F6C343]/35 px-3.5 py-1 text-xs font-bold text-[#14566B] sm:text-sm">
                {siteContent.hero.role}
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#14566B] sm:text-5xl">
                {siteContent.hero.name}
              </h1>
              <p className="mt-3 text-xl font-bold text-[#F26B5B] sm:text-2xl">
                {siteContent.hero.tagline}
              </p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#475569]">
                {siteContent.hero.subtext}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={siteContent.hero.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#14566B] px-6 py-3.5 text-center text-base font-bold text-white shadow-md transition hover:bg-[#0E3F4F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
                >
                  {siteContent.hero.primaryCta.label}
                </a>
                <a
                  href={siteContent.hero.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#14566B] bg-white px-6 py-3.5 text-center text-base font-bold text-[#14566B] transition hover:bg-[#14566B]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14566B]"
                >
                  {siteContent.hero.secondaryCta.label}
                </a>
              </div>
            </div>

            <HeroCodeBlocks />
          </div>
        </section>

        {/* 2. About */}
        <section id="about" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className={`grid gap-8 ${showPhoto ? "md:grid-cols-[260px_1fr]" : ""}`}>
              {showPhoto && (
                <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#14566B]/25 bg-[#FAF8F5] p-6 text-center">
                  {siteContent.about.photoUrl ? (
                    <img
                      src={siteContent.about.photoUrl}
                      alt={siteContent.about.photoAlt}
                      className="h-56 w-56 rounded-2xl object-cover"
                    />
                  ) : (
                    <p className="text-xs font-semibold text-[#475569]">
                      {siteContent.about.photoPlaceholderLabel}
                    </p>
                  )}
                </div>
              )}

              <div>
                <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                  {siteContent.about.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#1E293B] sm:text-lg">
                  {siteContent.about.bio}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {siteContent.about.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#14566B]/15 bg-[#FAF8F5] p-4"
                    >
                      <h3 className="text-sm font-bold text-[#14566B]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Idea to Code */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                {siteContent.ideaToCode.heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                {siteContent.ideaToCode.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {siteContent.ideaToCode.steps.map((item) => (
                <div
                  key={item.step}
                  className={`rounded-3xl border-2 border-[#14566B]/15 border-t-8 bg-white p-5 shadow-sm ${
                    accentBorder[item.accent]
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-[#F26B5B]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#14566B]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Learning Paths */}
        <section id="learning-paths" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                {siteContent.learningPaths.heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                {siteContent.learningPaths.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siteContent.learningPaths.paths.map((path) => (
                <article
                  key={path.level}
                  className={`flex flex-col justify-between rounded-3xl border-2 border-[#14566B]/15 border-t-8 bg-[#FAF8F5] p-6 ${
                    accentBorder[path.accent]
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-[#14566B]">{path.level}</h3>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#14566B]">
                        {path.audience}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-bold text-[#F26B5B]">{path.focus}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{path.builds}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Try It */}
        <section id="try-it" className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                {siteContent.tryIt.heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                {siteContent.tryIt.subtitle}
              </p>
            </div>

            <div className="mt-8">
              <TryItGames />
            </div>
          </div>
        </section>

        {/* 6. Inside a Class */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                {siteContent.insideClass.heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                {siteContent.insideClass.subtitle}
              </p>
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {siteContent.insideClass.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-[#14566B]/15 bg-[#FAF8F5] p-4"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#14566B] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#14566B]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Watch Me Teach (hidden when videoUrl is empty and showPlaceholders is false) */}
        {showVideo && (
          <section className="py-14 sm:py-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
                {siteContent.watchMeTeach.heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                {siteContent.watchMeTeach.subtitle}
              </p>

              <div className="mt-6 overflow-hidden rounded-3xl border-2 border-dashed border-[#14566B]/25 bg-white p-6 text-center">
                {siteContent.watchMeTeach.videoUrl ? (
                  <div className="aspect-video w-full">
                    <iframe
                      src={siteContent.watchMeTeach.videoUrl}
                      title={siteContent.watchMeTeach.heading}
                      className="h-full w-full rounded-2xl"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <p className="py-12 text-sm font-semibold text-[#475569]">
                    {siteContent.watchMeTeach.placeholderLabel}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 8. FAQ for Parents */}
        <section id="faq" className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-[#14566B] sm:text-4xl">
              {siteContent.faq.heading}
            </h2>
            <p className="mt-2 text-base text-[#475569]">{siteContent.faq.subtitle}</p>

            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 9. Contact */}
        <section id="contact" className="bg-[#14566B] py-14 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-bold sm:text-4xl">{siteContent.contact.heading}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/90">
              {siteContent.contact.subtitle}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={siteContent.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-[#F6C343] px-7 py-3.5 text-base font-bold text-[#14566B] shadow-md transition hover:bg-[#E0AD2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                {siteContent.contact.whatsappLabel}
              </a>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="w-full rounded-full border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-bold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                {siteContent.contact.email}
              </a>
              <a
                href={siteContent.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-bold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                LinkedIn
              </a>
            </div>

            <p className="mt-6 text-sm font-semibold text-[#F6C343]">
              {siteContent.contact.scheduleNote}
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E3F4F] py-5 text-center text-xs text-white/80">
        <p>{siteContent.hero.name} • {siteContent.hero.role}</p>
      </footer>
    </div>
  );
}
