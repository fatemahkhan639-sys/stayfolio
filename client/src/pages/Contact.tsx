import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { contactFormUrl, supportEmail } from "@shared/stays";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError(
        `We could not send your message. Please email ${supportEmail} instead.`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main className="container py-16 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#5f6f69] hover:text-[#1f4b42]"
        >
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
        <div className="mx-auto grid max-w-5xl gap-12 py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h1 className="mt-5 font-display text-6xl font-semibold leading-[.95] tracking-[-.06em] text-[#1f4b42]">
              Let’s talk about your stay.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-8 text-[#5f6f69]">
              Have a question about a stay, hosting a space, or this project?
              Send a message and I will get back to you.
            </p>
            <div className="mt-10 space-y-4 text-sm text-[#3e514b]">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#e9785c]" />
                <a
                  href={`mailto:${supportEmail}`}
                  className="hover:text-[#1f4b42]"
                >
                  {supportEmail}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-[#e9785c]" />I usually
                reply within two days
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-[#dfe3dc] bg-[#f6f3ed] p-6 shadow-[0_16px_40px_rgba(21,35,33,.06)] sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#dcebe2] text-[#1f4b42]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-.04em]">
                  Message sent.
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#5f6f69]">
                  Thanks for reaching out. I will reply to the email address you
                  gave.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="mt-7 rounded-xl border-[#dfe3dc]"
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={send} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your name
                  </label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Full name"
                    className="h-11 rounded-xl border-[#dfe3dc] bg-[#fffdf9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email address
                  </label>
                  <Input
                    id="contact-email"
                    required
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="h-11 rounded-xl border-[#dfe3dc] bg-[#fffdf9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold"
                  >
                    How can I help?
                  </label>
                  <Textarea
                    id="contact-message"
                    required
                    value={message}
                    onChange={event => setMessage(event.target.value)}
                    placeholder="Tell me what you need help with..."
                    className="min-h-36 rounded-xl border-[#dfe3dc] bg-[#fffdf9]"
                  />
                </div>
                {error && <p className="text-sm text-[#b54d3c]">{error}</p>}
                <Button
                  type="submit"
                  disabled={sending}
                  className="h-11 w-full rounded-xl bg-[#1f4b42] text-white hover:bg-[#173b34]"
                >
                  {sending ? "Sending…" : "Send message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
