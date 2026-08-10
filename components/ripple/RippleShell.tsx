import type { ReactNode } from "react";

export function RippleShell({
  left,
  center,
  right,
  header,
}: {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
  header?: ReactNode;
}) {
  return (
    <div className="vault-detail-shell border border-white/15 bg-black">
      {header && (
        <div className="border-b border-white/15 px-5 py-6 sm:px-8">
          {header}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
        <div className="min-h-[460px] border-b border-white/15 px-5 py-6 sm:px-8 lg:border-b-0 lg:border-r">
          {center}
        </div>
        <div className="grid border-white/15">
          <div className="border-b border-white/15 px-5 py-6">{left}</div>
          <div className="px-5 py-6">{right}</div>
        </div>
      </div>
    </div>
  );
}

export function PanelLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-2.5 text-[0.575rem] uppercase tracking-[0.16em] text-dust">
      {children}
      <span className="h-px flex-1 bg-white/15" />
    </div>
  );
}
