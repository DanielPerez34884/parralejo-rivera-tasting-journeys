import { Link } from "@tanstack/react-router";

const linkClass =
  "eyebrow text-ink-muted transition-colors hover:text-ink-foreground data-[status=active]:text-gold";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-foreground/10 bg-ink text-ink-foreground">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <Link to="/" className="flex min-w-0 items-baseline gap-3">
          <span className="font-display text-2xl font-medium italic tracking-tight">Parralejo</span>
          <span className="eyebrow hidden text-ink-muted sm:inline">Bodega</span>
        </Link>
        <nav className="flex shrink-0 items-center gap-5 md:gap-9" aria-label="Principal">
          <Link to="/" activeOptions={{ exact: true }} className={`${linkClass} hidden md:inline`}>
            La bodega
          </Link>
          <Link to="/vinos" className={linkClass}>
            Vinos
          </Link>
          <Link to="/visitas" className={`${linkClass} hidden sm:inline`}>
            Visitas
          </Link>
          <Link
            to="/visitas"
            className="eyebrow border border-gold px-4 py-2.5 text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Reservar
          </Link>
        </nav>
      </div>
    </header>
  );
}
