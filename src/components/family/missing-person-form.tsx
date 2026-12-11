import { Loader2, PhoneCall } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { missingReportInputSchema, type MissingReportInput } from "@/lib/api/schemas";
import { useFamily } from "@/lib/family-store";

const EMPTY: MissingReportInput = {
  personName: "",
  age: "",
  lastSeenPlace: "",
  lastSeenTime: "",
  description: "",
  contactPhone: "",
};

export function MissingPersonForm() {
  const { fileReport, reports } = useFamily();
  const [form, setForm] = useState<MissingReportInput>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function update(field: keyof MissingReportInput, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(input: MissingReportInput) {
    setBusy(true);
    try {
      const filed = await fileReport(input);
      if (filed) {
        setForm(EMPTY);
        toast.success(`Report ${filed.reference} saved`);
      }
    } catch {
      toast.error("The report could not be saved. Go to the nearest help desk or call 112.");
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = missingReportInputSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
      return;
    }
    setError(null);
    void submit(parsed.data);
  }

  return (
    <section aria-labelledby="missing-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
      <h2 id="missing-heading" className="text-lg font-semibold">
        Report a missing person
      </h2>
      <div className="mt-3 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
        <PhoneCall className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
        <p>
          <strong>Act now, do not wait for this form.</strong> Go to the nearest help desk or police
          post, or call{" "}
          <a href="tel:112" className="font-bold text-destructive underline">
            112
          </a>
          . In this demonstration, reports are <strong>not sent</strong> to police or help desks.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="mp-name">Name of missing person</Label>
          <Input id="mp-name" value={form.personName} onChange={(e) => update("personName", e.target.value)} className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="mp-age">Age</Label>
          <Input id="mp-age" inputMode="numeric" value={form.age} onChange={(e) => update("age", e.target.value)} className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="mp-place">Last seen at</Label>
          <Input id="mp-place" value={form.lastSeenPlace} onChange={(e) => update("lastSeenPlace", e.target.value)} placeholder="e.g. Pushkar Ghat entrance" className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="mp-time">Last seen when</Label>
          <Input id="mp-time" value={form.lastSeenTime} onChange={(e) => update("lastSeenTime", e.target.value)} placeholder="e.g. 20 minutes ago" className="h-11" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="mp-description">Clothing and appearance</Label>
          <Textarea id="mp-description" value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} placeholder="Colour of clothes, height, anything they carry" />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="mp-phone">Your phone number</Label>
          <Input id="mp-phone" type="tel" autoComplete="tel" value={form.contactPhone} onChange={(e) => update("contactPhone", e.target.value)} className="h-11" />
        </div>
        {error ? (
          <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" variant="destructive" disabled={busy} className="sm:col-span-2">
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {busy ? "Saving…" : "Save report"}
        </Button>
      </form>

      {reports.length > 0 ? (
        <div className="mt-6">
          <h3 className="font-semibold">Your reports</h3>
          <ul className="mt-2 grid gap-2">
            {reports.map((report) => (
              <li key={report.id} className="rounded-lg border border-border p-3 text-sm">
                <p className="font-semibold">
                  {report.personName}
                  <span className="font-mono font-normal text-muted-foreground"> · {report.reference}</span>
                </p>
                <p className="text-muted-foreground">
                  Last seen at {report.lastSeenPlace}, {report.lastSeenTime}
                </p>
                <p className="mt-1 font-medium text-notice-foreground">
                  {report.submittedToAuthorities
                    ? "Sent to the help desk."
                    : "Saved in this demonstration only. Not sent to any authority."}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
