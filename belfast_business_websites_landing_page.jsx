import React from "react";

export default function BelfastBusinessWebsites() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f5f7] text-neutral-950">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-200/50 blur-3xl" />
        <div className="absolute right-[-120px] top-[360px] h-[420px] w-[420px] rounded-full bg-purple-200/40 blur-3xl" />
        <div className="absolute bottom-[120px] left-[-120px] h-[360px] w-[360px] rounded-full bg-cyan-200/40 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/50 bg-white/45 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <a href="#" className="text-sm font-semibold tracking-tight">
            Belfast Web Studio
          </a>
          <nav className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
            <a href="#services" className="transition hover:text-black">Services</a>
            <a href="#packages" className="transition hover:text-black">Pricing</a>
            <a href="#process" className="transition hover:text-black">Process</a>
            <a href="#contact" className="rounded-full border border-white/70 bg-white/60 px-5 py-2.5 font-medium text-neutral-950 shadow-sm backdrop-blur-xl transition hover:bg-white">
              Free review
            </a>
          </nav>
        </div>
      </header>

      <section className="px-6 py-24 text-center md:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-7 inline-flex rounded-full border border-white/70 bg-white/55 px-4 py-2 text-sm text-neutral-600 shadow-sm backdrop-blur-xl">
            Professional websites for Belfast small businesses
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-[-0.045em] md:text-7xl lg:text-8xl">
            A sharper first impression for your business.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-neutral-600 md:text-xl">
            We design clean, fast, mobile-friendly websites that help local businesses look more credible, get found online, and turn visitors into enquiries.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#contact" className="rounded-full bg-neutral-950 px-8 py-4 font-semibold text-white shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-neutral-800">
              Get a free website review
            </a>
            <a href="#packages" className="rounded-full border border-white/80 bg-white/55 px-8 py-4 font-semibold text-neutral-950 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white">
              View packages
            </a>
          </div>

          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 text-sm text-neutral-600 sm:grid-cols-3">
            <TrustPoint text="Fast turnaround" />
            <TrustPoint text="Mobile-first" />
            <TrustPoint text="No contracts" />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-white/70 bg-white/45 p-4 shadow-2xl shadow-neutral-900/10 backdrop-blur-2xl">
          <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/65 shadow-inner">
            <div className="flex items-center justify-between border-b border-neutral-200/70 px-6 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-300" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-green-300" />
              </div>
              <span className="text-xs text-neutral-400">preview.yourbusiness.co.uk</span>
            </div>

            <div className="grid gap-8 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-12">
              <div className="rounded-[1.75rem] bg-neutral-950 p-8 text-white shadow-2xl shadow-black/10">
                <p className="text-sm font-medium text-neutral-400">LOCAL BUSINESS WEBSITE</p>
                <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
                  Your service, clearly presented.
                </h2>
                <p className="mt-5 max-w-lg leading-7 text-neutral-300">
                  A polished homepage that explains who you are, what you offer, and how customers can contact you.
                </p>
                <button className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-neutral-950">Book now</button>
              </div>

              <div className="grid gap-4">
                <MiniCard title="Services" text="Show what you offer clearly." />
                <MiniCard title="Reviews" text="Build trust with new customers." />
                <MiniCard title="Contact" text="Calls, messages, maps and forms." />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/35 px-6 py-8 backdrop-blur-xl md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 text-center text-sm text-neutral-600 md:grid-cols-3">
          <p>Built for cafés, trades, salons, gyms, tutors and local services</p>
          <p>No jargon, no bloated retainers, no overcomplicated process</p>
          <p>Free demo available before you commit</p>
        </div>
      </section>

      <section id="services" className="px-6 py-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Services</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
              Everything a small business site actually needs.
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              A professional first impression, clear information, easy contact options, and a site that works properly on phones.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Feature number="01" title="Modern website design" text="Clean layouts that make your business look credible from the first click." />
            <Feature number="02" title="Mobile-first build" text="Most customers browse on phones, so every page is designed for smaller screens first." />
            <Feature number="03" title="Local SEO basics" text="Search-friendly structure, titles, descriptions and content so people understand what you offer." />
            <Feature number="04" title="Contact forms and maps" text="Make it simple for customers to call, message, email, or find your location." />
            <Feature number="05" title="Content support" text="We help turn rough notes into clear copy that explains your services properly." />
            <Feature number="06" title="Ongoing updates" text="Opening hours, prices, photos, services and small changes can be handled without hassle." />
          </div>
        </div>
      </section>

      <section id="packages" className="px-6 py-24 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-white/70 bg-white/45 p-8 shadow-2xl shadow-neutral-900/10 backdrop-blur-2xl md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Pricing</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
              Clear packages. No awkward guessing.
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              Start small, then upgrade only when it makes sense. Simple pricing for local businesses that need a proper website without agency-level costs.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <PriceCard
              name="Starter"
              price="£199"
              description="For businesses that need a simple online presence."
              items={["1-page website", "Mobile-friendly layout", "Contact section", "Google Maps embed", "Basic SEO setup"]}
            />
            <PriceCard
              featured
              name="Business"
              price="£349"
              description="Best for businesses that need a fuller website."
              items={["Up to 5 pages", "Services page", "Photo gallery", "Contact form", "Basic SEO setup", "Launch support"]}
            />
            <PriceCard
              name="Care Plan"
              price="£19/mo"
              description="For keeping the site updated after launch."
              items={["Small monthly updates", "Backups", "Security checks", "Minor content edits", "Priority support"]}
            />
          </div>
        </div>
      </section>

      <section id="process" className="px-6 py-24 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Process</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
              Simple from first message to launch.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Step title="1. Free review" text="Send us your current website, Facebook page, Instagram, or just your business name." />
            <Step title="2. Demo design" text="We show you what a cleaner, more professional version of your online presence could look like." />
            <Step title="3. Build and launch" text="Once you are happy, we build the final version and help get it live." />
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-white/70 bg-neutral-950 p-8 text-white shadow-2xl shadow-neutral-900/20 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
                See what your website could look like before you pay.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">
                We can create a quick demo first, so you can judge the quality before committing.
              </p>
            </div>
            <a href="#contact" className="rounded-full border border-white/20 bg-white px-8 py-4 text-center font-semibold text-neutral-950 shadow-xl shadow-white/10 transition hover:-translate-y-0.5 hover:bg-neutral-200">
              Request a free demo
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-[2.5rem] border border-white/70 bg-white/45 p-8 shadow-2xl shadow-neutral-900/10 backdrop-blur-2xl md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Contact</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">
              Ready to improve your online presence?
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              Tell us your business name, what you do, and whether you already have a website or social page. We’ll take a look and suggest the best next step.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/80 bg-white/65 p-6 shadow-sm backdrop-blur-xl md:p-8">
            <h3 className="text-2xl font-semibold">Get a free website review</h3>
            <p className="mt-3 leading-7 text-neutral-600">
              No pressure and no payment required. We’ll show you what could be improved and whether a new site is worth it.
            </p>
            <div className="mt-7 grid gap-4 text-neutral-700">
              <ContactLine label="Email" value="your@email.com" />
              <ContactLine label="Phone" value="07xxx xxx xxx" />
              <ContactLine label="Location" value="Belfast, Northern Ireland" />
            </div>
            <a href="mailto:your@email.com" className="mt-7 block w-full rounded-full bg-neutral-950 px-6 py-4 text-center font-semibold text-white shadow-xl shadow-black/10 transition hover:-translate-y-0.5 hover:bg-neutral-800">
              Email us for a free review
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function TrustPoint({ text }) {
  return (
    <div className="rounded-full border border-white/70 bg-white/45 px-4 py-2 shadow-sm backdrop-blur-xl">
      {text}
    </div>
  );
}

