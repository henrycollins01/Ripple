import { VaultTabs } from "@/components/VaultTabs";

export default async function VaultLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ vaultId: string }>;
}) {
  const { vaultId } = await params;
  return (
    <div className="px-4 py-8 sm:px-8">
      <VaultTabs vaultId={vaultId} />
      {children}
    </div>
  );
}
