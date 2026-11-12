import type { ReactNode } from "react";

import { Icon } from "../../components/Icon";

export function DocNoteBlock({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-blue-200 bg-blue-50/40">
      <div className="flex items-center gap-2 border-b border-blue-200 bg-blue-100/70 px-4 py-2">
        <Icon name="info" className="text-[18px] text-blue-600" />
        <span className="text-sm font-semibold text-slate-900">Note</span>
      </div>
      <div className="px-4 py-4">
        <p>{children}</p>
      </div>
    </div>
  );
}
