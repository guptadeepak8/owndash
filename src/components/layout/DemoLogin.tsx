"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function DemoLogin() {
  const { loginAs } = useDemo();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9FAFB] px-4">
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6">
          <div className="text-sm font-semibold tracking-tight text-[#111827]">
            OwnDash
          </div>
          <h1 className="mt-4 text-lg font-semibold text-[#111827]">Sign in</h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Select a role to enter the workspace.
          </p>
        </div>

        <div className="space-y-2.5">
          <Button
            variant="primary"
            className="w-full"
            onClick={() => loginAs("admin")}
          >
            Continue as Admin
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => loginAs("member")}
          >
            Continue as Member
          </Button>
        </div>

        <p className="mt-5 border-t border-[#E5E7EB] pt-4 text-xs text-[#6B7280]">
          Local demo session. State is stored in your browser.
        </p>
      </Card>
    </div>
  );
}
