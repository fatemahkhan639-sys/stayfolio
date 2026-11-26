import { ArrowRight, Check, Home, ShieldCheck, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { contactFormUrl, hostPerks, supportEmail } from "@shared/stays";

const perkCopy = [
  "Send a short form about your place and get a reply by email.",
  "Guests pay by card through Stripe. On this demo site, payments run in test mode.",
  "Dates, guests and the total price are shown clearly before anyone books.",
];

const steps = [
  {
    number: "01",
    title: "Tell me about your space",
    copy: "Share where it is and what makes it special.",
  },
  {
    number: "02",
    title: "I get in touch",
    copy: "I will reply by email with questions and next steps.",
  },
  {
    number: "03",
    title: "Listing tools come next",
    copy: "Managing listings from your own dashboard is planned for a later version.",
  },
];

export default function Host() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [about, setAbout] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch(contactFormUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          type: "Host enquiry",
          name,
          email,
          location,
          message: about,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setError(
        `We could not send your details. Please email ${supportEmail} instead.`
      );
    } finally {
      setSending(false);
    }
  };

  const fieldClass =
    "h-11 rounded-xl border-white/15 bg-white/10 text-white placeholder:text-white/45";

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main>
        <section className="bg-[#dcebe2] py-20 sm:py-28">
          <div className="container grid items-center gap-12 lg:grid-cols-[1fr_.8fr]">
            <div>
              <p className="eyebrow text-[#5b786e]">For hosts with heart</p>
              <h1 className="mt-5 max-w-2xl font-display text-6xl font-semibold leading-[.95] tracking-[-.06em] text-[#1f4b42] sm:text-7xl">
                Turn your place into someone’s next favourite memory.
              </h1>
              <p className="mt-7 max-w-lg text-base leading-7 text-[#5f6f69]">
                Share your space with travellers who notice the details.
                Stayfolio is a portfolio project, so hosting is by enquiry for
                now: tell me about your place and I will reply by email.
              </p>
              <a
                href="#apply"
                className="mt-9 inline-flex h-12 items-center gap-2 rounded-xl bg-[#1f4b42] px-6 text-sm font-semibold text-white transition hover:bg-[#173b34]"
              >
                Tell me about your place <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="overflow-hidden rounded-[28px] rounded-br-[100px]">
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=84"
                alt="Beautiful home ready for guests"
                className="aspect-[.9] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="container py-24">
          <div className="grid gap-10 sm:grid-cols-3">
            {hostPerks.map((perk, index) => (
              <div key={perk} className="border-t-2 border-[#1f4b42] pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f2e1d1] text-[#e9785c]">
                  {index === 0 ? (
                    <Sparkles className="h-4 w-4" />
                  ) : index === 1 ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : (
                    <Home className="h-4 w-4" />
                  )}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-.04em]">
                  {perk}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5f6f69]">
                  {perkCopy[index]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f6f3ed] py-24">
          <div className="container">
            <div className="max-w-xl">
              <p className="eyebrow">How it works</p>
              <h2 className="section-title mt-4">
                From first idea to first guest.
              </h2>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {steps.map(step => (
                <div
                  key={step.number}
                  className="relative border-l border-[#cfd7d1] pl-6"
                >
                  <p className="font-display text-5xl font-semibold tracking-[-.05em] text-[#e9785c]">
                    {step.number}
                  </p>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-.04em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f6f69]">
                    {step.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="apply" className="container py-24">
          <div className="mx-auto grid max-w-5xl gap-12 rounded-[28px] bg-[#1f4b42] p-7 text-white sm:p-12 lg:grid-cols-[.8fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-[#b4d2c3]">Tell me a little more</p>
              <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-.05em]">
                Your place has a story. Let’s hear it.
              </h2>
              <p className="mt-5 text-sm leading-6 text-white/70">
                Fill in the form and your details go straight to my inbox. I
                will reply by email.
              </p>
            </div>
            {submitted ? (
              <div className="rounded-2xl bg-white/10 p-6">
                <Check className="h-7 w-7 text-[#f1cbb3]" />
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  Thanks, I will be in touch.
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Your details were sent.
                </p>
                <Link
                  href="/"
                  className="mt-5 inline-block text-sm font-semibold text-[#f1cbb3]"
                >
                  Return home
                </Link>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={send}>
                <Input
                  required
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder="Your name"
                  className={fieldClass}
                />
                <Input
                  required
                  type="email"
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="Email address"
                  className={fieldClass}
                />
                <Input
                  required
                  value={location}
                  onChange={event => setLocation(event.target.value)}
                  placeholder="Where is your space?"
                  className={fieldClass}
                />
                <Textarea
                  required
                  value={about}
                  onChange={event => setAbout(event.target.value)}
                  placeholder="Tell me about the place"
                  className="min-h-28 rounded-xl border-white/15 bg-white/10 text-white placeholder:text-white/45"
                />
                {error && <p className="text-sm text-[#f1cbb3]">{error}</p>}
                <Button
                  type="submit"
                  disabled={sending}
                  className="h-11 w-full rounded-xl bg-[#e9785c] text-white hover:bg-[#d9664f]"
                >
                  {sending ? "Sending…" : "Send enquiry"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