function MiniCard({ title, text }) {
  return (
    <div className="rounded-[1.5rem] border border-white/70 bg-white/55 p-6 shadow-sm backdrop-blur-xl">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
    </div>
  );
}

function Feature({ number, title, text }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/45 p-6 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/70 hover:shadow-xl">
      <p className="text-sm font-semibold text-neutral-400">{number}</p>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-3 leading-7 text-neutral-600">{text}</p>
    </div>
  );
}

function PriceCard({ name, price, description, items, featured }) {
  return (
    <div className={`relative rounded-[2rem] border p-6 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl ${featured ? "border-neutral-950 bg-neutral-950 text-white" : "border-white/80 bg-white/60 text-neutral-950"}`}>
      {featured && <p className="mb-5 inline-flex rounded-full bg-white px-3 py-1 text-sm font-medium text-neutral-950">Most popular</p>}
      <h3 className="text-2xl font-semibold">{name}</h3>
      <p className={`mt-3 text-sm leading-6 ${featured ? "text-neutral-300" : "text-neutral-600"}`}>{description}</p>
      <p className="mt-6 text-5xl font-semibold tracking-tight">{price}</p>
      <ul className={`mt-7 space-y-3 ${featured ? "text-neutral-200" : "text-neutral-700"}`}>
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span>✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Step({ title, text }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/45 p-6 shadow-sm backdrop-blur-xl">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 leading-7 text-neutral-600">{text}</p>
    </div>
  );
}

function ContactLine({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/80 bg-white/65 p-4 shadow-sm backdrop-blur-xl">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-1 font-medium text-neutral-950">{value}</p>
    </div>
  );
}
