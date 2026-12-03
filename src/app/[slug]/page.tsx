import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEADERSHIP_MEMBERS, getMemberBySlug } from "@/data/leadership";
import { getPortfolioUrl } from "@/lib/site";
import { PortfolioView } from "@/components/PortfolioView";

export function generateStaticParams() {
  return LEADERSHIP_MEMBERS.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);

  if (!member) {
    return {
      title: "Identity Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${member.name} — ${member.designation}`,
    description: `Official QuenoXa Global Technologies executive identity for ${member.name}, ${member.designation}.`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  };
}

async function PortfolioContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  return (
    <PortfolioView member={member} portfolioUrl={getPortfolioUrl(member.slug)} />
  );
}

function PortfolioFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#17191D]">
      <div className="h-1 w-full bg-[#E50924]" />
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-20">
        <div className="w-full rounded-3xl border border-[#E7E7E9] bg-[#F6F6F7] p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="h-6 w-36 animate-pulse rounded-full bg-[#E7E7E9]" />
              <div className="h-9 w-3/4 animate-pulse rounded-xl bg-[#E7E7E9]" />
              <div className="h-20 w-full animate-pulse rounded-2xl bg-[#E7E7E9]" />
              <div className="h-24 w-full animate-pulse rounded-2xl bg-[#E7E7E9]" />
              <div className="h-24 w-full animate-pulse rounded-2xl bg-[#E7E7E9]" />
            </div>
            <div className="h-96 w-full animate-pulse rounded-[28px] bg-[#E7E7E9]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LeadershipPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PortfolioFallback />}>
      <PortfolioContent params={params} />
    </Suspense>
  );
}
