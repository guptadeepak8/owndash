"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import type { Role, TeamMember } from "@/types";

const ROLE_OPTIONS = [
  { label: "Admin", value: "admin" },
  { label: "Member", value: "member" },
];

export interface TeamTableProps {
  members: TeamMember[];
  isAdmin: boolean;
  onChangeRole: (id: string, role: Role) => void;
  onRemove: (id: string) => void;
}

export function TeamTable({
  members,
  isAdmin,
  onChangeRole,
  onRemove,
}: TeamTableProps) {
  const adminCount = members.filter((m) => m.role === "admin").length;

  return (
    <Card padding="none">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#6B7280]">
              <th className="px-4 py-2.5">Name</th>
              <th className="px-4 py-2.5">Email</th>
              <th className="px-4 py-2.5">Role</th>
              <th className="px-4 py-2.5">Last active</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {members.map((member) => {
              const isLastAdmin = member.role === "admin" && adminCount <= 1;
              return (
                <tr key={member.id} className="hover:bg-[#F9FAFB]">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-[#111827]">
                    {member.name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#6B7280]">
                    {member.email}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <Select
                      aria-label={`Role for ${member.name}`}
                      value={member.role}
                      disabled={!isAdmin || isLastAdmin}
                      onChange={(e) => onChangeRole(member.id, e.target.value as Role)}
                      options={ROLE_OPTIONS}
                      className="h-8 text-xs"
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#6B7280] tabular-nums">
                    {member.lastActive}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={!isAdmin || isLastAdmin}
                      onClick={() => onRemove(member.id)}
                      className="text-[#6B7280] hover:text-[#B91C1C]"
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
