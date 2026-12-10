import { Copy } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { FamilyGroup } from "@/lib/api/schemas";

export function InviteCard({ group }: { group: FamilyGroup }) {
  function copyCode() {
    navigator.clipboard
      .writeText(group.inviteCode)
      .then(() => toast.success("Invitation code copied"))
      .catch(() => toast.error("Could not copy. Read the code aloud instead."));
  }

  return (
    <section aria-labelledby="invite-heading" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
      <h2 id="invite-heading" className="text-lg font-semibold">
        Invite family members
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Share this code, or let them scan the QR code, then choose “Join with a code”.
      </p>
      <div className="mt-4 grid items-center gap-5 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div className="mx-auto rounded-xl border border-border bg-card p-3">
          <QRCodeSVG
            value={`PUSHKARALU360:JOIN:${group.inviteCode}`}
            size={168}
            title={`QR code for invitation code ${group.inviteCode}`}
          />
        </div>
        <div className="min-w-0 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Invitation code
          </p>
          <p data-testid="invite-code" className="mt-1 font-mono text-3xl font-bold tracking-[0.3em] text-primary">
            {group.inviteCode}
          </p>
          <Button variant="outline" className="mt-3" onClick={copyCode}>
            <Copy className="size-4" aria-hidden="true" />
            Copy code
          </Button>
        </div>
      </div>
    </section>
  );
}
