import { CreateVaultForm } from "@/components/forms/CreateVaultForm";

export default function NewVaultPage() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <div className="grid border border-white/15 lg:grid-cols-[0.55fr_1.45fr]">
        <aside className="border-b border-white/15 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="text-[0.625rem] uppercase tracking-[0.14em] text-dust">
            Intake
          </div>
        </aside>
        <section className="p-5 sm:p-8">
          <h1 className="mb-5 text-[clamp(2.25rem,7vw,5rem)] font-medium uppercase leading-none tracking-[-0.02em] text-bone">
            Open a Legacy Vault
          </h1>
          <p className="mb-10 max-w-2xl text-sm leading-6 text-parchment">
            A vault cannot be opened empty. State the claim being made about
            this life, and attest the first fragment of evidence behind it.
          </p>
          <CreateVaultForm />
        </section>
      </div>
    </div>
  );
}
