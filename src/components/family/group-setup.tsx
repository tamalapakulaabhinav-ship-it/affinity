import { Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { describeApiError } from "@/lib/api/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFamily } from "@/lib/family-store";

export function GroupSetup() {
  const { createGroup, joinGroup } = useFamily();
  const [busy, setBusy] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [joinerName, setJoinerName] = useState("");

  async function run(action: () => Promise<void>, success: string) {
    setBusy(true);
    try {
      await action();
      toast.success(success);
    } catch (error) {
      toast.error(describeApiError(error, "That did not work. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  function handleCreate(event: FormEvent) {
    event.preventDefault();
    const name = groupName.trim();
    const member = creatorName.trim();
    if (!name || !member) {
      toast.error("Enter a group name and your name.");
      return;
    }
    void run(() => createGroup({ groupName: name, memberName: member }), "Family group created");
  }

  function handleJoin(event: FormEvent) {
    event.preventDefault();
    const code = inviteCode.trim().toUpperCase();
    const member = joinerName.trim();
    if (!/^[A-Z0-9]{6}$/.test(code)) {
      toast.error("Invitation codes have 6 letters or numbers.");
      return;
    }
    if (!member) {
      toast.error("Enter your name.");
      return;
    }
    void run(() => joinGroup({ inviteCode: code, memberName: member }), "You joined the group");
  }

  return (
    <Tabs defaultValue="create" className="rounded-xl border border-border bg-card p-4 shadow-card md:p-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="create">Create a group</TabsTrigger>
        <TabsTrigger value="join">Join with a code</TabsTrigger>
      </TabsList>
      <TabsContent value="create">
        <form onSubmit={handleCreate} className="mt-4 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="group-name">Family group name</Label>
            <Input id="group-name" value={groupName} onChange={(e) => setGroupName(e.target.value)} maxLength={40} placeholder="e.g. Sharma Family" className="h-11" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="creator-name">Your name</Label>
            <Input id="creator-name" value={creatorName} onChange={(e) => setCreatorName(e.target.value)} maxLength={40} autoComplete="name" className="h-11" />
          </div>
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            {busy ? "Creating…" : "Create group"}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="join">
        <form onSubmit={handleJoin} className="mt-4 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="invite-code">Invitation code</Label>
            <Input id="invite-code" value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} maxLength={6} autoCapitalize="characters" placeholder="6 letters or numbers" className="h-11 font-mono uppercase tracking-widest" />
            <p className="text-sm text-muted-foreground">
              Demo: any 6-character code joins a sample family.
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="joiner-name">Your name</Label>
            <Input id="joiner-name" value={joinerName} onChange={(e) => setJoinerName(e.target.value)} maxLength={40} autoComplete="name" className="h-11" />
          </div>
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            {busy ? "Joining…" : "Join group"}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
