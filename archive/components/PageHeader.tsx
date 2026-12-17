import Link from "next/link";

export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <div className="bg-[linear-gradient(180deg,#faf0e8,var(--color-ivory))]">
      <div className="container-x pb-8 pt-10 md:pb-10 md:pt-14">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-ink-2">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.href ? <Link href={c.href} className="hover:text-olive">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="text-[clamp(38px,1.6rem+2.4vw,60px)]">{title}</h1>
        {intro && <div className="mt-4 max-w-[60ch] text-ink-2">{intro}</div>}
      </div>
    </div>
  );
}
