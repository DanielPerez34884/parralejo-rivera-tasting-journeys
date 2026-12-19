import { createFileRoute, Link } from "@tanstack/react-router";

import heroImg from "@/assets/hero-vinedo.jpg";
import barricasImg from "@/assets/sala-barricas.jpg";
import botellasImg from "@/assets/botellas.jpg";
import cataImg from "@/assets/cata.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bodega Parralejo — Vinos de la Rivera de Huelva, visitas y catas" },
      {
        name: "description",
        content:
          "Bodega familiar Parralejo, en la Rivera de Huelva, al norte de Huelva: vinos de viñas viejas elaborados a mano. Conoce la bodega, descubre nuestros vinos y reserva tu visita con cata.",
      },
      { property: "og:title", content: "Bodega Parralejo — Vinos de la Rivera de Huelva" },
      {
        property: "og:description",
        content: "Conoce la bodega, descubre nuestros vinos y reserva tu visita con cata.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const facts = [
  { value: "1962", label: "Primera vendimia" },
  { value: "38 ha", label: "De viñedo propio" },
  { value: "A mano", label: "Toda la vendimia" },
];

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroImg}
          alt="Viñedo de cepas viejas al atardecer con la bodega Parralejo al fondo"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="hero-veil absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-10 md:pb-24">
          <p className="eyebrow text-gold">Rivera de Huelva · Norte de Huelva</p>
          <h1 className="mt-6 font-display text-[22vw] leading-[0.82] italic sm:text-[9.5rem] lg:text-[13rem]">
            Parralejo
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/90 md:text-xl">
              Vinos de la Rivera de Huelva, en el norte de la provincia: hechos despacio, con uva de
              nuestras propias cepas.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/visitas"
                className="eyebrow bg-gold px-7 py-4 text-ink transition-opacity hover:opacity-90"
              >
                Reservar visita
              </Link>
              <Link
                to="/vinos"
                className="eyebrow border border-ink-foreground/50 px-7 py-4 transition-colors hover:border-ink-foreground"
              >
                Ver los vinos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <p className="eyebrow text-primary">La casa</p>
          <div>
            <h2 className="text-4xl leading-[1.05] md:text-6xl">
              Tres generaciones cuidando la misma tierra,{" "}
              <em className="text-primary">cepa a cepa.</em>
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Parralejo nació como una pequeña bodega de pueblo en el norte de Huelva, junto a la
              Rivera de Huelva, y sigue siéndolo. No nos acogemos a ninguna denominación: nuestro
              origen es este paisaje. Trabajamos solo
              con uva propia, vendimiamos a mano y dejamos que el vino descanse en barrica sin
              prisa. Nada más, y nada menos.
            </p>
            <dl className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dd className="font-display text-5xl text-primary">{f.value}</dd>
                  <dt className="eyebrow mt-3 text-muted-foreground">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center md:gap-20 md:px-10 md:py-32">
          <img
            src={barricasImg}
            alt="Sala de barricas de roble bajo bóvedas de piedra"
            width={1280}
            height={1600}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div>
            <p className="eyebrow text-primary">La crianza</p>
            <h2 className="mt-6 text-4xl leading-[1.05] md:text-5xl">
              Bajo tierra, el vino encuentra su silencio.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Nuestra sala de barricas está excavada bajo la bodega, donde la temperatura apenas
              cambia a lo largo del año. Allí reposan los tintos en roble francés hasta que están
              listos para la botella.
            </p>
            <Link
              to="/visitas"
              className="eyebrow mt-10 inline-block border-b border-primary pb-2 text-primary"
            >
              Conócela en una visita
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-20">
          <div>
            <p className="eyebrow text-primary">Los vinos</p>
            <h2 className="mt-6 text-4xl leading-[1.05] md:text-6xl">
              Un roble, un reserva y un blanco.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Hacemos pocos vinos para poder hacerlos bien. Cada uno cuenta una parte distinta de
              nuestra viña.
            </p>
            <Link
              to="/vinos"
              className="eyebrow mt-10 inline-block bg-primary px-7 py-4 text-primary-foreground transition-opacity hover:opacity-90"
            >
              Descubrir la colección
            </Link>
          </div>
          <img
            src={botellasImg}
            alt="Tres botellas de vino de Bodega Parralejo sobre una repisa de piedra"
            width={1600}
            height={1200}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={cataImg}
          alt="Cata de vinos tintos con queso y pan en una mesa de madera"
          width={1600}
          height={1200}
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
        />
        <div className="mx-auto max-w-4xl px-5 py-28 text-center md:px-10 md:py-40">
          <p className="eyebrow text-gold">Visitas y catas</p>
          <h2 className="mt-6 text-5xl leading-[1.02] italic md:text-7xl">
            Ven a probarlo donde nace.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/85">
            Pasea entre las cepas, baja a la sala de barricas y siéntate a la mesa con nosotros.
          </p>
          <Link
            to="/visitas"
            className="eyebrow mt-10 inline-block bg-gold px-8 py-4 text-ink transition-opacity hover:opacity-90"
          >
            Reservar visita
          </Link>
        </div>
      </section>
    </>
  );
}
