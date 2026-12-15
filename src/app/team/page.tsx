"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { TeamTable } from "@/components/team/TeamTable";
import { InviteMemberModal } from "@/components/team/InviteMemberModal";

export default function TeamPage() {
  const { state, inviteMember, updateMemberRole, removeMember } = useDemo();
  const [inviteOpen, setInviteOpen] = useState(false);

  const isAdmin = state.role === "admin";

  return (
    <div className="space-y-4">
      <PageHeader
        title="Team"
        actions={
          <Button
            variant="primary"
            disabled={!isAdmin}
            onClick={() => setInviteOpen(true)}
          >
            Invite member
          </Button>
        }
      />

      {!isAdmin ? (
        <div className="rounded-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#6B7280]">
          Read-only view. Admin access is required to invite members, change roles, or remove users.
        </div>
      ) : null}

      <TeamTable
        members={state.team}
        isAdmin={isAdmin}
        onChangeRole={updateMemberRole}
        onRemove={removeMember}
      />

      <InviteMemberModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onInvite={inviteMember}
      />
    </div>
  );
}
