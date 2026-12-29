"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { applyServices } from "@/content/trades";
import { apiUrl } from "@/lib/catalogue";

export type ApplyState = {
  completed?: { reference: string; alreadyRegistered: boolean };
  message?: string;
  errors?: Partial<Record<Field, string>>;
  /** What was typed, so a failed attempt doesn't empty the form. */
  values?: Partial<Record<Field, string | string[]>>;
};

type Field =
  "fullName" | "phoneNumber" | "services" | "area" | "experience" | "consent";

const experiences = ["lt1", "1to3", "3to5", "5plus"];
const serviceSlugs = applyServices.map((s) => s.slug);

/** 024 123 4567, +233 24 123 4567 or 233241234567 → 0241234567, or null. */
function ghanaPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("233")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return /^[235]\d{8}$/.test(digits) ? `0${digits}` : null;
}

/**
 * Sends an application to the GRID API, which saves the lead and texts the
 * GRID Pro download link. The web key stays on the server.
 */
export async function apply(
  _prev: ApplyState,
  form: FormData,
): Promise<ApplyState> {
  const text = (name: string) => String(form.get(name) ?? "").trim();
  const values = {
    fullName: text("fullName"),
    phoneNumber: text("phoneNumber"),
    services: form.getAll("services").map(String),
    area: text("area"),
    experience: text("experience"),
    consent: text("consent"),
  };

  // Bots fill every field, including the one people never see.
  if (text("company")) redirect("/pro/next");

  const errors: ApplyState["errors"] = {};
  if (values.fullName.length < 2 || values.fullName.length > 80)
    errors.fullName = "Enter your full name.";
  const phone = ghanaPhone(values.phoneNumber);
  if (!phone) errors.phoneNumber = "Enter a Ghana number, like 024 123 4567.";
  const services = values.services.filter((s) => serviceSlugs.includes(s));
  if (services.length === 0) errors.services = "Choose at least one service.";
  if (values.area.length < 2 || values.area.length > 60)
    errors.area = "Tell us the area you live in.";
  if (!experiences.includes(values.experience))
    errors.experience = "Choose how long you've done this work.";
  if (form.get("consent") !== "on")
    errors.consent = "We need your OK to text you the app and follow up.";
  if (Object.keys(errors).length > 0) return { errors, values };

  const key = process.env.GRID_WEB_KEY;
  if (!key) {
    return {
      values,
      message:
        "Applications aren't open on this site yet. WhatsApp us and we'll sign you up.",
    };
  }

  const h = await headers();
  const clientIp =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "";

  let reference = "";
  let alreadyRegistered = false;
  try {
    const res = await fetch(`${apiUrl}/api/v1/provider-leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Grid-Web-Key": key,
        ...(clientIp ? { "X-Grid-Client-Ip": clientIp } : {}),
      },
      body: JSON.stringify({
        fullName: values.fullName,
        phoneNumber: phone,
        services,
        area: values.area,
        experience: values.experience,
        source: text("source") || undefined,
        medium: text("medium") || undefined,
        campaign: text("campaign") || undefined,
        consent: true,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const body = await res.json().catch(() => null);

    if (res.status === 429) {
      return {
        values,
        message:
          "Too many applications from this connection. Try again in an hour.",
      };
    }
    if (!res.ok || !body?.success) {
      const fields = body?.error?.fields as
        Record<string, string[]> | undefined;
      if (res.status === 400 && fields) {
        const mapped: ApplyState["errors"] = {};
        for (const [name, messages] of Object.entries(fields)) {
          if (name in values || name === "consent")
            mapped[name as Field] = messages?.[0];
        }
        return { values, errors: mapped };
      }
      return {
        values,
        message:
          body?.error?.message ??
          "We couldn't send your application. Try again, or WhatsApp us.",
      };
    }
    reference = body.data?.reference ?? "";
    alreadyRegistered = Boolean(body.data?.alreadyRegistered);
  } catch {
    return {
      values,
      message: "We couldn't reach GRID. Check your connection and try again.",
    };
  }

  return { completed: { reference, alreadyRegistered } };
}
