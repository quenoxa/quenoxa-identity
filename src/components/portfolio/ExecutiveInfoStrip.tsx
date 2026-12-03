"use client";

import React from "react";
import { Building2, ShieldCheck, Users } from "lucide-react";
import type { LeadershipMember } from "@/data/leadership";

interface ExecutiveInfoStripProps {
  member: LeadershipMember;
}

export function ExecutiveInfoStrip({ member }: ExecutiveInfoStripProps) {
  return (
    <div className="grid grid-cols-1 divide-y divide-[#E7E7E9] rounded-2xl border border-[#E7E7E9] bg-[#F6F6F7]/70 px-4 py-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      <div className="flex items-center gap-3 py-2 sm:py-0 sm:pr-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50924]/25 bg-[#FFF0F1] text-[#E50924]">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#17191D]">Role</p>
          <p className="truncate text-xs text-[#656A72]">{member.roleTitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 py-2 sm:px-4 sm:py-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50924]/25 bg-[#FFF0F1] text-[#E50924]">
          <Users className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#17191D]">Association</p>
          <p className="truncate text-xs text-[#656A72]">{member.association}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 py-2 sm:pl-4 sm:py-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50924]/25 bg-[#FFF0F1] text-[#E50924]">
          <Building2 className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#17191D]">Organization</p>
          <p className="truncate text-xs text-[#656A72]">{member.organization}</p>
        </div>
      </div>
    </div>
  );
}
