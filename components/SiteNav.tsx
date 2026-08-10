import Link from "next/link";
import { ConnectWallet } from "@/components/chain/ConnectWallet";
import { ChainStatus } from "@/components/chain/ChainStatus";

export function SiteNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-100 grid grid-cols-[auto_1fr_auto] items-center gap-6 px-4 sm:px-8 py-4 bg-black/95 backdrop-blur border-b border-white/15">
      <Link
        href="/"
        className="text-sm tracking-[0.18em] uppercase text-white no-underline"
      >
        Ripple
      </Link>
      <ul className="hidden sm:flex justify-center gap-2 list-none">
        <li>
          <Link
            href="/vaults"
            className="block border border-transparent px-3 py-2 text-[0.6875rem] text-dust hover:border-white/20 hover:text-white uppercase tracking-[0.08em] transition-colors"
          >
            Vaults
          </Link>
        </li>
        <li>
          <Link
            href="/vaults/new"
            className="block border border-transparent px-3 py-2 text-[0.6875rem] text-dust hover:border-white/20 hover:text-white uppercase tracking-[0.08em] transition-colors"
          >
            Open a Vault
          </Link>
        </li>
      </ul>
      <div className="flex items-center gap-5">
        <div className="hidden sm:block">
          <ChainStatus />
        </div>
        <ConnectWallet />
      </div>
    </nav>
  );
}
