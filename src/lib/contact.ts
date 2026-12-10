import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const CONTACT_API_URL = "https://app.oasiscom.com/api/oasisapi/SendMailContactApi";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(150),
  company: z.string().trim().min(1).max(150),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(150),
  cityId: z.number().int().positive(),
  service: z.string().trim().min(1).max(200),
});

// Se envía desde el servidor porque la API no responde al preflight CORS del navegador.
export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((data: z.input<typeof contactSchema>) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const response = await fetch(CONTACT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cansend: false,
        emailcopy: "jefecomercial@eminser.com",
        emailsubject: "Registro página Web",
        emaildescription: "Formulario tipo 3",
        typecontactid: 2,
        companyid: 900,
        name: data.name,
        company: data.company,
        email: data.email,
        phone: data.phone,
        comment: data.service,
        source: [],
        typemediaid: [],
        campaignid: [],
        content: [],
        description: "",
        geographiclocationid: data.cityId,
        connection: 2,
      }),
    });

    // La API responde 417 incluso cuando registra el contacto: el resultado real viene en MessageType.
    const body = await response.text();
    let messageType: unknown;
    try {
      messageType = JSON.parse(body).MessageType;
    } catch {
      // Respuesta que no es JSON: se trata como error.
    }

    if (messageType !== "success") {
      console.error("SendMailContactApi", response.status, body);
      throw new Error("No se pudo enviar el formulario");
    }
  });
