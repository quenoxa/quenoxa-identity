import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141619]">
      <div className="h-1 w-full bg-[#6DFF33]" />
      <header className="border-b border-[#E5E8EC] px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <BrandMark />
        </div>
      </header>
      <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F8F9] ring-1 ring-[#E5E8EC]">
          <ShieldAlert className="h-5 w-5 text-[#141619]" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Identity Not Found
        </h1>
        <p className="mt-2 text-sm text-[#5C6470]">
          The requested QuenoXa Global Technologies credential URL does not
          exist or is no longer active.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center rounded-xl bg-[#141619] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2D3238]"
        >
          Return to Gateway
        </Link>
      </main>
    </div>
  );
}
