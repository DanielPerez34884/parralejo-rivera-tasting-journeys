import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { EXPERIENCES, visitRequestSchema } from "./visit-requests";

export const submitVisitRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => visitRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("visit_requests").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone ? data.phone : null,
      experience: data.experience,
      preferred_date: data.preferredDate,
      guests: data.guests,
      message: data.message ? data.message : null,
    });
    if (error) {
      console.error("visit request insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot: stored, not emailed

    const experienceName =
      EXPERIENCES.find((e) => e.id === data.experience)?.name ?? data.experience;
    const apiKey = process.env["LOVABLE_API_KEY"];
    const result = await notifyOwner(
      {
        subject: "Nueva solicitud de visita — Bodega Parralejo",
        text: [
          `Nombre: ${data.name}`,
          `Correo: ${data.email}`,
          `Teléfono: ${data.phone ? data.phone : "—"}`,
          `Experiencia: ${experienceName}`,
          `Fecha deseada: ${data.preferredDate}`,
          `Personas: ${data.guests}`,
          "",
          data.message ? data.message : "(Sin mensaje)",
        ].join("\n"),
        replyTo: data.email,
      },
      { ...(apiKey ? { apiKey } : {}), idempotencyKey: `visit-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
