"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "", label: "Ripple" },
  { href: "/archive", label: "Archive" },
  { href: "/timeline", label: "Timeline" },
  { href: "/memories", label: "Memories" },
  { href: "/consensus", label: "Consensus" },
  { href: "/fractures", label: "Fractures" },
];

export function VaultTabs({ vaultId }: { vaultId: string }) {
  const pathname = usePathname();
  const base = `/vaults/${vaultId}`;

  return (
    <div className="mb-8 grid grid-cols-2 border border-white/15 sm:flex sm:flex-wrap">
      {TABS.map((tab) => {
        const href = `${base}${tab.href}`;
        const active = pathname === href;
        return (
          <Link
            key={tab.href}
            href={href}
            className={`border-r border-b border-white/15 px-4 py-3 text-[0.6875rem] uppercase tracking-[0.12em] transition-colors sm:border-b-0 ${
              active
                ? "bg-white text-black"
                : "text-dust hover:bg-white hover:text-black"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
