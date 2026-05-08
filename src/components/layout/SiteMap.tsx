import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";
import { SITE_MAP, type SiteMapNode } from "@/data/navigation";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SiteMap({ open, onClose }: Props) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus management: move focus into drawer on open, restore on close
  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[59] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`pointer-events-auto fixed inset-y-0 left-0 z-[60] h-full w-full max-w-[22rem] overflow-y-auto border-r border-white/10 bg-[#060a0e] px-5 py-5 shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-transform duration-500 sm:px-6 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
          <div className="min-w-0">
            <div
              className="text-[0.68rem] uppercase tracking-[0.32em]"
              style={{ color: "var(--accent-muted)" }}
            >
              Site map
            </div>
            <h2
              className="mt-3 text-[1.65rem] leading-[1.05] text-[#f5efe4]"
              style={{
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                letterSpacing: "-0.03em",
              }}
            >
              Navigate the full UNIDEX structure.
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-white/60">
              A clear overview of all site sections, industry pages, and legal destinations.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close site map"
            onClick={onClose}
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/30"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav tree */}
        <nav aria-label="Full site navigation" className="mt-6 space-y-5">
          {SITE_MAP.map((group) => (
            <div
              key={group.href}
              className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4"
            >
              <Link
                href={group.href}
                onClick={onClose}
                className="text-base font-medium text-[#eff8f3] hover:text-white transition"
              >
                {group.label}
              </Link>
              {group.children && (
                <div className="mt-4 space-y-2.5 border-l border-white/8 pl-4">
                  {group.children.map((child) => (
                    <SiteMapNodeItem key={child.href} node={child} onClose={onClose} depth={0} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

function SiteMapNodeItem({
  node,
  onClose,
  depth,
}: {
  node: SiteMapNode;
  onClose: () => void;
  depth: number;
}) {
  return (
    <div>
      <Link
        href={node.href}
        onClick={onClose}
        className="block text-sm text-white/72 transition hover:text-[#dcfff2] focus-visible:text-[#dcfff2]"
        style={{ paddingLeft: `${depth * 10}px` }}
      >
        {node.label}
      </Link>
      {node.children?.length ? (
        <div
          className="mt-2.5 space-y-2.5 border-l border-white/8"
          style={{ marginLeft: `${depth * 10 + 6}px`, paddingLeft: "14px" }}
        >
          {node.children.map((child) => (
            <SiteMapNodeItem key={child.href} node={child} onClose={onClose} depth={depth + 1} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
