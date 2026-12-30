const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const features = [
  {
    title: "Fast by default",
    body: "Pages are rendered ahead of time, so visitors see content right away.",
  },
  {
    title: "Easy to customize",
    body: "Edit a few arrays and class names to make the page your own.",
  },
  {
    title: "Works on any screen",
    body: "A responsive layout that adapts from phones to wide monitors.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    perks: ["1 project", "Community support", "Basic analytics"],
    featured: false,
  },
  {
    name: "Pro",
    price: "$19",
    perks: ["Unlimited projects", "Priority support", "Advanced analytics"],
    featured: true,
  },
  {
    name: "Team",
    price: "$49",
    perks: ["Everything in Pro", "Shared workspaces", "Role permissions"],
    featured: false,
  },
];

const faqs = [
  {
    q: "Is this a real product?",
    a: "No. All names, prices and text on this page are placeholders.",
  },
  {
    q: "Where do I edit the content?",
    a: "Everything lives in src/app/page.tsx.",
  },
  {
    q: "Does it support dark mode?",
    a: "Yes. It follows your system setting.",
  },
];

const primaryButton =
  "rounded-full bg-indigo-600 px-6 py-3 text-center font-medium text-white transition-colors hover:bg-indigo-500";
const card =
  "rounded-2xl border border-black/10 p-6 dark:border-white/15";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-black/10 bg-background/80 backdrop-blur dark:border-white/15">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold">
            Cesp
          </a>
          <ul className="flex gap-6 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-indigo-500">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6">
        <section className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            Launch your next idea in minutes
          </h1>
          <p className="max-w-xl text-lg opacity-70">
            A clean starting point for your product page. Swap in your own copy
            and ship it.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#pricing" className={primaryButton}>
              Get started
            </a>
            <a
              href="#features"
              className="rounded-full border border-black/15 px-6 py-3 font-medium dark:border-white/20"
            >
              Learn more
            </a>
          </div>
        </section>

        <section id="features" className="scroll-mt-20 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">Features</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className={card}>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="opacity-70">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">Pricing</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col ${card} ${
                  plan.featured ? "ring-2 ring-indigo-500" : ""
                }`}
              >
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="my-4 text-4xl font-bold">
                  {plan.price}
                  <span className="text-base font-normal opacity-60">/mo</span>
                </p>
                <ul className="mb-6 flex-1 space-y-2 opacity-70">
                  {plan.perks.map((perk) => (
                    <li key={perk}>✓ {perk}</li>
                  ))}
                </ul>
                <a href="#signup" className={primaryButton}>
                  Choose {plan.name}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-2xl scroll-mt-20 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">FAQ</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className={card}>
                <summary className="cursor-pointer font-medium">{faq.q}</summary>
                <p className="mt-3 opacity-70">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="signup"
          className="my-16 scroll-mt-20 rounded-3xl bg-indigo-600 px-6 py-16 text-center text-white"
        >
          <h2 className="text-3xl font-bold">Ready to begin?</h2>
          <p className="mt-3 opacity-80">
            This is a placeholder. Connect your own sign-up flow here.
          </p>
        </section>
      </main>

      <footer className="border-t border-black/10 py-8 text-center text-sm opacity-60 dark:border-white/15">
        Cesp · Sample landing page
      </footer>
    </>
  );
}
