import { useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import cataImg from "@/assets/cata.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXPERIENCES, MAX_GUESTS, todayIso, visitRequestSchema } from "@/lib/visit-requests";
import { submitVisitRequest } from "@/lib/visit-requests.functions";

export const Route = createFileRoute("/visitas")({
  head: () => ({
    meta: [
      { title: "Visitas y catas — Bodega Parralejo" },
      {
        name: "description",
        content:
          "Reserva tu visita a Bodega Parralejo, en la Rivera de Huelva: paseo por el viñedo, sala de barricas y catas comentadas de nuestros vinos.",
      },
      { property: "og:title", content: "Visitas y catas — Bodega Parralejo" },
      {
        property: "og:description",
        content: "Paseo por el viñedo, sala de barricas y catas comentadas. Solicita tu reserva.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Visitas,
});

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  experience: "",
  preferredDate: "",
  guests: "2",
  message: "",
  trap: "",
};

function Visitas() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const submit = useServerFn(submitVisitRequest);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        setForm(emptyForm);
      } else {
        toast.error("No hemos podido guardar tu solicitud. Inténtalo de nuevo.");
      }
    },
    onError: () => toast.error("No hemos podido enviar tu solicitud. Inténtalo de nuevo."),
  });

  const set = (key: keyof typeof emptyForm) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = visitRequestSchema.safeParse({
      name: form.name,
      email: form.email,
      experience: form.experience,
      preferredDate: form.preferredDate,
      guests: Number(form.guests),
      ...(form.phone.trim() ? { phone: form.phone } : {}),
      ...(form.message.trim() ? { message: form.message } : {}),
      ...(form.trap ? { trap: form.trap } : {}),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={cataImg}
          alt="Cata de vinos tintos con queso y pan en una mesa de madera"
          width={1600}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
        />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-40">
          <p className="eyebrow text-gold">Visitas y catas</p>
          <h1 className="mt-6 max-w-4xl text-6xl leading-[0.95] italic md:text-8xl">
            Una mañana entre cepas y barricas.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <p className="eyebrow text-primary">Experiencias</p>
          <ol className="mt-8 divide-y divide-border border-y border-border">
            {EXPERIENCES.map((exp, i) => (
              <li key={exp.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-8">
                <span className="font-display text-3xl text-gold italic">0{i + 1}</span>
                <div>
                  <h2 className="text-3xl">{exp.name}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{exp.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Las visitas se hacen con reserva previa. Cuéntanos qué día te gustaría venir y cuántos
            sois.
          </p>
        </div>

        <div className="border border-border bg-card p-6 md:p-10">
          {done ? (
            <div role="status" className="py-10 text-center">
              <p className="eyebrow text-primary">Solicitud recibida</p>
              <h2 className="mt-5 text-4xl italic">Gracias, hemos recibido tu solicitud.</h2>
              <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
                Te escribiremos al correo que nos has dejado para confirmar la visita.
              </p>
              <Button variant="outline" className="mt-8" onClick={() => setDone(false)}>
                Enviar otra solicitud
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-6">
              <div>
                <p className="eyebrow text-primary">Reserva</p>
                <h2 className="mt-3 text-4xl">Solicita tu visita</h2>
              </div>

              <Field id="name" label="Nombre" error={errors["name"]}>
                <Input
                  id="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => set("name")(e.target.value)}
                />
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="email" label="Correo electrónico" error={errors["email"]}>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email")(e.target.value)}
                  />
                </Field>
                <Field id="phone" label="Teléfono (opcional)" error={errors["phone"]}>
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                  />
                </Field>
              </div>

              <Field id="experience" label="Experiencia" error={errors["experience"]}>
                <Select value={form.experience} onValueChange={set("experience")}>
                  <SelectTrigger id="experience" className="w-full">
                    <SelectValue placeholder="Elige una experiencia" />
                  </SelectTrigger>
                  <SelectContent>
                    {EXPERIENCES.map((exp) => (
                      <SelectItem key={exp.id} value={exp.id}>
                        {exp.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="preferredDate" label="Fecha deseada" error={errors["preferredDate"]}>
                  <Input
                    id="preferredDate"
                    type="date"
                    min={todayIso()}
                    value={form.preferredDate}
                    onChange={(e) => set("preferredDate")(e.target.value)}
                    suppressHydrationWarning
                  />
                </Field>
                <Field id="guests" label="Personas" error={errors["guests"]}>
                  <Input
                    id="guests"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_GUESTS}
                    value={form.guests}
                    onChange={(e) => set("guests")(e.target.value)}
                  />
                </Field>
              </div>

              <Field id="message" label="Mensaje (opcional)" error={errors["message"]}>
                <Textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                />
              </Field>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Empresa</label>
                <input
                  id="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.trap}
                  onChange={(e) => set("trap")(e.target.value)}
                />
              </div>

              <Button type="submit" size="lg" disabled={mutation.isPending} className="eyebrow h-13 w-full">
                {mutation.isPending ? "Enviando…" : "Enviar solicitud"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="eyebrow text-muted-foreground">
        {label}
      </Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
