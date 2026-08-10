"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getReadClient } from "@/lib/genlayerClient";
import { explorerTxUrl } from "@/lib/constants";
import { truncateHash } from "@/lib/formatters";

export default function TransactionPage() {
  const { hash } = useParams<{ hash: string }>();
  const [tx, setTx] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = getReadClient();
    client
      .getTransaction({ hash: hash as unknown as Parameters<typeof client.getTransaction>[0]["hash"] })
      .then((result: unknown) => setTx(result as Record<string, unknown>))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Transaction not found.")
      );
  }, [hash]);

  return (
    <div className="px-4 py-8 sm:px-8">
      <header className="mb-8 border border-white/15 p-5 sm:p-8">
        <div className="mb-4 text-[0.625rem] uppercase tracking-[0.14em] text-dust">
          Transaction Trail
        </div>
        <h1 className="mb-4 text-3xl text-bone">{truncateHash(hash, 10, 8)}</h1>
        <a
          href={explorerTxUrl(hash)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-b border-white text-xs text-white"
        >
          View on GenLayer Explorer Studio ↗
        </a>
      </header>

      {error && (
        <p role="alert" className="border border-white/25 bg-white/[0.03] px-4 py-3 text-sm text-white">
          {error}
        </p>
      )}

      {!error && !tx && <p className="text-xs uppercase tracking-[0.12em] text-dust">Reading transaction…</p>}

      {tx && (
        <pre className="overflow-x-auto whitespace-pre-wrap break-all border border-white/15 bg-black p-5 text-xs leading-5 text-parchment">
          {JSON.stringify(
            tx,
            (_key, value) => (typeof value === "bigint" ? value.toString() : value),
            2
          )}
        </pre>
      )}
    </div>
  );
}
