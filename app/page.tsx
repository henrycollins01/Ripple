import Link from "next/link";

const SECTIONS = [
  {
    title: "The Problem With Memory",
    body: "When a person dies, the record of who they were is left to whoever speaks loudest, first, or longest. A single family member should not fully control a legacy. A single critic should not destroy one.",
  },
  {
    title: "When Families Disagree",
    body: "Grief produces contradiction. One relative remembers generosity; another remembers absence. A deterministic ledger can store both claims — it cannot decide which belongs in the public record.",
  },
  {
    title: "When Communities Remember Differently",
    body: "Local memory and institutional memory rarely agree. Someone quietly influential in one place can be invisible everywhere else. RIPPLE preserves the gap instead of erasing it.",
  },
  {
    title: "Why Deterministic Contracts Fail",
    body: "A normal smart contract can store a name, a date, a hash. It cannot weigh testimony against contradiction, or decide whether the absence of documentation diminishes decades of lived contribution.",
  },
  {
    title: "How Consensus Creates an Inscription",
    body: "Validators independently interpret the submitted evidence — writings, testimonials, counter-context — and reach agreement on the essential shape of a legacy, not on identical prose.",
  },
  {
    title: "Disputes Become Fractures, Not Deletions",
    body: "A challenge never simply removes a memory. It produces a Fracture, adjudicated by consensus into a resolution: upheld, revised, contested, or split into multiple interpretations.",
  },
  {
    title: "The Archive Remains Challengeable",
    body: "Even a sealed vault carries its full history of evidence, dispute, and revision. RIPPLE does not produce a final verdict — it produces an argued, inspectable memory.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative min-h-[calc(100vh-88px)] px-4 sm:px-8 py-8">
        <div className="grid min-h-[calc(100vh-152px)] grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.55fr)] border border-white/15">
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-[0.625rem] uppercase tracking-[0.14em] text-dust">
              <span>GenLayer Legacy Protocol</span>
              <span>StudioNet / v1.0</span>
            </div>
            <div className="py-16 sm:py-24">
              <h1 className="max-w-5xl text-[clamp(3.2rem,14vw,11rem)] font-medium uppercase leading-[0.82] tracking-[-0.02em]">
                Ripple
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-7 text-parchment sm:text-lg">
                A black-and-white memory protocol for disputed lives, public
                evidence, and consensus-backed inscriptions.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/vaults/new" className="btn-archive">
                Open a Legacy Vault
              </Link>
              <Link href="/vaults" className="btn-explore">
                Enter the Archive
              </Link>
            </div>
          </div>
          <aside className="grid border-t border-white/15 lg:border-l lg:border-t-0 border-white/15">
            <div className="border-b border-white/15 p-5 sm:p-8">
              <div className="mb-8 text-[0.625rem] uppercase tracking-[0.14em] text-dust">
                Operating Principle
              </div>
              <p className="text-2xl leading-tight text-white">
                Preserve contradiction. Decide only what the evidence can
                support.
              </p>
            </div>
            <div className="grid grid-cols-2">
              {["Evidence", "Memory", "Fracture", "Consensus"].map((item) => (
                <div key={item} className="min-h-32 border-r border-b border-white/15 p-5 last:border-r-0">
                  <div className="text-[0.625rem] uppercase tracking-[0.14em] text-dust">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="px-4 sm:px-8 py-4">
        <div className="grid border border-white/15 md:grid-cols-2 xl:grid-cols-4">
          {SECTIONS.map((s, index) => (
            <article
              key={s.title}
              className="min-h-64 border-b border-white/15 p-5 sm:p-6 md:border-r xl:[&:nth-child(4n)]:border-r-0"
            >
              <div className="mb-10 text-[0.625rem] uppercase tracking-[0.14em] text-dust">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mb-4 text-lg leading-tight text-bone">{s.title}</h3>
              <p className="text-sm leading-6 text-dust">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-8 py-4">
        <div className="grid gap-0 border border-white/15 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="border-b border-white/15 p-5 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="text-[0.625rem] uppercase tracking-[0.14em] text-dust">
              North Star
            </div>
          </div>
          <div className="p-5 sm:p-8 lg:p-10">
            <h2 className="max-w-4xl text-[clamp(1.6rem,4vw,3.6rem)] leading-tight text-bone">
              A normal smart contract preserves a hash. Ripple preserves an
              argued memory.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-parchment">
              The contract is not deciding whether someone was good or bad. It
              is deciding how submitted evidence supports a fair public memory.
            </p>
            <Link href="/vaults/new" className="btn-archive mt-8">
              Enshrine a Memory
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-8 py-8 border-t border-white/15">
        <div className="text-sm tracking-[0.14em] uppercase text-dust">Ripple</div>
        <div className="text-[0.575rem] tracking-[0.12em] uppercase text-dust/70">
          GenLayer Legacy Protocol · StudioNet · Memory Ripple v1.0
        </div>
      </footer>
    </div>
  );
}
