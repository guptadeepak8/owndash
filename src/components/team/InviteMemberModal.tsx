"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import type { Role } from "@/types";

const ROLE_OPTIONS = [
  { label: "Member", value: "member" },
  { label: "Admin", value: "admin" },
];

export interface InviteMemberModalProps {
  open: boolean;
  onClose: () => void;
  onInvite: (name: string, email: string, role: Role) => void;
}

export function InviteMemberModal({
  open,
  onClose,
  onInvite,
}: InviteMemberModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    onInvite(name, email, role);
    setName("");
    setEmail("");
    setRole("member");
    setError("");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Invite member" maxWidthClass="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="invite-name"
          label="Full name"
          placeholder="Alex Rivera"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
        />
        <Input
          id="invite-email"
          type="email"
          label="Work email"
          placeholder="alex@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
        />
        <Select
          id="invite-role"
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as Role)}
          options={ROLE_OPTIONS}
        />

        {error ? <p className="text-xs text-[#B91C1C]">{error}</p> : null}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Send invite
          </Button>
        </div>
      </form>
    </Modal>
  );
}
