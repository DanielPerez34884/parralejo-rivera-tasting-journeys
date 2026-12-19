import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <p className="font-display text-4xl italic">Parralejo</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            Bodega familiar en la Rivera de Huelva, al norte de la provincia de Huelva. Viñas viejas, vendimia a mano y vinos que saben al lugar del que vienen.
          </p>
        </div>
        <div>
          <p className="eyebrow text-gold">Visítanos</p>
          <ul className="mt-5 space-y-2 text-sm text-ink-muted">
            <li>[Dirección de la bodega]</li>
            <li>Rivera de Huelva · Huelva, España</li>
            <li>[Teléfono]</li>
            <li>[Correo electrónico]</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Explorar</p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-ink-muted hover:text-ink-foreground">
                La bodega
              </Link>
            </li>
            <li>
              <Link to="/vinos" className="text-ink-muted hover:text-ink-foreground">
                Vinos
              </Link>
            </li>
            <li>
              <Link to="/visitas" className="text-ink-muted hover:text-ink-foreground">
                Visitas y catas
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-muted md:px-10">
          © Bodega Parralejo. Disfruta del vino con moderación.
        </p>
      </div>
    </footer>
  );
}
