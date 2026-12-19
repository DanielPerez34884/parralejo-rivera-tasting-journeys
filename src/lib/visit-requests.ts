import { z } from "zod";

export const EXPERIENCES = [
  {
    id: "visita-clasica",
    name: "Visita clásica",
    detail: "Paseo por el viñedo, sala de barricas y cata de tres vinos.",
  },
  {
    id: "cata-entre-barricas",
    name: "Cata entre barricas",
    detail: "Cata comentada de cinco vinos con quesos y embutidos, en la sala de crianza.",
  },
  {
    id: "atardecer-en-la-vina",
    name: "Atardecer en la viña",
    detail: "Recorrido entre cepas viejas a última hora y cata al aire libre.",
  },
] as const;

const experienceIds = EXPERIENCES.map((e) => e.id) as string[];

export const MAX_GUESTS = 20;

export function todayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export const visitRequestSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(120),
  email: z.string().trim().email("Escribe un correo válido").max(200),
  phone: z.string().trim().max(40).optional(),
  experience: z.string().refine((v) => experienceIds.includes(v), "Elige una experiencia"),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Elige una fecha")
    .refine((v) => v >= todayIso(), "La fecha no puede ser anterior a hoy"),
  guests: z.number().int().min(1, "Mínimo 1 persona").max(MAX_GUESTS, `Máximo ${MAX_GUESTS} personas`),
  message: z.string().trim().max(1500).optional(),
  trap: z.string().max(200).optional(),
});

export type VisitRequestInput = z.infer<typeof visitRequestSchema>;
