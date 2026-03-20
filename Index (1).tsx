import { useEffect, useRef } from "react";
import walmartLogo from "@/assets/walmart-logo.png";
import { Button } from "@/components/ui/button";
import { Star, Gift, CheckCircle2, ArrowRight, ShieldCheck, Clock, DollarSign } from "lucide-react";

const OFFER_LINK = "https://trksy.org/aff_c?offer_id=1377&aff_id=159153";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-fade-up");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function RevealSection({ children, className = "", delay = "" }: { children: React.ReactNode; className?: string; delay?: string }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`opacity-0 ${delay} ${className}`}>
      {children}
    </div>
  );
}

const steps = [
  {
    icon: ArrowRight,
    title: "Click the Link",
    desc: "Tap the button below to visit the Walmart reviewer sign-up page.",
  },
  {
    icon: CheckCircle2,
    title: "Install & Sign Up",
    desc: "Download the app if required, create your account, and verify your email address.",
  },
  {
    icon: Star,
    title: "Complete the Survey",
    desc: "Answer a few quick questions to qualify as a product reviewer.",
  },
  {
    icon: Gift,
    title: "Start Earning",
    desc: "Receive products to review and earn rewards for your honest feedback.",
  },
];

const benefits = [
  { icon: DollarSign, title: "Earn Rewards", desc: "Get paid for sharing your genuine opinions on products you use." },
  { icon: ShieldCheck, title: "100% Legitimate", desc: "Official Walmart reviewer program — safe and verified." },
  { icon: Clock, title: "Quick Setup", desc: "Takes less than 5 minutes to complete registration and get started." },
];

const faqs = [
  { q: "Is this program free to join?", a: "Yes, joining the Walmart reviewer program is completely free. You just need to sign up and complete the required steps." },
  { q: "What do I need to do after signing up?", a: "After signing up, verify your email, install any required apps, and fill in the qualification survey. Once approved, you'll start receiving products to review." },
  { q: "How do I earn rewards?", a: "You earn rewards by reviewing products honestly. Rewards vary based on the product and review quality." },
  { q: "How long does approval take?", a: "Most users are approved within 24–48 hours after completing all required steps." },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <img src={walmartLogo} alt="Walmart" className="h-10 w-auto" />
          <a href={OFFER_LINK} target="_blank" rel="noopener noreferrer">
            <Button size="sm">Get Started</Button>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10" />
        <div className="container relative mx-auto px-4 text-center">
          <div className="animate-fade-up mx-auto max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
              <Star className="h-4 w-4 text-secondary" />
              Limited spots available
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-6xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              Review Products & Earn with Walmart
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground" style={{ textWrap: "pretty" } as React.CSSProperties}>
              Join the official reviewer program. Get free products, share your honest opinions, and earn real rewards — all from home.
            </p>
            <a href={OFFER_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
              <Button variant="hero" size="xl" className="group">
                Join Now — It's Free
                <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <RevealSection className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-3">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <b.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <RevealSection className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              How It Works
            </h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Four simple steps to start earning as a Walmart product reviewer.
            </p>
          </RevealSection>

          <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
            {steps.map((step, i) => (
              <RevealSection key={i} delay={`[animation-delay:${i * 100}ms]`}>
                <div className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="mt-12 text-center">
            <a href={OFFER_LINK} target="_blank" rel="noopener noreferrer">
              <Button size="lg">
                Start Now
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </a>
          </RevealSection>
        </div>
      </section>

      {/* Important Instructions */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <RevealSection className="mx-auto max-w-2xl">
            <div className="rounded-2xl border-2 border-secondary/40 bg-secondary/5 p-8">
              <h2 className="mb-4 text-2xl font-extrabold text-foreground">⚠️ Important — Read Before You Start</h2>
              <ul className="space-y-3 text-muted-foreground">
                {[
                  "Complete ALL required steps: install, sign up, and verify your email.",
                  "Fill in every question in the qualification survey honestly.",
                  "Use a valid email address you can access for verification.",
                  "Do not skip any step — incomplete sign-ups will not be approved.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <RevealSection className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </RevealSection>

          <div className="mx-auto mt-10 max-w-2xl space-y-4">
            {faqs.map((faq, i) => (
              <RevealSection key={i} delay={`[animation-delay:${i * 80}ms]`}>
                <details className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                  <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                    {faq.q}
                    <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-muted-foreground transition-transform group-open:rotate-[270deg]" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <RevealSection className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl" style={{ textWrap: "balance" } as React.CSSProperties}>
              Ready to Start Earning?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Spots are limited. Sign up today and start reviewing products for rewards.
            </p>
            <a href={OFFER_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
              <Button variant="hero" size="xl" className="group">
                Become a Reviewer Now
                <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </RevealSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto flex flex-col items-center gap-3 px-4 text-center text-sm text-muted-foreground">
          <img src={walmartLogo} alt="Walmart" className="h-8 w-auto opacity-60" />
          <p>© {new Date().getFullYear()} — Walmart Reviewer Program. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
