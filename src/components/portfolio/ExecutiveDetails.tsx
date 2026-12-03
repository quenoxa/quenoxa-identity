"use client";

import React from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Sparkles,
  Target,
} from "lucide-react";
import { COMPANY_CONTEXT, type LeadershipMember } from "@/data/leadership";

interface ExecutiveDetailsProps {
  member: LeadershipMember;
}

export function ExecutiveDetails({ member }: ExecutiveDetailsProps) {
  return (
    <section className="mt-12 border-t border-[#E5EAE6] pt-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Professional Expertise & Leadership Focus */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_6px_24px_rgba(20,22,25,0.03)] sm:p-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#6DFF33]/35 bg-[#F0FFE8]">
              <Sparkles className="h-4 w-4 text-[#2E8B00]" />
            </span>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#141619]">
              Professional Expertise
            </h2>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {member.expertise.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#E5EAE6] bg-[#F7F9F7] px-3.5 py-1.5 text-xs font-medium text-[#141619]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#6DFF33]/40 bg-[#F0FFE8]/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#141619]">
              <Target className="h-3.5 w-3.5 text-[#2E8B00]" />
              Leadership Focus
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#141619]">
              {member.leadershipFocus}
            </p>
          </div>
        </div>

        {/* Key Contributions */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_6px_24px_rgba(20,22,25,0.03)] sm:p-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#6DFF33]/35 bg-[#F0FFE8]">
              <CheckCircle2 className="h-4 w-4 text-[#2E8B00]" />
            </span>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#141619]">
              Key Contributions
            </h2>
          </div>

          <ul className="mt-4 space-y-2.5">
            {member.contributions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#60666D]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6DFF33]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas of Responsibility */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-[0_6px_24px_rgba(20,22,25,0.03)] sm:p-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#6DFF33]/35 bg-[#F0FFE8]">
              <Compass className="h-4 w-4 text-[#2E8B00]" />
            </span>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#141619]">
              Areas of Responsibility
            </h2>
          </div>

          <ul className="mt-4 space-y-2.5">
            {member.responsibilities.map((resp) => (
              <li
                key={resp}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#60666D]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141619]" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-dashed border-[#E5EAE6] bg-[#F7F9F7] p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#141619]">
              <Award className="h-3.5 w-3.5 text-[#60666D]" />
              Credentials &amp; Achievements
            </div>
            <p className="mt-1.5 text-xs text-[#60666D]">
              {member.credentialsPlaceholder}
            </p>
          </div>
        </div>

        {/* Company Association */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-[#F7F9F7] p-6 shadow-[0_6px_24px_rgba(20,22,25,0.03)] sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#6DFF33]/35 bg-[#F0FFE8]">
                <Building2 className="h-4 w-4 text-[#2E8B00]" />
              </span>
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#141619]">
                Company Association
              </h2>
            </div>
            <span className="rounded-full border border-[#E5EAE6] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#60666D]">
              {member.idCode}
            </span>
          </div>

          <p className="mt-4 text-base font-bold text-[#141619]">
            {COMPANY_CONTEXT.name}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#60666D]">
            {COMPANY_CONTEXT.positioning}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {COMPANY_CONTEXT.businessAreas.map((area) => (
              <div
                key={area}
                className="rounded-xl border border-[#E5EAE6] bg-white px-3 py-2 text-xs font-medium text-[#141619]"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
