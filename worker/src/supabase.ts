import type { Env } from "./cors";
import type { EnquiryInput } from "./validate";

async function postEnquiryRow(
  supabaseUrl: string,
  serviceKey: string,
  row: Record<string, unknown>
): Promise<Response> {
  return fetch(`${supabaseUrl}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify(row),
  });
}

export async function insertEnquiryToSupabase(
  env: Env,
  enquiry: EnquiryInput
): Promise<{ id?: string }> {
  const supabaseUrl = env.SUPABASE_URL?.trim().replace(/\/$/, "");
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceKey) {
    throw new Error("SUPABASE_NOT_CONFIGURED");
  }

  const baseRow: Record<string, unknown> = {
    name: enquiry.name,
    email: enquiry.email,
    company: enquiry.company || null,
    business_type: enquiry.businessType || null,
    service_interest: enquiry.serviceInterest || null,
    requirements: enquiry.requirements,
    source: enquiry.source,
  };

  let response = await postEnquiryRow(supabaseUrl, serviceKey, {
    ...baseRow,
    phone: enquiry.phone || null,
  });

  if (!response.ok && response.status === 400) {
    const errPreview = await response.text().catch(() => "");
    if (errPreview.toLowerCase().includes("phone")) {
      const requirementsWithPhone = enquiry.phone
        ? `${enquiry.requirements}\n\nContact Number: ${enquiry.phone}`.slice(0, 4000)
        : enquiry.requirements;
      response = await postEnquiryRow(supabaseUrl, serviceKey, {
        ...baseRow,
        requirements: requirementsWithPhone,
      });
    } else {
      throw new Error(`Supabase insert failed (${response.status}): ${errPreview}`);
    }
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => "Unknown error");
    throw new Error(`Supabase insert failed (${response.status}): ${errText}`);
  }

  const rows = (await response.json().catch(() => [])) as Array<{ id?: string }>;
  return { id: rows[0]?.id };
}
