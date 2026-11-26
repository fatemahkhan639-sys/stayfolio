import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Link } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { trpc } from "@/lib/trpc";

export default function BookingSuccess() {
  const utils = trpc.useUtils();
  const started = useRef(false);
  const [message, setMessage] = useState("");

  const confirm = trpc.reservations.confirm.useMutation({
    onSuccess: async () => {
      await utils.reservations.mine.invalidate();
    },
    onError: error => setMessage(error.message),
  });

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const sessionId = new URLSearchParams(window.location.search).get(
      "session_id"
    );
    if (!sessionId) {
      setMessage("We could not find your payment reference.");
      return;
    }
    confirm.mutate({ sessionId });
  }, []);

  return (
    <div className="min-h-screen bg-[#fffdf9] text-[#152321]">
      <SiteHeader />
      <main className="container py-24 text-center">
        {confirm.isSuccess ? (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dcebe2] text-[#1f4b42]">
              <Check className="h-7 w-7" />
            </div>
            <h1 className="section-title mt-6">Your stay is booked.</h1>
            <p className="mx-auto mt-4 max-w-md text-[#5f6f69]">
              Payment received. You can find the details of this reservation in
              your trips.
            </p>
            <Link
              href="/trips"
              className="mt-8 inline-flex rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
            >
              View your trips
            </Link>
          </>
        ) : message ? (
          <>
            <h1 className="section-title">Something went wrong.</h1>
            <p className="mx-auto mt-4 max-w-md text-[#b54d3c]">{message}</p>
            <Link
              href="/explore"
              className="mt-8 inline-flex rounded-xl bg-[#1f4b42] px-5 py-3 text-sm font-semibold text-white"
            >
              Back to all stays
            </Link>
          </>
        ) : (
          <p className="text-[#5f6f69]">Confirming your payment…</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
