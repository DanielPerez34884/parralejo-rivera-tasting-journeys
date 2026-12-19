import { createFileRoute, Link } from "@tanstack/react-router";

import botellasImg from "@/assets/botellas.jpg";

export const Route = createFileRoute("/vinos")({
  head: () => ({
    meta: [
      { title: "Nuestros vinos — Bodega Parralejo" },
      {
        name: "description",
        content:
          "Los vinos de Bodega Parralejo, de la Rivera de Huelva: Parralejo Roble, Parralejo Reserva y Parralejo Blanco. Notas de cata, crianza y maridajes.",
      },
      { property: "og:title", content: "Nuestros vinos — Bodega Parralejo" },
      {
        property: "og:description",
        content: "Parralejo Roble, Reserva y Blanco: notas de cata, crianza y maridajes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Vinos,
});

const wines = [
  {
    name: "Parralejo Roble",
    type: "Tinto",
    grape: "Tempranillo",
    ageing: "6 meses en roble francés",
    notes:
      "Fruta roja fresca, un toque de regaliz y una madera que acompaña sin imponerse. El vino de diario de la casa.",
    pairing: "Arroces, embutidos, carnes a la brasa",
  },
  {
    name: "Parralejo Reserva",
    type: "Tinto",
    grape: "Tempranillo de cepas viejas",
    ageing: "18 meses en barrica y 24 en botella",
    notes:
      "Fruta negra madura, cacao, tabaco y un final largo y sedoso. Solo se elabora en las mejores añadas.",
    pairing: "Cordero asado, guisos, quesos curados",
  },
  {
    name: "Parralejo Blanco",
    type: "Blanco",
    grape: "Macabeo",
    ageing: "4 meses sobre lías",
    notes:
      "Flores blancas, pera y un fondo de hinojo. Fresco y con volumen, pensado para la mesa.",
    pairing: "Pescados, verduras, quesos tiernos",
  },
];

function Vinos() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pt-28">
        <p className="eyebrow text-primary">La colección · Rivera de Huelva</p>
        <h1 className="mt-6 max-w-4xl text-6xl leading-[0.95] italic md:text-8xl">
          Pocos vinos, hechos con calma.
        </h1>
      </section>

      <img
        src={botellasImg}
        alt="Las tres botellas de la colección Parralejo: Roble, Reserva y Blanco"
        width={1600}
        height={1200}
        fetchPriority="high"
        className="mx-auto aspect-[16/9] w-full max-w-7xl object-cover md:px-10"
      />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <ol className="divide-y divide-border border-y border-border">
          {wines.map((w, i) => (
            <li key={w.name} className="grid gap-8 py-14 md:grid-cols-[auto_1.2fr_1fr] md:gap-16">
              <span className="font-display text-5xl text-gold italic">0{i + 1}</span>
              <div>
                <p className="eyebrow text-primary">{w.type}</p>
                <h2 className="mt-3 text-4xl md:text-5xl">{w.name}</h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  {w.notes}
                </p>
              </div>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="eyebrow text-muted-foreground">Variedad</dt>
                  <dd className="mt-1.5 text-base">{w.grape}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted-foreground">Crianza</dt>
                  <dd className="mt-1.5 text-base">{w.ageing}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted-foreground">Maridaje</dt>
                  <dd className="mt-1.5 text-base">{w.pairing}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:px-10">
          <h2 className="text-4xl leading-tight italic md:text-5xl">
            La mejor forma de conocerlos es probarlos en la bodega.
          </h2>
          <Link
            to="/visitas"
            className="eyebrow justify-self-start bg-gold px-8 py-4 text-ink transition-opacity hover:opacity-90"
          >
            Reservar una cata
          </Link>
        </div>
      </section>
    </>
  );
}
