"use client";

import { useWallet } from "@/lib/useWallet";
import { truncateHash } from "@/lib/formatters";

export function ConnectWallet({ className = "" }: { className?: string }) {
  const {
    address,
    connecting,
    error,
    pendingSelection,
    connect,
    selectWallet,
    cancelSelection,
    disconnect,
  } = useWallet();

  if (address) {
    return (
      <button
        onClick={disconnect}
        className={`border border-white/25 px-3 py-2 text-[0.6875rem] uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black ${className}`}
        title="Disconnect wallet"
      >
        {truncateHash(address)}
      </button>
    );
  }

  return (
    <div className={`relative flex flex-col items-end gap-1 ${className}`}>
      <button
        onClick={connect}
        disabled={connecting}
        className="border border-white/25 px-3 py-2 text-[0.6875rem] uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black disabled:opacity-50"
      >
        {connecting ? "Connecting…" : "Connect Wallet"}
      </button>
      {error && (
        <span className="max-w-[220px] text-right text-[0.6rem] text-white">
          {error}
        </span>
      )}
      {pendingSelection && pendingSelection.length > 0 && (
        <div className="absolute top-full right-0 mt-2 z-50 w-60 border border-white/20 bg-black py-2">
          <p className="px-3 pb-2 text-[0.625rem] uppercase tracking-[0.14em] text-dust">
            Multiple wallets detected
          </p>
          {pendingSelection.map((wallet) => (
            <button
              key={wallet.uuid}
              onClick={() => selectWallet(wallet)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-parchment transition-colors hover:bg-white hover:text-black"
            >
              {wallet.icon && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={wallet.icon} alt="" className="w-4 h-4" />
              )}
              {wallet.name}
            </button>
          ))}
          <button
            onClick={cancelSelection}
            className="w-full px-3 py-2 text-left text-[0.6875rem] text-dust transition-colors hover:text-white"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
