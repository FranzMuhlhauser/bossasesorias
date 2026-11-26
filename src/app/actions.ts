"use server";

import { z } from "zod";

/**
 * Acción de servidor del formulario de contacto.
 *
 * Cadena: formulario → validación Zod → POST a Formspree → respuesta visible.
 * Reglas de este archivo:
 * - Nunca registrar datos personales (nombre, email, teléfono o mensaje) en los
 *   logs del servidor. Solo el evento y el código de estado.
 * - Cualquier falla (configuración, red o rechazo de Formspree) devuelve un
 *   mensaje con el que la persona puede continuar por WhatsApp o correo.
 * - `FORMSPREE_BASE_URL` existe solo para pruebas locales contra un Formspree
 *   simulado; en producción se omite y se usa https://formspree.io.
 */

const FORMSPREE_BASE_URL = process.env.FORMSPREE_BASE_URL || "https://formspree.io";
const SEND_TIMEOUT_MS = 10_000;
/** Origen público del sitio, para las cabeceras Referer/Origin del envío. */
const SITE_URL = "https://www.bossasesorias.cl";
const FORM_PAGE_URL = `${SITE_URL}/contacto`;

function logServer(evento: string, detalle?: string | number) {
  console.error(`[contacto] ${evento}${detalle !== undefined ? `: ${detalle}` : ""}`);
}

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(120, "El nombre no puede superar los 120 caracteres."),
  email: z
    .string()
    .trim()
    .email("Por favor, introduce un email válido.")
    .max(200, "El email no puede superar los 200 caracteres."),
  phone: z
    .string()
    .trim()
    .max(40, "El teléfono no puede superar los 40 caracteres.")
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres.")
    .max(5000, "El mensaje no puede superar los 5000 caracteres."),
});

type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    message?: string[];
  } | undefined;
  success: boolean;
};

const FALLBACK_MESSAGE =
  "No pudimos enviar tu mensaje en este momento.";

const SUCCESS_MESSAGE =
  "¡Gracias por tu mensaje! Lo recibimos correctamente y nos contactaremos pronto.";

export async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
  // Campo señuelo: una persona no lo ve ni lo completa; los bots sí. Se
  // responde como si se hubiera enviado para no darles pistas.
  const honeypot = String(formData.get("company_website") ?? "").trim();
  if (honeypot) {
    logServer("envío descartado por el campo señuelo");
    return { message: SUCCESS_MESSAGE, success: true, errors: {} };
  }

  const formspreeId = process.env.FORMSPREE_ID?.trim();

  if (!formspreeId) {
    logServer("Falta FORMSPREE_ID en el entorno; el formulario no puede enviar consultas");
    return {
      message: FALLBACK_MESSAGE,
      success: false,
    };
  }

  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? undefined,
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Por favor, corrige los errores en el formulario.",
      success: false,
    };
  }

  const { name, email, phone, message } = validatedFields.data;

  // Si el ID es un email se usa el endpoint directo (legacy); si es un ID de
  // formulario, el recomendado /f/.
  const isLegacyEndpoint = formspreeId.includes("@");
  if (isLegacyEndpoint) {
    // Los endpoints por email dependen del encabezado Referer para identificar
    // el formulario y Formspree ya no crea formularios nuevos con ese formato.
    logServer(
      "FORMSPREE_ID es un email (endpoint legacy); migrar a un ID de formulario /f/<id> en Formspree",
    );
  }

  const endpoint = isLegacyEndpoint
    ? `${FORMSPREE_BASE_URL}/${formspreeId}`
    : `${FORMSPREE_BASE_URL}/f/${formspreeId}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        // Las peticiones salen del servidor, así que no hay Referer natural.
        // El endpoint legacy de Formspree lo exige para identificar el
        // formulario; se declara la página real desde la que se envía.
        Referer: FORM_PAGE_URL,
        Origin: SITE_URL,
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || "No proporcionado",
        message,
        _subject: `Nuevo mensaje de contacto de ${name} (BOSS Asesorías)`,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    // Formspree responde JSON tanto en éxito como en error. Se lee sin volcar
    // el cuerpo a los logs: el detalle puede contener datos del formulario.
    let body: { ok?: boolean; error?: string } | null = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok || body?.ok === false) {
      logServer(
        "Formspree rechazó el envío",
        `${response.status}${body?.error ? ` ${body.error}` : ""}`,
      );
      return { message: FALLBACK_MESSAGE, success: false };
    }

    console.info("[contacto] Formspree aceptó el envío");
    return { message: SUCCESS_MESSAGE, success: true, errors: {} };
  } catch (exception) {
    const nombre = exception instanceof Error ? exception.name : "Error desconocido";
    logServer("falló la llamada a Formspree", nombre);
    return { message: FALLBACK_MESSAGE, success: false };
  }
}
