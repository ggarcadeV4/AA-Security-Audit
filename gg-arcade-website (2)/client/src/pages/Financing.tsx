import { useState, useEffect } from "react";
import { CheckCircle, ChevronDown, ChevronUp, DollarSign, Clock, Shield, Star, ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";

const faqs = [
  {
    question: "What credit score do I need to apply?",
    answer:
      "All credit levels are welcome to apply. Our financing partner works with a network of 30+ lenders, so even if your credit isn't perfect, there may still be options available to you. Applying does not affect your credit score.",
  },
  {
    question: "How much can I finance?",
    answer:
      "Financing is available from $1,000 up to $100,000. Most G&G Arcade cabinets fall well within that range, making it easy to get the build you want without paying everything upfront.",
  },
  {
    question: "What are the interest rates?",
    answer:
      "Interest rates start from 4.99% and vary based on your credit profile and the lender matched to you. You'll see your exact rate before you accept any offer — no surprises.",
  },
  {
    question: "How fast can I get funded?",
    answer:
      "Once approved and your loan agreement is signed, funds can be deposited in as little as one business day. We start your build as soon as payment is confirmed.",
  },
  {
    question: "Does applying hurt my credit score?",
    answer:
      "No. The initial application uses a soft credit check, which does not affect your credit score. Only if you choose to accept an offer will a hard inquiry occur.",
  },
  {
    question: "What happens after I'm approved?",
    answer:
      "Once you're approved and accept an offer, you'll complete the loan agreement online. Funds are sent directly to G&G Arcade, and we begin building your cabinet. You'll receive order updates throughout the build process.",
  },
  {
    question: "Can I pay off my loan early?",
    answer:
      "Yes. There are no prepayment penalties. You can pay off your loan at any time without any extra fees.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Absolutely. The application is processed through a secure, encrypted platform used by thousands of businesses. G&G Arcade never sees or stores your financial details.",
  },
];

export default function Financing() {
  useEffect(() => {
    document.title = "Financing | Affordable Arcade Cabinet Payment Plans | G&G Arcade";
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/60 via-background to-green-950/30 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container max-w-4xl relative z-10 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-xl scale-125" />
              <img
                src="/gg-arcade-logo.png"
                alt="G&G Arcade"
                className="relative w-24 h-24 rounded-full object-contain border-2 border-purple-500/50"
                style={{ boxShadow: "0 0 30px rgba(168, 85, 247, 0.4)" }}
              />
            </div>
          </div>

          <div className="inline-block bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wider uppercase">
            Flexible Financing Available
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Get Your Dream Arcade Cabinet{" "}
            <span style={{ color: "#a855f7" }}>Without Paying All at Once</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            G&G Arcade has partnered with a trusted financing network to help you bring your build home
            today. One application, multiple lenders, instant decision — and it won't affect your credit
            score to check your rate.
          </p>

          <a
            href="https://www.coachfinancing.com/gg-arcade/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="text-lg px-10 py-6 font-bold"
              style={{
                background: "linear-gradient(135deg, #16a34a, #15803d)",
                boxShadow: "0 0 30px rgba(22, 163, 74, 0.4)",
              }}
            >
              Check Your Rate — No Credit Impact
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>

          <p className="text-xs text-muted-foreground mt-4">
            Financing is subject to credit approval. Terms and conditions apply. G&G Arcade does not
            guarantee financing approval. You will be directed to our financing partner's secure
            application portal.
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 border-t border-border">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: DollarSign, label: "Rates From", value: "4.99% APR", color: "text-green-400" },
              { icon: Star, label: "Loan Amounts", value: "Up to $100K", color: "text-purple-400" },
              { icon: Clock, label: "Funded In", value: "As Little as 1 Day", color: "text-cyan-400" },
              { icon: Shield, label: "Credit Check", value: "Soft Pull Only", color: "text-yellow-400" },
            ].map(({ icon: Icon, label, value, color }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border"
                style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.05)" }}
              >
                <Icon className={`w-8 h-8 mb-3 ${color}`} />
                <div className="text-sm text-muted-foreground mb-1">{label}</div>
                <div className={`text-lg font-bold ${color}`}>{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-r from-purple-950/20 via-background to-purple-950/20">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: "#a855f7" }}>
            How the Process Works
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            We want you to feel confident before you click "Apply." Here's exactly what happens, step by
            step.
          </p>

          <div className="space-y-6">
            {[
              {
                step: "01",
                title: 'Click "Check Your Rate"',
                description:
                  "You'll be taken to a secure application portal hosted by our financing partner. This is a separate company that specializes in consumer financing — they handle all the lending so G&G Arcade can focus on building your cabinet.",
                note: "You'll see their branding on the application page — that's normal and expected.",
              },
              {
                step: "02",
                title: "Complete the Online Form",
                description:
                  "Fill out a short application with your basic personal and financial information. This typically takes under 5 minutes. The initial check is a soft pull — it does not affect your credit score.",
                note: null,
              },
              {
                step: "03",
                title: "Get an Instant Decision",
                description:
                  "You'll receive loan offers from multiple lenders in real time. Review the rates, terms, and monthly payments. You're under no obligation to accept anything.",
                note: null,
              },
              {
                step: "04",
                title: "Accept an Offer & Sign",
                description:
                  "If you find an offer that works for you, accept it and complete the loan agreement online. This is when a hard credit inquiry occurs.",
                note: null,
              },
              {
                step: "05",
                title: "Funds Are Released — We Start Building",
                description:
                  "Once your loan is funded (typically within 1 business day), payment is sent to G&G Arcade and we begin your build. You'll receive regular updates throughout the process.",
                note: null,
              },
            ].map(({ step, title, description, note }) => (
              <div
                key={step}
                className="flex gap-6 p-6 rounded-xl bg-card border border-purple-700/30"
                style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.08)" }}
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    boxShadow: "0 0 15px rgba(124, 58, 237, 0.4)",
                  }}
                >
                  {step}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                  {note && (
                    <div className="mt-3 flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-3 py-2">
                      <HelpCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-yellow-300">{note}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You're Financing */}
      <section className="py-16 border-t border-border">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-4">What You're Investing In</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Every G&G Arcade cabinet is handcrafted in Lynchburg, Virginia — built to last decades, not
            years.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Handcrafted hardwood cabinet construction — no flat-pack, no MDF shortcuts",
              "Custom artwork, marquee, and control panel graphics printed to your spec",
              "Arcade Assistant built in — smart system for game launching, LED control, and more",
              "Lifetime cloud service included — updates, new features, and support",
              "Professional installation of all electronics, wiring, and controls",
              "Built and shipped from the USA — no overseas delays or quality compromises",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gradient-to-r from-purple-950/20 via-background to-purple-950/20 border-t border-border">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: "#a855f7" }}>
            Financing FAQ
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Common questions about the financing process answered honestly.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-accent/5 transition-colors"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-semibold text-sm pr-4">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-border">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Move Forward?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Checking your rate takes less than 5 minutes and won't affect your credit score. If you have
            questions before applying, we're happy to talk through it with you first.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.coachfinancing.com/gg-arcade/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="text-base px-8 py-5 font-bold w-full sm:w-auto"
                style={{
                  background: "linear-gradient(135deg, #16a34a, #15803d)",
                  boxShadow: "0 0 25px rgba(22, 163, 74, 0.35)",
                }}
              >
                Apply for Financing
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 py-5 w-full sm:w-auto border-purple-500/50 hover:border-purple-400"
              >
                Talk to Us First
              </Button>
            </a>
          </div>

          <p className="text-xs text-muted-foreground mt-6 max-w-lg mx-auto">
            Financing is subject to credit approval. Interest rates from 4.99% APR. Loan amounts from
            $1,000 to $100,000. Terms and conditions apply. G&G Arcade does not guarantee financing
            approval or specific rates.
          </p>
        </div>
      </section>
    </div>
  );
}
