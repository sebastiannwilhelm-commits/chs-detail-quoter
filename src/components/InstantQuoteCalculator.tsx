"use client";

import { contactMailtoHref } from "@/lib/contact";
import { useMemo, useState } from "react";

export type VehicleSize = "coupe" | "sedan" | "suv" | "truck";
export type ServiceType = "basic" | "full" | "ceramic";

const VEHICLES: { id: VehicleSize; label: string; hint: string }[] = [
  { id: "coupe", label: "Coupe", hint: "2-door" },
  { id: "sedan", label: "Sedan", hint: "4-door" },
  { id: "suv", label: "SUV", hint: "Crossover / SUV" },
  { id: "truck", label: "Truck", hint: "Pickup" },
];

const SERVICES: { id: ServiceType; label: string; hint: string }[] = [
  { id: "basic", label: "Basic Wash", hint: "Exterior + wheels" },
  { id: "full", label: "Full Detail", hint: "Inside & out" },
  { id: "ceramic", label: "Ceramic Coating", hint: "Long-term protection" },
];

/** USD prices by [service][vehicle] */
const PRICE_TABLE: Record<ServiceType, Record<VehicleSize, number>> = {
  basic: { coupe: 49, sedan: 59, suv: 69, truck: 79 },
  full: { coupe: 129, sedan: 159, suv: 189, truck: 219 },
  ceramic: { coupe: 449, sedan: 549, suv: 649, truck: 749 },
};

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function InstantQuoteCalculator() {
  const [vehicle, setVehicle] = useState<VehicleSize>("sedan");
  const [service, setService] = useState<ServiceType>("full");

  const price = useMemo(
    () => PRICE_TABLE[service][vehicle],
    [service, vehicle],
  );

  const bookingHref = useMemo(() => {
    const vehicleLabel =
      VEHICLES.find((v) => v.id === vehicle)?.label ?? vehicle;
    const serviceLabel =
      SERVICES.find((s) => s.id === service)?.label ?? service;
    return contactMailtoHref(
      "Mobile detailing booking request",
      `Hi Sebastian,\n\nI'd like to book a mobile detailing appointment.\n\nVehicle: ${vehicleLabel}\nService: ${serviceLabel}\nEstimated quote: ${formatPrice(price)}\n\nPlease reply with your availability.\n\nThank you!`,
    );
  }, [vehicle, service, price]);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
      <fieldset className="space-y-3">
        <legend className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Vehicle size
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {VEHICLES.map((v) => {
            const selected = vehicle === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setVehicle(v.id)}
                aria-pressed={selected}
                className={`flex min-h-[52px] flex-col items-start rounded-xl border px-3 py-2.5 text-left transition sm:min-h-[56px] sm:px-4 sm:py-3 ${
                  selected
                    ? "border-champagne-400/60 bg-champagne-400/10 ring-1 ring-champagne-400/30"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                }`}
              >
                <span className="font-display text-sm font-semibold text-white sm:text-base">
                  {v.label}
                </span>
                <span className="text-xs text-zinc-500">{v.hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 space-y-3">
        <legend className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Service type
        </legend>
        <div className="flex flex-col gap-2 sm:gap-3">
          {SERVICES.map((s) => {
            const selected = service === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setService(s.id)}
                aria-pressed={selected}
                className={`flex min-h-[52px] w-full flex-col items-start rounded-xl border px-4 py-3 text-left transition sm:min-h-[56px] ${
                  selected
                    ? "border-champagne-400/60 bg-champagne-400/10 ring-1 ring-champagne-400/30"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                }`}
              >
                <span className="font-display text-sm font-semibold text-white sm:text-base">
                  {s.label}
                </span>
                <span className="text-xs text-zinc-500">{s.hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 rounded-xl border border-white/10 bg-ink-950/80 p-4 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Your estimate
        </p>
        <p
          className="mt-1 font-display text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl"
          aria-live="polite"
          aria-atomic="true"
        >
          {formatPrice(price)}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-500">
          Final price confirmed on-site. Add-ons available during booking.
        </p>
      </div>

      <a
        href={bookingHref}
        className="mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full bg-gradient-to-r from-champagne-500 to-champagne-400 text-sm font-semibold text-ink-950 shadow-lg shadow-champagne-500/15 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-400"
      >
        Book Now
      </a>
    </div>
  );
}
