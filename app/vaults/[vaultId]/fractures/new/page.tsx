"use client";

import { useParams } from "next/navigation";
import { FractureForm } from "@/components/forms/FractureForm";

export default function NewFracturePage() {
  const { vaultId } = useParams<{ vaultId: string }>();

  return (
    <div className="max-w-2xl border border-white/15 p-5 sm:p-6">
      <h2 className="mb-3 text-2xl text-bone">Open a Fracture</h2>
      <p className="mb-10 text-sm leading-6 text-parchment">
        A fracture never deletes a memory. It sends a claim to consensus,
        which adjudicates whether the record should be upheld, revised,
        contested, or split.
      </p>
      <FractureForm vaultId={vaultId} />
    </div>
  );
}
