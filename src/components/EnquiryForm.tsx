"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/contact/actions";
import { frequencyOptions, serviceOptions, unitOptions } from "@/lib/enquiry";

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const requested = useSearchParams().get("service");
  const preset = serviceOptions.find((s) => s === requested) ?? "";

  if (state.status === "success") {
    return <p role="status" className="rounded-lg border-2 border-forest bg-mist p-6 font-semibold text-forest">{state.message}</p>;
  }

  const value = (name: string) => state.values?.[name] ?? "";
  const props = (name: string) => ({
    id: name,
    name,
    defaultValue: value(name),
    className: "field",
    "aria-invalid": Boolean(state.errors?.[name]),
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });
  const field = (name: string, label: string, control: React.ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-sm font-semibold">{label}</label>
      {control}
      {state.errors?.[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{state.errors[name]![0]}</p>}
    </div>
  );
  const options = (list: readonly string[]) => list.map((o) => <option key={o}>{o}</option>);

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2" noValidate>
      {state.status === "error" && <p role="alert" className="rounded-md border border-red-700 p-4 text-red-700 sm:col-span-2">{state.message}</p>}
      <p className="text-sm sm:col-span-2">Fields marked * are required.</p>
      {field("organisation", "Organisation name *", <input {...props("organisation")} autoComplete="organization" required />)}
      {field("contactName", "Contact person's name *", <input {...props("contactName")} autoComplete="name" required />)}
      {field("designation", "Designation", <input {...props("designation")} autoComplete="organization-title" />)}
      {field("email", "Email address", <input {...props("email")} type="email" autoComplete="email" />)}
      {field("phone", "Contact number *", <input {...props("phone")} type="tel" autoComplete="tel" required />)}
      {field("location", "Collection location *", <input {...props("location")} required />)}
      {field("service", "Service required *", <select {...props("service")} key={value("service") || preset} defaultValue={value("service") || preset} required><option value="">Choose…</option>{options(serviceOptions)}</select>)}
      {field("frequency", "Collection frequency *", <select {...props("frequency")} key={value("frequency")} defaultValue={value("frequency") || "To be discussed"}>{options(frequencyOptions)}</select>)}
      {field("wasteCategory", "Waste category", <input {...props("wasteCategory")} placeholder="Describe the waste" />)}
      {field("quantity", "Estimated quantity",
        <div className="flex gap-2">
          <input {...props("quantity")} type="number" min="0" step="any" inputMode="decimal" />
          <select name="unit" aria-label="Quantity unit" key={value("unit")} defaultValue={value("unit") || "kg"} className="field w-24">{options(unitOptions)}</select>
        </div>)}
      {field("message", "Additional requirements", <textarea {...props("message")} rows={4} />, true)}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="text-sm sm:col-span-2">We use these details only to respond to your enquiry. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60 sm:col-span-2">{pending ? "Sending…" : "Request a Collection"}</button>
    </form>
  );
}
