import { supportEmail } from "@shared/stays";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Link, useRoute } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";

const pageContent: Record<
  string,
  { eyebrow: string; title: string; intro: string; points: string[] }
> = {
  about: {
    eyebrow: "About this project",
    title: "A better way to stay somewhere new.",
    intro:
      "Stayfolio is a portfolio project: a booking site for characterful places to stay, built to show what a complete full-stack product looks like.",
    points: [
      "Browse stays by place, category and price.",
      "Reserve a stay and pay through Stripe in test mode, so no real money is taken.",
      "Follow your reservations from your trips page.",
    ],
  },
  journal: {
    eyebrow: "Stayfolio journal",
    title: "Notes for going somewhere.",
    intro:
      "The journal is not written yet. This page is a placeholder for travel notes in a later version.",
    points: [
      "City guides are planned for a later version.",
      "Notes from stays are planned for a later version.",
      "For now, browse the stays to see what is available.",
    ],
  },
  careers: {
    eyebrow: "Work together",
    title: "Need a developer for your project?",
    intro:
      "Stayfolio is a portfolio project, so there are no job openings here. If you like how it is built and want something similar for your business, get in touch.",
    points: [
      "Full-stack web apps with React and Node.js.",
      "Online payments with Stripe.",
      `Email ${supportEmail}`,
    ],
  },
  press: {
    eyebrow: "Press",
    title: "No press yet.",
    intro:
      "Stayfolio is a portfolio project, so there is no press team. For questions about the project, write to the email below.",
    points: [
      "Built with React, TypeScript, tRPC and Drizzle.",
      "Payments run in Stripe test mode.",
      `Contact: ${supportEmail}`,
    ],
  },
  help: {
    eyebrow: "Help center",
    title: "A little help, right this way.",
    intro:
      "Answers about reservations, payments and your account on this demo site.",
    points: [
      "For a reservation question, mention the stay name and your dates.",
      "Payments run in Stripe test mode. Use the test card 4242 4242 4242 4242, any future expiry date and any 3-digit code.",
      `Email ${supportEmail} and I will get back to you.`,
    ],
  },
  cancellation: {
    eyebrow: "Flexible planning",
    title: "Cancellation options.",
    intro: "Cancellation is not part of this demo yet.",
    points: [
      "Reservations cannot be cancelled from the site yet.",
      "This is planned for a later version.",
      `To ask about a reservation, email ${supportEmail}`,
    ],
  },
  safety: {
    eyebrow: "Travel with confidence",
    title: "Every stay should feel safe.",
    intro:
      "We ask hosts and guests to communicate clearly, keep payments on Stayfolio, and report anything that feels unsafe.",
    points: [
      "Keep conversations and payments inside the platform.",
      "Check the property details and house rules before booking.",
      "For urgent concerns, contact local emergency services first.",
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let’s talk about your stay.",
    intro:
      "Whether you are planning a trip, hosting a space, or simply have a question, I am happy to help.",
    points: [`Email: ${supportEmail}`, "Reply time: usually within two days"],
  },
  privacy: {
    eyebrow: "Your information",
    title: "Privacy at Stayfolio.",
    intro:
      "We use information to provide the Stayfolio service, support reservations, and keep accounts secure. We do not sell personal information.",
    points: [
      "You can request access or correction of your account information.",
      "We use industry-standard safeguards for account and booking data.",
      `Contact ${supportEmail} for privacy questions.`,
    ],
  },
  terms: {
    eyebrow: "The agreement",
    title: "Stayfolio terms.",
    intro:
      "By using Stayfolio, you agree to provide accurate information, respect hosts and guests, and follow the rules shown for each stay.",
    points: [
      "Guests are responsible for the accuracy of reservation details.",
      "Hosts are responsible for accurate listings and safe accommodations.",
      "Specific property rules and cancellation terms apply to each booking.",
    ],
  },
  sitemap: {
    eyebrow: "Find your way",
    title: "Stayfolio sitemap.",
    intro: "Everything important is one click away.",
    points: [
      "Explore stays and collections from the homepage or Explore page.",
      "Manage trips and account details from the account area.",
      "Hosts can start a listing from the Become a host page.",
    ],
  },
};

export default function InfoPage() {
  const [, params] = useRoute("/:page");
  const page = pageContent[params?.page ?? "about"] ?? pageContent.about;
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
        <div className="mx-auto max-w-4xl py-16">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-display text-6xl font-semibold leading-[.95] tracking-[-.06em] text-[#1f4b42] sm:text-7xl">
            {page.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5f6f69]">
            {page.intro}
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {page.points.map((point, index) => (
              <div key={point} className="rounded-2xl bg-[#dcebe2] p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1f4b42] text-white">
                  {index === 0 ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : index === 1 ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </span>
                <p className="mt-5 text-sm leading-6 text-[#3e514b]">{point}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
            >
              Explore stays <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#dfe3dc] px-5 py-3 text-sm font-semibold text-[#1f4b42]"
            >
              Contact us
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
